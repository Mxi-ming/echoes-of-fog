import { PHASE_LABELS, PHASE_TIMES, SCENE_LABELS } from "../game/assets";
import { useGame } from "../game/store";
import {
  IconEvidence,
  IconEye,
  IconGear,
  IconHelp,
  IconJournal,
  IconMap,
  IconRadio,
} from "./Icons";

export function TopBar() {
  const scene = useGame((s) => s.scene);
  const phase = useGame((s) => s.phase);
  const evidenceCount = useGame((s) => s.evidence.length);
  const insightCount = useGame((s) => s.insights.length);
  const radioOnline = useGame((s) => s.flags.radio_online);
  const guide = useGame((s) => s.settings.hotspotGuide);
  const openOverlay = useGame((s) => s.openOverlay);
  const setSettings = useGame((s) => s.setSettings);

  return (
    <header className="topbar">
      <div className="topbar-left">
        <div className="topbar-brand" aria-label="雾屿回声 · 旧馆回响">
          <span className="brand-brush">雾屿回声</span>
          <span className="brand-sub">旧馆手记</span>
        </div>
        <span className="topbar-rule" aria-hidden="true" />
        <div className="topbar-place">
          <span className="place-name">{SCENE_LABELS[scene]}</span>
          <span className="phase-chip">
            {PHASE_LABELS[phase]} <b>{PHASE_TIMES[phase]}</b>
          </span>
        </div>
      </div>
      <nav className="topbar-tools desktop-tools" aria-label="调查工具">
        <button
          className={`tool-btn ${guide ? "is-on" : ""}`}
          onClick={() => setSettings({ hotspotGuide: !guide })}
          aria-pressed={guide}
          title="观照：显示可调查的地点（Tab / H）"
        >
          <IconEye size={19} />
          <span>观照</span>
        </button>
        <button
          className="tool-btn"
          onClick={() => openOverlay("evidence")}
          title="证据板：把两张证物用线连起来"
        >
          <IconEvidence size={19} />
          <span>证据</span>
          {evidenceCount > 0 ? <em className="tool-count">{evidenceCount}</em> : null}
        </button>
        <button className="tool-btn" onClick={() => openOverlay("journal")} title="手记：目标、推论与最后一页">
          <IconJournal size={19} />
          <span>手记</span>
          {insightCount > 0 ? <em className="tool-count">{insightCount}</em> : null}
        </button>
        <button className="tool-btn" onClick={() => openOverlay("map")} title="旧馆平面图：可自由回访">
          <IconMap size={19} />
          <span>地图</span>
        </button>
        <button
          className={`tool-btn ${radioOnline ? "radio-ready" : "radio-silent"}`}
          onClick={() => openOverlay("radio")}
          title={radioOnline ? "回响电台：问守夜人下一步" : "回响电台未接通"}
        >
          <IconRadio size={19} />
          <span>电台</span>
          {radioOnline ? <i className="radio-pip" aria-hidden="true" /> : null}
        </button>
        <button className="tool-btn" onClick={() => openOverlay("settings")} title="设置与存档">
          <IconGear size={19} />
          <span>设置</span>
        </button>
        <button className="tool-btn" onClick={() => openOverlay("help")} title="玩法说明：操作、快捷键与规则">
          <IconHelp size={19} />
          <span>说明</span>
        </button>
      </nav>
    </header>
  );
}
