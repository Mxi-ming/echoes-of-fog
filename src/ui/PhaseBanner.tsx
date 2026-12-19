import { useEffect, useRef } from "react";
import { audio } from "../game/audio";
import { useGame } from "../game/store";
import { IconArrowRight } from "./Icons";

const COPY: Record<2 | 3, { title: string; body: string; small: string }> = {
  2: {
    small: "更次已推进 · 一更尽的纸，已经留在手记里",
    title: "二更 · 灯影",
    body: "钟敲了一下。走廊尽头，多出一扇本不该存在的门。",
  },
  3: {
    small: "更次已推进 · 没有哪一页会被落下",
    title: "三更 · 钟鸣",
    body: "钟敲了两下。三层回廊的两扇门，同时透出了光。",
  },
};

export function PhaseBanner() {
  const phase = useGame((s) => s.phaseBanner);
  const dismiss = useGame((s) => s.dismissPhaseBanner);
  const btnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!phase) return;
    audio.playSfx("bell");
    const t = window.setTimeout(() => btnRef.current?.focus({ preventScroll: true }), 500);
    return () => window.clearTimeout(t);
  }, [phase]);

  if (!phase || phase === 1) return null;
  const copy = COPY[phase];
  return (
    <div className={`phase-banner phase-banner-${phase}`} role="dialog" aria-modal="true" aria-label={copy.title}>
      <div className="phase-ink" aria-hidden="true" />
      <div className="phase-content">
        <span className="phase-small">{copy.small}</span>
        <h2 className="phase-title">{copy.title}</h2>
        <p className="phase-body">{copy.body}</p>
        <button ref={btnRef} className="btn btn-paper phase-next" onClick={dismiss}>
          继续 <IconArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
