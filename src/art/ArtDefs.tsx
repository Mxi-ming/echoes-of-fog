/**
 * 全站共用 SVG defs。场景与证物都引用这里的滤镜和图案，保证“雨夜墨线本”是同一种笔触。
 * 这些 id 是跨 SVG 的全局约定，场景组件不要重复定义同名 id。
 */
export function ArtDefs() {
  return (
    <svg className="art-defs" width="0" height="0" aria-hidden="true" focusable="false">
      <defs>
        <filter id="ink-rough" x="-4%" y="-4%" width="108%" height="108%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.018" numOctaves="2" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="4.8" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="ink-soft" x="-3%" y="-3%" width="106%" height="106%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.018 0.024" numOctaves="1" seed="19" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.2" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="ink-small" x="-6%" y="-6%" width="112%" height="112%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.04 0.055" numOctaves="1" seed="3" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.6" xChannelSelector="R" yChannelSelector="G" />
        </filter>
        <filter id="wash-edge" x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.008 0.013" numOctaves="3" seed="11" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="14" xChannelSelector="R" yChannelSelector="G" />
          <feGaussianBlur stdDeviation="0.6" />
        </filter>
        <filter id="soft-blur" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="20" />
        </filter>
        <filter id="mid-blur" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        <filter id="glow-soft" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="16" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <pattern id="hatch-lines" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)">
          <path d="M0 0V18" stroke="#ecdfc6" strokeWidth="1" opacity="0.34" />
        </pattern>
        <pattern id="hatch-dark" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(26)">
          <path d="M0 0V14" stroke="#071113" strokeWidth="1.1" opacity="0.34" />
        </pattern>
        <pattern id="cross-hatch" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(18)">
          <path d="M0 0V22M0 0H22" stroke="#0a1316" strokeWidth="0.9" opacity="0.25" />
        </pattern>
        <pattern id="paper-fibers" width="160" height="160" patternUnits="userSpaceOnUse">
          <path d="M12 41q18-9 41-3M74 126q26-14 48-4M112 22q12 8 21 2M28 94q10 2 22-4"
            fill="none" stroke="#e8d9be" strokeWidth="1" strokeLinecap="round" opacity="0.11" />
          <circle cx="132" cy="86" r="1.3" fill="#e8d9be" opacity="0.16" />
          <circle cx="58" cy="148" r="0.9" fill="#e8d9be" opacity="0.12" />
        </pattern>
        <linearGradient id="lamp-beam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2c575" stopOpacity="0.42" />
          <stop offset="0.55" stopColor="#e7ac56" stopOpacity="0.13" />
          <stop offset="1" stopColor="#e7ac56" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="lamp-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffe1a0" stopOpacity="0.9" />
          <stop offset="0.26" stopColor="#e9ad59" stopOpacity="0.42" />
          <stop offset="0.65" stopColor="#d59842" stopOpacity="0.12" />
          <stop offset="1" stopColor="#d59842" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="cold-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#d6e7de" stopOpacity="0.65" />
          <stop offset="0.45" stopColor="#8cb6b1" stopOpacity="0.24" />
          <stop offset="1" stopColor="#8cb6b1" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="vignette" cx="50%" cy="47%" r="72%">
          <stop offset="0.5" stopColor="#041012" stopOpacity="0" />
          <stop offset="0.84" stopColor="#041012" stopOpacity="0.25" />
          <stop offset="1" stopColor="#020809" stopOpacity="0.68" />
        </radialGradient>
        <linearGradient id="wet-sheen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9ab6b3" stopOpacity="0.25" />
          <stop offset="0.4" stopColor="#3c5c60" stopOpacity="0.1" />
          <stop offset="1" stopColor="#071315" stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id="bottom-shade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#071214" stopOpacity="0" />
          <stop offset="1" stopColor="#060f11" stopOpacity="0.78" />
        </linearGradient>
      </defs>
    </svg>
  );
}
