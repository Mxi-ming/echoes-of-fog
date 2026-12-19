import type { Phase } from "../game/types";

const HOUR_ANGLE: Record<Phase, number> = { 1: 285, 2: 0, 3: 60 };
const MINUTE_ANGLE: Record<Phase, number> = { 1: 180, 2: 0, 3: 0 };

export function ClockFace({
  phase,
  fixed = true,
  size = 300,
}: {
  phase: Phase;
  fixed?: boolean;
  size?: number;
}) {
  const ticks = Array.from({ length: 60 }, (_, i) => i);
  return (
    <svg
      className="clock-face"
      width={size}
      height={size + size * 0.16}
      viewBox="0 0 400 464"
      role="img"
      aria-label={`旧钟钟面，${phase === 1 ? "九点三十分" : phase === 2 ? "零点整" : "两点整"}`}
    >
      <defs>
        <radialGradient id="clockPanelRim" cx="42%" cy="34%" r="75%">
          <stop offset="0" stopColor="#5a786f" />
          <stop offset="0.6" stopColor="#213e41" />
          <stop offset="1" stopColor="#0c1c20" />
        </radialGradient>
        <radialGradient id="clockPanelFace" cx="48%" cy="42%" r="68%">
          <stop offset="0" stopColor="#f1e3c2" />
          <stop offset="0.72" stopColor="#d9c59c" />
          <stop offset="1" stopColor="#ab916b" />
        </radialGradient>
      </defs>
      <circle cx="200" cy="208" r="179" fill="#0a171b" stroke="#050c0e" strokeWidth="10" />
      <circle cx="200" cy="208" r="165" fill="url(#clockPanelRim)" stroke="#b68f55" strokeWidth="5" />
      <circle cx="200" cy="208" r="147" fill="url(#clockPanelFace)" stroke="#102529" strokeWidth="7" />
      <g opacity="0.16" stroke="#5f503c" strokeWidth="1">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <circle key={i} cx="200" cy="208" r={42 + i * 18} fill="none" />
        ))}
      </g>
      <g>
        {ticks.map((i) => {
          const major = i % 5 === 0;
          const angle = (i * 6 * Math.PI) / 180;
          const r1 = major ? 122 : 130;
          const r2 = 139;
          return (
            <line
              key={i}
              x1={200 + Math.sin(angle) * r1}
              y1={208 - Math.cos(angle) * r1}
              x2={200 + Math.sin(angle) * r2}
              y2={208 - Math.cos(angle) * r2}
              stroke="#182b2c"
              strokeWidth={major ? 3.2 : 1.3}
              strokeLinecap="round"
              opacity={major ? 0.9 : 0.55}
            />
          );
        })}
      </g>
      <g fill="#182b2c" fontFamily="KaiTi, STKaiti, serif" fontSize="22" textAnchor="middle">
        <text x="200" y="92">十二</text>
        <text x="321" y="217">三</text>
        <text x="200" y="343">六</text>
        <text x="82" y="217">九</text>
      </g>
      <text x="200" y="276" textAnchor="middle" fill="#594735" fontFamily="KaiTi, STKaiti, serif" fontSize="15" letterSpacing="4">
        钟楼旧馆
      </text>
      <g transform={`rotate(${HOUR_ANGLE[phase]} 200 208)`}>
        <path d="M196 216 L200 112 L204 216 Z" fill="#142629" />
      </g>
      <g transform={`rotate(${MINUTE_ANGLE[phase]} 200 208)`}>
        <path d="M197.5 222 L200 78 L202.5 222 Z" fill="#142629" />
      </g>
      <circle cx="200" cy="208" r="11" fill="#b58b4a" stroke="#182b2c" strokeWidth="3" />
      <circle cx="200" cy="208" r="3" fill="#142629" />
      {fixed ? (
        <>
          <line x1="200" y1="370" x2="200" y2="415" stroke="#b4935c" strokeWidth="4" strokeLinecap="round" />
          <circle
            cx="200"
            cy="432"
            r="23"
            fill="#b58b4a"
            stroke="#1c2c2b"
            strokeWidth="4"
            className="clock-pendulum"
          />
          <path d="M181 426 Q200 439 219 426" fill="none" stroke="#f1d79e" strokeWidth="2" opacity=".55" />
        </>
      ) : null}
    </svg>
  );
}
