import { PHASE_LABELS, PHASE_TIMES } from "../game/assets";
import { canAdvancePhase, missingForNextPhase } from "../game/state";
import { audio } from "../game/audio";
import { useGame } from "../game/store";
import { ClockFace } from "./ClockFace";
import { IconArrowRight, IconCheck } from "./Icons";
import { OverlayFrame } from "./OverlayFrame";

export function ClockOverlay() {
  const phase = useGame((s) => s.phase);
  const state = useGame((s) => s);
  const close = useGame((s) => s.closeOverlay);
  const advance = useGame((s) => s.advancePhase);
  const openOverlay = useGame((s) => s.openOverlay);
  const openConfirm = useGame((s) => s.openConfirm);
  const fixed = Boolean(state.flags.clock_fixed);
  const missing = missingForNextPhase(state);
  const ready = canAdvancePhase(state);

  function askPhase3() {
    openConfirm({
      title: "把旧钟拨到 02:00？",
      body: "钟会敲两下。已经去过的地方都能回去，证物、推论和物品一样都不会丢；三层回廊的两扇门会亮起来。",
      confirmLabel: "确定，拨到 02:00",
      cancelLabel: "先不拨",
      onConfirm: () => {
        audio.ui("unlock");
        useGame.getState().advancePhase();
      },
    });
  }

  function directAdvance() {
    audio.ui("unlock");
    advance();
  }

  return (
    <OverlayFrame
      title="一层大厅 · 旧钟"
      kicker="三更的钟面"
      subtitle="钟不替你报时。它只记录：这一更里，还有哪两张纸没有对上。"
      onClose={close}
      size="large"
      variant="dark"
    >
      <div className="clock-layout">
        <div className="clock-visual">
          <ClockFace phase={phase} fixed={fixed} size={330} />
          <div className="clock-time-readout">
            <span>{PHASE_LABELS[phase]}</span>
            <strong>{PHASE_TIMES[phase]}</strong>
          </div>
        </div>
        <div className="clock-copy">
          {phase === 1 ? (
            <>
              <h3>钟摆回来了，钟声还没有落。</h3>
              <p>
                初更走到这里。要让钟自己走过零点，它得听见两件具体的东西先被留在纸上——
                <strong>被刮掉的名字</strong>和<strong>走廊墙上的划痕</strong>。
              </p>
              <div className="clock-checklist">
                <div className={`clock-check ${fixed ? "is-done" : ""}`}>
                  <span>{fixed ? <IconCheck size={16} /> : "·"}</span>
                  黄铜摆锤装回旧钟
                </div>
                <div className={`clock-check ${state.evidence.includes("name_rubbing") ? "is-done" : ""}`}>
                  <span>{state.evidence.includes("name_rubbing") ? <IconCheck size={16} /> : "·"}</span>
                  证物 · 姓名拓片
                </div>
                <div className={`clock-check ${state.evidence.includes("photo_scratch") ? "is-done" : ""}`}>
                  <span>{state.evidence.includes("photo_scratch") ? <IconCheck size={16} /> : "·"}</span>
                  证物 · 走廊划痕照片
                </div>
              </div>
              {missing.length > 0 ? (
                <p className="clock-missing">还缺：{missing.join("、")}。不用急，走出这扇纸页，楼里还有的是时间。</p>
              ) : (
                <p className="clock-ready">纸都齐了。钟摆在等你的手。</p>
              )}
              <div className="overlay-action-row">
                <button className="btn btn-ghost" onClick={close}>再看一会儿</button>
                <button className="btn btn-primary" disabled={!ready} onClick={directAdvance}>
                  把钟拨到 00:00 <IconArrowRight size={17} />
                </button>
              </div>
            </>
          ) : null}
          {phase === 2 ? (
            <>
              <h3>零点。多出来的门已经在了。</h3>
              <p>
                钟声还会再响一次。拨到 02:00 以后，三层回廊里的两扇门会亮，值班室和天台都能进去；
                地下室与档案室仍然可以回去，所有证物都会跟着你。
              </p>
              <div className="clock-checklist">
                <div className="clock-check is-done"><span><IconCheck size={16} /></span>初更的两张纸已留好</div>
                <div className="clock-check is-done"><span><IconCheck size={16} /></span>旧钟已修好，可以自己往前</div>
                <div className="clock-check is-soft"><span>·</span>地下室、档案室等还没有看够的纸，之后随时能回来</div>
              </div>
              <div className="overlay-action-row">
                <button className="btn btn-ghost" onClick={close}>再看一会儿</button>
                <button className="btn btn-primary" onClick={askPhase3}>
                  把钟拨到 02:00 <IconArrowRight size={17} />
                </button>
              </div>
            </>
          ) : null}
          {phase === 3 ? (
            <>
              <h3>两点。钟还走着。</h3>
              <p>
                该找的纸，能问的人都在这座楼里。现在剩下的不是“还差什么”，而是你想把哪一种答案，留在 02:00 的钟声里。
              </p>
              <div className="clock-checklist">
                <div className="clock-check is-done"><span><IconCheck size={16} /></span>初更的一页已经翻过去</div>
                <div className="clock-check is-done"><span><IconCheck size={16} /></span>二更的灯影已经收进手记</div>
                <div className="clock-check is-soft"><span>·</span>所有走过的地方都还能回去</div>
              </div>
              <div className="overlay-action-row">
                <button className="btn btn-ghost" onClick={close}>再查一会儿</button>
                <button className="btn btn-primary" onClick={() => openOverlay("final")}>
                  在钟声里落笔 <IconArrowRight size={17} />
                </button>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </OverlayFrame>
  );
}
