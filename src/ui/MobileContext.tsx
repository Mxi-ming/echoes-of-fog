import { getHotspotsForScene, hotspotLabel } from "../data/hotspots";
import { getObjectives } from "../data/hints";
import { PHASE_LABELS, SCENE_LABELS } from "../game/assets";
import { audio } from "../game/audio";
import { useGame } from "../game/store";
import { IconCheck, IconEye } from "./Icons";

export function MobileContext() {
  const state = useGame((s) => s);
  const guide = state.settings.hotspotGuide;
  const groups = getObjectives(state);
  const current = groups.find((g) => g.phase === state.phase) ?? groups[0];
  const next = current.objectives.find((o) => !o.done);
  const hotspots = getHotspotsForScene(state, state.scene);

  return (
    <section className="mobile-context" aria-label="手记提示与可触碰之处">
      <div className="mobile-context-head">
        <div>
          <span className="eyebrow">{SCENE_LABELS[state.scene]} · {PHASE_LABELS[state.phase]}</span>
          <p className="mobile-objective">
            {next ? (
              <>
                <span className="objective-dot" aria-hidden="true" />
                {next.label}
              </>
            ) : (
              <>
                <IconCheck size={15} /> 这一更的纸条，都收好了。
              </>
            )}
          </p>
        </div>
        <button
          className={`guide-pill ${guide ? "is-on" : ""}`}
          aria-pressed={guide}
          onClick={() => {
            audio.ui("tap");
            state.setSettings({ hotspotGuide: !guide });
          }}
        >
          <IconEye size={16} /> 观照
        </button>
      </div>
      {guide && hotspots.length > 0 ? (
        <div className="mobile-hotspots" aria-label="当前可触碰之处">
          {hotspots.map((h) => (
            <button
              key={h.id}
              className="mobile-hotspot-chip"
              onClick={() => {
                audio.ui("tap");
                useGame.getState().clickHotspot(h.id);
              }}
            >
              {hotspotLabel(h, state)}
            </button>
          ))}
        </div>
      ) : (
        <p className="mobile-tip">
          {guide ? "用手点画里值得看的东西。" : "观照已关。点画面里的物件，或重新打开观照。"}
        </p>
      )}
      <p className="mobile-tip">场景可左右轻扫看全景。点物件即调查；身上有物品时，点物件就是“用它”。</p>
    </section>
  );
}
