import type { SceneArtProps } from "./types";

const LOBBY_CLOCK_CX = 800;
const LOBBY_CLOCK_CY = 239;

const LOBBY_MINUTE_TICKS = Array.from({ length: 60 }, (_, i) => {
  const angle = (i * Math.PI) / 30;
  const major = i % 5 === 0;
  const inner = major ? 95 : 103;
  return {
    key: i,
    major,
    x1: LOBBY_CLOCK_CX + Math.sin(angle) * inner,
    y1: LOBBY_CLOCK_CY - Math.cos(angle) * inner,
    x2: LOBBY_CLOCK_CX + Math.sin(angle) * 111,
    y2: LOBBY_CLOCK_CY - Math.cos(angle) * 111,
  };
});

const LOBBY_RIM_BOLTS = Array.from({ length: 16 }, (_, i) => {
  const angle = (i * Math.PI * 2) / 16;
  return {
    key: i,
    x: LOBBY_CLOCK_CX + Math.sin(angle) * 137,
    y: LOBBY_CLOCK_CY - Math.cos(angle) * 137,
  };
});

const LOBBY_STEPS = Array.from({ length: 9 }, (_, j) => {
  const i = 8 - j;
  const x = 1264 + i * 31;
  const y = 816 - i * 43;
  return { i, x, y, w: 1582 - x };
});

const LOBBY_BALUSTERS = [1302, 1332, 1362, 1392, 1422, 1452, 1480].map((x) => ({
  x,
  top: 718 - 1.389 * (x - 1272) + 6,
  bottom: 816 - 1.387 * (x - 1264),
}));

const LOBBY_FLOOR_FAN = [-380, -160, 60, 280, 500, 660, 800, 940, 1100, 1320, 1540, 1760, 1980];
const LOBBY_WINDOW_RAIN: Array<[number, number, number, number, number]> = [
  [274, 154, 271, 198, 0.35], [290, 124, 287, 166, 0.28], [312, 168, 308, 218, 0.3],
  [336, 132, 333, 180, 0.3], [372, 146, 369, 190, 0.3], [396, 118, 392, 170, 0.28],
  [424, 162, 421, 212, 0.32], [439, 224, 436, 264, 0.26], [276, 242, 273, 290, 0.3],
  [302, 266, 299, 316, 0.28], [330, 232, 327, 280, 0.26], [382, 252, 379, 306, 0.3],
  [408, 276, 405, 322, 0.26], [430, 316, 427, 358, 0.3], [286, 326, 283, 366, 0.28],
  [318, 334, 315, 372, 0.26], [364, 320, 361, 364, 0.28], [392, 340, 389, 378, 0.26],
  [422, 338, 419, 374, 0.24], [344, 290, 341, 318, 0.22],
];

const LOBBY_PAPERS: Array<[number, number, number, string, number]> = [
  [552, 902, 48, "#d2bd96", -14], [598, 922, 24, "#b89f77", 12], [472, 936, 36, "#c7b391", 22],
  [914, 904, 40, "#d6c29c", -18], [968, 918, 20, "#aa936c", 36], [1298, 926, 34, "#b6a17e", 17],
];

export function LobbyScene({ phase, flags }: SceneArtProps) {
  const clockFixed = Boolean(flags.clock_fixed);
  const hands = phase === 1
    ? { hourX: 728, hourY: 220, minuteX: 800, minuteY: 338 }
    : phase === 2
      ? { hourX: 800, hourY: 165, minuteX: 800, minuteY: 140 }
      : { hourX: 864, hourY: 202, minuteX: 800, minuteY: 140 };

  return (
    <svg
      className="scene-svg"
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="lobbyWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b2025" />
          <stop offset="0.45" stopColor="#193a3d" />
          <stop offset="0.8" stopColor="#1d4042" />
          <stop offset="1" stopColor="#10282c" />
        </linearGradient>
        <linearGradient id="lobbyFloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#183539" />
          <stop offset="0.55" stopColor="#102a2e" />
          <stop offset="1" stopColor="#071619" />
        </linearGradient>
        <linearGradient id="lobbyWindowNight" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6f9997" />
          <stop offset="0.35" stopColor="#326068" />
          <stop offset="0.75" stopColor="#153a44" />
          <stop offset="1" stopColor="#0b242c" />
        </linearGradient>
        <linearGradient id="lobbyStairNight" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#0d262f" />
          <stop offset="0.6" stopColor="#204652" />
          <stop offset="1" stopColor="#3d6b70" />
        </linearGradient>
        <linearGradient id="lobbyClockFace" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#ead8b7" />
          <stop offset="0.55" stopColor="#d9c29a" />
          <stop offset="1" stopColor="#b59a72" />
        </linearGradient>
        <radialGradient id="lobbyClockGlow" cx="50%" cy="58%" r="58%">
          <stop offset="0" stopColor="#ffe3a3" stopOpacity="0.95" />
          <stop offset="0.5" stopColor="#e8b15f" stopOpacity="0.46" />
          <stop offset="1" stopColor="#e8b15f" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="lobbyCold" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#b5d2ca" stopOpacity="0.48" />
          <stop offset="0.6" stopColor="#6c9b98" stopOpacity="0.18" />
          <stop offset="1" stopColor="#6c9b98" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="lobbyLamp" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffe2a1" stopOpacity="0.92" />
          <stop offset="0.3" stopColor="#e6ad5c" stopOpacity="0.48" />
          <stop offset="0.68" stopColor="#c58d43" stopOpacity="0.13" />
          <stop offset="1" stopColor="#c58d43" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="lobbyLampBeam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6cc7e" stopOpacity="0.48" />
          <stop offset="0.55" stopColor="#e6ad5c" stopOpacity="0.16" />
          <stop offset="1" stopColor="#e6ad5c" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="lobbyLampShade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2d5b4e" />
          <stop offset="0.55" stopColor="#3f7964" />
          <stop offset="1" stopColor="#193f39" />
        </linearGradient>
        <linearGradient id="lobbyBasementDoor" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1a3b40" />
          <stop offset="0.5" stopColor="#122d33" />
          <stop offset="1" stopColor="#0a1d22" />
        </linearGradient>
        <linearGradient id="lobbyColdSpill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8cb6b1" stopOpacity="0.42" />
          <stop offset="1" stopColor="#8cb6b1" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="lobbyDoorGap" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#213e44" stopOpacity="0.2" />
          <stop offset="0.45" stopColor="#8cb6b1" stopOpacity="0.88" />
          <stop offset="1" stopColor="#ffe0a0" stopOpacity="0.28" />
        </linearGradient>
        <pattern id="lobbyWallpaper" width="72" height="86" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="#9cb9ae" strokeWidth="1.4" opacity="0.12">
            <path d="M 36 8 L 58 43 L 36 78 L 14 43 Z" />
            <path d="M 36 27 L 47 43 L 36 59 L 25 43 Z" />
            <path d="M 0 0 Q 12 8 0 17 M 72 0 Q 60 8 72 17 M 0 69 Q 12 77 0 86 M 72 69 Q 60 77 72 86" />
          </g>
          <circle cx="36" cy="43" r="2.4" fill="#d4be97" opacity="0.16" />
        </pattern>
        <clipPath id="lobbyWindowClip">
          <path d="M 258 392 V 204 Q 258 108 354 94 Q 450 108 450 204 V 392 Z" />
        </clipPath>
        <clipPath id="lobbyStairWindowClip">
          <path d="M 1328 396 V 230 Q 1328 128 1440 118 Q 1552 128 1552 230 V 396 Z" />
        </clipPath>
        <clipPath id="lobbyClockFaceClip">
          <circle cx="800" cy="239" r="118" />
        </clipPath>
        <clipPath id="lobbyFloorClip">
          <rect x="0" y="786" width="1600" height="214" />
        </clipPath>
        <clipPath id="lobbyStairClip">
          {LOBBY_STEPS.map((step) => (
            <rect key={`lobby-sc-${step.i}`} x={step.x} y={step.y} width={step.w} height="43" />
          ))}
        </clipPath>
        <clipPath id="lobbyPuddleHot">
          <path d="M 100 946 C 150 924 262 928 316 944 C 296 966 204 976 130 964 Z" />
        </clipPath>
        <clipPath id="lobbyPuddleStair">
          <path d="M 1328 946 C 1392 930 1536 940 1582 962 C 1540 984 1412 990 1350 974 Z" />
        </clipPath>
      </defs>

      <rect width="1600" height="1000" fill="#08171a" />
      <rect x="0" y="64" width="1600" height="724" fill="url(#lobbyWall)" />
      <rect x="0" y="82" width="1600" height="704" fill="url(#lobbyWallpaper)" />

      {/* Cool glow from the rain windows */}
      <ellipse cx="354" cy="252" rx="380" ry="388" fill="url(#lobbyCold)" opacity="0.9" />
      <ellipse cx="1440" cy="256" rx="310" ry="330" fill="url(#lobbyCold)" opacity="0.56" />
      <path d="M 266 392 L 448 392 L 640 940 L 20 940 Z" fill="url(#lobbyColdSpill)" opacity="0.17" />
      <path d="M 1328 396 L 1552 396 L 1598 922 L 1180 922 Z" fill="url(#lobbyColdSpill)" opacity="0.17" />

      {/* Plaster, cracks and damp streaks */}
      <g filter="url(#ink-soft)">
        <g fill="#3b5b59" opacity="0.35">
          <path d="M 534 332 C 552 300 584 306 596 330 C 578 352 552 354 534 332 Z" />
          <path d="M 960 92 C 996 118 1004 158 992 200 C 978 170 964 134 960 92 Z" />
          <path d="M 982 432 C 1008 454 1012 500 996 528 C 978 506 974 470 982 432 Z" />
          <path d="M 620 610 C 646 588 674 596 688 624 C 668 644 638 640 620 610 Z" />
          <path d="M 1264 92 C 1284 118 1284 146 1268 170 C 1256 148 1258 118 1264 92 Z" />
        </g>
        <g fill="none" stroke="#071518" strokeWidth="2.6" strokeLinecap="round" opacity="0.72">
          <path d="M 494 432 C 504 470 500 506 520 536 C 532 560 524 590 538 618" />
          <path d="M 504 470 C 522 478 524 492 542 498 M 520 536 C 498 544 492 558 484 572" />
          <path d="M 1010 86 C 1000 138 1018 184 1004 230 C 996 256 1002 282 988 306" />
          <path d="M 1008 136 C 1024 152 1028 172 1042 186 M 1004 230 C 1020 244 1020 268 1034 280" />
          <path d="M 588 164 C 600 208 588 250 604 288 M 612 88 C 634 124 646 160 640 196" />
          <path d="M 1250 466 C 1262 502 1254 534 1268 566 M 986 630 C 1000 662 996 692 1008 716" />
        </g>
        <g fill="none" stroke="#70918a" strokeWidth="3" strokeLinecap="round" opacity="0.28">
          <path d="M 288 412 C 290 456 284 490 290 534 M 330 414 C 332 468 326 508 332 552" />
          <path d="M 402 414 C 406 454 400 480 406 512 M 452 418 C 456 460 450 498 458 530" />
          <path d="M 1346 410 C 1350 450 1342 488 1350 520 M 1388 410 C 1392 448 1388 474 1394 500" />
          <path d="M 798 414 C 800 450 794 476 800 506" opacity="0.5" />
        </g>
        <g fill="none" stroke="#071316" strokeWidth="2.2" opacity="0.55">
          <path d="M 1570 84 C 1548 144 1560 184 1536 224 M 1548 138 Q 1538 152 1524 158" />
          <path d="M 4 110 C 24 148 14 190 34 230 M 18 156 Q 38 166 44 184" />
        </g>
      </g>

      {/* Cornice and dentils */}
      <g filter="url(#ink-rough)">
        <rect x="0" y="0" width="1600" height="56" fill="#08191c" />
        <rect x="0" y="46" width="1600" height="25" fill="#1c3b3e" stroke="#071316" strokeWidth="4" />
        <rect x="0" y="66" width="1600" height="14" fill="#10292d" stroke="#071316" strokeWidth="3.5" />
        <path d="M 0 50 H 1600" stroke="#68867f" strokeWidth="2.2" opacity="0.46" />
        {Array.from({ length: 40 }, (_, i) => (
          <rect key={`lobby-dentil-${i}`} x={i * 40 + 9} y="56" width="22" height="12" fill="#0b2024" opacity="0.8" />
        ))}
        <path d="M 0 86 H 1600" stroke="#071316" strokeWidth="4" />
        <path d="M 0 90 H 1600" stroke="#4a6b67" strokeWidth="2" opacity="0.36" />
      </g>

      {/* Faded bamboo scroll between left window and clock */}
      <g transform="rotate(-1.4 594 220)" filter="url(#ink-soft)">
        <rect x="560" y="128" width="68" height="174" fill="#b9a37d" stroke="#4c4234" strokeWidth="3" />
        <rect x="554" y="120" width="80" height="12" rx="4" fill="#3d3025" stroke="#071316" strokeWidth="3" />
        <rect x="554" y="296" width="80" height="12" rx="4" fill="#3d3025" stroke="#071316" strokeWidth="3" />
        <path d="M 584 282 C 588 250 582 216 594 184 M 590 246 C 606 232 614 214 620 196 M 586 222 C 572 208 570 190 574 174" fill="none" stroke="#314a45" strokeWidth="4" strokeLinecap="round" />
        <path d="M 594 206 L 610 198 L 600 192 Z M 599 226 L 616 216 L 606 238 Z M 580 244 L 568 230 L 590 234 Z M 588 188 L 598 174 L 604 192 Z" fill="#3e5a52" stroke="#233d38" strokeWidth="1.4" />
        <rect x="602" y="268" width="10" height="10" fill="#a65045" opacity="0.82" />
      </g>

      {/* The great stopped clock on the central wall */}
      <g filter="url(#ink-rough)">
        <circle cx="806" cy="247" r="145" fill="#051114" opacity="0.58" />
        <path d="M 758 112 Q 764 88 800 84 Q 836 88 842 112 Z" fill="#4b3d2e" stroke="#071316" strokeWidth="4.5" />
        <path d="M 770 108 Q 778 91 800 88 Q 822 91 830 108" fill="none" stroke="#9b835b" strokeWidth="2.4" opacity="0.55" />
        <circle cx="800" cy="239" r="143" fill="#3e342b" stroke="#071316" strokeWidth="5.5" />
        <circle cx="800" cy="239" r="132" fill="#5d4b37" stroke="#071316" strokeWidth="4" />
        <path d="M 695 159 A 132 132 0 0 1 890 136" fill="none" stroke="#b79b69" strokeWidth="3" opacity="0.52" />
        <path d="M 922 274 A 133 133 0 0 1 754 359" fill="none" stroke="#172d2e" strokeWidth="6" opacity="0.5" />
        <circle cx="800" cy="239" r="122" fill="#977e52" stroke="#071316" strokeWidth="4" />
        <circle cx="800" cy="239" r="118" fill="url(#lobbyClockFace)" stroke="#2b2b24" strokeWidth="3.5" />
        <path d="M 790 384 Q 800 400 810 384 Z" fill="#5d4b37" stroke="#071316" strokeWidth="4" />
        <circle cx="800" cy="399" r="7" fill="#a48757" stroke="#071316" strokeWidth="3" />
        <g fill="#b29768" stroke="#071619" strokeWidth="1.8">
          {LOBBY_RIM_BOLTS.map((b) => (
            <circle key={`lobby-bolt-${b.key}`} cx={b.x} cy={b.y} r="4.2" />
          ))}
        </g>
        <path d="M 676 140 Q 656 148 666 174 M 924 140 Q 944 148 934 174 M 676 338 Q 658 350 674 364 M 924 338 Q 942 350 926 364" fill="none" stroke="#071316" strokeWidth="6" strokeLinecap="round" />
        <path d="M 676 140 Q 656 148 666 174 M 924 140 Q 944 148 934 174 M 676 338 Q 658 350 674 364 M 924 338 Q 942 350 926 364" fill="none" stroke="#8b7453" strokeWidth="2.2" strokeLinecap="round" opacity="0.6" />
      </g>
      <circle cx="800" cy="239" r="108" fill="url(#paper-fibers)" opacity="0.7" />
      <g fill="none" strokeLinecap="round">
        {LOBBY_MINUTE_TICKS.map((t) => (
          <line
            key={`lobby-tick-${t.key}`}
            x1={t.x1}
            y1={t.y1}
            x2={t.x2}
            y2={t.y2}
            stroke={t.major ? "#242b27" : "#6c5e47"}
            strokeWidth={t.major ? 4.2 : 1.7}
            opacity={t.major ? 0.94 : 0.78}
          />
        ))}
        <circle cx="800" cy="239" r="95" fill="none" stroke="#8d7958" strokeWidth="1.5" opacity="0.6" />
        <circle cx="800" cy="239" r="58" fill="none" stroke="#8d7958" strokeWidth="1.2" opacity="0.4" strokeDasharray="2 8" />
      </g>
      <g fontFamily="KaiTi, STKaiti, serif" fontSize="21" fontWeight="700" textAnchor="middle" fill="#2c322c">
        <text x="800" y="169" fontFamily="KaiTi, STKaiti, serif">12</text>
        <text x="889" y="247" fontFamily="KaiTi, STKaiti, serif">3</text>
        <text x="800" y="326" fontFamily="KaiTi, STKaiti, serif">6</text>
        <text x="712" y="247" fontFamily="KaiTi, STKaiti, serif">9</text>
      </g>
      <g filter="url(#ink-soft)">
        <circle cx="772" cy="291" r="7.5" fill="#65553d" stroke="#292e28" strokeWidth="2.5" />
        <circle cx="828" cy="291" r="7.5" fill="#65553d" stroke="#292e28" strokeWidth="2.5" />
        <path d="M 768 291 H 776 M 824 291 H 832" fill="none" stroke="#1b2522" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M 776 358 Q 800 376 824 358" fill="none" stroke="#6b5c45" strokeWidth="2" opacity="0.6" />
      </g>
      {clockFixed && (
        <g>
          <circle cx="800" cy="337" r="82" fill="url(#lobbyClockGlow)" opacity="0.86" clipPath="url(#lobbyClockFaceClip)" />
          <g clipPath="url(#lobbyClockFaceClip)">
            <path d="M 741 314 Q 800 362 859 314" fill="none" stroke="#f6d58f" strokeWidth="3" opacity="0.48" />
          </g>
        </g>
      )}
      <g clipPath="url(#lobbyClockFaceClip)" fill="none" strokeLinecap="round">
        <path d="M 710 186 Q 752 136 828 128" stroke="#fff5d8" strokeWidth="9" opacity="0.18" />
        <path d="M 703 216 Q 724 174 773 150" stroke="#fff5d8" strokeWidth="3.2" opacity="0.18" />
      </g>
      <g filter="url(#ink-soft)">
        <line x1="800" y1="239" x2={hands.minuteX} y2={hands.minuteY} stroke="#142421" strokeWidth="6.4" strokeLinecap="round" />
        <line x1="800" y1="239" x2={hands.minuteX} y2={hands.minuteY} stroke="#b69a62" strokeWidth="1.7" strokeLinecap="round" transform="translate(-1.5 0)" opacity="0.58" />
        <line x1="800" y1="239" x2={hands.hourX} y2={hands.hourY} stroke="#142421" strokeWidth="10.5" strokeLinecap="round" />
        <line x1="800" y1="239" x2={hands.hourX} y2={hands.hourY} stroke="#b69a62" strokeWidth="2" strokeLinecap="round" transform="translate(-2 0)" opacity="0.5" />
        {phase !== 2 && <circle cx={hands.hourX} cy={hands.hourY} r="4.8" fill="#142421" />}
        <circle cx={hands.minuteX} cy={hands.minuteY} r="3.8" fill="#142421" />
        <circle cx="800" cy="239" r="11" fill="#b4935f" stroke="#071316" strokeWidth="3.6" />
        <circle cx="800" cy="239" r="3.8" fill="#2d2b23" />
      </g>
      {clockFixed ? (
        <g filter="url(#ink-soft)">
          <path d="M 752 362 Q 798 462 856 370" fill="none" stroke="#f2cd84" strokeWidth="3" strokeDasharray="5 7" strokeLinecap="round" opacity="0.88" />
          <path d="M 756 356 Q 800 442 852 360" fill="none" stroke="#6b583e" strokeWidth="2" strokeDasharray="2 8" strokeLinecap="round" opacity="0.7" />
          <path d="M 800 348 L 821 416" fill="none" stroke="#071316" strokeWidth="8" strokeLinecap="round" />
          <path d="M 800 348 L 821 416" fill="none" stroke="#b79860" strokeWidth="4" strokeLinecap="round" />
          <circle cx="800" cy="348" r="6" fill="#c7a66b" stroke="#071316" strokeWidth="2.6" />
          <circle cx="823" cy="420" r="15" fill="#062023" opacity="0.5" />
          <circle cx="821" cy="416" r="14" fill="#c7a15c" stroke="#071316" strokeWidth="4" />
          <path d="M 811 411 Q 818 403 828 409" fill="none" stroke="#ffe4a4" strokeWidth="3" strokeLinecap="round" opacity="0.78" />
          <circle cx="821" cy="416" r="5.5" fill="#90703f" stroke="#4a3d2b" strokeWidth="2" />
        </g>
      ) : (
        <g fill="none" strokeLinecap="round">
          <path d="M 800 372 V 394" stroke="#071316" strokeWidth="4.5" />
          <circle cx="800" cy="398" r="6.5" fill="none" stroke="#b59661" strokeWidth="3" />
          <path d="M 762 370 Q 800 406 840 372" fill="none" stroke="#544737" strokeWidth="2.2" strokeDasharray="3 6" opacity="0.84" />
        </g>
      )}
      <g filter="url(#ink-rough)">
        <rect x="750" y="454" width="100" height="31" rx="2" fill="#071316" opacity="0.5" transform="translate(3 4)" />
        <rect x="750" y="454" width="100" height="31" rx="2" fill="#1b3132" stroke="#071316" strokeWidth="4" />
        <path d="M 756 459 H 844" fill="none" stroke="#7f958a" strokeWidth="2" opacity="0.45" />
        <circle cx="759" cy="470" r="2.5" fill="#b39360" /><circle cx="841" cy="470" r="2.5" fill="#b39360" />
      </g>
      <text x="800" y="477" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="20" fontWeight="700" letterSpacing="3" fill="#d8b981">钟楼旧馆</text>

      {/* Arched rain window, left wall */}
      <g filter="url(#ink-rough)">
        <path d="M 230 412 V 194 Q 230 76 354 64 Q 478 76 478 194 V 412 Z" fill="#27474a" stroke="#071316" strokeWidth="5.5" />
        <path d="M 242 406 V 196 Q 242 88 354 78 Q 466 88 466 196 V 406 Z" fill="#36585a" stroke="#071316" strokeWidth="3.5" />
        <path d="M 258 392 V 204 Q 258 108 354 94 Q 450 108 450 204 V 392 Z" fill="url(#lobbyWindowNight)" stroke="#071316" strokeWidth="5" />
        <rect x="214" y="396" width="280" height="18" rx="2" fill="#3b5b59" stroke="#071316" strokeWidth="4.5" />
        <rect x="236" y="390" width="236" height="9" fill="#6d877d" opacity="0.6" />
        <path d="M 348 96 H 360 V 392 H 348 Z M 258 194 H 450 V 206 H 258 Z M 258 296 H 450 V 307 H 258 Z" fill="#132e33" stroke="#071316" strokeWidth="4" />
        <path d="M 355 100 V 390 M 261 201 H 447 M 261 302 H 447" fill="none" stroke="#5e817a" strokeWidth="2" opacity="0.5" />
      </g>
      <g clipPath="url(#lobbyWindowClip)">
        <path d="M 250 270 C 300 210 340 120 480 100 L 480 400 L 250 400 Z" fill="#8fb3ae" opacity="0.16" />
        <path d="M 250 330 Q 318 292 360 316 Q 398 288 456 300 L 456 402 L 250 402 Z" fill="#17373f" opacity="0.86" />
        <path d="M 282 330 L 300 298 L 314 306 L 332 280 L 352 302 L 378 286 L 394 310 L 418 300 L 438 326 L 438 344 L 282 344 Z" fill="#0e2930" opacity="0.82" />
        <path d="M 318 304 V 324 M 350 302 V 340 M 380 291 V 322 M 414 304 V 338" stroke="#0b2028" strokeWidth="3" opacity="0.65" />
        <path d="M 256 228 C 300 210 330 164 420 138 M 264 142 C 292 174 284 218 250 240" fill="none" stroke="#0b232a" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
        <g stroke="#b9d3cc" strokeWidth="2" strokeLinecap="round" fill="none">
          {LOBBY_WINDOW_RAIN.map(([x1, y1, x2, y2, o], i) => (
            <line key={`lobby-wr-${i}`} x1={x1} y1={y1} x2={x2} y2={y2} opacity={o} />
          ))}
        </g>
        <path d="M 258 204 L 354 94 L 450 204 L 450 218 L 354 112 L 258 220 Z" fill="#b7d4cc" opacity="0.13" />
        <rect x="258" y="94" width="192" height="300" fill="url(#paper-fibers)" opacity="0.6" />
      </g>
      <g filter="url(#ink-soft)">
        <path d="M 208 82 C 240 118 250 168 232 226 C 224 260 228 292 246 326 C 222 308 208 270 214 232 C 222 182 214 128 208 82 Z" fill="#503535" stroke="#071316" strokeWidth="3.5" />
        <path d="M 222 96 C 238 142 234 188 228 246 M 232 280 C 232 306 240 324 252 340" fill="none" stroke="#8a5d4e" strokeWidth="2.4" opacity="0.55" />
        <path d="M 480 82 C 456 124 452 168 466 218 C 476 260 458 306 450 338 C 478 316 492 268 482 226 C 474 174 480 128 480 82 Z" fill="#503535" stroke="#071316" strokeWidth="3.5" />
        <path d="M 472 100 C 462 142 464 186 472 230 M 468 286 C 462 310 454 328 448 342" fill="none" stroke="#8a5d4e" strokeWidth="2.4" opacity="0.55" />
        <path d="M 212 248 Q 236 260 258 252 M 454 252 Q 472 254 486 244" fill="none" stroke="#c19a58" strokeWidth="4" strokeLinecap="round" />
        <circle cx="232" cy="258" r="6" fill="#c19a58" stroke="#071316" strokeWidth="2.4" />
        <circle cx="468" cy="256" r="6" fill="#c19a58" stroke="#071316" strokeWidth="2.4" />
        <path d="M 236 272 Q 230 310 240 342 M 468 270 Q 472 300 458 334" fill="none" stroke="#071316" strokeWidth="2.4" opacity="0.7" />
        <path d="M 226 66 Q 354 34 482 66" fill="none" stroke="#8b744d" strokeWidth="6" strokeLinecap="round" />
        <circle cx="222" cy="66" r="9" fill="#85714f" stroke="#071316" strokeWidth="3" />
        <circle cx="486" cy="66" r="9" fill="#85714f" stroke="#071316" strokeWidth="3" />
      </g>

      {/* Tall stair window on the right */}
      <g filter="url(#ink-rough)">
        <path d="M 1308 406 V 224 Q 1308 102 1440 90 Q 1572 102 1572 224 V 406 Z" fill="#29494b" stroke="#071316" strokeWidth="5.5" />
        <path d="M 1328 396 V 230 Q 1328 128 1440 118 Q 1552 128 1552 230 V 396 Z" fill="url(#lobbyStairNight)" stroke="#071316" strokeWidth="5" />
        <path d="M 1434 118 H 1446 V 396 H 1434 Z M 1328 226 H 1552 V 239 H 1328 Z M 1328 316 H 1552 V 327 H 1328 Z" fill="#10292e" stroke="#071316" strokeWidth="4" />
        <path d="M 1440 122 V 394 M 1332 233 H 1548 M 1332 321 H 1548" fill="none" stroke="#6d9089" strokeWidth="2.2" opacity="0.52" />
        <rect x="1294" y="392" width="290" height="16" rx="2" fill="#3a5a58" stroke="#071316" strokeWidth="4.5" />
        <path d="M 1310 408 H 1580" stroke="#7c9b90" strokeWidth="2.4" opacity="0.5" />
      </g>
      <g clipPath="url(#lobbyStairWindowClip)">
        <ellipse cx="1494" cy="180" rx="32" ry="32" fill="#c4d8cb" opacity="0.3" />
        <path d="M 1320 356 Q 1388 316 1440 334 Q 1500 306 1560 326 L 1560 400 L 1320 400 Z" fill="#173941" opacity="0.8" />
        <path d="M 1350 342 L 1366 310 L 1384 318 L 1404 294 L 1422 318 L 1448 304 L 1466 326 L 1492 310 L 1512 320 L 1534 300 L 1552 328 L 1552 360 L 1350 360 Z" fill="#0d2a32" opacity="0.8" />
        <path d="M 1372 360 C 1378 310 1368 272 1392 242 M 1378 306 Q 1356 284 1346 258 M 1380 286 Q 1402 266 1424 258" fill="none" stroke="#0a2229" strokeWidth="5" strokeLinecap="round" opacity="0.7" />
        <g stroke="#b4d0c9" strokeWidth="2" strokeLinecap="round">
          <line x1="1360" y1="142" x2="1356" y2="190" opacity="0.35" />
          <line x1="1400" y1="132" x2="1396" y2="174" opacity="0.28" />
          <line x1="1480" y1="150" x2="1476" y2="198" opacity="0.3" />
          <line x1="1504" y1="196" x2="1500" y2="240" opacity="0.26" />
          <line x1="1348" y1="264" x2="1344" y2="306" opacity="0.3" />
          <line x1="1384" y1="256" x2="1380" y2="294" opacity="0.26" />
          <line x1="1460" y1="262" x2="1456" y2="308" opacity="0.28" />
          <line x1="1516" y1="278" x2="1512" y2="318" opacity="0.25" />
          <line x1="1500" y1="342" x2="1496" y2="382" opacity="0.26" />
          <line x1="1412" y1="338" x2="1408" y2="384" opacity="0.27" />
        </g>
        <path d="M 1328 230 Q 1380 140 1440 118 L 1440 132 Q 1388 154 1340 230 Z" fill="#c0dbd2" opacity="0.14" />
      </g>

      {/* Wainscot and base rail */}
      <g filter="url(#ink-rough)">
        <rect x="0" y="642" width="1600" height="146" fill="#173438" />
        <rect x="0" y="638" width="1600" height="16" fill="#2e4c4c" stroke="#071316" strokeWidth="4" />
        <path d="M 0 646 H 1600" stroke="#829c90" strokeWidth="2.2" opacity="0.52" />
        {Array.from({ length: 17 }, (_, i) => (
          <g key={`lobby-wains-${i}`}>
            <rect x={i * 100 + 10} y="666" width="80" height="104" fill="#1b3a3d" stroke="#071316" strokeWidth="3" opacity="0.86" />
            <path d={`M ${i * 100 + 18} 674 H ${i * 100 + 82} M ${i * 100 + 16} 680 V 760`} fill="none" stroke="#6e8d84" strokeWidth="2" opacity="0.34" />
          </g>
        ))}
        <rect x="0" y="778" width="1600" height="16" fill="#1a3135" stroke="#071316" strokeWidth="4" />
        <path d="M 0 786 H 1600" stroke="#62817a" strokeWidth="2" opacity="0.4" />
      </g>

      {/* Floor and its wet reflection ribbons */}
      <rect x="0" y="786" width="1600" height="214" fill="url(#lobbyFloor)" />
      <g clipPath="url(#lobbyFloorClip)">
        <g fill="none" stroke="#071316" strokeWidth="3" opacity="0.72">
          {[804, 827, 854, 887, 926, 972].map((y) => (
            <line key={`lobby-fh-${y}`} x1="0" y1={y} x2="1600" y2={y} />
          ))}
          {LOBBY_FLOOR_FAN.map((bx, i) => (
            <line key={`lobby-fv-${i}`} x1={800 + (bx - 800) * 0.26} y1="786" x2={bx} y2="1000" />
          ))}
        </g>
        <g fill="none" stroke="#6e9088" strokeWidth="1.7" opacity="0.28">
          {[806, 829, 856, 889, 928, 974].map((y) => (
            <line key={`lobby-fhl-${y}`} x1="0" y1={y} x2="1600" y2={y} />
          ))}
        </g>
        <g fill="#27484c" opacity="0.28">
          <path d="M 206 855 L 344 854 L 384 886 L 188 887 Z" />
          <path d="M 712 889 L 892 888 L 978 927 L 672 928 Z" />
          <path d="M 1150 928 L 1300 927 L 1380 972 L 1084 973 Z" />
          <path d="M 364 929 L 498 929 L 538 973 L 330 973 Z" />
        </g>
        <path d="M 0 786 H 1600 V 866 Q 1200 886 800 876 T 0 896 Z" fill="#07171a" opacity="0.34" />
        {/* warm lamp reflection and cold window reflections */}
        <g opacity="0.62">
          <path d="M 228 908 H 298 L 318 986 H 176 Z" fill="#e6ad5c" opacity="0.38" />
          <path d="M 236 908 H 288 L 298 978 H 198 Z" fill="#d2b069" opacity="0.25" />
          <path d="M 190 924 H 318 M 182 942 H 332 M 180 960 H 320 M 184 974 H 302" stroke="#17363a" strokeWidth="4" opacity="0.72" />
        </g>
        <g opacity="0.42">
          <path d="M 460 868 H 548 L 594 944 H 430 Z" fill="#7fb0ad" opacity="0.34" />
          <path d="M 480 868 H 522 L 548 940 H 464 Z" fill="#b3d0c8" opacity="0.24" />
          <path d="M 438 890 H 566 M 430 912 H 578 M 430 932 H 570" stroke="#143237" strokeWidth="4" opacity="0.8" />
        </g>
        <g opacity="0.54">
          <path d="M 1400 886 H 1488 L 1538 962 H 1364 Z" fill="#8ab2ae" opacity="0.3" />
          <path d="M 1420 886 H 1460 L 1494 954 H 1392 Z" fill="#bed7cf" opacity="0.22" />
          <path d="M 1372 906 H 1510 M 1362 930 H 1526 M 1362 950 H 1518" stroke="#0e2a30" strokeWidth="4" opacity="0.8" />
        </g>
        <g opacity="0.56">
          <path d="M 1088 786 H 1190 L 1172 888 H 1104 Z" fill="#5c8e93" opacity="0.3" />
          <path d="M 1110 786 H 1166 L 1154 876 H 1118 Z" fill="#98beb9" opacity="0.24" />
          <path d="M 1108 806 H 1172 M 1108 836 H 1168 M 1112 862 H 1160" stroke="#0d282e" strokeWidth="4" opacity="0.82" />
        </g>
        <path d="M 0 786 H 1600 V 1000 H 0 Z" fill="url(#wet-sheen)" opacity="0.62" />
      </g>
      <g fill="none" stroke="#95b4aa" strokeLinecap="round">
        <ellipse cx="556" cy="934" rx="28" ry="5" opacity="0.34" />
        <ellipse cx="1054" cy="934" rx="22" ry="4" opacity="0.3" />
        <ellipse cx="1510" cy="912" rx="18" ry="4" opacity="0.28" />
      </g>

      {/* Floor puddles under the counter and stairwell */}
      <g clipPath="url(#lobbyPuddleHot)">
        <rect x="94" y="922" width="240" height="62" fill="#0c272b" />
        <path d="M 118 950 C 172 932 268 936 310 950 C 270 968 170 970 118 950 Z" fill="#254a4c" opacity="0.72" />
        <path d="M 224 928 H 280 L 292 972 H 212 Z" fill="#e6ad5c" opacity="0.34" />
        <path d="M 232 932 H 270 L 276 966 H 224 Z" fill="#ffd995" opacity="0.37" />
        <path d="M 214 940 H 288 M 214 950 H 292 M 216 960 H 282" stroke="#112f34" strokeWidth="3.4" opacity="0.85" />
        <path d="M 100 946 C 150 924 262 928 316 944 C 296 966 204 976 130 964 Z" fill="url(#wet-sheen)" opacity="0.72" />
      </g>
      <g clipPath="url(#lobbyPuddleStair)">
        <rect x="1324" y="928" width="270" height="62" fill="#0b252b" />
        <path d="M 1340 960 C 1410 942 1516 948 1580 968 C 1516 990 1402 990 1340 960 Z" fill="#264a4e" opacity="0.74" />
        <path d="M 1424 934 H 1484 L 1516 984 H 1396 Z" fill="#d9a05e" opacity="0.26" />
        <path d="M 1434 938 H 1472 L 1492 976 H 1414 Z" fill="#9ab9b3" opacity="0.22" />
        <path d="M 1400 952 H 1512 M 1394 966 H 1520 M 1410 978 H 1496" stroke="#102f35" strokeWidth="3.5" opacity="0.8" />
        <path d="M 1328 946 C 1392 930 1536 940 1582 962 C 1540 984 1412 990 1350 974 Z" fill="url(#wet-sheen)" opacity="0.8" />
      </g>

      {/* Wall portrait above the basement door */}
      <g filter="url(#ink-rough)">
        <ellipse cx="1140" cy="272" rx="68" ry="84" fill="#0b1e22" opacity="0.5" />
        <ellipse cx="1140" cy="264" rx="66" ry="82" fill="#4b3d2d" stroke="#071316" strokeWidth="5" />
        <ellipse cx="1140" cy="264" rx="54" ry="69" fill="#a58b5e" stroke="#071316" strokeWidth="3.5" />
        <ellipse cx="1140" cy="264" rx="48" ry="62" fill="#1e3b3e" stroke="#071316" strokeWidth="3" />
        <path d="M 1104 310 Q 1112 278 1140 276 Q 1168 278 1176 310 Z" fill="#11292e" />
        <ellipse cx="1140" cy="252" rx="19" ry="24" fill="#183237" stroke="#0a1c20" strokeWidth="3" />
        <path d="M 1122 250 Q 1140 228 1158 250 Q 1142 242 1122 250 Z" fill="#0e2429" />
        <path d="M 1125 342 Q 1140 356 1155 342" fill="none" stroke="#c19f62" strokeWidth="3" />
        <circle cx="1140" cy="356" r="4" fill="#c19f62" stroke="#071316" strokeWidth="2" />
      </g>

      {/* Leftmost return door to the rain gate */}
      <g filter="url(#ink-rough)">
        <path d="M 2 926 V 548 H 112 V 926 Z" fill="#243f40" stroke="#071316" strokeWidth="5.5" />
        <rect x="14" y="566" width="84" height="346" fill="#11292d" stroke="#071316" strokeWidth="4" />
        <rect x="22" y="574" width="68" height="330" fill="#25484a" stroke="#071316" strokeWidth="3.5" />
        <rect x="32" y="604" width="48" height="96" fill="#3e7075" stroke="#071316" strokeWidth="3.5" />
        <rect x="32" y="718" width="48" height="70" fill="#1d3b3e" stroke="#071316" strokeWidth="3" />
        <rect x="32" y="800" width="48" height="84" fill="#1d3b3e" stroke="#071316" strokeWidth="3" />
        <path d="M 54 606 V 698 M 34 650 H 76" fill="none" stroke="#173337" strokeWidth="3.5" />
        <path d="M 34 610 L 76 690" stroke="#b6d0c8" strokeWidth="2" opacity="0.28" />
        <path d="M 40 730 H 72 M 40 814 H 72 M 40 842 H 72" stroke="#50716c" strokeWidth="2" opacity="0.48" />
        <path d="M 7 538 L 25 520 H 105 L 120 538 Z" fill="#325153" stroke="#071316" strokeWidth="4.5" />
        <path d="M 2 924 H 112 V 944 H 2 Z" fill="#2c494b" stroke="#071316" strokeWidth="4.5" />
        <path d="M 94 566 H 104 V 916 H 94 Z" fill="url(#lobbyDoorGap)" />
        <path d="M 96 574 V 912" stroke="#b9d3cb" strokeWidth="2.4" opacity="0.75" />
        <path d="M 92 752 H 107 V 778 H 92 Z" fill="#b08b54" stroke="#071316" strokeWidth="3" />
        <circle cx="94" cy="764" r="5" fill="#e2c17e" stroke="#071316" strokeWidth="2" />
        <path d="M 86 764 H 94 M 76 778 H 96" fill="none" stroke="#071316" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M 0 910 L 96 910 L 184 980 L 36 980 Z" fill="#8cb6b1" opacity="0.11" />
        <path d="M 30 592 Q 38 618 36 640 M 70 648 Q 76 668 72 692 M 50 728 Q 44 742 50 754" fill="none" stroke="#9fc1b9" strokeWidth="1.8" opacity="0.45" />
      </g>
      <text x="56" y="595" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="18" fontWeight="700" letterSpacing="3" fill="#d5b67d">雨门</text>
      <g filter="url(#ink-soft)">
        {LOBBY_PAPERS.map(([x, y, w, c, rot], i) => (
          <path key={`lobby-paper-${i}`} d={`M ${x} ${y} l ${w} -4 l ${w * 0.24} ${w * 0.38} l ${-w} 5 Z`} fill={c} stroke="#3b352b" strokeWidth="1.8" transform={`rotate(${rot} ${x + w / 2} ${y})`} opacity="0.86" />
        ))}
        <path d="M 1260 948 C 1268 936 1284 936 1292 946 C 1284 956 1268 958 1260 948 Z" fill="#8a493d" stroke="#071316" strokeWidth="2" />
        <path d="M 520 962 C 532 950 550 950 560 960 C 550 970 532 972 520 962 Z" fill="#596e5a" stroke="#071316" strokeWidth="2" />
      </g>

      {/* Basement door */}
      <g filter="url(#ink-rough)">
        <rect x="1026" y="394" width="232" height="384" rx="5" fill="#08181c" opacity="0.52" />
        <rect x="1032" y="398" width="220" height="374" rx="5" fill="#294749" stroke="#071316" strokeWidth="5.5" />
        <rect x="1044" y="412" width="198" height="354" fill="#071519" stroke="#071316" strokeWidth="4.5" />
        <rect x="1054" y="422" width="180" height="338" fill="url(#lobbyBasementDoor)" stroke="#071316" strokeWidth="4" />
        <path d="M 1060 468 H 1228 M 1060 706 H 1228" fill="none" stroke="#071316" strokeWidth="4" />
        <path d="M 1088 424 V 758 M 1138 424 V 758 M 1188 424 V 758" fill="none" stroke="#071316" strokeWidth="4.5" />
        <path d="M 1092 428 V 754 M 1142 428 V 754 M 1192 428 V 754" fill="none" stroke="#426568" strokeWidth="2" opacity="0.55" />
        <rect x="1058" y="530" width="172" height="13" fill="#0d2428" stroke="#071316" strokeWidth="3.5" />
        <rect x="1058" y="676" width="172" height="13" fill="#0d2428" stroke="#071316" strokeWidth="3.5" />
        <path d="M 1064 676 L 1220 540" fill="none" stroke="#071316" strokeWidth="12" />
        <path d="M 1065 672 L 1216 542" fill="none" stroke="#3d5d5d" strokeWidth="2.4" opacity="0.55" />
        <g fill="#7c6b50" stroke="#071316" strokeWidth="2">
          <circle cx="1074" cy="536" r="4" /><circle cx="1138" cy="536" r="4" /><circle cx="1216" cy="536" r="4" />
          <circle cx="1074" cy="682" r="4" /><circle cx="1138" cy="682" r="4" /><circle cx="1216" cy="682" r="4" />
          <circle cx="1078" cy="446" r="4" /><circle cx="1210" cy="446" r="4" />
        </g>
        <path d="M 1054 424 V 757 H 1232 V 760 H 1052 Z" fill="url(#lobbyColdSpill)" opacity="0.3" />
        <path d="M 1055 425 V 756" fill="none" stroke="#8cb6b1" strokeWidth="3.4" opacity="0.6" />
        <path d="M 1056 760 H 1234" fill="none" stroke="#a9cdc7" strokeWidth="3.8" opacity="0.74" />
        <rect x="1080" y="432" width="128" height="36" rx="3" fill="#1c383a" stroke="#071316" strokeWidth="3.5" />
        <circle cx="1088" cy="450" r="2.5" fill="#b69b66" /><circle cx="1200" cy="450" r="2.5" fill="#b69b66" />
        <path d="M 1054 762 H 1234 V 778 H 1054 Z" fill="#2d4b4c" stroke="#071316" strokeWidth="4.5" />
        <path d="M 1060 768 H 1228" stroke="#72918a" strokeWidth="2.2" opacity="0.5" />
        <path d="M 1054 786 H 1234 V 806 H 1054 Z" fill="#152f33" stroke="#071316" strokeWidth="4" />
        <path d="M 1074 806 H 1256 L 1302 872 L 1008 872 L 1044 806 Z" fill="#8cb6b1" opacity="0.1" />
      </g>
      <text x="1140" y="459" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="23" fontWeight="700" letterSpacing="8" fill="#d1b27b">地下</text>
      <g filter="url(#ink-soft)">
        <path d="M 1152 624 V 610 Q 1152 592 1135 592 Q 1116 592 1116 612 V 626" fill="none" stroke="#071316" strokeWidth="9" />
        <path d="M 1151 624 V 610 Q 1151 594 1135 594 Q 1118 594 1118 612 V 626" fill="none" stroke="#786c57" strokeWidth="3.4" />
        <rect x="1104" y="622" width="62" height="52" rx="5" fill="#6d5c44" stroke="#071316" strokeWidth="4.5" />
        <path d="M 1110 628 H 1160" stroke="#bfa572" strokeWidth="2.4" opacity="0.62" />
        <circle cx="1135" cy="643" r="6" fill="#0a1b1e" />
        <path d="M 1135 647 V 661 L 1130 661 L 1135 651 Z" fill="#0a1b1e" />
        <path d="M 1146 676 Q 1152 698 1146 726 M 1122 676 Q 1118 690 1122 704" fill="none" stroke="#8b4a3e" strokeWidth="5.5" strokeLinecap="round" opacity="0.65" />
        <path d="M 1112 674 Q 1114 688 1110 694 M 1160 674 Q 1162 686 1158 698" fill="none" stroke="#244c4e" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        <circle cx="1207" cy="626" r="14" fill="none" stroke="#071316" strokeWidth="8" />
        <circle cx="1207" cy="626" r="14" fill="none" stroke="#b1905c" strokeWidth="4.5" />
        <circle cx="1207" cy="612" r="6" fill="#b1905c" stroke="#071316" strokeWidth="3" />
        <path d="M 1063 442 H 1090 M 1064 480 H 1080 M 1206 716 V 742" fill="none" stroke="#a6c8c1" strokeWidth="2" opacity="0.35" />
      </g>

      {/* Grand staircase */}
      <g filter="url(#ink-rough)">
        <path d="M 1248 868 L 1498 468 L 1592 456 L 1592 876 Z" fill="#0a1b1f" opacity="0.45" transform="translate(8,10)" />
        {LOBBY_STEPS.map((step) => (
          <g key={`lobby-step-${step.i}`}>
            <rect x={step.x} y={step.y} width={step.w} height="43" fill={step.i % 2 === 0 ? "#31463d" : "#3a4c41"} stroke="#071316" strokeWidth="4.5" />
            <path d={`M ${step.x + 7} ${step.y + 6} H 1573`} fill="none" stroke="#b2a07e" strokeWidth="2.4" opacity="0.46" />
            <path d={`M ${step.x + 14} ${step.y + 30} H 1564 M ${step.x + 22} ${step.y + 35} H 1518`} fill="none" stroke="#142b2d" strokeWidth="2" opacity="0.58" />
          </g>
        ))}
      </g>
      <g clipPath="url(#lobbyStairClip)">
        <path d="M 1330 880 L 1448 880 L 1590 448 L 1510 448 Z" fill="#6d3f3e" stroke="#35252a" strokeWidth="4" />
        <path d="M 1342 880 L 1520 448 M 1436 880 L 1578 448 M 1388 880 L 1548 448" fill="none" stroke="#a66a5a" strokeWidth="2.2" opacity="0.44" />
        <path d="M 1356 864 L 1452 864 L 1584 466 L 1524 466 Z" fill="none" stroke="#d1a45e" strokeWidth="2.4" opacity="0.45" strokeDasharray="12 8" />
        {[
          [1370, 842], [1408, 786], [1444, 730], [1480, 674], [1516, 618], [1552, 562], [1572, 520],
        ].map(([x, y], i) => (
          <path key={`lobby-runner-d-${i}`} d={`M ${x} ${y - 12} l 13 12 l -13 12 l -13 -12 Z`} fill="#b68e5c" opacity="0.36" />
        ))}
        {LOBBY_STEPS.map((step) => {
          const y = step.y + 4;
          const xL = 1330 + (880 - y) * 0.42056;
          const xR = 1448 + (880 - y) * 0.3271;
          return <line key={`lobby-rod-${step.i}`} x1={xL} y1={y} x2={xR} y2={y} stroke="#c3a164" strokeWidth="3" opacity="0.82" />;
        })}
        <rect x="1240" y="440" width="370" height="450" fill="url(#hatch-dark)" opacity="0.4" />
      </g>
      <g filter="url(#ink-rough)">
        {LOBBY_STEPS.map((step) => (
          <path key={`lobby-step-edge-${step.i}`} d={`M ${step.x} ${step.y} H 1582`} fill="none" stroke="#071316" strokeWidth="4.5" />
        ))}
        <path d="M 1258 862 L 1508 470 H 1584" fill="none" stroke="#071316" strokeWidth="10" />
        <path d="M 1260 858 L 1508 476" fill="none" stroke="#76816b" strokeWidth="2.2" opacity="0.46" />
        <path d="M 1488 392 H 1514 V 476 H 1488 Z" fill="#392f29" stroke="#071316" strokeWidth="4.5" />
        <path d="M 1492 398 V 470" stroke="#8e7758" strokeWidth="2.2" opacity="0.5" />
        <circle cx="1501" cy="386" r="15" fill="#46382d" stroke="#071316" strokeWidth="4.5" />
        {LOBBY_BALUSTERS.map((b, i) => (
          <g key={`lobby-baluster-${i}`}>
            <line x1={b.x} y1={b.top} x2={b.x} y2={b.bottom} stroke="#071316" strokeWidth="7.5" />
            <line x1={b.x - 1.5} y1={b.top + 3} x2={b.x - 1.5} y2={b.bottom - 3} stroke="#688078" strokeWidth="1.8" opacity="0.48" />
            <ellipse cx={b.x} cy={b.top + 26} rx="6.5" ry="12" fill="#3a4a42" stroke="#071316" strokeWidth="2.5" />
          </g>
        ))}
        <path d="M 1274 724 Q 1290 700 1310 688 L 1500 400" fill="none" stroke="#071316" strokeWidth="18" strokeLinecap="round" />
        <path d="M 1274 722 Q 1290 698 1310 686 L 1500 398" fill="none" stroke="#4a382b" strokeWidth="11" strokeLinecap="round" />
        <path d="M 1276 717 Q 1292 694 1312 682 L 1498 397" fill="none" stroke="#a88b60" strokeWidth="2.4" strokeLinecap="round" opacity="0.64" />
        <path d="M 1254 714 H 1288 V 856 H 1254 Z" fill="#3b3029" stroke="#071316" strokeWidth="5" />
        <path d="M 1258 718 V 852" stroke="#836d54" strokeWidth="2.4" opacity="0.56" />
        <rect x="1248" y="712" width="46" height="13" rx="2" fill="#4e3d2f" stroke="#071316" strokeWidth="4" />
        <rect x="1250" y="846" width="42" height="16" rx="2" fill="#2e2824" stroke="#071316" strokeWidth="4" />
        <circle cx="1271" cy="696" r="15" fill="#4a3a2c" stroke="#071316" strokeWidth="4.5" />
        <path d="M 1262 690 Q 1270 682 1280 691" fill="none" stroke="#b39567" strokeWidth="2.5" opacity="0.58" />
      </g>

      {/* Lending counter and green shaded lamp */}
      <g filter="url(#ink-rough)">
        <ellipse cx="286" cy="892" rx="230" ry="26" fill="#051012" opacity="0.55" />
        <path d="M 126 646 L 490 636 L 480 870 L 142 886 Z" fill="#372f28" stroke="#071316" strokeWidth="5.5" />
        <path d="M 122 602 L 482 596 L 504 636 L 110 648 Z" fill="#574534" stroke="#071316" strokeWidth="5.5" />
        <path d="M 126 610 L 476 604" fill="none" stroke="#b1986d" strokeWidth="2.6" opacity="0.6" />
        <path d="M 114 642 L 498 630" fill="none" stroke="#7d654a" strokeWidth="2.5" opacity="0.7" />
        <path d="M 130 662 H 486 L 478 870 H 142 Z" fill="#42372e" stroke="#071316" strokeWidth="3.5" />
        <g fill="#2f2a25" stroke="#071316" strokeWidth="3.5">
          <path d="M 150 686 H 226 V 838 H 150 Z" />
          <path d="M 248 682 H 360 V 842 H 248 Z" />
          <path d="M 382 680 H 466 V 846 H 382 Z" />
        </g>
        <g fill="none" stroke="#725d46" strokeWidth="2.2" opacity="0.56">
          <path d="M 158 695 H 218 V 828 H 158 Z M 257 692 H 351 V 832 H 257 Z M 391 690 H 457 V 836 H 391 Z" />
          <path d="M 166 704 V 820 M 176 732 Q 190 762 178 792 M 270 704 Q 286 740 272 790 M 300 704 Q 290 760 314 810 M 334 706 Q 324 756 340 804 M 402 706 Q 416 744 404 796 M 432 730 Q 444 770 436 812" />
        </g>
        <path d="M 304 758 Q 316 748 328 758 Q 316 770 304 758 Z" fill="none" stroke="#a58a5c" strokeWidth="2.4" opacity="0.62" />
        <path d="M 142 862 H 482 V 886 H 142 Z" fill="#292621" stroke="#071316" strokeWidth="4.5" />
        <path d="M 118 648 L 104 650 L 126 872 L 142 886 L 130 658 Z" fill="#252724" stroke="#071316" strokeWidth="3.5" />
        <g>
          <path d="M 348 600 L 404 590 L 412 614 L 356 624 Z" fill="#d9c59d" stroke="#3b352b" strokeWidth="2.6" />
          <path d="M 404 590 L 462 590 L 466 614 L 412 614 Z" fill="#e3d0aa" stroke="#3b352b" strokeWidth="2.6" />
          <path d="M 404 590 L 412 614" fill="none" stroke="#5a4a38" strokeWidth="3.5" />
          <path d="M 358 606 L 398 599 M 360 613 L 394 607 M 364 619 L 402 612 M 416 597 L 452 597 M 418 604 L 456 604 M 420 610 L 446 610" fill="none" stroke="#6c5b45" strokeWidth="1.5" opacity="0.74" />
        </g>
        <g>
          <ellipse cx="246" cy="618" rx="44" ry="11" fill="#8e7045" stroke="#071316" strokeWidth="4" />
          <ellipse cx="246" cy="614" rx="34" ry="7" fill="#b89862" opacity="0.72" />
          <path d="M 242 612 V 568 H 250 V 612 Z" fill="#a88753" stroke="#071316" strokeWidth="3.5" />
          <circle cx="246" cy="588" r="8" fill="#b7965f" stroke="#071316" strokeWidth="3" />
          <path d="M 232 622 Q 246 630 260 622" fill="none" stroke="#e3c27f" strokeWidth="2.5" opacity="0.7" />
        </g>
      </g>
      <ellipse cx="242" cy="632" rx="236" ry="246" fill="url(#lobbyLamp)" opacity="0.84" />
      <path d="M 188 566 H 306 L 490 892 L 8 892 Z" fill="url(#lobbyLampBeam)" opacity="0.6" />
      <g filter="url(#ink-soft)">
        <path d="M 180 558 Q 182 530 218 522 L 274 522 Q 310 530 312 558 Z" fill="url(#lobbyLampShade)" stroke="#071316" strokeWidth="4.5" />
        <path d="M 195 545 Q 202 532 224 527" fill="none" stroke="#9dbfa8" strokeWidth="3" strokeLinecap="round" opacity="0.52" />
        <path d="M 222 525 Q 214 542 218 555 M 256 523 Q 266 540 260 557 M 283 527 Q 294 542 288 554" fill="none" stroke="#173a34" strokeWidth="2.2" opacity="0.6" />
        <path d="M 180 558 Q 246 576 312 558 L 307 568 Q 246 588 185 568 Z" fill="#e7bf78" stroke="#071316" strokeWidth="3.5" />
        <path d="M 190 563 Q 246 579 302 563" fill="none" stroke="#fff0bf" strokeWidth="2" opacity="0.86" />
        <g fill="#c39b56">
          <circle cx="195" cy="571" r="2.2" /><circle cx="208" cy="576" r="2.2" /><circle cx="222" cy="580" r="2.2" />
          <circle cx="236" cy="582" r="2.2" /><circle cx="250" cy="582" r="2.2" /><circle cx="264" cy="581" r="2.2" />
          <circle cx="278" cy="578" r="2.2" /><circle cx="292" cy="573" r="2.2" />
        </g>
        <path d="M 232 580 Q 246 590 260 580" fill="none" stroke="#ffe5a7" strokeWidth="3" opacity="0.7" />
      </g>
      <g fill="#ffe4a8" opacity="0.6">
        <circle cx="178" cy="462" r="2.2" /><circle cx="326" cy="482" r="1.8" /><circle cx="364" cy="544" r="2" />
        <circle cx="198" cy="654" r="1.7" /><circle cx="404" cy="626" r="1.6" /><circle cx="142" cy="572" r="1.6" />
      </g>

      {/* Card catalog cabinet */}
      <g filter="url(#ink-rough)">
        <ellipse cx="600" cy="752" rx="98" ry="15" fill="#061214" opacity="0.6" />
        <rect x="514" y="494" width="170" height="238" fill="#0b1e22" opacity="0.55" />
        <rect x="512" y="488" width="172" height="16" rx="2" fill="#514232" stroke="#071316" strokeWidth="4.5" />
        <path d="M 518 492 H 678" stroke="#a58c65" strokeWidth="2.2" opacity="0.5" />
        <rect x="518" y="504" width="160" height="218" fill="#3e372e" stroke="#071316" strokeWidth="4.5" />
        <rect x="526" y="510" width="144" height="204" fill="#2b2e28" stroke="#071316" strokeWidth="3" />
        <path d="M 532 714 H 670" fill="none" stroke="#756049" strokeWidth="2.2" opacity="0.6" />
        <rect x="512" y="720" width="172" height="16" fill="#4c3f31" stroke="#071316" strokeWidth="4.5" />
        <path d="M 520 736 H 542 V 750 H 520 Z M 660 736 H 682 V 750 H 660 Z" fill="#2d2a24" stroke="#071316" strokeWidth="4" />
        <path d="M 524 512 H 668" stroke="#7e6b50" strokeWidth="2.4" opacity="0.46" />
      </g>
      <g filter="url(#ink-soft)">
        {[0, 1, 2, 3, 4].map((row) =>
          [0, 1, 2, 3].map((col) => {
            const x = 531 + col * 34.5;
            const y = 518 + row * 39;
            return (
              <g key={`lobby-drawer-${row}-${col}`}>
                <rect x={x} y={y} width="31" height="34" rx="1.5" fill={row % 2 === 0 ? "#504234" : "#463a2f"} stroke="#071316" strokeWidth="2.6" />
                <path d={`M ${x + 3} ${y + 3} H ${x + 28}`} stroke="#a58e68" strokeWidth="1.5" opacity="0.46" />
                <rect x={x + 7} y={y + 6} width="17" height="9" fill="#d4c19b" stroke="#403a2f" strokeWidth="1.1" />
                <circle cx={x + 15.5} cy={y + 25} r="2.8" fill="#c6a66d" stroke="#071316" strokeWidth="1.4" />
              </g>
            );
          }),
        )}
        <path d="M 594 605 H 618 L 619 614 H 593 Z" fill="#ead8b7" stroke="#4b4234" strokeWidth="1.5" />
        <path d="M 598 607 H 614 M 599 610 H 611" stroke="#7d4038" strokeWidth="1.2" opacity="0.8" />
        <path d="M 668 556 Q 690 548 684 576 Q 680 598 668 592" fill="none" stroke="#c09a64" strokeWidth="4" opacity="0.5" />
      </g>
      <text x="576" y="608" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="8.5" fontWeight="700" fill="#4a3226">117</text>

      {/* Lost and found box on the floor */}
      <g filter="url(#ink-rough)">
        <ellipse cx="786" cy="896" rx="102" ry="18" fill="#041012" opacity="0.62" />
        <path d="M 712 788 L 706 856 L 744 886 L 760 798 Z" fill="#5c4737" stroke="#071316" strokeWidth="4.5" />
        <path d="M 696 790 L 736 756 L 766 762 L 738 800 Z" fill="#775d45" stroke="#071316" strokeWidth="4.5" />
        <path d="M 718 778 L 742 760 M 724 786 L 752 766" fill="none" stroke="#ad8f66" strokeWidth="2" opacity="0.5" />
        <path d="M 836 772 L 866 782 L 858 814 L 834 804 Z" fill="#5b4636" stroke="#071316" strokeWidth="4.5" />
      </g>
      {/* contents peeking out of the box */}
      <g filter="url(#ink-soft)">
        <path d="M 754 764 L 730 726" fill="none" stroke="#071316" strokeWidth="5.5" strokeLinecap="round" />
        <path d="M 751 761 L 731 731" fill="none" stroke="#6f8780" strokeWidth="1.8" strokeLinecap="round" opacity="0.6" />
        <g transform="rotate(-9 753 782)">
          <rect x="735" y="758" width="38" height="54" rx="4" fill="#24464a" stroke="#071316" strokeWidth="3.5" />
          <rect x="740" y="764" width="28" height="20" rx="2" fill="#102c31" stroke="#071316" strokeWidth="2" />
          <path d="M 744 769 H 764 M 744 774 H 764 M 744 779 H 758" stroke="#6e9088" strokeWidth="1.8" />
          <circle cx="750" cy="798" r="4" fill="#b59a62" stroke="#071316" strokeWidth="1.8" />
          <circle cx="763" cy="798" r="3" fill="#8f4039" stroke="#071316" strokeWidth="1.6" />
          <path d="M 740 805 H 768" stroke="#8cab9f" strokeWidth="1.6" opacity="0.5" />
        </g>
        <path d="M 778 772 Q 792 754 806 770 L 802 794 L 778 792 Z" fill="#a98c61" stroke="#071316" strokeWidth="3" />
        <path d="M 782 771 Q 792 760 801 771 M 784 778 Q 792 768 800 778" fill="none" stroke="#5e4a36" strokeWidth="2" />
        <circle cx="813" cy="770" r="20" fill="#b7ccc4" stroke="#071316" strokeWidth="3.8" opacity="0.92" />
        <path d="M 799 760 Q 812 752 826 763" fill="none" stroke="#ecf4df" strokeWidth="2.6" opacity="0.76" />
        <path d="M 801 770 H 825 M 813 757 V 783" stroke="#4b6a67" strokeWidth="2.2" />
        <rect x="808" y="785" width="11" height="14" fill="#8f7b5a" stroke="#071316" strokeWidth="3" />
        <path d="M 822 786 Q 836 780 840 794 L 828 806 Z" fill="#b85a4c" stroke="#071316" strokeWidth="2.8" />
      </g>
      <g filter="url(#ink-rough)">
        <path d="M 704 796 H 862 V 892 H 704 Z" fill="#715940" stroke="#071316" strokeWidth="5" />
        <path d="M 704 796 H 862 L 852 780 H 718 Z" fill="#283a36" stroke="#071316" strokeWidth="4" />
        <path d="M 712 804 H 854 L 852 884 H 712 Z" fill="#7d6348" stroke="#071316" strokeWidth="3" />
        <path d="M 712 870 H 852 M 712 878 H 852" fill="none" stroke="#4c3c2e" strokeWidth="2" opacity="0.66" />
        <path d="M 708 810 L 722 797 L 731 798 L 710 830 Z M 852 848 L 860 840 L 860 858 Z" fill="#9a7b55" opacity="0.72" />
        <path d="M 704 892 H 862 V 898 H 704 Z" fill="#302b25" stroke="#071316" strokeWidth="3" />
        <path d="M 722 790 V 818 M 840 790 V 828" fill="none" stroke="#c1a779" strokeWidth="4" opacity="0.72" />
        <path d="M 756 816 H 824 V 872 H 756 Z" fill="#d8c49e" stroke="#3e372e" strokeWidth="2.8" />
        <path d="M 764 822 L 776 816 M 804 820 L 816 823" stroke="#857356" strokeWidth="1.6" opacity="0.6" />
        <path d="M 748 828 L 758 818 L 761 829 Z M 834 862 L 825 869 L 824 860 Z" fill="#a7b7a0" opacity="0.62" />
        <path d="M 828 864 C 845 874 850 886 862 884" fill="none" stroke="#c4ad82" strokeWidth="2.6" strokeLinecap="round" />
      </g>
      <g fontFamily="KaiTi, STKaiti, serif" textAnchor="middle">
        <text x="790" y="847" fontFamily="KaiTi, STKaiti, serif" fontSize="25" fontWeight="700" letterSpacing="3" fill="#3b2f24">失物</text>
        <text x="790" y="864" fontFamily="KaiTi, STKaiti, serif" fontSize="12" fontWeight="700" letterSpacing="4" fill="#7f4038">招领</text>
      </g>

      {/* Warm haze over counter area */}
      <ellipse cx="256" cy="590" rx="285" ry="210" fill="url(#lobbyLamp)" opacity="0.25" pointerEvents="none" />
      <g fill="#ffe5ac" opacity="0.5">
        <circle cx="344" cy="560" r="1.8" /><circle cx="374" cy="526" r="1.4" /><circle cx="412" cy="572" r="1.7" />
        <circle cx="118" cy="584" r="1.4" /><circle cx="522" cy="522" r="1.4" /><circle cx="642" cy="484" r="1.5" />
      </g>
      <rect width="1600" height="1000" fill="url(#paper-fibers)" opacity="0.9" pointerEvents="none" />
      <rect x="0" y="0" width="1600" height="1000" fill="url(#hatch-dark)" opacity="0.3" pointerEvents="none" />
      <rect width="1600" height="1000" fill="url(#vignette)" pointerEvents="none" />
    </svg>
  );
}
