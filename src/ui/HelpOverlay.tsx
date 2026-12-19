import { useGame } from "../game/store";
import { OverlayFrame } from "./OverlayFrame";

const BLOCKS = [
  {
    n: "01",
    title: "用手去看",
    lines: [
      "点场景里的物件：有的只是一句回答，有的会给你一件东西、一张证物，或打开一处近景。",
      "拿不准哪里能点，就把顶栏的“观照”打开。金色小点会浮出来；手机端还会在画下方列出可以触碰的名字。",
      "对话用“继续 / 空格 / 回车”读下一句；每句都有字幕，能放原声的句子右上角标着“原声”。",
    ],
  },
  {
    n: "02",
    title: "拼与用",
    lines: [
      "点物品栏里的一件东西，把它“拿在手上”；再点场景中的某处，就是把它用在那里。",
      "拿着 A 时再点物品栏里的 B，会试着把两件东西组合。拼不上的反馈不会扣任何东西。",
      "同一件物品再点一次会放下。钥匙、手电、相机不消耗；用拓印包会返还铅笔；临时保险丝用掉就没了。",
    ],
  },
  {
    n: "03",
    title: "把两张纸连起来",
    lines: [
      "打开“证据”。先点一张证物卡，再点另一张，然后选线型：矛盾 / 同源 / 指向 / 印证。",
      "连对了，板上会多出一条红线和一张“推论”纸。连错了不会有惩罚，只会得到一句提醒。",
      "一张证据卡可以参与多条线。证据板有画布和列表两种视图，手机端默认列表，随时可切换。",
    ],
  },
  {
    n: "04",
    title: "一夜三更，不丢东西",
    lines: [
      "初更 21:30：在借阅台、二层走廊和档案室里找到“姓名拓片”和“划痕照片”，用摆锤修好大厅的旧钟，再把它拨过零点。",
      "二更 00:00：二层走廊多出一扇门，地下室与三层回廊开放；地下的水退后，会有新的纸。",
      "三更 02:00：值班室与天台开放。之后随时打开“手记 → 最后一页”落笔。所有走过的地方仍可回访，不会丢证物。",
    ],
  },
  {
    n: "05",
    title: "回响电台",
    lines: [
      "把旧对讲机和对讲机电池组合起来，会接通“回响电台”。它是老周留在值班室频道里的声音，不是全知助手。",
      "可以点“现在该做什么”拿一步提示，也可以问“你是谁”“那晚到底怎样”“有人替你顶班”。不知道的它会直说不知道。",
      "在线增强是可选功能：填自己的 OpenAI 兼容接口和 Key；Key 只存在本标签页，失败会自动退回本地共读。不填也能完整通关。",
    ],
  },
];

export function HelpOverlay() {
  const close = useGame((s) => s.closeOverlay);
  return (
    <OverlayFrame
      title="玩法说明"
      kicker="手记第一页"
      subtitle="不用记快捷键，也不用怕走错。点、拼、连，然后决定留下哪一种答案。"
      onClose={close}
      size="large"
    >
      <div className="help-grid">
        {BLOCKS.map((b) => (
          <section className="help-block" key={b.n}>
            <span className="help-number">{b.n}</span>
            <h3>{b.title}</h3>
            {b.lines.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </section>
        ))}
      </div>
      <div className="help-shortcuts">
        <strong>快捷键</strong>
        <span><kbd>E</kbd> 证据板</span>
        <span><kbd>J</kbd> 手记</span>
        <span><kbd>M</kbd> 平面图</span>
        <span><kbd>R</kbd> 回响电台</span>
        <span><kbd>H</kbd> 观照</span>
        <span><kbd>?</kbd> 玩法说明</span>
        <span><kbd>Esc</kbd> 关闭当前纸页</span>
      </div>
    </OverlayFrame>
  );
}
