import { ENDING_DEFS, FINAL_ENDING_IDS, missingForEnding } from "../data/endings";
import { CORE_INSIGHTS, MAIN_EVIDENCE } from "../data/evidence";
import { audio } from "../game/audio";
import { useGame } from "../game/store";
import { IconArrowRight, IconCheck } from "./Icons";
import { OverlayFrame } from "./OverlayFrame";

const ART_LABEL: Record<string, string> = {
  public: "报纸 · 公开",
  rest: "晨光 · 安息",
  echo: "天台 · 回声",
  rain: "雨夜 · 离开",
  lost: "台阶 · 往下",
};

export function FinalPage() {
  const state = useGame((s) => s);
  const close = useGame((s) => s.closeOverlay);
  const startEnding = useGame((s) => s.startEnding);
  const openGallery = useGame((s) => s.openOverlay);
  const seenE5 = state.meta.seenEndings.includes("E5");
  const mainCount = MAIN_EVIDENCE.filter((id) => state.evidence.includes(id)).length;
  const insightCount = CORE_INSIGHTS.filter((id) => state.insights.includes(id)).length;

  return (
    <OverlayFrame
      title="手记 · 最后一页"
      kicker="02:00 · 落笔"
      subtitle="同一份调查，可以落成不同的答案。不是判分，是你想把这个名字、这句话、这栋楼，留在哪里。"
      onClose={close}
      size="xlarge"
      variant="paper"
      className="final-frame"
    >
      <div className="final-summary">
        <span>主线证物 <strong>{mainCount} / {MAIN_EVIDENCE.length}</strong></span>
        <span>主线推论 <strong>{insightCount} / {CORE_INSIGHTS.length}</strong></span>
        <span>把“有人替你顶班”告诉过他：<strong>{state.flags.zhou_reassured ? "是" : "还没有"}</strong></span>
      </div>
      <div className="final-grid">
        {FINAL_ENDING_IDS.map((id) => {
          const def = ENDING_DEFS[id];
          const reqs = def.requirements(state);
          const available = def.isAvailable(state);
          const missing = missingForEnding(state, id);
          return (
            <article className={`final-card final-${def.art} ${available ? "is-ready" : "is-locked"}`} key={id}>
              <div className="final-card-head">
                <span className="final-art-label">{ART_LABEL[def.art]}</span>
                <span className="final-state">{available ? "可以落笔" : "还差几笔"}</span>
              </div>
              <h3>{def.name}</h3>
              <p className="final-tagline">{def.tagline}</p>
              <ul className="final-reqs">
                {reqs.map((r) => (
                  <li key={r.label} className={r.met ? "is-met" : "is-missing"}>
                    <span aria-hidden="true">{r.met ? <IconCheck size={14} /> : "·"}</span>
                    <span>{r.label}{r.detail ? <em>{r.detail}</em> : null}</span>
                  </li>
                ))}
              </ul>
              {!available && missing.length > 0 ? (
                <p className="final-missing">还缺：{missing.slice(0, 3).join("、")}{missing.length > 3 ? "……" : ""}</p>
              ) : null}
              <button
                className="btn btn-primary final-choose"
                disabled={!available}
                onClick={() => {
                  audio.ui("unlock");
                  const ok = startEnding(id);
                  if (!ok) useGame.getState().notify("info", "还落不了笔", "这一页还差几笔。再回楼里看看。");
                }}
              >
                {def.buttonLabel} <IconArrowRight size={16} />
              </button>
            </article>
          );
        })}
      </div>
      <div className="final-foot">
        <div className="final-hidden-note">
          <span className="final-pencil">纸页边上的铅笔小字</span>
          <p>
            {seenE5
              ? "“多出来的那一层”——你已经去过。它不在这一页的选择里；若还想看，三层回廊的栏杆尽头仍有台阶。"
              : "另有一层，不在这一页里。若你足够好奇，三更以后去三层回廊，看看栏杆尽头的台阶。"}
          </p>
        </div>
        <div className="final-actions">
          <button className="btn btn-ghost" onClick={close}>合上，再查一会儿</button>
          <button className="btn btn-ghost" onClick={() => openGallery("endingGallery")}>结局图鉴</button>
        </div>
      </div>
    </OverlayFrame>
  );
}
