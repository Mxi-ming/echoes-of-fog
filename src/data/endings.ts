import type { CoreState, DialogueLine, EndingId } from "../game/types";
import {
  CORE_INSIGHTS,
  EVIDENCE,
  INSIGHTS,
  MAIN_EVIDENCE,
  type EvidenceId,
  type InsightId,
} from "./evidence";

export interface EndingRequirement {
  label: string;
  met: boolean;
  detail?: string;
}

export interface EndingDef {
  id: EndingId;
  name: string;
  order: number;
  buttonLabel: string;
  tagline: string;
  art: "public" | "rest" | "echo" | "rain" | "lost";
  requirements: (state: CoreState) => EndingRequirement[];
  isAvailable: (state: CoreState) => boolean;
  lines: (state: CoreState, wasSeenBefore: boolean) => DialogueLine[];
}

const hasEvidence = (state: CoreState, id: EvidenceId) => state.evidence.includes(id);
const hasInsight = (state: CoreState, id: InsightId) => state.insights.includes(id);

const evidenceReq = (state: CoreState, id: EvidenceId): EndingRequirement => ({
  label: EVIDENCE[id].name,
  met: hasEvidence(state, id),
});
const insightReq = (state: CoreState, id: InsightId): EndingRequirement => ({
  label: `推论 · ${INSIGHTS[id].title}`,
  met: hasInsight(state, id),
});

const E1_EVIDENCE: EvidenceId[] = ["report_half", "duty_log", "lin_tape"];
const E1_INSIGHTS: InsightId[] = ["two_versions", "someone_covered", "time_moved"];

function countEvidence(state: CoreState, ids: EvidenceId[]): string {
  return `${ids.filter((id) => hasEvidence(state, id)).length}/${ids.length}`;
}

function countInsight(state: CoreState, ids: InsightId[]): string {
  return `${ids.filter((id) => hasInsight(state, id)).length}/${ids.length}`;
}

const e1Requirements = (state: CoreState): EndingRequirement[] => [
  ...E1_EVIDENCE.map((id) => evidenceReq(state, id)),
  ...E1_INSIGHTS.map((id) => insightReq(state, id)),
];

const e2Requirements = (state: CoreState): EndingRequirement[] => [
  evidenceReq(state, "lin_tape"),
  insightReq(state, "someone_covered"),
  insightReq(state, "lin_request"),
  { label: "你告诉过老周：有人替他顶过班", met: Boolean(state.flags.zhou_reassured) },
];

const e4Evidence = (state: CoreState): EndingRequirement => ({
  label: "主线证物齐全",
  met: MAIN_EVIDENCE.every((id) => hasEvidence(state, id)),
  detail: countEvidence(state, MAIN_EVIDENCE),
});

const e4Insight = (state: CoreState): EndingRequirement => ({
  label: "主线推论齐全",
  met: CORE_INSIGHTS.every((id) => hasInsight(state, id)),
  detail: countInsight(state, CORE_INSIGHTS),
});

const e4Requirements = (state: CoreState): EndingRequirement[] => [
  e4Evidence(state),
  e4Insight(state),
  { label: "你告诉过老周：有人替他顶过班", met: Boolean(state.flags.zhou_reassured) },
];

export const ENDING_DEFS: Record<EndingId, EndingDef> = {
  E3: {
    id: "E3",
    name: "又一个雨夜",
    order: 4,
    buttonLabel: "合上手记，在雨停之前离开",
    tagline: "有些晚上，什么都没带走，也是一种答案。",
    art: "rain",
    requirements: () => [{ label: "随时可以离开", met: true }],
    isAvailable: () => true,
    lines: (state) => {
      const lines: DialogueLine[] = [
        { speaker: "旁白", text: "02:00。灯一盏一盏灭下去，最后只剩墙上那几道划痕还看得见。" },
        { speaker: "旁白", text: "你被推出侧门。雨停了，台阶上只剩下你自己写的那半张稿纸。" },
      ];
      if (state.flags.tape_played) {
        lines.push({
          speaker: "老周",
          voice: "e3_rain#2",
          mood: "soft",
          text: "下回，别这么急。",
        });
      }
      return lines;
    },
  },
  E1: {
    id: "E1",
    name: "公开",
    order: 1,
    buttonLabel: "把稿子发回报社，让所有人看见这两张纸",
    tagline: "让两套说法并排站在天亮以前。",
    art: "public",
    requirements: e1Requirements,
    isAvailable: (state) => e1Requirements(state).every((r) => r.met),
    lines: () => [
      {
        speaker: "旁白",
        text: "稿子见报那天，旧馆还没倒。头版左边是半张消防检查表，右边是一整页值班日志。",
      },
      {
        speaker: "旁白",
        text: "见报那天下午，有人在新馆门厅那面石刻墙底下贴了一张手写的纸。",
      },
      {
        speaker: "旁白",
        text: "你在人群里听见有人念出那个名字，念得很慢，名字后面没有那四个字。",
      },
      {
        speaker: "旁白",
        text: "报纸没有替他翻案。它只是把两样东西并排放了出来，让每个读报的人自己去看那个对不上的时间。",
      },
    ],
  },
  E2: {
    id: "E2",
    name: "安息",
    order: 2,
    buttonLabel: "去天台，把录音再放给他听一遍",
    tagline: "不是替他翻案，只是把四个字从他名字旁拿走。",
    art: "rest",
    requirements: e2Requirements,
    isAvailable: (state) => e2Requirements(state).every((r) => r.met),
    lines: () => [
      { speaker: "旁白", text: "两点的钟声落定，你把那盘录音又在他面前放了一遍。" },
      {
        speaker: "老周",
        voice: "e2_rest#1",
        mood: "soft",
        text: "不是我的错，对不对。",
      },
      {
        speaker: "旁白",
        text: "天亮之后，借阅台那张值班表上，备注栏那四个字消失了。姓名那一格依旧空着。两处都空了，没有人替他多写一个字。",
      },
      {
        speaker: "旁白",
        text: "你没有替他翻案。你只是把“擅离职守”四个字，从他名字旁边拿走了。",
      },
    ],
  },
  E4: {
    id: "E4",
    name: "回声",
    order: 3,
    buttonLabel: "把所有纸留在栏杆上，把名字一笔一画还给他",
    tagline: "当所有纸都摊开，名字不再需要那四个字来证明什么。",
    art: "echo",
    requirements: e4Requirements,
    isAvailable: (state) => e4Requirements(state).every((r) => r.met),
    lines: () => [
      { speaker: "旁白", text: "02:00。你把值班日志摊在栏杆上，21:30 那一行后面，三格还是空的。" },
      {
        speaker: "旁白",
        text: "空着本身就是答案。他把借阅卡还给你，念了一遍自己的名字，念得很慢，像在核对笔画。",
      },
      {
        speaker: "老周",
        voice: "e4_echo#2",
        mood: "soft",
        text: "名字念完了。那四个字，得你自己刮。",
      },
      {
        speaker: "旁白",
        text: "空旷馆内各处的声响叠在了一起——磁带的沙沙、挂钟震颤的余响，还有门后纸张翻动的窸窣。整栋旧馆，又缓缓复述了这一夜发生的一切。",
      },
      { speaker: "旁白", text: "你没有替谁翻案。你只是把名字还给了他。" },
    ],
  },
  E5: {
    id: "E5",
    name: "多出来的那一层",
    order: 5,
    buttonLabel: "顺着多出来的台阶往下走",
    tagline: "不是他。是这栋楼多出来的回声。",
    art: "lost",
    requirements: () => [],
    isAvailable: () => false,
    lines: (_state, wasSeenBefore) => {
      const lines: DialogueLine[] = [
        {
          speaker: "旁白",
          mood: "tense",
          text: "楼梯口站着一个人，正对着你。这一层的灯没亮，你只看得出一个穿制服的轮廓。",
        },
        {
          speaker: "旁白",
          mood: "tense",
          text: "灯亮的那一下，那张脸已经贴到你眼前，近得能看见他颊上干了的血痕。",
        },
        {
          speaker: "旁白",
          mood: "sad",
          text: "灯没有再亮。你在黑里往下走，一层，又一层，脚步声总比你的多一步。",
        },
        {
          speaker: "旁白",
          text: "天亮时你在一楼大厅，钟停在 2:00。你想起自己是来拍照的，想不起来要拍谁。",
        },
      ];
      if (wasSeenBefore) {
        lines.push({
          speaker: "旁白",
          mood: "sad",
          text: "那是纪念墙上塑造出来的幻影，那个冲进火场牺牲的保安，身上本该染着血迹。他叫周有德，可他不是那样死的。",
        });
      } else {
        lines.push({
          speaker: "旁白",
          mood: "sad",
          text: "那不是你查到的那个人。你查到的那个坐在椅子上，手边一杯凉透的茶，身上没有一道血。",
        });
      }
      return lines;
    },
  },
};

export const FINAL_ENDING_IDS: EndingId[] = ["E1", "E2", "E4", "E3"];
export const ENDING_GALLERY_ORDER: EndingId[] = ["E3", "E1", "E2", "E4", "E5"];

export function getEndingLines(
  state: CoreState,
  id: EndingId,
  wasSeenBefore = false,
): DialogueLine[] {
  return ENDING_DEFS[id].lines(state, wasSeenBefore);
}

/** 用于最终手记页：把未满足项缩成人话提示，不暴露内部 ID。 */
export function missingForEnding(state: CoreState, id: EndingId): string[] {
  return ENDING_DEFS[id]
    .requirements(state)
    .filter((r) => !r.met)
    .map((r) => (r.detail ? `${r.label}（${r.detail}）` : r.label));
}
