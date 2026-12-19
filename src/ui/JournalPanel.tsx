import { useState } from "react";
import { INSIGHTS, type InsightId } from "../data/evidence";
import { getHint, getObjectives } from "../data/hints";
import { PHASE_TIMES } from "../game/assets";
import { useGame } from "../game/store";
import { IconArrowRight, IconCheck, IconSpark } from "./Icons";
import { OverlayFrame } from "./OverlayFrame";

export function JournalPanel() {
  const state = useGame((s) => s);
  const close = useGame((s) => s.closeOverlay);
  const open = useGame((s) => s.openOverlay);
  const [showHint, setShowHint] = useState(false);
  const groups = getObjectives(state);
  const hint = getHint(state);
  const sortedInsights = [...state.insights]
    .map((id) => INSIGHTS[id as InsightId])
    .filter(Boolean)
    .sort((a, b) => Number(b.core) - Number(a.core));

  return (
    <OverlayFrame
      title="调查手记"
      kicker={`${PHASE_TIMES[state.phase]} · ${state.scene === "gate" ? "雨还在下" : "这一夜还没结束"}`}
      subtitle="这里不需要你记得所有事。下一步、已经想明白的事、还没合上的纸，都夹在这一本里。"
      onClose={close}
      size="xlarge"
      className="journal-frame"
    >
      <div className="journal-top">
        <div className="journal-progress">
          <span>证物 <strong>{state.evidence.length}</strong> / 13</span>
          <span>推论 <strong>{state.insights.length}</strong> / 15</span>
          <span>主线推论 <strong>{state.insights.filter((id) => INSIGHTS[id as InsightId]?.core).length}</strong> / 9</span>
        </div>
        <div className="journal-quick">
          <button className="btn btn-ghost" onClick={() => open("evidence")}>打开证据板 <IconArrowRight size={15} /></button>
          <button className="btn btn-ghost" onClick={() => open("map")}>旧馆平面图 <IconArrowRight size={15} /></button>
          <button className="btn btn-ghost" onClick={() => open("radio")}>回响电台 <IconArrowRight size={15} /></button>
        </div>
      </div>

      <div className="journal-columns">
        <section className="journal-section journal-objectives" aria-label="这一夜要留意的事">
          <h3>这一夜要留意的事</h3>
          {groups.map((g) => {
            const past = g.phase < state.phase;
            const current = g.phase === state.phase;
            const future = g.phase > state.phase;
            const done = g.objectives.filter((o) => o.done).length;
            return (
              <div className={`objective-group ${current ? "is-current" : ""} ${past ? "is-past" : ""} ${future ? "is-future" : ""}`} key={g.phase}>
                <div className="objective-group-head">
                  <strong>{g.title}</strong>
                  <span>{done}/{g.objectives.length}</span>
                </div>
                {g.objectives.map((o) => (
                  <div className={`objective-row ${o.done ? "is-done" : ""}`} key={o.id}>
                    <span className="objective-check" aria-hidden="true">{o.done ? <IconCheck size={15} /> : "·"}</span>
                    <span>{o.label}</span>
                    {o.done ? <small>已记下</small> : null}
                  </div>
                ))}
                {past ? <p className="objective-past-note">这一更已经翻过去了；漏下的纸，之后仍然可以回楼里拿。</p> : null}
                {current && g.phase === 3 ? (
                  <button className="btn btn-primary journal-final-btn" onClick={() => open("final")}>
                    打开手记最后一页 <IconArrowRight size={16} />
                  </button>
                ) : null}
              </div>
            );
          })}
        </section>

        <section className="journal-section journal-insights" aria-label="已经想明白的事">
          <div className="journal-insights-head">
            <h3>已经想明白的事</h3>
            <button
              className={`text-btn journal-hint-toggle ${showHint ? "is-open" : ""}`}
              onClick={() => setShowHint(!showHint)}
              aria-expanded={showHint}
            >
              <IconSpark size={15} /> {showHint ? "收起提示" : "卡住了？看一眼提示"}
            </button>
          </div>
          {showHint ? <p className="journal-hint-quote">{hint}</p> : null}
          {sortedInsights.length === 0 ? (
            <p className="journal-empty">
              还没有连出任何推论。打开证据板，把两张能对上的纸放在一起——点第一张，再点第二张，然后选一根线。
            </p>
          ) : (
            <div className="journal-insight-list">
              {sortedInsights.map((ins) => (
                <article className={`journal-insight ${ins.core ? "is-core" : "is-side"}`} key={ins.id}>
                  <div className="journal-insight-head">
                    <span>{ins.core ? "主线" : "旁证"}</span>
                    <strong>{ins.title}</strong>
                  </div>
                  <p>{ins.text}</p>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
      <div className="journal-foot">
        <p>
          错过的东西不会消失：已解锁的房间随回访，所有证物、推论与人物说过的话都留在这一本里。
          只有“落笔”会结束这一夜，而你随时可以回到 02:00 之前。
        </p>
        <button className="btn btn-ghost" onClick={close}>合上手记</button>
      </div>
    </OverlayFrame>
  );
}
