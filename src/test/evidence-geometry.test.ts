import { describe, expect, it } from "vitest";
import { EVIDENCE_IDS, EVIDENCE_LINKS } from "../data/evidence";
import {
  BOARD_H,
  BOARD_W,
  CARD_H,
  CARD_W,
  DEFAULT_BOARD_POSITIONS,
  LABEL_H,
  LABEL_W,
  anchorPoint,
  boardPositionsEqual,
  clampBoardPosition,
  computeThreadGeometry,
  evidenceLabelHit,
  parseStoredBoardPositions,
} from "../ui/evidenceGeometry";

const ALL_EDGES = EVIDENCE_LINKS.map((link) => ({
  a: link.a,
  b: link.b,
  relation: link.relation,
  insight: link.insight,
}));
const ALL_IDS = [...EVIDENCE_IDS];

describe("可拖动证据板的布局守卫", () => {
  it("13 张默认卡片都在板内、互不重叠、尺寸不变", () => {
    expect(new Set(Object.values(DEFAULT_BOARD_POSITIONS).map((p) => `${p.x},${p.y}`)).size).toBe(13);
    for (const id of EVIDENCE_IDS) {
      const p = DEFAULT_BOARD_POSITIONS[id];
      expect(p.x).toBeGreaterThanOrEqual(0);
      expect(p.y).toBeGreaterThanOrEqual(0);
      expect(p.x + CARD_W).toBeLessThanOrEqual(BOARD_W);
      expect(p.y + CARD_H).toBeLessThanOrEqual(BOARD_H);
    }
  });

  it("拖到任意处会被夹在画布内，坐标取整", () => {
    expect(clampBoardPosition({ x: -50, y: 9999 })).toEqual({ x: 0, y: BOARD_H - CARD_H });
    expect(clampBoardPosition({ x: 9999, y: -20 })).toEqual({ x: BOARD_W - CARD_W, y: 0 });
    expect(clampBoardPosition({ x: 333.4, y: 222.6 })).toEqual({ x: 333, y: 223 });
  });

  it("坏存档/越界坐标/未知 id 不会炸；缺的卡退回默认位置", () => {
    expect(parseStoredBoardPositions("not-json")).toEqual(DEFAULT_BOARD_POSITIONS);
    const parsed = parseStoredBoardPositions(
      JSON.stringify({
        roster_gash: { x: 99999, y: -50 },
        nope: { x: 30, y: 40 },
        memorial: { x: "nan", y: 20 },
      }),
    );
    expect(parsed.roster_gash).toEqual({ x: BOARD_W - CARD_W, y: 0 });
    expect(parsed.memorial).toEqual(DEFAULT_BOARD_POSITIONS.memorial);
    expect(parsed.shift_copy).toEqual(DEFAULT_BOARD_POSITIONS.shift_copy);
    expect("nope" in parsed).toBe(false);
  });

  it("默认排布下 15 条关系线不穿卡，15 个关系标签不压卡、不互相重叠", () => {
    const threads = computeThreadGeometry(ALL_EDGES, DEFAULT_BOARD_POSITIONS, ALL_IDS);
    expect(threads).toHaveLength(15);
    expect(threads.reduce((sum, t) => sum + t.cardHits, 0)).toBe(0);
    expect(evidenceLabelHit(threads, DEFAULT_BOARD_POSITIONS).every((hit) => hit.cardIds.length === 0)).toBe(true);
    const boxes = threads.map((t) => ({
      x: t.label.x - LABEL_W / 2,
      y: t.label.y - LABEL_H / 2,
      w: LABEL_W,
      h: LABEL_H,
    }));
    for (const box of boxes) {
      expect(box.x).toBeGreaterThanOrEqual(0);
      expect(box.y).toBeGreaterThanOrEqual(0);
      expect(box.x + box.w).toBeLessThanOrEqual(BOARD_W);
      expect(box.y + box.h).toBeLessThanOrEqual(BOARD_H);
    }
    for (let i = 0; i < boxes.length; i += 1) {
      for (let j = i + 1; j < boxes.length; j += 1) {
        const a = boxes[i];
        const b = boxes[j];
        const overlaps = a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
        expect(overlaps, `${threads[i].insight} × ${threads[j].insight} 的标签重叠`).toBe(false);
      }
    }
  });

  it("移动卡片后锚点、路径与标签实时重算；锚点在卡片边框外且不产生 NaN", () => {
    const moved = { ...DEFAULT_BOARD_POSITIONS, roster_gash: { x: 500, y: 420 } };
    const threads = computeThreadGeometry(ALL_EDGES, moved, ALL_IDS);
    expect(threads).toHaveLength(15);
    for (const t of threads) {
      expect(t.path).not.toContain("NaN");
      for (const key of ["x", "y", "anchorX", "anchorY"] as const) {
        expect(Number.isFinite(t.label[key])).toBe(true);
      }
    }
    const a = anchorPoint("roster_gash", "name_rubbing", moved);
    const movedCard = moved.roster_gash;
    expect(a.x + 1).toBeGreaterThanOrEqual(movedCard.x - 6);
    expect(a.x - 1).toBeLessThanOrEqual(movedCard.x + CARD_W + 6);
    expect(a.y + 1).toBeGreaterThanOrEqual(movedCard.y - 6);
    expect(a.y - 1).toBeLessThanOrEqual(movedCard.y + CARD_H + 6);
    expect(boardPositionsEqual(moved, DEFAULT_BOARD_POSITIONS)).toBe(false);
  });

  it("玩家按任何顺序连出这 15 条线，路径和标签都一样，不因顺序互相挤占", () => {
    const forward = computeThreadGeometry(ALL_EDGES, DEFAULT_BOARD_POSITIONS, ALL_IDS);
    const reversed = computeThreadGeometry([...ALL_EDGES].reverse(), DEFAULT_BOARD_POSITIONS, ALL_IDS);
    const byInsight = (list: ReturnType<typeof computeThreadGeometry>) =>
      Object.fromEntries(list.map((t) => [t.insight, { path: t.path, label: t.label, cardHits: t.cardHits }]));
    expect(byInsight(reversed)).toEqual(byInsight(forward));
    expect(reversed.reduce((sum, t) => sum + t.cardHits, 0)).toBe(0);
    expect(evidenceLabelHit(reversed, DEFAULT_BOARD_POSITIONS).every((hit) => hit.cardIds.length === 0)).toBe(true);
  });
});
