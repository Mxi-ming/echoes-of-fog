import { useGame } from "../game/store";
import { IconEvidence, IconGear, IconJournal, IconMap, IconRadio } from "./Icons";

export function MobileNav() {
  const evidence = useGame((s) => s.evidence.length);
  const insights = useGame((s) => s.insights.length);
  const online = useGame((s) => s.flags.radio_online);
  const open = useGame((s) => s.openOverlay);
  return (
    <nav className="mobile-nav" aria-label="手记与工具">
      <button onClick={() => open("evidence")} aria-label="打开证据板">
        <IconEvidence size={21} />
        <span>证据</span>
        {evidence > 0 ? <em>{evidence}</em> : null}
      </button>
      <button onClick={() => open("journal")} aria-label="打开手记">
        <IconJournal size={21} />
        <span>手记</span>
        {insights > 0 ? <em>{insights}</em> : null}
      </button>
      <button onClick={() => open("map")} aria-label="打开旧馆平面图">
        <IconMap size={21} />
        <span>地图</span>
      </button>
      <button className={online ? "nav-radio-on" : ""} onClick={() => open("radio")} aria-label="打开回响电台">
        <IconRadio size={21} />
        <span>电台</span>
        {online ? <i className="radio-pip" aria-hidden="true" /> : null}
      </button>
      <button onClick={() => open("settings")} aria-label="打开设置">
        <IconGear size={21} />
        <span>设置</span>
      </button>
    </nav>
  );
}
