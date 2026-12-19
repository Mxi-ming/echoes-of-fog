import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  buildOnlineMessages,
  ONLINE_SYSTEM_PROMPT,
  requestOnlineReply,
} from "../game/ai";
import { getHint } from "../data/hints";
import { useGame } from "../game/store";
import { freshGame } from "./helpers";

const baseFlags = { radio_online: true } as Record<string, boolean>;

describe("回响电台 · 离线守夜人", () => {
  beforeEach(() => {
    freshGame({ flags: { ...baseFlags } });
  });

  it("“现在该做什么”直接调用状态提示，不会调用未配置的在线模型", async () => {
    const s = useGame.getState();
    await s.sendRadio("现在该做什么？");
    const after = useGame.getState();
    expect(after.radioHistory).toHaveLength(2);
    expect(after.radioHistory[1].role).toBe("keeper");
    expect(after.radioHistory[1].text).toBe(getHint(s));
    expect(after.radioHistory[1].mode).toBe("local");
  });

  it("“有人替你顶班”：缺推论/缺录音都不改 flag；齐全时由电台设置 zhou_reassured", async () => {
    await useGame.getState().sendRadio("有人替你顶班。");
    expect(useGame.getState().flags.zhou_reassured).toBeUndefined();

    useGame.setState({
      insights: ["someone_covered"],
      evidence: ["roster_gash", "shift_copy", "photo_scratch"],
      flags: { ...baseFlags, tape_played: false },
    });
    await useGame.getState().sendRadio("有人替你顶班。");
    expect(useGame.getState().flags.zhou_reassured).toBeUndefined();

    useGame.setState({
      insights: ["someone_covered"],
      flags: { ...baseFlags, tape_played: true },
    });
    await useGame.getState().sendRadio("有人替你顶班。");
    expect(useGame.getState().flags.zhou_reassured).toBe(true);
    expect(useGame.getState().radioHistory.at(-1)?.text).toContain("有人替我去了");
  });

  it("天台之外也能在电台里问“那晚”，在磁带已放后得到老周讲述", async () => {
    useGame.setState({
      flags: { ...baseFlags, tape_played: true },
      evidence: ["lin_tape"],
      insights: [],
    });
    await useGame.getState().sendRadio("那晚到底怎样？");
    expect(useGame.getState().evidence).toContain("zhou_testimony");
    expect(useGame.getState().flags.zhou_truth_told).toBe(true);
    expect(useGame.getState().radioHistory.at(-1)?.text).toContain("九点半");
  });

  it("知道名字与不知道名字时，对“你是谁”的说法不同；未解锁的知识不剧透", async () => {
    await useGame.getState().sendRadio("你是谁？");
    expect(useGame.getState().radioHistory.at(-1)?.text).toContain("名字被纸刮掉了");
    useGame.setState({
      insights: ["erased_is_zhou"],
      evidence: ["name_rubbing"],
      flags: { ...baseFlags },
    });
    await useGame.getState().sendRadio("你是谁？");
    expect(useGame.getState().radioHistory.at(-1)?.text).toContain("周有德");

    await useGame.getState().sendRadio("那晚到底怎样？");
    expect(useGame.getState().radioHistory.at(-1)?.text).not.toContain("我根本没有走到火场");
  });

  it("电台没接通时不能发送，也不写入历史", async () => {
    freshGame();
    await useGame.getState().sendRadio("现在该做什么？");
    expect(useGame.getState().radioHistory).toHaveLength(0);
    expect(useGame.getState().notice?.title).toBe("电台没接通");
  });
});

describe("回响电台 · 在线增强（BYOK）", () => {
  it("系统提示只包含已解锁证物与推论，不把未解锁事实发给模型", () => {
    const state = freshGame({
      evidence: ["memorial"],
      insights: [],
      flags: { ...baseFlags },
    }).getState();
    const messages = buildOnlineMessages(state, "你怎么看？", []);
    expect(messages[0].role).toBe("system");
    expect(messages[0].content).toContain(ONLINE_SYSTEM_PROMPT.slice(0, 30));
    expect(messages[0].content).toContain("新馆纪念墙剪报");
    expect(messages[0].content).not.toContain("林晚的录音");
    expect(messages[0].content).not.toContain("半张消防验收表");
    expect(messages.at(-1)).toEqual({ role: "user", content: "你怎么看？" });
  });

  it("请求 OpenAI 兼容的 chat/completions 并解析文本；HTTP 错误会抛出", async () => {
    const state = freshGame({
      evidence: ["memorial"],
      flags: { ...baseFlags },
    }).getState();
    const fetchImpl = vi.fn(async () =>
      new Response(
        JSON.stringify({ choices: [{ message: { content: "  频道里有雨声。你说。  " } }] }),
        { status: 200, headers: { "Content-Type": "application/json" } },
      ),
    ) as unknown as typeof fetch;
    const text = await requestOnlineReply(
      { enabled: true, baseUrl: "https://example.test/v1", model: "demo-model", apiKey: "sk-test" },
      state,
      "你怎么看？",
      [],
      { fetchImpl },
    );
    expect(text).toBe("频道里有雨声。你说。");
    const [url, init] = (fetchImpl as unknown as ReturnType<typeof vi.fn>).mock.calls[0] as [string, RequestInit];
    expect(url).toBe("https://example.test/v1/chat/completions");
    expect((init.headers as Record<string, string>).Authorization).toBe("Bearer sk-test");
    const body = JSON.parse(String(init.body));
    expect(body.model).toBe("demo-model");
    expect(body.messages.at(-1)).toEqual({ role: "user", content: "你怎么看？" });

    const badFetch = vi.fn(async () => new Response("{}", { status: 500 })) as unknown as typeof fetch;
    await expect(
      requestOnlineReply(
        { enabled: true, baseUrl: "https://example.test/v1", model: "demo-model", apiKey: "sk-test" },
        state,
        "你怎么看？",
        [],
        { fetchImpl: badFetch },
      ),
    ).rejects.toThrow("online_http_500");
  });

  it("未配置时 requestOnlineReply 明确抛错，而不是偷偷发送请求", async () => {
    const state = freshGame().getState();
    await expect(
      requestOnlineReply(
        { enabled: false, baseUrl: "", model: "", apiKey: "" },
        state,
        "你好",
        [],
      ),
    ).rejects.toThrow("online_not_configured");
  });
});
