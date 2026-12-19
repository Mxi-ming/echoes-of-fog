import { beforeEach, describe, expect, it } from "vitest";
import {
  CORE_INSIGHTS,
  EVIDENCE_LINKS,
  INSIGHTS,
  MAIN_EVIDENCE,
} from "../data/evidence";
import { ENDING_DEFS, missingForEnding } from "../data/endings";
import { useGame } from "../game/store";
import { canAdvancePhase } from "../game/state";
import { clearDialogue, combine, freshGame, tap, travel, useOn } from "./helpers";

const coreLinks = EVIDENCE_LINKS.filter((l) => INSIGHTS[l.insight].core);

function connectCore(except?: string[]): void {
  for (const link of coreLinks) {
    if (except?.includes(link.insight)) continue;
    const result = useGame.getState().connectEvidence(link.a, link.b, link.relation);
    expect(result.ok, `${link.a} × ${link.b}`).toBe(true);
  }
}

function finishConversationTopic(topicId: string): void {
  useGame.getState().chooseTopic(topicId);
  clearDialogue();
  expect(useGame.getState().conversation).not.toBeNull();
}

describe("《雾屿回声》完整通关路线（不做 UI 操作，直接驱动 store）", () => {
  beforeEach(() => {
    freshGame();
  });

  it("初更→二更→三更→E1/E2/E4/E5 全部可达，回放不丢调查成果", () => {
    const game = () => useGame.getState();

    // 雨门
    tap("gate.envelope");
    expect(game().evidence).toContain("card_1999");
    expect(game().items).toContain("brass_key");
    expect(game().flags.envelope_read).toBe(true);
    tap("gate.notice");
    expect(game().evidence).toContain("memorial");
    tap("gate.enter");
    expect(game().scene).toBe("lobby");

    // 大厅
    tap("lobby.lostBox");
    expect(game().items).toEqual(expect.arrayContaining(["old_radio", "flash_bulb"]));
    tap("lobby.catalog");
    expect(game().flags.catalog_read).toBe(true);
    tap("lobby.clock");
    expect(game().flags.clock_fixed).toBeUndefined();

    // 借阅台：观察 → 拿物 → 合成 → 拓印
    tap("lobby.counter");
    expect(game().scene).toBe("counter");
    tap("counter.roster");
    expect(game().evidence).toContain("roster_gash");
    tap("counter.pencil");
    tap("counter.slips");
    expect(combine("pencil", "blank_slip")).toBe(true);
    expect(game().items).toContain("rubbing_kit");
    useOn("rubbing_kit", "counter.roster");
    expect(game().evidence).toContain("name_rubbing");
    expect(game().items).toContain("pencil");
    expect(game().items).not.toContain("rubbing_kit");
    expect(game().flags.name_rubbing_done).toBe(true);

    // 陈老师（借阅台）：先听问候，再用拓片换他松口
    tap("counter.chen");
    expect(game().conversation).toBe("chen_counter");
    expect(game().flags.chen_counter_greeted).toBe(true);
    finishConversationTopic("chen.showRubbing");
    expect(game().flags.chen_softened).toBe(true);
    finishConversationTopic("chen.fire");
    finishConversationTopic("chen.key");
    game().closeConversation();

    // 二楼走廊与档案室
    tap("counter.exit");
    tap("lobby.stairs");
    expect(game().scene).toBe("corridor");
    tap("corridor.zhang");
    expect(game().conversation).toBe("zhang_corridor");
    expect(game().items).toContain("old_camera");
    game().closeConversation();
    tap("corridor.bag");
    expect(game().items).toEqual(expect.arrayContaining(["camera_strap", "black_tape"]));
    tap("corridor.sill");
    expect(game().items).toContain("old_flashlight");
    tap("corridor.archiveDoor");
    expect(game().scene).toBe("archive");
    tap("archive.drawer");
    expect(game().overlay).toBe("archiveLock");
    expect(game().tryArchiveCode("116")).toBe(false);
    expect(game().flags.archive_drawer_open).toBeUndefined();
    expect(game().tryArchiveCode("117")).toBe(true);
    clearDialogue();
    expect(game().flags.archive_drawer_open).toBe(true);
    expect(game().evidence).toContain("shift_copy");
    expect(game().items).toEqual(expect.arrayContaining(["basement_key", "battery_radio", "battery_aa"]));
    tap("archive.master");
    expect(game().evidence).toContain("master_roster");
    tap("archive.pendulum");
    expect(game().items).toContain("pendulum");
    tap("archive.exit");

    // 三种合成 + 照亮 + 拍照
    expect(combine("old_flashlight", "battery_aa")).toBe(true);
    expect(combine("old_camera", "flash_bulb")).toBe(true);
    expect(combine("old_radio", "battery_radio")).toBe(true);
    expect(game().items).toContain("radio");
    expect(game().flags.radio_online).toBe(true);
    useOn("flashlight", "corridor.wall");
    expect(game().flags.corridor_lit).toBe(true);
    useOn("camera_ready", "corridor.wall");
    expect(game().evidence).toContain("photo_scratch");
    expect(game().flags.photo_taken).toBe(true);

    // 修钟与初更条件
    tap("corridor.toLobby");
    useOn("pendulum", "lobby.clock");
    expect(game().flags.clock_fixed).toBe(true);
    expect(game().items).not.toContain("pendulum");
    expect(canAdvancePhase(game())).toBe(true);
    tap("lobby.clock");
    expect(game().overlay).toBe("clock");
    expect(game().advancePhase()).toBe(true);
    expect(game().phase).toBe(2);
    expect(game().phaseBanner).toBe(2);
    game().dismissPhaseBanner();

    // 二更：三层回廊的门还没亮，先下地下室
    travel("corridor");
    tap("corridor.extraDoor");
    expect(game().scene).toBe("floor3");
    expect(game().flags.floor3_found).toBe(true);
    tap("floor3.duty");
    expect(game().scene).toBe("floor3");
    tap("floor3.exit");
    tap("corridor.toLobby");
    useOn("basement_key", "lobby.basementDoor");
    expect(game().scene).toBe("basement");
    expect(game().flags.basement_unlocked).toBe(true);
    tap("basement.fusebox");
    expect(game().flags.basement_power).toBeUndefined();
    tap("basement.workbench");
    expect(game().items).toEqual(expect.arrayContaining(["wire", "iron_hook"]));
    expect(combine("wire", "black_tape")).toBe(true);
    useOn("fuse_kit", "basement.fusebox");
    expect(game().flags.basement_power).toBe(true);
    expect(game().items).not.toContain("fuse_kit");
    tap("basement.crate");
    expect(game().evidence).toContain("report_half");
    expect(combine("iron_hook", "camera_strap")).toBe(true);
    useOn("long_hook", "basement.chain");
    expect(game().evidence).toEqual(expect.arrayContaining(["door_marks", "repair_slip"]));
    expect(game().flags.chain_pulled).toBe(true);
    tap("basement.exit");
    tap("lobby.clock");
    expect(game().advancePhase()).toBe(true);
    expect(game().phase).toBe(3);
    game().dismissPhaseBanner();

    // 三更：值班室 + 天台
    travel("floor3");
    useOn("brass_key", "floor3.duty");
    expect(game().scene).toBe("duty");
    expect(game().flags.duty_unlocked).toBe(true);
    tap("duty.log");
    expect(game().evidence).toContain("duty_log");
    tap("duty.exit");
    tap("floor3.roof");
    expect(game().scene).toBe("roof");
    expect(game().flags.roof_unlocked).toBe(true);
    tap("roof.chest");
    expect(game().items).toContain("tangled_tape");
    tap("roof.recorder");
    expect(game().flags.tape_played).toBeUndefined();
    expect(combine("pencil", "tangled_tape")).toBe(true);
    useOn("wound_tape", "roof.recorder");
    expect(game().evidence).toContain("lin_tape");
    expect(game().flags.tape_played).toBe(true);
    expect(game().items).not.toContain("wound_tape");

    // 此前可以先完成的八条主线推论
    connectCore(["death_at_2130"]);
    expect(CORE_INSIGHTS.filter((id) => game().insights.includes(id))).toHaveLength(8);

    // 与老周谈话
    tap("roof.zhou");
    expect(game().conversation).toBe("zhou_roof");
    finishConversationTopic("zhou.card");
    finishConversationTopic("zhou.truth");
    expect(game().evidence).toContain("zhou_testimony");
    expect(game().flags.zhou_truth_told).toBe(true);
    game().closeConversation();

    // 最后一条主线推论 + 把“有人替你顶班”告诉他
    connectCore();
    expect(CORE_INSIGHTS.every((id) => game().insights.includes(id))).toBe(true);
    tap("roof.zhou");
    finishConversationTopic("zhou.cover");
    expect(game().flags.zhou_reassured).toBe(true);
    game().closeConversation();

    // 前置检查
    expect(MAIN_EVIDENCE.every((id) => game().evidence.includes(id))).toBe(true);
    expect(ENDING_DEFS.E1.isAvailable(game())).toBe(true);
    expect(ENDING_DEFS.E2.isAvailable(game())).toBe(true);
    expect(ENDING_DEFS.E4.isAvailable(game())).toBe(true);
    expect(ENDING_DEFS.E3.isAvailable(game())).toBe(true);
    expect(missingForEnding(game(), "E4")).toHaveLength(0);
    expect(game().meta.seenEndings).toEqual([]);

    // 同一存档：依次落笔四种选择，每次都能回 02:00 前
    for (const id of ["E4", "E1", "E2", "E3"] as const) {
      expect(game().startEnding(id)).toBe(true);
      expect(game().ending?.id).toBe(id);
      expect(game().meta.seenEndings).toContain(id);
      expect(game().checkpoint).not.toBeNull();
      game().restoreCheckpoint();
      expect(game().ending).toBeNull();
      expect(game().checkpoint).toBeNull();
      expect(game().evidence).toContain("lin_tape");
      expect(game().flags.zhou_reassured).toBe(true);
    }

    // E5 只能从三层回廊的隐藏台阶确认进入；第一次与第二次观看文本不同
    travel("floor3");
    tap("floor3.darkStairs");
    expect(game().ending).toBeNull();
    expect(game().confirm?.title).toBe("多出来的那一层");
    game().resolveConfirm(false);
    expect(game().ending).toBeNull();
    tap("floor3.darkStairs");
    game().resolveConfirm(true);
    expect(game().ending).toEqual({ id: "E5", wasSeenBefore: false });
    expect(ENDING_DEFS.E5.lines(game(), false).at(-1)?.text).toContain("没有一道血");
    game().restoreCheckpoint();
    expect(game().scene).toBe("floor3");
    tap("floor3.darkStairs");
    game().resolveConfirm(true);
    expect(game().ending).toEqual({ id: "E5", wasSeenBefore: true });
    expect(ENDING_DEFS.E5.lines(game(), true).at(-1)?.text).toContain("纪念墙上塑造出来的幻影");
    expect(game().meta.seenEndings).toEqual(["E4", "E1", "E2", "E3", "E5"]);
  });

  it("新游戏会清空当轮进度，但保留已看结局与设置；空档不能直接落笔", () => {
    const game = () => useGame.getState();
    const old = game();
    old.grant({
      evidence: ["memorial"],
      items: ["pencil"],
      flags: { foo: true },
    });
    game().setSettings({ largeText: true, musicVolume: 0.2 });
    game().startEnding("E3"); // 阶段 1，应当被拒绝
    expect(game().ending).toBeNull();
    // 直接写入一个已看结局来验证跨轮保留
    useGame.setState({ meta: { seenEndings: ["E3"] } });
    expect(game().requestNewGame).toBeTruthy();
    game().beginNewGame();
    expect(game().started).toBe(true);
    expect(game().scene).toBe("gate");
    expect(game().phase).toBe(1);
    expect(game().items).toEqual([]);
    expect(game().evidence).toEqual([]);
    expect(game().flags).toEqual({});
    expect(game().meta.seenEndings).toEqual(["E3"]);
    expect(game().settings.largeText).toBe(true);
    expect(game().settings.musicVolume).toBe(0.2);
  });
});
