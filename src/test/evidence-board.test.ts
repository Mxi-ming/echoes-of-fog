import { beforeEach, describe, expect, it } from "vitest";
import { EVIDENCE_IDS, EVIDENCE_LINKS, INSIGHT_IDS, INSIGHTS, isEvidenceId } from "../data/evidence";
import { useGame } from "../game/store";
import { freshGame } from "./helpers";

describe("证据关联图：连线、线型、推论与幂等", () => {
  beforeEach(() => {
    freshGame();
    useGame.setState({ evidence: [...EVIDENCE_IDS], insights: [], edges: [] });
  });

  it("15 条有效配对全部可以命中，并生成 15 条不同推论", () => {
    for (const link of EVIDENCE_LINKS) {
      const result = useGame.getState().connectEvidence(link.a, link.b, link.relation);
      expect(result.ok, `${link.a}×${link.b}`).toBe(true);
      expect(result.status).toBe("linked");
      expect(result.insight).toBe(link.insight);
    }
    const s = useGame.getState();
    expect(s.edges).toHaveLength(15);
    expect(s.insights.sort()).toEqual([...INSIGHT_IDS].sort());
    expect(new Set(s.edges.map((e) => e.insight)).size).toBe(15);
  });

  it("已经连过的线重复提交不会新增边", () => {
    const g = () => useGame.getState();
    expect(g().connectEvidence("roster_gash", "memorial", "矛盾").ok).toBe(true);
    const again = g().connectEvidence("memorial", "roster_gash", "矛盾");
    expect(again.ok).toBe(true);
    expect(again.status).toBe("already");
    expect(g().edges).toHaveLength(1);
  });

  it("错线型不写入，但提示这两张确实能连；无关配对、同卡、缺卡都有安全返回", () => {
    const g = () => useGame.getState();
    const wrong = g().connectEvidence("roster_gash", "memorial", "同源");
    expect(wrong.ok).toBe(false);
    expect(wrong.status).toBe("wrong-relation");
    expect(g().edges).toHaveLength(0);

    const noPair = g().connectEvidence("card_1999", "memorial", "矛盾");
    expect(noPair.ok).toBe(false);
    expect(noPair.status).toBe("no-pair");
    const same = g().connectEvidence("memorial", "memorial", "矛盾");
    expect(same.status).toBe("same");
    useGame.setState({ evidence: ["memorial"] });
    const missing = g().connectEvidence("memorial", "roster_gash", "矛盾");
    expect(missing.status).toBe("missing");
    expect(g().edges).toHaveLength(0);
  });

  it("接受的邻近线型也命中，但边保存规范线型（如值班表×拓片：同源可接受）", () => {
    const g = () => useGame.getState();
    const result = g().connectEvidence("roster_gash", "name_rubbing", "同源");
    expect(result.ok).toBe(true);
    expect(result.status).toBe("linked");
    expect(g().edges[0].relation).toBe("指向");
    expect(g().insights).toContain("erased_is_zhou");
  });

  it("主线 9 条推论均被标记为 core，支线 6 条不进入主线集合", () => {
    expect(Object.values(INSIGHTS).filter((i) => i.core)).toHaveLength(9);
    expect(Object.values(INSIGHTS).filter((i) => !i.core)).toHaveLength(6);
  });

  it("ID 守卫能拦住坏 ID", () => {
    expect(isEvidenceId("memorial")).toBe(true);
    expect(isEvidenceId("not-real")).toBe(false);
  });
});
