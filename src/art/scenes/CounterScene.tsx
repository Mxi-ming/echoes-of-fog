import type { SceneArtProps } from "./types";

const COUNTER_ROWS: Array<[string, string, string]> = [
  ["11月1日", "王建国", "夜班"],
  ["11月2日", "李秀兰", "夜班"],
  ["11月3日", "赵志强", "夜班"],
  ["11月4日", "陈桂英", "夜班"],
  ["11月5日", "孙德明", "夜班"],
  ["11月6日", "刘卫东", "夜班"],
  ["11月7日", "", "擅离职守"],
  ["11月8日", "王建国", "夜班"],
];

const COUNTER_BOOK_ROWS: Array<{ bottom: number; books: Array<[number, number, number, string]> }> = [
  {
    bottom: 210,
    books: [
      [50, 22, 92, "#5a4738"], [74, 18, 84, "#3d5750"], [94, 26, 98, "#70543e"],
      [122, 16, 78, "#8c4038"], [140, 24, 90, "#465045"], [166, 18, 86, "#8f7652"],
      [186, 28, 100, "#38433d"], [216, 16, 82, "#684a3c"], [234, 24, 94, "#566156"],
      [260, 20, 88, "#785943"], [282, 26, 96, "#3b504a"],
    ],
  },
  {
    bottom: 324,
    books: [
      [50, 26, 86, "#3f5650"], [78, 16, 76, "#765b43"], [96, 22, 92, "#5b3f35"],
      [120, 28, 88, "#4b5348"], [150, 18, 98, "#806a49"], [170, 20, 82, "#364b47"],
      [192, 16, 90, "#7d473d"], [210, 26, 86, "#5a4a3a"], [238, 18, 98, "#415550"],
      [258, 22, 80, "#886e4d"], [282, 26, 92, "#3c4541"],
    ],
  },
  {
    bottom: 438,
    books: [
      [50, 18, 92, "#69513e"], [70, 26, 86, "#3c514b"], [98, 16, 98, "#7c423a"],
      [116, 22, 84, "#4c4f43"], [140, 30, 96, "#66533e"], [172, 16, 80, "#303f3c"],
      [190, 22, 92, "#7c6447"], [214, 26, 86, "#415b54"], [242, 18, 98, "#8a4b40"],
      [262, 20, 84, "#5a4a3b"], [284, 22, 88, "#6c5b46"],
    ],
  },
  {
    bottom: 552,
    books: [
      [50, 24, 92, "#3a4f49"], [76, 18, 84, "#785c45"], [96, 26, 98, "#5e4437"],
      [124, 16, 86, "#3f5751"], [142, 22, 92, "#8a7250"], [166, 28, 102, "#323f3b"],
      [196, 18, 88, "#76463c"], [216, 22, 94, "#53645a"], [240, 18, 86, "#6e543f"],
      [260, 22, 98, "#3f4c46"], [284, 22, 90, "#816746"],
    ],
  },
];

const COUNTER_BEADS = Array.from({ length: 13 }, (_, i) => {
  const t = (i + 0.5) / 13;
  return {
    x: (1 - t) * (1 - t) * 1014 + 2 * t * (1 - t) * 1124 + t * t * 1234,
    y: (1 - t) * (1 - t) * 590 + 2 * t * (1 - t) * 622 + t * t * 593,
  };
});

const COUNTER_WINDOW_RAIN: Array<[number, number, number, number, number]> = [
  [1424, 154, 1421, 196, 0.32], [1442, 136, 1439, 178, 0.25], [1460, 172, 1457, 220, 0.3],
  [1478, 146, 1475, 190, 0.24], [1516, 164, 1513, 210, 0.3], [1536, 136, 1533, 178, 0.27],
  [1554, 190, 1551, 236, 0.3], [1430, 254, 1427, 306, 0.29], [1452, 286, 1449, 328, 0.25],
  [1504, 268, 1501, 312, 0.26], [1530, 248, 1527, 294, 0.3], [1558, 286, 1555, 332, 0.26],
  [1424, 366, 1421, 416, 0.28], [1446, 384, 1443, 424, 0.26], [1472, 360, 1469, 410, 0.24],
  [1512, 358, 1509, 410, 0.28], [1538, 352, 1535, 398, 0.24], [1558, 382, 1555, 422, 0.28],
  [1438, 214, 1435, 250, 0.24], [1520, 212, 1517, 248, 0.22], [1546, 310, 1543, 344, 0.22],
];

export function CounterScene({ phase: _phase, flags }: SceneArtProps) {
  const tookPencil = Boolean(flags.took_pencil);
  const tookSlip = Boolean(flags.took_slip);

  return (
    <svg
      className="scene-svg"
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="counterWall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#091a1e" />
          <stop offset="0.42" stopColor="#173336" />
          <stop offset="0.8" stopColor="#1a383a" />
          <stop offset="1" stopColor="#0d2327" />
        </linearGradient>
        <linearGradient id="counterDesk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5c4a39" />
          <stop offset="0.42" stopColor="#40352c" />
          <stop offset="1" stopColor="#2a2a25" />
        </linearGradient>
        <linearGradient id="counterPaper" x1="0.1" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#eddcb9" />
          <stop offset="0.52" stopColor="#dfc9a1" />
          <stop offset="1" stopColor="#c3a97f" />
        </linearGradient>
        <linearGradient id="counterWindowNight" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#557f82" />
          <stop offset="0.35" stopColor="#28525c" />
          <stop offset="0.78" stopColor="#133540" />
          <stop offset="1" stopColor="#0a242c" />
        </linearGradient>
        <linearGradient id="counterCoat" x1="0" y1="0" x2="1" y2="0.3">
          <stop offset="0" stopColor="#122832" />
          <stop offset="0.55" stopColor="#1a3640" />
          <stop offset="1" stopColor="#25434a" />
        </linearGradient>
        <linearGradient id="counterLampShade" x1="0.1" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#1b463c" />
          <stop offset="0.45" stopColor="#397460" />
          <stop offset="0.78" stopColor="#2b5c4f" />
          <stop offset="1" stopColor="#163c35" />
        </linearGradient>
        <linearGradient id="counterLampRim" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe2a0" />
          <stop offset="0.45" stopColor="#e9b968" />
          <stop offset="1" stopColor="#a67740" />
        </linearGradient>
        <linearGradient id="counterBellBrass" x1="0.15" y1="0.1" x2="0.9" y2="1">
          <stop offset="0" stopColor="#e5c47e" />
          <stop offset="0.35" stopColor="#b99658" />
          <stop offset="0.75" stopColor="#826c49" />
          <stop offset="1" stopColor="#5a674f" />
        </linearGradient>
        <linearGradient id="counterExitLight" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#77a49d" />
          <stop offset="0.38" stopColor="#34625f" />
          <stop offset="0.78" stopColor="#193b3f" />
          <stop offset="1" stopColor="#0e272b" />
        </linearGradient>
        <linearGradient id="counterPencil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f0c46d" />
          <stop offset="0.5" stopColor="#d39c47" />
          <stop offset="1" stopColor="#9e6d32" />
        </linearGradient>
        <radialGradient id="counterLampGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffe7ae" stopOpacity="0.95" />
          <stop offset="0.25" stopColor="#e6b365" stopOpacity="0.55" />
          <stop offset="0.62" stopColor="#d49748" stopOpacity="0.17" />
          <stop offset="1" stopColor="#d49748" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="counterRosterGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffdda0" stopOpacity="0.55" />
          <stop offset="0.55" stopColor="#e6ad5c" stopOpacity="0.24" />
          <stop offset="1" stopColor="#e6ad5c" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="counterCold" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#b8d8d0" stopOpacity="0.55" />
          <stop offset="0.48" stopColor="#82b2ae" stopOpacity="0.24" />
          <stop offset="1" stopColor="#6e9b9a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="counterLampBeam" x1="0.4" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#ffd990" stopOpacity="0.5" />
          <stop offset="0.5" stopColor="#e6ae5d" stopOpacity="0.2" />
          <stop offset="1" stopColor="#e6ae5d" stopOpacity="0" />
        </linearGradient>
        <pattern id="counterDeskGrain" width="140" height="46" patternUnits="userSpaceOnUse" patternTransform="rotate(-3)">
          <path d="M 0 16 Q 36 8 70 17 T 140 15 M 12 36 Q 48 28 90 35 T 138 32" fill="none" stroke="#b0946e" strokeWidth="1.5" opacity="0.17" />
          <path d="M 30 5 Q 56 2 82 6" fill="none" stroke="#162729" strokeWidth="1.3" opacity="0.18" />
        </pattern>
        <clipPath id="counterScratchClip">
          <path d="M 786 369 Q 814 366 844 370 Q 880 365 910 372 L 912 392 Q 884 397 846 392 Q 812 397 782 391 Z" />
        </clipPath>
        <clipPath id="counterWindowClip">
          <path d="M 1412 442 V 228 Q 1412 142 1492 130 Q 1572 142 1572 228 V 442 Z" />
        </clipPath>
        <clipPath id="counterSlipsClip">
          <rect x="-68" y="-41" width="132" height="80" rx="2" />
        </clipPath>
      </defs>

      <rect width="1600" height="1000" fill="#08171a" />
      <rect x="0" y="40" width="1600" height="660" fill="url(#counterWall)" />

      {/* soft plaster mottling on the back wall */}
      <g filter="url(#wash-edge)" opacity="0.55">
        <path d="M 356 86 C 430 108 520 96 610 138 C 604 214 590 280 598 366 C 516 340 432 358 362 320 Z" fill="#25494a" opacity="0.5" />
        <path d="M 1125 112 C 1220 132 1290 128 1360 158 L 1376 430 C 1300 392 1232 414 1148 468 Z" fill="#132e34" opacity="0.75" />
        <path d="M 86 78 C 160 96 230 90 310 112 L 320 540 C 242 512 152 538 82 584 Z" fill="#234244" opacity="0.42" />
      </g>
      <g filter="url(#ink-soft)">
        <g fill="none" stroke="#071417" strokeWidth="2.4" strokeLinecap="round" opacity="0.62">
          <path d="M 332 108 C 346 154 334 188 354 224 C 364 244 356 270 370 290" />
          <path d="M 345 160 Q 366 168 370 188 M 354 224 Q 334 234 330 250" />
          <path d="M 606 420 C 596 456 614 492 600 524 C 594 544 600 566 588 592" />
          <path d="M 1326 94 C 1338 136 1330 162 1348 194 C 1358 218 1350 250 1362 278" />
          <path d="M 1348 194 Q 1324 206 1318 222 M 1362 278 Q 1376 294 1374 312" />
        </g>
        <g fill="none" stroke="#d1be9a" strokeWidth="2" strokeLinecap="round" opacity="0.28">
          <path d="M 1134 90 C 1146 130 1138 166 1154 196" />
          <path d="M 1298 330 C 1310 372 1298 404 1316 430" />
        </g>
        <g fill="#325456" opacity="0.42">
          <path d="M 574 454 C 596 432 620 448 626 478 C 604 492 582 482 574 454 Z" />
          <path d="M 360 374 C 384 352 410 368 414 394 C 394 410 368 402 360 374 Z" />
        </g>
      </g>

      {/* ceiling beam and old wood wainscot below the wall */}
      <g filter="url(#ink-rough)">
        <rect x="0" y="0" width="1600" height="44" fill="#071518" />
        <rect x="0" y="34" width="1600" height="22" fill="#1c3638" stroke="#071316" strokeWidth="4" />
        <path d="M 0 39 H 1600" fill="none" stroke="#6e8880" strokeWidth="2" opacity="0.42" />
        <rect x="0" y="562" width="1600" height="152" fill="#142b2e" />
        <rect x="0" y="552" width="1600" height="15" fill="#36504b" stroke="#071316" strokeWidth="4" />
        <path d="M 0 558 H 1600" fill="none" stroke="#9aab96" strokeWidth="2" opacity="0.34" />
        {Array.from({ length: 13 }, (_, i) => (
          <g key={`counter-wains-${i}`}>
            <rect x={i * 128 + 16} y="584" width="98" height="104" fill="#1b3436" stroke="#071316" strokeWidth="3" opacity="0.8" />
            <path d={`M ${i * 128 + 24} 592 H ${i * 128 + 106} M ${i * 128 + 24} 598 V 678`} fill="none" stroke="#6e8a80" strokeWidth="2" opacity="0.26" />
          </g>
        ))}
      </g>

      {/* cold glow from the arched rain window at right */}
      <ellipse cx="1490" cy="274" rx="290" ry="318" fill="url(#counterCold)" opacity="0.88" />
      <path d="M 1410 414 L 1572 414 L 1600 760 L 1280 760 Z" fill="url(#counterCold)" opacity="0.14" />

      {/* picture-light brackets and warm wash behind the roster */}
      <g filter="url(#ink-rough)">
        <path d="M 756 42 C 752 52 754 62 762 72 M 1022 42 C 1026 52 1024 62 1016 72" fill="none" stroke="#071316" strokeWidth="6" strokeLinecap="round" />
        <path d="M 755 42 C 752 52 754 62 761 70 M 1023 42 C 1026 52 1024 62 1017 70" fill="none" stroke="#b1925d" strokeWidth="2" strokeLinecap="round" opacity="0.62" />
        <rect x="692" y="62" width="382" height="15" rx="7" fill="#a88955" stroke="#071316" strokeWidth="4" />
        <path d="M 702 66 H 1064" fill="none" stroke="#f1d69b" strokeWidth="2.4" strokeLinecap="round" opacity="0.7" />
        <circle cx="692" cy="69" r="8" fill="#8d7248" stroke="#071316" strokeWidth="3" />
        <circle cx="1074" cy="69" r="8" fill="#8d7248" stroke="#071316" strokeWidth="3" />
        <path d="M 742 77 H 778 L 768 90 H 752 Z M 986 77 H 1022 L 1012 90 H 996 Z" fill="#d9b572" stroke="#071316" strokeWidth="3" />
      </g>
      <ellipse cx="883" cy="244" rx="358" ry="252" fill="url(#counterRosterGlow)" opacity="0.76" />
      <path d="M 720 86 H 1046 L 1162 474 H 604 Z" fill="url(#counterLampBeam)" opacity="0.22" />

      {/* The giant 1999 roster */}
      <g filter="url(#ink-rough)">
        <rect x="646" y="90" width="484" height="382" rx="4" fill="#041012" opacity="0.56" />
        <rect x="640" y="82" width="482" height="382" rx="3" fill="#3c3027" stroke="#071316" strokeWidth="5.5" />
        <path d="M 648 90 H 1114 M 648 456 H 1114" fill="none" stroke="#9d8256" strokeWidth="2.4" opacity="0.55" />
        <rect x="652" y="94" width="458" height="358" fill="#5a4936" stroke="#071316" strokeWidth="3.8" />
        <path d="M 656 98 H 1106 V 448 H 656 Z" fill="none" stroke="#ad9161" strokeWidth="1.8" opacity="0.45" />
        <path d="M 662 102 H 1098 L 1102 111 V 434 L 1092 444 H 672 L 662 434 Z" fill="url(#counterPaper)" stroke="#3b362c" strokeWidth="3" />
        <path d="M 662 102 L 680 122 L 662 122 Z M 1102 434 L 1082 444 L 1102 444 Z" fill="#aa936b" stroke="#4a4132" strokeWidth="1.8" />
        <g fill="#c6a66b" stroke="#071316" strokeWidth="2.4">
          <path d="M 648 98 H 676 V 105 H 655 V 124 H 648 Z" />
          <path d="M 1086 98 H 1114 V 124 H 1107 V 105 H 1086 Z" />
          <path d="M 648 448 H 676 V 441 H 655 V 424 H 648 Z" />
          <path d="M 1086 448 H 1114 V 424 H 1107 V 441 H 1086 Z" />
        </g>
        <g fill="#d3b16f" stroke="#071316" strokeWidth="2">
          <circle cx="651" cy="101" r="3" /><circle cx="1111" cy="101" r="3" />
          <circle cx="651" cy="445" r="3" /><circle cx="1111" cy="445" r="3" />
        </g>
      </g>
      <g>
        <rect x="662" y="102" width="440" height="342" fill="url(#paper-fibers)" opacity="0.76" />
        <ellipse cx="708" cy="424" rx="86" ry="30" fill="#9e8056" opacity="0.22" />
        <ellipse cx="704" cy="421" rx="58" ry="17" fill="none" stroke="#785e3c" strokeWidth="2.5" opacity="0.25" />
        <ellipse cx="1068" cy="118" rx="82" ry="36" fill="#a5885c" opacity="0.2" />
        <path d="M 826 103 Q 830 250 822 443 M 950 103 Q 946 262 952 443" fill="none" stroke="#8d7652" strokeWidth="2.2" opacity="0.18" />
        <path d="M 663 284 C 760 276 910 280 1100 282" fill="none" stroke="#8d7652" strokeWidth="2" opacity="0.14" />
        <path d="M 1102 434 L 1078 444 L 1102 444 Z M 662 102 L 690 102 L 662 132 Z" fill="#b0986d" opacity="0.6" />
      </g>

      {/* roster heading and stamp */}
      <text x="878" y="140" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="34" fontWeight="700" letterSpacing="2" fill="#292d27">1999 年值班表</text>
      <text x="878" y="159" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="13" letterSpacing="3" fill="#6d5941">钟楼旧馆 · 夜间值班</text>
      <g transform="rotate(7 1051 129)">
        <circle cx="1051" cy="129" r="23" fill="none" stroke="#a54b40" strokeWidth="3.4" opacity="0.82" />
        <circle cx="1051" cy="129" r="18" fill="none" stroke="#a54b40" strokeWidth="1.3" opacity="0.74" />
        <text x="1051" y="135" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="15" fontWeight="700" letterSpacing="1" fill="#a54b40" opacity="0.88">旧馆</text>
      </g>

      {/* table rules */}
      <g filter="url(#ink-small)" fill="none" stroke="#5f5140" strokeLinecap="round">
        <rect x="672" y="168" width="420" height="258" strokeWidth="2.2" opacity="0.85" />
        <path d="M 672 194 H 1092 M 672 223 H 1092 M 672 252 H 1092 M 672 281 H 1092 M 672 310 H 1092 M 672 339 H 1092 M 672 368 H 1092 M 672 397 H 1092" strokeWidth="1.25" opacity="0.7" />
        <path d="M 774 168 V 426 M 918 168 V 426" strokeWidth="1.6" opacity="0.8" />
        <path d="M 676 173 H 1088 M 676 189 H 1088" strokeWidth="0.9" opacity="0.45" />
      </g>

      {/* printed column captions and ordinary rows */}
      <g fontFamily="KaiTi, STKaiti, serif" fill="#3d3a30">
        <text x="723" y="186" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="17" fontWeight="700" letterSpacing="3">日期</text>
        <text x="846" y="186" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="17" fontWeight="700" letterSpacing="3">姓名</text>
        <text x="1005" y="186" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="17" fontWeight="700" letterSpacing="3">备注</text>
        {COUNTER_ROWS.map(([date, name, note], row) => {
          const baseY = 214 + row * 29;
          if (row === 6) return null;
          return (
            <g key={`counter-row-${row}`}>
              <text x="686" y={baseY} fontFamily="KaiTi, STKaiti, serif" fontSize="18">{date}</text>
              <text x="790" y={baseY} fontFamily="KaiTi, STKaiti, serif" fontSize="18">{name}</text>
              <text x="932" y={baseY} fontFamily="KaiTi, STKaiti, serif" fontSize="17">{note}</text>
            </g>
          );
        })}
        <text x="686" y="388" fontFamily="KaiTi, STKaiti, serif" fontSize="18" fontWeight="700" fill="#2e2c25">11月7日</text>
      </g>
      <path d="M 684 394 Q 722 398 761 394" fill="none" stroke="#a14e43" strokeWidth="2.3" strokeLinecap="round" opacity="0.82" />

      {/* the scraped-out name cell */}
      <g clipPath="url(#counterScratchClip)">
        <rect x="778" y="364" width="138" height="36" fill="#e9dcc0" />
        <ellipse cx="850" cy="382" rx="64" ry="14" fill="#f1e8d2" opacity="0.86" />
        <g fill="none" strokeLinecap="round">
          <path d="M 788 377 Q 824 371 866 379 T 910 377" stroke="#c6b18d" strokeWidth="4.2" opacity="0.78" />
          <path d="M 786 386 Q 824 392 858 384 T 912 388" stroke="#d6c4a2" strokeWidth="5.4" opacity="0.9" />
          <path d="M 790 392 Q 834 386 874 392 T 910 389" stroke="#b49d79" strokeWidth="2.2" opacity="0.8" />
          <path d="M 792 372 Q 840 378 908 371" stroke="#f8f1de" strokeWidth="3.4" opacity="0.8" />
          <path d="M 784 381 l 16 -4 l 10 4 l 18 -5 l 14 5 l 22 -5 l 16 5 l 15 -3 l 16 4" stroke="#7b674c" strokeWidth="1.2" opacity="0.74" />
          <path d="M 800 387 q 11 7 22 1 M 838 378 q 10 -6 20 0 M 872 389 q 8 5 18 -1" stroke="#f3ead4" strokeWidth="1.9" opacity="0.9" />
          <path d="M 798 377 q 7 -11 14 -2 q -5 8 -12 2 M 854 384 q 8 -12 16 -3 q -5 8 -13 2 M 890 375 q 6 -9 12 -1 q -4 6 -9 1" stroke="#f8f0dd" strokeWidth="1.8" opacity="0.92" />
          <path d="M 808 370 q 18 5 40 -1 M 852 395 q 20 -5 38 0 M 886 386 q 10 4 17 1" stroke="#9a8564" strokeWidth="1.2" opacity="0.6" />
        </g>
        <g fill="#f6edd9" opacity="0.86">
          <path d="M 806 384 q 14 5 24 -2 q -9 -6 -24 2 Z" />
          <path d="M 870 377 q 12 6 24 -1 q -10 -7 -24 1 Z" />
          <ellipse cx="836" cy="386" rx="8" ry="3" />
        </g>
      </g>
      <g fill="none" strokeLinecap="round">
        <path d="M 786 369 l -5 -5 M 804 366 l -3 -7 M 902 368 l 6 -5 M 915 373 l 7 1 M 784 391 l -6 5 M 902 394 l 4 7 M 847 397 l 2 6" stroke="#6e5b42" strokeWidth="1.7" opacity="0.65" />
        <path d="M 842 384 q 16 10 34 0" stroke="#f7efd9" strokeWidth="2.4" opacity="0.8" />
      </g>
      <g fill="#d8c7a5" opacity="0.8">
        <circle cx="799" cy="401" r="1.7" /><circle cx="818" cy="398" r="1.2" /><circle cx="874" cy="400" r="1.5" />
        <circle cx="893" cy="396" r="1.1" /><circle cx="789" cy="361" r="1.2" />
      </g>

      {/* untouched remark cell and the neatly printed four characters */}
      <rect x="923" y="369" width="164" height="27" rx="1" fill="#f0e3c7" opacity="0.72" />
      <path d="M 921 370 V 394" fill="none" stroke="#786346" strokeWidth="2" opacity="0.52" />
      <text x="1004" y="390" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="25" fontWeight="700" letterSpacing="1" fill="#1c221f">擅离职守</text>
      <text x="680" y="439" fontFamily="KaiTi, STKaiti, serif" fontSize="11" letterSpacing="2" fill="#6e5c45">旧馆值班室存档</text>
      <path d="M 924 438 H 1088" fill="none" stroke="#6e5c45" strokeWidth="1.2" opacity="0.55" />
      <g filter="url(#ink-soft)">
        <path d="M 678 108 L 696 110 M 1088 438 L 1098 426" fill="none" stroke="#b6a17c" strokeWidth="2" opacity="0.7" />
        <circle cx="668" cy="110" r="3" fill="#b2925e" stroke="#071316" strokeWidth="1.4" />
        <circle cx="1096" cy="108" r="3" fill="#b2925e" stroke="#071316" strokeWidth="1.4" />
      </g>

      {/* Left wall: old bookcase, framed plan and a small notice */}
      <g filter="url(#ink-rough)">
        <rect x="36" y="84" width="308" height="526" fill="#061214" opacity="0.5" />
        <rect x="20" y="68" width="332" height="22" rx="2" fill="#3e3027" stroke="#071316" strokeWidth="5" />
        <path d="M 26 73 H 346" fill="none" stroke="#a58a5e" strokeWidth="2.2" opacity="0.52" />
        <rect x="28" y="88" width="316" height="510" fill="#2a2b25" stroke="#071316" strokeWidth="5.5" />
        <rect x="46" y="102" width="280" height="486" fill="#101e20" stroke="#071316" strokeWidth="4" />
        <rect x="56" y="112" width="260" height="466" fill="#15292b" stroke="#071316" strokeWidth="3" />
        <g fill="#3c2f26" stroke="#071316" strokeWidth="4">
          <rect x="32" y="94" width="16" height="494" />
          <rect x="324" y="94" width="16" height="494" />
          <rect x="46" y="214" width="280" height="12" />
          <rect x="46" y="328" width="280" height="12" />
          <rect x="46" y="442" width="280" height="12" />
          <rect x="46" y="556" width="280" height="14" />
        </g>
        <path d="M 36 594 H 338 V 616 H 36 Z" fill="#322c25" stroke="#071316" strokeWidth="4.5" />
        <path d="M 42 598 H 332" fill="none" stroke="#8e7859" strokeWidth="2" opacity="0.46" />
        <path d="M 36 90 V 590 M 334 90 V 590" fill="none" stroke="#9a825e" strokeWidth="2" opacity="0.36" />
        <path d="M 66 82 Q 74 52 94 52 Q 114 52 120 82 Z" fill="#2e4b48" stroke="#071316" strokeWidth="4" />
        <path d="M 64 82 H 122" fill="none" stroke="#b3935e" strokeWidth="5" strokeLinecap="round" />
      </g>
      <g filter="url(#ink-soft)">
        {COUNTER_BOOK_ROWS.map((shelf, row) =>
          shelf.books.map(([x, w, h, color], i) => {
            const y = shelf.bottom - h;
            return (
              <g key={`counter-book-${row}-${i}`}>
                <rect x={x} y={y} width={w} height={h} rx="1.5" fill={color} stroke="#071316" strokeWidth="2.5" />
                <path d={`M ${x + 3} ${y + 7} H ${x + w - 3} M ${x + 3} ${y + h - 12} H ${x + w - 3} M ${x + 3} ${y + h - 8} H ${x + w - 3}`} fill="none" stroke="#d7bd8c" strokeWidth="1.5" opacity="0.42" />
                {w > 17 && (
                  <rect x={x + 4} y={y + 17} width={w - 8} height="13" fill="#bda47a" opacity="0.58" />
                )}
                <path d={`M ${x + 2} ${y + 2} V ${y + h - 3}`} fill="none" stroke="#eee0c0" strokeWidth="1.4" opacity="0.24" />
                {i % 3 === 0 && <circle cx={x + w / 2} cy={y + h - 20} r="2.4" fill="#d0b171" opacity="0.72" />}
              </g>
            );
          }),
        )}
        {/* two books lying flat on the second shelf */}
        <g>
          <rect x="54" y="305" width="62" height="13" rx="2" fill="#833f37" stroke="#071316" strokeWidth="2.5" />
          <rect x="60" y="293" width="55" height="12" rx="2" fill="#515e4d" stroke="#071316" strokeWidth="2.5" />
          <rect x="66" y="282" width="46" height="11" rx="2" fill="#a38355" stroke="#071316" strokeWidth="2.5" />
          <path d="M 64 300 H 110 M 70 288 H 107 M 60 311 H 110" stroke="#d9c193" strokeWidth="1.6" opacity="0.52" />
        </g>
        <path d="M 280 552 H 304 V 578 H 280 Z" fill="#b49a6d" stroke="#071316" strokeWidth="2.4" />
        <path d="M 286 554 V 574 M 292 555 V 576 M 298 553 V 573" stroke="#5f4d39" strokeWidth="1.8" />
      </g>

      {/* framed old building plan on the wall */}
      <g filter="url(#ink-rough)">
        <rect x="386" y="142" width="206" height="228" rx="2" fill="#041012" opacity="0.5" />
        <rect x="380" y="134" width="206" height="228" rx="2" fill="#3b2e26" stroke="#071316" strokeWidth="5" />
        <rect x="392" y="146" width="182" height="204" fill="#899786" stroke="#071316" strokeWidth="3.5" />
        <path d="M 384 139 H 582" fill="none" stroke="#a38b62" strokeWidth="2" opacity="0.5" />
      </g>
      <g fill="none" strokeLinecap="round" filter="url(#ink-small)">
        <g stroke="#d7d3b6" strokeWidth="1.2" opacity="0.34">
          <path d="M 400 180 H 566 M 400 214 H 566 M 400 248 H 566 M 400 282 H 566 M 400 316 H 566 M 430 158 V 340 M 460 158 V 340 M 490 158 V 340 M 520 158 V 340 M 550 158 V 340" />
        </g>
        <g stroke="#162f32" strokeWidth="2.8">
          <path d="M 412 302 V 236 H 476 V 190 H 518 V 238 H 554 V 304" />
          <path d="M 428 302 V 254 H 458 V 302 M 488 302 V 260 H 526 V 302 M 534 190 H 562 V 220 H 534 Z" />
          <path d="M 476 222 H 518 M 508 248 V 292 M 412 190 H 446 V 220 H 412 Z" />
        </g>
        <g stroke="#bd8b60" strokeWidth="2.2" opacity="0.78">
          <path d="M 420 274 l 16 16 M 436 274 l -16 16 M 498 274 l 12 12 M 510 274 l -12 12" />
          <circle cx="543" cy="168" r="12" />
          <path d="M 543 158 V 164 M 543 174 V 178 M 533 168 H 537 M 549 168 H 553" />
        </g>
        <path d="M 405 326 H 548 M 405 331 H 484" stroke="#243b39" strokeWidth="2" opacity="0.7" />
      </g>
      <g filter="url(#ink-soft)">
        <g transform="rotate(1.8 482 484)">
          <rect x="402" y="402" width="164" height="142" fill="#c8b58d" stroke="#4a4335" strokeWidth="2.8" />
          <path d="M 566 402 L 552 428 L 566 438 Z M 402 544 L 430 544 L 418 528 Z" fill="#a99269" stroke="#4a4335" strokeWidth="1.8" />
          <path d="M 420 424 H 546 M 420 437 H 526 M 420 450 H 540 M 420 463 H 512 M 420 476 H 532 M 420 489 H 506" fill="none" stroke="#65563f" strokeWidth="1.8" opacity="0.68" strokeLinecap="round" />
          <circle cx="532" cy="512" r="19" fill="none" stroke="#a14e43" strokeWidth="3.4" opacity="0.76" />
        </g>
        <path d="M 482 404 L 486 422 M 416 462 L 432 465 M 548 464 L 562 460" stroke="#a78c60" strokeWidth="4" strokeLinecap="round" />
        <circle cx="482" cy="402" r="4.5" fill="#b3925d" stroke="#071316" strokeWidth="2" />
        <circle cx="416" cy="462" r="4.5" fill="#b3925d" stroke="#071316" strokeWidth="2" />
        <circle cx="548" cy="464" r="4.5" fill="#b3925d" stroke="#071316" strokeWidth="2" />
      </g>

      {/* Arched rain window at right */}
      <g filter="url(#ink-rough)">
        <path d="M 1392 460 V 222 Q 1392 116 1492 102 Q 1592 116 1592 222 V 460 Z" fill="#2c4a4a" stroke="#071316" strokeWidth="5.5" />
        <path d="M 1402 452 V 224 Q 1402 128 1492 115 Q 1582 128 1582 224 V 452 Z" fill="#3c5b5b" stroke="#071316" strokeWidth="3.5" />
        <path d="M 1412 442 V 228 Q 1412 142 1492 130 Q 1572 142 1572 228 V 442 Z" fill="url(#counterWindowNight)" stroke="#071316" strokeWidth="5" />
        <path d="M 1486 132 H 1498 V 442 H 1486 Z M 1412 232 H 1572 V 244 H 1412 Z M 1412 332 H 1572 V 343 H 1412 Z" fill="#102b32" stroke="#071316" strokeWidth="4" />
        <path d="M 1492 134 V 442 M 1416 238 H 1568 M 1416 337 H 1568" fill="none" stroke="#7ca09a" strokeWidth="2" opacity="0.5" />
        <rect x="1382" y="444" width="218" height="17" rx="2" fill="#3e5854" stroke="#071316" strokeWidth="4.5" />
        <path d="M 1390 450 H 1586" fill="none" stroke="#9eb0a0" strokeWidth="2.2" opacity="0.5" />
      </g>
      <g clipPath="url(#counterWindowClip)">
        <ellipse cx="1538" cy="186" rx="27" ry="27" fill="#c3d6ca" opacity="0.27" />
        <path d="M 1404 400 Q 1442 358 1484 376 Q 1524 348 1580 362 L 1580 450 L 1404 450 Z" fill="#16383f" opacity="0.85" />
        <path d="M 1422 382 L 1440 356 L 1456 362 L 1474 342 L 1492 358 L 1512 346 L 1530 354 L 1548 332 L 1568 356 L 1568 402 L 1422 402 Z" fill="#0d2932" opacity="0.82" />
        <path d="M 1434 354 V 376 M 1452 362 V 388 M 1492 356 V 378 M 1536 348 V 376" stroke="#0a212a" strokeWidth="3" opacity="0.65" />
        <g stroke="#c0d9d0" strokeWidth="2" strokeLinecap="round" fill="none">
          {COUNTER_WINDOW_RAIN.map(([x1, y1, x2, y2, o], i) => (
            <line key={`counter-wr-${i}`} x1={x1} y1={y1} x2={x2} y2={y2} opacity={o} />
          ))}
        </g>
        <path d="M 1412 228 Q 1434 156 1492 130 L 1412 130 Z" fill="#c2d8cf" opacity="0.12" />
        <rect x="1412" y="130" width="160" height="312" fill="url(#paper-fibers)" opacity="0.55" />
      </g>
      <g filter="url(#ink-soft)">
        <path d="M 1368 106 C 1404 138 1414 190 1398 244 C 1390 278 1392 310 1404 340 C 1380 318 1370 282 1378 246 C 1388 198 1384 148 1368 106 Z" fill="#523533" stroke="#071316" strokeWidth="3.5" />
        <path d="M 1384 120 C 1400 162 1398 206 1390 254 M 1390 292 C 1390 318 1396 338 1406 354" fill="none" stroke="#8d6052" strokeWidth="2.4" opacity="0.56" />
        <path d="M 1374 252 Q 1392 262 1410 252" fill="none" stroke="#c39e5d" strokeWidth="4" strokeLinecap="round" />
        <circle cx="1384" cy="260" r="6" fill="#c39e5d" stroke="#071316" strokeWidth="2.4" />
        <path d="M 1386 276 Q 1380 308 1394 336" fill="none" stroke="#071316" strokeWidth="2.2" opacity="0.68" />
      </g>

      {/* Leftmost doorway back to the lobby */}
      <g filter="url(#ink-rough)">
        <path d="M 0 930 V 692 H 138 V 930 Z" fill="#392e26" stroke="#071316" strokeWidth="5.5" />
        <rect x="0" y="672" width="150" height="26" rx="2" fill="#4b392c" stroke="#071316" strokeWidth="5" />
        <path d="M 6 678 H 142" fill="none" stroke="#a48a61" strokeWidth="2.2" opacity="0.52" />
        <rect x="20" y="706" width="102" height="228" fill="url(#counterExitLight)" stroke="#071316" strokeWidth="4.5" />
        <path d="M 22 930 V 706 H 42 V 924 Z" fill="#2a4b48" stroke="#071316" strokeWidth="4" />
        <rect x="40" y="758" width="30" height="76" fill="#1c3d3d" stroke="#071316" strokeWidth="3" />
        <rect x="40" y="850" width="30" height="58" fill="#1c3d3d" stroke="#071316" strokeWidth="3" />
        <path d="M 40 824 Q 54 814 74 820" fill="none" stroke="#c3a269" strokeWidth="4" strokeLinecap="round" />
        <circle cx="46" cy="824" r="5" fill="#d3b576" stroke="#071316" strokeWidth="2.2" />
        <path d="M 70 716 H 116 V 762 H 70 Z" fill="#325b58" stroke="#071316" strokeWidth="3" />
        <path d="M 70 764 V 928 H 116 V 778 H 70 Z" fill="#2c5754" stroke="#071316" strokeWidth="3" opacity="0.8" />
        <path d="M 66 850 H 136 M 66 864 H 140 M 72 896 H 144 M 84 850 L 68 932 M 118 850 L 114 932" fill="none" stroke="#071316" strokeWidth="3" opacity="0.64" />
        <path d="M 86 790 H 108 V 848 H 86 Z" fill="#17393c" stroke="#071316" strokeWidth="3" />
        <path d="M 90 798 H 104 M 90 808 H 102 M 90 818 H 106 M 90 828 H 100" stroke="#7da098" strokeWidth="2" opacity="0.55" />
        <path d="M 82 792 Q 97 764 116 792" fill="none" stroke="#d9ad65" strokeWidth="3.2" opacity="0.8" />
        <path d="M 0 928 H 140 V 946 H 0 Z" fill="#2e4b4a" stroke="#071316" strokeWidth="4.5" />
        <path d="M 100 942 L 160 942 L 204 1000 H 54 Z" fill="#9bc6bf" opacity="0.13" />
      </g>
      <text x="68" y="698" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="17" fontWeight="700" letterSpacing="3" fill="#d6b77f">大厅</text>

      {/* Chen laoshi, seated upright behind the lamp */}
      <g filter="url(#ink-soft)">
        <ellipse cx="1242" cy="724" rx="176" ry="45" fill="#041012" opacity="0.36" />
        <path d="M 1124 580 C 1128 546 1152 524 1192 512 L 1214 498 L 1240 546 L 1268 498 L 1288 512 C 1332 524 1352 548 1360 578 L 1378 762 L 1100 774 Z" fill="url(#counterCoat)" stroke="#071316" strokeWidth="5" />
        <path d="M 1206 500 L 1194 544 L 1220 576 L 1240 548 Z" fill="#254650" stroke="#071316" strokeWidth="3.5" />
        <path d="M 1272 500 L 1286 544 L 1260 576 L 1240 548 Z" fill="#1d3c46" stroke="#071316" strokeWidth="3.5" />
        <path d="M 1206 500 L 1240 548 L 1268 498 L 1282 508 L 1240 564 L 1198 509 Z" fill="#d9cfb9" stroke="#071316" strokeWidth="3" />
        <path d="M 1234 520 H 1246 L 1249 560 L 1240 574 L 1232 560 Z" fill="#294446" stroke="#071316" strokeWidth="2.6" />
        <path d="M 1240 576 V 736" fill="none" stroke="#071316" strokeWidth="3" opacity="0.82" />
        <g fill="#b19460" stroke="#071316" strokeWidth="2.4">
          <circle cx="1240" cy="592" r="5.5" /><circle cx="1240" cy="630" r="5.5" />
          <circle cx="1240" cy="668" r="5.5" /><circle cx="1240" cy="706" r="5.5" />
        </g>
        <path d="M 1284 584 H 1328 V 608 H 1284 Z" fill="#17323b" stroke="#071316" strokeWidth="2.8" />
        <path d="M 1288 586 H 1324" fill="none" stroke="#68847e" strokeWidth="1.6" opacity="0.5" />
        <path d="M 1314 584 V 566 H 1320 V 584" fill="#c5a66c" stroke="#071316" strokeWidth="2.2" />
        <path d="M 1344 544 Q 1356 568 1360 604 M 1140 552 Q 1132 592 1126 632" fill="none" stroke="#5c7e7c" strokeWidth="2.4" opacity="0.36" />
        <path d="M 1348 552 Q 1360 574 1362 598" fill="none" stroke="#e2b675" strokeWidth="2.8" opacity="0.42" />
        <path d="M 1222 470 L 1224 508 L 1258 508 L 1258 468 Z" fill="#9f866e" stroke="#071316" strokeWidth="3.4" />
        <path d="M 1226 482 Q 1240 494 1254 482" fill="none" stroke="#6f5c4a" strokeWidth="3" opacity="0.55" />
        {/* hair, head, ear */}
        <path d="M 1194 411 C 1188 392 1196 366 1218 355 C 1242 344 1270 348 1286 366 C 1294 378 1294 398 1283 414 C 1278 397 1266 385 1248 381 C 1232 379 1214 388 1206 404 Z" fill="#172a2e" stroke="#071316" strokeWidth="4.2" />
        <path d="M 1280 414 C 1292 410 1296 428 1288 442 C 1284 448 1278 446 1278 440" fill="#b38e71" stroke="#071316" strokeWidth="3.4" />
        <path d="M 1284 420 Q 1290 428 1284 436" fill="none" stroke="#755f50" strokeWidth="2" opacity="0.7" />
        <path d="M 1202 404 C 1202 378 1218 365 1240 364 C 1262 365 1278 378 1280 402 C 1283 426 1278 448 1268 463 C 1260 477 1249 488 1238 487 C 1228 486 1216 476 1209 463 C 1201 446 1200 426 1202 404 Z" fill="#c7a483" stroke="#071316" strokeWidth="4.3" />
        <path d="M 1279 401 C 1282 425 1276 447 1267 462 C 1258 475 1249 485 1238 485 L 1238 468 Q 1258 456 1265 432 Q 1268 414 1266 399 Z" fill="#a5856c" opacity="0.5" />
        <path d="M 1224 398 Q 1252 386 1276 398 Q 1260 381 1240 383 Q 1228 386 1224 398 Z" fill="#223b3d" opacity="0.74" />
        <path d="M 1204 400 Q 1220 368 1252 360 M 1234 357 Q 1264 358 1284 384 M 1216 382 Q 1238 362 1270 368" fill="none" stroke="#65837d" strokeWidth="2.4" strokeLinecap="round" opacity="0.52" />
        <path d="M 1208 388 Q 1214 368 1238 356" fill="none" stroke="#879f95" strokeWidth="2.2" strokeLinecap="round" opacity="0.46" />
        <path d="M 1209 409 Q 1219 402 1229 407 M 1250 408 Q 1261 401 1272 408" fill="none" stroke="#263535" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M 1209 425 Q 1220 417 1230 424 M 1250 424 Q 1260 417 1271 425" fill="none" stroke="#1c2a2a" strokeWidth="2.7" strokeLinecap="round" />
        <path d="M 1216 424 Q 1222 421 1225 425 Q 1221 428 1216 424 Z M 1255 425 Q 1261 421 1267 425 Q 1262 429 1255 425 Z" fill="#e9dfca" stroke="#172727" strokeWidth="2" />
        <circle cx="1259" cy="425" r="3.5" fill="#263738" /><circle cx="1219" cy="425" r="3.2" fill="#263738" />
        <circle cx="1260" cy="424" r="1.1" fill="#f6edd5" />
        <path d="M 1254 435 Q 1263 439 1270 435 M 1255 443 Q 1262 446 1268 443" fill="none" stroke="#7a614f" strokeWidth="1.8" opacity="0.58" strokeLinecap="round" />
        <path d="M 1240 423 C 1240 433 1238 443 1235 450 Q 1241 455 1250 451" fill="none" stroke="#655140" strokeWidth="2.7" strokeLinecap="round" />
        <path d="M 1241 432 Q 1242 440 1245 446" fill="none" stroke="#e4c8a5" strokeWidth="1.6" opacity="0.5" />
        <path d="M 1234 466 Q 1246 463 1260 467 Q 1248 471 1234 466 Z" fill="#7d5549" opacity="0.62" />
        <path d="M 1237 467 Q 1247 469 1258 466" fill="none" stroke="#583f37" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 1243 476 Q 1249 477 1254 475 M 1250 455 Q 1254 462 1250 464" fill="none" stroke="#715b49" strokeWidth="1.8" opacity="0.6" strokeLinecap="round" />
        {/* thin-framed glasses */}
        <rect x="1207" y="413" width="27" height="22" rx="6" fill="#cae0da" fillOpacity="0.14" stroke="#1c2a2a" strokeWidth="3" />
        <rect x="1247" y="413" width="28" height="22" rx="6" fill="#cae0da" fillOpacity="0.16" stroke="#1c2a2a" strokeWidth="3" />
        <path d="M 1234 421 Q 1240 417 1247 421 M 1275 421 L 1282 418 M 1207 421 L 1199 418" fill="none" stroke="#1c2a2a" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M 1250 415 L 1258 415 L 1253 432 L 1248 432 Z" fill="#ffe3a7" opacity="0.68" />
        <path d="M 1265 414 L 1272 416 L 1268 432 L 1264 431 Z" fill="#d6ebe4" opacity="0.5" />
        <path d="M 1211 423 L 1218 415" fill="none" stroke="#f1dfbb" strokeWidth="2" opacity="0.5" />
      </g>

      {/* desk apron and thick wooden top */}
      <g filter="url(#ink-rough)">
        <path d="M 120 922 H 1600 V 1000 H 120 Z" fill="#18292b" stroke="#071316" strokeWidth="5" />
        <path d="M 128 932 H 1592" fill="none" stroke="#816e54" strokeWidth="2.4" opacity="0.48" />
        {[[152, 354], [394, 672], [712, 988], [1028, 1300], [1340, 1582]].map(([x1, x2], i) => (
          <g key={`counter-apron-${i}`}>
            <rect x={x1} y="948" width={x2 - x1} height="44" rx="2" fill="#1e3536" stroke="#071316" strokeWidth="4" />
            <path d={`M ${x1 + 9} 954 H ${x2 - 9} M ${x1 + 7} 959 V 985`} fill="none" stroke="#6f877d" strokeWidth="2" opacity="0.34" />
            {i === 1 || i === 3 ? (
              <g>
                <rect x={(x1 + x2) / 2 - 20} y="958" width="40" height="15" rx="7" fill="#a48556" stroke="#071316" strokeWidth="3" />
                <circle cx={(x1 + x2) / 2 - 12} cy="965.5" r="2.4" fill="#ffdfa0" opacity="0.7" />
              </g>
            ) : null}
          </g>
        ))}
        <path d="M 134 686 C 300 660 470 646 650 650 C 820 654 958 658 1076 678 C 1210 700 1360 728 1600 716 L 1600 922 C 1360 926 1120 926 900 924 C 650 922 380 922 142 930 Z" fill="url(#counterDesk)" stroke="#071316" strokeWidth="5.5" />
        <path d="M 134 686 C 300 660 470 646 650 650 C 820 654 958 658 1076 678 C 1210 700 1360 728 1600 716" fill="none" stroke="#d0b689" strokeWidth="2.6" opacity="0.62" />
        <path d="M 140 691 C 302 665 472 652 650 655 C 822 660 958 663 1076 683" fill="none" stroke="#6e5a44" strokeWidth="2" opacity="0.72" />
        <path d="M 144 922 C 400 914 662 917 906 920 C 1130 923 1370 922 1600 916" fill="none" stroke="#071316" strokeWidth="5" />
        <path d="M 146 916 C 402 908 662 911 906 914 C 1130 917 1370 916 1598 910" fill="none" stroke="#a38a62" strokeWidth="2.2" opacity="0.45" />
        <path d="M 134 686 L 144 926" fill="none" stroke="#b0966e" strokeWidth="2.5" opacity="0.5" />
      </g>
      <rect x="190" y="676" width="1360" height="242" fill="url(#counterDeskGrain)" opacity="0.74" />
      <g fill="none" strokeLinecap="round" opacity="0.45">
        <path d="M 170 704 C 280 690 410 680 544 676 M 700 700 C 820 700 940 714 1040 726 M 1114 760 C 1230 768 1390 788 1538 776" stroke="#bc9f73" strokeWidth="2" />
        <path d="M 180 882 C 342 888 512 884 670 888 M 1040 872 C 1190 884 1330 882 1514 890" stroke="#162a2c" strokeWidth="2.4" />
        <path d="M 188 744 q 16 -14 31 0 q -15 13 -31 0 M 1448 722 q 21 -12 39 2 q -20 11 -39 -2" stroke="#b39464" strokeWidth="2.2" />
      </g>

      {/* green leather desk blotter */}
      <g filter="url(#ink-soft)">
        <path d="M 330 704 L 1008 690 L 1094 878 L 292 894 Z" fill="#071316" opacity="0.46" transform="translate(5 8)" />
        <path d="M 330 704 L 1008 690 L 1094 878 L 292 894 Z" fill="#21453e" stroke="#0c2525" strokeWidth="5" />
        <path d="M 348 716 L 994 702 L 1070 868 L 314 882 Z" fill="#294f46" stroke="#b49a61" strokeWidth="2.3" strokeDasharray="8 5" opacity="0.86" />
        <path d="M 360 724 L 986 711" fill="none" stroke="#7da48f" strokeWidth="2" opacity="0.28" />
        <path d="M 386 746 C 520 734 716 744 894 738 M 376 842 C 562 834 760 848 988 834" fill="none" stroke="#163b36" strokeWidth="3" opacity="0.48" />
        <path d="M 660 738 C 690 732 720 756 690 774 C 666 790 640 766 660 738 Z" fill="#163a36" opacity="0.42" />
        <path d="M 900 832 q 22 -10 36 4 q -16 12 -36 -4 Z M 470 812 q 16 -8 30 2 q -14 10 -30 -2 Z" fill="#142f2e" opacity="0.5" />
        <path d="M 336 712 L 350 710 L 322 878 L 300 886 Z M 995 698 L 1010 698 L 1088 870 L 1072 878 Z" fill="#bb9c64" opacity="0.38" />
      </g>

      {/* warm lamp pool, beam and the green-shaded lamp */}
      <ellipse cx="1118" cy="592" rx="354" ry="322" fill="url(#counterLampGlow)" opacity="0.82" />
      <path d="M 1012 592 Q 1124 624 1236 596 L 1060 930 L 240 930 Z" fill="url(#counterLampBeam)" opacity="0.58" />
      <g filter="url(#ink-soft)">
        <ellipse cx="1117" cy="707" rx="68" ry="17" fill="#061214" opacity="0.5" />
        <ellipse cx="1112" cy="700" rx="58" ry="15" fill="#947549" stroke="#071316" strokeWidth="4.5" />
        <ellipse cx="1112" cy="694" rx="46" ry="10" fill="#b79761" stroke="#071316" strokeWidth="3" />
        <path d="M 1097 699 L 1105 612 H 1119 L 1127 699 Z" fill="#ab8a56" stroke="#071316" strokeWidth="3.8" />
        <path d="M 1106 693 L 1110 622 H 1114 L 1118 693 Z" fill="#e0be7e" opacity="0.5" />
        <circle cx="1112" cy="642" r="9" fill="#bc9a61" stroke="#071316" strokeWidth="3" />
        <path d="M 1088 702 Q 1112 711 1136 701" fill="none" stroke="#f0ce8c" strokeWidth="2.2" opacity="0.62" />
        <path d="M 1138 698 Q 1150 704 1160 696" fill="none" stroke="#c7a873" strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <g filter="url(#ink-soft)">
        <path d="M 1008 518 C 1018 464 1080 426 1146 416 C 1196 410 1232 418 1240 432 C 1238 478 1237 536 1235 584 Q 1124 612 1012 580 C 1000 556 1002 536 1008 518 Z" fill="url(#counterLampShade)" stroke="#071316" strokeWidth="5" />
        <path d="M 1008 518 C 1018 464 1080 426 1146 416 C 1196 410 1232 418 1240 432 C 1238 478 1237 536 1235 584 Q 1124 612 1012 580 C 1000 556 1002 536 1008 518 Z" fill="url(#hatch-lines)" opacity="0.28" />
        <path d="M 1032 530 C 1048 478 1098 443 1164 432" fill="none" stroke="#8bb49d" strokeWidth="4" strokeLinecap="round" opacity="0.42" />
        <path d="M 1050 542 C 1060 508 1090 480 1128 461" fill="none" stroke="#c5d8c2" strokeWidth="2" strokeLinecap="round" opacity="0.38" />
        <path d="M 1200 458 C 1216 494 1220 542 1218 580" fill="none" stroke="#113a34" strokeWidth="3" opacity="0.58" />
        <path d="M 1030 550 C 1036 570 1034 580 1048 588" fill="none" stroke="#143a34" strokeWidth="2.6" opacity="0.52" />
        <ellipse cx="1156" cy="412" rx="12" ry="6" fill="#b69761" stroke="#071316" strokeWidth="3" />
        <path d="M 1156 406 V 397" fill="none" stroke="#071316" strokeWidth="6" strokeLinecap="round" />
        <path d="M 1054 608 Q 1126 630 1202 610" fill="none" stroke="#ffe4a3" strokeWidth="5" strokeLinecap="round" opacity="0.36" filter="url(#mid-blur)" />
      </g>
      <g filter="url(#ink-small)">
        <path d="M 1012 580 Q 1124 612 1235 584 L 1230 600 Q 1124 628 1018 596 Z" fill="url(#counterLampRim)" stroke="#071316" strokeWidth="4" />
        <path d="M 1020 584 Q 1124 613 1228 589" fill="none" stroke="#fff1bf" strokeWidth="2.4" strokeLinecap="round" opacity="0.86" />
        <g fill="#d0a35b" stroke="#071316" strokeWidth="1.3">
          {COUNTER_BEADS.map((b, i) => (
            <circle key={`counter-bead-${i}`} cx={b.x} cy={b.y + 2} r="2.8" />
          ))}
        </g>
        <path d="M 1064 610 Q 1124 625 1182 610" fill="none" stroke="#ffe3a0" strokeWidth="3" opacity="0.65" />
      </g>

      {/* Chen's right forearm and hand resting on the desk */}
      <g filter="url(#ink-soft)">
        <path d="M 1338 566 C 1372 594 1394 652 1378 700 C 1362 730 1322 744 1290 752 L 1266 732 C 1302 714 1324 688 1320 654 C 1318 620 1308 588 1300 566 Z" fill="#2e4443" stroke="#071316" strokeWidth="4.6" />
        <path d="M 1342 582 C 1366 616 1376 656 1362 690" fill="none" stroke="#6f8d84" strokeWidth="2.6" opacity="0.4" strokeLinecap="round" />
        <path d="M 1318 670 Q 1344 692 1332 716" fill="none" stroke="#071316" strokeWidth="2.8" opacity="0.55" strokeLinecap="round" />
        <path d="M 1290 752 L 1266 732 L 1272 720 L 1298 738 Z" fill="#d5c7ae" stroke="#071316" strokeWidth="3.5" />
        <path d="M 1271 721 Q 1254 718 1242 724 L 1212 738 Q 1202 743 1206 752 Q 1211 760 1224 756 L 1246 748 Q 1245 760 1253 762 Q 1267 762 1280 752 L 1295 742 Z" fill="#c2a080" stroke="#071316" strokeWidth="3.6" />
        <path d="M 1224 742 L 1248 732 M 1220 750 L 1244 740 M 1248 746 Q 1258 744 1270 738" fill="none" stroke="#7e6450" strokeWidth="2.2" strokeLinecap="round" opacity="0.8" />
        <circle cx="1213" cy="748" r="3" fill="#dcc3a3" opacity="0.7" />
        <path d="M 1274 724 Q 1268 738 1258 744" fill="none" stroke="#ead2ae" strokeWidth="2" opacity="0.5" />
      </g>

      {/* slips (hidden after the player takes them) */}
      {!tookSlip && (
        <g>
          <g filter="url(#ink-soft)">
            <g transform="translate(233 745) rotate(-4.5)">
              <ellipse cx="3" cy="8" rx="80" ry="43" fill="#061214" opacity="0.42" />
              <rect x="-61" y="-33" width="130" height="78" rx="2" fill="#c8b18a" stroke="#4b4235" strokeWidth="2.6" />
              <rect x="-68" y="-41" width="132" height="78" rx="2" fill="#e8d7b5" stroke="#4b4235" strokeWidth="3" />
              <g clipPath="url(#counterSlipsClip)">
                <rect x="-68" y="-41" width="132" height="78" fill="url(#paper-fibers)" opacity="0.7" />
                <path d="M -68 -22 H 64" fill="none" stroke="#a04b41" strokeWidth="2.2" opacity="0.76" />
                <path d="M -56 3 H -6 M -56 22 H 2 M 18 3 H 54 M 18 22 H 54 M 18 34 H 48" fill="none" stroke="#7b6b53" strokeWidth="1.6" opacity="0.62" strokeDasharray="3 3" />
                <path d="M -56 -12 H -14" fill="none" stroke="#7b6b53" strokeWidth="1.4" opacity="0.5" />
                <path d="M 40 23 Q 34 16 34 10 Q 34 6 37 6 Q 40 6 41 10 Q 44 5 47 7 Q 49 11 40 23 Z" fill="#b85a4c" opacity="0.4" />
              </g>
              <path d="M 53 36 Q 64 31 64 22 L 64 37 Z" fill="#b7a079" stroke="#4b4235" strokeWidth="2" />
              <path d="M -46 -45 Q -38 -52 -26 -49" fill="none" stroke="#b1925d" strokeWidth="4.2" strokeLinecap="round" />
            </g>
          </g>
          <g transform="translate(233 745) rotate(-4.5)" fontFamily="KaiTi, STKaiti, serif" textAnchor="middle">
            <text x="-2" y="-27" fontFamily="KaiTi, STKaiti, serif" fontSize="19" fontWeight="700" letterSpacing="2" fill="#3a3026">借阅凭条</text>
            <text x="-37" y="10" fontFamily="KaiTi, STKaiti, serif" fontSize="11" fill="#5b4f3e">姓名</text>
            <text x="-37" y="29" fontFamily="KaiTi, STKaiti, serif" fontSize="11" fill="#5b4f3e">卷号</text>
            <text x="35" y="10" fontFamily="KaiTi, STKaiti, serif" fontSize="11" fill="#5b4f3e">日期</text>
            <text x="35" y="29" fontFamily="KaiTi, STKaiti, serif" fontSize="11" fill="#5b4f3e">备注</text>
            <text x="47" y="-28" fontFamily="KaiTi, STKaiti, serif" fontSize="11" fontWeight="700" fill="#9d4d43">零一一七</text>
          </g>
        </g>
      )}
      {tookSlip && (
        <g opacity="0.45">
          <path d="M 172 714 L 294 706 L 300 780 L 180 788 Z" fill="none" stroke="#0d2427" strokeWidth="3" strokeDasharray="5 7" />
        </g>
      )}

      {/* half pencil tied to a broken thread (hidden after the player takes it) */}
      {!tookPencil && (
        <g>
          <g transform="translate(391 741) rotate(-27)">
            <ellipse cx="1" cy="8" rx="64" ry="9" fill="#061214" opacity="0.46" />
            <path d="M 55 -2 C 74 -18 78 -4 68 3 C 61 8 69 20 81 15 C 89 11 86 1 78 -2" fill="none" stroke="#b8a17c" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M 48 -9 L 58 -6 L 53 0 L 60 5 L 50 9 L 44 5 L 47 -1 L 42 -5 Z" fill="#d9bd8e" stroke="#4b3d2d" strokeWidth="2.2" />
            <path d="M -39 -8 H 48 V 8 H -39 Z" fill="url(#counterPencil)" stroke="#3c2f24" strokeWidth="2.8" />
            <path d="M -39 -4 H 46 M -39 4 H 44" fill="none" stroke="#f2cf85" strokeWidth="1.3" opacity="0.55" />
            <path d="M 31 -8 V 8 M 35 -8 V 8" fill="none" stroke="#8c5936" strokeWidth="2.4" />
            <path d="M -39 -8 L -61 0 L -39 8 Z" fill="#e0c79b" stroke="#3c2f24" strokeWidth="2.8" />
            <path d="M -61 0 L -51 -3.5 L -51 3.5 Z" fill="#263131" stroke="#111b1b" strokeWidth="1.6" />
            <path d="M -48 -1.8 L -40 -4" fill="none" stroke="#fff2ca" strokeWidth="1.6" opacity="0.72" />
            <path d="M 38 -8 Q 39 -15 46 -14 M 42 8 Q 46 14 52 11" fill="none" stroke="#c0ad8b" strokeWidth="2.2" strokeLinecap="round" />
          </g>
          <path d="M 439 692 C 451 686 462 692 454 703 C 448 710 456 718 464 711" fill="none" stroke="#c0ab86" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}
      {tookPencil && (
        <g opacity="0.42">
          <path d="M 338 776 L 444 710" fill="none" stroke="#0e2729" strokeWidth="10" strokeLinecap="round" opacity="0.35" />
          <path d="M 444 706 C 458 702 464 712 454 720" fill="none" stroke="#b8a17c" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      )}

      {/* old brass bell */}
      <g filter="url(#ink-soft)">
        <ellipse cx="544" cy="703" rx="63" ry="17" fill="#071416" opacity="0.46" />
        <ellipse cx="536" cy="696" rx="55" ry="14" fill="#3d2e25" stroke="#071316" strokeWidth="4.5" />
        <ellipse cx="536" cy="691" rx="50" ry="12" fill="#98794c" stroke="#071316" strokeWidth="3.4" />
        <path d="M 492 688 C 496 648 510 612 534 601 C 558 612 574 648 580 688 Q 536 704 492 688 Z" fill="url(#counterBellBrass)" stroke="#071316" strokeWidth="4.6" />
        <path d="M 502 680 C 506 648 518 622 534 610" fill="none" stroke="#ffe6a9" strokeWidth="3.8" strokeLinecap="round" opacity="0.67" />
        <path d="M 512 646 Q 520 626 536 616" fill="none" stroke="#fff3cf" strokeWidth="2.1" strokeLinecap="round" opacity="0.64" />
        <path d="M 562 630 Q 574 652 576 678" fill="none" stroke="#3f5547" strokeWidth="3" strokeLinecap="round" opacity="0.58" />
        <path d="M 520 674 Q 538 684 558 674 M 504 686 Q 538 697 574 685" fill="none" stroke="#514331" strokeWidth="2.2" opacity="0.72" />
        <path d="M 492 687 Q 536 702 580 687" fill="none" stroke="#071316" strokeWidth="3.8" />
        <ellipse cx="536" cy="601" rx="9" ry="5" fill="#b39360" stroke="#071316" strokeWidth="3.2" />
        <path d="M 536 597 V 589" fill="none" stroke="#071316" strokeWidth="6" strokeLinecap="round" />
        <path d="M 536 588 V 582" fill="none" stroke="#d2b171" strokeWidth="3.2" strokeLinecap="round" />
        <g fill="#568272" opacity="0.78">
          <path d="M 498 666 C 505 660 511 666 508 674 C 502 676 498 672 498 666 Z" />
          <path d="M 572 662 C 566 657 560 662 562 669 C 568 674 573 670 572 662 Z" />
          <circle cx="510" cy="688" r="3.3" /><circle cx="560" cy="689" r="2.6" /><circle cx="539" cy="628" r="2" />
        </g>
        <path d="M 535 624 L 540 636 L 534 646 L 543 652" fill="none" stroke="#453d2e" strokeWidth="1.8" opacity="0.74" strokeLinecap="round" />
        <path d="M 541 656 L 554 648 M 547 660 L 566 666" stroke="#5a4b35" strokeWidth="1.4" opacity="0.6" />
      </g>

      {/* ink bottle, pen and index card on the blotter */}
      <g filter="url(#ink-soft)">
        <ellipse cx="759" cy="784" rx="34" ry="9" fill="#061214" opacity="0.46" />
        <path d="M 734 724 Q 732 712 746 708 H 768 Q 782 712 780 724 V 774 Q 757 786 734 774 Z" fill="#163d43" stroke="#071316" strokeWidth="4" />
        <path d="M 739 748 Q 757 756 776 748 V 770 Q 757 779 739 770 Z" fill="#0a1c21" opacity="0.86" />
        <rect x="744" y="704" width="26" height="14" rx="3" fill="#b59760" stroke="#071316" strokeWidth="3.2" />
        <rect x="750" y="692" width="14" height="13" rx="2" fill="#8f754c" stroke="#071316" strokeWidth="3" />
        <rect x="740" y="727" width="34" height="25" fill="#d4c099" stroke="#4a4134" strokeWidth="2" />
        <path d="M 746 735 H 768 M 746 741 H 764 M 746 746 H 760" fill="none" stroke="#6a5942" strokeWidth="1.5" opacity="0.7" />
        <path d="M 739 727 Q 738 748 742 767" fill="none" stroke="#8eb4aa" strokeWidth="2.4" strokeLinecap="round" opacity="0.52" />
        <ellipse cx="764" cy="792" rx="18" ry="4" fill="#0b2225" opacity="0.56" />
        <circle cx="794" cy="770" r="3.5" fill="#0a1b1e" opacity="0.56" />
        <path d="M 804 766 L 892 727 L 906 726 L 902 737 L 814 778 L 798 781 L 800 772 Z" fill="#253b3c" stroke="#071316" strokeWidth="3.4" />
        <path d="M 808 767 L 890 731" fill="none" stroke="#7ea198" strokeWidth="1.8" opacity="0.54" />
        <path d="M 804 767 L 812 778" fill="none" stroke="#c4a267" strokeWidth="3.2" />
        <path d="M 901 727 L 908 724 L 905 735 Z" fill="#d6b271" stroke="#071316" strokeWidth="2" />
        <path d="M 884 732 L 892 735" fill="none" stroke="#c5a368" strokeWidth="2.8" />
        <g transform="translate(925 815) rotate(7)">
          <rect x="-47" y="-27" width="94" height="54" rx="2" fill="#061214" opacity="0.4" transform="translate(4 5)" />
          <rect x="-47" y="-27" width="94" height="54" rx="2" fill="#dfcda7" stroke="#4a4234" strokeWidth="2.6" />
          <path d="M -36 -13 H 24 M -36 -3 H 34 M -36 7 H 18 M -36 17 H 28" fill="none" stroke="#76664e" strokeWidth="1.6" opacity="0.64" strokeDasharray="4 3" />
          <text x="26" y="18" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="15" fontWeight="700" fill="#8d443b">117</text>
        </g>
      </g>

      {/* open circulation register on the right */}
      <g filter="url(#ink-soft)">
        <path d="M 1312 776 L 1402 780 L 1402 884 L 1310 880 Z" fill="#3b2e27" stroke="#071316" strokeWidth="4.5" />
        <path d="M 1402 780 L 1492 768 L 1516 870 L 1402 884 Z" fill="#3b2e27" stroke="#071316" strokeWidth="4.5" />
        <path d="M 1318 768 L 1406 782 L 1404 884 L 1310 866 Z" fill="#d9c69e" stroke="#3c362a" strokeWidth="3" />
        <path d="M 1406 782 L 1488 764 L 1514 862 L 1404 884 Z" fill="#e7d4ad" stroke="#3c362a" strokeWidth="3" />
        <path d="M 1406 782 V 884" fill="none" stroke="#7b684e" strokeWidth="4" />
        <path d="M 1326 780 L 1398 790 M 1326 872 L 1396 878" fill="none" stroke="#8b7658" strokeWidth="2" opacity="0.72" />
        <path d="M 1416 786 L 1484 772 M 1414 876 L 1502 862" fill="none" stroke="#8b7658" strokeWidth="2" opacity="0.72" />
        <g fill="none" stroke="#6b5c47" strokeWidth="1.5" opacity="0.72">
          <path d="M 1326 800 H 1392 M 1326 812 H 1386 M 1326 824 H 1394 M 1326 836 H 1382 M 1326 848 H 1390 M 1326 860 H 1372" />
          <path d="M 1422 794 H 1472 M 1424 806 H 1478 M 1426 818 H 1470 M 1428 830 H 1480 M 1430 842 H 1474 M 1432 854 H 1486" />
        </g>
        <path d="M 1350 838 L 1378 840 L 1376 860 L 1348 858 Z" fill="#b85a4c" opacity="0.46" />
        <path d="M 1460 852 L 1488 848 M 1462 858 L 1484 854" fill="none" stroke="#a14e43" strokeWidth="2.4" opacity="0.7" />
        <path d="M 1430 790 L 1490 782 L 1500 812 L 1440 820 Z" fill="#ffe7ab" opacity="0.17" />
        <path d="M 1338 750 L 1468 742" fill="none" stroke="#bf9a5d" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M 1468 736 Q 1492 720 1504 742 L 1510 764 Q 1508 778 1490 778 L 1460 772 Z" fill="#b69760" stroke="#071316" strokeWidth="3" />
        <circle cx="1500" cy="764" r="3" fill="#5a4b34" opacity="0.6" />
      </g>
      <text x="1362" y="808" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="13" fontWeight="700" letterSpacing="1" fill="#4a3d2c">借阅登记</text>
      <text x="1454" y="801" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="11" letterSpacing="1" fill="#5b4d3b">十一月七日</text>

      {/* soft dust, warm haze and final paper texture */}
      <ellipse cx="914" cy="592" rx="480" ry="280" fill="url(#counterLampGlow)" opacity="0.18" pointerEvents="none" />
      <g fill="#ffe4a8" opacity="0.55">
        <circle cx="942" cy="516" r="2" /><circle cx="988" cy="464" r="1.4" /><circle cx="856" cy="484" r="1.6" />
        <circle cx="764" cy="542" r="1.4" /><circle cx="1284" cy="486" r="1.5" /><circle cx="1172" cy="516" r="1.5" />
        <circle cx="1048" cy="676" r="1.4" /><circle cx="834" cy="654" r="1.5" />
      </g>
      <g fill="#d7e6de" opacity="0.44">
        <circle cx="1432" cy="492" r="1.5" /><circle cx="1362" cy="464" r="1.2" /><circle cx="1518" cy="526" r="1.3" />
      </g>
      <rect width="1600" height="1000" fill="url(#paper-fibers)" opacity="0.9" pointerEvents="none" />
      <rect x="0" y="0" width="1600" height="1000" fill="url(#hatch-dark)" opacity="0.28" pointerEvents="none" />
      <rect width="1600" height="1000" fill="url(#bottom-shade)" opacity="0.46" pointerEvents="none" />
      <rect width="1600" height="1000" fill="url(#vignette)" pointerEvents="none" />
    </svg>
  );
}
