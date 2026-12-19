import { EVIDENCE_IDS, EVIDENCE_LINKS, type EvidenceId } from "../data/evidence";
import type { Edge } from "../game/types";

/** 证据板的坐标系：所有卡片位置、路径、标签碰撞都用这一套 16:10 坐标。 */
export const BOARD_W = 1140;
export const BOARD_H = 660;
export const CARD_W = 204;
export const CARD_H = 134;
export const BOARD_LAYOUT_STORAGE_KEY = "echoes-of-fog.evidence-layout.v1";

export type BoardPoint = { x: number; y: number };
export type BoardPositions = Record<EvidenceId, BoardPoint>;

export interface BoardRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

const COLS = [20, 298, 576, 854];
const ROWS = [12, 170, 328, 486];

/**
 * 初始排布。2026-12-18 用连线代价做了一轮小范围交换搜索：13 张全齐时，
 * 15 条线 0 次穿过卡片、0 个标签压卡、只剩 4 对线相交。比旧的“按类别排四列”
 * 更能直接从线里读出关系；玩家仍然可以拖动到任意位置。
 */
const DEFAULT_LAYOUT: Record<EvidenceId, { col: number; row: number }> = {
  shift_copy: { col: 0, row: 0 },
  photo_scratch: { col: 1, row: 0 },
  zhou_testimony: { col: 2, row: 0 },
  name_rubbing: { col: 3, row: 0 },
  memorial: { col: 0, row: 1 },
  door_marks: { col: 3, row: 1 },
  duty_log: { col: 0, row: 2 },
  roster_gash: { col: 1, row: 2 },
  master_roster: { col: 2, row: 2 },
  lin_tape: { col: 0, row: 3 },
  card_1999: { col: 1, row: 3 },
  repair_slip: { col: 2, row: 3 },
  report_half: { col: 3, row: 3 },
};

export const DEFAULT_BOARD_POSITIONS: BoardPositions = Object.fromEntries(
  EVIDENCE_IDS.map((id) => {
    const { col, row } = DEFAULT_LAYOUT[id];
    return [id, { x: COLS[col], y: ROWS[row] }];
  }),
) as BoardPositions;

export function clampBoardPosition(position: BoardPoint): BoardPoint {
  return {
    x: Math.max(0, Math.min(BOARD_W - CARD_W, Math.round(position.x))),
    y: Math.max(0, Math.min(BOARD_H - CARD_H, Math.round(position.y))),
  };
}

/**
 * 读取拖动排布：只接受 13 个证物 id 的有限坐标；单张坏了就退回该张默认位置。
 * 传入的 storage 可以只是 getItem 的替身，便于单测。
 */
export function mergeStoredPositions(raw: unknown): BoardPositions {
  const merged: BoardPositions = { ...DEFAULT_BOARD_POSITIONS };
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return merged;
  const data = raw as Record<string, unknown>;
  for (const id of EVIDENCE_IDS) {
    const candidate = data[id];
    if (
      candidate &&
      typeof candidate === "object" &&
      Number.isFinite((candidate as { x?: unknown }).x) &&
      Number.isFinite((candidate as { y?: unknown }).y)
    ) {
      merged[id] = clampBoardPosition({
        x: Number((candidate as { x: number }).x),
        y: Number((candidate as { y: number }).y),
      });
    }
  }
  return merged;
}

export function parseStoredBoardPositions(raw: string | null): BoardPositions {
  if (!raw) return { ...DEFAULT_BOARD_POSITIONS };
  try {
    return mergeStoredPositions(JSON.parse(raw));
  } catch {
    return { ...DEFAULT_BOARD_POSITIONS };
  }
}

export function boardPositionsEqual(a: BoardPositions, b: BoardPositions): boolean {
  return EVIDENCE_IDS.every((id) => a[id].x === b[id].x && a[id].y === b[id].y);
}

export function cardRect(id: EvidenceId, positions: BoardPositions): BoardRect {
  return { x: positions[id].x, y: positions[id].y, w: CARD_W, h: CARD_H };
}

function rectsOverlap(a: BoardRect, b: BoardRect, gap = 0): boolean {
  return (
    a.x < b.x + b.w + gap &&
    a.x + a.w + gap > b.x &&
    a.y < b.y + b.h + gap &&
    a.y + a.h + gap > b.y
  );
}

function pointInside(point: BoardPoint, rect: BoardRect, inset = 0): boolean {
  return (
    point.x > rect.x + inset &&
    point.x < rect.x + rect.w - inset &&
    point.y > rect.y + inset &&
    point.y < rect.y + rect.h - inset
  );
}

function centerOf(rect: BoardRect): BoardPoint {
  return { x: rect.x + rect.w / 2, y: rect.y + rect.h / 2 };
}

/** 从卡片中心朝另一张卡的中心方向，取卡片边框外 4 个单位的锚点。 */
export function anchorPoint(
  id: EvidenceId,
  toward: EvidenceId,
  positions: BoardPositions,
): BoardPoint {
  const c = centerOf(cardRect(id, positions));
  const o = centerOf(cardRect(toward, positions));
  const dx = o.x - c.x;
  const dy = o.y - c.y;
  if (dx === 0 && dy === 0) return { x: c.x, y: c.y - CARD_H / 2 - 4 };
  const tx = dx !== 0 ? (CARD_W / 2 + 4) / Math.abs(dx) : Number.POSITIVE_INFINITY;
  const ty = dy !== 0 ? (CARD_H / 2 + 4) / Math.abs(dy) : Number.POSITIVE_INFINITY;
  const t = Math.min(tx, ty);
  return { x: c.x + dx * t, y: c.y + dy * t };
}

export interface ThreadGeometry {
  insight: string;
  relation: Edge["relation"];
  a: EvidenceId;
  b: EvidenceId;
  p1: BoardPoint;
  p2: BoardPoint;
  control: BoardPoint;
  path: string;
  label: {
    /** 标签中心（板坐标）。 */
    x: number;
    y: number;
    /** 路径上用来牵出标签的小点（板坐标）。 */
    anchorX: number;
    anchorY: number;
    /** 是否离开线身；离开时画一条细引线。 */
    leader: boolean;
  };
  /** 路径在无遮挡时是否撞到了卡片；留给布局测试/诊断。 */
  cardHits: number;
}

const QUAD_SAMPLES = [0.08, 0.14, 0.2, 0.27, 0.34, 0.41, 0.5, 0.59, 0.66, 0.73, 0.8, 0.86, 0.92];
const LABEL_SAMPLES = [0.5, 0.44, 0.56, 0.38, 0.62, 0.32, 0.68, 0.26, 0.74, 0.2, 0.8];
const LABEL_OFFSETS = [0, 18, -18, 34, -34, 50, -50];
export const LABEL_W = 54;
export const LABEL_H = 22;

function quadPoint(p1: BoardPoint, c: BoardPoint, p2: BoardPoint, t: number): BoardPoint {
  const k = 1 - t;
  return {
    x: k * k * p1.x + 2 * k * t * c.x + t * t * p2.x,
    y: k * k * p1.y + 2 * k * t * c.y + t * t * p2.y,
  };
}

function quadTangent(p1: BoardPoint, c: BoardPoint, p2: BoardPoint, t: number): BoardPoint {
  const x = 2 * (1 - t) * (c.x - p1.x) + 2 * t * (p2.x - c.x);
  const y = 2 * (1 - t) * (c.y - p1.y) + 2 * t * (p2.y - c.y);
  const len = Math.hypot(x, y) || 1;
  return { x: x / len, y: y / len };
}

function countCurveCardHits(
  p1: BoardPoint,
  c: BoardPoint,
  p2: BoardPoint,
  visibleIds: EvidenceId[],
  positions: BoardPositions,
  a: EvidenceId,
  b: EvidenceId,
): number {
  let hits = 0;
  for (const t of QUAD_SAMPLES) {
    const point = quadPoint(p1, c, p2, t);
    // 曲线甩到板外会被裁掉；把出界也当成一次碰撞，宁可走小弯也不要消失。
    if (point.x < 0 || point.x > BOARD_W || point.y < 0 || point.y > BOARD_H) hits += 1;
    for (const id of visibleIds) {
      const rect = cardRect(id, positions);
      // 端点的线是从边框外出发的；用缩进 10 的机身矩形，避免误伤自身起点。
      if (pointInside(point, rect, id === a || id === b ? 10 : 0)) hits += 1;
    }
  }
  return hits;
}

function chooseCurve(
  a: EvidenceId,
  b: EvidenceId,
  index: number,
  positions: BoardPositions,
  visibleIds: EvidenceId[],
): { p1: BoardPoint; p2: BoardPoint; control: BoardPoint; cardHits: number } {
  const p1 = anchorPoint(a, b, positions);
  const p2 = anchorPoint(b, a, positions);
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const mid = { x: (p1.x + p2.x) / 2, y: (p1.y + p2.y) / 2 };
  const base = Math.min(72, Math.max(20, 15 + len * 0.055));
  const preferred = index % 2 === 0 ? 1 : -1;
  const bends = [0];
  for (const multiplier of [0.8, 1.35, 2, 2.8, 3.8, 5]) {
    for (const sign of [preferred, -preferred]) {
      const bend = Math.max(-320, Math.min(320, sign * base * multiplier));
      if (!bends.includes(bend)) bends.push(bend);
    }
  }
  let best: { control: BoardPoint; hits: number; cost: number } | null = null;
  for (const bend of bends) {
    const control = { x: mid.x + nx * bend, y: mid.y + ny * bend };
    const hits = countCurveCardHits(p1, control, p2, visibleIds, positions, a, b);
    // 撞卡是硬成本；其次偏好短弯和默认的一侧，保证默认格子仍然大致整齐。
    const cost = hits * 100 + Math.abs(bend) * 0.045;
    if (!best || cost < best.cost) best = { control, hits, cost };
  }
  return { p1, p2, control: best!.control, cardHits: best!.hits };
}

function placeLabel(
  p1: BoardPoint,
  control: BoardPoint,
  p2: BoardPoint,
  visibleIds: EvidenceId[],
  positions: BoardPositions,
  placed: BoardRect[],
): { x: number; y: number; anchorX: number; anchorY: number; leader: boolean; box: BoardRect } {
  let best: { x: number; y: number; anchorX: number; anchorY: number; leader: boolean; score: number; box: BoardRect } | null = null;
  for (const t of LABEL_SAMPLES) {
    const anchor = quadPoint(p1, control, p2, t);
    const tangent = quadTangent(p1, control, p2, t);
    const nx = -tangent.y;
    const ny = tangent.x;
    for (const offset of LABEL_OFFSETS) {
      const x = anchor.x + nx * offset;
      const y = anchor.y + ny * offset;
      const box = { x: x - LABEL_W / 2, y: y - LABEL_H / 2, w: LABEL_W, h: LABEL_H };
      if (box.x < 4 || box.y < 4 || box.x + box.w > BOARD_W - 4 || box.y + box.h > BOARD_H - 4) continue;

      let score = Math.abs(offset) * 0.08 + Math.abs(t - 0.5) * 0.8;
      for (const id of visibleIds) {
        const rect = cardRect(id, positions);
        // 真正的压住卡片是硬伤；只是挨得很近则轻微扣分，允许标签塞进窄缝里。
        if (rectsOverlap(box, rect, 0)) score += 100;
        else if (rectsOverlap(box, rect, 3)) score += 4;
      }
      for (const other of placed) {
        if (rectsOverlap(box, other, 3)) score += 100;
      }
      if (!best || score < best.score) {
        best = { x, y, anchorX: anchor.x, anchorY: anchor.y, leader: Math.abs(offset) > 0.1, score, box };
      }
    }
  }
  if (best) {
    placed.push(best.box);
    return best;
  }
  // 极端情况（拖动后所有候选都出界）：退到中点，保持连接仍可读。
  const anchor = quadPoint(p1, control, p2, 0.5);
  const box = { x: anchor.x - LABEL_W / 2, y: anchor.y - LABEL_H / 2, w: LABEL_W, h: LABEL_H };
  placed.push(box);
  return { x: anchor.x, y: anchor.y, anchorX: anchor.x, anchorY: anchor.y, leader: false, box };
}

function asEvidenceId(value: string): EvidenceId | null {
  return (EVIDENCE_IDS as readonly string[]).includes(value) ? (value as EvidenceId) : null;
}

/**
 * 根据当前卡片位置重算全部连线与标签。纯函数，拖动时每帧都能重新算；
 * 连线会优先尝试绕开其它卡片；标签会躲开卡片并自动偏移，带引线回来。
 */
export function computeThreadGeometry(
  edges: Edge[],
  positions: BoardPositions,
  visibleEvidence: string[],
): ThreadGeometry[] {
  const visibleIds = visibleEvidence.map(asEvidenceId).filter((id): id is EvidenceId => Boolean(id));
  const visibleSet = new Set(visibleIds);
  const placedLabels: BoardRect[] = [];
  const result: ThreadGeometry[] = [];
  // 连线、标签的碰撞消除要与玩家的连线顺序无关：固定按数据表的 15 条先后处理。
  const canonicalOrder = new Map<string, number>(
    EVIDENCE_LINKS.map((link, index) => [link.insight as string, index] as const),
  );
  const orderedEdges = [...edges].sort(
    (a, b) => (canonicalOrder.get(a.insight) ?? 999) - (canonicalOrder.get(b.insight) ?? 999),
  );
  orderedEdges.forEach((edge, index) => {
    const a = asEvidenceId(edge.a);
    const b = asEvidenceId(edge.b);
    if (!a || !b || !visibleSet.has(a) || !visibleSet.has(b)) return;
    const curve = chooseCurve(a, b, index, positions, visibleIds);
    const label = placeLabel(curve.p1, curve.control, curve.p2, visibleIds, positions, placedLabels);
    result.push({
      insight: edge.insight,
      relation: edge.relation,
      a,
      b,
      p1: curve.p1,
      p2: curve.p2,
      control: curve.control,
      path: `M ${curve.p1.x} ${curve.p1.y} Q ${curve.control.x} ${curve.control.y} ${curve.p2.x} ${curve.p2.y}`,
      label: {
        x: label.x,
        y: label.y,
        anchorX: label.anchorX,
        anchorY: label.anchorY,
        leader: label.leader,
      },
      cardHits: curve.cardHits,
    });
  });
  return result;
}

export function evidenceLabelHit(geometry: ThreadGeometry[], positions: BoardPositions): Array<{ insight: string; cardIds: EvidenceId[] }> {
  return geometry.map((thread) => {
    const box = { x: thread.label.x - LABEL_W / 2, y: thread.label.y - LABEL_H / 2, w: LABEL_W, h: LABEL_H };
    return {
      insight: thread.insight,
      cardIds: EVIDENCE_IDS.filter((id) => rectsOverlap(box, cardRect(id, positions), 0)),
    };
  });
}
