import {
  EVIDENCE_IDS,
  INSIGHT_IDS,
  type EvidenceId,
  type InsightId,
  findLink,
  resolveLink,
} from "../data/evidence";
import { ITEM_IDS, isItemId, type ItemId } from "../data/items";
import { DEFAULT_SETTINGS } from "./defaults";
import { ENDING_IDS, RELATIONS, type Edge, type EndingId, type GameSettings, type Relation } from "./types";

export function endingIdFromUnknown(raw: unknown): EndingId | null {
  return typeof raw === "string" && (ENDING_IDS as readonly string[]).includes(raw)
    ? (raw as EndingId)
    : null;
}

export function sanitizeStringArray(raw: unknown, allowed: readonly string[], unique = true): string[] {
  if (!Array.isArray(raw)) return [];
  const out: string[] = [];
  for (const value of raw) {
    if (typeof value !== "string" || !allowed.includes(value)) continue;
    if (unique && out.includes(value)) continue;
    out.push(value);
  }
  return out;
}

export function clampVolume(value: unknown): number {
  if (typeof value !== "number" || !Number.isFinite(value)) return 0.5;
  return Math.max(0, Math.min(1, value));
}

export function sanitizeSettings(raw: Partial<GameSettings> | undefined | null): GameSettings {
  const base = { ...DEFAULT_SETTINGS };
  if (!raw || typeof raw !== "object") return base;
  const r = raw as Record<string, unknown>;
  const bool = (key: keyof GameSettings) =>
    typeof r[key] === "boolean" ? (r[key] as boolean) : (base[key] as boolean);
  const text = (key: keyof GameSettings, fallback: string, max = 200) =>
    typeof r[key] === "string" ? (r[key] as string).slice(0, max) : fallback;
  return {
    music: bool("music"),
    sfx: bool("sfx"),
    voice: bool("voice"),
    musicVolume: clampVolume(r.musicVolume ?? base.musicVolume),
    sfxVolume: clampVolume(r.sfxVolume ?? base.sfxVolume),
    voiceVolume: clampVolume(r.voiceVolume ?? base.voiceVolume),
    reducedMotion: bool("reducedMotion"),
    largeText: bool("largeText"),
    hotspotGuide: bool("hotspotGuide"),
    onlineAi: bool("onlineAi"),
    aiBaseUrl: text("aiBaseUrl", base.aiBaseUrl, 300),
    aiModel: text("aiModel", base.aiModel, 120),
  };
}

export function sanitizeEdges(raw: unknown): Edge[] {
  if (!Array.isArray(raw)) return [];
  const out: Edge[] = [];
  for (const entry of raw) {
    if (!entry || typeof entry !== "object") continue;
    const e = entry as Record<string, unknown>;
    if (
      typeof e.a !== "string" ||
      typeof e.b !== "string" ||
      typeof e.insight !== "string" ||
      !(EVIDENCE_IDS as readonly string[]).includes(e.a) ||
      !(EVIDENCE_IDS as readonly string[]).includes(e.b) ||
      !(INSIGHT_IDS as readonly string[]).includes(e.insight) ||
      !(RELATIONS as readonly string[]).includes(String(e.relation))
    ) {
      continue;
    }
    const link = findLink(e.a, e.b);
    if (!link || link.insight !== e.insight) continue;
    if (!resolveLink(e.a, e.b, e.relation as Relation)) continue;
    if (out.some((o) => o.insight === e.insight)) continue;
    out.push({
      a: e.a,
      b: e.b,
      relation: e.relation as Relation,
      insight: e.insight as InsightId,
    });
  }
  return out;
}

export function isValidItem(id: unknown): id is ItemId {
  return typeof id === "string" && isItemId(id);
}

export function isValidEvidence(id: unknown): id is EvidenceId {
  return typeof id === "string" && (EVIDENCE_IDS as readonly string[]).includes(id);
}

export { ITEM_IDS };
