import type { ConversationId, CoreState, DialogueLine } from "../game/types";
import { hasEvidence, hasFlag, hasInsight, hasItem } from "./hints";

export interface TopicEffects {
  flags?: string[];
  items?: string[];
  evidence?: string[];
}

export interface TopicDef {
  id: string;
  conversations: ConversationId[];
  label: string;
  order: number;
  visible: (state: CoreState) => boolean;
  lines: (state: CoreState) => DialogueLine[];
  effects?: (state: CoreState) => TopicEffects;
}

export const CONVERSATION_META: Record<
  ConversationId,
  { title: string; prompt: string; emptyHint?: string }
> = {
  chen_counter: {
    title: "陈老师 · 借阅台",
    prompt: "他坐在绿罩台灯后面，手里的登记簿只翻开了一半。",
    emptyHint: "他低着头，像在等你先开口。",
  },
  chen_archive: {
    title: "陈老师 · 灯影里",
    prompt: "台灯的光被一片影子盖住。陈老师站在桌子对面，不知道已经站了多久。",
    emptyHint: "他还在等一个说法。",
  },
  zhang_corridor: {
    title: "张明 · 二楼走廊",
    prompt: "他把相机举到一半，镜头冲着墙，又回头看了你一眼。",
    emptyHint: "他低头拨弄着取景器。",
  },
  zhou_roof: {
    title: "老周 · 天台栏杆边",
    prompt: "他没有回头，只往旁边让了半步。新馆门厅的灯光一路铺到栏杆这边。",
    emptyHint: "雨落在铁皮檐上。他还在看对面的灯。",
  },
};

const TOPICS: TopicDef[] = [
  // ── 陈老师 · 借阅台与档案室 ─────────────────────────────
  {
    id: "chen.fire",
    conversations: ["chen_counter", "chen_archive"],
    label: "1999 年 11 月 7 日那场火",
    order: 10,
    visible: () => true,
    lines: (s) => {
      const lines: DialogueLine[] = [
        {
          speaker: "陈老师",
          voice: "n1_chen_fire#0",
          mood: "tense",
          text: "你说的是 1999 年？",
        },
        {
          speaker: "旁白",
          text: "他抬眼看了你指的那一行，慢慢把登记簿合上，两只手在封面上压了一会儿。",
        },
        {
          speaker: "陈老师",
          voice: "n1_chen_fire#2",
          mood: "tense",
          text: "备注那行字是调查组打的，不是我写的。墙上那张值班表也是他们钉的，跟我没关系。",
        },
        {
          speaker: "陈老师",
          voice: "n1_chen_fire#3",
          mood: "stern",
          text: "你要写稿子，去写新馆。",
        },
      ];
      if (hasFlag(s, "chen_softened")) {
        lines.push({
          speaker: "旁白",
          text: "这一回，他没有再补那句“跟我没关系”。",
        });
      }
      return lines;
    },
    effects: () => ({ flags: ["asked_fire"] }),
  },
  {
    id: "chen.key",
    conversations: ["chen_counter", "chen_archive"],
    label: "值班室的钥匙",
    order: 11,
    visible: () => true,
    lines: () => [
      {
        speaker: "陈老师",
        voice: "n1_chen_key#0",
        mood: "tense",
        text: "那把钥匙本来在——",
      },
      {
        speaker: "旁白",
        text: "他下意识把登记簿往怀里拢了一点，后半句硬生生咽回去，换了说辞。",
      },
      {
        speaker: "陈老师",
        voice: "n1_chen_key#2",
        mood: "tense",
        text: "99 年出事之后，值班室的钥匙就没人碰过。你要找，自己想办法。",
      },
      { speaker: "手记", text: "他咽回去的半句话，没有逃过你的耳朵。值班室的钥匙，可能还在楼里。" },
    ],
    effects: () => ({ flags: ["asked_key"] }),
  },
  {
    id: "chen.archive",
    conversations: ["chen_counter", "chen_archive"],
    label: "1999 年的档案抽屉",
    order: 12,
    visible: (s) => !hasFlag(s, "archive_drawer_open"),
    lines: (s) =>
      hasFlag(s, "catalog_read")
        ? [
            {
              speaker: "陈老师",
              text: "大厅目录柜里，11 月 7 日那张卡上不是写着卷号吗。抽屉是三位数字锁。",
            },
            { speaker: "陈老师", text: "别把抽屉里的东西带出这栋楼。" },
          ]
        : [
            { speaker: "陈老师", text: "卷号？我又不是目录。大厅那只柜子，年份和日子都还在上头。" },
            { speaker: "旁白", text: "他不再说话，指尖在桌面上敲了两下。" },
            { speaker: "手记", text: "1999 年 11 月 7 日。大厅目录柜里，应该留着那些年的索引卡。" },
          ],
    effects: () => ({ flags: ["chen_hinted_archive"] }),
  },
  {
    id: "chen.showPhoto",
    conversations: ["chen_counter", "chen_archive"],
    label: "把划痕照片放到桌上",
    order: 20,
    visible: (s) => hasEvidence(s, "photo_scratch") && !hasFlag(s, "chen_softened"),
    lines: () => [
      { speaker: "旁白", text: "你把那张湿过又干透的相纸推到他面前。相纸上，灯灭的走廊里立着一个穿制服的轮廓。" },
      {
        speaker: "陈老师",
        voice: "n2_chen_out#0",
        mood: "tense",
        text: "那年我还只是实习生。表是我打印的，但那行字不是我填的。",
      },
      { speaker: "旁白", text: "他慢慢把相纸拿起来，纸边在桌沿磨出一道发白的印子。" },
      {
        speaker: "陈老师",
        voice: "n2_chen_out#2",
        mood: "soft",
        text: "你要写稿子，就写这栋楼。我留在档案室，那一页纸，我还能替你看住几天。",
      },
    ],
    effects: () => ({ flags: ["chen_softened", "chen_done"] }),
  },
  {
    id: "chen.showRubbing",
    conversations: ["chen_counter", "chen_archive"],
    label: "把姓名拓片放到桌上",
    order: 21,
    visible: (s) => hasEvidence(s, "name_rubbing") && !hasFlag(s, "chen_softened"),
    lines: () => [
      { speaker: "旁白", text: "你把那张薄纸摊在桌上，纸上有三个灰色的字：周有德。" },
      { speaker: "陈老师", text: "……周有德。", mood: "tense" },
      { speaker: "旁白", text: "他用指腹在拓片的凹痕上停了一下，像在确认字还在不在。" },
      {
        speaker: "陈老师",
        voice: "n2_chen_out#0",
        mood: "tense",
        text: "那年我还只是实习生。表是我打印的，但那行字不是我填的。",
      },
      {
        speaker: "陈老师",
        voice: "n2_chen_out#2",
        mood: "soft",
        text: "你要写稿子，就写这栋楼。我留在档案室，那一页纸，我还能替你看住几天。",
      },
    ],
    effects: () => ({ flags: ["chen_softened", "chen_done"] }),
  },
  {
    id: "chen.remark",
    conversations: ["chen_counter", "chen_archive"],
    label: "备注那四个字，到底是谁打的？",
    order: 22,
    visible: (s) => hasFlag(s, "chen_softened"),
    lines: () => [
      {
        speaker: "陈老师",
        voice: "n2_chen_out#3",
        mood: "soft",
        text: "签字这事，1999 年没人教过我。",
      },
      { speaker: "旁白", text: "他拧灭台灯，摸黑把桌上的母本副本挂正了两次。" },
    ],
  },

  // ── 张明 · 二楼走廊 ──────────────────────────────────
  {
    id: "zhang.howPhoto",
    conversations: ["zhang_corridor"],
    label: "墙上那些划痕，怎么拍？",
    order: 20,
    visible: () => true,
    lines: (s) => {
      if (!s.flags.corridor_lit) {
        return [
          {
            speaker: "张明",
            text: "先把它照亮。你手里那只旧手电……对，窗台上那只。电池？你比我会找。",
          },
        ];
      }
      if (!hasItem(s, "camera_ready")) {
        return [
          {
            speaker: "张明",
            text: "现在够亮了。可相机没闪光泡。失物盒、抽屉、旧包——翻翻看。",
          },
        ];
      }
      return [
        { speaker: "张明", text: "对着墙按快门。别怕闪，这地方早就不怕光了。" },
      ];
    },
  },
  {
    id: "zhang.archive",
    conversations: ["zhang_corridor"],
    label: "档案室在哪？",
    order: 21,
    visible: () => true,
    lines: () => [
      { speaker: "张明", text: "走廊右边那扇门。你要查那年的排班？晚点我可不敢替你敲门。" },
    ],
  },
  {
    id: "zhang.master",
    conversations: ["zhang_corridor"],
    label: "我想再看看母本",
    order: 22,
    visible: (s) => hasEvidence(s, "master_roster"),
    lines: () => [
      {
        speaker: "张明",
        voice: "n2_archive#3",
        mood: "tense",
        text: "连母本都改过。这事不是一个学生做得到的。",
      },
    ],
  },

  // ── 老周 · 天台 ──────────────────────────────────────
  {
    id: "zhou.truth",
    conversations: ["zhou_roof"],
    label: "那晚，到底发生了什么？",
    order: 10,
    visible: () => true,
    lines: () => [
      { speaker: "旁白", text: "他没有回头，只往旁边让了半步。新馆门厅的灯光一路铺到栏杆这边。" },
      {
        speaker: "老周",
        voice: "n3_zhou#1",
        mood: "sad",
        text: "九点半，我就回值班室躺下。起火是之后才发生的，我根本没有走到火场。",
      },
      {
        speaker: "老周",
        voice: "n2_chain_out#2",
        mood: "sad",
        text: "那晚门是开着的。开着的门，我没走出去。",
      },
      {
        speaker: "老周",
        voice: "n3_zhou#2",
        mood: "sad",
        text: "凌晨两点那个时间…… 是别人补上去的。那时候，我已经握不住笔了。",
      },
      {
        speaker: "老周",
        voice: "n3_zhou#3",
        mood: "sad",
        text: "你每走一趟就少一段。是这座楼要拿走，不是我给的。我也少过。",
      },
    ],
    effects: () => ({ flags: ["zhou_truth_told"], evidence: ["zhou_testimony"] }),
  },
  {
    id: "zhou.fire",
    conversations: ["zhou_roof"],
    label: "那场火，是从哪儿烧起来的？",
    order: 11,
    visible: (s) => !hasFlag(s, "zhou_truth_told"),
    lines: () => [
      {
        speaker: "老周",
        voice: "n1_zhou_angry#0",
        mood: "tense",
        text: "这个你不该问。",
      },
      { speaker: "旁白", text: "他肩没有动。雨从屋檐斜进来，把他的袖子打湿了一片。" },
    ],
  },
  {
    id: "zhou.card",
    conversations: ["zhou_roof"],
    label: "把借阅卡拿给他看",
    order: 12,
    visible: (s) => hasEvidence(s, "card_1999") && !hasFlag(s, "zhou_saw_card"),
    lines: () => [
      {
        speaker: "老周",
        voice: "n1_zhou#2",
        mood: "surprised",
        text: "……你是从哪儿找到这个的。",
      },
      {
        speaker: "老周",
        voice: "n1_zhou_card#0",
        mood: "soft",
        text: "这张卡……我见过。",
      },
      {
        speaker: "老周",
        voice: "n1_zhou_card#1",
        mood: "soft",
        text: "99 年冬天，有个学生天天待到凌晨两点，管理员特意给她留门。",
      },
      { speaker: "旁白", text: "他抬起手想碰那张卡，停在半空。那只手颜色很淡，发白。" },
    ],
    effects: () => ({ flags: ["zhou_saw_card"] }),
  },
  {
    id: "zhou.name",
    conversations: ["zhou_roof"],
    label: "把姓名拓片拿给他看",
    order: 13,
    visible: (s) => hasEvidence(s, "name_rubbing"),
    lines: (s) => {
      const lines: DialogueLine[] = [
        { speaker: "旁白", text: "你把那张薄纸摊在湿栏杆上。他低头看了很久。" },
        { speaker: "老周", text: "……周有德。字是我自己签的。", mood: "sad" },
        { speaker: "旁白", text: "他没有念出声。雨替他念完了后面的。" },
      ];
      if (hasFlag(s, "zhou_reassured")) {
        lines.push({ speaker: "老周", text: "现在，它旁边干净多了。", mood: "soft" });
      }
      return lines;
    },
  },
  {
    id: "zhou.cover",
    conversations: ["zhou_roof"],
    label: "把“有人替你顶班”说给他听",
    order: 20,
    visible: (s) => hasInsight(s, "someone_covered"),
    lines: (s) => {
      if (hasFlag(s, "zhou_reassured")) {
        return [
          { speaker: "老周", text: "这一行，不是我写的。你说过的话，我记着。", mood: "soft" },
          { speaker: "旁白", text: "雨落在铁皮檐上，声音比刚才轻了一些。" },
        ];
      }
      return [
        {
          speaker: "旁白",
          text: "你把那页排班副本摊在栏杆上，指了指“代班”那一栏。那里没有字，也没有刮痕。",
        },
        {
          speaker: "老周",
          voice: "n2_chain_out#0",
          mood: "surprised",
          text: "这一行，不是我写的。",
        },
        { speaker: "你", text: "那晚有人替你顶班，只是那一栏空着。" },
        { speaker: "旁白", text: "他很久没说话。雨落在铁皮檐上，把每一秒都敲得很清楚。" },
        { speaker: "老周", text: "原来……那一班，有人替我去了。", mood: "soft" },
      ];
    },
    effects: (s) => (hasFlag(s, "zhou_reassured") ? {} : { flags: ["zhou_reassured"] }),
  },
  {
    id: "zhou.tomorrow",
    conversations: ["zhou_roof"],
    label: "明天上午九点，这里会怎样？",
    order: 21,
    visible: () => true,
    lines: (s) => {
      const lines: DialogueLine[] = [
        {
          speaker: "老周",
          voice: "n3_door#5",
          mood: "sad",
          text: "明天上午九点，这里所有的东西都在推土机底下。",
        },
        { speaker: "旁白", text: "他望着对面新馆的灯，没有再说下去。" },
      ];
      if (hasFlag(s, "zhou_reassured")) {
        lines.push({ speaker: "你", text: "可名字不是东西。它可以被带走。" });
      }
      return lines;
    },
  },
];

export const TOPIC_BY_ID: Record<string, TopicDef> = Object.fromEntries(TOPICS.map((t) => [t.id, t]));

export function getTopics(conversation: ConversationId, state: CoreState): TopicDef[] {
  return TOPICS.filter((t) => t.conversations.includes(conversation) && t.visible(state)).sort(
    (a, b) => a.order - b.order,
  );
}

export function getTopic(id: string): TopicDef | undefined {
  return TOPIC_BY_ID[id];
}
