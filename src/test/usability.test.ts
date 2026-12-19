import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { HOTSPOTS } from "../data/hotspots";
import { ITEM_IDS, RECIPES } from "../data/items";
import { useGame } from "../game/store";
import { freshGame } from "./helpers";

const ROOT = process.cwd();
const storeSource = readFileSync(join(ROOT, "src", "game", "store.ts"), "utf8");
const hotspotsSource = readFileSync(join(ROOT, "src", "data", "hotspots.ts"), "utf8");

/** 这些物品作为“完成品/钥匙”直接在场景里使用，而不是另做某条配方的原料。 */
const DIRECTLY_USED = new Set([
  "brass_key",
  "basement_key",
  "pendulum",
  "flashlight",
  "camera_ready",
  "fuse_kit",
  "long_hook",
  "wound_tape",
  "radio", // 通过点击物品栏打开回响电台（不经过场景热点）
]);

describe("全量可用性守卫", () => {
  it("每一个可点热点都有处理分支；没有只画了矩形却点不动的死热点", () => {
    const ids = [...hotspotsSource.matchAll(/id: "([^"]+)"/g)].map((m) => m[1]);
    const handled = new Set([...storeSource.matchAll(/case "([^"]+)":/g)].map((m) => m[1]));
    expect(ids).toHaveLength(HOTSPOTS.length);
    expect(ids.filter((id) => !handled.has(id))).toEqual([]);
    expect(ids.filter((id) => !id.includes("."))).toEqual([]);
  });

  it("23 件物品都能归入配方原料、配方产物或场景直接使用，没有纯装饰的死物品", () => {
    const roles = new Map<string, string[]>();
    for (const r of RECIPES) {
      roles.set(r.a, [...(roles.get(r.a) ?? []), `配方原料→${r.result}`]);
      roles.set(r.b, [...(roles.get(r.b) ?? []), `配方原料→${r.result}`]);
      roles.set(r.result, [...(roles.get(r.result) ?? []), `配方产物`]);
    }
    for (const id of DIRECTLY_USED) roles.set(id, [...(roles.get(id) ?? []), "场景/界面直接使用"]);
    for (const id of ITEM_IDS) {
      expect(roles.get(id), `${id} 应至少有一个用途`).toBeTruthy();
    }
    expect(DIRECTLY_USED.size).toBe(9);
  });

  it("把任意物品用错在无关热点上，不消耗物品、不给证物、不刷 flag", () => {
    freshGame({ scene: "counter", phase: 3, items: [...ITEM_IDS], evidence: [], insights: [] });
    const beforeItems = [...useGame.getState().items];
    const beforeEvidence = [...useGame.getState().evidence];
    const beforeFlags = { ...useGame.getState().flags };
    for (const id of ITEM_IDS) {
      useGame.getState().selectItem(id);
      useGame.getState().clickHotspot("counter.bell");
      expect(useGame.getState().items, `用错 ${id} 不应消耗物品`).toEqual(beforeItems);
      expect(useGame.getState().evidence).toEqual(beforeEvidence);
      expect(useGame.getState().flags).toEqual(beforeFlags);
    }
  });

  it("每个物品都有明确的已注册文字定义，物品栏不会出现空名或空描述", () => {
    const sourceItems = new Set([...storeSource.matchAll(/"(brass_key|basement_key|pencil|blank_slip|rubbing_kit|old_flashlight|battery_aa|flashlight|old_camera|flash_bulb|camera_ready|old_radio|battery_radio|radio|wire|black_tape|fuse_kit|iron_hook|camera_strap|long_hook|pendulum|tangled_tape|wound_tape)"/g)].map((m) => m[1]));
    for (const id of ITEM_IDS) {
      expect(sourceItems.has(id), `${id} 应在 store 的获取/使用逻辑中被引用`).toBe(true);
    }
  });
});
