import type { Relation } from "../game/types";

export type EvidenceCategory = "official" | "private" | "trace" | "scene" | "object" | "memory" | "testimony";

export const CATEGORY_LABEL: Record<EvidenceCategory, string> = {
  official: "官方纸面",
  private: "私物",
  trace: "痕迹",
  scene: "现场",
  object: "物证",
  memory: "记忆",
  testimony: "证言",
};

export interface EvidenceDef {
  id: string;
  name: string;
  shortName: string;
  category: EvidenceCategory;
  source: string;
  brief: string;
  description: string;
  quote?: string;
  /** 内容分类的原列位（0 官方、1 名字与现场、2 物证与痕迹、3 记忆与证言）；证据板已可自由拖动排布。 */
  column: 0 | 1 | 2 | 3;
}

export const EVIDENCE_IDS = [
  "memorial",
  "roster_gash",
  "master_roster",
  "shift_copy",
  "name_rubbing",
  "photo_scratch",
  "report_half",
  "door_marks",
  "repair_slip",
  "card_1999",
  "duty_log",
  "lin_tape",
  "zhou_testimony",
] as const;
export type EvidenceId = (typeof EVIDENCE_IDS)[number];

export const EVIDENCE: Record<EvidenceId, EvidenceDef> = {
  memorial: {
    id: "memorial",
    name: "新馆纪念墙剪报",
    shortName: "纪念墙剪报",
    category: "official",
    source: "雨门公告栏",
    brief: "“周有德，因公殉职。”日期旁有一道铅笔划痕。",
    description:
      "从公告栏上揭下来的旧剪报：新馆门厅的石刻纪念墙上，周有德的名字旁边刻着“因公殉职”。日期是 1999 年 11 月 7 日，有人用铅笔在那行旁边轻轻划了一下。",
    quote: "周有德 · 因公殉职",
    column: 0,
  },
  roster_gash: {
    id: "roster_gash",
    name: "被刮空的值班表",
    shortName: "被刮空的值班表",
    category: "official",
    source: "借阅台后墙",
    brief: "11 月 7 日：姓名被刮掉，备注“擅离职守”是打印的。",
    description:
      "1999 年 11 月 7 日那一行，姓名格被刀片刮得只剩纸絮。备注栏里的“擅离职守”四个字却是整齐打印上去的——刀口绕开了它。",
    quote: "姓名：[刮空]　备注：擅离职守",
    column: 0,
  },
  master_roster: {
    id: "master_roster",
    name: "档案室母本值班表",
    shortName: "档案母本",
    category: "official",
    source: "档案室后墙",
    brief: "姓名同样被刮空，刀口与借阅台那份同一个角度。",
    description:
      "档案室镜框里钉着的母本。姓名栏同样被刮空，刀口和借阅台那张完全同一个角度。张明说：“连母本都改过。这事不是一个学生做得到的。”",
    quote: "刀口角度：一致",
    column: 0,
  },
  shift_copy: {
    id: "shift_copy",
    name: "排班副本",
    shortName: "排班副本",
    category: "official",
    source: "档案室 · 1999 抽屉",
    brief: "11 月 7 日“代班”栏干净得反常：没有字，也没有刮痕。",
    description:
      "抽屉底部垫着的蓝色硬壳副本。1999 年 11 月 7 日那一行，“代班”栏空白——不是被刮掉的空白，而是从来没有写过的空白。",
    quote: "代班：［空白］",
    column: 0,
  },
  name_rubbing: {
    id: "name_rubbing",
    name: "姓名拓片",
    shortName: "姓名拓片",
    category: "trace",
    source: "借阅台值班表 · 拓印",
    brief: "铅笔灰从纸背浮出三个字：周有德。",
    description:
      "把薄纸按在被刮空的名字那一格，用铅笔侧面一遍遍擦过。凹痕里慢慢浮出三个字：周有德。笔画很实，像写字的人手腕很稳。",
    quote: "周 有 德",
    column: 1,
  },
  photo_scratch: {
    id: "photo_scratch",
    name: "走廊划痕照片",
    shortName: "划痕照片",
    category: "scene",
    source: "二楼走廊 · 照亮后拍摄",
    brief: "四道划痕后，站着一个看不清脸的制服轮廓。",
    description:
      "相纸吐出来时，走廊里的灯正好灭下去。照片上，四道很直的划痕后站着一个穿制服的人，面容隐在暗中，辨不出是谁。最下面那道划痕还是湿的。",
    quote: "划痕 ×4　人影：穿制服，无脸",
    column: 1,
  },
  report_half: {
    id: "report_half",
    name: "半张消防验收表",
    shortName: "半张验收表",
    category: "official",
    source: "地下室纸箱",
    brief: "1999 年 10 月验收存根。结论空着，右半被齐口撕掉。",
    description:
      "泡软的纸箱里滑出来的验收存根。检查项都填了，日期是 1999 年 10 月；结论栏空着，右半边被齐口撕掉，纸边很直。",
    quote: "结论：［空白］　右半：缺失",
    column: 2,
  },
  door_marks: {
    id: "door_marks",
    name: "疏散门内侧勒痕",
    shortName: "疏散门勒痕",
    category: "scene",
    source: "地下室 · 拉直铁链后",
    brief: "把手上一旧一新两道勒痕。链钩是开的。",
    description:
      "铁链被拽直以后，那头正对疏散门内侧的把手：两道勒痕，一道旧的，一道新的。墙根有一道横向磨痕。链子末端的钩子开着，没有扣上。",
    quote: "内侧把手：旧痕 ×1　新痕 ×1",
    column: 2,
  },
  repair_slip: {
    id: "repair_slip",
    name: "匿名维修单",
    shortName: "匿名维修单",
    category: "object",
    source: "地下室 · 铁链上方",
    brief: "付款人空白，只盖着一枚认不出的签名章。",
    description:
      "门框边飘下来的旧维修单。付款人一栏没有名字，只盖着一枚认不出的签名章；纸角有人用铅笔注了四个字：“历年同章”。",
    quote: "付款人：［空白］　签名章：认不出",
    column: 2,
  },
  card_1999: {
    id: "card_1999",
    name: "1999 年借阅卡",
    shortName: "林晚借阅卡",
    category: "private",
    source: "雨门 · 信封",
    brief: "林晚，中文系，学号 970114。有限期至 2000 年 7 月。",
    description:
      "旧馆的纸本借阅卡，有效期到 2000 年 7 月。姓名：林晚；院系：中文系；学号：970114。背面六条规则里重了两条，备注栏干干净净。",
    quote: "林晚 · 970114 · 有效期至 2000.07",
    column: 3,
  },
  duty_log: {
    id: "duty_log",
    name: "周有德的值班日志",
    shortName: "值班日志",
    category: "official",
    source: "值班室木桌",
    brief: "值班人：周有德（手写）。21:30 胸闷，先躺一会儿。后三格空。",
    description:
      "11 月 7 日那一页。值班人栏是手写的“周有德”，这一格没人刮过。21:30，巡视情况只写了一句：“胸口发闷，先去躺一会儿。”后面三格空着。",
    quote: "11.07　21:30　胸口发闷，先去躺一会儿",
    column: 3,
  },
  lin_tape: {
    id: "lin_tape",
    name: "林晚的录音",
    shortName: "林晚录音",
    category: "memory",
    source: "天台 · 旧录音机",
    brief: "她不要翻案，只要名字旁“那四个字”消失。",
    description:
      "带芯被重新卷好，旧录音机又转了起来。林晚的声音隔着雨声：“我不想把事情闹到翻案，我只求他名字旁边不要再留着那四个字。”",
    quote: "“我不想把事情闹到翻案……”",
    column: 3,
  },
  zhou_testimony: {
    id: "zhou_testimony",
    name: "老周的讲述",
    shortName: "老周证言",
    category: "testimony",
    source: "天台 · 栏杆边",
    brief: "21:30 回值班室；起火在后；02:00 是别人补的。",
    description:
      "老周背对着新馆的灯，说自己 21:30 就回值班室躺下，起火是之后的事，他根本没走到火场；02:00 那个时间，是别人补上去的。门开着，他没走出去。",
    quote: "“门是开着的。开着的门，我没走出去。”",
    column: 3,
  },
};

export const EVIDENCE_ORDER = EVIDENCE_IDS;

export const MAIN_EVIDENCE: EvidenceId[] = [
  "memorial",
  "card_1999",
  "roster_gash",
  "name_rubbing",
  "master_roster",
  "shift_copy",
  "photo_scratch",
  "report_half",
  "door_marks",
  "duty_log",
  "lin_tape",
  "zhou_testimony",
];

export type InsightId =
  | "two_versions"
  | "erased_is_zhou"
  | "systemic_edit"
  | "someone_covered"
  | "cover_up"
  | "time_moved"
  | "printed_charge"
  | "lin_request"
  | "death_at_2130"
  | "unlisted_guard"
  | "known_risk"
  | "lin_link"
  | "anonymous_lin"
  | "third_presence"
  | "open_but_not_out";

export interface InsightDef {
  id: InsightId;
  title: string;
  text: string;
  core: boolean;
}

export const INSIGHT_IDS: InsightId[] = [
  "two_versions",
  "erased_is_zhou",
  "systemic_edit",
  "someone_covered",
  "cover_up",
  "time_moved",
  "printed_charge",
  "lin_request",
  "death_at_2130",
  "unlisted_guard",
  "known_risk",
  "lin_link",
  "anonymous_lin",
  "third_presence",
  "open_but_not_out",
];

export const CORE_INSIGHTS: InsightId[] = [
  "two_versions",
  "erased_is_zhou",
  "systemic_edit",
  "someone_covered",
  "cover_up",
  "time_moved",
  "printed_charge",
  "lin_request",
  "death_at_2130",
];

export const INSIGHTS: Record<InsightId, InsightDef> = {
  two_versions: {
    id: "two_versions",
    title: "两套说法",
    text: "纪念墙说“因公殉职”，值班表却写“擅离职守”。同一个人，同一晚，被两套说法说成了两个样子。",
    core: true,
  },
  erased_is_zhou: {
    id: "erased_is_zhou",
    title: "被刮掉的人",
    text: "姓名格里的凹痕对上了：被刮掉的值班人叫周有德。",
    core: true,
  },
  systemic_edit: {
    id: "systemic_edit",
    title: "不是一个人的涂改",
    text: "对外公示的值班表和档案室母本都被同样角度地刮过。这不像谁一时手痒，是能同时碰到两处档案的人做的。",
    core: true,
  },
  someone_covered: {
    id: "someone_covered",
    title: "有人替班",
    text: "排班副本的“代班”栏空着，没有字，也没有刮痕；照片里却有一个不在名册上的制服轮廓。放在一起看，可以推断：有人替周有德顶了那一班，只是没有被登记。",
    core: true,
  },
  cover_up: {
    id: "cover_up",
    title: "被改过的两张纸",
    text: "10 月的消防验收结论空着、右半被撕；11 月的值班母本也被同样手法改过。两处空白放在一起，很难说只是巧合。",
    core: true,
  },
  time_moved: {
    id: "time_moved",
    title: "对不上的时间",
    text: "纪念墙把殉职写在 02:00；值班日志里，21:30 他已经“胸口发闷，先去躺一会儿”。那之后的时间，是谁补上的？",
    core: true,
  },
  printed_charge: {
    id: "printed_charge",
    title: "后加的四字",
    text: "值班人“周有德”是手写的；备注“擅离职守”却是后来整齐打印的。手写的名字和打印的罪名，不是一起落在那张纸上的。",
    core: true,
  },
  lin_request: {
    id: "lin_request",
    title: "她只要删去四个字",
    text: "林晚不是要翻案。她只想让“擅离职守”四个字，从他名字旁边消失。",
    core: true,
  },
  death_at_2130: {
    id: "death_at_2130",
    title: "21:30，他回了值班室",
    text: "日志上的“胸口发闷，先去躺一会儿”和老周的讲述互相印证：21:30 他回了值班室，起火在后；02:00 是后来补上的。",
    core: true,
  },
  unlisted_guard: {
    id: "unlisted_guard",
    title: "不在名册上的制服",
    text: "划痕照片里的制服轮廓，与排班副本里空着的代班栏对上了：那晚还有一个没有被写进名册的人在场。",
    core: false,
  },
  known_risk: {
    id: "known_risk",
    title: "未写完的验收",
    text: "验收表的结论栏留白、右半被撕；地下室的门内侧却有磨痕、旧勒痕，还有一把悬着的开钩。那晚究竟有没有人被困，纸上没有答案——但空白本身就是一道问题。",
    core: false,
  },
  lin_link: {
    id: "lin_link",
    title: "同一个林晚",
    text: "借阅卡和磁带里的声音，属于同一个林晚。她有理由回来，也有理由只留下这一句话。",
    core: false,
  },
  anonymous_lin: {
    id: "anonymous_lin",
    title: "没有署名的照看",
    text: "维修单的匿名印章无法直接对上林晚。但它和那封没有邮戳的信一样：有人一直在照看这栋楼，却不肯署名。这是一个假设，不是一张能定案的纸。",
    core: false,
  },
  third_presence: {
    id: "third_presence",
    title: "不在名册上的人",
    text: "照片里的制服人影、门把上“一旧一新”的勒痕、空白的代班栏——都指向一个不在名册上的人。那晚的旧馆里，不止有周有德一个人的痕迹。",
    core: false,
  },
  open_but_not_out: {
    id: "open_but_not_out",
    title: "开着的门，没走出去",
    text: "老周说：“那晚门是开着的。开着的门，我没走出去。”开着的钩子印证了这句话：拦住他的不是门，是他的身体。",
    core: false,
  },
};

export interface EvidenceLinkDef {
  a: EvidenceId;
  b: EvidenceId;
  relation: Relation;
  accepted?: Relation[];
  insight: InsightId;
}

export const EVIDENCE_LINKS: EvidenceLinkDef[] = [
  { a: "roster_gash", b: "memorial", relation: "矛盾", insight: "two_versions" },
  { a: "roster_gash", b: "name_rubbing", relation: "指向", accepted: ["指向", "同源"], insight: "erased_is_zhou" },
  { a: "roster_gash", b: "master_roster", relation: "同源", insight: "systemic_edit" },
  { a: "roster_gash", b: "shift_copy", relation: "矛盾", insight: "someone_covered" },
  { a: "report_half", b: "master_roster", relation: "同源", insight: "cover_up" },
  { a: "duty_log", b: "memorial", relation: "矛盾", insight: "time_moved" },
  { a: "duty_log", b: "roster_gash", relation: "矛盾", insight: "printed_charge" },
  { a: "lin_tape", b: "roster_gash", relation: "指向", insight: "lin_request" },
  { a: "duty_log", b: "zhou_testimony", relation: "印证", accepted: ["印证", "指向"], insight: "death_at_2130" },
  { a: "photo_scratch", b: "shift_copy", relation: "指向", insight: "unlisted_guard" },
  { a: "report_half", b: "door_marks", relation: "矛盾", insight: "known_risk" },
  { a: "card_1999", b: "lin_tape", relation: "同源", accepted: ["同源", "指向"], insight: "lin_link" },
  { a: "repair_slip", b: "card_1999", relation: "同源", accepted: ["同源", "指向"], insight: "anonymous_lin" },
  { a: "photo_scratch", b: "door_marks", relation: "指向", insight: "third_presence" },
  { a: "door_marks", b: "zhou_testimony", relation: "印证", accepted: ["印证", "指向"], insight: "open_but_not_out" },
];

export const RELATION_INFO: Record<Relation, { text: string; long: string }> = {
  矛盾: { text: "互相打脸", long: "两处说法不能同时成立。" },
  同源: { text: "同一个来路", long: "同一种手法、同一处来源、同一种东西。" },
  指向: { text: "指向一人一事", long: "一条痕迹指向某个人、身份或行为。" },
  印证: { text: "两句话说到一处", long: "两份相互独立的材料说出同一件事。" },
};

export function samePair(a: string, b: string, c: string, d: string): boolean {
  return (a === c && b === d) || (a === d && b === c);
}

export function findLink(a: string, b: string): EvidenceLinkDef | undefined {
  return EVIDENCE_LINKS.find((l) => samePair(a, b, l.a, l.b));
}

export function resolveLink(a: string, b: string, relation: Relation): EvidenceLinkDef | undefined {
  const link = findLink(a, b);
  if (!link) return undefined;
  const accepted = link.accepted ?? [link.relation];
  return accepted.includes(relation) ? link : undefined;
}

export function isEvidenceId(id: string): id is EvidenceId {
  return (EVIDENCE_IDS as readonly string[]).includes(id);
}

export function isInsightId(id: string): id is InsightId {
  return (INSIGHT_IDS as readonly string[]).includes(id);
}
