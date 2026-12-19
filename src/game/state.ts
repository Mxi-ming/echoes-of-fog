import {
  CORE_INSIGHTS,
  EVIDENCE_IDS,
  INSIGHT_IDS,
  MAIN_EVIDENCE,
  type EvidenceId,
  type InsightId,
} from "../data/evidence";
import { ITEM_IDS, type ItemId } from "../data/items";
import {
  endingIdFromUnknown,
  sanitizeEdges,
  sanitizeSettings,
  sanitizeStringArray,
} from "./validation";
import { DEFAULT_SETTINGS } from "./defaults";
import {
  ENDING_IDS,
  SCENE_IDS,
  type Checkpoint,
  type CoreState,
  type Edge,
  type EndingId,
  type GameSettings,
  type Phase,
  type RadioMessage,
  type SceneId,
} from "./types";

export { DEFAULT_SETTINGS };

export function createCoreState(previous?: Pick<CoreState, "meta" | "settings">): CoreState {
  return {
    started: false,
    scene: "gate",
    phase: 1,
    items: [],
    evidence: [],
    insights: [],
    edges: [],
    flags: {},
    meta: { seenEndings: previous?.meta.seenEndings ? [...previous.meta.seenEndings] : [] },
    settings: previous?.settings ? { ...previous.settings } : { ...DEFAULT_SETTINGS },
    radioHistory: [],
    ending: null,
    checkpoint: null,
  };
}

export function startNewRun(previous: CoreState): CoreState {
  return {
    ...createCoreState(previous),
    started: true,
  };
}

export function makeCheckpoint(state: CoreState): Checkpoint {
  return {
    scene: state.scene,
    phase: state.phase,
    items: [...state.items],
    evidence: [...state.evidence],
    insights: [...state.insights],
    edges: state.edges.map((e) => ({ ...e })),
    flags: { ...state.flags },
    radioHistory: state.radioHistory.map((m) => ({ ...m })),
  };
}

export function restoreCheckpoint(state: CoreState, checkpoint: Checkpoint): CoreState {
  return {
    ...state,
    ...checkpoint,
    items: [...checkpoint.items],
    evidence: [...checkpoint.evidence],
    insights: [...checkpoint.insights],
    edges: checkpoint.edges.map((e) => ({ ...e })),
    flags: { ...checkpoint.flags },
    radioHistory: checkpoint.radioHistory.map((m) => ({ ...m })),
    ending: null,
    checkpoint: null,
  };
}

export function canAdvancePhase(state: CoreState): boolean {
  if (!state.flags.clock_fixed) return false;
  if (state.phase === 1) {
    return state.evidence.includes("name_rubbing") && state.evidence.includes("photo_scratch");
  }
  return state.phase === 2;
}

export function missingForNextPhase(state: CoreState): string[] {
  if (state.phase === 1) {
    const missing: string[] = [];
    if (!state.flags.clock_fixed) missing.push("把黄铜摆锤装回旧钟");
    if (!state.evidence.includes("name_rubbing")) missing.push("姓名拓片");
    if (!state.evidence.includes("photo_scratch")) missing.push("走廊划痕照片");
    return missing;
  }
  return [];
}

export function nextPhase(state: CoreState): Phase | null {
  if (state.phase >= 3) return null;
  return (state.phase + 1) as Phase;
}

export function isSceneUnlocked(state: CoreState, scene: SceneId): boolean {
  if (!state.started) return false;
  switch (scene) {
    case "gate":
    case "lobby":
    case "counter":
    case "corridor":
    case "archive":
      return true;
    case "basement":
      return Boolean(state.flags.basement_unlocked);
    case "floor3":
      return state.phase >= 2;
    case "duty":
      return state.phase >= 3 && Boolean(state.flags.duty_unlocked);
    case "roof":
      return state.phase >= 3 && Boolean(state.flags.roof_unlocked);
  }
}

export function getSceneArrivals(): Record<SceneId, string> {
  return {
    gate: "雨还在下。旧馆的铁门像一排被水泡黑的牙。",
    lobby: "大厅空得能听见自己的脚步。旧钟停在九点三十分，像在等谁回来。",
    counter: "台灯、铜铃、旧登记簿。台子后面的人没有抬头。",
    corridor: "声控灯亮了一节，又灭下去。黑暗一段一段往前吞。",
    archive: "柜门、纸页、灰尘。旧纸的味道像一层没有散去的雨。",
    basement: "水声在脚底下响。空气里是铁锈和湿石灰。",
    floor3: "回廊的木头在脚下轻轻响。两扇门都关着，各自漏出一线光。",
    duty: "小屋里有一盏暖灯。桌上有半杯凉透的茶，像人刚起身。",
    roof: "雨落在铁皮檐上。对面新馆的灯，比这栋楼里哪一盏都亮。",
  };
}

export function allMainEvidence(state: CoreState): boolean {
  return MAIN_EVIDENCE.every((id) => state.evidence.includes(id));
}

export function allCoreInsights(state: CoreState): boolean {
  return CORE_INSIGHTS.every((id) => state.insights.includes(id));
}

export function coreProgress(state: CoreState): { evidence: number; insights: number } {
  return {
    evidence: MAIN_EVIDENCE.filter((id) => state.evidence.includes(id)).length,
    insights: CORE_INSIGHTS.filter((id) => state.insights.includes(id)).length,
  };
}

export function dedupePush<T>(list: T[], value: T): boolean {
  if (list.includes(value)) return false;
  list.push(value);
  return true;
}

/** 把任意 JSON/损坏数据清洗成可继续的 CoreState（不抛异常）。 */
export function sanitizeCoreState(raw: unknown, fallbackMeta?: CoreState["meta"]): CoreState | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const scene = (SCENE_IDS as readonly string[]).includes(String(r.scene)) ? (r.scene as SceneId) : "gate";
  const phase = r.phase === 2 || r.phase === 3 ? (r.phase as Phase) : 1;
  const evidence = sanitizeStringArray(r.evidence, EVIDENCE_IDS as readonly string[], true) as EvidenceId[];
  const insights = sanitizeStringArray(r.insights, INSIGHT_IDS as readonly string[], true) as InsightId[];
  const items = sanitizeStringArray(r.items, ITEM_IDS as readonly string[], true) as ItemId[];
  const flags = sanitizeFlags(r.flags);
  const edges = sanitizeEdges(r.edges);
  const metaRaw = r.meta && typeof r.meta === "object" ? (r.meta as Record<string, unknown>) : {};
  const seen = Array.isArray(metaRaw.seenEndings)
    ? metaRaw.seenEndings.map(endingIdFromUnknown).filter((id): id is EndingId => Boolean(id))
    : [];
  const metaSeen = [...new Set([...(fallbackMeta?.seenEndings ?? []), ...seen])];
  const settings = sanitizeSettings(r.settings as Partial<GameSettings> | undefined);
  const radioHistory = sanitizeRadioHistory(r.radioHistory);
  const ending = sanitizeEnding(r.ending);
  const checkpoint = sanitizeCheckpoint(r.checkpoint);
  return {
    started: Boolean(r.started),
    scene,
    phase,
    items,
    evidence,
    insights,
    edges,
    flags,
    meta: { seenEndings: metaSeen },
    settings,
    radioHistory,
    ending,
    checkpoint,
  };
}

function sanitizeFlags(raw: unknown): Record<string, boolean> {
  const out: Record<string, boolean> = {};
  if (!raw || typeof raw !== "object") return out;
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (typeof v === "boolean" && /^[a-zA-Z0-9_.-]+$/.test(k)) out[k] = v;
  }
  return out;
}

function sanitizeRadioHistory(raw: unknown): RadioMessage[] {
  if (!Array.isArray(raw)) return [];
  const out: RadioMessage[] = [];
  for (const entry of raw.slice(-30)) {
    if (!entry || typeof entry !== "object") continue;
    const e = entry as Record<string, unknown>;
    if ((e.role === "player" || e.role === "keeper") && typeof e.text === "string") {
      out.push({
        id: typeof e.id === "string" ? e.id : `radio-${out.length}`,
        role: e.role,
        text: e.text.slice(0, 600),
        mode: e.mode === "local" || e.mode === "online" || e.mode === "fallback" || e.mode === "system" ? e.mode : undefined,
      });
    }
  }
  return out;
}

function sanitizeEnding(raw: unknown): CoreState["ending"] {
  if (!raw || typeof raw !== "object") return null;
  const e = raw as Record<string, unknown>;
  const id = endingIdFromUnknown(e.id);
  if (!id) return null;
  return { id, wasSeenBefore: Boolean(e.wasSeenBefore) };
}

function sanitizeCheckpoint(raw: unknown): Checkpoint | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  if (!(SCENE_IDS as readonly string[]).includes(String(r.scene))) return null;
  const phase = r.phase === 2 || r.phase === 3 ? (r.phase as Phase) : 1;
  return makeCheckpointFromParts({
    scene: r.scene as SceneId,
    phase,
    items: sanitizeStringArray(r.items, ITEM_IDS as readonly string[], true) as ItemId[],
    evidence: sanitizeStringArray(r.evidence, EVIDENCE_IDS as readonly string[], true) as EvidenceId[],
    insights: sanitizeStringArray(r.insights, INSIGHT_IDS as readonly string[], true) as InsightId[],
    edges: sanitizeEdges(r.edges),
    flags: sanitizeFlags(r.flags),
    radioHistory: sanitizeRadioHistory(r.radioHistory),
  });
}

function makeCheckpointFromParts(parts: Checkpoint): Checkpoint {
  return parts;
}

export const ALL_ENDING_IDS = [...ENDING_IDS];
export type { Edge };
