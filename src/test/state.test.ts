import { describe, expect, it } from "vitest";
import { EVIDENCE_LINKS } from "../data/evidence";
import {
  canAdvancePhase,
  createCoreState,
  isSceneUnlocked,
  makeCheckpoint,
  restoreCheckpoint,
  sanitizeCoreState,
  startNewRun,
} from "../game/state";
import { sanitizeEdges, sanitizeSettings } from "../game/validation";

describe("状态、更次与存档清洗", () => {
  it("初更→二更需要修钟 + 姓名拓片 + 划痕照片；二更→三更只需确认", () => {
    const s = startNewRun(createCoreState());
    expect(canAdvancePhase(s)).toBe(false);
    s.flags.clock_fixed = true;
    expect(canAdvancePhase(s)).toBe(false);
    s.evidence.push("name_rubbing");
    expect(canAdvancePhase(s)).toBe(false);
    s.evidence.push("photo_scratch");
    expect(canAdvancePhase(s)).toBe(true);
    s.phase = 2;
    expect(canAdvancePhase(s)).toBe(true);
    s.phase = 3;
    expect(canAdvancePhase(s)).toBe(false);
  });

  it("二更前 floor3 不通；三更前值班室/天台不通；解锁后地图才可达", () => {
    const s = startNewRun(createCoreState());
    expect(isSceneUnlocked(s, "gate")).toBe(true);
    expect(isSceneUnlocked(s, "floor3")).toBe(false);
    expect(isSceneUnlocked(s, "duty")).toBe(false);
    expect(isSceneUnlocked(s, "roof")).toBe(false);
    s.phase = 2;
    expect(isSceneUnlocked(s, "floor3")).toBe(true);
    expect(isSceneUnlocked(s, "duty")).toBe(false);
    expect(isSceneUnlocked(s, "basement")).toBe(false);
    s.flags.basement_unlocked = true;
    s.phase = 3;
    s.flags.duty_unlocked = true;
    s.flags.roof_unlocked = true;
    expect(isSceneUnlocked(s, "basement")).toBe(true);
    expect(isSceneUnlocked(s, "duty")).toBe(true);
    expect(isSceneUnlocked(s, "roof")).toBe(true);
  });

  it("checkpoint 只回退当轮，不抹掉 meta；restore 保持 meta 不动", () => {
    const s = startNewRun(createCoreState());
    s.phase = 3;
    s.flags.zhou_reassured = true;
    s.evidence.push("lin_tape");
    s.meta.seenEndings.push("E4");
    const before = makeCheckpoint(s);
    s.evidence.push("memorial");
    s.flags.other = true;
    const restored = restoreCheckpoint(s, before);
    expect(restored.evidence).toEqual(["lin_tape"]);
    expect(restored.flags.other).toBeUndefined();
    expect(restored.meta.seenEndings).toEqual(["E4"]);
    expect(restored.checkpoint).toBeNull();
    expect(restored.ending).toBeNull();
  });

  it("createCoreState(previous) 只保留 meta/settings；startNewRun 从空白开始", () => {
    const p = startNewRun(createCoreState());
    p.meta.seenEndings = ["E3"];
    p.settings.largeText = true;
    p.items = ["pencil"];
    const fresh = startNewRun(p);
    expect(fresh.items).toEqual([]);
    expect(fresh.evidence).toEqual([]);
    expect(fresh.meta.seenEndings).toEqual(["E3"]);
    expect(fresh.settings.largeText).toBe(true);
    expect(fresh.started).toBe(true);
  });

  it("坏存档会被清洗：无效 ID、越界数值、无效关系被剔除，不抛异常", () => {
    const bad = {
      started: true,
      scene: "not-a-scene",
      phase: 99,
      items: ["pencil", "pencil", "bad-item", 7],
      evidence: ["memorial", "fake-evidence"],
      insights: ["two_versions", "fake-insight"],
      edges: [
        { a: "roster_gash", b: "memorial", relation: "同源", insight: "two_versions" },
      ],
      flags: { envelope_read: true, nope: "yes", __proto__: true },
      meta: { seenEndings: ["E3", "E99", "E3"] },
      settings: { largeText: "yes", musicVolume: 99, sfxVolume: -1, voice: false },
      ending: { id: "E5", wasSeenBefore: true },
    };
    const clean = sanitizeCoreState(bad);
    expect(clean).not.toBeNull();
    expect(clean?.scene).toBe("gate");
    expect(clean?.phase).toBe(1);
    expect(clean?.items).toEqual(["pencil"]);
    expect(clean?.evidence).toEqual(["memorial"]);
    expect(clean?.insights).toEqual(["two_versions"]);
    expect(clean?.edges).toEqual([]);
    expect(clean?.flags).toEqual({ envelope_read: true });
    expect(clean?.meta.seenEndings).toEqual(["E3"]);
    expect(clean?.settings.musicVolume).toBe(1);
    expect(clean?.settings.sfxVolume).toBe(0);
    expect(clean?.settings.voice).toBe(false);
    expect(clean?.ending).toEqual({ id: "E5", wasSeenBefore: true });
  });

  it("sanitizeEdges 只留合法、已定义的证据连线；sanitizeSettings 夹紧音量", () => {
    const link = EVIDENCE_LINKS[0];
    const edges = sanitizeEdges([
      { a: link.a, b: link.b, relation: link.relation, insight: link.insight },
      { a: "foo", b: link.b, relation: link.relation, insight: link.insight },
      { a: link.a, b: link.b, relation: "胡来", insight: link.insight },
    ]);
    expect(edges).toHaveLength(1);
    const settings = sanitizeSettings({ musicVolume: Number.NaN, sfxVolume: 0.25, aiBaseUrl: "x".repeat(400) });
    expect(settings.musicVolume).toBe(0.5);
    expect(settings.sfxVolume).toBe(0.25);
    expect(settings.aiBaseUrl.length).toBe(300);
    expect(Object.isFrozen(settings)).toBe(false);
  });

  it("null 等非对象输入返回 null，不让损坏存档污染当前局", () => {
    expect(sanitizeCoreState(null)).toBeNull();
    expect(sanitizeCoreState("oops")).toBeNull();
    expect(sanitizeCoreState(4)).toBeNull();
  });
});
