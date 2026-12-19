import type { CoreState, Phase } from "../game/types";
import {
  CORE_INSIGHTS,
  EVIDENCE,
  MAIN_EVIDENCE,
  type EvidenceId,
  type InsightId,
} from "./evidence";
import { ITEMS, type ItemId } from "./items";

export function hasEvidence(s: CoreState, id: EvidenceId): boolean {
  return s.evidence.includes(id);
}
export function hasInsight(s: CoreState, id: InsightId): boolean {
  return s.insights.includes(id);
}
export function hasItem(s: CoreState, id: ItemId): boolean {
  return s.items.includes(id);
}
export function hasFlag(s: CoreState, flag: string): boolean {
  return Boolean(s.flags[flag]);
}

const insightHints: Record<InsightId, string> = {
  two_versions: "纪念墙上的“因公殉职”和值班表上的“擅离职守”，是同一个人的两套说法吗？把它们放到一起看看。",
  erased_is_zhou: "值班表上刮空的那一格，和你手里的拓片，对得上名字了吗？",
  systemic_edit: "借阅台的表和档案室的母本，用的是同一种刮法吗？",
  someone_covered: "排班副本里空着的“代班”栏，和走廊照片里那个制服人影——两处都空得反常。",
  cover_up: "半张验收表的撕口，和档案室被动过的母本，像不像同一段时间里的两次擦除？",
  time_moved: "纪念墙的 02:00 和值班日志的 21:30，能同时是真的吗？",
  printed_charge: "手写的名字，和打印的“擅离职守”——它们像是一起写在同一张纸上的吗？",
  lin_request: "把林晚的录音，对着值班表上那四个字再听一遍。她在要求什么？",
  death_at_2130: "日志上那句“胸口发闷”，和老周天台上说的九点半，对上了吗？",
  unlisted_guard: "照片里那个制服轮廓，和排班副本里空着的代班栏，会不会说的是同一个人？",
  known_risk: "半张验收表的空白结论，和地下室门内那道勒痕——纸上的“没问题”和门上的痕迹，对得上吗？",
  lin_link: "借阅卡上的名字，和录音里的声音，是同一个人吗？",
  anonymous_lin: "维修单上那枚认不出的章，和信封里那张借阅卡——能说它们来自同一个人吗？",
  third_presence: "划痕照片里的制服人影，和门上“一旧一新”的勒痕，都在说那晚还有谁在场？",
  open_but_not_out: "老周说“门是开着的，我没走出去”；铁链末端的钩子，是扣着还是开着？",
};

const fallbackEvidenceHints: Record<string, string> = {
  memorial: "雨门的公告栏上压着新馆纪念墙的剪报。",
  card_1999: "铁门上那只信封里是林晚的借阅卡。",
  roster_gash: "借阅台后墙贴着 1999 年 11 月 7 日的值班表。",
  name_rubbing: "用铅笔和凭条做出拓印包，再按到那张值班表被刮空的名字上。",
  master_roster: "档案室后墙的镜框里钉着值班母本。",
  shift_copy: "档案室 1999 年抽屉是三位卷号锁。卷号写在大厅目录柜的卡片上。",
  photo_scratch: "走廊那面有划痕的墙，要先照亮，再用装好闪光泡的相机拍。",
  report_half: "地下室通电、水退以后，去翻尽头那只泡软的纸箱。",
  door_marks: "地下水退后，用长钩把垂下来的铁链拽直，看它正对着哪里。",
  repair_slip: "地下室铁链被拉直时，门框上的维修单也会飘下来。",
  duty_log: "三更后，用铜钥匙开三层回廊的值班室；日志在桌上。",
  lin_tape: "天台铁盒里的磁带要先用铅笔重卷，再放回旧录音机。",
  zhou_testimony: "磁带放完后，问问栏杆边那个穿旧制服的人：那晚究竟发生了什么。",
};

export type HintKind = "local";

/**
 * 只给“下一步”的口语提示，不直接报 117 之类的答案。
 * 顺序尽量与玩家的可行动路线一致；不要求玩家先做完支线。
 */
export function getHint(s: CoreState): string {
  if (s.ending) return "钟已经落在 02:00。手记翻回上一页，还能换一种方式落笔。";
  if (!s.flags.envelope_read) {
    return "侧门上压着一只没有邮戳的信封。先把信拆开，看看里面是什么。";
  }

  if (s.phase === 1) {
    if (!hasEvidence(s, "name_rubbing")) {
      if (hasItem(s, "rubbing_kit")) {
        return "把姓名拓印包拿到借阅台后墙那张值班表前，按在被刮空的名字上。";
      }
      if (hasItem(s, "pencil") && hasItem(s, "blank_slip")) {
        return "在物品栏里，让半截铅笔和空白凭条组合一下——纸够薄，正好拓字。";
      }
      if (!hasItem(s, "pencil") && !hasItem(s, "blank_slip")) {
        return "借阅台后墙那张表，名字被刮空了，纸里却还留着笔痕。台上有一截铅笔，票据夹里有空白凭条。";
      }
      if (!hasItem(s, "pencil")) return "借阅台上有一截系在旧线上的铅笔，找找看。";
      return "借阅台的票据夹里有一张空白借阅凭条，薄得很适合拓字。";
    }

    if (!hasEvidence(s, "photo_scratch")) {
      if (!s.flags.corridor_lit) {
        if (hasItem(s, "flashlight")) {
          return "拿着旧手电，去照二楼走廊那面有划痕的墙。";
        }
        if (hasItem(s, "old_flashlight") && hasItem(s, "battery_aa")) {
          return "把旧手电和两节电池组合起来。电池仓空着的手电，只差这两节。";
        }
        if (!hasItem(s, "old_flashlight")) {
          return "二楼走廊的窗台上搁着一只旧手电。先把它收起来。";
        }
        return "旧手电要亮，得有两节电池。档案室 1999 年的抽屉里，应该有能用的东西。";
      }
      if (!hasItem(s, "camera_ready")) {
        if (!hasItem(s, "old_camera")) {
          return "张明还在二楼走廊。他手里那台旧相机，应该可以借来拍一张。";
        }
        if (hasItem(s, "old_camera") && hasItem(s, "flash_bulb")) {
          return "相机缺一只闪光泡。把旧相机和闪光泡组合一下。";
        }
        return "旧相机缺闪光泡和电池。大厅的失物招领盒里，也许有能用的旧零件。";
      }
      return "墙已经被手电照亮了。拿着装好闪光泡的相机，再对它按一次快门。";
    }

    if (!s.flags.clock_fixed) {
      if (hasItem(s, "pendulum")) {
        return "把黄铜摆锤装回大厅的旧钟。钟摆空着，它一直在等这一块。";
      }
      return "大厅的钟缺一枚摆锤。档案室墙角的旧木盒里，躺着很像它的一件东西。";
    }
    return "姓名拓片和划痕照片都齐了。回大厅，把旧钟拨过零点。";
  }

  if (s.phase === 2) {
    if (!s.flags.archive_drawer_open) {
      return s.flags.catalog_read
        ? "去档案室，把 1999 年抽屉的三位卷号锁拨开——大厅目录卡上记的那个数字。"
        : "大厅的目录柜按年份排到 1999。11 月 7 日那张索引卡，也许记着档案抽屉的卷号。";
    }
    if (!s.flags.basement_unlocked) {
      if (hasItem(s, "basement_key")) {
        return "用档案抽屉里那把地下室钥匙，打开大厅右墙的门。钥匙转到底才开得动。";
      }
      return "档案室 1999 年抽屉里有一把地下室钥匙。带上它，去大厅右墙那道门。";
    }
    if (!s.flags.basement_power) {
      if (hasItem(s, "fuse_kit")) {
        return "把临时保险丝装进地下室的配电箱。灯亮起来，水才会退。";
      }
      if (hasItem(s, "wire") && hasItem(s, "black_tape")) {
        return "把裸铜线和黑胶布组合，做成一根临时保险丝。";
      }
      if (!hasItem(s, "wire") && !s.flags.workbench_searched) {
        return "地下室的工作台上有铜线和铁钩。先把能用的东西收起来。";
      }
      if (!hasItem(s, "black_tape") && !s.flags.zhang_bag_searched) {
        return "还缺能绝缘的胶布。张明在二楼走廊的摄影包里有黑胶布。";
      }
      if (hasItem(s, "wire") && !hasItem(s, "black_tape")) {
        return "铜线有了，还缺绝缘的黑胶布。张明的摄影包在二楼走廊。";
      }
      if (!hasItem(s, "wire")) return "地下室工作台上还有一卷裸铜线。";
      return "把手里的材料凑成一根临时保险丝：裸铜线，加上黑胶布。";
    }
    if (!hasEvidence(s, "report_half")) {
      return "灯亮了，水也退了。去翻地下室尽头那只泡软的纸箱。";
    }
    if (!hasEvidence(s, "door_marks")) {
      if (hasItem(s, "long_hook")) {
        return "用长钩把地下室那条垂下来的铁链拽直，顺着它原来的方向看过去。";
      }
      if (hasItem(s, "iron_hook") && hasItem(s, "camera_strap")) {
        return "把旧铁钩和帆布相机带组合成长钩。铁链挂得太高，手够不到。";
      }
      if (!hasItem(s, "iron_hook") || !hasItem(s, "camera_strap")) {
        return "铁链挂得太高，得找个长东西。地下室工作台有旧铁钩，张明的摄影包里有帆布带。";
      }
    }
    return "该看的地下室都看过了。回大厅，把旧钟拨到 02:00。";
  }

  // 三更
  if (!s.flags.duty_unlocked) {
    return "去三层回廊，找到左边那扇没有门牌的门。用林晚信里那把刻着“值班”的铜钥匙。";
  }
  if (!hasEvidence(s, "duty_log")) {
    return "值班室里，桌上摊着一本硬皮日志。去看 11 月 7 日 21:30 那一行。";
  }
  if (!s.flags.tape_played) {
    if (!s.flags.roof_unlocked) {
      return "三层回廊右边还有一道吱呀作响的铁门。推开通往天台的路。";
    }
    if (!s.flags.chest_opened) {
      return "天台栏杆边有一只掉漆的铁盒，盖子错开了一道缝。里面是一盘磁带。";
    }
    if (!hasItem(s, "wound_tape")) {
      if (hasItem(s, "tangled_tape") && hasItem(s, "pencil")) {
        return "把半截铅笔和缠成一团的磁带组合——铅笔能当带轴，把带芯卷回去。";
      }
      if (hasItem(s, "tangled_tape")) {
        return "磁带缠成一团，得有根铅笔当轴。半截铅笔……你之前把它放在哪儿了？";
      }
      return "天台铁盒里那盘磁带还没拿到。去把铁盒打开。";
    }
    return "把绕好的磁带放进天台那只旧录音机，按下播放。";
  }
  if (!s.flags.zhou_truth_told) {
    return "天台栏杆边站着一个穿旧制服的人。去问他：“那晚，到底发生了什么？”";
  }
  if (!hasInsight(s, "someone_covered")) {
    return "打开证据板：把值班表上被刮空的那一页，和档案室抽屉里的排班副本放到一起——看看“代班”那一栏。";
  }
  if (!s.flags.zhou_reassured) {
    return "你知道那句话了。去天台，把“有人替你顶班”说给他听；或者对着修好的回响电台，说同一句话。";
  }

  const missingEvidence = MAIN_EVIDENCE.find((id) => !s.evidence.includes(id));
  if (missingEvidence) {
    return fallbackEvidenceHints[missingEvidence] ?? `还有一件主线证物没找到：${EVIDENCE[missingEvidence].name}。`;
  }
  const missingCore = CORE_INSIGHTS.find((id) => !s.insights.includes(id));
  if (missingCore) {
    return insightHints[missingCore];
  }
  if (!s.flags.radio_online) {
    return "主线已经齐了。若还没听过电台里的声音，可以把旧对讲机和对讲机电池拼在一起；或者直接打开手记最后一页。";
  }
  return "所有纸都摊开了。打开手记最后一页，选一种今晚想留下的答案。";
}

export interface Objective {
  id: string;
  label: string;
  done: boolean;
}

export interface ObjectiveGroup {
  phase: Phase;
  title: string;
  objectives: Objective[];
}

export function getObjectives(s: CoreState): ObjectiveGroup[] {
  const item = (id: string, label: string, done: boolean): Objective => ({ id, label, done });
  const first = [
    item("name_rubbing", "给被刮空的值班表拓出姓名", hasEvidence(s, "name_rubbing")),
    item("photo_scratch", "照亮并拍下二楼走廊的划痕", hasEvidence(s, "photo_scratch")),
    item("clock_fixed", "给大厅的旧钟找回摆锤", Boolean(s.flags.clock_fixed)),
    item("phase2", "把旧钟拨过零点", s.phase >= 2),
  ];
  const second = [
    item("shift_copy", "找到 1999 年的排班副本", hasEvidence(s, "shift_copy")),
    item("report_half", "下到地下室，找回半张消防验收表", hasEvidence(s, "report_half")),
    item("door_marks", "拉直铁链，看清疏散门内侧", hasEvidence(s, "door_marks")),
    item("phase3", "把旧钟拨到 02:00", s.phase >= 3),
  ];
  const third = [
    item("duty_log", "读到值班室日志的 21:30", hasEvidence(s, "duty_log")),
    item("lin_tape", "让天台的录音机再转起来", hasEvidence(s, "lin_tape")),
    item("zhou_testimony", "听老周讲完那晚", hasEvidence(s, "zhou_testimony")),
    item("zhou_reassured", "把“有人替你顶班”告诉他", Boolean(s.flags.zhou_reassured)),
    item("final", "在 02:00 的钟声里落笔", Boolean(s.ending)),
  ];
  return [
    { phase: 1, title: "初更 · 雨落", objectives: first },
    { phase: 2, title: "二更 · 灯影", objectives: second },
    { phase: 3, title: "三更 · 钟鸣", objectives: third },
  ];
}

export function getNextUsefulItems(s: CoreState): ItemId[] {
  const next: ItemId[] = [];
  if (hasItem(s, "pencil") && hasItem(s, "blank_slip") && !hasEvidence(s, "name_rubbing")) next.push("pencil", "blank_slip");
  if (hasItem(s, "old_flashlight") && hasItem(s, "battery_aa") && !s.flags.corridor_lit) next.push("old_flashlight", "battery_aa");
  if (hasItem(s, "old_camera") && hasItem(s, "flash_bulb")) next.push("old_camera", "flash_bulb");
  if (hasItem(s, "old_radio") && hasItem(s, "battery_radio")) next.push("old_radio", "battery_radio");
  if (hasItem(s, "wire") && hasItem(s, "black_tape")) next.push("wire", "black_tape");
  if (hasItem(s, "iron_hook") && hasItem(s, "camera_strap")) next.push("iron_hook", "camera_strap");
  if (hasItem(s, "pencil") && hasItem(s, "tangled_tape")) next.push("pencil", "tangled_tape");
  return next;
}

export function getItemName(id: string): string {
  return ITEMS[id as ItemId]?.name ?? id;
}

export function getInsightHint(id: InsightId): string {
  return insightHints[id];
}

export function getCoreProgress(s: CoreState): { evidence: number; insights: number; totalEvidence: number; totalInsights: number } {
  return {
    evidence: MAIN_EVIDENCE.filter((id) => s.evidence.includes(id)).length,
    insights: CORE_INSIGHTS.filter((id) => s.insights.includes(id)).length,
    totalEvidence: MAIN_EVIDENCE.length,
    totalInsights: CORE_INSIGHTS.length,
  };
}
