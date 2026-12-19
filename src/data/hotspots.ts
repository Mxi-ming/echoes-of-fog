import type { CoreState, SceneId } from "../game/types";

export type RectTuple = [x: number, y: number, w: number, h: number];

export interface HotspotDef {
  id: string;
  scene: SceneId;
  label: string | ((state: CoreState) => string);
  verb?: string;
  rect: RectTuple;
  visible?: (state: CoreState) => boolean;
  tone?: "ink" | "gold" | "red" | "blue";
}

export const HOTSPOTS: HotspotDef[] = [
  // 雨门
  {
    id: "gate.envelope",
    scene: "gate",
    label: (s) => (s.flags.envelope_read ? "林晚的信封" : "没邮戳的信封"),
    verb: "查看",
    rect: [430, 402, 150, 158],
    tone: "gold",
  },
  { id: "gate.notice", scene: "gate", label: "公告栏上的剪报", verb: "查看", rect: [166, 326, 196, 260] },
  { id: "gate.bell", scene: "gate", label: "旧门环", verb: "碰一碰", rect: [748, 270, 118, 152] },
  { id: "gate.enter", scene: "gate", label: "侧门", verb: "推门", rect: [635, 548, 226, 348], tone: "gold" },

  // 一层大厅
  { id: "lobby.clock", scene: "lobby", label: "停摆的旧钟", verb: "查看", rect: [658, 84, 284, 314], tone: "gold" },
  { id: "lobby.counter", scene: "lobby", label: "借阅台", verb: "走近", rect: [104, 566, 380, 306] },
  { id: "lobby.catalog", scene: "lobby", label: "目录柜", verb: "翻看", rect: [512, 488, 174, 258] },
  { id: "lobby.lostBox", scene: "lobby", label: "失物招领盒", verb: "翻看", rect: [700, 748, 164, 144] },
  {
    id: "lobby.basementDoor",
    scene: "lobby",
    label: (s) => (s.flags.basement_unlocked ? "通往地下室的门" : "通往地下室的门（锁着）"),
    verb: "查看",
    rect: [1046, 414, 196, 350],
    tone: "blue",
  },
  { id: "lobby.stairs", scene: "lobby", label: "上二楼的楼梯", verb: "上楼", rect: [1270, 394, 306, 450] },
  { id: "lobby.toGate", scene: "lobby", label: "返回来时的雨门", verb: "前往", rect: [18, 560, 104, 360] },

  // 借阅台
  { id: "counter.roster", scene: "counter", label: "1999 年值班表", verb: "调查", rect: [646, 84, 470, 372], tone: "gold" },
  { id: "counter.chen", scene: "counter", label: "陈老师", verb: "交谈", rect: [1042, 340, 330, 444], tone: "gold" },
  { id: "counter.pencil", scene: "counter", label: "半截铅笔", verb: "拿起", rect: [316, 688, 150, 100], visible: (s) => !s.flags.took_pencil },
  { id: "counter.slips", scene: "counter", label: "空白借阅凭条", verb: "拿起", rect: [156, 688, 150, 100], visible: (s) => !s.flags.took_slip },
  { id: "counter.bell", scene: "counter", label: "旧铜铃", verb: "碰一碰", rect: [470, 586, 132, 124] },
  { id: "counter.exit", scene: "counter", label: "回一层大厅", verb: "离开", rect: [36, 700, 120, 230] },

  // 二楼走廊
  { id: "corridor.wall", scene: "corridor", label: "墙上的划痕", verb: "查看", rect: [226, 500, 390, 270], tone: "gold" },
  { id: "corridor.zhang", scene: "corridor", label: "张明", verb: "交谈", rect: [858, 392, 236, 450] },
  {
    id: "corridor.bag",
    scene: "corridor",
    label: "脚边的摄影包",
    verb: "翻看",
    rect: [766, 760, 180, 142],
    visible: (s) => !s.flags.zhang_bag_searched,
  },
  {
    id: "corridor.sill",
    scene: "corridor",
    label: "窗台上的旧手电",
    verb: "拿起",
    rect: [300, 464, 182, 102],
    visible: (s) => !s.flags.took_flashlight,
  },
  { id: "corridor.archiveDoor", scene: "corridor", label: "档案室的门", verb: "推门", rect: [1264, 348, 278, 460] },
  {
    id: "corridor.extraDoor",
    scene: "corridor",
    label: "多出来的窄门",
    verb: "推门",
    rect: [38, 262, 226, 508],
    visible: (s) => s.phase >= 2,
    tone: "blue",
  },
  { id: "corridor.toLobby", scene: "corridor", label: "下楼回大厅", verb: "下楼", rect: [630, 852, 320, 128] },

  // 档案室
  { id: "archive.drawer", scene: "archive", label: (s) => (s.flags.archive_drawer_open ? "打开的 1999 年抽屉" : "1999 年抽屉的卷号锁"), verb: "查看", rect: [118, 430, 350, 344], tone: "gold" },
  { id: "archive.master", scene: "archive", label: "值班母本", verb: "查看", rect: [618, 100, 372, 352] },
  { id: "archive.pendulum", scene: "archive", label: "墙角的旧木盒", verb: "翻看", rect: [1178, 600, 250, 230], visible: (s) => !s.flags.took_pendulum, tone: "gold" },
  { id: "archive.table", scene: "archive", label: "登记簿与蓝色文件夹", verb: "查看", rect: [606, 526, 368, 304] },
  {
    id: "archive.chen",
    scene: "archive",
    label: "灯影里的陈老师",
    verb: "交谈",
    rect: [1030, 320, 220, 446],
    visible: (s) => Boolean(s.flags.archive_drawer_open) && !s.flags.chen_softened,
    tone: "gold",
  },
  { id: "archive.exit", scene: "archive", label: "回二楼走廊", verb: "离开", rect: [26, 300, 112, 450] },

  // 地下室
  { id: "basement.fusebox", scene: "basement", label: "配电箱", verb: "查看", rect: [1186, 224, 198, 266], tone: "gold" },
  { id: "basement.crate", scene: "basement", label: "泡软的纸箱", verb: "翻看", rect: [256, 588, 312, 244] },
  { id: "basement.chain", scene: "basement", label: "垂下来的铁链", verb: "查看", rect: [892, 154, 224, 378], tone: "gold" },
  { id: "basement.workbench", scene: "basement", label: "工作台", verb: "翻看", rect: [1100, 622, 412, 244], visible: (s) => !s.flags.workbench_searched },
  { id: "basement.door", scene: "basement", label: "疏散门", verb: "查看", rect: [574, 388, 284, 386] },
  { id: "basement.exit", scene: "basement", label: "回到一层大厅", verb: "上楼", rect: [42, 366, 224, 354] },

  // 三层回廊
  { id: "floor3.duty", scene: "floor3", label: (s) => (s.phase < 3 ? "隔着水汽的门" : "值班室的门"), verb: "推门", rect: [204, 334, 326, 476] },
  { id: "floor3.roof", scene: "floor3", label: (s) => (s.phase < 3 ? "隔着水汽的铁门" : "通往天台的铁门"), verb: "推门", rect: [1082, 334, 308, 476] },
  {
    id: "floor3.darkStairs",
    scene: "floor3",
    label: "多出来的台阶",
    verb: "查看",
    rect: [694, 534, 238, 350],
    visible: (s) => s.phase >= 3,
    tone: "blue",
  },
  { id: "floor3.exit", scene: "floor3", label: "下楼回二层走廊", verb: "下楼", rect: [34, 746, 184, 212] },

  // 值班室
  { id: "duty.log", scene: "duty", label: "摊开的值班日志", verb: "阅读", rect: [516, 558, 360, 246], tone: "gold" },
  { id: "duty.cup", scene: "duty", label: "搪瓷杯", verb: "查看", rect: [902, 548, 146, 130] },
  { id: "duty.coat", scene: "duty", label: "椅背上的旧制服", verb: "查看", rect: [1102, 310, 258, 466] },
  { id: "duty.window", scene: "duty", label: "雨窗", verb: "远望", rect: [102, 178, 332, 308] },
  { id: "duty.exit", scene: "duty", label: "回三层回廊", verb: "离开", rect: [34, 602, 134, 260] },

  // 天台
  { id: "roof.chest", scene: "roof", label: "掉漆的铁盒", verb: "打开", rect: [312, 544, 322, 278], tone: "gold" },
  { id: "roof.recorder", scene: "roof", label: "旧录音机", verb: "查看", rect: [644, 596, 176, 176] },
  {
    id: "roof.zhou",
    scene: "roof",
    label: "栏杆边的背影",
    verb: "交谈",
    rect: [966, 322, 316, 510],
    visible: (s) => Boolean(s.flags.tape_played),
    tone: "gold",
  },
  { id: "roof.city", scene: "roof", label: "对面的新馆灯光", verb: "远望", rect: [1176, 118, 290, 186] },
  { id: "roof.exit", scene: "roof", label: "回三层回廊", verb: "离开", rect: [62, 326, 200, 346] },
];

export const HOTSPOT_BY_ID: Record<string, HotspotDef> = Object.fromEntries(
  HOTSPOTS.map((h) => [h.id, h]),
);

export function getHotspotsForScene(state: CoreState, scene: SceneId): HotspotDef[] {
  return HOTSPOTS.filter((h) => h.scene === scene && (!h.visible || h.visible(state)));
}

export function hotspotLabel(def: HotspotDef, state: CoreState): string {
  return typeof def.label === "function" ? def.label(state) : def.label;
}
