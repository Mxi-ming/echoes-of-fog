import type { SceneArtProps } from "./types";

const GATE_LEFT_BLOCKS: Array<[number, number, number, number, string]> = [
  [0, 0, 178, 72, "#10272b"],
  [180, 0, 156, 66, "#173337"],
  [0, 74, 154, 88, "#1b383b"],
  [152, 68, 128, 102, "#244548"],
  [278, 96, 108, 86, "#173236"],
  [0, 178, 116, 82, "#244247"],
  [114, 176, 166, 90, "#1b363a"],
  [280, 180, 106, 82, "#29494a"],
  [0, 258, 152, 92, "#183338"],
  [152, 264, 118, 80, "#254548"],
  [270, 260, 114, 88, "#1c3a3d"],
  [0, 348, 112, 76, "#28494b"],
  [112, 344, 172, 94, "#1b373b"],
  [284, 346, 102, 78, "#234345"],
  [0, 422, 160, 70, "#1a3539"],
  [158, 436, 112, 78, "#27474a"],
  [270, 422, 116, 78, "#1d3b3e"],
  [0, 490, 118, 88, "#244448"],
  [116, 512, 174, 78, "#183338"],
  [288, 498, 98, 82, "#27474a"],
  [0, 576, 150, 84, "#173136"],
  [148, 588, 132, 80, "#234448"],
  [280, 578, 106, 96, "#1b393c"],
  [0, 658, 120, 86, "#244347"],
  [118, 666, 166, 92, "#1a3539"],
  [282, 672, 104, 84, "#27474a"],
  [0, 742, 162, 82, "#1b363a"],
  [160, 756, 128, 90, "#223f43"],
  [286, 754, 100, 96, "#173237"],
  [0, 822, 396, 86, "#142c31"],
];

const GATE_RIGHT_BLOCKS: Array<[number, number, number, number, string]> = [
  [1378, 0, 222, 70, "#10262a"],
  [1250, 0, 128, 60, "#163036"],
  [1190, 68, 132, 92, "#1a383c"],
  [1322, 82, 136, 78, "#1c3b3e"],
  [1458, 64, 142, 98, "#152f34"],
  [1186, 160, 112, 84, "#173337"],
  [1298, 160, 154, 86, "#203f43"],
  [1452, 162, 148, 88, "#18353a"],
  [1184, 246, 104, 90, "#1d3c40"],
  [1288, 248, 148, 84, "#173439"],
  [1436, 250, 164, 92, "#1d3d40"],
  [1182, 338, 116, 76, "#19373b"],
  [1298, 334, 144, 86, "#224348"],
  [1442, 344, 158, 82, "#153136"],
  [1180, 418, 122, 88, "#1d3b3f"],
  [1302, 422, 140, 84, "#163236"],
  [1442, 428, 158, 82, "#1c3b3f"],
  [1180, 508, 110, 86, "#18353a"],
  [1290, 510, 156, 90, "#1e3c41"],
  [1446, 512, 154, 92, "#162f34"],
  [1180, 596, 134, 84, "#1c3b3f"],
  [1314, 602, 130, 88, "#173338"],
  [1444, 606, 156, 86, "#1d3c40"],
  [1180, 682, 112, 92, "#163337"],
  [1292, 692, 154, 86, "#1b3a3e"],
  [1446, 694, 154, 92, "#18343a"],
  [1180, 774, 132, 96, "#1a373b"],
  [1312, 780, 142, 92, "#163136"],
  [1454, 786, 146, 90, "#1c3a3d"],
  [1180, 870, 420, 74, "#11292d"],
];

const GATE_RAIN: Array<[number, number, number, number, number]> = [
  [410, 278, 409, 326, 0.2], [442, 246, 441, 310, 0.22], [470, 208, 468, 263, 0.18],
  [506, 264, 505, 332, 0.16], [548, 220, 546, 286, 0.2], [592, 266, 590, 318, 0.16],
  [626, 206, 624, 255, 0.22], [666, 246, 664, 296, 0.16], [706, 214, 704, 270, 0.2],
  [900, 236, 899, 288, 0.17], [938, 212, 936, 276, 0.2], [966, 282, 964, 320, 0.14],
  [1094, 240, 1092, 284, 0.16], [1132, 286, 1130, 332, 0.14], [1154, 350, 1152, 415, 0.19],
  [456, 348, 455, 392, 0.15], [540, 350, 538, 394, 0.14], [610, 362, 608, 412, 0.17],
  [928, 332, 927, 392, 0.15], [976, 382, 975, 428, 0.15], [1148, 450, 1146, 486, 0.14],
  [430, 474, 428, 536, 0.17], [558, 498, 556, 548, 0.15], [924, 482, 922, 534, 0.14],
  [1108, 522, 1106, 576, 0.15], [464, 604, 462, 654, 0.14], [602, 614, 600, 650, 0.12],
  [934, 590, 932, 648, 0.13], [1160, 610, 1158, 668, 0.14], [486, 700, 484, 742, 0.11],
  [588, 710, 586, 762, 0.12], [1116, 702, 1114, 752, 0.12], [1138, 744, 1136, 806, 0.11],
];

const GATE_FINE_RAIN: Array<[number, number, number, number, number]> = [
  [64, 138, 56, 190, 0.12], [124, 64, 116, 120, 0.11], [286, 426, 279, 478, 0.12],
  [88, 522, 80, 570, 0.1], [44, 704, 37, 754, 0.13], [326, 610, 319, 662, 0.1],
  [376, 422, 370, 476, 0.11], [554, 92, 548, 132, 0.1], [612, 442, 606, 486, 0.09],
  [682, 500, 676, 548, 0.08], [892, 156, 887, 196, 0.1], [1176, 308, 1169, 358, 0.11],
  [1232, 172, 1225, 226, 0.1], [1300, 478, 1293, 536, 0.11], [1374, 254, 1367, 304, 0.1],
  [1502, 370, 1495, 426, 0.11], [1562, 558, 1555, 608, 0.1], [1270, 646, 1263, 704, 0.1],
  [1408, 818, 1401, 868, 0.12], [1538, 822, 1531, 874, 0.11], [420, 900, 414, 938, 0.09],
  [708, 902, 702, 942, 0.08], [1124, 906, 1118, 946, 0.09], [1484, 912, 1478, 946, 0.09],
];

const GATE_LEFT_BARS = [414, 438, 462, 486, 510, 534, 558, 582, 606, 625];
const GATE_RIGHT_BARS = [884, 908, 932, 956, 980, 1004, 1028, 1052, 1076, 1100, 1124, 1148, 1166];
const GATE_TRANSOM_BARS = [648, 686, 724, 762, 846];

export function GateScene({ phase: _phase, flags: _flags }: SceneArtProps) {
  return (
    <svg
      className="scene-svg"
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="gateNight" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#071316" />
          <stop offset="0.45" stopColor="#16353a" />
          <stop offset="0.8" stopColor="#315154" />
          <stop offset="1" stopColor="#1b383c" />
        </linearGradient>
        <radialGradient id="gateFog" cx="52%" cy="54%" r="58%">
          <stop offset="0" stopColor="#8fa9a2" stopOpacity="0.5" />
          <stop offset="0.55" stopColor="#5f817e" stopOpacity="0.22" />
          <stop offset="1" stopColor="#2e5052" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="gateLampGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffe7ad" stopOpacity="0.95" />
          <stop offset="0.28" stopColor="#e8b15f" stopOpacity="0.52" />
          <stop offset="0.68" stopColor="#d79547" stopOpacity="0.16" />
          <stop offset="1" stopColor="#d79547" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="gateLampCone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4c978" stopOpacity="0.48" />
          <stop offset="0.5" stopColor="#e6ad5c" stopOpacity="0.17" />
          <stop offset="1" stopColor="#e6ad5c" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="gateLanternGlass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff2c6" />
          <stop offset="0.48" stopColor="#edb867" />
          <stop offset="1" stopColor="#a56536" />
        </linearGradient>
        <linearGradient id="gateWet" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#254346" />
          <stop offset="0.5" stopColor="#122d31" />
          <stop offset="1" stopColor="#071518" />
        </linearGradient>
        <linearGradient id="gateDoorFace" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1d4043" />
          <stop offset="0.55" stopColor="#153336" />
          <stop offset="1" stopColor="#0c2226" />
        </linearGradient>
        <linearGradient id="gateSeam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffe2a6" stopOpacity="0" />
          <stop offset="0.42" stopColor="#ffd995" stopOpacity="0.95" />
          <stop offset="1" stopColor="#e7a957" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id="gateTowerWash" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#26464a" />
          <stop offset="0.55" stopColor="#284b4e" />
          <stop offset="1" stopColor="#3c5e5d" stopOpacity="0.55" />
        </linearGradient>
        <clipPath id="gateOpeningClip">
          <path d="M 392 874 L 392 290 C 392 168 562 98 784 98 C 1006 98 1178 168 1178 290 L 1178 874 Z" />
        </clipPath>
        <clipPath id="gateEnvelopeClip">
          <rect x="-63" y="-72" width="126" height="144" rx="2" />
        </clipPath>
        <clipPath id="gateBoardClip">
          <rect x="172" y="330" width="178" height="246" />
        </clipPath>
        <clipPath id="gatePuddleLeft">
          <path d="M 64 944 C 102 916 206 916 302 926 C 392 934 470 946 478 958 C 448 978 304 986 184 978 C 112 972 54 960 64 944 Z" />
        </clipPath>
        <clipPath id="gatePuddleRight">
          <path d="M 884 950 C 932 924 1108 922 1234 934 C 1328 942 1380 954 1356 970 C 1300 990 1060 992 950 978 C 906 972 870 960 884 950 Z" />
        </clipPath>
      </defs>

      <rect width="1600" height="1000" fill="#0d2226" />

      {/* Courtyard, rain fog and the one lit window of the bell tower */}
      <g clipPath="url(#gateOpeningClip)">
        <rect x="388" y="88" width="794" height="792" fill="url(#gateNight)" />
        <path d="M 392 512 C 520 434 676 462 808 440 C 938 418 1070 392 1182 438 L 1182 872 L 392 872 Z" fill="url(#gateFog)" />
        <g fill="none" stroke="#8eaaa3" strokeWidth="2" strokeLinecap="round" opacity="0.2" filter="url(#ink-soft)">
          <path d="M 396 486 Q 590 442 700 466 T 944 438" />
          <path d="M 420 540 Q 590 504 762 514 T 1170 482" />
          <path d="M 410 616 Q 612 570 802 592 T 1172 558" />
        </g>
        <g filter="url(#ink-rough)">
          <path d="M 870 874 V 656 L 922 604 L 1024 592 L 1104 598 L 1178 552 V 874 Z" fill="#1d3b3f" stroke="#071316" strokeWidth="4" />
          <path d="M 894 628 L 924 608 L 1008 598 L 1088 604 L 1156 572" fill="none" stroke="#537672" strokeWidth="3" opacity="0.55" />
          <rect x="932" y="688" width="34" height="54" fill="#0a1b1f" stroke="#071316" strokeWidth="3" />
          <rect x="1038" y="668" width="38" height="58" fill="#0a1b1f" stroke="#071316" strokeWidth="3" />
          <path d="M 932 704 H 966 M 949 688 V 742 M 1038 688 H 1076 M 1057 668 V 726" stroke="#36575a" strokeWidth="2.2" />
        </g>
        <g filter="url(#ink-rough)">
          <circle cx="1020" cy="350" r="86" fill="url(#gateLampGlow)" opacity="0.55" />
          <path d="M 1020 112 L 1020 144" stroke="#081518" strokeWidth="4" />
          <circle cx="1020" cy="110" r="5" fill="#09171a" />
          <path d="M 1020 132 L 962 228 L 1078 228 Z" fill="#163137" stroke="#071316" strokeWidth="4" />
          <path d="M 1020 132 L 994 228 M 1020 132 L 1048 228" stroke="#416264" strokeWidth="2.2" opacity="0.65" />
          <rect x="962" y="226" width="116" height="66" fill="#24464a" stroke="#071316" strokeWidth="4" />
          <path d="M 954 226 H 1086 M 968 288 H 1072" stroke="#061417" strokeWidth="7" />
          <path d="M 976 242 V 274 Q 986 258 996 274 V 242 Z M 1010 242 V 274 Q 1020 258 1030 274 V 242 Z M 1044 242 V 274 Q 1054 258 1064 274 V 242 Z" fill="#0b1d22" stroke="#071316" strokeWidth="2" />
          <path d="M 1014 254 Q 1020 248 1026 254 L 1024 263 H 1016 Z" fill="#746447" opacity="0.7" />
          <path d="M 972 292 L 1068 292 L 1068 828 L 982 850 Z" fill="url(#gateTowerWash)" stroke="#071316" strokeWidth="4.5" />
          <path d="M 972 324 L 1068 324 M 972 406 L 1068 406 M 972 484 L 1068 486 M 978 562 L 1068 564 M 980 642 L 1068 644 M 982 724 L 1068 724 M 982 790 L 1068 790" fill="none" stroke="#0b2024" strokeWidth="2.4" opacity="0.68" />
          <path d="M 990 327 V 390 M 1002 328 V 360 M 1052 408 V 466 M 1040 486 V 538 M 1054 566 V 620" stroke="#11282d" strokeWidth="3" opacity="0.65" />
          <circle cx="1020" cy="309" r="19" fill="#11282d" stroke="#d0b37a" strokeWidth="2.5" opacity="0.75" />
          <path d="M 1020 296 V 309 L 1029 315" fill="none" stroke="#b9a278" strokeWidth="2" opacity="0.65" />
          <path d="M 1006 374 V 354 Q 1020 338 1034 354 V 374 Z" fill="#0a191d" stroke="#071316" strokeWidth="3.5" />
          <path d="M 1004 371 V 353 Q 1020 336 1036 353 V 371 Z" fill="#ffd995" stroke="#8d6336" strokeWidth="2" />
          <path d="M 1020 342 V 385 M 1005 365 H 1035" stroke="#5f452d" strokeWidth="2.4" />
          <path d="M 988 448 V 430 Q 997 417 1006 430 V 448 Z" fill="#0a1c20" stroke="#071316" strokeWidth="3" />
          <path d="M 1038 500 V 482 Q 1048 468 1058 482 V 500 Z" fill="#0a1c20" stroke="#071316" strokeWidth="3" />
          <path d="M 966 286 H 1074 M 980 848 L 1068 826" stroke="#64827c" strokeWidth="2.5" opacity="0.45" />
        </g>
        <g fill="none" stroke="#0b1e22" strokeWidth="5" strokeLinecap="round" opacity="0.82" filter="url(#ink-soft)">
          <path d="M 512 874 C 516 742 544 630 528 512 C 518 438 478 392 436 326" />
          <path d="M 528 536 C 566 490 604 458 642 388 M 524 496 C 486 470 460 436 422 416" />
          <path d="M 536 684 C 568 624 612 606 640 558 M 546 618 C 580 610 616 592 638 592" />
          <path d="M 430 370 C 448 350 468 346 498 334 M 478 424 C 500 420 520 400 534 386" />
        </g>
        <g fill="#0c2024" opacity="0.7">
          <circle cx="486" cy="410" r="8" /><circle cx="514" cy="380" r="6" />
          <circle cx="594" cy="468" r="8" /><circle cx="620" cy="426" r="6" />
          <circle cx="598" cy="608" r="7" /><circle cx="558" cy="664" r="6" />
        </g>
        <path d="M 392 764 Q 530 712 668 750 T 948 726 T 1180 742 V 876 H 392 Z" fill="#577b79" opacity="0.34" filter="url(#soft-blur)" />
        <path d="M 392 808 Q 590 760 782 794 T 1180 782 V 878 H 392 Z" fill="#86a49e" opacity="0.22" filter="url(#soft-blur)" />
        <g stroke="#a9c5be" strokeWidth="1.8" strokeLinecap="round" opacity="0.23">
          {GATE_RAIN.map(([x1, y1, x2, y2, o], i) => (
            <line key={`gate-rain-${i}`} x1={x1} y1={y1} x2={x2} y2={y2} opacity={o} />
          ))}
        </g>
        <rect x="388" y="88" width="794" height="792" fill="url(#paper-fibers)" opacity="0.68" />
      </g>

      {/* Facade, arch and damp stone pillars */}
      <g filter="url(#ink-rough)">
        <rect x="0" y="0" width="1600" height="104" fill="#0f262a" />
        <path d="M 0 44 Q 160 22 326 58 M 1222 54 Q 1410 26 1600 58" fill="none" stroke="#315054" strokeWidth="3" opacity="0.55" />
        {GATE_LEFT_BLOCKS.map(([x, y, w, h, fill], i) => (
          <g key={`gate-lb-${i}`}>
            <rect x={x} y={y} width={w} height={h} fill={fill} stroke="#071316" strokeWidth="4.2" />
            <path d={`M ${x + 8} ${y + 9} H ${x + w - 12} M ${x + 6} ${y + 14} V ${y + h - 12}`} fill="none" stroke="#62817b" strokeWidth="2.2" opacity="0.26" />
            <path d={`M ${x + 12} ${y + h - 8} H ${x + w - 18}`} fill="none" stroke="#061316" strokeWidth="3.5" opacity="0.45" />
          </g>
        ))}
        {GATE_RIGHT_BLOCKS.map(([x, y, w, h, fill], i) => (
          <g key={`gate-rb-${i}`}>
            <rect x={x} y={y} width={w} height={h} fill={fill} stroke="#071316" strokeWidth="4.2" />
            <path d={`M ${x + 9} ${y + 10} H ${x + w - 13} M ${x + 7} ${y + 15} V ${y + h - 12}`} fill="none" stroke="#6b8c86" strokeWidth="2.2" opacity="0.24" />
            <path d={`M ${x + 14} ${y + h - 8} H ${x + w - 20}`} fill="none" stroke="#061316" strokeWidth="3.5" opacity="0.42" />
          </g>
        ))}
        <path d="M 350 892 V 298 C 350 152 546 82 784 82 C 1022 82 1222 152 1222 298 V 892" fill="none" stroke="#071519" strokeWidth="128" />
        <path d="M 350 892 V 298 C 350 152 546 82 784 82 C 1022 82 1222 152 1222 298 V 892" fill="none" stroke="#254649" strokeWidth="108" />
        <path d="M 350 892 V 298 C 350 152 546 82 784 82 C 1022 82 1222 152 1222 298 V 892" fill="none" stroke="#557671" strokeWidth="3.5" opacity="0.55" transform="translate(0,-9)" />
        <g fill="none" stroke="#0b2024" strokeWidth="4.2" opacity="0.78">
          <path d="M 458 114 L 430 48 M 536 96 L 518 34 M 618 86 L 606 24 M 704 80 L 702 22 M 872 80 L 874 22 M 956 88 L 968 26 M 1036 98 L 1054 36 M 1114 118 L 1142 52" />
          <path d="M 300 374 H 398 M 300 498 H 398 M 300 630 H 398 M 300 760 H 398 M 1170 374 H 1272 M 1170 498 H 1272 M 1170 630 H 1272 M 1170 760 H 1272" />
          <path d="M 430 48 L 496 62 M 518 34 L 572 46 M 606 24 L 660 30 M 702 22 L 748 19 M 874 22 L 930 26 M 968 26 L 1022 38 M 1054 36 L 1108 52 M 1142 52 L 1190 74" />
        </g>
        <path d="M 300 380 H 398 M 300 504 H 398 M 300 636 H 398 M 300 766 H 398 M 1170 380 H 1272 M 1170 504 H 1272 M 1170 636 H 1272 M 1170 766 H 1272" fill="none" stroke="#5e817b" strokeWidth="2" opacity="0.38" />
        <path d="M 398 878 V 292 C 398 176 568 106 784 106 C 1000 106 1172 176 1172 292 V 878" fill="none" stroke="#071316" strokeWidth="26" />
        <path d="M 411 872 V 294 C 411 184 574 119 784 119 C 994 119 1159 184 1159 294 V 872" fill="none" stroke="#658780" strokeWidth="3.5" opacity="0.62" />
        <path d="M 414 882 V 296 C 414 186 576 122 784 122 C 992 122 1156 186 1156 296 V 882" fill="none" stroke="#0a1c20" strokeWidth="4" opacity="0.65" />
        <path d="M 676 28 L 698 28 L 692 128 L 676 132 Z M 892 28 L 914 28 L 910 132 L 894 128 Z" fill="#315356" stroke="#071316" strokeWidth="3.5" opacity="0.8" />
        <g fill="#294a47" opacity="0.64">
          <path d="M 0 856 C 42 834 78 846 104 862 C 82 884 46 898 0 906 Z" />
          <path d="M 130 874 C 166 862 192 872 208 892 C 180 902 144 900 122 888 Z" />
          <path d="M 1192 96 C 1222 78 1260 94 1274 132 C 1244 136 1208 128 1192 96 Z" />
          <path d="M 1390 882 C 1440 856 1502 860 1542 882 C 1512 904 1442 914 1390 882 Z" />
        </g>
        <g fill="none" stroke="#4c7265" strokeWidth="3" strokeLinecap="round" opacity="0.56">
          <path d="M 8 104 C 26 150 12 192 34 234 M 38 110 C 56 154 46 190 64 214" />
          <path d="M 1338 86 C 1348 136 1334 178 1356 214 M 1470 84 C 1478 132 1468 168 1492 202" />
          <path d="M 1304 832 C 1316 786 1302 742 1322 704 M 1518 822 C 1528 760 1512 724 1528 684" />
        </g>
      </g>

      <text x="793" y="104" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="54" fontWeight="700" letterSpacing="18" fill="#071417" opacity="0.78">钟楼旧馆</text>
      <text x="790" y="100" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="54" fontWeight="700" letterSpacing="18" fill="#d6b77e" stroke="#7d6848" strokeWidth="0.7">钟楼旧馆</text>
      <g fill="#c8a971" opacity="0.42">
        <circle cx="438" cy="156" r="2.5" /><circle cx="456" cy="238" r="2" />
        <circle cx="1134" cy="160" r="2.5" /><circle cx="1190" cy="246" r="2" />
        <path d="M 366 520 l 10 14 l -7 24 l 12 18" fill="none" stroke="#071316" strokeWidth="3" />
        <path d="M 1264 552 l 12 18 l -10 24 l 14 28" fill="none" stroke="#071316" strokeWidth="3" />
      </g>

      {/* Announcement board under the lantern */}
      <g filter="url(#ink-rough)">
        <rect x="152" y="316" width="218" height="280" fill="#071214" opacity="0.55" />
        <path d="M 152 318 L 169 302 L 360 302 L 377 318 Z" fill="#152d31" stroke="#071316" strokeWidth="4" />
        <rect x="160" y="318" width="202" height="272" rx="3" fill="#2c3935" stroke="#071316" strokeWidth="5" />
        <rect x="170" y="328" width="182" height="250" fill="#3b3b31" stroke="#0a181a" strokeWidth="3.5" />
        <path d="M 166 324 H 354 M 165 582 H 354" fill="none" stroke="#6a8075" strokeWidth="2.4" opacity="0.42" />
        <path d="M 196 308 l -12 16 M 316 308 l 10 14" stroke="#071316" strokeWidth="3" />
      </g>
      <g filter="url(#ink-small)">
        <g transform="rotate(-1.8 228 414)">
          <rect x="178" y="339" width="102" height="151" fill="#e8d6b3" stroke="#4c4638" strokeWidth="2" />
          <path d="M 179 481 Q 212 488 279 486 L 279 490 L 179 490 Z" fill="#c8b28a" />
        </g>
        <g transform="rotate(2.5 316 405)">
          <rect x="282" y="337" width="68" height="138" fill="#d5c19a" stroke="#4a4437" strokeWidth="2" />
          <path d="M 285 486 L 318 480 L 350 472 L 350 478 L 284 490 Z" fill="#b49d73" />
          <rect x="293" y="383" width="44" height="34" fill="#798a80" opacity="0.65" />
          <path d="M 297 409 L 310 394 L 320 404 L 330 388" fill="none" stroke="#3d4945" strokeWidth="2.2" />
        </g>
        <g transform="rotate(-3 224 535)">
          <rect x="176" y="500" width="96" height="70" fill="#cbb58c" stroke="#4c4638" strokeWidth="2" />
          <path d="M 180 566 Q 226 558 268 568 L 270 575 L 178 573 Z" fill="#ab946b" />
        </g>
        <g transform="rotate(1.6 308 528)">
          <rect x="274" y="486" width="70" height="84" fill="#e2d0ac" stroke="#4a4437" strokeWidth="2" />
          <path d="M 340 562 L 344 570 L 321 570 Z" fill="#bca77e" />
        </g>
        <path d="M 178 343 L 198 342 M 282 340 L 300 340 M 176 503 L 194 502 M 274 489 L 289 489" stroke="#9c4e42" strokeWidth="5" />
        <path d="M 185 342 Q 238 356 350 344" fill="none" stroke="#b9aa90" strokeWidth="1.6" opacity="0.72" />
        <circle cx="185" cy="342" r="3" fill="#b85a4c" /><circle cx="350" cy="344" r="3" fill="#b85a4c" />
        <circle cx="274" cy="489" r="2.6" fill="#d2b171" /><circle cx="178" cy="342" r="2.6" fill="#d2b171" />
        <g clipPath="url(#gateBoardClip)">
          <path d="M 190 332 C 196 362 186 388 192 420 M 320 332 C 314 372 326 392 318 424 M 336 428 C 330 470 340 502 334 542 M 240 444 C 246 482 236 516 242 552 M 204 512 C 208 532 198 554 202 570" fill="none" stroke="#a7c3bb" strokeWidth="2.4" opacity="0.3" strokeLinecap="round" />
          <path d="M 172 330 L 260 330 L 172 464 Z" fill="#e5f1e9" opacity="0.07" />
        </g>
      </g>
      <g fontFamily="KaiTi, STKaiti, serif" textAnchor="middle">
        <text x="229" y="365" fontFamily="KaiTi, STKaiti, serif" fontSize="22" fontWeight="700" letterSpacing="1" fill="#342b22">拆除告示</text>
        <text x="229" y="379" fontFamily="KaiTi, STKaiti, serif" fontSize="9" letterSpacing="4" fill="#7e4038">旧馆停办</text>
        <text x="317" y="354" fontFamily="KaiTi, STKaiti, serif" fontSize="12" fontWeight="700" fill="#332d25">新馆纪念墙</text>
        <text x="222" y="521" fontFamily="KaiTi, STKaiti, serif" fontSize="17" fontWeight="700" letterSpacing="1" fill="#3b3127">钟楼旧馆</text>
        <text x="308" y="508" fontFamily="KaiTi, STKaiti, serif" fontSize="17" fontWeight="700" letterSpacing="5" fill="#8f4339">寻人</text>
        <text x="258" y="472" fontFamily="KaiTi, STKaiti, serif" fontSize="17" fontWeight="700" fill="#a54c41" transform="rotate(-7 258 466)">封</text>
      </g>
      <g fill="none" stroke="#5d5547" strokeWidth="1.5" opacity="0.72" strokeLinecap="round">
        <path d="M 188 392 H 266 M 188 403 H 258 M 188 414 H 270 M 188 425 H 248 M 188 436 H 264 M 188 447 H 240" />
        <path d="M 188 459 H 228 M 188 492 H 234" />
        <path d="M 287 365 H 343 M 287 371 H 335 M 287 423 H 342 M 287 430 H 332 M 287 437 H 340 M 287 444 H 328 M 287 451 H 336" />
        <path d="M 185 534 H 264 M 185 544 H 254 M 185 554 H 262 M 185 561 H 236" />
        <path d="M 283 527 H 334 M 283 537 H 326 M 283 547 H 332 M 283 556 H 310" />
      </g>
      <g fill="none" stroke="#a54c41" strokeWidth="2.4" opacity="0.76">
        <circle cx="258" cy="466" r="13" />
        <path d="M 282 528 H 336 M 283 562 H 330" strokeDasharray="3 4" />
      </g>

      {/* Iron gate leaves and the pedestrian side door */}
      <g filter="url(#ink-rough)">
        <g fill="none" strokeLinecap="round">
          <path d="M 404 866 V 300 M 404 332 H 632 M 404 560 H 632 M 404 704 H 632 M 404 830 H 632" stroke="#071316" strokeWidth="12" />
          <path d="M 1170 868 V 300 M 866 332 H 1170 M 866 560 H 1170 M 866 704 H 1170 M 866 830 H 1170" stroke="#071316" strokeWidth="12" />
          <path d="M 408 350 H 628 M 408 582 H 628 M 408 724 H 628 M 408 848 H 628 M 870 350 H 1166 M 870 582 H 1166 M 870 724 H 1166 M 870 848 H 1166" stroke="#56756f" strokeWidth="2.2" opacity="0.4" />
          {GATE_LEFT_BARS.map((x, i) => (
            <g key={`gate-lbar-${i}`}>
              <line x1={x} y1="274" x2={x} y2="868" stroke="#071316" strokeWidth="8.5" />
              <line x1={x - 1.8} y1="292" x2={x - 1.8} y2="846" stroke="#56756f" strokeWidth="1.8" opacity="0.4" />
              <path d={`M ${x - 7} 274 L ${x} 258 L ${x + 7} 274 Z`} fill="#071316" />
            </g>
          ))}
          {GATE_RIGHT_BARS.map((x, i) => (
            <g key={`gate-rbar-${i}`}>
              <line x1={x} y1="278" x2={x} y2="868" stroke="#071316" strokeWidth="8.5" />
              <line x1={x - 1.8} y1="294" x2={x - 1.8} y2="846" stroke="#5d7c75" strokeWidth="1.8" opacity="0.4" />
              <path d={`M ${x - 7} 278 L ${x} 262 L ${x + 7} 278 Z`} fill="#071316" />
            </g>
          ))}
          {GATE_TRANSOM_BARS.map((x, i) => (
            <g key={`gate-tbar-${i}`}>
              <line x1={x} y1="288" x2={x} y2="548" stroke="#071316" strokeWidth="8" />
              <line x1={x - 1.6} y1="302" x2={x - 1.6} y2="540" stroke="#5a7b74" strokeWidth="1.7" opacity="0.4" />
            </g>
          ))}
          <path d="M 642 284 H 854 M 642 450 H 854 M 642 534 H 854" fill="none" stroke="#071316" strokeWidth="11" />
          <path d="M 642 470 Q 682 440 718 470 Q 752 500 724 518 Q 698 532 686 508 M 848 470 Q 810 440 774 470 Q 742 498 768 518 Q 794 532 806 508" fill="none" stroke="#071316" strokeWidth="6.5" />
          <path d="M 632 548 H 866 M 632 552 H 866" fill="none" stroke="#071316" strokeWidth="9" />
          <path d="M 466 278 Q 492 308 476 338 M 580 278 Q 554 308 570 338" fill="none" stroke="#071316" strokeWidth="5" />
          <path d="M 466 278 Q 492 308 476 338 M 580 278 Q 554 308 570 338" fill="none" stroke="#5a7770" strokeWidth="1.8" opacity="0.45" />
          <path d="M 904 284 Q 944 322 914 344 M 1118 284 Q 1078 322 1108 344" fill="none" stroke="#071316" strokeWidth="5" />
        </g>
        <path d="M 640 874 V 548 H 858 V 874 Z" fill="#071316" />
        <path d="M 638 550 H 857 V 891 H 638 Z" fill="url(#gateDoorFace)" stroke="#071316" strokeWidth="5" />
        <path d="M 650 562 H 835 V 879 H 650 Z" fill="none" stroke="#4f726d" strokeWidth="2.4" opacity="0.54" />
        <g fill="#102c30" stroke="#071316" strokeWidth="4">
          <rect x="660" y="574" width="70" height="68" rx="2" />
          <rect x="746" y="574" width="78" height="68" rx="2" />
          <rect x="660" y="658" width="70" height="120" rx="2" />
          <rect x="746" y="658" width="78" height="120" rx="2" />
          <rect x="660" y="794" width="164" height="70" rx="2" />
        </g>
        <g fill="none" stroke="#557873" strokeWidth="2" opacity="0.5">
          <path d="M 668 584 H 722 V 634 M 754 584 H 816 V 634 M 668 668 H 722 V 768 M 754 668 H 816 V 768 M 668 804 H 816 V 854" />
        </g>
        <g fill="#0b2024" stroke="#071316" strokeWidth="3">
          <path d="M 640 596 H 678 L 670 617 H 641 Z M 640 708 H 678 L 670 730 H 641 Z M 640 820 H 678 L 670 842 H 641 Z" />
          <circle cx="657" cy="607" r="3.2" fill="#7f9a8f" /><circle cx="657" cy="718" r="3.2" fill="#7f9a8f" /><circle cx="657" cy="830" r="3.2" fill="#7f9a8f" />
        </g>
        <g>
          <rect x="817" y="680" width="24" height="52" rx="8" fill="#7e6641" stroke="#071316" strokeWidth="3.5" />
          <circle cx="828" cy="698" r="10" fill="#d3ad69" stroke="#071316" strokeWidth="3" />
          <path d="M 822 693 Q 828 687 835 695" fill="none" stroke="#ffe1a3" strokeWidth="2.4" />
          <path d="M 828 708 V 718 M 824 718 Q 828 724 832 718 Z" fill="#071316" stroke="#071316" strokeWidth="2.5" />
          <path d="M 816 736 Q 822 752 818 780" fill="none" stroke="#7f4038" strokeWidth="4" opacity="0.5" />
        </g>
        <path d="M 847 563 H 854 V 887 H 847 Z" fill="url(#gateSeam)" />
        <path d="M 850 566 V 881" stroke="#ffe0a0" strokeWidth="2.5" opacity="0.86" />
        <path d="M 840 572 V 874" stroke="#557874" strokeWidth="2" opacity="0.42" />
        <path d="M 678 560 Q 732 548 786 560 M 708 570 Q 744 564 778 571" fill="none" stroke="#b85a4c" strokeWidth="2.5" opacity="0.55" />
      </g>
      <g filter="url(#glow-soft)" opacity="0.55">
        <rect x="847" y="572" width="9" height="300" fill="#ffd995" />
        <ellipse cx="857" cy="890" rx="28" ry="8" fill="#ffd995" />
      </g>

      {/* The door ring mounted on the scrollwork above the door */}
      <g filter="url(#ink-soft)">
        <path d="M 808 256 C 800 272 782 282 766 300 C 748 326 752 372 778 394 C 790 404 803 409 808 410 C 819 406 834 398 844 380 C 860 354 858 320 840 296 C 828 280 814 270 808 256 Z" fill="#0b1a1d" opacity="0.6" transform="translate(3,5)" />
        <path d="M 808 258 C 798 274 780 283 767 301 C 750 326 754 370 779 391 C 791 401 802 405 808 406 C 818 403 832 395 842 378 C 857 352 855 321 838 298 C 826 282 814 273 808 258 Z" fill="#1c3d40" stroke="#071316" strokeWidth="4.5" />
        <path d="M 808 274 C 796 286 781 296 774 313 C 763 337 771 367 789 381 C 816 393 838 365 838 337 C 837 314 823 295 808 274 Z" fill="#274a4c" stroke="#071316" strokeWidth="2.6" />
        <path d="M 788 292 Q 772 318 779 346 M 793 294 Q 782 314 782 332" fill="none" stroke="#78958c" strokeWidth="2.2" opacity="0.42" />
        <path d="M 808 258 L 796 280 L 808 290 L 820 280 Z" fill="#26484a" stroke="#071316" strokeWidth="3" />
        <circle cx="808" cy="338" r="10" fill="#a68451" stroke="#071316" strokeWidth="3.2" />
        <circle cx="805" cy="335" r="3" fill="#edd18e" opacity="0.8" />
        <circle cx="776" cy="342" r="4.5" fill="#8c7a59" stroke="#071316" strokeWidth="2.2" />
        <circle cx="839" cy="342" r="4.5" fill="#8c7a59" stroke="#071316" strokeWidth="2.2" />
        <circle cx="808" cy="393" r="4.5" fill="#6f644e" stroke="#071316" strokeWidth="2.2" />
        <circle cx="809" cy="368" r="37" fill="none" stroke="#071316" strokeWidth="15" />
        <circle cx="809" cy="368" r="37" fill="none" stroke="#aa8955" strokeWidth="9.5" />
        <path d="M 777 348 A 38 38 0 0 1 817 332" fill="none" stroke="#efd18d" strokeWidth="3.2" strokeLinecap="round" opacity="0.85" />
        <path d="M 844 384 A 38 38 0 0 1 806 405" fill="none" stroke="#5f4b31" strokeWidth="3.4" strokeLinecap="round" opacity="0.86" />
        <path d="M 782 350 L 794 340 M 786 354 L 798 344 M 779 358 L 788 351" fill="none" stroke="#c7b594" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M 776 352 Q 762 362 764 378 M 790 406 Q 786 418 798 420" fill="none" stroke="#b7a382" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* The dry envelope hanging from the left gate bars */}
      <g>
        <path d="M 474 354 Q 470 382 458 414 M 548 350 Q 546 380 551 412" fill="none" stroke="#bfa77f" strokeWidth="3.2" strokeLinecap="round" />
        <g transform="translate(504 482) rotate(-4)" filter="url(#ink-soft)">
          <rect x="-60" y="-67" width="126" height="144" rx="2" fill="#041012" opacity="0.5" />
          <rect x="-63" y="-72" width="126" height="144" rx="2" fill="#edddbc" stroke="#2a2b25" strokeWidth="3.4" />
          <path d="M -63 -71 L 0 -11 L 63 -71 Z" fill="#f2e5c9" stroke="#4c4436" strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M -63 70 L -16 22 M 63 70 L 16 22" fill="none" stroke="#8c7b5d" strokeWidth="2" opacity="0.8" />
          <path d="M -59 67 Q -14 44 12 12 M 59 67 Q 16 44 -8 16" fill="none" stroke="#cabea5" strokeWidth="1.6" opacity="0.6" />
          <circle cx="0" cy="-10" r="15" fill="#b85a4c" stroke="#6c302b" strokeWidth="2.3" />
          <circle cx="0" cy="-10" r="9.5" fill="none" stroke="#e2a08d" strokeWidth="1.4" opacity="0.72" />
          <path d="M -5 -14 L 0 -8 L 5 -14 M 0 -8 V -2 M -4 -6 H 4" fill="none" stroke="#f0c6ad" strokeWidth="1.6" strokeLinecap="round" />
          <g clipPath="url(#gateEnvelopeClip)">
            <path d="M -72 -25 L -36 -74 L -20 -74 L -72 4 Z M -72 33 L -24 -72 L -10 -72 L -72 58 Z" fill="#0b1c1f" opacity="0.13" />
            <path d="M 72 20 L 22 -72 L 10 -72 L 72 38 Z" fill="#0b1c1f" opacity="0.09" />
            <path d="M -58 -64 Q -15 -53 55 -66" fill="none" stroke="#b59966" strokeWidth="1.5" opacity="0.55" />
          </g>
        </g>
        <g transform="translate(504 482) rotate(-4)" fontFamily="KaiTi, STKaiti, serif" textAnchor="middle">
          <text x="19" y="31" fontFamily="KaiTi, STKaiti, serif" fontSize="21" fontWeight="700" letterSpacing="2" fill="#312c25">林晚 收</text>
          <text x="19" y="53" fontFamily="KaiTi, STKaiti, serif" fontSize="12" letterSpacing="2" fill="#665844">旧馆 值班室</text>
        </g>
        <path d="M 443 432 Q 428 476 438 512 Q 444 532 430 544" fill="none" stroke="#bfa77f" strokeWidth="2.2" strokeLinecap="round" opacity="0.85" />
      </g>

      {/* Left pillar lantern and its pool of warm light */}
      <g>
        <ellipse cx="270" cy="246" rx="312" ry="272" fill="url(#gateLampGlow)" opacity="0.86" />
        <path d="M 228 286 H 312 L 510 938 L 8 938 Z" fill="url(#gateLampCone)" opacity="0.62" />
        <g fill="none" stroke="#d8c59d" strokeWidth="2.1" strokeLinecap="round" opacity="0.66">
          <path d="M 40 300 C 116 276 190 300 230 332 M 58 350 C 122 326 184 334 220 366 M 86 404 C 144 382 184 392 214 418" />
          <path d="M 278 330 C 330 308 376 314 416 342 M 286 370 C 336 356 366 364 394 384" />
        </g>
      </g>
      <g filter="url(#ink-soft)">
        <path d="M 354 166 H 282 M 354 166 V 218 M 352 164 Q 374 178 354 198 M 324 166 Q 306 180 314 204" fill="none" stroke="#071316" strokeWidth="7" strokeLinecap="round" />
        <path d="M 352 166 H 282 M 352 166 V 216 M 352 164 Q 368 176 355 194" fill="none" stroke="#607c74" strokeWidth="2.2" strokeLinecap="round" opacity="0.55" />
        <path d="M 270 170 V 186" stroke="#071316" strokeWidth="5" />
        <circle cx="270" cy="172" r="7" fill="#9a7c4e" stroke="#071316" strokeWidth="3" />
        <path d="M 232 202 L 270 174 L 308 202 Z" fill="#183337" stroke="#071316" strokeWidth="4" />
        <path d="M 240 200 L 270 180 L 300 200" fill="none" stroke="#6f8d83" strokeWidth="2" opacity="0.55" />
        <rect x="236" y="202" width="68" height="74" rx="3" fill="url(#gateLanternGlass)" stroke="#071316" strokeWidth="4" />
        <path d="M 244 204 L 254 274 H 286 L 296 204 Z" fill="#ffe5aa" opacity="0.24" />
        <ellipse cx="270" cy="244" rx="27" ry="33" fill="#ffdf9c" opacity="0.62" filter="url(#mid-blur)" />
        <path d="M 270 226 C 258 242 254 252 262 262 C 267 268 276 267 280 260 C 286 250 277 238 270 226 Z" fill="#fff3c8" stroke="#e6a957" strokeWidth="2" />
        <path d="M 270 240 C 266 248 266 254 271 258 C 276 254 275 246 270 240 Z" fill="#fffbe8" />
        <path d="M 252 204 L 246 274 M 288 204 L 294 274 M 262 204 L 259 276 M 278 204 L 281 276" fill="none" stroke="#2e2b22" strokeWidth="3.4" />
        <path d="M 236 224 H 304 M 236 260 H 304" fill="none" stroke="#3b3225" strokeWidth="2.8" opacity="0.8" />
        <path d="M 236 274 H 304 L 294 294 H 246 Z" fill="#173337" stroke="#071316" strokeWidth="4" />
        <path d="M 248 279 H 292" stroke="#b18f58" strokeWidth="2.4" opacity="0.75" />
        <path d="M 260 298 V 304 M 280 298 V 304" stroke="#071316" strokeWidth="4" />
        <path d="M 254 204 L 250 272" stroke="#fff1c4" strokeWidth="2.4" opacity="0.52" />
      </g>

      {/* Wet paving, step and puddles */}
      <g filter="url(#ink-rough)">
        <rect x="0" y="886" width="1600" height="114" fill="url(#gateWet)" />
        <path d="M 0 892 H 1600 M 0 928 L 1600 918 M 0 964 L 1600 956" fill="none" stroke="#071316" strokeWidth="3.5" opacity="0.7" />
        <path d="M 0 938 L 180 1000 M 164 930 L 366 1000 M 372 928 L 534 1000 M 548 928 L 680 1000 M 760 928 L 884 1000 M 962 924 L 1068 1000 M 1160 924 L 1260 1000 M 1368 924 L 1448 1000 M 1548 938 L 1596 976" fill="none" stroke="#071316" strokeWidth="3" opacity="0.64" />
        <path d="M 352 870 H 1230 V 902 H 352 Z" fill="#2e4e50" stroke="#071316" strokeWidth="5" />
        <path d="M 358 878 H 1222" stroke="#759087" strokeWidth="2.5" opacity="0.58" />
        <path d="M 360 900 H 1218" stroke="#071316" strokeWidth="4" />
        <path d="M 424 902 V 924 M 642 902 V 928 M 898 900 V 922 M 1102 900 V 924" stroke="#071316" strokeWidth="4" />
        <path d="M 366 862 C 384 850 410 856 420 870 C 400 878 378 876 366 862 Z M 1142 856 C 1168 844 1204 850 1228 872 C 1190 876 1160 876 1142 856 Z" fill="#3f6156" opacity="0.8" />
      </g>

      <g clipPath="url(#gatePuddleLeft)">
        <rect x="50" y="916" width="440" height="72" fill="#102c31" />
        <path d="M 88 952 C 150 930 338 930 444 954 L 426 976 C 314 986 148 980 78 964 Z" fill="#264b4e" opacity="0.72" />
        <g opacity="0.8">
          <path d="M 258 926 H 282 L 292 976 H 246 Z" fill="#e6ad5c" opacity="0.44" />
          <path d="M 263 930 H 277 L 282 970 H 256 Z" fill="#ffd995" opacity="0.47" />
          <path d="M 254 938 H 286 M 252 950 H 288 M 250 960 H 286 M 256 971 H 278" stroke="#183437" strokeWidth="3" opacity="0.8" />
        </g>
        <path d="M 458 934 L 512 932 L 520 972 L 466 976 Z" fill="#d2be98" opacity="0.3" />
        <path d="M 470 938 L 508 938 M 472 946 L 512 946 M 474 955 L 506 955" stroke="#ead8b7" strokeWidth="3" opacity="0.3" />
        <path d="M 64 944 C 102 916 206 916 302 926 C 392 934 470 946 478 958 C 448 978 304 986 184 978 C 112 972 54 960 64 944 Z" fill="url(#wet-sheen)" opacity="0.75" />
      </g>
      <g clipPath="url(#gatePuddleRight)">
        <rect x="870" y="920" width="510" height="76" fill="#102c31" />
        <path d="M 900 948 C 998 928 1204 930 1340 956 L 1290 982 C 1150 992 988 982 918 966 Z" fill="#25484d" opacity="0.7" />
        <g opacity="0.62">
          <path d="M 1004 926 H 1032 L 1040 978 H 992 Z" fill="#e6ad5c" opacity="0.4" />
          <path d="M 1010 930 H 1028 L 1031 974 H 1000 Z" fill="#ffdb96" opacity="0.38" />
          <path d="M 1002 940 H 1034 M 998 952 H 1038 M 1000 964 H 1034" stroke="#163338" strokeWidth="3" opacity="0.8" />
        </g>
        <g fill="none" stroke="#7f4038" strokeWidth="3.5" opacity="0.3">
          <path d="M 1142 948 H 1204 M 1220 958 H 1264 M 928 956 H 958" />
        </g>
        <path d="M 884 950 C 932 924 1108 922 1234 934 C 1328 942 1380 954 1356 970 C 1300 990 1060 992 950 978 C 906 972 870 960 884 950 Z" fill="url(#wet-sheen)" opacity="0.82" />
      </g>
      <g fill="none" stroke="#91b3ab" strokeLinecap="round">
        <ellipse cx="172" cy="952" rx="28" ry="5" opacity="0.42" />
        <ellipse cx="172" cy="952" rx="14" ry="2.5" opacity="0.28" />
        <ellipse cx="370" cy="962" rx="20" ry="4" opacity="0.3" />
        <ellipse cx="1088" cy="962" rx="32" ry="5" opacity="0.38" />
        <ellipse cx="1088" cy="962" rx="16" ry="2.5" opacity="0.26" />
        <ellipse cx="1278" cy="968" rx="23" ry="4" opacity="0.3" />
        <ellipse cx="670" cy="942" rx="17" ry="3" opacity="0.25" />
      </g>
      <g filter="url(#ink-soft)">
        <path d="M 574 944 C 586 932 606 930 616 940 C 608 950 588 954 574 944 Z" fill="#7f4038" stroke="#071316" strokeWidth="2.4" />
        <path d="M 578 943 Q 594 938 610 941" fill="none" stroke="#cb8b67" strokeWidth="1.6" opacity="0.7" />
        <path d="M 1388 936 C 1402 922 1424 922 1436 934 C 1422 946 1404 948 1388 936 Z" fill="#b85a4c" stroke="#071316" strokeWidth="2.4" />
        <path d="M 1272 906 L 1290 900 L 1304 912 L 1290 924 Z" fill="#d5c19b" stroke="#4b4538" strokeWidth="1.8" transform="rotate(18 1288 912)" />
        <path d="M 1296 900 L 1312 918" stroke="#aa946e" strokeWidth="3" strokeLinecap="round" />
      </g>
      <g filter="url(#ink-rough)">
        <g fill="#234339" stroke="#071316" strokeWidth="3" strokeLinecap="round">
          <path d="M 8 992 C 22 946 28 920 19 888 C 34 912 35 948 24 996 Z" />
          <path d="M 36 996 C 43 946 58 924 67 903 C 62 938 53 968 46 996 Z" />
          <path d="M 62 998 C 76 968 94 946 119 928 C 92 954 82 978 78 1000 Z" />
          <path d="M 118 1000 C 130 966 150 952 170 938 C 148 960 142 978 140 1000 Z" />
          <path d="M 1484 1000 C 1488 962 1500 934 1516 912 C 1508 944 1506 974 1502 1000 Z" />
          <path d="M 1528 1000 C 1538 958 1552 928 1572 906 C 1560 942 1558 970 1556 1000 Z" />
          <path d="M 1570 1000 C 1578 962 1588 936 1600 916 L 1600 1000 Z" />
        </g>
        <g fill="#3f6256" stroke="#071316" strokeWidth="2.6" opacity="0.88">
          <path d="M 8 1000 C 0 964 4 938 20 918 C 16 948 22 972 29 1000 Z" />
          <path d="M 88 1000 C 90 976 99 960 113 948 C 107 970 108 985 108 1000 Z" />
          <path d="M 1556 1000 C 1554 968 1564 948 1580 934 C 1574 960 1576 980 1574 1000 Z" />
        </g>
        <path d="M 1424 878 C 1438 822 1428 782 1454 736 C 1468 706 1462 678 1480 650 M 1454 738 C 1432 716 1426 692 1400 674 M 1462 692 C 1494 676 1508 652 1520 624 M 1440 806 C 1478 780 1512 772 1544 748" fill="none" stroke="#1b372f" strokeWidth="6" strokeLinecap="round" />
        <g fill="#315347" stroke="#071316" strokeWidth="2.4">
          <path d="M 1444 724 C 1424 708 1420 686 1420 668 C 1444 680 1454 696 1444 724 Z" />
          <path d="M 1474 684 C 1494 692 1510 690 1526 678 C 1510 668 1488 668 1474 684 Z" />
          <path d="M 1476 774 C 1504 760 1520 762 1544 772 C 1520 786 1496 786 1476 774 Z" />
          <path d="M 1460 648 C 1454 622 1464 602 1482 590 C 1484 614 1476 634 1460 648 Z" />
        </g>
      </g>
      <g fill="none" stroke="#a9c5be" strokeWidth="1.9" strokeLinecap="round">
        {GATE_FINE_RAIN.map(([x1, y1, x2, y2, o], i) => (
          <line key={`gate-fr-${i}`} x1={x1} y1={y1} x2={x2} y2={y2} opacity={o} />
        ))}
      </g>
      <g fill="none" stroke="#d4c29e" strokeWidth="2.4" strokeLinecap="round" opacity="0.55">
        <path d="M 358 318 Q 360 338 357 358 M 436 286 Q 439 310 435 334 M 1210 244 Q 1212 266 1208 288 M 1324 302 Q 1328 328 1323 350" />
        <path d="M 320 60 Q 540 22 760 28 M 900 34 Q 1040 52 1160 108" opacity="0.42" />
      </g>
      <rect width="1600" height="1000" fill="url(#paper-fibers)" opacity="0.9" pointerEvents="none" />
      <rect x="0" y="0" width="1600" height="1000" fill="url(#hatch-dark)" opacity="0.34" pointerEvents="none" />
      <rect width="1600" height="1000" fill="url(#vignette)" pointerEvents="none" />
    </svg>
  );
}
