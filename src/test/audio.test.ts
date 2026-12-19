import { describe, expect, it } from "vitest";
import { bgmTrackFor } from "../game/audio";

describe("开始/结束界面配乐选曲", () => {
  it("标题页用《Hi》，进入馆内调查才换回《扭曲的梦境》", () => {
    expect(bgmTrackFor({ inGame: false, ending: null, intro: false })).toBe("hi");
    expect(bgmTrackFor({ inGame: true, ending: null, intro: true })).toBe("hi");
    expect(bgmTrackFor({ inGame: true, ending: null, intro: false })).toBe("game");
  });

  it("五种结局都用《Hi》，不会因场景仍是天台/三层而放调查曲", () => {
    for (const ending of ["E1", "E2", "E3", "E4", "E5"] as const) {
      expect(bgmTrackFor({ inGame: true, ending, intro: false })).toBe("hi");
    }
  });

  it("回到标题（inGame=false）始终用《Hi》", () => {
    expect(bgmTrackFor({ inGame: false, ending: "E5", intro: false })).toBe("hi");
  });
});
