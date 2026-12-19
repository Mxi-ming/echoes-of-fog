import { useMemo } from "react";

function seeded(n: number): number {
  const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/** 雨丝使用纯 CSS 动画，静态雨丝路径按固定种子生成；减少动态效果时可整体关闭。 */
export function RainLayer({ intensity = 1 }: { intensity?: number }) {
  const count = Math.round(44 * Math.max(0.25, Math.min(1, intensity)));
  const drops = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const x = Math.round(seeded(i + 1) * 1700 - 80);
        const len = 24 + Math.round(seeded(i + 31) * 46);
        const delay = (seeded(i + 71) * 1.25).toFixed(2);
        const dur = (0.72 + seeded(i + 101) * 0.64).toFixed(2);
        const opacity = (0.16 + seeded(i + 141) * 0.3) * Math.min(1, intensity + 0.1);
        return { x, len, delay, dur, opacity, key: `drop-${i}` };
      }),
    [count, intensity],
  );
  return (
    <svg className="rain-layer" viewBox="0 0 1600 1000" preserveAspectRatio="none" aria-hidden="true">
      {drops.map((d) => (
        <line
          key={d.key}
          className="rain-drop"
          x1={d.x}
          y1={-40}
          x2={d.x - 18}
          y2={d.len}
          stroke="#c4d9d5"
          strokeWidth="1.35"
          strokeLinecap="round"
          opacity={d.opacity}
          style={{ animationDelay: `${d.delay}s`, animationDuration: `${d.dur}s` }}
        />
      ))}
    </svg>
  );
}

export function FogLayer({ tone = "teal" }: { tone?: "teal" | "warm" | "cold" }) {
  return (
    <div className={`fog-layer fog-${tone}`} aria-hidden="true">
      <span className="fog-blob fog-a" />
      <span className="fog-blob fog-b" />
      <span className="fog-blob fog-c" />
    </div>
  );
}

export function MotesLayer({ count = 16 }: { count?: number }) {
  const motes = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        key: `mote-${i}`,
        left: `${Math.round(seeded(i + 201) * 100)}%`,
        top: `${Math.round(seeded(i + 251) * 100)}%`,
        size: 1.5 + seeded(i + 301) * 2.6,
        delay: `${(seeded(i + 351) * 8).toFixed(1)}s`,
        dur: `${(8 + seeded(i + 401) * 10).toFixed(1)}s`,
        opacity: 0.18 + seeded(i + 451) * 0.28,
      })),
    [count],
  );
  return (
    <div className="motes-layer" aria-hidden="true">
      {motes.map((m) => (
        <span
          key={m.key}
          className="mote"
          style={{
            left: m.left,
            top: m.top,
            width: m.size,
            height: m.size,
            opacity: m.opacity,
            animationDelay: m.delay,
            animationDuration: m.dur,
          }}
        />
      ))}
    </div>
  );
}
