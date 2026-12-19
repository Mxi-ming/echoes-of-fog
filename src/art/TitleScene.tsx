/**
 * 《雾屿回声》标题画。
 * 左 35% 留给标题与菜单：只有深青雨雾、水痕与很轻的云气。
 * 右 60% 是雾里的旧图书馆：钟楼、湿黑铁门、石柱、一盏暖门灯，以及挂在门上的旧信。
 * 全部为本文件内联 SVG，不依赖外部资源。
 */

const titleRainFine: ReadonlyArray<readonly [number, number, number, number]> = [
  [58, 42, 45, 82], [112, 160, 101, 190], [176, 92, 167, 117], [231, 246, 219, 286],
  [288, 64, 277, 99], [332, 360, 319, 406], [389, 186, 379, 219], [433, 55, 421, 92],
  [488, 302, 472, 352], [526, 137, 518, 164], [572, 405, 560, 441], [612, 88, 601, 124],
  [656, 260, 646, 292], [697, 170, 685, 208], [734, 64, 723, 101], [768, 320, 756, 359],
  [806, 112, 796, 142], [842, 242, 830, 279], [878, 46, 867, 84], [912, 188, 899, 228],
  [948, 314, 936, 351], [982, 92, 971, 128], [1018, 252, 1006, 288], [1052, 148, 1040, 186],
  [1086, 70, 1076, 103], [1124, 228, 1112, 266], [1158, 114, 1146, 152], [1196, 44, 1185, 81],
  [1232, 180, 1221, 214], [1268, 300, 1254, 342], [1304, 86, 1294, 120], [1342, 214, 1331, 250],
  [1378, 132, 1367, 165], [1414, 52, 1402, 91], [1450, 254, 1437, 294], [1486, 110, 1475, 144],
  [1524, 194, 1512, 231], [1562, 66, 1550, 105], [1590, 304, 1576, 349],
];

const titleRainMid: ReadonlyArray<readonly [number, number, number, number]> = [
  [76, 240, 56, 294], [168, 462, 148, 516], [264, 118, 246, 168], [348, 570, 330, 616],
  [446, 250, 424, 308], [514, 680, 490, 744], [604, 330, 588, 370], [666, 562, 644, 619],
  [712, 214, 690, 270], [764, 652, 744, 704], [812, 184, 792, 236], [858, 474, 838, 525],
  [902, 286, 880, 343], [944, 710, 923, 764], [978, 140, 962, 179], [1026, 414, 1004, 468],
  [1076, 304, 1056, 355], [1118, 488, 1098, 539], [1152, 180, 1134, 228], [1196, 688, 1176, 742],
  [1238, 390, 1216, 446], [1286, 108, 1268, 153], [1332, 574, 1310, 628], [1374, 274, 1352, 328],
  [1422, 474, 1402, 526], [1466, 188, 1448, 234], [1508, 648, 1488, 700], [1552, 350, 1530, 404],
  [1584, 132, 1566, 180],
];

const titleRainHeavy: ReadonlyArray<readonly [number, number, number, number]> = [
  [36, 666, 12, 746], [126, 822, 108, 878], [216, 704, 192, 774], [322, 858, 302, 920],
  [418, 628, 397, 692], [534, 804, 510, 874], [628, 744, 609, 800], [708, 872, 684, 942],
  [772, 388, 749, 456], [832, 798, 810, 858], [894, 594, 872, 658], [952, 826, 932, 882],
  [1014, 696, 993, 754], [1084, 784, 1066, 834], [1148, 638, 1128, 696], [1212, 854, 1192, 912],
  [1276, 716, 1254, 780], [1344, 628, 1322, 694], [1406, 830, 1384, 894], [1476, 742, 1454, 808],
  [1532, 896, 1508, 960], [1582, 568, 1560, 628],
];

const titleGateBars: ReadonlyArray<{ x: number; top: number }> = [
  { x: 1038, top: 624.8 }, { x: 1058, top: 617.1 }, { x: 1078, top: 611.2 }, { x: 1098, top: 606.4 },
  { x: 1118, top: 602.1 }, { x: 1138, top: 599.1 }, { x: 1158, top: 597.2 }, { x: 1173, top: 596.3 },
  { x: 1189, top: 596.3 }, { x: 1208, top: 597.3 }, { x: 1228, top: 599.3 }, { x: 1248, top: 602.0 },
  { x: 1268, top: 605.5 }, { x: 1288, top: 610.2 }, { x: 1308, top: 616.6 }, { x: 1328, top: 623.5 },
];

export function TitleScene() {
  return (
    <svg
      className="title-scene-svg"
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      width="100%"
      height="100%"
    >
      <defs>
        <linearGradient id="titleSky" x1="0" y1="0" x2="0.14" y2="1">
          <stop offset="0" stopColor="#061319" />
          <stop offset="0.28" stopColor="#0c242c" />
          <stop offset="0.56" stopColor="#16343b" />
          <stop offset="0.8" stopColor="#2d5053" />
          <stop offset="1" stopColor="#0a1b20" />
        </linearGradient>
        <radialGradient id="titleHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#9bbcb3" stopOpacity="0.62" />
          <stop offset="0.34" stopColor="#618e88" stopOpacity="0.4" />
          <stop offset="0.68" stopColor="#2e575b" stopOpacity="0.19" />
          <stop offset="1" stopColor="#122c32" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="titleFogGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#9ab9ae" stopOpacity="0.28" />
          <stop offset="0.55" stopColor="#648e86" stopOpacity="0.13" />
          <stop offset="1" stopColor="#355d5e" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="titleRoof" x1="0.15" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#26474d" />
          <stop offset="0.36" stopColor="#132f37" />
          <stop offset="0.76" stopColor="#0b2028" />
          <stop offset="1" stopColor="#071519" />
        </linearGradient>
        <linearGradient id="titleTower" x1="0" y1="0" x2="1" y2="0.18">
          <stop offset="0" stopColor="#10272e" />
          <stop offset="0.44" stopColor="#224349" />
          <stop offset="0.72" stopColor="#18353b" />
          <stop offset="1" stopColor="#0a1e25" />
        </linearGradient>
        <linearGradient id="titleWall" x1="0" y1="0" x2="0.08" y2="1">
          <stop offset="0" stopColor="#1e3f42" />
          <stop offset="0.46" stopColor="#173438" />
          <stop offset="1" stopColor="#0d2329" />
        </linearGradient>
        <radialGradient id="titleClockFace" cx="42%" cy="38%" r="70%">
          <stop offset="0" stopColor="#dbd6b8" />
          <stop offset="0.5" stopColor="#aab9a7" />
          <stop offset="0.85" stopColor="#738d83" />
          <stop offset="1" stopColor="#496861" />
        </radialGradient>
        <linearGradient id="titlePillar" x1="0" y1="0" x2="1" y2="0.08">
          <stop offset="0" stopColor="#0a1c21" />
          <stop offset="0.32" stopColor="#2c4949" />
          <stop offset="0.62" stopColor="#1c373a" />
          <stop offset="0.88" stopColor="#12282e" />
          <stop offset="1" stopColor="#08171c" />
        </linearGradient>
        <linearGradient id="titlePillarRight" x1="0" y1="0" x2="1" y2="0.1">
          <stop offset="0" stopColor="#0b1e24" />
          <stop offset="0.34" stopColor="#294648" />
          <stop offset="0.7" stopColor="#19353a" />
          <stop offset="1" stopColor="#08191e" />
        </linearGradient>
        <linearGradient id="titleGround" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1c393d" />
          <stop offset="0.38" stopColor="#10272d" />
          <stop offset="0.76" stopColor="#0a1b21" />
          <stop offset="1" stopColor="#051015" />
        </linearGradient>
        <linearGradient id="titleMist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a1bdb3" stopOpacity="0" />
          <stop offset="0.38" stopColor="#8aada4" stopOpacity="0.28" />
          <stop offset="0.7" stopColor="#5b8782" stopOpacity="0.15" />
          <stop offset="1" stopColor="#a1bdb3" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="titleMistLeft" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#4e7879" stopOpacity="0.24" />
          <stop offset="0.55" stopColor="#3d6568" stopOpacity="0.12" />
          <stop offset="1" stopColor="#2a4f53" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="titleLampWarm" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fff1c8" stopOpacity="0.95" />
          <stop offset="0.14" stopColor="#ffd58b" stopOpacity="0.75" />
          <stop offset="0.36" stopColor="#e3a153" stopOpacity="0.32" />
          <stop offset="0.68" stopColor="#a86d3c" stopOpacity="0.1" />
          <stop offset="1" stopColor="#925c33" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="titleLampGlass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff5d3" />
          <stop offset="0.45" stopColor="#ffd180" />
          <stop offset="1" stopColor="#cf7e3b" />
        </linearGradient>
        <linearGradient id="titleLightCone" x1="0.35" y1="0" x2="0.55" y2="1">
          <stop offset="0" stopColor="#ffdc98" stopOpacity="0.4" />
          <stop offset="0.36" stopColor="#e8ae5f" stopOpacity="0.17" />
          <stop offset="0.76" stopColor="#d49754" stopOpacity="0.06" />
          <stop offset="1" stopColor="#e9ad59" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="titleEnvelope" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#fae7bb" />
          <stop offset="0.46" stopColor="#eac993" />
          <stop offset="1" stopColor="#c79c66" />
        </linearGradient>
        <radialGradient id="titlePuddle" cx="50%" cy="48%" r="52%">
          <stop offset="0" stopColor="#5c8c8d" stopOpacity="0.6" />
          <stop offset="0.5" stopColor="#234951" stopOpacity="0.46" />
          <stop offset="1" stopColor="#0b2028" stopOpacity="0.25" />
        </radialGradient>
        <linearGradient id="titleLeftShade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#041014" stopOpacity="0.56" />
          <stop offset="0.62" stopColor="#06151a" stopOpacity="0.44" />
          <stop offset="1" stopColor="#06151a" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="titleClockShadow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#031014" stopOpacity="0.64" />
          <stop offset="1" stopColor="#031014" stopOpacity="0" />
        </linearGradient>
        <pattern id="titleGrain" width="53" height="47" patternUnits="userSpaceOnUse">
          <circle cx="7" cy="11" r="0.8" fill="#e7d8b7" opacity="0.18" />
          <circle cx="28" cy="7" r="0.6" fill="#d5e4d5" opacity="0.14" />
          <circle cx="44" cy="27" r="1" fill="#e7d8b7" opacity="0.12" />
          <circle cx="17" cy="35" r="0.55" fill="#a6c9bf" opacity="0.16" />
          <path d="M34 39l5-2M9 24l4 1M45 8l-3 3" stroke="#d9d7be" strokeWidth="0.7" opacity="0.12" />
        </pattern>
        <pattern id="titleRainVeil" width="66" height="118" patternUnits="userSpaceOnUse" patternTransform="rotate(11)">
          <path d="M8 0V42M27 22V83M48 60V112M18 82V118" stroke="#a8c4bd" strokeWidth="0.9" opacity="0.16" />
        </pattern>
        <clipPath id="titleClockClip">
          <circle cx="1168" cy="326" r="47" />
        </clipPath>
        <clipPath id="titlePuddleClip">
          <path d="M842 929 C905 902 1008 893 1106 902 C1202 899 1304 916 1370 935 C1292 962 1184 975 1061 969 C962 969 888 953 842 929 Z" />
        </clipPath>
      </defs>

      {/* ── 夜空与很低的云气 ───────────────────────────── */}
      <rect width="1600" height="1000" fill="url(#titleSky)" />
      <ellipse cx="1180" cy="352" rx="560" ry="390" fill="url(#titleHalo)" />
      <g fill="#345c62" opacity="0.3" filter="url(#mid-blur)">
        <path d="M472 246 C610 196 760 228 878 206 C982 186 1094 162 1228 190 C1300 206 1402 222 1504 198 C1400 256 1242 276 1086 272 C876 268 682 305 524 296 Z" />
        <path d="M690 426 C827 372 957 394 1080 366 C1188 342 1300 348 1426 382 C1322 410 1216 415 1110 429 C960 451 824 442 690 464 Z" />
        <path d="M520 582 C666 531 782 542 906 510 C1032 478 1190 492 1318 470 C1214 526 1086 568 928 578 C792 588 636 602 520 618 Z" />
      </g>
      <g fill="#8baaa4" opacity="0.09" filter="url(#soft-blur)">
        <ellipse cx="430" cy="344" rx="238" ry="22" />
        <ellipse cx="250" cy="560" rx="194" ry="19" />
        <ellipse cx="518" cy="682" rx="210" ry="28" />
        <ellipse cx="1336" cy="142" rx="210" ry="18" />
      </g>
      <g filter="url(#wash-edge)" opacity="0.5">
        <path d="M60 172 C158 118 302 142 380 108 C438 84 510 112 584 142 C500 168 394 160 302 188 C214 208 124 206 60 172 Z" fill="#1d424c" />
        <path d="M800 88 C912 45 1024 58 1100 92 C1052 116 972 116 892 132 C842 140 806 120 800 88 Z" fill="#29515a" />
        <path d="M98 454 C182 422 296 438 364 470 C310 498 218 506 144 494 C116 488 96 476 98 454 Z" fill="#1b3e48" />
      </g>
      <path d="M0 0H1600V1000H0Z" fill="url(#titleRainVeil)" opacity="0.55" />

      {/* 极淡的远雨 */}
      <g stroke="#b4cdc5" strokeLinecap="round" fill="none">
        {titleRainFine.map(([x1, y1, x2, y2], i) => (
          <line
            key={`title-rain-fine-${i}`}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            strokeWidth={i % 4 === 0 ? 1.35 : 0.9}
            opacity={x1 < 560 ? 0.12 : 0.18 + (i % 4) * 0.04}
          />
        ))}
      </g>

      {/* ── 远处的旧馆轮廓，藏在雾里 ───────────────────── */}
      <g filter="url(#ink-rough)" opacity="0.8">
        <path
          d="M540 748 C580 716 594 692 620 680 L646 690 L682 644 L710 673 L738 658 L794 696 L836 684 L884 712 L922 686 L1000 712 L1068 688 L1114 698 L1192 668 L1286 691 L1368 672 L1430 690 L1520 676 L1600 690 L1600 814 L540 814 Z"
          fill="#0f282e"
        />
        <path d="M598 704 L634 622 L654 630 L656 690 Z" fill="#153138" />
        <path d="M638 692 L662 652 L686 660 L690 690 Z" fill="#112c33" />
        <path d="M1536 700 L1560 642 L1598 628 L1600 720 Z" fill="#0e252c" />
      </g>
      <ellipse cx="1136" cy="730" rx="472" ry="112" fill="url(#titleFogGlow)" filter="url(#mid-blur)" />
      <g opacity="0.4" filter="url(#soft-blur)" fill="none" stroke="#789b94">
        <path d="M620 676 C704 652 760 682 840 664 C932 646 1010 676 1098 660" strokeWidth="12" />
        <path d="M1244 688 C1340 668 1432 696 1548 672" strokeWidth="15" />
      </g>

      {/* ── 钟楼与旧图书馆主立面 ───────────────────────── */}
      <g filter="url(#ink-rough)" strokeLinejoin="round">
        {/* 尖顶与风向标 */}
        <g fill="none" stroke="#061216" strokeLinecap="round">
          <path d="M1167 19V61" strokeWidth="4.2" />
          <path d="M1148 37L1186 34M1179 28L1187 34L1178 40" strokeWidth="3" />
          <path d="M1167 24L1160 31L1167 29L1174 31Z" fill="#142e35" strokeWidth="2.2" />
          <path d="M1167 42L1147 47L1167 52L1187 47Z" fill="#1c3a3f" strokeWidth="2" />
        </g>
        <circle cx="1167" cy="57" r="5.3" fill="#2c4c4d" stroke="#051114" strokeWidth="2.4" />
        <path
          d="M1167 53 C1160 84 1151 106 1141 132 L1117 174 L1103 190 L1099 204 L1238 204 L1233 189 L1217 172 L1193 131 C1182 105 1175 81 1167 53 Z"
          fill="url(#titleRoof)"
          stroke="#051115"
          strokeWidth="4.6"
        />
        <g fill="none" stroke="#769793" strokeLinecap="round" opacity="0.38">
          <path d="M1154 113Q1167 122 1183 112" strokeWidth="1.8" />
          <path d="M1145 133Q1168 145 1192 132" strokeWidth="1.8" />
          <path d="M1135 152Q1169 167 1203 151" strokeWidth="1.9" />
          <path d="M1125 171Q1168 187 1214 171" strokeWidth="1.9" />
          <path d="M1114 188Q1169 201 1225 188" strokeWidth="1.7" />
          <path d="M1138 144L1124 179M1167 129L1167 197M1196 144L1213 178" strokeWidth="1.2" opacity="0.66" />
          <path d="M1162 69L1148 115" strokeWidth="2.4" opacity="0.75" />
        </g>
        <g fill="#061317" opacity="0.5">
          <path d="M1130 151l9 2l-3 9l-8-2zM1195 143l8-2l2 8l-8 3zM1152 177l10 3l-2 8l-10-3zM1176 88l7 1l-1 7l-7-1z" />
        </g>

        {/* 钟楼顶层檐口 */}
        <path d="M1096 200L1242 200L1248 211L1090 212Z" fill="#29494d" stroke="#051115" strokeWidth="4" />
        <path d="M1106 207L1234 207" fill="none" stroke="#6e918e" strokeWidth="1.7" opacity="0.45" />
        <path d="M1102 216H1238V388H1102Z" fill="url(#titleTower)" stroke="#051115" strokeWidth="4.5" />
        <path d="M1104 222V380M1236 222V380" fill="none" stroke="#416164" strokeWidth="2.3" opacity="0.55" />
        <path d="M1116 219V382" fill="none" stroke="#07181e" strokeWidth="6" opacity="0.5" />
        <path d="M1218 219V382" fill="none" stroke="#07181e" strokeWidth="6" opacity="0.45" />
        <g fill="#061418" stroke="#46686a" strokeWidth="2">
          <path d="M1152 287V247Q1152 231 1170 223Q1188 231 1188 247V287Z" />
          <path d="M1160 285V250M1170 285V230M1180 285V250" fill="none" stroke="#38585b" strokeWidth="1.8" />
          <path d="M1127 266V246Q1127 239 1134 236Q1141 239 1141 246V266Z" strokeWidth="1.5" />
          <path d="M1199 266V246Q1199 239 1206 236Q1213 239 1213 246V266Z" strokeWidth="1.5" />
        </g>
        <g fill="#b3a57f" opacity="0.5">
          <circle cx="1151" cy="303" r="2.3" /><circle cx="1184" cy="303" r="2.3" /><circle cx="1127" cy="305" r="2" /><circle cx="1209" cy="305" r="2" />
        </g>

        {/* 钟面：两点整 */}
        <circle cx="1168" cy="326" r="58" fill="#142f35" stroke="#051115" strokeWidth="4.5" />
        <circle cx="1168" cy="326" r="52" fill="none" stroke="#5d807d" strokeWidth="2" opacity="0.7" />
        <circle cx="1168" cy="326" r="48" fill="url(#titleClockFace)" stroke="#07181d" strokeWidth="2.6" />
        <g clipPath="url(#titleClockClip)">
          <path d="M1124 300L1158 269L1202 342L1161 362Z" fill="#f3efd3" opacity="0.14" />
          <path d="M1118 338Q1166 372 1216 332" fill="none" stroke="#24454b" strokeWidth="4" opacity="0.25" />
        </g>
        <g stroke="#20393d" fill="none" strokeLinecap="round">
          {Array.from({ length: 12 }, (_, i) => (
            <line
              key={`title-clock-tick-${i}`}
              x1="1168"
              y1={i % 3 === 0 ? 282 : 285}
              x2="1168"
              y2={i % 3 === 0 ? 289 : 288}
              transform={`rotate(${i * 30} 1168 326)`}
              strokeWidth={i % 3 === 0 ? 3 : 1.7}
            />
          ))}
          <path d="M1168 292V326" strokeWidth="4.2" />
          <path d="M1168 326L1192 311" strokeWidth="5.5" />
          <path d="M1168 326L1158 331" strokeWidth="2.4" opacity="0.6" />
        </g>
        <circle cx="1168" cy="326" r="5.5" fill="#46615c" stroke="#0a1b20" strokeWidth="2" />
        <path d="M1129 301A48 48 0 0 1 1174 278" fill="none" stroke="#f3efdb" strokeWidth="2.2" opacity="0.44" strokeLinecap="round" />

        {/* 塔身下段 */}
        <path d="M1099 389L1238 389L1244 399L1094 399Z" fill="#29494d" stroke="#051115" strokeWidth="4" />
        <path d="M1102 400H1238V536H1102Z" fill="url(#titleTower)" stroke="#051115" strokeWidth="4.5" />
        <path d="M1115 404V523M1224 404V523" fill="none" stroke="#446468" strokeWidth="2.2" opacity="0.5" />
        <g fill="#07171c" stroke="#426164" strokeWidth="2">
          <path d="M1133 500V452Q1133 435 1151 426Q1169 435 1169 452V500Z" />
          <path d="M1186 500V452Q1186 435 1204 426Q1222 435 1222 452V500Z" />
        </g>
        <path d="M1144 496V440M1160 492V435M1198 496V440M1213 492V435" fill="none" stroke="#3b5b5f" strokeWidth="1.6" opacity="0.7" />
        <g fill="#4c7472" opacity="0.35">
          <path d="M1137 453L1151 434V470L1137 485Z" /><path d="M1190 453L1204 434V470L1190 485Z" />
        </g>

        {/* 左翼屋面与山墙 */}
        <path d="M706 494L866 399L1088 474L1098 501L724 510Z" fill="url(#titleRoof)" stroke="#051115" strokeWidth="4.8" />
        <g fill="none" stroke="#7b9b97" strokeWidth="1.7" opacity="0.32" strokeLinecap="round">
          <path d="M742 497L874 419L1080 485" />
          <path d="M758 500L880 437L1064 491" />
          <path d="M782 500L889 452L1034 495" />
          <path d="M818 480L806 501M864 456L852 500M922 456L934 496M982 470L972 494M1022 481L1017 496" />
          <path d="M874 409L881 400L1080 468" strokeWidth="2.4" opacity="0.65" />
        </g>
        <path d="M735 500L1094 490L1094 811L735 811Z" fill="url(#titleWall)" stroke="#051115" strokeWidth="4.8" />
        <path d="M736 508L1094 498" fill="none" stroke="#061519" strokeWidth="8" opacity="0.62" />
        <path d="M738 514L1093 505" fill="none" stroke="#4d7070" strokeWidth="1.8" opacity="0.42" />

        {/* 左翼老虎窗 */}
        <path d="M868 482L907 435L950 487Z" fill="#17353b" stroke="#061519" strokeWidth="3" />
        <path d="M872 481L908 442L945 485" fill="none" stroke="#668c89" strokeWidth="1.5" opacity="0.42" />
        <path d="M896 480V457Q896 447 907 444Q918 447 918 457V480Z" fill="#081a20" stroke="#486b6c" strokeWidth="1.9" />

        {/* 左翼拱窗 */}
        <g>
          <path d="M765 725V561Q765 529 790 518Q815 529 815 561V725Z" fill="#25454a" stroke="#061418" strokeWidth="2.8" />
          <path d="M772 719V562Q772 537 790 528Q808 537 808 562V719Z" fill="#091c23" stroke="#3e6264" strokeWidth="2.2" />
          <path d="M775 612L802 576V597L775 637Z" fill="#7fa5a0" opacity="0.13" />
          <path d="M790 529V718M774 585H806M774 646H806" fill="none" stroke="#385e61" strokeWidth="2.1" />
          <path d="M763 719H818V731H763Z" fill="#27474b" stroke="#061519" strokeWidth="2.3" />

          <path d="M858 714V548Q858 512 885 500Q912 512 912 548V714Z" fill="#25454a" stroke="#061418" strokeWidth="2.8" />
          <path d="M865 708V549Q865 521 885 510Q905 521 905 549V708Z" fill="#091c23" stroke="#3e6264" strokeWidth="2.2" />
          <path d="M868 600L899 561V584L868 625Z" fill="#7fa5a0" opacity="0.15" />
          <path d="M885 511V707M867 571H903M867 638H903" fill="none" stroke="#385e61" strokeWidth="2.2" />
          <path d="M856 708H914V720H856Z" fill="#27474b" stroke="#061519" strokeWidth="2.3" />

          <path d="M962 706V548Q962 512 990 499Q1018 512 1018 548V706Z" fill="#25454a" stroke="#061418" strokeWidth="2.8" />
          <path d="M969 700V549Q969 521 990 509Q1011 521 1011 549V700Z" fill="#091c23" stroke="#3e6264" strokeWidth="2.2" />
          <path d="M972 596L1006 557V579L972 622Z" fill="#7fa5a0" opacity="0.13" />
          <path d="M990 510V699M972 568H1008M972 635H1008" fill="none" stroke="#385e61" strokeWidth="2.2" />
          <path d="M960 700H1020V712H960Z" fill="#27474b" stroke="#061519" strokeWidth="2.3" />
        </g>
        <g fill="#0b2025" opacity="0.75">
          <path d="M876 742H895V784Q885 792 876 784Z" /><path d="M931 742H950V784Q940 792 931 784Z" /><path d="M986 742H1005V784Q995 792 986 784Z" />
        </g>

        {/* 右翼陡屋面、圆窗与大拱窗 */}
        <path d="M1247 503L1431 354L1620 469V512L1253 516Z" fill="url(#titleRoof)" stroke="#051115" strokeWidth="4.8" />
        <g fill="none" stroke="#7b9b97" strokeWidth="1.7" opacity="0.33" strokeLinecap="round">
          <path d="M1284 504L1432 378L1592 477" />
          <path d="M1314 503L1432 400L1560 481" />
          <path d="M1358 502L1432 428L1518 485" />
          <path d="M1302 466L1284 502M1356 422L1322 501M1420 380L1432 500M1492 418L1456 500M1556 458L1534 494" />
          <path d="M1431 355L1439 344L1565 422" strokeWidth="2.3" opacity="0.7" />
        </g>
        <circle cx="1432" cy="430" r="27" fill="#07191f" stroke="#507373" strokeWidth="4" />
        <circle cx="1432" cy="430" r="20" fill="none" stroke="#3e6163" strokeWidth="2" />
        <path d="M1432 405V455M1407 430H1457" fill="none" stroke="#426466" strokeWidth="2.1" />
        <path d="M1432 406A24 24 0 0 1 1454 422" fill="none" stroke="#a5c1b7" strokeWidth="1.6" opacity="0.32" />
        <path d="M1256 507L1600 500L1600 815L1255 812Z" fill="url(#titleWall)" stroke="#051115" strokeWidth="4.8" />
        <path d="M1256 515L1600 508" fill="none" stroke="#061519" strokeWidth="8" opacity="0.62" />
        <path d="M1258 522L1600 515" fill="none" stroke="#4d7070" strokeWidth="1.8" opacity="0.42" />
        <g>
          <path d="M1386 728V559Q1386 523 1432 508Q1478 523 1478 559V728Z" fill="#28494d" stroke="#061418" strokeWidth="3" />
          <path d="M1394 721V562Q1394 533 1432 519Q1470 533 1470 562V721Z" fill="#081b22" stroke="#436669" strokeWidth="2.4" />
          <path d="M1398 615L1462 562V589L1398 647Z" fill="#89aba5" opacity="0.14" />
          <path d="M1432 521V720M1396 574H1468M1396 656H1468" fill="none" stroke="#3b6265" strokeWidth="2.3" />
          <circle cx="1432" cy="559" r="15" fill="none" stroke="#426568" strokeWidth="2" />
          <path d="M1383 722H1481V737H1383Z" fill="#294b4f" stroke="#061519" strokeWidth="2.5" />
          <path d="M1305 707V573Q1305 547 1326 536Q1347 548 1347 574V708Z" fill="#27484c" stroke="#061418" strokeWidth="2.7" />
          <path d="M1312 702V574Q1312 553 1326 544Q1340 553 1340 574V702Z" fill="#081b22" stroke="#3e6164" strokeWidth="2.1" />
          <path d="M1326 546V702M1313 610H1339" fill="none" stroke="#385e61" strokeWidth="2" />
          <path d="M1517 704V576Q1517 550 1540 538Q1563 550 1563 576V705Z" fill="#27484c" stroke="#061418" strokeWidth="2.7" />
          <path d="M1524 698V577Q1524 556 1540 546Q1556 556 1556 577V698Z" fill="#081b22" stroke="#3e6164" strokeWidth="2.1" />
          <path d="M1540 548V698M1525 612H1555" fill="none" stroke="#385e61" strokeWidth="2" />
        </g>

        {/* 中央门廊、拱券与木门 */}
        <path d="M1093 813V642Q1093 580 1178 537Q1263 580 1263 642V813Z" fill="#28484b" stroke="#051115" strokeWidth="4.2" />
        <path d="M1111 808V646Q1111 593 1178 558Q1245 593 1245 646V808Z" fill="#0b2027" stroke="#07171d" strokeWidth="3.2" />
        <path d="M1124 803V649Q1124 605 1178 574Q1232 605 1232 649V803Z" fill="#102a30" stroke="#486c6c" strokeWidth="2.2" />
        <path d="M1178 575V804M1142 589V806M1156 580V806M1200 580V806M1214 589V806" fill="none" stroke="#07191e" strokeWidth="2.1" opacity="0.8" />
        <g fill="#7d9d97" opacity="0.28">
          <path d="M1127 649L1177 587V603L1127 668Z" /><path d="M1178 603L1229 649V666L1178 618Z" />
        </g>
        <path d="M1091 810L1100 810L1101 645Q1101 588 1178 545" fill="none" stroke="#6e908b" strokeWidth="1.6" opacity="0.35" />
      </g>

      {/* 墙面的雨痕、青苔与旧漆剥落 */}
      <g fill="none" strokeLinecap="round" filter="url(#ink-soft)">
        <g stroke="#07181d" opacity="0.35">
          <path d="M758 538C764 590 754 632 764 690" strokeWidth="6" />
          <path d="M843 528C834 575 846 605 838 650" strokeWidth="4" />
          <path d="M943 522C947 556 939 584 946 616" strokeWidth="5" />
          <path d="M1057 515C1052 555 1063 591 1058 627" strokeWidth="5" />
          <path d="M1287 541C1293 595 1282 632 1292 680" strokeWidth="7" />
          <path d="M1360 532C1352 573 1362 602 1358 645" strokeWidth="4" />
          <path d="M1500 529C1508 577 1498 620 1510 664" strokeWidth="6" />
          <path d="M1572 521C1564 573 1578 611 1572 646" strokeWidth="4.5" />
          <path d="M1130 408C1124 434 1130 457 1126 477" strokeWidth="3.5" />
          <path d="M1210 412C1216 440 1210 469 1215 491" strokeWidth="4" />
        </g>
        <g stroke="#a0c0b6" opacity="0.16" strokeWidth="1.4">
          <path d="M751 528C756 577 746 616 755 670" /><path d="M936 516C940 553 932 575 938 602" />
          <path d="M1280 531C1287 580 1276 621 1286 662" /><path d="M1493 520C1501 557 1492 590 1501 626" />
          <path d="M1203 408C1208 435 1203 452 1207 470" />
        </g>
      </g>
      <g filter="url(#wash-edge)" opacity="0.5">
        <path d="M736 788C764 761 794 777 812 801L804 811H738Z" fill="#3a665d" />
        <path d="M991 811C1014 764 1046 777 1066 812Z" fill="#315c55" />
        <path d="M1261 806C1295 765 1322 778 1336 814H1260Z" fill="#3a665d" />
        <path d="M1530 807C1550 774 1578 768 1600 786V817Z" fill="#2b514e" />
        <path d="M1110 487C1133 471 1160 485 1175 501C1145 505 1123 504 1105 499Z" fill="#4b756a" />
        <path d="M1325 496C1366 483 1402 493 1424 508L1327 509Z" fill="#416c63" />
      </g>
      <g fill="#07171c" opacity="0.45">
        <path d="M926 561l14 5l-4 12l-15-5zM973 620l12 4l-3 10l-12-3zM1018 656l13 4l-5 11l-11-4zM1340 600l10-2l4 13l-11 3zM1401 520l10-2l3 9l-10 3zM1544 646l10 2l-3 12l-11-2zM1068 566l9 2l-2 10l-9-2z" />
      </g>
      <path d="M735 503L1094 491L1094 811L735 811Z" fill="url(#cross-hatch)" opacity="0.32" />
      <path d="M1256 506L1600 500L1600 815L1255 812Z" fill="url(#cross-hatch)" opacity="0.34" />
      <g fill="none" stroke="#a0bbb1" strokeWidth="1.1" opacity="0.2" filter="url(#ink-soft)">
        <path d="M756 500L1090 492M1257 502L1600 495" strokeWidth="2.2" opacity="0.65" />
        <path d="M872 418L1068 482M1272 495L1428 368L1530 435" strokeWidth="1.8" />
        <path d="M1119 594Q1178 549 1238 595" />
      </g>

      {/* 在建筑前流过的低雾 */}
      <g filter="url(#soft-blur)">
        <ellipse cx="1080" cy="744" rx="500" ry="82" fill="url(#titleFogGlow)" />
        <ellipse cx="1244" cy="792" rx="360" ry="48" fill="#89aaa1" opacity="0.14" />
        <ellipse cx="820" cy="810" rx="250" ry="46" fill="#678f89" opacity="0.17" />
      </g>
      <g fill="url(#titleMist)" opacity="0.85" filter="url(#wash-edge)">
        <path d="M548 768C690 706 832 728 954 696C1080 664 1218 692 1352 680C1458 670 1542 676 1600 692V790C1450 760 1322 806 1188 782C1026 758 908 808 762 790C662 778 596 802 548 820Z" />
      </g>
      <g fill="#89aca5" opacity="0.11" filter="url(#mid-blur)">
        <ellipse cx="900" cy="732" rx="120" ry="26" />
        <ellipse cx="1430" cy="742" rx="138" ry="24" />
      </g>

      {/* ── 右侧近景枯树与门边的瘦树 ───────────────────── */}
      <g filter="url(#ink-rough)">
        <g fill="#0b2329" opacity="0.86">
          <path d="M742 886C739 820 728 760 708 712C689 669 655 636 626 606L630 600C665 623 694 652 714 687C702 649 693 612 688 577L696 576C705 614 721 655 741 695C738 653 743 615 751 581L759 584C754 629 752 680 762 724C778 685 791 644 798 611L805 614C799 656 787 703 780 751C787 798 789 843 784 885Z" />
          <path d="M632 608C608 576 592 542 580 508L585 507C601 537 620 563 645 588ZM708 668C685 600 678 543 682 495L687 495C688 545 697 600 721 654ZM760 630C778 585 808 558 842 537L846 542C814 567 790 597 774 631Z" />
        </g>
        <g fill="none" stroke="#0b2329" strokeLinecap="round" opacity="0.9">
          <path d="M668 605C634 572 612 563 589 550" strokeWidth="3.2" />
          <path d="M626 557C609 524 606 494 608 469" strokeWidth="2.4" />
          <path d="M656 576C653 549 659 524 674 498" strokeWidth="2.2" />
          <path d="M609 550C586 534 572 514 560 487" strokeWidth="1.8" />
          <path d="M683 560C702 532 721 510 748 491" strokeWidth="2" />
          <path d="M742 630C770 616 792 616 812 596" strokeWidth="2" />
          <path d="M786 624C799 594 820 579 842 562" strokeWidth="1.6" />
          <path d="M688 531C679 502 672 483 660 463" strokeWidth="1.8" />
          <path d="M709 523C729 492 743 470 750 443" strokeWidth="1.6" />
        </g>
        <g fill="none" stroke="#587d79" strokeWidth="1.4" opacity="0.27" strokeLinecap="round">
          <path d="M737 860C733 820 727 783 717 753" /><path d="M706 692C685 655 662 631 632 609" />
        </g>

        {/* 最靠右的大树 */}
        <path
          d="M1508 1000C1515 914 1510 849 1492 780C1474 715 1456 651 1428 588C1402 538 1378 495 1343 458L1330 443C1299 437 1264 421 1239 398L1236 392C1268 406 1300 414 1338 426C1319 404 1298 376 1280 349L1287 344C1315 371 1343 401 1371 438C1366 412 1362 382 1354 352L1362 350C1373 388 1384 423 1399 456C1400 428 1404 400 1412 375L1419 378C1415 415 1418 459 1441 504C1460 476 1471 442 1477 408L1484 408C1478 453 1471 501 1490 544C1513 594 1536 634 1553 686C1572 749 1584 840 1600 1000Z"
          fill="#061419"
          stroke="#041013"
          strokeWidth="4.2"
        />
        <g fill="none" stroke="#061419" strokeLinecap="round">
          <path d="M1452 560C1458 508 1478 470 1502 436" strokeWidth="7" />
          <path d="M1432 490C1449 436 1487 396 1520 352" strokeWidth="8.5" />
          <path d="M1418 459C1390 419 1374 372 1371 320" strokeWidth="6.2" />
          <path d="M1350 426C1329 392 1318 349 1322 310" strokeWidth="5.5" />
          <path d="M1298 420C1278 397 1252 379 1230 353" strokeWidth="4.5" />
          <path d="M1372 439C1404 434 1440 412 1458 379" strokeWidth="5" />
          <path d="M1485 533C1516 518 1540 488 1554 449" strokeWidth="6.2" />
          <path d="M1490 630C1522 604 1552 594 1590 590" strokeWidth="6.5" />
          <path d="M1520 495C1508 448 1516 405 1536 371" strokeWidth="5" />
          <path d="M1470 462C1460 429 1467 402 1482 382" strokeWidth="3.6" />
          <path d="M1501 439C1495 410 1500 383 1515 358" strokeWidth="3.2" />
          <path d="M1431 438C1420 403 1419 377 1428 347" strokeWidth="4" />
          <path d="M1520 352C1527 322 1546 295 1578 289" strokeWidth="5.2" />
          <path d="M1371 320C1360 292 1358 266 1365 243" strokeWidth="3.5" />
          <path d="M1322 310C1304 286 1298 262 1300 242" strokeWidth="3.2" />
          <path d="M1325 360C1320 330 1311 304 1288 283" strokeWidth="2.7" />
          <path d="M1410 400C1396 369 1391 340 1398 309" strokeWidth="2.8" />
          <path d="M1480 450C1488 420 1504 398 1522 381" strokeWidth="3.1" />
          <path d="M1548 480C1570 456 1584 435 1592 412" strokeWidth="4.2" />
          <path d="M1540 345C1552 322 1568 310 1592 303" strokeWidth="3.4" />
          <path d="M1554 449C1541 427 1533 410 1531 394" strokeWidth="2.6" />
          <path d="M1300 242C1292 226 1292 210 1298 198" strokeWidth="1.8" />
          <path d="M1365 243C1376 225 1384 211 1399 201" strokeWidth="1.8" />
          <path d="M1288 283C1274 271 1266 257 1262 242" strokeWidth="1.6" />
          <path d="M1398 309C1410 289 1414 274 1413 258" strokeWidth="1.7" />
          <path d="M1482 382C1488 360 1499 345 1508 331" strokeWidth="1.8" />
          <path d="M1578 289C1586 281 1593 278 1601 277" strokeWidth="1.7" />
          <path d="M1515 358C1505 333 1507 315 1516 300" strokeWidth="1.8" />
        </g>
        <g fill="none" stroke="#4f7573" strokeLinecap="round" opacity="0.34">
          <path d="M1514 967C1518 895 1511 837 1497 786" strokeWidth="3.2" />
          <path d="M1459 636C1438 581 1415 528 1389 480" strokeWidth="2.5" />
          <path d="M1338 428C1311 405 1291 383 1277 362" strokeWidth="2" />
          <path d="M1422 546C1422 509 1434 478 1454 446" strokeWidth="1.5" />
          <path d="M1491 569C1511 597 1529 628 1542 663" strokeWidth="1.6" />
        </g>
        <g fill="none" stroke="#8ab0a7" strokeLinecap="round" opacity="0.23">
          <path d="M1487 761C1479 814 1487 862 1481 905" strokeWidth="1.5" />
          <path d="M1472 716C1462 748 1468 778 1459 806" strokeWidth="1.2" />
          <path d="M1561 715C1571 767 1574 826 1582 902" strokeWidth="1.5" />
        </g>
      </g>

      {/* ── 湿地面、台阶与第一层积水 ───────────────────── */}
      <path d="M0 812C240 790 490 800 702 814C908 826 1192 820 1600 796V1000H0Z" fill="url(#titleGround)" />
      <path d="M0 814C240 792 490 802 702 816C908 828 1192 822 1600 798V860C1210 882 922 880 704 862C488 846 228 850 0 872Z" fill="#31585c" opacity="0.18" />
      <g filter="url(#ink-soft)" fill="none" strokeLinecap="round">
        <g stroke="#061317" opacity="0.62" strokeWidth="2.6">
          <path d="M0 881C230 860 470 864 704 880C926 896 1232 890 1600 862" />
          <path d="M0 917C230 900 478 904 712 920C966 938 1272 930 1600 904" strokeWidth="3" />
          <path d="M0 959C260 944 514 950 760 962C1030 976 1330 966 1600 946" strokeWidth="3.4" />
          <path d="M658 820L613 871M780 820L764 862M1098 820L1092 874M1320 818L1338 868M1420 814L1452 866" />
          <path d="M1190 892L1172 915M913 885L894 915M1076 920L1070 958M1302 918L1319 958M512 920L480 960M810 960L793 998M1394 902L1432 944M1482 900L1530 946M1210 960L1222 996M404 886L370 916" />
        </g>
        <g stroke="#87aaa2" opacity="0.2" strokeWidth="1.6">
          <path d="M38 884C264 866 472 868 674 880" /><path d="M754 899C952 911 1250 904 1556 878" />
          <path d="M86 921C290 907 500 911 695 924" strokeWidth="1.2" /><path d="M898 937C1084 948 1290 938 1514 922" strokeWidth="1.2" />
          <path d="M72 964C284 952 464 956 618 962" />
        </g>
        <g stroke="#061317" opacity="0.6" strokeWidth="2">
          <path d="M783 863C712 900 646 940 570 985" /><path d="M911 878C872 913 844 953 822 994" />
          <path d="M1224 896C1270 930 1324 966 1396 996" /><path d="M1394 860C1470 898 1544 936 1600 962" />
          <path d="M1120 856L1148 898" />
        </g>
      </g>
      <g filter="url(#wash-edge)" opacity="0.72">
        <path d="M842 929C905 902 1008 893 1106 902C1202 899 1304 916 1370 935C1292 962 1184 975 1061 969C962 969 888 953 842 929Z" fill="#244b52" />
        <path d="M642 912C696 893 762 902 820 916C794 936 728 943 672 934C653 930 642 922 642 912Z" fill="#1e424a" opacity="0.7" />
        <path d="M1392 940C1428 925 1482 927 1520 940C1484 955 1430 960 1392 940Z" fill="#1f4148" opacity="0.62" />
      </g>
      <path d="M842 929C905 902 1008 893 1106 902C1202 899 1304 916 1370 935C1292 962 1184 975 1061 969C962 969 888 953 842 929Z" fill="url(#titlePuddle)" />

      {/* ── 石柱、矮墙与湿黑铁门 ───────────────────────── */}
      <g filter="url(#ink-rough)" strokeLinejoin="round">
        {/* 左矮墙，逐渐没入雾中 */}
        <path d="M766 801L920 783V895L766 902Z" fill="#10262c" stroke="#051115" strokeWidth="4" />
        <path d="M760 792L924 773V792L760 811Z" fill="#213e43" stroke="#051115" strokeWidth="3.6" />
        <path d="M761 804L920 786" fill="none" stroke="#688b86" strokeWidth="1.6" opacity="0.35" />
        <path d="M782 834L918 818M782 858L919 844M782 880L919 868" fill="none" stroke="#07181d" strokeWidth="2" opacity="0.7" />
        <path d="M822 828L818 857M864 823L868 854M886 840L890 871M842 861L840 889" fill="none" stroke="#061519" strokeWidth="1.8" opacity="0.65" />

        {/* 右矮墙与树根 */}
        <path d="M1432 793L1600 774V913L1432 899Z" fill="#11272c" stroke="#051115" strokeWidth="4.3" />
        <path d="M1424 782L1600 762V793L1424 810Z" fill="#254348" stroke="#051115" strokeWidth="4" />
        <path d="M1426 796L1600 778" fill="none" stroke="#74938f" strokeWidth="1.8" opacity="0.38" />
        <path d="M1450 837L1600 820M1450 864L1600 850M1450 888L1600 878" fill="none" stroke="#061519" strokeWidth="2.2" opacity="0.7" />
        <path d="M1486 832L1480 860M1538 826L1542 850M1574 854L1578 882M1514 861L1512 889" fill="none" stroke="#061519" strokeWidth="1.9" opacity="0.6" />

        {/* 左石柱柱身 */}
        <path d="M916 533L1012 533V861L916 868Z" fill="url(#titlePillar)" stroke="#051115" strokeWidth="4.6" />
        <path d="M926 537V853M1001 536V850" fill="none" stroke="#0a1b20" strokeWidth="2.4" opacity="0.72" />
        <path d="M916 547L1012 543M916 591L1012 588M918 635L1012 631M918 678L1010 675M918 722L1011 719M918 766L1011 763M918 808L1012 805M918 843L1011 841" fill="none" stroke="#07161b" strokeWidth="2.3" opacity="0.82" />
        <path d="M955 548L957 590M992 592L989 633M945 635L943 676M975 679L973 720M1000 722L998 763M953 766L955 807M984 810L981 840M927 678V719M932 767V807" fill="none" stroke="#07161b" strokeWidth="2" opacity="0.68" />
        <path d="M1000 545Q1008 600 1004 688Q999 745 1004 842" fill="none" stroke="#d6a764" strokeWidth="2.8" opacity="0.36" strokeLinecap="round" />
        <path d="M923 544Q919 613 926 688" fill="none" stroke="#7fa29b" strokeWidth="1.6" opacity="0.28" />
        <path d="M953 534C961 548 947 567 957 586C963 597 959 612 962 629" fill="none" stroke="#061418" strokeWidth="2.3" opacity="0.75" />
        <path d="M945 800C964 786 989 792 1007 808L1007 844C980 831 958 832 923 852Z" fill="#4f7566" opacity="0.31" filter="url(#wash-edge)" />
        <path d="M918 594C932 586 946 594 953 609C942 619 927 620 917 612Z" fill="#668e7d" opacity="0.26" filter="url(#wash-edge)" />
        <path d="M978 683C989 674 1000 680 1009 691L1009 705C994 698 986 700 973 711Z" fill="#527a6c" opacity="0.28" filter="url(#wash-edge)" />

        {/* 左柱柱头与石球 */}
        <path d="M902 517H1026V542H902Z" fill="#2c494a" stroke="#051115" strokeWidth="4" />
        <path d="M911 492H1017L1024 519H904Z" fill="#233f43" stroke="#051115" strokeWidth="4" />
        <path d="M906 482H1022V494H906Z" fill="#36575a" stroke="#051115" strokeWidth="3.6" />
        <path d="M908 522H1021M913 498H1018" fill="none" stroke="#86a8a0" strokeWidth="1.8" opacity="0.42" />
        <path d="M912 528H1017" fill="none" stroke="#e2b26d" strokeWidth="2.4" opacity="0.34" strokeLinecap="round" />
        <path d="M943 483V469H985V483Z" fill="#213e43" stroke="#051115" strokeWidth="3.5" />
        <path d="M944 459C943 441 950 426 964 415C978 426 986 441 985 459C985 475 976 482 964 482C951 482 944 475 944 459Z" fill="#29494a" stroke="#051115" strokeWidth="3.8" />
        <path d="M949 449C953 434 964 425 976 426" fill="none" stroke="#7da19b" strokeWidth="2" opacity="0.48" strokeLinecap="round" />
        <path d="M956 407C955 398 961 392 964 386C968 393 974 398 972 407Z" fill="#29494a" stroke="#051115" strokeWidth="3" />
        <path d="M965 416L970 442" fill="none" stroke="#daae70" strokeWidth="2" opacity="0.36" strokeLinecap="round" />

        {/* 右石柱柱身 */}
        <path d="M1348 526L1438 526V848L1348 853Z" fill="url(#titlePillarRight)" stroke="#051115" strokeWidth="4.6" />
        <path d="M1358 531V841M1428 531V840" fill="none" stroke="#08191e" strokeWidth="2.3" opacity="0.76" />
        <path d="M1348 544L1438 540M1348 586L1438 582M1349 630L1438 626M1349 672L1438 669M1349 715L1438 712M1349 758L1438 755M1350 799L1438 796M1349 834L1438 831" fill="none" stroke="#07161b" strokeWidth="2.3" opacity="0.8" />
        <path d="M1384 542L1380 584M1415 585L1412 629M1368 628L1370 671M1398 670L1395 713M1422 714L1418 756M1378 758L1380 797M1408 798L1406 832M1356 712V755" fill="none" stroke="#07161b" strokeWidth="2" opacity="0.68" />
        <path d="M1357 540C1364 604 1355 666 1362 741C1366 780 1361 812 1364 840" fill="none" stroke="#7ea19c" strokeWidth="1.8" opacity="0.3" strokeLinecap="round" />
        <path d="M1426 547C1430 618 1422 697 1426 783" fill="none" stroke="#9bb9ae" strokeWidth="1.6" opacity="0.18" strokeLinecap="round" />
        <path d="M1351 793C1378 781 1407 791 1437 805V849C1406 833 1385 839 1352 855Z" fill="#4c766a" opacity="0.3" filter="url(#wash-edge)" />
        <path d="M1388 584C1402 590 1418 588 1435 579V594C1417 600 1400 600 1388 594Z" fill="#527a6d" opacity="0.26" filter="url(#wash-edge)" />

        {/* 右柱柱头与石球 */}
        <path d="M1336 509H1450V533H1336Z" fill="#2b484b" stroke="#051115" strokeWidth="4" />
        <path d="M1344 487H1442L1450 512H1336Z" fill="#223e43" stroke="#051115" strokeWidth="4" />
        <path d="M1340 476H1446V489H1340Z" fill="#34565a" stroke="#051115" strokeWidth="3.6" />
        <path d="M1342 515H1444M1346 493H1442" fill="none" stroke="#88aaa2" strokeWidth="1.8" opacity="0.4" />
        <path d="M1374 475V462H1414V475Z" fill="#213e43" stroke="#051115" strokeWidth="3.5" />
        <path d="M1375 453C1374 435 1381 421 1394 411C1407 421 1415 435 1414 453C1414 468 1405 476 1394 476C1382 476 1375 468 1375 453Z" fill="#29494a" stroke="#051115" strokeWidth="3.8" />
        <path d="M1380 443C1384 428 1395 420 1405 421" fill="none" stroke="#7da19b" strokeWidth="2" opacity="0.45" strokeLinecap="round" />
        <path d="M1387 403C1386 394 1391 388 1394 383C1398 389 1404 394 1402 403Z" fill="#29494a" stroke="#051115" strokeWidth="3" />

        {/* 柱脚与台阶 */}
        <path d="M900 856L1028 854V880L900 884Z" fill="#152c32" stroke="#051115" strokeWidth="4" />
        <path d="M884 880L1042 876V907L884 913Z" fill="#0e2228" stroke="#051115" strokeWidth="4" />
        <path d="M1334 844L1454 844V867L1334 871Z" fill="#142c32" stroke="#051115" strokeWidth="4" />
        <path d="M1316 867L1470 865V896L1316 899Z" fill="#0d2026" stroke="#051115" strokeWidth="4" />
        <path d="M891 887L1038 883M1324 874L1464 871" fill="none" stroke="#6e918d" strokeWidth="1.8" opacity="0.32" />
      </g>

      {/* 铁门栅条，先画金工底子 */}
      <g filter="url(#ink-rough)" fill="none" strokeLinejoin="round">
        <path d="M1018 632Q1181 553 1344 628V860H1018Z" fill="#061317" fillOpacity="0.22" stroke="#040e11" strokeWidth="7" />
        <path d="M1022 637Q1181 565 1338 633" stroke="#6f9290" strokeWidth="1.7" opacity="0.32" />
        <path d="M1018 674Q1181 597 1344 670" stroke="#040d10" strokeWidth="6.4" />
        <path d="M1020 677Q1181 602 1340 673" stroke="#6e9290" strokeWidth="1.6" opacity="0.27" />
        <path d="M1019 748Q1181 696 1343 746" stroke="#040d10" strokeWidth="5.4" />
        <path d="M1018 832H1344" stroke="#040d10" strokeWidth="6.2" />
        <path d="M1022 836H1339" stroke="#688c8c" strokeWidth="1.3" opacity="0.24" />
        <path d="M1022 644V862M1340 637V862M1179 612V862M1187 612V862" fill="none" stroke="#040e11" strokeWidth="7" />
        <path d="M1027 648V854M1345 641V855" fill="none" stroke="#4e7273" strokeWidth="1.6" opacity="0.3" />
      </g>
      {titleGateBars.map((bar) => (
        <g key={`title-gate-bar-${bar.x}`} filter="url(#ink-small)">
          <line x1={bar.x} y1={bar.top} x2={bar.x} y2="861" stroke="#061215" strokeWidth="4.6" strokeLinecap="round" />
          <path
            d={`M${bar.x} ${bar.top - 34} L${bar.x - 7} ${bar.top - 12} L${bar.x + 7} ${bar.top - 12} Z`}
            fill="#061215"
            stroke="#040d10"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d={`M${bar.x - 6} ${bar.top - 10} Q${bar.x} ${bar.top - 20} ${bar.x + 6} ${bar.top - 10}`}
            fill="none"
            stroke="#061215"
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          <circle cx={bar.x} cy={bar.top - 22} r="2.6" fill="#0b2127" />
          <line x1={bar.x + 1.4} y1={bar.top + 3} x2={bar.x + 1.4} y2={bar.top + 92} stroke="#6e9292" strokeWidth="1.15" opacity="0.32" strokeLinecap="round" />
          <line x1={bar.x - 1.1} y1={bar.top + 105} x2={bar.x - 1.1} y2={bar.top + 205} stroke="#ceaa71" strokeWidth="1.05" opacity="0.2" strokeLinecap="round" />
        </g>
      ))}

      {/* 铁门上的卷草花饰与中央门环 */}
      <g filter="url(#ink-rough)" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <g stroke="#040e11" strokeWidth="5.6">
          <path d="M1034 704C1062 678 1094 684 1102 708C1108 730 1084 744 1068 729C1057 718 1068 702 1084 708" />
          <path d="M1094 698C1122 679 1148 689 1152 714C1155 736 1134 747 1118 733C1108 722 1118 707 1132 712" />
          <path d="M1330 702C1302 678 1270 684 1262 708C1256 730 1280 744 1296 729C1307 718 1296 702 1280 708" />
          <path d="M1270 696C1242 679 1216 689 1212 714C1209 736 1230 747 1246 733C1256 722 1246 707 1232 712" />
          <path d="M1040 728C1068 750 1096 748 1112 730M1324 728C1296 750 1268 748 1252 728" />
          <path d="M1126 624C1156 611 1208 611 1238 624C1258 635 1252 651 1232 651C1213 650 1212 633 1228 631" />
          <path d="M1208 652C1190 663 1172 663 1154 652C1140 646 1150 630 1164 634C1175 637 1174 649 1164 649" />
          <path d="M1072 794C1092 774 1118 782 1122 800C1124 816 1106 822 1096 812M1292 794C1272 774 1246 782 1242 800C1240 816 1258 822 1268 812" />
        </g>
        <g stroke="#547675" strokeWidth="1.5" opacity="0.36">
          <path d="M1036 702C1062 678 1092 684 1100 707" />
          <path d="M1126 622C1156 609 1208 609 1238 622" />
          <path d="M1330 700C1302 678 1272 684 1264 707" />
          <path d="M1072 793C1092 776 1116 782 1121 798" />
        </g>
        <g stroke="#d3a564" strokeWidth="1.6" opacity="0.3">
          <path d="M1034 705C1054 687 1077 684 1090 695" />
          <path d="M1095 699C1114 686 1137 689 1146 704" />
          <path d="M1040 727C1060 742 1082 745 1099 737" />
        </g>
      </g>
      <g filter="url(#ink-soft)">
        <circle cx="1182" cy="776" r="31" fill="none" stroke="#040e11" strokeWidth="7.5" />
        <circle cx="1182" cy="776" r="24" fill="none" stroke="#4e7373" strokeWidth="1.6" opacity="0.43" />
        <circle cx="1182" cy="776" r="12" fill="none" stroke="#040e11" strokeWidth="5.5" />
        <circle cx="1182" cy="788" r="6.5" fill="#07181d" stroke="#3e6064" strokeWidth="1.8" />
        <path d="M1148 776C1148 758 1163 743 1182 743" fill="none" stroke="#cfaa6c" strokeWidth="1.8" opacity="0.34" strokeLinecap="round" />
      </g>

      {/* ── 门灯的光：先铺开暖晕与光锥 ─────────────────── */}
      <g style={{ mixBlendMode: "screen" }}>
        <ellipse cx="1004" cy="594" rx="356" ry="330" fill="url(#titleLampWarm)" opacity="0.86" />
        <ellipse cx="1004" cy="604" rx="154" ry="150" fill="url(#lamp-glow)" opacity="0.9" />
        <path d="M1000 607L1044 608L1302 938L884 952Z" fill="url(#titleLightCone)" filter="url(#mid-blur)" opacity="0.9" />
        <path d="M994 610L1036 612L1132 930L942 934Z" fill="url(#titleLightCone)" filter="url(#mid-blur)" opacity="0.62" />
      </g>
      <g fill="#e4ad61" opacity="0.24" filter="url(#soft-blur)">
        <path d="M1008 620L1270 900L1234 910L1000 632Z" />
        <path d="M994 624L942 846L906 864L978 620Z" />
      </g>

      {/* 灯在潮气里的光晕圆，干笔叠一圈 */}
      <g fill="none" strokeLinecap="round">
        <circle cx="1004" cy="600" r="74" stroke="#f4c579" strokeWidth="1.3" opacity="0.16" />
        <circle cx="1004" cy="600" r="114" stroke="#dfaa61" strokeWidth="2" opacity="0.08" strokeDasharray="62 19 8 22" />
        <circle cx="1004" cy="600" r="178" stroke="#ce9d60" strokeWidth="1.5" opacity="0.07" strokeDasharray="26 38 92 27" />
        <path d="M939 600C940 567 954 538 977 518" stroke="#ffe3a7" strokeWidth="2.3" opacity="0.22" />
        <path d="M1067 605C1065 637 1054 660 1034 683" stroke="#f2bf75" strokeWidth="1.7" opacity="0.15" />
      </g>

      {/* ── 铁支臂上的旧门灯 ───────────────────────────── */}
      <g filter="url(#ink-rough)" strokeLinejoin="round">
        <path d="M962 532H975V571H962Z" fill="#0a1b20" stroke="#040d10" strokeWidth="3.3" />
        <path d="M966 541H990C1004 542 1011 549 1009 560" fill="none" stroke="#051014" strokeWidth="8.5" strokeLinecap="round" />
        <path d="M970 538C991 534 1004 544 1006 554" fill="none" stroke="#6f918d" strokeWidth="1.7" opacity="0.35" strokeLinecap="round" />
        <path d="M968 554C979 554 983 562 991 565C996 567 997 572 990 574C983 574 980 566 971 564" fill="none" stroke="#061216" strokeWidth="4" strokeLinecap="round" />
        <path d="M1004 562V581" fill="none" stroke="#061216" strokeWidth="4.2" strokeLinecap="round" />
        <path d="M1004 572L997 583H1011Z" fill="#07171b" stroke="#040d10" strokeWidth="2.4" />
        <path d="M969 594L1004 568L1040 594Z" fill="#0a1c21" stroke="#040d10" strokeWidth="4" />
        <path d="M979 590L1004 576L1028 590" fill="none" stroke="#6b8e8a" strokeWidth="1.5" opacity="0.4" />
        <path d="M1004 567V556" fill="none" stroke="#07171b" strokeWidth="4" strokeLinecap="round" />
        <circle cx="1004" cy="558" r="4.3" fill="#162f35" stroke="#040d10" strokeWidth="2.2" />
        <path d="M977 593H1031L1034 602H975Z" fill="#0b1e23" stroke="#040d10" strokeWidth="3" />
        <path d="M975 600L1032 600L1027 638Q1004 650 981 638Z" fill="url(#titleLampGlass)" stroke="#061317" strokeWidth="4" />
        <ellipse cx="1004" cy="618" rx="14" ry="19" fill="#fff3c5" opacity="0.72" />
        <path d="M993 601L984 636Q998 647 1004 648Q1015 645 1022 636L1013 600" fill="none" stroke="#081a1e" strokeWidth="2.6" />
        <path d="M1004 601V644M975 614Q1004 621 1033 614" fill="none" stroke="#0a1c20" strokeWidth="3.4" strokeLinecap="round" />
        <path d="M979 637L1029 637L1025 647L983 647Z" fill="#0a1c21" stroke="#040d10" strokeWidth="3.3" />
        <path d="M994 648H1014L1008 658H1000Z" fill="#0b1d21" stroke="#040d10" strokeWidth="2.6" />
        <circle cx="1004" cy="661" r="3.6" fill="#0c2227" stroke="#040d10" strokeWidth="2" />
        <path d="M982 604L989 605" stroke="#fff8dd" strokeWidth="2.2" opacity="0.8" strokeLinecap="round" />
        <path d="M1040 596C1051 610 1052 626 1042 642" fill="none" stroke="#ffdd9c" strokeWidth="2.4" opacity="0.22" strokeLinecap="round" />
      </g>

      {/* 灯下被映暖的几根栏杆 */}
      <g fill="none" strokeLinecap="round">
        <path d="M1039.5 599L1039.5 862M1059.5 593L1059.5 862M1079.5 591L1079.5 849M1099.5 590L1099.5 823" stroke="#e5af63" strokeWidth="1.5" opacity="0.28" />
        <path d="M1022 640Q1072 617 1128 603" stroke="#f3c276" strokeWidth="1.6" opacity="0.3" />
        <path d="M1017 681Q1066 660 1134 650" stroke="#e5ae64" strokeWidth="1.4" opacity="0.28" />
        <path d="M1036 710C1060 689 1086 685 1100 700" stroke="#f4ca80" strokeWidth="1.7" opacity="0.3" />
      </g>

      {/* ── 挂在铁门上的旧信，暖光里的小小焦点 ─────────── */}
      <g filter="url(#ink-soft)">
        <path d="M1108 665L1107 682M1086 666L1082 684" fill="none" stroke="#b69d75" strokeWidth="1.8" opacity="0.7" />
        <g transform="translate(1107 712) rotate(-6)">
          <rect x="-63" y="-37" width="132" height="86" rx="4" fill="#040d10" opacity="0.55" transform="translate(6 9)" />
          <path d="M-64 -39L-2 10L60 -39L65 -32V44Q64 48 59 48H-59Q-63 47 -63 43V-32Z" fill="url(#titleEnvelope)" stroke="#634831" strokeWidth="2.7" strokeLinejoin="round" />
          <path d="M-63 -37L0 13L63 -37" fill="#f6dca8" fillOpacity="0.34" stroke="#8a6442" strokeWidth="2" strokeLinejoin="round" />
          <path d="M-61 45L-8 1M62 44L10 1M-50 -30L-2 5L47 -31" fill="none" stroke="#9a754e" strokeWidth="1.4" opacity="0.55" strokeLinecap="round" />
          <path d="M-63 -37L0 13L63 -37" fill="none" stroke="#fff0c6" strokeWidth="1.3" opacity="0.5" />
          <g transform="translate(0 16)">
            <path d="M-15 -4C-13 -12 -4 -16 4 -14C11 -14 15 -8 16 -1C19 6 13 14 6 15C-1 18 -10 14 -14 9C-17 5 -17 1 -15 -4Z" fill="#8f3b33" stroke="#59231e" strokeWidth="2.4" />
            <path d="M-10 -5C-6 -10 2 -12 8 -9" fill="none" stroke="#e08a73" strokeWidth="1.6" opacity="0.65" strokeLinecap="round" />
            <text x="0" y="6" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="16" fontWeight="700" fill="#f1c2a0" opacity="0.92">晚</text>
            <circle cx="-6" cy="8" r="1" fill="#df9a83" opacity="0.55" />
            <circle cx="8" cy="-5" r="0.9" fill="#df9a83" opacity="0.45" />
          </g>
          <path d="M-52 -25C-34 -32 -18 -32 -3 -27" fill="none" stroke="#fff1ce" strokeWidth="1.4" opacity="0.42" strokeLinecap="round" />
          <path d="M40 31C47 37 49 42 51 45" fill="none" stroke="#9f947c" strokeWidth="1.2" opacity="0.35" />
        </g>
      </g>

      {/* ── 近景雨丝：细的、长的、被灯光染暖的 ─────────── */}
      <g stroke="#b2cec7" strokeLinecap="round" fill="none">
        {titleRainMid.map(([x1, y1, x2, y2], i) => (
          <line
            key={`title-rain-mid-${i}`}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            strokeWidth={i % 3 === 0 ? 1.45 : 1.1}
            opacity={x1 < 560 ? 0.13 : 0.24 + (i % 4) * 0.035}
          />
        ))}
      </g>
      <g stroke="#c9ded8" strokeLinecap="round" fill="none">
        {titleRainHeavy.map(([x1, y1, x2, y2], i) => (
          <line
            key={`title-rain-heavy-${i}`}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            strokeWidth={i % 3 === 0 ? 2.1 : 1.55}
            opacity={x1 < 560 ? 0.14 : 0.26 + (i % 3) * 0.04}
          />
        ))}
      </g>
      <g stroke="#ffe0a1" strokeLinecap="round" fill="none">
        <path d="M907 560L895 596" strokeWidth="1.4" opacity="0.3" />
        <path d="M940 581L932 607" strokeWidth="1.2" opacity="0.26" />
        <path d="M955 645L939 691" strokeWidth="1.7" opacity="0.36" />
        <path d="M987 669L976 704" strokeWidth="1.3" opacity="0.34" />
        <path d="M1031 578L1021 607" strokeWidth="1.5" opacity="0.34" />
        <path d="M1069 597L1058 629" strokeWidth="1.3" opacity="0.3" />
        <path d="M1068 682L1048 734" strokeWidth="1.7" opacity="0.28" />
        <path d="M1116 637L1104 668" strokeWidth="1.3" opacity="0.3" />
        <path d="M1130 724L1109 778" strokeWidth="1.8" opacity="0.25" />
        <path d="M1176 676L1164 708" strokeWidth="1.2" opacity="0.22" />
      </g>

      {/* 门灯附近被照亮的雨雾与细小飞沫 */}
      <g fill="#f6c97e">
        <circle cx="948" cy="612" r="2.2" opacity="0.44" /><circle cx="961" cy="658" r="1.7" opacity="0.35" />
        <circle cx="1046" cy="652" r="2.1" opacity="0.42" /><circle cx="1076" cy="620" r="1.5" opacity="0.36" />
        <circle cx="1098" cy="668" r="1.9" opacity="0.28" /><circle cx="1007" cy="685" r="1.8" opacity="0.33" />
        <circle cx="974" cy="711" r="1.4" opacity="0.25" /><circle cx="1037" cy="563" r="1.6" opacity="0.28" />
        <circle cx="1152" cy="724" r="1.6" opacity="0.22" /><circle cx="925" cy="648" r="1.3" opacity="0.32" />
      </g>
      <g fill="#d1e2d8" opacity="0.26">
        <circle cx="872" cy="724" r="1.5" /><circle cx="885" cy="758" r="1" /><circle cx="1238" cy="704" r="1.4" />
        <circle cx="1284" cy="748" r="1" /><circle cx="1378" cy="702" r="1.2" /><circle cx="1516" cy="704" r="1.3" />
        <circle cx="586" cy="716" r="1.2" /><circle cx="436" cy="636" r="0.9" /><circle cx="238" cy="690" r="1" />
      </g>

      {/* ── 水洼细部：门灯与旧信的倒影 ─────────────────── */}
      <g clipPath="url(#titlePuddleClip)">
        <ellipse cx="1004" cy="934" rx="30" ry="37" fill="#e8aa5a" opacity="0.38" filter="url(#mid-blur)" />
        <g filter="url(#ink-soft)" fill="none" strokeLinecap="round">
          <path d="M977 913Q1003 908 1034 915" stroke="#ffdc94" strokeWidth="4.2" opacity="0.55" />
          <path d="M986 923Q1008 919 1030 924" stroke="#f6c477" strokeWidth="3.1" opacity="0.45" />
          <path d="M973 933Q1004 927 1041 935" stroke="#ffd98f" strokeWidth="4.6" opacity="0.46" />
          <path d="M990 944Q1008 941 1027 945" stroke="#f1b76c" strokeWidth="3.2" opacity="0.4" />
          <path d="M980 953Q1005 949 1032 954" stroke="#e3a862" strokeWidth="2.1" opacity="0.3" />
          <path d="M1090 921Q1110 913 1136 919" stroke="#f5dca8" strokeWidth="6" opacity="0.31" />
          <path d="M1094 932Q1116 925 1141 931" stroke="#f5dca8" strokeWidth="4.4" opacity="0.32" />
          <path d="M1087 943Q1112 939 1133 942" stroke="#e7c994" strokeWidth="3.2" opacity="0.26" />
          <path d="M1098 953Q1116 950 1130 952" stroke="#e7c994" strokeWidth="2" opacity="0.2" />
        </g>
        <g filter="url(#ink-soft)" fill="none" strokeLinecap="round">
          <path d="M861 923Q949 903 1048 905M1174 909Q1252 916 1318 931" stroke="#92b8b3" strokeWidth="2.2" opacity="0.29" />
          <path d="M880 940Q966 922 1047 923M1160 927Q1212 938 1280 945" stroke="#8aafad" strokeWidth="1.5" opacity="0.24" />
          <path d="M872 949Q938 956 982 959M1158 958Q1220 945 1274 938M1058 912L1078 913M1112 960L1134 958" stroke="#06242d" strokeWidth="4" opacity="0.28" />
          <path d="M935 909L930 966M1056 906L1062 966M1160 906L1152 969M1251 914L1264 958" stroke="#061b23" strokeWidth="5" opacity="0.22" />
        </g>
        <path d="M1004 901L954 969L1060 970Z" fill="#06151b" opacity="0.15" />
        <ellipse cx="1080" cy="966" rx="176" ry="12" fill="#061a22" opacity="0.36" filter="url(#mid-blur)" />
      </g>
      <g fill="none" stroke="#b5d0c9" strokeLinecap="round">
        <ellipse cx="1114" cy="929" rx="35" ry="7" strokeWidth="1.3" opacity="0.29" />
        <ellipse cx="1114" cy="929" rx="15" ry="3" strokeWidth="1" opacity="0.22" />
        <ellipse cx="972" cy="958" rx="25" ry="4.5" strokeWidth="1.1" opacity="0.22" />
        <ellipse cx="1216" cy="937" rx="20" ry="4" strokeWidth="1" opacity="0.18" />
      </g>

      {/* 台阶边被雨打落的叶与湿石高光 */}
      <g filter="url(#ink-soft)">
        <path d="M1170 900C1178 888 1194 886 1204 894C1196 904 1182 908 1170 900Z" fill="#594b3e" stroke="#172122" strokeWidth="1.6" />
        <path d="M1173 898L1198 894" fill="none" stroke="#b28b5e" strokeWidth="1.1" opacity="0.5" />
        <path d="M859 902C848 890 830 891 820 900C835 909 849 908 859 902Z" fill="#314c4a" stroke="#07181d" strokeWidth="1.7" />
        <path d="M1319 918C1333 909 1347 911 1358 920C1348 929 1332 930 1319 918Z" fill="#6a513d" stroke="#172122" strokeWidth="1.6" opacity="0.85" />
        <path d="M737 961C751 951 767 955 778 963C762 970 748 969 737 961Z" fill="#263f43" stroke="#07181d" strokeWidth="1.7" />
        <path d="M1437 949C1448 940 1464 942 1474 951C1458 958 1446 958 1437 949Z" fill="#324a48" stroke="#07181d" strokeWidth="1.6" />
        <path d="M884 938C905 935 925 936 943 939M1218 910Q1248 902 1276 906M1312 971Q1356 956 1396 960M1000 982Q1034 976 1064 980" fill="none" stroke="#9ebeb8" strokeWidth="1.5" opacity="0.27" strokeLinecap="round" />
      </g>

      {/* 左下角低矮的雾脚 */}
      <g filter="url(#soft-blur)">
        <ellipse cx="152" cy="858" rx="294" ry="82" fill="#4f7b7e" opacity="0.2" />
        <ellipse cx="486" cy="934" rx="328" ry="36" fill="#3f696d" opacity="0.16" />
      </g>
      <g fill="#081a20" opacity="0.7" filter="url(#wash-edge)">
        <path d="M0 886C68 838 124 850 170 824C210 842 218 880 262 892C190 919 78 932 0 946Z" />
        <path d="M42 804C62 770 100 759 136 771C120 792 86 804 42 804Z" />
        <path d="M286 898C312 863 354 866 380 890C346 905 314 908 286 898Z" />
      </g>
      <g fill="none" stroke="#0b252c" strokeWidth="4" strokeLinecap="round" opacity="0.8" filter="url(#ink-soft)">
        <path d="M110 838C96 798 70 774 34 763M90 788C102 765 120 748 142 737M322 882C334 849 359 826 388 811" />
      </g>

      {/* ── 让左侧 35% 安静下来，再统一铺纸纹、收暗角 ─── */}
      <rect x="0" y="0" width="650" height="1000" fill="url(#titleLeftShade)" pointerEvents="none" />
      <ellipse cx="262" cy="498" rx="360" ry="380" fill="#07171d" opacity="0.23" filter="url(#soft-blur)" pointerEvents="none" />
      <path d="M0 0H1600V1000H0Z" fill="url(#paper-fibers)" opacity="0.92" pointerEvents="none" />
      <path d="M0 0H1600V1000H0Z" fill="url(#titleGrain)" opacity="0.8" pointerEvents="none" />
      <rect x="0" y="0" width="1600" height="1000" fill="url(#vignette)" opacity="0.94" pointerEvents="none" />
      <rect x="0" y="900" width="1600" height="100" fill="url(#titleClockShadow)" opacity="0.34" pointerEvents="none" />
    </svg>
  );
}
