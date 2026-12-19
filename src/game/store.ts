import { create } from "zustand";
import { ENDING_DEFS, FINAL_ENDING_IDS } from "../data/endings";
import {
  EVIDENCE,
  EVIDENCE_IDS,
  INSIGHT_IDS,
  INSIGHTS,
  RELATION_INFO,
  findLink,
  resolveLink,
  type EvidenceId,
  type InsightId,
} from "../data/evidence";
import { HOTSPOT_BY_ID, getHotspotsForScene, hotspotLabel } from "../data/hotspots";
import { ITEMS, ITEM_IDS, findRecipe, type ItemId } from "../data/items";
import { getTopic } from "../data/conversations";
import { getHint, hasEvidence, hasInsight, hasItem } from "../data/hints";
import { isHintIntent, requestOnlineReply, resolveRadioIntent } from "./ai";
import { onlineConfigFromState } from "./onlineAi";
import {
  canAdvancePhase,
  createCoreState,
  isSceneUnlocked,
  makeCheckpoint,
  nextPhase,
  restoreCheckpoint,
  startNewRun,
} from "./state";
import { loadCoreFromStorage, saveCoreToStorage } from "./storage";
import type {
  ConfirmRequest,
  ConversationId,
  CoreState,
  DialogueLine,
  DialogueState,
  Edge,
  EndingId,
  GameSettings,
  Notice,
  OverlayId,
  Phase,
  RadioMessage,
  Relation,
  SceneId,
} from "./types";
import { sanitizeSettings } from "./validation";

let noticeCounter = 0;
let radioCounter = 0;

interface GrantInput {
  items?: string[];
  evidence?: string[];
  insights?: string[];
  flags?: Record<string, boolean>;
}

interface GrantResult {
  items: string[];
  evidence: string[];
  insights: string[];
}

export interface ConnectResult {
  ok: boolean;
  status: "linked" | "already" | "wrong-relation" | "no-pair" | "missing" | "same";
  insight?: string;
  message?: string;
}

export interface GameStore extends CoreState {
  screen: "title" | "game";
  dialogue: DialogueState | null;
  overlay: OverlayId | null;
  conversation: ConversationId | null;
  selectedItem: ItemId | null;
  notice: Notice | null;
  confirm: ConfirmRequest | null;
  phaseBanner: Phase | null;
  flashTick: number;
  radioBusy: boolean;

  // 界面与进程
  requestNewGame: () => void;
  beginNewGame: () => void;
  continueGame: () => void;
  returnToTitle: () => void;
  finishIntro: () => void;
  openOverlay: (overlay: OverlayId) => void;
  closeOverlay: () => void;
  dismissPhaseBanner: () => void;
  triggerFlash: () => void;
  notify: (kind: Notice["kind"], title: string, body?: string, icon?: string) => void;
  dismissNotice: () => void;

  // 对白与话题
  openDialogue: (lines: DialogueLine[], after?: (() => void) | null) => void;
  advanceDialogue: () => void;
  skipDialogue: () => void;
  openConversation: (conversation: ConversationId) => void;
  closeConversation: () => void;
  chooseTopic: (topicId: string) => void;

  // 状态与探索
  go: (scene: SceneId) => boolean;
  travel: (scene: SceneId) => void;
  grant: (input: GrantInput) => GrantResult;
  selectItem: (id: ItemId | null) => void;
  combineItems: (a: ItemId, b: ItemId) => boolean;
  clickHotspot: (id: string) => void;
  connectEvidence: (a: string, b: string, relation: Relation) => ConnectResult;
  tryArchiveCode: (code: string) => boolean;
  advancePhase: () => boolean;
  openConfirm: (request: ConfirmRequest) => void;
  resolveConfirm: (accepted: boolean) => void;
  startEnding: (id: EndingId) => boolean;
  restoreCheckpoint: () => void;

  // 设置、电台
  setSettings: (partial: Partial<GameSettings>) => void;
  sendRadio: (text: string) => Promise<void>;
  clearRadioHistory: () => void;
}

function uniquePush<T>(list: T[], ...values: T[]): T[] {
  const out = [...list];
  for (const v of values) if (!out.includes(v)) out.push(v);
  return out;
}

function newNotice(
  kind: Notice["kind"],
  title: string,
  body?: string,
  icon?: string,
): Notice {
  return { id: ++noticeCounter, kind, title, body, icon };
}

function newRadioMessage(role: RadioMessage["role"], text: string, mode?: RadioMessage["mode"]): RadioMessage {
  return { id: `radio-${Date.now()}-${++radioCounter}`, role, text, mode };
}

function noticeForGrant(newItems: string[], newEvidence: string[], newInsights: string[]): Notice | null {
  if (newEvidence.length > 0) {
    const first = EVIDENCE[newEvidence[0] as EvidenceId];
    const body = newEvidence.length === 1 ? first.brief : `${newEvidence.length} 件新证物已收入证据板。`;
    const itemSuffix =
      newItems.length > 0
        ? `\n同时获得：${newItems.map((id) => ITEMS[id as ItemId]?.name ?? id).join("、")}`
        : "";
    return newNotice("evidence", `证物 · ${first.name}`, `${body}${itemSuffix}`, newEvidence[0]);
  }
  if (newInsights.length > 0) {
    const first = INSIGHTS[newInsights[0] as InsightId];
    return newNotice("insight", `推论 · ${first.title}`, first.text, "insight");
  }
  if (newItems.length === 1) {
    const item = ITEMS[newItems[0] as ItemId];
    return newNotice("item", `获得 · ${item.name}`, item.description, item.id);
  }
  if (newItems.length > 1) {
    return newNotice(
      "item",
      `收进手记 · ${newItems.length} 件物品`,
      newItems.map((id) => ITEMS[id as ItemId]?.name ?? id).join("、"),
      "bundle",
    );
  }
  return null;
}

export const useGame = create<GameStore>()((set, get) => {
  const say = (lines: DialogueLine[], after?: (() => void) | null) => {
    get().openDialogue(lines, after);
  };

  const noUse = (itemId: ItemId | null): true => {
    if (itemId) {
      const item = ITEMS[itemId];
      get().notify("info", "没有反应", `【${item.name}】放在这里，似乎没有用。`);
    }
    return true;
  };

  const grant = (input: GrantInput): GrantResult => {
    const s = get();
    const newItems = (input.items ?? []).filter(
      (id): id is ItemId => (ITEM_IDS as readonly string[]).includes(id) && !s.items.includes(id as ItemId),
    );
    const newEvidence = (input.evidence ?? []).filter(
      (id): id is EvidenceId =>
        (EVIDENCE_IDS as readonly string[]).includes(id) && !s.evidence.includes(id as EvidenceId),
    );
    const newInsights = (input.insights ?? []).filter(
      (id): id is InsightId =>
        (INSIGHT_IDS as readonly string[]).includes(id) && !s.insights.includes(id as InsightId),
    );
    const nextFlags = { ...s.flags };
    for (const [flag, value] of Object.entries(input.flags ?? {})) {
      if (typeof value === "boolean") nextFlags[flag] = value;
    }
    const notice = noticeForGrant(newItems, newEvidence, newInsights);
    set({
      items: uniquePush(s.items, ...newItems),
      evidence: uniquePush(s.evidence, ...newEvidence),
      insights: uniquePush(s.insights, ...newInsights),
      flags: nextFlags,
      ...(notice ? { notice } : {}),
    });
    return { items: newItems, evidence: newEvidence, insights: newInsights };
  };

  const openConversation = (conversation: ConversationId) => {
    const s = get();
    set({ overlay: null, selectedItem: null, dialogue: null, conversation: null });

    if (conversation === "chen_counter" && !s.flags.chen_counter_greeted) {
      set({ flags: { ...s.flags, chen_counter_greeted: true } });
      get().openDialogue(
        [
          {
            speaker: "陈老师",
            voice: "n1_counter#3",
            mood: "tense",
            text: "这么晚还进来？这地方马上要拆了，别在这儿乱逛。",
          },
        ],
        () => get().openConversation("chen_counter"),
      );
      return;
    }

    if (conversation === "zhang_corridor" && !s.flags.met_zhang) {
      // 首次见张明：先把相机给他，再用对白交代。
      set({ flags: { ...s.flags, met_zhang: true } });
      get().grant({ items: ["old_camera"] });
      get().openDialogue(
        [
          { speaker: "张明", text: "你来得正好。墙那边有东西，可这破灯一闪一闪的。" },
          {
            speaker: "张明",
            text: "机身你拿着。闪光泡我这儿没有，包在脚边，自己翻。别把镜头怼太近。",
          },
          { speaker: "张明", text: "我只管按快门。剩下的，你来查。" },
        ],
        () => set({ conversation: "zhang_corridor" }),
      );
      return;
    }

    set({ conversation, overlay: null, selectedItem: null });
  };

  const go = (scene: SceneId): boolean => {
    const s = get();
    if (!isSceneUnlocked(s, scene)) {
      get().notify("info", "还过不去", "那扇门现在还走不通。");
      return false;
    }
    set({
      scene,
      overlay: null,
      conversation: null,
      dialogue: null,
      selectedItem: null,
      confirm: null,
    });
    return true;
  };

  /** 所有场景热点的动作都在这里；返回 false 表示物品与此处无关，由外层给统一反馈。 */
  const runHotspot = (rawId: string, itemId: ItemId | null): boolean => {
    const id = rawId;
    const s0 = get();
    void s0;

    switch (id) {
      // ── 雨门 ──────────────────────────────────────────
      case "gate.envelope": {
        if (itemId) return noUse(itemId);
        const s = get();
        if (!s.flags.envelope_read) {
          get().grant({
            evidence: ["card_1999"],
            items: ["brass_key"],
            flags: { envelope_read: true },
          });
          say([
            { speaker: "旁白", text: "信封是干的。雨下了一夜，它却像刚从谁的抽屉里拿出来。" },
            { speaker: "旁白", mood: "letter", text: "正面写着你的名字，落款是“林晚”。信纸上只有一句话——" },
            { speaker: "旁白", mood: "letter", text: "“替我再看看三楼。”" },
            { speaker: "旁白", text: "信封里还有一张 1999 年的借阅卡，和一把刻着“值班”的铜钥匙。" },
          ]);
        } else {
          say([
            { speaker: "旁白", mood: "letter", text: "“替我再看看三楼。”落款是林晚。纸角还有一行被雨洇开的小字：" },
            { speaker: "旁白", mood: "letter", text: "“别把名字留在纸上。”" },
          ]);
        }
        return true;
      }
      case "gate.notice": {
        if (itemId) return noUse(itemId);
        const s = get();
        if (!hasEvidence(s, "memorial")) {
          get().grant({ evidence: ["memorial"], flags: { notice_read: true } });
          say([
            { speaker: "旁白", text: "拆除告示旁边压着一张旧校报。新馆门厅的纪念墙上，刻着一行字——周有德，因公殉职。" },
            { speaker: "旁白", text: "日期那里，有人用铅笔轻轻划了一下。" },
          ]);
        } else {
          say([
            { speaker: "旁白", text: "“周有德，因公殉职。”剪报上的字很工整，唯独日期旁多了一道铅笔痕。" },
            { speaker: "旁白", text: "旧馆的值班表上，却又是另一套说法。" },
          ]);
        }
        return true;
      }
      case "gate.bell": {
        if (itemId) return noUse(itemId);
        say([{ speaker: "旁白", text: "门环上缠着旧胶线，碰一下就闷闷地响。楼里的钟没有应声。" }]);
        return true;
      }
      case "gate.enter": {
        if (itemId) return noUse(itemId);
        if (!get().flags.envelope_read) {
          say([{ speaker: "旁白", text: "侧门没有锁。可铁门上那只信封还在雨里，先看看它。" }]);
          return true;
        }
        if (get().go("lobby") && !get().flags.lobby_entered) {
          set((state) => ({ flags: { ...state.flags, lobby_entered: true } }));
          say([
            { speaker: "旁白", text: "雨声被门关在身后。大厅里，一座旧钟停在九点三十分。" },
            { speaker: "旁白", text: "墙上的拆除告示卷起一角。这里只剩几个小时了。" },
          ]);
        }
        return true;
      }

      // ── 一层大厅 ──────────────────────────────────────
      case "lobby.clock": {
        const s = get();
        if (itemId) {
          if (itemId === "pendulum") {
            if (s.flags.clock_fixed) return noUse(itemId);
            set({ items: s.items.filter((x) => x !== "pendulum") });
            get().grant({ flags: { clock_fixed: true } });
            say([
              { speaker: "旁白", text: "黄铜摆锤扣进空槽。钟腹里“咔”地响了一声，摆锤开始左右摆。" },
              { speaker: "旁白", text: "它没有报时。钟面还停在九点三十分，只是像终于肯再走一步了。" },
              { speaker: "手记", text: "再去看看钟面。把该留在初更的纸对好，就可以拨钟。" },
            ]);
            return true;
          }
          return noUse(itemId);
        }
        if (!get().flags.clock_fixed) {
          say([
            { speaker: "旁白", text: "钟停在九点三十分。摆锤的位置空着，积灰里有一圈干净的圆印。" },
            { speaker: "旁白", text: "只有钟摆没有动。它缺了一块能摆起来的东西。" },
          ]);
          return true;
        }
        get().openOverlay("clock");
        return true;
      }
      case "lobby.counter": {
        if (itemId) return noUse(itemId);
        get().go("counter");
        return true;
      }
      case "lobby.catalog": {
        if (itemId) return noUse(itemId);
        if (!get().flags.catalog_read) {
          get().grant({ flags: { catalog_read: true } });
          say([
            { speaker: "旁白", text: "目录柜的抽屉按年份排到 1999。11 月 7 日那一格，只有一张索引卡。" },
            { speaker: "旁白", text: "上面只写着一个卷号：117。" },
            { speaker: "手记", text: "11 月 7 日，1999 年。档案室那只抽屉是三位数字锁。" },
          ]);
        } else {
          say([{ speaker: "旁白", text: "索引卡上还是那个数字：117。" }]);
        }
        return true;
      }
      case "lobby.lostBox": {
        if (itemId) return noUse(itemId);
        if (!get().flags.lost_box_opened) {
          get().grant({
            items: ["old_radio", "flash_bulb"],
            flags: { lost_box_opened: true },
          });
          say([
            { speaker: "旁白", text: "失物招领盒里压着一只没有电池的旧对讲机，和一只还没碎的闪光泡。" },
            { speaker: "旁白", text: "两样旧东西。像有人提前替今晚准备好的。" },
          ]);
        } else {
          say([{ speaker: "旁白", text: "盒底只剩一张泡烂的标签。没有别的了。" }]);
        }
        return true;
      }
      case "lobby.basementDoor": {
        const s = get();
        if (s.flags.basement_unlocked) {
          if (itemId === "basement_key") {
            get().go("basement");
            return true;
          }
          if (itemId) return noUse(itemId);
          get().go("basement");
          return true;
        }
        if (itemId === "basement_key") {
          get().grant({ flags: { basement_unlocked: true } });
          if (get().go("basement")) {
            say([{ speaker: "旁白", text: "钥匙很涩，转到底才开。水汽从楼梯下面漫上来，带着铁锈味。" }]);
          }
          return true;
        }
        if (itemId) return noUse(itemId);
        say([{ speaker: "旁白", text: "通往地下的门锁着，锁孔里全是锈。" }]);
        return true;
      }
      case "lobby.stairs": {
        if (itemId) return noUse(itemId);
        get().go("corridor");
        return true;
      }
      case "lobby.toGate": {
        if (itemId) return noUse(itemId);
        get().go("gate");
        return true;
      }

      // ── 借阅台 ─────────────────────────────────────────
      case "counter.roster": {
        const s = get();
        if (itemId) {
          if (itemId === "rubbing_kit") {
            if (hasEvidence(s, "name_rubbing")) {
              say([{ speaker: "旁白", text: "纸面已经拓过了。凹痕里的字，都留在了手记上。" }]);
              return true;
            }
            set({
              items: uniquePush(
                s.items.filter((x) => x !== "rubbing_kit"),
                "pencil",
              ),
            });
            get().grant({
              evidence: ["name_rubbing"],
              flags: { roster_seen: true, name_rubbing_done: true },
            });
            say([
              { speaker: "旁白", text: "你把薄纸按在刮空的那一格上，用铅笔侧锋一遍遍擦过。" },
              { speaker: "旁白", text: "纸背的凹痕里，慢慢浮出三个灰色的字。" },
              { speaker: "旁白", mood: "letter", text: "周 有 德。" },
              { speaker: "旁白", text: "笔画很实，像写字的人手腕很稳。" },
            ]);
            return true;
          }
          if (itemId === "pencil" || itemId === "blank_slip") {
            say([{ speaker: "旁白", text: "这样拓不出字。得先用铅笔卷起薄纸，做成拓印的工具。" }]);
            return true;
          }
          return noUse(itemId);
        }
        if (!hasEvidence(s, "roster_gash")) {
          get().grant({ evidence: ["roster_gash"], flags: { roster_seen: true } });
          say([
            { speaker: "旁白", text: "墙上贴着 1999 年的值班表。11 月 7 日那一行，姓名格被刀片刮得只剩纸絮。" },
            { speaker: "旁白", text: "备注栏的“擅离职守”四个字却是整齐打印的——刀口绕开了它。" },
            { speaker: "手记", text: "纸絮下面也许还留着写字时的凹痕。得找能拓印的东西。" },
          ]);
        } else {
          say([
            { speaker: "旁白", text: "姓名格被刮空了。“擅离职守”四个字，是后来整齐打印上去的。" },
            ...(hasEvidence(s, "name_rubbing")
              ? [{ speaker: "旁白" as const, text: "纸絮下面，是你拓出来的三个字：周有德。" }]
              : [{ speaker: "手记" as const, text: "凹痕还在。铅笔和一张薄纸，也许能把它拓出来。" }]),
          ]);
        }
        return true;
      }
      case "counter.chen": {
        if (itemId) return noUse(itemId);
        get().openConversation("chen_counter");
        return true;
      }
      case "counter.pencil": {
        if (itemId) return noUse(itemId);
        const s = get();
        if (!s.flags.took_pencil) {
          get().grant({ items: ["pencil"], flags: { took_pencil: true } });
          say([{ speaker: "旁白", text: "铅笔系在一根旧线上，线头断了。还能写，也能当别的用。" }]);
        }
        return true;
      }
      case "counter.slips": {
        if (itemId) return noUse(itemId);
        const s = get();
        if (!s.flags.took_slip) {
          get().grant({ items: ["blank_slip"], flags: { took_slip: true } });
          say([{ speaker: "旁白", text: "一沓很薄的过期凭条。纸薄，正适合把凹痕拓下来。" }]);
        }
        return true;
      }
      case "counter.bell": {
        if (itemId) return noUse(itemId);
        say([{ speaker: "旁白", text: "铜铃生了一层绿锈，摇不响。" }]);
        return true;
      }
      case "counter.exit": {
        if (itemId) return noUse(itemId);
        get().go("lobby");
        return true;
      }

      // ── 二楼走廊 ───────────────────────────────────────
      case "corridor.wall": {
        const s = get();
        if (itemId === "flashlight") {
          if (!s.flags.corridor_lit) {
            get().grant({ flags: { corridor_lit: true } });
            say([
              { speaker: "旁白", text: "手电光爬上墙裙。四道笔直的划痕露了出来，最下面那道还发湿。" },
              {
                speaker: "张明",
                voice: "n1_corridor#3",
                mood: "tense",
                text: "等等，别动，我对焦。取景框里……划痕后头好像站着个人。",
              },
              { speaker: "手记", text: "现在光够了。装上闪光泡的相机，应该能把那一瞬留下。" },
            ]);
          } else {
            say([{ speaker: "旁白", text: "手电照着那四道划痕。最下面那道，还是湿的。" }]);
          }
          return true;
        }
        if (itemId === "camera_ready") {
          if (!s.flags.corridor_lit) {
            say([{ speaker: "旁白", text: "太暗了，取景器里只有黑。先想办法把墙照亮。" }]);
            return true;
          }
          if (hasEvidence(s, "photo_scratch")) {
            say([{ speaker: "旁白", text: "照片已经拍下来了。再按快门，也只会多一张一样的影子。" }]);
            return true;
          }
          get().triggerFlash();
          get().grant({ evidence: ["photo_scratch"], flags: { photo_taken: true } });
          say([
            { speaker: "旁白", text: "闪光灯亮了一下。黑暗里，走廊尽头好像有人站着。" },
            { speaker: "旁白", text: "相纸吐出来。灯灭下去那一下，照片上留下一道穿制服的轮廓，看不清脸。" },
          ]);
          return true;
        }
        if (itemId === "old_camera") {
          say([
            {
              speaker: "旁白",
              text: s.flags.corridor_lit
                ? "镜头座空着，缺一只闪光泡。"
                : "镜头座空着，而且太暗了。先找闪光泡，再把墙照亮。",
            },
          ]);
          return true;
        }
        if (itemId === "old_flashlight") {
          say([{ speaker: "旁白", text: "手电的电池仓空着。光圈连闪都不肯闪一下。" }]);
          return true;
        }
        if (itemId) return noUse(itemId);
        if (!s.flags.corridor_lit) {
          say([
            { speaker: "旁白", text: "灯光一闪就灭。墙上能看见几道直直的凹痕，却看不清全貌。" },
            { speaker: "旁白", text: "得先把它照亮。" },
          ]);
        } else {
          say([
            { speaker: "旁白", text: "四道划痕，最下面那道还发湿。划痕尽头……像站过一个穿制服的人。" },
          ]);
        }
        return true;
      }
      case "corridor.zhang": {
        if (itemId) return noUse(itemId);
        get().openConversation("zhang_corridor");
        return true;
      }
      case "corridor.bag": {
        if (itemId) return noUse(itemId);
        if (!get().flags.zhang_bag_searched) {
          get().grant({
            items: ["camera_strap", "black_tape"],
            flags: { zhang_bag_searched: true },
          });
          say([
            { speaker: "旁白", text: "包侧袋里塞着一段帆布带，还有半卷相机用的黑胶布。" },
            { speaker: "旁白", text: "都是些不起眼的东西。在这种地方，越不起眼越好。" },
          ]);
        }
        return true;
      }
      case "corridor.sill": {
        if (itemId) return noUse(itemId);
        if (!get().flags.took_flashlight) {
          get().grant({ items: ["old_flashlight"], flags: { took_flashlight: true } });
          say([
            { speaker: "旁白", text: "窗台上搁着一只旧手电。电池仓空着，玻璃上蒙着雨汽。" },
          ]);
        }
        return true;
      }
      case "corridor.archiveDoor": {
        if (itemId) return noUse(itemId);
        get().go("archive");
        return true;
      }
      case "corridor.extraDoor": {
        if (itemId) return noUse(itemId);
        if (get().phase < 2) return true;
        const s = get();
        if (!s.flags.floor3_found) {
          set({ flags: { ...s.flags, floor3_found: true } });
          if (get().go("floor3")) {
            say([
              { speaker: "旁白", text: "刚才上楼时这里明明是一面墙。现在墙上多出一扇窄门，门缝里有一线光。" },
              { speaker: "旁白", text: "你伸手推了一下。门后不是墙，是一段往上的木楼梯。" },
            ]);
          }
        } else {
          get().go("floor3");
        }
        return true;
      }
      case "corridor.toLobby": {
        if (itemId) return noUse(itemId);
        get().go("lobby");
        return true;
      }

      // ── 档案室 ─────────────────────────────────────────
      case "archive.drawer": {
        if (itemId) return noUse(itemId);
        const s = get();
        if (!s.flags.archive_drawer_open) {
          get().openOverlay("archiveLock");
        } else {
          say([{ speaker: "旁白", text: "抽屉空着。副本已经收进手记里了。" }]);
        }
        return true;
      }
      case "archive.master": {
        if (itemId) return noUse(itemId);
        const s = get();
        if (!hasEvidence(s, "master_roster")) {
          get().grant({ evidence: ["master_roster"] });
          say([
            { speaker: "旁白", text: "镜框里是母本。姓名栏同样被刮空，刀口和借阅台那张完全一个角度。" },
            {
              speaker: "张明",
              voice: "n2_archive#3",
              mood: "tense",
              text: "连母本都改过。这事不是一个学生做得到的。",
            },
          ]);
        } else {
          say([{ speaker: "旁白", text: "母本上的刀口很整齐。借阅台那张，也是同一个角度。" }]);
        }
        return true;
      }
      case "archive.pendulum": {
        if (itemId) return noUse(itemId);
        const s = get();
        if (!s.flags.took_pendulum) {
          get().grant({ items: ["pendulum"], flags: { took_pendulum: true } });
          say([
            { speaker: "旁白", text: "墙角旧木盒里躺着一枚黄铜摆锤，底部刻着“馆钟·丙辰”。" },
            { speaker: "旁白", text: "它和大厅那只钟的缺口，看起来正好配成一对。" },
          ]);
        }
        return true;
      }
      case "archive.table": {
        if (itemId) return noUse(itemId);
        say([
          { speaker: "旁白", text: "登记簿翻到 11 月 7 日。边角是湿的，像有人刚合上。" },
          { speaker: "旁白", text: "旁边那只蓝色硬壳夹里只有一张便签：“表已补，别再翻。”" },
          { speaker: "手记", text: "有人不希望这一页被翻。" },
        ]);
        return true;
      }
      case "archive.chen": {
        if (itemId) return noUse(itemId);
        get().openConversation("chen_archive");
        return true;
      }
      case "archive.exit": {
        if (itemId) return noUse(itemId);
        get().go("corridor");
        return true;
      }

      // ── 地下室 ─────────────────────────────────────────
      case "basement.fusebox": {
        const s = get();
        if (itemId === "fuse_kit") {
          if (s.flags.basement_power) {
            say([{ speaker: "旁白", text: "保险丝已经装好了。电流声很稳。" }]);
            return true;
          }
          set({ items: s.items.filter((x) => x !== "fuse_kit") });
          get().triggerFlash();
          get().grant({ flags: { basement_power: true } });
          say([
            { speaker: "旁白", text: "保险丝卡进槽里，灯丝一红。抽水泵重重地咳了一声，水开始退。" },
            { speaker: "旁白", text: "地下室亮起来了。水退到脚踝以下，尽头那只泡软的纸箱露了出来。" },
          ]);
          return true;
        }
        if (itemId) return noUse(itemId);
        if (s.flags.basement_power) {
          say([{ speaker: "旁白", text: "电流声很稳。灯是这半个小时里最不像旧馆的东西。" }]);
        } else {
          say([
            { speaker: "旁白", text: "配电箱缺了一枚熔丝，铜槽里全是潮气。得找能绝缘的东西把它接起来。" },
            { speaker: "手记", text: "工作台上有能用的金属。还需要一样能包住它的东西。" },
          ]);
        }
        return true;
      }
      case "basement.crate": {
        if (itemId) return noUse(itemId);
        const s = get();
        if (!s.flags.basement_power) {
          say([{ speaker: "旁白", text: "水淹到箱口，纸箱泡得发软，过不去。先得让水退下去。" }]);
          return true;
        }
        if (!hasEvidence(s, "report_half")) {
          get().grant({ evidence: ["report_half"], flags: { crate_opened: true } });
          say([
            { speaker: "旁白", text: "存根从纸箱里滑出来。1999 年 10 月的验收记录，结论栏空着，右半边被齐口撕掉。" },
            {
              speaker: "张明",
              voice: "n2_basement#3",
              mood: "calm",
              text: "这张别拿去洗，直接收好。剩下半张也是证据。",
            },
          ]);
        } else {
          say([{ speaker: "旁白", text: "纸箱里只剩泡烂的旧报纸。没有别的了。" }]);
        }
        return true;
      }
      case "basement.chain": {
        const s = get();
        if (itemId === "long_hook") {
          if (!s.flags.basement_power) {
            say([{ speaker: "旁白", text: "灯没亮，暗处看不清链子那头。先让地下室有光。" }]);
            return true;
          }
          if (!hasEvidence(s, "door_marks")) {
            get().grant({
              evidence: ["door_marks", "repair_slip"],
              flags: { chain_pulled: true },
            });
            say([
              { speaker: "旁白", text: "长钩勾住链环，你把链子拉直。那一头正对着疏散门内侧的把手——" },
              { speaker: "旁白", text: "两道勒痕，一道旧的，一道新的。墙根有一道横向磨痕。钩子是开着的。" },
              { speaker: "旁白", text: "一张维修单从门框边飘下来。付款人空白，只盖着一枚认不出的签名章。" },
              {
                speaker: "老周",
                voice: "n2_chain#2",
                mood: "sad",
                text: "那道门，我从来没锁过。",
              },
            ]);
          } else {
            say([{ speaker: "旁白", text: "链子已经拉直了。把手上的旧痕和新痕，隔着水光还在那里。" }]);
          }
          return true;
        }
        if (itemId) return noUse(itemId);
        if (!s.flags.basement_power) {
          say([{ speaker: "旁白", text: "铁链垂在暗处，只能看见末端开口的钩子在轻轻晃。" }]);
        } else if (!hasEvidence(s, "door_marks")) {
          say([{ speaker: "旁白", text: "铁链挂得太高。得找根长一点的东西，够到它。" }]);
        } else {
          say([{ speaker: "旁白", text: "链子被拽直以后，正对着疏散门内侧。两道勒痕，一旧一新。" }]);
        }
        return true;
      }
      case "basement.workbench": {
        if (itemId) return noUse(itemId);
        const s = get();
        if (!s.flags.workbench_searched) {
          get().grant({
            items: ["wire", "iron_hook"],
            flags: { workbench_searched: true },
          });
          say([
            { speaker: "旁白", text: "工作台的铁皮盒里有一小卷裸铜线，还有一只磨亮的铁钩。" },
            { speaker: "旁白", text: "钩柄上缠过什么，留下了两道浅槽。" },
          ]);
        }
        return true;
      }
      case "basement.door": {
        if (itemId) return noUse(itemId);
        const s = get();
        if (s.flags.chain_pulled) {
          say([
            { speaker: "旁白", text: "把手朝里。一个人若在里面，要出去，得先解开那条链。" },
            { speaker: "旁白", text: "钩子是开的，可旧痕还在。" },
          ]);
        } else {
          say([{ speaker: "旁白", text: "一扇厚重的疏散门。门缝里渗着冷光，铁链的影子斜斜压在把手上。" }]);
        }
        return true;
      }
      case "basement.exit": {
        if (itemId) return noUse(itemId);
        get().go("lobby");
        return true;
      }

      // ── 三层回廊 ───────────────────────────────────────
      case "floor3.duty": {
        const s = get();
        if (s.phase < 3) {
          say([{ speaker: "旁白", text: "门缝里隔着水汽，能看见光，却怎么都推不开。像还差一次钟声。" }]);
          return true;
        }
        if (itemId === "brass_key") {
          if (!s.flags.duty_unlocked) {
            get().grant({ flags: { duty_unlocked: true } });
            if (get().go("duty")) {
              say([{ speaker: "旁白", text: "钥匙拧到底。门没有锁舌弹开的声音，只是自己往里让了一线。" }]);
            }
          } else {
            get().go("duty");
          }
          return true;
        }
        if (itemId) return noUse(itemId);
        if (s.flags.duty_unlocked) {
          get().go("duty");
          return true;
        }
        if (!s.flags.duty_door_warned) {
          set({ flags: { ...s.flags, duty_door_warned: true } });
          say([
            {
              speaker: "张明",
              voice: "n3_duty#3",
              mood: "tense",
              text: "值班室。门牌早就摘了，就剩门上这一张纸。拍一张就走，这扇门你别敲。",
            },
            { speaker: "旁白", text: "门把下方是一个旧式铜锁孔。林晚信里的那把钥匙，应该插得进去。" },
          ]);
        } else {
          say([{ speaker: "旁白", text: "门锁着。铜钥匙应该插得进去。" }]);
        }
        return true;
      }
      case "floor3.roof": {
        const s = get();
        if (s.phase < 3) {
          say([{ speaker: "旁白", text: "铁门缝里隔着水汽，雨的气味从缝里漏进来。还差一次钟声。" }]);
          return true;
        }
        if (itemId) return noUse(itemId);
        if (!s.flags.roof_unlocked) {
          get().grant({ flags: { roof_unlocked: true } });
          if (get().go("roof")) {
            say([
              { speaker: "旁白", text: "门轴锈得厉害，你用肩膀压上去才推开。冷雨一下打在脸上。" },
              { speaker: "旁白", text: "天台上积着一层水，映着对面新馆的灯。" },
            ]);
          }
        } else {
          get().go("roof");
        }
        return true;
      }
      case "floor3.darkStairs": {
        if (itemId) return noUse(itemId);
        if (get().phase < 3) return true;
        get().openConfirm({
          title: "多出来的那一层",
          body: "栏杆尽头本来没有台阶。往下再走一层，这栋楼就不一定把你送回原处了。手记会替你留着，但今晚的结局会改变。再往下，会有一张骤然凑近的脸，伴着雪花噪点和心跳巨响——不擅受惊的话，先把音效调小一些。",
          confirmLabel: "继续往下走",
          cancelLabel: "退回栏杆旁",
          danger: true,
          onConfirm: () => {
            get().startEnding("E5");
          },
        });
        return true;
      }
      case "floor3.exit": {
        if (itemId) return noUse(itemId);
        get().go("corridor");
        return true;
      }

      // ── 值班室 ─────────────────────────────────────────
      case "duty.log": {
        if (itemId) return noUse(itemId);
        const s = get();
        if (!hasEvidence(s, "duty_log")) {
          get().grant({ evidence: ["duty_log"], flags: { duty_log_found: true } });
          say([
            { speaker: "旁白", text: "11 月 7 日，值班人栏里手写着三个字：周有德。这一格没人刮过。" },
            { speaker: "旁白", text: "前面的巡视、设备、交接三格都填满了。21:30，巡视情况只写了一句：" },
            { speaker: "旁白", mood: "letter", text: "“胸口发闷，先去躺一会儿。”" },
            { speaker: "旁白", text: "后面三格空着。" },
          ]);
        } else {
          say([
            { speaker: "旁白", text: "“11 月 7 日。值班人：周有德。21:30：胸口发闷，先去躺一会儿。”后面三格空着。" },
          ]);
        }
        return true;
      }
      case "duty.cup": {
        if (itemId) return noUse(itemId);
        say([{ speaker: "旁白", text: "杯沿缺了一小块瓷，茶已经凉透。杯底留着一圈浅褐色的印子。" }]);
        return true;
      }
      case "duty.coat": {
        if (itemId) return noUse(itemId);
        say([{ speaker: "旁白", text: "制服洗得发白，肩章拆掉了，胸口别着一粒没扣的纽扣。袖口磨得发亮。" }]);
        return true;
      }
      case "duty.window": {
        if (itemId) return noUse(itemId);
        say([{ speaker: "旁白", text: "从这里能望见新馆的门厅。雨把那些灯抹成一条一条的，像还没干的墨。" }]);
        return true;
      }
      case "duty.exit": {
        if (itemId) return noUse(itemId);
        get().go("floor3");
        return true;
      }

      // ── 天台 ───────────────────────────────────────────
      case "roof.chest": {
        if (itemId) return noUse(itemId);
        const s = get();
        if (!s.flags.chest_opened) {
          get().grant({ items: ["tangled_tape"], flags: { chest_opened: true } });
          say([
            { speaker: "旁白", text: "盒盖和盒口之间错开一道缝，露出半截塑料。里面是一盘磁带，带芯被扯出来，缠成一团。" },
            {
              speaker: "张明",
              voice: "n3_roof#3",
              mood: "tense",
              text: "箱盖上有一块干的地方，别处都湿了。不久前有人掀开过，又压回去。",
            },
          ]);
        } else {
          say([{ speaker: "旁白", text: "铁盒空了。盒底只留下一圈带芯压出的圆印。" }]);
        }
        return true;
      }
      case "roof.recorder": {
        const s = get();
        if (itemId === "wound_tape") {
          if (s.flags.tape_played) {
            say([{ speaker: "旁白", text: "带子已经放过了。录音机里，还留着一点磁带转动的余温。" }]);
            return true;
          }
          set({ items: s.items.filter((x) => x !== "wound_tape") });
          get().grant({ evidence: ["lin_tape"], flags: { tape_played: true } });
          say([
            { speaker: "旁白", text: "磁带落进带仓。你按下播放键，旧录音机轻轻一颤。" },
            {
              speaker: "林晚",
              voice: "n3_tape#1",
              mood: "memory",
              text: "我不想把事情闹到翻案，我只求他名字旁边不要再留着那四个字。",
            },
            { speaker: "旁白", text: "录音机自动倒带，雨声慢慢漫过一切。" },
            { speaker: "旁白", text: "你抬头时，栏杆那头已经站了一个人，背对着这边，望着对面楼的灯。" },
            {
              speaker: "老周",
              voice: "n3_tape#4",
              mood: "sad",
              text: "那面墙搬过去以后，我再也没有走近过。",
            },
          ]);
          return true;
        }
        if (itemId) return noUse(itemId);
        if (s.flags.tape_played) {
          say([
            {
              speaker: "林晚",
              voice: "n3_tape#1",
              mood: "memory",
              text: "我不想把事情闹到翻案，我只求他名字旁边不要再留着那四个字。",
            },
            { speaker: "旁白", text: "录音机自动倒带。雨声又漫了上来。" },
          ]);
        } else {
          say([
            { speaker: "旁白", text: "旧录音机的带仓空着。电池仓里居然还有电。" },
            { speaker: "手记", text: "得有能放的磁带。铁盒里那盘，带芯缠成了一团。" },
          ]);
        }
        return true;
      }
      case "roof.zhou": {
        if (itemId) return noUse(itemId);
        if (!get().flags.tape_played) return true;
        get().openConversation("zhou_roof");
        return true;
      }
      case "roof.city": {
        if (itemId) return noUse(itemId);
        say([
          {
            speaker: "旁白",
            text: "新馆门厅的灯很亮。旧馆明早九点就要拆，那里会替它记住一个名字——只是暂时还不是“那个人”。",
          },
        ]);
        return true;
      }
      case "roof.exit": {
        if (itemId) return noUse(itemId);
        get().go("floor3");
        return true;
      }
    }
    return false;
  };

  return {
    ...createCoreState(),
    screen: "title",
    dialogue: null,
    overlay: null,
    conversation: null,
    selectedItem: null,
    notice: null,
    confirm: null,
    phaseBanner: null,
    flashTick: 0,
    radioBusy: false,

    requestNewGame: () => {
      const s = get();
      if (s.started) {
        get().openConfirm({
          title: "重新开始这一夜？",
          body: "现在的手记和调查进度会被覆盖；结局图鉴和声音设置会留下。",
          confirmLabel: "重新开始",
          cancelLabel: "先不",
          onConfirm: () => get().beginNewGame(),
        });
      } else {
        get().beginNewGame();
      }
    },

    beginNewGame: () => {
      const fresh = startNewRun(get());
      set({
        ...fresh,
        screen: "game",
        overlay: "intro",
        dialogue: null,
        conversation: null,
        selectedItem: null,
        notice: null,
        confirm: null,
        phaseBanner: null,
        flashTick: 0,
        radioBusy: false,
      });
    },

    continueGame: () => {
      set({
        screen: "game",
        overlay: null,
        dialogue: null,
        conversation: null,
        confirm: null,
        selectedItem: null,
      });
    },

    returnToTitle: () => {
      set({
        screen: "title",
        overlay: null,
        dialogue: null,
        conversation: null,
        selectedItem: null,
        confirm: null,
        phaseBanner: null,
        radioBusy: false,
      });
    },

    finishIntro: () => {
      const s = get();
      set({
        overlay: null,
        flags: { ...s.flags, intro_seen: true },
      });
    },

    openOverlay: (overlay) => {
      set({ overlay, conversation: null, selectedItem: null });
      if (overlay === "evidence" || overlay === "journal" || overlay === "map" || overlay === "settings") {
        set({ dialogue: null });
      }
    },

    closeOverlay: () => set({ overlay: null }),
    dismissPhaseBanner: () => set({ phaseBanner: null }),
    triggerFlash: () => set((state) => ({ flashTick: state.flashTick + 1 })),

    notify: (kind, title, body, icon) => {
      set({ notice: newNotice(kind, title, body, icon) });
    },
    dismissNotice: () => set({ notice: null }),

    grant,

    openDialogue: (lines, after = null) => {
      if (lines.length === 0) {
        set({ dialogue: null });
        after?.();
        return;
      }
      set({
        dialogue: { lines, index: 0, after },
        conversation: null,
        selectedItem: null,
        overlay: null,
      });
    },

    advanceDialogue: () => {
      const d = get().dialogue;
      if (!d) return;
      if (d.index + 1 < d.lines.length) {
        set({ dialogue: { ...d, index: d.index + 1 } });
      } else {
        const after = d.after;
        set({ dialogue: null });
        after?.();
      }
    },

    skipDialogue: () => {
      const d = get().dialogue;
      if (!d) return;
      const after = d.after;
      set({ dialogue: null });
      after?.();
    },

    openConversation,
    closeConversation: () => set({ conversation: null }),

    chooseTopic: (topicId) => {
      const s = get();
      const conv = s.conversation;
      const topic = getTopic(topicId);
      if (!conv || !topic || !topic.conversations.includes(conv) || !topic.visible(s)) return;
      const lines = topic.lines(s);
      const effects = topic.effects?.(s);
      if (effects) {
        get().grant({
          flags: effects.flags?.length
            ? Object.fromEntries(effects.flags.map((flag) => [flag, true]))
            : undefined,
          items: effects.items,
          evidence: effects.evidence,
        });
      }
      set({ conversation: null });
      get().openDialogue(lines, () => set({ conversation: conv }));
    },

    go,
    travel: (scene) => {
      if (!isSceneUnlocked(get(), scene)) {
        get().notify("info", "还过不去", "那扇门现在还走不通。");
        return;
      }
      get().go(scene);
    },

    selectItem: (id) => {
      if (id && !get().items.includes(id)) return;
      set((state) => ({ selectedItem: state.selectedItem === id ? null : id }));
    },

    combineItems: (a, b) => {
      const s = get();
      if (a === b || !s.items.includes(a) || !s.items.includes(b)) return false;
      const recipe = findRecipe(a, b);
      if (!recipe) {
        get().notify(
          "info",
          "拼不到一起",
          `【${ITEMS[a].name}】和【${ITEMS[b].name}】放在一起，没有反应。`,
        );
        return false;
      }
      const nextItems = s.items.filter((id) => id !== a && id !== b);
      if (!nextItems.includes(recipe.result)) nextItems.push(recipe.result);
      set({ items: nextItems, selectedItem: null });
      get().notify("success", `合成 · ${ITEMS[recipe.result].name}`, recipe.note, recipe.result);

      if (recipe.result === "radio" && !s.flags.radio_online) {
        set({ flags: { ...s.flags, radio_online: true } });
        say([
          { speaker: "旁白", text: "对讲机的背光闪了一下。先是一阵雨声，然后是一个年长男人的声音——" },
          {
            speaker: "老周",
            voice: "n1_zhou#0",
            mood: "radio",
            text: "闭馆了。你不该来这里。",
          },
          {
            speaker: "旁白",
            text: "频道里只剩沙沙声。旋钮停在“值班室”。你握着它，觉得它还会再响。",
          },
        ]);
      }
      return true;
    },

    clickHotspot: (rawId) => {
      const initial = get();
      const def = HOTSPOT_BY_ID[rawId];
      if (!def || def.scene !== initial.scene) return;
      if (def.visible && !def.visible(initial)) return;
      if (initial.overlay || initial.dialogue || initial.conversation || initial.confirm) return;
      // 校验当前场景的热点列表，防止在某些状态下点到已隐藏的按钮。
      if (!getHotspotsForScene(initial, initial.scene).some((h) => h.id === rawId)) return;
      const itemId = initial.selectedItem && initial.items.includes(initial.selectedItem)
        ? initial.selectedItem
        : null;
      set({ selectedItem: null });
      const handled = runHotspot(rawId, itemId);
      if (!handled) {
        if (itemId) {
          get().notify(
            "info",
            "没有反应",
            `【${ITEMS[itemId].name}】放在这里，似乎没有用。`,
          );
        }
      }
    },

    connectEvidence: (a, b, relation) => {
      const s = get();
      if (!s.evidence.includes(a) || !s.evidence.includes(b)) {
        return { ok: false, status: "missing", message: "证据板上还没有这两张卡。" };
      }
      if (a === b) {
        get().notify("info", "同一张纸", "同一张纸不能和自己拧成一根线。");
        return { ok: false, status: "same", message: "同一张纸不能和自己连线。" };
      }
      const link = findLink(a, b);
      if (!link) {
        const message = "线头没有咬住。再读一遍两张纸上的字。";
        get().notify("info", "没有对上", message);
        return { ok: false, status: "no-pair", message };
      }
      const matched = resolveLink(a, b, relation);
      if (!matched) {
        const message = `这两张确实能连。再想想它们是怎么对上的：${RELATION_INFO[relation].long}`;
        get().notify("info", "线型不对", message);
        return { ok: false, status: "wrong-relation", message };
      }
      if (s.edges.some((e) => e.insight === matched.insight)) {
        const message = "这条线已经系上了。";
        get().notify("info", "已经连过", message);
        return { ok: true, status: "already", insight: matched.insight, message };
      }
      const edge: Edge = {
        a: matched.a,
        b: matched.b,
        relation: matched.relation,
        insight: matched.insight,
      };
      const insight = INSIGHTS[matched.insight];
      set({
        edges: [...s.edges, edge],
        insights: s.insights.includes(matched.insight)
          ? s.insights
          : [...s.insights, matched.insight],
        notice: newNotice("insight", `推论 · ${insight.title}`, insight.text, "insight"),
      });
      return { ok: true, status: "linked", insight: matched.insight };
    },

    tryArchiveCode: (code) => {
      const s = get();
      if (code.trim() !== "117") return false;
      if (s.flags.archive_drawer_open) return true;
      get().grant({
        evidence: ["shift_copy"],
        items: ["basement_key", "battery_radio", "battery_aa"],
        flags: { archive_drawer_open: true },
      });
      set({ overlay: null });
      say(
        [
          {
            speaker: "旁白",
            mood: "tense",
            text: "就在锁舌退开的那一瞬，有什么东西贴到了你眼前——血污、眼镜、咬紧的牙关。只是一闪，就没了。",
          },
          {
            speaker: "旁白",
            text: "刚刚是什么？你扶着桌沿缓了两秒，心跳还在追那半秒的画面。大概是在雨里泡了整晚，眼花了——你这么告诉自己，把视线重新按回抽屉里。",
          },
          { speaker: "旁白", text: "抽屉里垫着一份蓝色硬壳副本，纸边卷翘，像刚被人翻过。" },
          { speaker: "旁白", text: "“代班”那一栏干干净净——没有字，也没有刮过的痕迹。" },
          { speaker: "旁白", text: "线圈里还压着两把钥匙形状的东西和几节电池。你把它们一并收好。" },
          { speaker: "旁白", text: "台灯的光忽然被一片影子盖住了。" },
          {
            speaker: "陈老师",
            voice: "n2_chen#1",
            mood: "tense",
            text: "档案室夜里不开放。你手上这份，现在交给我。",
          },
          { speaker: "旁白", text: "他伸手来收副本，拿了两下才拿稳。第二回只用两根指尖捏着，像怕沾到什么。" },
          {
            speaker: "陈老师",
            voice: "n2_chen#3",
            mood: "tense",
            text: "这份副本，不是给你看的。",
          },
        ],
        () => {
          if (!get().flags.chen_softened) get().openConversation("chen_archive");
        },
      );
      return true;
    },

    advancePhase: () => {
      const s = get();
      if (!canAdvancePhase(s)) return false;
      const target = nextPhase(s);
      if (!target) return false;
      set({ phase: target, overlay: null, phaseBanner: target, selectedItem: null });
      return true;
    },

    openConfirm: (request) => set({ confirm: request }),
    resolveConfirm: (accepted) => {
      const c = get().confirm;
      set({ confirm: null });
      if (accepted) c?.onConfirm();
    },

    startEnding: (id) => {
      const s = get();
      if (s.phase !== 3) return false;
      if (id === "E5") {
        // 只能从三层回廊的隐藏台阶确认进入；这里只校验阶段与场景，入口由热点控制。
        if (s.scene !== "floor3") return false;
      } else if (!FINAL_ENDING_IDS.includes(id)) {
        return false;
      } else if (!ENDING_DEFS[id].isAvailable(s)) {
        return false;
      }
      const checkpoint = makeCheckpoint(s);
      const wasSeenBefore = s.meta.seenEndings.includes(id);
      const seen = wasSeenBefore ? s.meta.seenEndings : [...s.meta.seenEndings, id];
      set({
        checkpoint,
        meta: { ...s.meta, seenEndings: seen },
        ending: { id, wasSeenBefore },
        overlay: null,
        dialogue: null,
        conversation: null,
        selectedItem: null,
        confirm: null,
        notice: null,
        phaseBanner: null,
      });
      return true;
    },

    restoreCheckpoint: () => {
      const s = get();
      if (!s.checkpoint) return;
      const restored = restoreCheckpoint(s, s.checkpoint);
      set({
        ...restored,
        screen: "game",
        overlay: null,
        dialogue: null,
        conversation: null,
        selectedItem: null,
        confirm: null,
        notice: null,
        phaseBanner: null,
      });
    },

    setSettings: (partial) => {
      const s = get();
      set({ settings: sanitizeSettings({ ...s.settings, ...partial }) });
    },

    sendRadio: async (rawText) => {
      const raw = rawText.trim().slice(0, 300);
      const s = get();
      if (!s.flags.radio_online) {
        get().notify("info", "电台没接通", "先把旧式对讲机和对讲机电池组合起来。");
        return;
      }
      if (!raw || s.radioBusy) return;
      const playerMessage = newRadioMessage("player", raw);
      set({ radioHistory: [...s.radioHistory, playerMessage].slice(-30), radioBusy: true });

      const afterPlayer = get();
      const intent = resolveRadioIntent(afterPlayer, raw);
      const flagsToSet: Record<string, boolean> = {};
      if (intent.setFlag) flagsToSet[intent.setFlag] = true;
      if (intent.addEvidence) flagsToSet.zhou_truth_told = true;
      if (intent.setFlag || intent.addEvidence) {
        get().grant({
          flags: Object.keys(flagsToSet).length ? flagsToSet : undefined,
          evidence: intent.addEvidence ? [intent.addEvidence] : undefined,
        });
      }

      let reply = intent.reply;
      let mode: RadioMessage["mode"] = "local";
      const config = onlineConfigFromState(get());
      if (config.enabled && config.apiKey && config.baseUrl && config.model && intent.kind === "other" && !isHintIntent(raw)) {
        try {
          reply = await requestOnlineReply(
            config,
            get(),
            raw,
            get().radioHistory.slice(0, -1),
          );
          mode = "online";
        } catch {
          reply = `${intent.reply}\n\n（在线模型没接通，已用本地共读回答。）`;
          mode = "fallback";
        }
      }
      const keeperMessage = newRadioMessage("keeper", reply, mode);
      set((state) => ({
        radioHistory: [...state.radioHistory, keeperMessage].slice(-30),
        radioBusy: false,
      }));
    },

    clearRadioHistory: () => {
      set({ radioHistory: [] });
    },
  };
});

export function pickCore(state: GameStore): CoreState {
  return {
    started: state.started,
    scene: state.scene,
    phase: state.phase,
    items: state.items,
    evidence: state.evidence,
    insights: state.insights,
    edges: state.edges,
    flags: state.flags,
    meta: state.meta,
    settings: state.settings,
    radioHistory: state.radioHistory,
    ending: state.ending,
    checkpoint: state.checkpoint,
  };
}

export function hydrateGameFromStorage(): CoreState | null {
  const saved = loadCoreFromStorage();
  if (saved) {
    useGame.setState({ ...saved });
  }
  return saved;
}

export function newGameCoreForTest(previous?: Pick<CoreState, "meta" | "settings">): CoreState {
  return createCoreState(previous);
}

/** 便于在浏览器/测试里从一张干净的纸开始；保留 meta 与 settings 的入口仍在 createCoreState。 */
export function installPersistence(): void {
  useGame.subscribe((state, prev) => {
    const changed =
      state.started !== prev.started ||
      state.scene !== prev.scene ||
      state.phase !== prev.phase ||
      state.items !== prev.items ||
      state.evidence !== prev.evidence ||
      state.insights !== prev.insights ||
      state.edges !== prev.edges ||
      state.flags !== prev.flags ||
      state.meta !== prev.meta ||
      state.settings !== prev.settings ||
      state.radioHistory !== prev.radioHistory ||
      state.ending !== prev.ending ||
      state.checkpoint !== prev.checkpoint;
    if (changed) saveCoreToStorage(pickCore(state));
  });
}

export function failHint(message: string): void {
  useGame.getState().notify("error", "还差一步", message);
}

export function getSelectedItemName(state: GameStore): string | null {
  return state.selectedItem ? ITEMS[state.selectedItem].name : null;
}

export { getHint, getHotspotsForScene, hotspotLabel, hasEvidence, hasInsight, hasItem };
