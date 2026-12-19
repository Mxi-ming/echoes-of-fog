import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  CONVERSATION_META,
  getTopics,
  TOPIC_BY_ID,
} from "../data/conversations";
import {
  CORE_INSIGHTS,
  EVIDENCE,
  EVIDENCE_IDS,
  EVIDENCE_LINKS,
  INSIGHT_IDS,
  INSIGHTS,
  MAIN_EVIDENCE,
  resolveLink,
} from "../data/evidence";
import { HOTSPOT_BY_ID, HOTSPOTS } from "../data/hotspots";
import { getHint, getObjectives } from "../data/hints";
import { ITEMS, ITEM_IDS, RECIPES } from "../data/items";
import { ENDING_DEFS, ENDING_GALLERY_ORDER, FINAL_ENDING_IDS } from "../data/endings";
import { VOICES, VOICE_LIST } from "../data/voices";
import { AUDIO_FILES } from "../game/assets";
import { createCoreState, startNewRun } from "../game/state";
import { RELATIONS, SCENE_IDS } from "../game/types";

const richState = () => {
  const s = startNewRun(createCoreState());
  s.items = [...ITEM_IDS];
  s.evidence = [...EVIDENCE_IDS];
  s.insights = [...INSIGHT_IDS];
  s.flags = {
    envelope_read: true,
    notice_read: true,
    catalog_read: true,
    lost_box_opened: true,
    took_pencil: true,
    took_slip: true,
    roster_seen: true,
    name_rubbing_done: true,
    clock_fixed: true,
    corridor_lit: true,
    photo_taken: true,
    met_zhang: true,
    zhang_bag_searched: true,
    took_flashlight: true,
    archive_drawer_open: true,
    took_pendulum: true,
    basement_unlocked: true,
    basement_power: true,
    crate_opened: true,
    chain_pulled: true,
    workbench_searched: true,
    duty_log_found: true,
    duty_unlocked: true,
    roof_unlocked: true,
    chest_opened: true,
    tape_played: true,
    zhou_truth_told: true,
    zhou_saw_card: true,
    zhou_reassured: true,
    radio_online: true,
    floor3_found: true,
    chen_softened: true,
  };
  s.phase = 3;
  return s;
};

describe("证物与证据图内容", () => {
  it("有 13 张证物、15 条有效连线和 15 条推论，其中主线 12 / 9", () => {
    expect(EVIDENCE_IDS).toHaveLength(13);
    expect(EVIDENCE_LINKS).toHaveLength(15);
    expect(INSIGHT_IDS).toHaveLength(15);
    expect(CORE_INSIGHTS).toHaveLength(9);
    expect(MAIN_EVIDENCE).toHaveLength(12);
    expect(MAIN_EVIDENCE).not.toContain("repair_slip");
    expect(new Set(EVIDENCE_LINKS.map((l) => l.insight)).size).toBe(15);
    expect(new Set(EVIDENCE_LINKS.map((l) => [l.a, l.b].sort().join("|"))).size).toBe(15);
  });

  it("每条连线、证物、推论都指向合法 ID，并且主线标记一致", () => {
    for (const link of EVIDENCE_LINKS) {
      expect(EVIDENCE[link.a]).toBeTruthy();
      expect(EVIDENCE[link.b]).toBeTruthy();
      expect(INSIGHTS[link.insight]).toBeTruthy();
      expect(RELATIONS).toContain(link.relation);
      const accepted = link.accepted ?? [link.relation];
      expect(accepted).toContain(link.relation);
      expect(resolveLink(link.a, link.b, link.relation)?.insight).toBe(link.insight);
      expect(resolveLink(link.b, link.a, link.relation)?.insight).toBe(link.insight);
      expect(INSIGHTS[link.insight].core).toBe(CORE_INSIGHTS.includes(link.insight));
      expect([0, 1, 2, 3]).toContain(EVIDENCE[link.a].column);
    }
    for (const id of EVIDENCE_IDS) {
      expect(EVIDENCE[id].id).toBe(id);
      expect(EVIDENCE[id].description.length).toBeGreaterThan(20);
    }
  });

  it("每张证物至少被一条有效连线用到", () => {
    const used = new Set(EVIDENCE_LINKS.flatMap((l) => [l.a, l.b]));
    for (const id of EVIDENCE_IDS) expect(used.has(id)).toBe(true);
  });
});

describe("物品、配方与热点", () => {
  it("所有物品与配方 ID 合法，7 个配方都端到端可算", () => {
    expect(ITEM_IDS).toHaveLength(23);
    expect(RECIPES).toHaveLength(7);
    for (const id of ITEM_IDS) {
      expect(ITEMS[id].id).toBe(id);
      expect(ITEMS[id].name.length).toBeGreaterThan(0);
      expect(ITEMS[id].description.length).toBeGreaterThan(8);
    }
    for (const r of RECIPES) {
      expect(ITEMS[r.a]).toBeTruthy();
      expect(ITEMS[r.b]).toBeTruthy();
      expect(ITEMS[r.result]).toBeTruthy();
      expect(r.a).not.toBe(r.b);
    }
  });

  it("热点 ID 唯一、矩形在 1600×1000 之内、每个场景都有热点", () => {
    const ids = HOTSPOTS.map((h) => h.id);
    expect(new Set(ids).size).toBe(ids.length);
    expect(Object.keys(HOTSPOT_BY_ID).length).toBe(ids.length);
    for (const scene of SCENE_IDS) {
      expect(HOTSPOTS.some((h) => h.scene === scene)).toBe(true);
    }
    for (const h of HOTSPOTS) {
      expect(SCENE_IDS).toContain(h.scene);
      const [x, y, w, hh] = h.rect;
      expect(x).toBeGreaterThanOrEqual(0);
      expect(y).toBeGreaterThanOrEqual(0);
      expect(w).toBeGreaterThanOrEqual(44);
      expect(hh).toBeGreaterThanOrEqual(44);
      expect(x + w).toBeLessThanOrEqual(1600);
      expect(y + hh).toBeLessThanOrEqual(1000);
    }
  });

  it("每个场景都有至少一个能改变进度或指向出口的热点", () => {
    const s = richState();
    for (const scene of SCENE_IDS) {
      const visible = HOTSPOTS.filter((h) => h.scene === scene && (!h.visible || h.visible(s)));
      expect(visible.length).toBeGreaterThanOrEqual(3);
    }
  });
});

describe("话题、原声与结局文本", () => {
  it("三个对话对象和四个话题键均有内容；有原声的台词都能在清单里找到", () => {
    expect(Object.keys(CONVERSATION_META)).toEqual(
      expect.arrayContaining(["chen_counter", "chen_archive", "zhang_corridor", "zhou_roof"]),
    );
    const s = richState();
    for (const id of Object.keys(CONVERSATION_META) as (keyof typeof CONVERSATION_META)[]) {
      expect(getTopics(id, s).length).toBeGreaterThan(0);
    }
    for (const topic of Object.values(TOPIC_BY_ID)) {
      const lines = topic.lines(s);
      for (const line of lines) {
        if (line.voice) expect(VOICES[line.voice], `${topic.id} -> ${line.voice}`).toBeTruthy();
      }
    }
  });

  it("48 句原声、55 个音频文件与 source 标签一一对得上", () => {
    expect(VOICE_LIST).toHaveLength(48);
    expect(new Set(VOICE_LIST.map((v) => v.key)).size).toBe(48);
    for (const v of VOICE_LIST) {
      expect(v.text.length).toBeGreaterThan(0);
      expect(v.source.length).toBeGreaterThan(0);
      expect(existsSync(join(process.cwd(), "public", v.file)), v.file).toBe(true);
    }
    for (const path of Object.values(AUDIO_FILES)) {
      expect(existsSync(join(process.cwd(), "public", path)), path).toBe(true);
    }
    const fileCount = VOICE_LIST.length + Object.keys(AUDIO_FILES).length;
    expect(fileCount).toBe(55);
  });

  it("五种结局文本与原声引用合法，E3 常亮、E5 不参与最后一页", () => {
    const s = richState();
    for (const id of Object.keys(ENDING_DEFS) as (keyof typeof ENDING_DEFS)[]) {
      const def = ENDING_DEFS[id];
      expect(def.name.length).toBeGreaterThan(0);
      const first = def.lines(s, false);
      const second = def.lines(s, true);
      expect(first.length).toBeGreaterThanOrEqual(2);
      for (const line of [...first, ...second]) {
        if (line.voice) expect(VOICES[line.voice], `${id} -> ${line.voice}`).toBeTruthy();
      }
    }
    expect(ENDING_DEFS.E3.isAvailable(createCoreState())).toBe(true);
    expect(FINAL_ENDING_IDS).toEqual(["E1", "E2", "E4", "E3"]);
    expect(ENDING_GALLERY_ORDER).toEqual(["E3", "E1", "E2", "E4", "E5"]);
    expect(ENDING_DEFS.E5.lines(s, false).at(-1)?.text).toContain("没有一道血");
    expect(ENDING_DEFS.E5.lines(s, true).at(-1)?.text).toContain("纪念墙上塑造出来的幻影");
  });
});

describe("提示与目标", () => {
  it("从新游戏开始，在关键状态都有非空提示", () => {
    const fresh = createCoreState();
    expect(getHint(fresh)).toContain("信封");
    const s = startNewRun(createCoreState());
    for (const extra of [
      { flags: { envelope_read: true } },
      { flags: { envelope_read: true, corridor_lit: true } },
      { flags: { envelope_read: true, corridor_lit: true, clock_fixed: true }, phase: 1 as const },
      { flags: { envelope_read: true, corridor_lit: true, clock_fixed: true, basement_unlocked: true }, phase: 2 as const },
      { flags: { envelope_read: true, clock_fixed: true, basement_power: true, duty_unlocked: true, roof_unlocked: true, chest_opened: true, tape_played: true }, phase: 3 as const },
    ]) {
      const next = { ...s, ...extra } as unknown as typeof s;
      expect(getHint(next).length).toBeGreaterThan(10);
    }
    expect(getObjectives(richState()).flatMap((g) => g.objectives).every((o) => o.id.length > 0)).toBe(true);
  });
});
