export type ItemKind = "key" | "part" | "tool" | "made";

export interface ItemDef {
  id: string;
  name: string;
  kind: ItemKind;
  description: string;
  source?: string;
}

export const ITEM_IDS = [
  "brass_key",
  "basement_key",
  "pencil",
  "blank_slip",
  "rubbing_kit",
  "old_flashlight",
  "battery_aa",
  "flashlight",
  "old_camera",
  "flash_bulb",
  "camera_ready",
  "old_radio",
  "battery_radio",
  "radio",
  "wire",
  "black_tape",
  "fuse_kit",
  "iron_hook",
  "camera_strap",
  "long_hook",
  "pendulum",
  "tangled_tape",
  "wound_tape",
] as const;
export type ItemId = (typeof ITEM_IDS)[number];

const DEFS: Record<ItemId, Omit<ItemDef, "id">> = {
  brass_key: {
    name: "值班室铜钥匙",
    kind: "key",
    description:
      "钥匙牌磨出了毛边，只刻着两个字：值班。它应该能打开三层回廊尽头那道没有门牌的门。",
    source: "雨门 · 林晚的信封",
  },
  basement_key: {
    name: "地下室钥匙",
    kind: "key",
    description:
      "从 1999 年档案抽屉里滑出来的长柄钥匙。搪瓷牌上写着 B1。",
    source: "档案室 · 1999 抽屉",
  },
  pencil: {
    name: "半截铅笔",
    kind: "tool",
    description:
      "系在借阅台旧线上的半截铅笔。笔尖还能写出浅浅的灰痕，也能卷磁带。",
    source: "借阅台",
  },
  blank_slip: {
    name: "空白借阅凭条",
    kind: "part",
    description: "票据夹里的薄纸。纸很薄，正适合按在凹痕上拓字。",
    source: "借阅台",
  },
  rubbing_kit: {
    name: "姓名拓印包",
    kind: "made",
    description:
      "半截铅笔卷着一张薄凭条。拿去借阅台的值班表前，把刮空的名字拓出来。",
  },
  old_flashlight: {
    name: "旧手电（没电）",
    kind: "tool",
    description: "蒙灰的铝壳手电，玻璃上有雨汽。电池仓空着。",
    source: "二楼走廊 · 窗台",
  },
  battery_aa: {
    name: "两节旧电池",
    kind: "part",
    description: "从档案抽屉里翻出的两节电池，外壳有一点潮。",
    source: "档案室 · 1999 抽屉",
  },
  flashlight: {
    name: "旧手电",
    kind: "tool",
    description: "装好电池的旧手电。光圈偏黄，照得亮墙，也照得亮雨。",
  },
  old_camera: {
    name: "旧相机",
    kind: "tool",
    description: "张明塞给你的胶片机。快门还能按，闪光灯座空着。",
    source: "二楼走廊 · 张明",
  },
  flash_bulb: {
    name: "闪光泡",
    kind: "part",
    description: "失物盒里的方形闪光泡，玻璃没裂。",
    source: "一层大厅 · 失物招领盒",
  },
  camera_ready: {
    name: "装好闪光泡的相机",
    kind: "tool",
    description:
      "闪光泡扣进灯座。对着照亮的地方按下去，能留下一张相纸。",
  },
  old_radio: {
    name: "旧式对讲机",
    kind: "tool",
    description:
      "失物盒里的手持对讲机，没有电池。频道旋钮停在“值班室”。",
    source: "一层大厅 · 失物招领盒",
  },
  battery_radio: {
    name: "对讲机电池",
    kind: "part",
    description: "一块方形旧电池，正负极有一点铜绿。",
    source: "档案室 · 1999 抽屉",
  },
  radio: {
    name: "回响电台",
    kind: "made",
    description:
      "能接通旧馆内线的对讲机。点它（或点顶栏“电台”），一个年长男人的声音会在频道里回应。",
  },
  wire: {
    name: "裸铜线",
    kind: "part",
    description: "地下室工作台上的一小卷裸铜线。",
    source: "地下室 · 工作台",
  },
  black_tape: {
    name: "黑胶布",
    kind: "part",
    description: "张明摄影包里的绝缘胶布。照相的人总带着它。",
    source: "二楼走廊 · 摄影包",
  },
  fuse_kit: {
    name: "临时保险丝",
    kind: "made",
    description:
      "铜线缠在胶布上，勉强能顶一枚熔丝。别让手碰到裸露的铜。",
  },
  iron_hook: {
    name: "旧铁钩",
    kind: "part",
    description:
      "工作台上磨亮的铁钩。钩柄上缠过东西，留下了两道浅槽。",
    source: "地下室 · 工作台",
  },
  camera_strap: {
    name: "帆布相机带",
    kind: "part",
    description: "张明摄影包里的一截帆布带。结实，够长。",
    source: "二楼走廊 · 摄影包",
  },
  long_hook: {
    name: "长钩",
    kind: "made",
    description: "铁钩绑在帆布带上。能把高处的东西勾下来。",
  },
  pendulum: {
    name: "黄铜摆锤",
    kind: "part",
    description:
      "旧木盒里的黄铜摆锤，底面刻着“馆钟·丙辰”。它和大厅那只钟的缺口，正好配成一对。",
    source: "档案室 · 旧木盒",
  },
  tangled_tape: {
    name: "缠成一团的磁带",
    kind: "part",
    description: "从铁盒里取出的磁带。带芯被扯出来，缠成一团。",
    source: "天台 · 铁盒",
  },
  wound_tape: {
    name: "绕好的磁带",
    kind: "made",
    description: "用半截铅笔把带芯重新卷回带轴。应该还能转。",
  },
};

export const ITEMS: Record<ItemId, ItemDef> = Object.fromEntries(
  ITEM_IDS.map((id) => [id, { id, ...DEFS[id] }]),
) as Record<ItemId, ItemDef>;

export interface RecipeDef {
  a: ItemId;
  b: ItemId;
  result: ItemId;
  /** 简短的动作说明，用于合成成功提示。 */
  note: string;
}

export const RECIPES: RecipeDef[] = [
  { a: "pencil", b: "blank_slip", result: "rubbing_kit", note: "铅笔卷起薄凭条，成了一个临时拓印包。" },
  { a: "old_flashlight", b: "battery_aa", result: "flashlight", note: "两节电池推进去，手电亮了。" },
  { a: "old_camera", b: "flash_bulb", result: "camera_ready", note: "闪光泡扣进灯座，旧相机又能留下光了。" },
  { a: "old_radio", b: "battery_radio", result: "radio", note: "电池卡进仓里，对讲机的背光闪了一下。" },
  { a: "wire", b: "black_tape", result: "fuse_kit", note: "铜线缠上黑胶布，做成一根临时保险丝。" },
  { a: "iron_hook", b: "camera_strap", result: "long_hook", note: "铁钩绑上帆布带，够得到高处的东西了。" },
  { a: "pencil", b: "tangled_tape", result: "wound_tape", note: "铅笔插进带轴，把扯散的带芯慢慢卷了回去。" },
];

export function isItemId(id: string): id is ItemId {
  return (ITEM_IDS as readonly string[]).includes(id);
}

export function findRecipe(a: string, b: string): RecipeDef | undefined {
  return RECIPES.find((r) => (r.a === a && r.b === b) || (r.a === b && r.b === a));
}
