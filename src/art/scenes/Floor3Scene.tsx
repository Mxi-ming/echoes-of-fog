import type { SceneArtProps } from "./types";

const FLOOR3_RAIL_BALUSTERS = Array.from({ length: 23 }, (_, index) => ({
  x: 534 + index * 24.4,
  top: 613 - Math.round(Math.sin((index / 22) * Math.PI) * 6),
}));

const FLOOR3_IRON_RIVETS = [
  [1128, 382], [1156, 381], [1184, 380], [1212, 380], [1240, 379], [1268, 378], [1296, 378], [1324, 377], [1348, 377],
  [1128, 524], [1156, 523], [1184, 523], [1212, 522], [1240, 522], [1268, 521], [1296, 521], [1324, 520], [1348, 520],
  [1130, 582], [1158, 581], [1186, 581], [1214, 580], [1242, 580], [1270, 579], [1298, 579], [1326, 578], [1352, 578],
  [1130, 736], [1158, 736], [1186, 735], [1214, 734], [1242, 734], [1270, 733], [1298, 733], [1326, 732], [1352, 732],
  [1358, 430], [1359, 466], [1360, 610], [1361, 644], [1362, 698], [1109, 432], [1110, 468], [1111, 612], [1112, 648], [1113, 698],
];

export function Floor3Scene({ phase, flags }: SceneArtProps) {
  const awakened = phase >= 3;
  const dutyAjar = awakened && Boolean(flags.duty_unlocked);
  const roofAjar = awakened && Boolean(flags.roof_unlocked);

  return (
    <svg
      className="scene-svg"
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="floor3RoofWash" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#071417" />
          <stop offset="0.62" stopColor="#11272b" />
          <stop offset="1" stopColor="#1b3436" />
        </linearGradient>
        <linearGradient id="floor3WallWash" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#102528" />
          <stop offset="0.25" stopColor={awakened ? "#28423f" : "#203c3e"} />
          <stop offset="0.72" stopColor={awakened ? "#213a3a" : "#1a353a"} />
          <stop offset="1" stopColor="#0d2226" />
        </linearGradient>
        <linearGradient id="floor3LobbyWash" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0a2028" />
          <stop offset="0.42" stopColor="#1c3d44" />
          <stop offset="0.74" stopColor="#29474a" />
          <stop offset="1" stopColor="#112a31" />
        </linearGradient>
        <linearGradient id="floor3FloorWash" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#243f42" />
          <stop offset="0.4" stopColor="#163035" />
          <stop offset="1" stopColor="#07161c" />
        </linearGradient>
        <radialGradient id="floor3WarmSeam" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffd995" stopOpacity="0.7" />
          <stop offset="0.36" stopColor="#e6ad5c" stopOpacity="0.3" />
          <stop offset="1" stopColor="#e6ad5c" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="floor3FogCloud" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#d2e9e2" stopOpacity="0.58" />
          <stop offset="0.48" stopColor="#9bc3c0" stopOpacity="0.3" />
          <stop offset="1" stopColor="#7ca7a5" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="floor3FogRibbon" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#c9e1db" stopOpacity="0" />
          <stop offset="0.28" stopColor="#c9e1db" stopOpacity="0.34" />
          <stop offset="0.58" stopColor="#e1efea" stopOpacity="0.52" />
          <stop offset="0.86" stopColor="#a9ceca" stopOpacity="0.24" />
          <stop offset="1" stopColor="#8cb6b1" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="floor3DoorWedge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd995" stopOpacity="0.36" />
          <stop offset="0.55" stopColor="#e6ad5c" stopOpacity="0.13" />
          <stop offset="1" stopColor="#e6ad5c" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="floor3PuddleCool" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#588488" stopOpacity="0.52" />
          <stop offset="0.45" stopColor="#274d5a" stopOpacity="0.74" />
          <stop offset="1" stopColor="#0b222e" stopOpacity="0.92" />
        </linearGradient>
        <linearGradient id="floor3PuddleWarm" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a8069" stopOpacity="0.56" />
          <stop offset="0.48" stopColor="#4e5e5f" stopOpacity="0.72" />
          <stop offset="1" stopColor="#0b2030" stopOpacity="0.92" />
        </linearGradient>
        <radialGradient id="floor3StairDark" cx="50%" cy="42%" r="60%">
          <stop offset="0" stopColor="#6ca6bb" stopOpacity="0.32" />
          <stop offset="0.4" stopColor="#1f4a66" stopOpacity="0.25" />
          <stop offset="1" stopColor="#06131e" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="floor3StairVoid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#061721" />
          <stop offset="0.48" stopColor="#071b29" />
          <stop offset="1" stopColor="#020b14" />
        </linearGradient>
        <clipPath id="floor3LobbyClip">
          <path d="M556 666 L556 300 Q806 160 1052 300 L1052 666 Z" />
        </clipPath>
      </defs>

      {/* 底色、高耸的尖顶屋面与阁楼木结构 */}
      <rect width="1600" height="1000" fill="#061214" />
      <path d="M0 0H1600V322L800 22L0 322Z" fill="url(#floor3RoofWash)" />
      <path d="M0 0H800V42L0 326Z" fill="#183035" />
      <path d="M1600 0H800V42L1600 326Z" fill="#10262c" />
      <g fill="none" stroke="#37514f" strokeWidth="2" opacity="0.46">
        <path d="M800 42 L0 122M800 42 L0 201M800 42 L0 274M800 42 L72 0M800 42 L238 0M800 42 L407 0M800 42 L576 0" />
        <path d="M800 42 L1600 122M800 42 L1600 201M800 42 L1600 274M800 42 L1528 0M800 42 L1362 0M800 42 L1193 0M800 42 L1024 0" />
      </g>
      <g fill="none" stroke="#061216" strokeWidth="1.8" opacity="0.55">
        <path d="M720 56L104 286M887 56L1488 282M690 66L66 245M912 64L1532 242M770 48L352 210M836 48L1252 211" />
      </g>
      <path d="M0 285 Q252 246 518 266 Q800 278 1084 266 Q1352 244 1600 287 L1600 772 L0 772Z" fill="url(#floor3WallWash)" />
      <path d="M0 286 Q260 250 520 270 Q800 283 1080 270 Q1340 250 1600 289" fill="none" stroke="#061115" strokeWidth="7" />
      <path d="M0 301 Q260 266 520 285 Q800 296 1080 285 Q1340 266 1600 302" fill="none" stroke="#6c826f" strokeWidth="2" opacity="0.35" />
      <path d="M0 320 H1600 V770 H0 Z" fill="url(#hatch-dark)" opacity="0.32" />
      <path d="M0 320 H1600 V770 H0 Z" fill="url(#paper-fibers)" opacity="0.34" />

      {/* 木屋架：斜梁、系梁、王柱、斜撑和铁箍 */}
      <g filter="url(#ink-rough)">
        <path d="M438 330 L1572 330 L1578 352 L464 352 Z" fill="#0a181b" opacity="0.45" />
        <path d="M398 312 L765 168 L787 201 L443 343 Z" fill="#253a35" opacity="0.66" />
        <path d="M1202 312 L835 168 L813 201 L1157 343 Z" fill="#1c3332" opacity="0.7" />
        <path d="M8 291 L795 12 L827 51 L62 326 Z" fill="#3e4638" stroke="#060f12" strokeWidth="6" />
        <path d="M1592 291 L805 12 L773 51 L1538 326 Z" fill="#303e36" stroke="#060f12" strokeWidth="6" />
        <path d="M34 285 L798 24 L802 32 L53 296 Z" fill="#8a8b6a" opacity="0.36" />
        <path d="M1566 285 L802 24 L798 32 L1547 296 Z" fill="#758672" opacity="0.28" />
        <path d="M110 137 L1490 133 L1495 173 L106 178 Z" fill="#414636" stroke="#060f12" strokeWidth="6" />
        <path d="M116 144 L1486 140 L1489 150 L114 155 Z" fill="#9b9171" opacity="0.38" />
        <path d="M113 170 L1492 165" fill="none" stroke="#0b1719" strokeWidth="4" opacity="0.72" />
        <path d="M782 23 L814 23 L818 151 L780 153 Z" fill="#3b4335" stroke="#060f12" strokeWidth="5" />
        <path d="M790 28 L793 145" fill="none" stroke="#8d8d6b" strokeWidth="2" opacity="0.38" />
        <path d="M196 164 L410 303 L383 317 L168 178 Z" fill="#344137" stroke="#060f12" strokeWidth="5" />
        <path d="M1404 164 L1190 303 L1217 317 L1432 178 Z" fill="#2c3e37" stroke="#060f12" strokeWidth="5" />
        <path d="M332 172 L359 172 L363 310 L335 313 Z" fill="#324238" stroke="#060f12" strokeWidth="4.5" />
        <path d="M1242 172 L1268 172 L1264 313 L1236 310 Z" fill="#2b3e37" stroke="#060f12" strokeWidth="4.5" />
        <path d="M150 168 L175 168 L180 690 L153 693 Z" fill="#2e3d35" stroke="#060f12" strokeWidth="5" />
        <path d="M1427 168 L1452 168 L1450 690 L1423 692 Z" fill="#2a3b35" stroke="#060f12" strokeWidth="5" />
        <path d="M169 172 L196 312 L174 319 L153 198 Z" fill="#344136" stroke="#060f12" strokeWidth="4" />
        <path d="M1432 172 L1404 312 L1427 319 L1448 198 Z" fill="#2c3b35" stroke="#060f12" strokeWidth="4" />
      </g>
      <g fill="none" stroke="#0b1719" strokeWidth="2" opacity="0.62">
        <path d="M88 276 Q198 228 300 190M120 262 Q148 250 176 240M141 180 Q235 175 322 172M946 139 Q1086 141 1218 133M1300 136 Q1382 138 1468 135M795 50 Q792 94 793 142" />
        <path d="M48 307 Q210 248 336 200M567 150 Q644 145 706 145M890 144 Q950 146 1016 147M1374 284 Q1460 256 1548 290" />
        <path d="M366 183 Q412 224 448 262M1238 183 Q1190 224 1154 262" />
      </g>
      <g fill="#1a2c2c" stroke="#061114" strokeWidth="2.5">
        <rect x="333" y="132" width="26" height="46" rx="2" transform="rotate(-1 346 155)" />
        <rect x="778" y="124" width="48" height="14" rx="2" />
        <rect x="1242" y="131" width="26" height="46" rx="2" transform="rotate(1 1255 154)" />
        <rect x="150" y="280" width="28" height="15" rx="2" />
        <rect x="1424" y="280" width="28" height="15" rx="2" />
      </g>
      <g fill="#a7a282" opacity="0.58">
        <circle cx="340" cy="142" r="2.2" /><circle cx="352" cy="142" r="2.2" /><circle cx="340" cy="168" r="2.2" /><circle cx="352" cy="168" r="2.2" />
        <circle cx="1250" cy="142" r="2.2" /><circle cx="1261" cy="142" r="2.2" /><circle cx="1250" cy="167" r="2.2" /><circle cx="1261" cy="167" r="2.2" />
        <circle cx="790" cy="132" r="2.6" /><circle cx="812" cy="132" r="2.6" /><circle cx="158" cy="287" r="2.2" /><circle cx="170" cy="287" r="2.2" />
        <circle cx="1432" cy="287" r="2.2" /><circle cx="1444" cy="287" r="2.2" />
      </g>
      <path d="M150 156 Q180 124 206 132 M1438 130 L1472 94 M1360 88 Q1424 108 1460 88 M1124 96 Q1182 123 1248 104" fill="none" stroke="#0a181b" strokeWidth="3" opacity="0.55" />

      {/* 两侧墙面：受潮的旧纸、墙皮和水渍 */}
      <g fill="none" stroke="#0b1d21" strokeWidth="2.5" opacity="0.62">
        <path d="M20 352 Q42 380 34 430 Q26 498 46 548M72 346 Q66 402 80 450M109 390 Q96 438 112 486M184 366 Q198 394 187 432" />
        <path d="M1460 354 Q1442 398 1458 438 Q1476 478 1460 522M1516 338 Q1500 398 1524 450M1560 362 Q1582 424 1564 478" />
        <path d="M34 580 Q62 592 58 622M118 606 Q132 646 111 680M1480 594 Q1508 564 1558 584M1524 636 Q1542 656 1536 684" />
      </g>
      <path d="M0 500 Q52 474 92 498 Q70 548 85 590 Q50 624 0 607 Z" fill="#0e292d" opacity="0.58" />
      <path d="M1496 452 Q1558 430 1600 452 L1600 584 Q1554 614 1508 584 Q1524 516 1496 452 Z" fill="#0d272b" opacity="0.56" />
      <path d="M1494 434 Q1532 403 1570 423 Q1554 445 1547 470 Q1532 492 1538 525 Q1506 506 1502 476 Z" fill="#10292d" stroke="#061417" strokeWidth="3" />
      <g fill="#58483b" opacity="0.64">
        <rect x="1511" y="439" width="29" height="12" rx="1" />
        <rect x="1544" y="438" width="24" height="12" rx="1" />
        <rect x="1507" y="455" width="20" height="12" rx="1" />
        <rect x="1531" y="455" width="28" height="12" rx="1" />
        <rect x="1508" y="472" width="30" height="12" rx="1" />
        <rect x="1542" y="471" width="19" height="12" rx="1" />
      </g>
      <path d="M1520 443 V453M1554 443 V454M1521 474 V486M1551 474 V484" fill="none" stroke="#172427" strokeWidth="1.6" />
      <path d="M1494 568 Q1522 558 1552 574 Q1544 610 1560 646 M1498 583 L1492 628" fill="none" stroke="#061317" strokeWidth="3.5" opacity="0.62" />
      <path d="M127 382 Q168 370 201 391 Q214 428 183 450 Q143 438 127 382 Z" fill="#47645b" opacity="0.22" />
      <g opacity="0.32" fill="#9eb29e">
        <path d="M186 350 L202 342 L196 358 L214 368 L190 372 L183 390 L176 371 L160 367 L176 356 Z" />
        <path d="M1412 550 L1428 544 L1420 560 L1434 570 L1412 573 L1402 589 L1397 570 L1381 566 L1398 557 Z" />
      </g>
      <g fill="none" stroke="#071518" strokeWidth="3.6" opacity="0.64">
        <path d="M0 464 Q28 474 22 512M69 366 Q81 380 79 404M1458 560 Q1476 548 1494 560" />
        <path d="M540 318 Q526 382 554 430M1084 334 Q1100 396 1082 442" />
      </g>
      <g fill="none" stroke="#8ba39a" strokeWidth="1.4" opacity="0.28">
        <path d="M1503 465 Q1501 510 1512 544M1544 485 Q1538 534 1550 566M35 502 Q41 542 29 574" />
      </g>

      {/* 中央挑空处的木拱框，透过拱框能看到一层大厅的钟与灯 */}
      <path d="M503 679 L503 285 Q806 105 1104 285 L1104 679 Z" fill="#031014" opacity="0.48" />
      <path d="M520 675 L520 274 Q806 116 1088 274 L1088 675 Z" fill="#3b493c" stroke="#061113" strokeWidth="6" filter="url(#ink-rough)" />
      <path d="M534 674 L534 282 Q806 136 1074 282" fill="none" stroke="#7a8b73" strokeWidth="2.4" opacity="0.4" />
      <path d="M520 274 Q806 116 1088 274" fill="none" stroke="#0b191a" strokeWidth="4" />
      <g fill="none" stroke="#0b191a" strokeWidth="3" opacity="0.72">
        <path d="M622 248 L612 270M688 214 L680 238M752 194 L748 220M806 186 L806 212M862 194 L866 220M924 212 L932 236M986 242 L996 266M1042 280 L1050 296" />
      </g>
      <path d="M556 666 L556 300 Q806 160 1052 300 L1052 666 Z" fill="url(#floor3LobbyWash)" />

      <g clipPath="url(#floor3LobbyClip)">
        {/* 一层大厅的纵深：梁、拱窗、老钟、吊灯 */}
        <path d="M544 304 L800 178 L1060 304 L1060 342 L800 224 L544 342 Z" fill="#0a2029" opacity="0.86" />
        <path d="M568 326 Q684 230 800 214 Q916 232 1036 326" fill="none" stroke="#06161c" strokeWidth="12" />
        <path d="M590 345 L1018 345 L1018 645 L590 645 Z" fill="#28494a" opacity="0.66" />
        <path d="M590 345 L590 640M1018 345V640M624 342V646M990 342V646" fill="none" stroke="#0b242a" strokeWidth="8" opacity="0.66" />
        <path d="M577 430 Q600 392 626 430 L628 602 L578 609 Z" fill="#102a33" stroke="#07181d" strokeWidth="4" />
        <path d="M982 430 Q1005 392 1030 430 L1034 602 L983 609 Z" fill="#102a33" stroke="#07181d" strokeWidth="4" />
        <g fill="none" stroke="#7faaa7" strokeWidth="1.6" opacity="0.3">
          <path d="M590 432 Q601 413 614 432 L615 597 L590 601 Z M592 463H613M592 501H613M592 541H613" />
          <path d="M994 432 Q1005 413 1017 432 L1018 597 L994 601 Z M996 463H1017M996 501H1017M996 541H1017" />
        </g>
        <path d="M650 610 Q806 583 974 610 L974 674 L650 674 Z" fill="#0c242c" />
        <g fill="none" stroke="#8db2ab" strokeWidth="1.2" opacity="0.2">
          <path d="M632 630H1004M628 647H1010M634 663H1004M714 610L696 673M792 602V674M878 602V674" />
        </g>
        <ellipse cx="652" cy="464" rx="112" ry="112" fill="#0b2229" opacity="0.66" />
        {/* 吊着的老钟：停在两点整 */}
        <path d="M646 302 L646 356 M676 302 L676 352 M661 302 L661 346" fill="none" stroke="#061115" strokeWidth="8" />
        <circle cx="660" cy="450" r="108" fill="#1f1a16" opacity="0.58" />
        <circle cx="658" cy="445" r="103" fill="#3c2e24" stroke="#061115" strokeWidth="6" filter="url(#ink-rough)" />
        <circle cx="658" cy="445" r="94" fill="#9f7b47" stroke="#171c18" strokeWidth="3.5" />
        <circle cx="658" cy="445" r="86" fill="#cdb78e" stroke="#5c4a31" strokeWidth="3" />
        <circle cx="658" cy="445" r="86" fill="url(#paper-fibers)" opacity="0.75" />
        <circle cx="658" cy="445" r="78" fill="none" stroke="#806948" strokeWidth="1.6" opacity="0.72" />
        <circle cx="658" cy="445" r="67" fill="none" stroke="#8e7753" strokeWidth="1.1" opacity="0.52" />
        <g transform="translate(658 445)">
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle, index) => (
            <g key={`floor3-clock-tick-${angle}`} transform={`rotate(${angle})`}>
              <path
                d={index % 3 === 0 ? "M0 -81V-66" : "M0 -81V-73"}
                fill="none"
                stroke="#3d3426"
                strokeWidth={index % 3 === 0 ? 4 : 2.2}
                strokeLinecap="round"
              />
            </g>
          ))}
          <path d="M0 6 L0 -67" fill="none" stroke="#252c29" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M0 6 L38 20" fill="none" stroke="#252c29" strokeWidth="7.5" strokeLinecap="round" />
          <circle r="10" fill="#a17e4a" stroke="#27241c" strokeWidth="3" />
          <circle r="4" fill="#39372c" />
        </g>
        <path d="M591 405 Q620 365 677 359" fill="none" stroke="#f0e3c3" strokeWidth="4" opacity="0.2" />
        <path d="M586 472 Q598 514 636 538" fill="none" stroke="#131f20" strokeWidth="2" opacity="0.45" />
        <path d="M630 512 L704 443 M700 527 L630 467" fill="none" stroke="#5f4d35" strokeWidth="1.5" opacity="0.4" />
        <path d="M600 491 Q632 522 673 530" fill="none" stroke="#e9dbbd" strokeWidth="1.6" opacity="0.42" />
        <rect x="613" y="557" width="91" height="23" rx="2" fill="#3a2e24" stroke="#061115" strokeWidth="3" />
        <text x="658" y="574" textAnchor="middle" fill="#d1ba90" fontSize="14" letterSpacing="2" fontFamily="KaiTi, STKaiti, serif">钟楼旧馆</text>
        {/* 远处大厅的暖灯：金粉一样的吊灯和壁灯 */}
        <path d="M902 300 L902 474" fill="none" stroke="#061217" strokeWidth="5" />
        <ellipse cx="902" cy="516" rx="128" ry="116" fill="url(#lamp-glow)" opacity={awakened ? "0.68" : "0.42"} />
        <g filter="url(#ink-soft)">
          <path d="M902 470 L902 523 M882 483 Q862 510 852 529 M922 483 Q942 510 952 529 M891 492 Q880 514 878 533 M913 492 Q924 514 926 533" fill="none" stroke="#8d794f" strokeWidth="5" />
          <circle cx="902" cy="469" r="12" fill="#9e7c45" stroke="#141b18" strokeWidth="3" />
          <ellipse cx="852" cy="529" rx="9" ry="16" fill="#ffd995" stroke="#2d2b1e" strokeWidth="2" />
          <ellipse cx="878" cy="533" rx="9" ry="17" fill="#ffe0a0" stroke="#2d2b1e" strokeWidth="2" />
          <ellipse cx="902" cy="523" rx="10" ry="18" fill="#ffe4a9" stroke="#2d2b1e" strokeWidth="2" />
          <ellipse cx="926" cy="533" rx="9" ry="17" fill="#ffe0a0" stroke="#2d2b1e" strokeWidth="2" />
          <ellipse cx="952" cy="529" rx="9" ry="16" fill="#ffd995" stroke="#2d2b1e" strokeWidth="2" />
        </g>
        <circle cx="970" cy="577" r="49" fill="url(#lamp-glow)" opacity={awakened ? "0.58" : "0.36"} />
        <path d="M960 579 L980 579 L975 561 L965 561 Z" fill="#e6ad5c" stroke="#28251b" strokeWidth="2.5" />
        <circle cx="858" cy="479" r="35" fill="url(#lamp-glow)" opacity={awakened ? "0.45" : "0.26"} />
        <path d="M852 482 L864 482 L860 470 L856 470 Z" fill="#e7b366" />
        <path d="M584 558 Q610 542 638 553 L638 610 L584 618 Z" fill="#4a7774" opacity="0.28" />
        <g fill="none" stroke={awakened ? "#f0c77e" : "#bfc7a4"} strokeLinecap="round" opacity={awakened ? "0.36" : "0.2"}>
          <path d="M878 638 Q902 632 922 638M858 650 Q900 642 946 650M831 663 Q899 653 964 663" strokeWidth="3" />
          <path d="M666 628 Q684 621 703 627M714 638 Q734 631 754 637" strokeWidth="2" />
        </g>
        <path d="M552 320 Q577 280 640 258 M1048 332 Q1036 370 1048 410" fill="none" stroke="#8cb6b1" strokeWidth="2" opacity="0.22" />
        <path d="M940 366 Q978 386 996 428 Q964 450 938 430 Q946 398 940 366 Z" fill="#6b998f" opacity="0.14" />
        <path d="M844 608 Q858 602 865 616 Q855 631 845 623 Z" fill="#b6a786" opacity="0.5" />
        <path d="M932 606 L968 606 L965 629 L934 630 Z" fill="#38524f" opacity="0.66" />
      </g>
      <path d="M556 300 Q806 160 1052 300" fill="none" stroke="#061215" strokeWidth="5" />
      <path d="M556 302 Q806 163 1052 302" fill="none" stroke="#7c9078" strokeWidth="1.7" opacity="0.45" />
      <path d="M554 303 L554 667 Q806 679 1054 667" fill="none" stroke="#6a7e6d" strokeWidth="1.6" opacity="0.32" />
      <path d="M520 274 Q806 116 1088 274" fill="none" stroke="#7e9078" strokeWidth="2" opacity="0.34" />
      <g fill="#1c3131" stroke="#061114" strokeWidth="2.5">
        <circle cx="519" cy="292" r="5" /><circle cx="519" cy="356" r="5" /><circle cx="519" cy="584" r="5" />
        <circle cx="1088" cy="292" r="5" /><circle cx="1088" cy="356" r="5" /><circle cx="1088" cy="584" r="5" />
      </g>

      {/* 木栏杆：三更前完整，三更后中段被多出来的暗台阶压住 */}
      <g filter="url(#ink-rough)">
        {FLOOR3_RAIL_BALUSTERS.map((baluster, index) => (
          <g key={`floor3-baluster-${index}`}>
            <path d={`M${baluster.x} ${baluster.top} L${baluster.x} 689`} fill="none" stroke="#051014" strokeWidth="9" />
            <path d={`M${baluster.x} ${baluster.top} L${baluster.x} 689`} fill="none" stroke="#39524c" strokeWidth="4.5" />
            <path
              d={`M${baluster.x - 7} ${baluster.top + 22} Q${baluster.x + 5} ${baluster.top + 29} ${baluster.x - 5} ${baluster.top + 36} M${baluster.x + 6} ${baluster.top + 46} Q${baluster.x - 4} ${baluster.top + 53} ${baluster.x + 5} ${baluster.top + 59}`}
              fill="none"
              stroke="#061215"
              strokeWidth="2.3"
            />
            <path d={`M${baluster.x - 1.4} ${baluster.top + 7} L${baluster.x - 1.4} 682`} fill="none" stroke="#90a292" strokeWidth="1.1" opacity="0.36" />
          </g>
        ))}
        <path d="M518 672 Q800 666 1105 671 L1107 694 Q800 688 516 696 Z" fill="#293e3a" stroke="#061114" strokeWidth="4.5" />
        <path d="M522 675 Q800 669 1102 674" fill="none" stroke="#7e8f79" strokeWidth="1.4" opacity="0.36" />
        <path d="M501 609 Q802 595 1105 604 L1107 622 Q803 613 500 626 Z" fill="#5b503c" stroke="#061113" strokeWidth="5" />
        <path d="M507 611 Q802 598 1100 606" fill="none" stroke="#baa77e" strokeWidth="2" opacity="0.45" />
        <path d="M504 601 L529 601 L531 707 L504 710 Z" fill="#35473f" stroke="#061114" strokeWidth="5" />
        <path d="M1077 600 L1101 600 L1102 705 L1077 708 Z" fill="#31443e" stroke="#061114" strokeWidth="5" />
        <circle cx="516" cy="591" r="13" fill="#425246" stroke="#061114" strokeWidth="4.5" />
        <circle cx="1089" cy="590" r="13" fill="#3d4f44" stroke="#061114" strokeWidth="4.5" />
      </g>
      <path d="M514 583 Q516 588 521 590 M1088 582 Q1092 586 1096 589" fill="none" stroke="#a7a487" strokeWidth="1.8" opacity="0.42" />

      {/* 地板：湿木板的透视、反光与暗缝 */}
      <path d="M0 764 L502 742 L502 706 Q800 694 1100 706 L1100 742 L1600 764 L1600 1000 L0 1000 Z" fill="url(#floor3FloorWash)" />
      <path d="M0 764 L502 742 L502 706 Q800 694 1100 706 L1100 742 L1600 764 L1600 804 L0 806 Z" fill="#385b58" opacity="0.16" />
      <g fill="none" stroke="#06141a" strokeWidth="2.6" opacity="0.72">
        <path d="M0 825 Q410 812 806 821 T1600 811" />
        <path d="M0 906 Q460 890 902 902 T1600 888" />
        <path d="M0 974 Q480 956 962 969 T1600 953" />
        <path d="M132 1000 L264 744M286 1000 L372 744M456 1000 L468 744M632 1000 L576 741M808 1000 L680 741M978 1000 L786 744M1152 1000 L884 743M1328 1000 L986 745M1500 1000 L1086 748M0 1000 L102 800M1600 1000 L1506 820" />
      </g>
      <g fill="none" stroke="#8caaa0" strokeWidth="1.2" opacity="0.24">
        <path d="M20 777 Q252 756 494 752M1108 752 Q1352 758 1576 778M164 1000 L292 750M868 1000 L722 744M1244 1000 L922 746M18 910 Q448 896 830 906M1016 910 Q1262 901 1568 913" />
      </g>
      <path d="M0 763 L502 742 L502 706 Q800 694 1100 706 L1100 742 L1600 764 L1600 800 L0 802 Z" fill="url(#hatch-dark)" opacity="0.3" />
      <path d="M0 764 L502 742 M1100 742 L1600 764" fill="none" stroke="#061216" strokeWidth="8" />
      <path d="M0 770 L502 748 M1100 748 L1600 770" fill="none" stroke="#5f7870" strokeWidth="2" opacity="0.34" />

      {/* 三处倒映灯光的水洼 */}
      <g>
        <path d="M300 898 Q337 876 412 884 Q486 872 559 890 Q596 904 566 931 Q486 956 390 945 Q319 932 300 898 Z" fill="url(#floor3PuddleCool)" stroke="#8cb6b1" strokeWidth="2" strokeOpacity="0.36" filter="url(#ink-soft)" />
        <path d="M1114 909 Q1180 880 1272 886 Q1378 875 1446 900 Q1474 921 1422 944 Q1314 963 1196 949 Q1125 933 1114 909 Z" fill="url(#floor3PuddleCool)" stroke="#8cb6b1" strokeWidth="2" strokeOpacity="0.34" filter="url(#ink-soft)" />
        <path d="M590 943 Q660 917 764 926 Q861 920 939 939 Q982 958 937 978 Q790 993 660 978 Q600 966 590 943 Z" fill="url(#floor3PuddleWarm)" stroke="#a4c1b7" strokeWidth="2" strokeOpacity="0.3" filter="url(#ink-soft)" />
        <g fill="none" stroke={awakened ? "#ffe0a0" : "#b9d8d5"} strokeLinecap="round" opacity={awakened ? "0.48" : "0.3"}>
          <path d="M342 906 Q396 898 449 906 Q482 911 515 906" strokeWidth="3.2" />
          <path d="M368 920 Q429 910 486 920 Q505 923 526 921" strokeWidth="2" />
          <path d="M320 927 Q364 935 401 931" strokeWidth="2.2" />
          <path d="M392 938 Q452 943 508 935" strokeWidth="1.6" />
          <path d="M1162 916 Q1216 907 1266 914" strokeWidth="2.8" />
          <path d="M1226 929 Q1290 917 1352 926 Q1380 930 1411 922" strokeWidth="2.1" />
          <path d="M1318 943 Q1362 947 1402 937" strokeWidth="1.5" />
          <path d="M1148 936 Q1175 943 1202 938" strokeWidth="1.7" />
        </g>
        <g fill="none" stroke={awakened ? "#8bc1d0" : "#9fc8c8"} strokeLinecap="round" opacity={awakened ? "0.4" : "0.28"}>
          <path d="M630 951 Q710 939 782 948 Q846 955 907 947" strokeWidth="2.8" />
          <path d="M666 966 Q764 953 858 963 Q891 968 921 963" strokeWidth="2" />
          <path d="M746 932 Q789 925 827 932" strokeWidth="2" />
          <path d="M618 938 Q648 930 676 936" strokeWidth="1.7" />
        </g>
        <g fill="none" stroke={awakened ? "#e6ad5c" : "#b2d1cb"} opacity={awakened ? "0.34" : "0.23"}>
          <ellipse cx="443" cy="919" rx="52" ry="8" strokeWidth="1.6" />
          <ellipse cx="443" cy="919" rx="25" ry="3.5" strokeWidth="1.2" />
          <ellipse cx="1283" cy="925" rx="62" ry="10" strokeWidth="1.6" />
          <ellipse cx="1283" cy="925" rx="30" ry="4.5" strokeWidth="1.2" />
          <ellipse cx="774" cy="953" rx="76" ry="11" strokeWidth="1.8" />
          <ellipse cx="774" cy="953" rx="39" ry="5" strokeWidth="1.2" />
        </g>
        <path d="M862 845 Q900 834 935 846 Q916 860 882 856 Z" fill="#37616c" opacity="0.34" />
        <path d="M258 897 Q282 886 318 894 Q305 904 275 903 Z" fill="#3d6870" opacity="0.32" />
      </g>

      {/* 左门：无门牌，只贴着一张湿纸；phase<3 隔着水汽，phase>=3 门缝漏暖光 */}
      <path d="M201 787 L213 325 L528 320 L524 803 Z" fill="#020b0e" opacity="0.54" />
      <g filter="url(#ink-rough)">
        <path d="M207 334 L516 327 L522 781 L213 792 Z" fill="#273a35" stroke="#041014" strokeWidth="6" />
        <path d="M220 344 L505 338 L511 768 L224 778 Z" fill="#152a2c" stroke="#061216" strokeWidth="4" />
        <path d="M218 328 L518 321 L522 341 L219 349 Z" fill="#495440" stroke="#061216" strokeWidth="4" />
      </g>
      <path d="M226 358 L502 352 L508 757 L228 766 Z" fill={awakened ? "#ffd995" : "#9fc8c7"} opacity={awakened ? "0.9" : "0.36"} />
      <g transform={dutyAjar ? "translate(-10 0)" : undefined}>
        <g filter="url(#ink-rough)">
          <path d="M234 353 L502 347 L507 761 L237 769 Z" fill={awakened ? "#514132" : "#493e33"} stroke="#061115" strokeWidth="5" />
          <path d="M245 364 L492 358 L497 752 L248 759 Z" fill="#3e332b" opacity="0.74" />
          <path d="M251 379 L357 376 L357 458 L252 462 Z M376 375 L480 372 L481 453 L377 456 Z" fill={awakened ? "#594634" : "#4c4034"} stroke="#081416" strokeWidth="3.5" />
          <path d="M253 478 L360 475 L361 580 L253 585 Z M379 474 L485 470 L486 573 L380 578 Z" fill={awakened ? "#574432" : "#493d31"} stroke="#081416" strokeWidth="3.5" />
          <path d="M254 601 L362 597 L363 729 L256 736 Z M381 595 L489 590 L491 722 L383 730 Z" fill={awakened ? "#544230" : "#463a2f"} stroke="#081416" strokeWidth="3.5" />
          <path d="M261 388 Q301 381 346 385 M262 399 Q303 390 332 395 M264 413 Q285 408 310 412" fill="none" stroke="#9c805e" strokeWidth="1.5" opacity="0.38" />
          <path d="M263 667 Q294 652 308 671 Q320 688 300 719 M389 640 Q418 629 434 650 Q448 680 420 711" fill="none" stroke="#251e19" strokeWidth="2.2" opacity="0.68" />
          <path d="M468 371 Q480 374 481 392 L481 447 Q476 452 469 451 Z" fill="#2a3c3a" opacity="0.68" />
          <path d="M385 596 Q390 647 384 709" fill="none" stroke="#281f1a" strokeWidth="2.2" opacity="0.64" />
        </g>
        <g fill="#223634" stroke="#061215" strokeWidth="3">
          <path d="M229 408 L247 407 L249 437 L231 438 Z" />
          <path d="M232 566 L250 565 L252 595 L234 597 Z" />
          <path d="M236 704 L254 703 L256 732 L238 734 Z" />
        </g>
        <g fill="#8e9f8f" opacity="0.45">
          <circle cx="230" cy="415" r="1.8" /><circle cx="231" cy="431" r="1.8" />
          <circle cx="233" cy="573" r="1.8" /><circle cx="234" cy="589" r="1.8" />
          <circle cx="237" cy="711" r="1.8" /><circle cx="238" cy="727" r="1.8" />
        </g>
        {/* 湿纸：边缘卷起，墨迹被水泡开 */}
        <g transform="rotate(-3 366 456)" filter="url(#ink-small)">
          <path d="M336 427 Q366 419 399 425 L402 470 Q391 481 383 478 Q370 490 363 485 Q349 496 337 487 Z" fill="#c6bca0" stroke="#152121" strokeWidth="2.5" />
          <path d="M339 463 Q369 457 400 462 L401 480 Q371 495 339 488 Z" fill="#6f8a82" opacity="0.38" />
          <path d="M350 440 Q370 435 389 440 M351 448 Q369 443 386 448 M358 467 Q372 464 384 467" fill="none" stroke="#49453a" strokeWidth="1.8" opacity="0.68" />
          <path d="M395 429 L403 424 L399 440 Z" fill="#8b9486" opacity="0.6" />
          <path d="M340 486 Q361 480 368 488" fill="none" stroke="#d2e1da" strokeWidth="1.6" opacity="0.34" />
        </g>
        <g transform="translate(476 583)" filter="url(#ink-soft)">
          <ellipse cx="0" cy="0" rx="13" ry="25" fill="#5d503c" stroke="#101a19" strokeWidth="3" />
          <ellipse cx="0" cy="0" rx="7" ry="18" fill="#8a7858" opacity="0.7" />
        </g>
      </g>
      <g fill="none" stroke={coldLineColor(awakened)} strokeLinecap="round" filter="url(#glow-soft)">
        <path d={dutyAjar ? "M493 354 L497 760" : "M504 349 L509 761"} strokeWidth={dutyAjar ? "5" : "3"} opacity={awakened ? "0.9" : "0.5"} />
        <path d="M239 767 L508 759" strokeWidth="3.2" opacity={awakened ? "0.84" : "0.44"} />
      </g>
      <path d="M214 781 L522 770 L537 803 L210 814 Z" fill={awakened ? "#3e5148" : "#213f43"} stroke="#051115" strokeWidth="4.5" filter="url(#ink-rough)" />
      <path d="M222 786 L517 776" fill="none" stroke="#9aab96" strokeWidth="1.6" opacity="0.34" />
      <path d="M210 812 L537 801 L540 813 L209 824 Z" fill="#0b1c20" opacity="0.74" />
      <path d="M226 353 Q246 415 239 487M498 348 Q505 428 500 520" fill="none" stroke="#a08461" strokeWidth="1.3" opacity="0.3" />

      {/* 右门：锈蚀铁皮门，褪色的“天台”漆字 */}
      <path d="M1066 787 L1076 333 L1404 328 L1400 795 Z" fill="#020b0e" opacity="0.52" />
      <g filter="url(#ink-rough)">
        <path d="M1069 335 L1390 330 L1395 782 L1076 787 Z" fill="#20383a" stroke="#041014" strokeWidth="6" />
        <path d="M1086 350 L1374 344 L1380 766 L1093 774 Z" fill="#102529" stroke="#061216" strokeWidth="4.5" />
        <path d="M1065 321 L1394 316 L1396 338 L1066 344 Z" fill="#354a45" stroke="#061216" strokeWidth="4" />
      </g>
      <path d="M1093 356 L1370 350 L1376 759 L1100 767 Z" fill={awakened ? "#ffd995" : "#9fc8c7"} opacity={awakened ? "0.86" : "0.34"} />
      <g transform={roofAjar ? "translate(10 0)" : undefined}>
        <g filter="url(#ink-rough)">
          <path d="M1098 351 L1374 345 L1379 762 L1104 769 Z" fill="#3b5553" stroke="#051115" strokeWidth="5.5" />
          <path d="M1118 374 L1352 369 L1355 528 L1120 533 Z" fill="#304b4c" stroke="#081a1d" strokeWidth="3.5" />
          <path d="M1121 575 L1357 569 L1362 742 L1124 749 Z" fill="#2d494a" stroke="#081a1d" strokeWidth="3.5" />
          <path d="M1118 543 L1354 537 L1355 558 L1119 564 Z" fill="#263f42" stroke="#07171b" strokeWidth="3" />
          <path d="M1154 354 L1154 767 M1234 347 L1237 765 M1318 348 L1321 762" fill="none" stroke="#0a1d20" strokeWidth="3.2" opacity="0.72" />
          <path d="M1159 354 L1159 765 M1239 348 L1242 764 M1323 349 L1326 760" fill="none" stroke="#9cb0a0" strokeWidth="1.2" opacity="0.3" />
        </g>
        <g fill="url(#cross-hatch)" opacity="0.72">
          <path d="M1118 374 L1352 369 L1355 528 L1120 533 Z" />
          <path d="M1121 575 L1357 569 L1362 742 L1124 749 Z" />
        </g>
        <text x="1234" y="478" textAnchor="middle" transform="rotate(-2 1234 460)" fill="#d3c69d" opacity="0.38" fontSize="57" letterSpacing="16" fontFamily="KaiTi, STKaiti, serif">天台</text>
        <path d="M1192 504 Q1234 513 1278 500" fill="none" stroke="#152e31" strokeWidth="3" opacity="0.65" />
        <g filter="url(#ink-soft)">
          <path d="M1114 389 Q1146 382 1168 399 Q1162 438 1178 471 Q1151 485 1130 468 Q1114 438 1114 389 Z" fill="#7f4038" opacity="0.7" />
          <path d="M1290 371 Q1320 375 1338 397 Q1349 420 1344 459 Q1324 442 1323 420 Q1301 411 1290 371 Z" fill="#8c493c" opacity="0.62" />
          <path d="M1114 589 Q1139 582 1158 600 Q1163 633 1151 667 Q1127 650 1124 628 Z" fill="#7f4038" opacity="0.62" />
          <path d="M1289 671 Q1322 657 1352 683 Q1361 713 1347 739 Q1318 724 1310 699 Q1290 691 1289 671 Z" fill="#8c4a3d" opacity="0.64" />
          <path d="M1225 732 Q1251 712 1274 741 Q1250 759 1226 752 Z" fill="#934e3e" opacity="0.46" />
          <path d="M1180 538 Q1218 527 1246 547 Q1234 560 1207 552 Q1187 553 1180 538 Z" fill="#a35c43" opacity="0.5" />
        </g>
        <g fill="none" stroke="#793e35" strokeWidth="2.8" opacity="0.56">
          <path d="M1134 474 Q1139 515 1129 556 M1152 472 Q1150 511 1156 546 M1338 460 Q1340 502 1330 548" />
          <path d="M1128 653 Q1136 694 1127 728 M1348 681 Q1352 713 1343 751 M1269 553 Q1274 563 1267 572" />
        </g>
        <g fill="#223b3d" stroke="#061216" strokeWidth="2.3">
          {FLOOR3_IRON_RIVETS.map(([cx, cy], index) => (
            <circle key={`floor3-rivet-${index}`} cx={cx} cy={cy} r="4.2" />
          ))}
        </g>
        <g fill="#bdd0c1" opacity="0.55">
          {FLOOR3_IRON_RIVETS.slice(0, 9).map(([cx, cy], index) => (
            <circle key={`floor3-rivet-hi-${index}`} cx={cx - 1} cy={cy - 1.3} r="1.3" />
          ))}
          <circle cx="1158" cy="410" r="1.4" /><circle cx="1277" cy="394" r="1.3" /><circle cx="1213" cy="640" r="1.4" /><circle cx="1334" cy="696" r="1.3" />
        </g>
        <g fill="#182d30" stroke="#061216" strokeWidth="3">
          <path d="M1354 411 L1382 409 L1382 438 L1356 439 Z" />
          <path d="M1357 559 L1384 557 L1384 587 L1358 589 Z" />
          <path d="M1360 687 L1387 685 L1388 716 L1361 717 Z" />
        </g>
        <g transform="translate(1150 608)" filter="url(#ink-soft)">
          <circle cx="0" cy="0" r="25" fill="#20383a" stroke="#061216" strokeWidth="4" />
          <circle cx="0" cy="0" r="18" fill="#787c69" stroke="#111b1b" strokeWidth="2.5" />
          <circle cx="0" cy="0" r="9" fill="#34494a" stroke="#071416" strokeWidth="2.5" />
          <path d="M-18 2 Q-25 26 -8 37 Q12 45 24 22" fill="none" stroke="#061216" strokeWidth="10" />
          <path d="M-18 2 Q-25 26 -8 37 Q12 45 24 22" fill="none" stroke="#899585" strokeWidth="5" />
          <path d="M-18 11 Q-17 24 -7 31" fill="none" stroke="#c7d1ba" strokeWidth="1.4" opacity="0.55" />
          <circle cx="0" cy="-31" r="4" fill="#122a2c" stroke="#061216" strokeWidth="2" />
        </g>
        <path d="M1106 368 Q1124 365 1140 367 M1110 730 Q1125 724 1135 733" fill="none" stroke="#8da390" strokeWidth="1.5" opacity="0.33" />
        <path d="M1324 353 Q1331 377 1318 408 Q1342 378 1351 359 L1360 356 Z" fill="#314a45" opacity="0.66" />
        <path d="M1318 408 Q1326 420 1320 431 Q1315 420 1318 408 Z" fill="#45635b" opacity="0.6" />
      </g>
      <g fill="none" stroke={coldLineColor(awakened)} strokeLinecap="round" filter="url(#glow-soft)">
        <path d={roofAjar ? "M1109 352 L1113 767" : "M1100 352 L1107 766"} strokeWidth={roofAjar ? "5" : "3"} opacity={awakened ? "0.86" : "0.46"} />
        <path d="M1104 767 L1376 759" strokeWidth="3" opacity={awakened ? "0.8" : "0.4"} />
      </g>
      <path d="M1070 782 L1397 770 L1410 796 L1063 809 Z" fill={awakened ? "#314943" : "#1c363c"} stroke="#051115" strokeWidth="4.5" filter="url(#ink-rough)" />
      <path d="M1078 785 L1392 775" fill="none" stroke="#9fae99" strokeWidth="1.6" opacity="0.32" />
      <path d="M1064 808 L1410 795 L1413 808 L1062 821 Z" fill="#0a181d" opacity="0.76" />
      <g filter="url(#ink-soft)">
        <path d="M1198 298 L1258 297 L1268 322 L1190 324 Z" fill="#304641" stroke="#061115" strokeWidth="4" />
        <path d="M1200 324 L1257 323 L1248 334 L1207 335 Z" fill="#1a2e30" stroke="#061115" strokeWidth="3" />
        <path d="M1208 305 L1245 304 L1251 318 L1203 319 Z" fill={awakened ? "#a39067" : "#658c8d"} opacity="0.54" />
        <path d="M1214 301 L1210 296 L1220 300 M1240 300 L1248 294 L1250 303" fill="none" stroke="#0d2023" strokeWidth="2.6" />
      </g>
      <path d="M1332 327 Q1338 342 1331 357 Q1342 341 1340 327 Z" fill="#657a70" opacity="0.5" />

      {/* 左下角：回二楼走廊的湿台阶与扶手 */}
      <path d="M35 798 L221 790 L236 974 L28 983 Z" fill="#041116" opacity="0.64" />
      <path d="M62 800 L217 802 L222 826 L61 816 Z" fill="#405b57" stroke="#051115" strokeWidth="4" filter="url(#ink-soft)" />
      <path d="M57 823 L224 834 L228 860 L56 850 Z" fill="#36514f" stroke="#051115" strokeWidth="4" filter="url(#ink-soft)" />
      <path d="M50 856 L232 868 L236 895 L48 885 Z" fill="#304b4c" stroke="#051115" strokeWidth="4" filter="url(#ink-soft)" />
      <path d="M42 890 L238 903 L241 934 L40 925 Z" fill="#2a4549" stroke="#051115" strokeWidth="4" filter="url(#ink-soft)" />
      <path d="M34 930 L236 943 L235 973 L32 970 Z" fill="#213d44" stroke="#051115" strokeWidth="4.5" filter="url(#ink-soft)" />
      <g fill="#0a1a20">
        <path d="M62 817 L222 828 L222 835 L61 824 Z" />
        <path d="M57 850 L228 862 L228 869 L56 857 Z" />
        <path d="M50 886 L236 897 L236 905 L49 893 Z" />
        <path d="M42 926 L241 936 L239 946 L39 936 Z" />
      </g>
      <g fill="none" stroke="#9db7aa" strokeWidth="1.5" opacity="0.42">
        <path d="M68 804 Q133 797 202 805 M64 828 Q143 825 212 837 M57 861 Q143 857 222 869 M50 895 Q142 892 230 904 M42 935 Q134 932 226 944" />
      </g>
      <g fill="none" stroke="#061216" filter="url(#ink-soft)">
        <path d="M196 776 L197 893 L64 976" fill="none" strokeWidth="14" />
        <path d="M196 776 L197 893 L64 976" fill="none" stroke="#6e7c68" strokeWidth="6" />
        <path d="M190 782 L192 887 L72 966" fill="none" stroke="#b1aa85" strokeWidth="1.5" opacity="0.45" />
        <path d="M196 780 L196 916 M165 802 L165 939 M133 823 L132 963 M100 844 L98 983" fill="none" stroke="#071518" strokeWidth="6" />
        <path d="M196 781 L196 912 M165 803 L165 934 M133 824 L132 958" fill="none" stroke="#4c6057" strokeWidth="2" />
      </g>
      <g filter="url(#ink-soft)">
        <ellipse cx="196" cy="773" rx="12" ry="11" fill="#4d5c4f" stroke="#061115" strokeWidth="4" />
        <ellipse cx="100" cy="836" rx="10" ry="9" fill="#40564e" stroke="#061115" strokeWidth="3.5" />
      </g>
      <path d="M222 787 L238 973 L252 978 L238 789 Z" fill="#10272b" stroke="#061115" strokeWidth="3" />

      {/* 三更后多出来的暗台阶：冷蓝、向下、没有灯 */}
      {awakened && (
        <g>
          <ellipse cx="820" cy="698" rx="194" ry="264" fill="url(#floor3StairDark)" opacity="0.86" />
          <path d="M752 560 L898 558 L955 827 L941 902 L691 892 L675 815 Z" fill="url(#floor3StairVoid)" opacity="0.86" />
          <g filter="url(#ink-soft)">
            {/* 两侧冷色的梯帮/矮挡墙 */}
            <path d="M752 568 L734 636 L710 716 L687 798 L666 882 L692 892 L706 822 L723 746 L742 670 L760 594 Z" fill="#061824" stroke="#041019" strokeWidth="4" />
            <path d="M898 566 L919 638 L940 720 L958 806 L963 894 L938 898 L933 823 L918 746 L905 674 L891 592 Z" fill="#051621" stroke="#041019" strokeWidth="4" />
            <path d="M759 571 L744 638 L722 716 L700 800 L681 882 L688 884 L707 802 L730 718 L752 640 L766 578 Z" fill="#38667d" opacity="0.56" />
            <path d="M892 570 L907 640 L929 722 L947 804 L952 884 L946 886 L941 806 L923 724 L901 642 L887 574 Z" fill="#315d76" opacity="0.5" />
            {/* 从脚边向栏杆尽头下沉的台阶：近处踏面更亮，越往深处越暗 */}
            <path d="M762 568 L889 568 L897 594 L754 594 Z" fill="#071a2c" stroke="#03101a" strokeWidth="3.5" />
            <path d="M754 594 L897 594 L902 614 L748 614 Z" fill="#040f1b" stroke="#03101a" strokeWidth="3" />
            <path d="M745 606 L902 606 L912 637 L733 637 Z" fill="#0a2134" stroke="#03101a" strokeWidth="3.5" />
            <path d="M733 637 L912 637 L919 660 L726 660 Z" fill="#061522" stroke="#03101a" strokeWidth="3" />
            <path d="M721 650 L920 650 L933 685 L706 685 Z" fill="#0d273d" stroke="#03101a" strokeWidth="3.5" />
            <path d="M706 685 L933 685 L940 711 L700 711 Z" fill="#081a2b" stroke="#03101a" strokeWidth="3" />
            <path d="M694 698 L936 698 L949 737 L683 737 Z" fill="#112e46" stroke="#03101a" strokeWidth="3.5" />
            <path d="M683 737 L949 737 L956 764 L678 764 Z" fill="#0a2034" stroke="#03101a" strokeWidth="3" />
            <path d="M675 752 L952 752 L962 798 L665 798 Z" fill="#15354f" stroke="#03101a" strokeWidth="3.5" />
            <path d="M665 798 L962 798 L960 827 L670 827 Z" fill="#0e2940" stroke="#03101a" strokeWidth="3" />
            <path d="M669 813 L960 813 L951 862 L687 862 Z" fill="#193d58" stroke="#04111d" strokeWidth="4" />
            <path d="M687 862 L951 862 L937 894 L704 894 Z" fill="#1c4460" stroke="#04101b" strokeWidth="4" />
            <path d="M681 891 Q817 878 959 890 L955 905 Q816 895 684 910 Z" fill="#2b5b77" stroke="#04101b" strokeWidth="4" />
          </g>
          <g fill="none" strokeLinecap="round">
            <path d="M766 571 L885 571 M750 609 L896 609" stroke="#669eb5" strokeWidth="2" opacity="0.22" />
            <path d="M728 653 L917 653 M699 702 L933 702" stroke="#7cb3c8" strokeWidth="2.2" opacity="0.38" />
            <path d="M679 757 L948 757 M674 817 L953 817 M692 863 L944 863" stroke="#92c5d6" strokeWidth="2.5" opacity="0.62" />
            <path d="M692 892 Q816 881 949 892" stroke="#a6d5e1" strokeWidth="2.6" opacity="0.68" />
            <path d="M760 597 L893 597 M738 640 L905 640 M712 688 L928 688 M689 740 L942 740 M672 800 L954 800 M676 859 L946 859" stroke="#3f7089" strokeWidth="1.6" opacity="0.5" />
            <path d="M777 580 L777 593 M785 618 L785 636 M779 664 L779 684 M780 714 L780 736 M777 773 L777 797 M783 832 L783 859 M786 868 L786 893" stroke="#061a2b" strokeWidth="2.5" opacity="0.66" />
          </g>
          <path d="M752 562 L897 560 L916 648 L728 648 Z" fill="#03101b" opacity="0.42" />
          <path d="M742 590 Q718 650 694 731 Q674 808 659 898 M904 584 Q932 653 951 742 Q970 814 974 890" fill="none" stroke="#061725" strokeWidth="4" opacity="0.66" />
          <path d="M765 567 L760 592 M887 566 L891 592 M913 641 L898 643 M938 728 L923 730 M960 808 L944 810" fill="none" stroke="#76949a" strokeWidth="2.4" opacity="0.44" />
          <path d="M686 895 Q736 878 786 890 Q832 902 870 892 Q906 881 954 897 Q898 921 803 913 Q744 920 686 895 Z" fill="#0a2438" opacity="0.66" />
          <g fill="none" stroke="#81b9c8" strokeLinecap="round" opacity="0.34">
            <path d="M718 905 Q764 893 817 906 Q847 914 886 902" strokeWidth="2.6" />
            <path d="M750 919 Q802 908 850 919" strokeWidth="1.8" />
            <path d="M687 855 Q716 844 741 851M892 839 Q908 851 926 846" strokeWidth="1.6" />
          </g>
          <g fill="none" stroke="#a4cfda" strokeWidth="2" opacity="0.27" filter="url(#mid-blur)">
            <path d="M724 783 Q792 766 852 781 Q914 794 954 776" />
            <path d="M708 846 Q782 831 844 842 Q903 853 966 832" />
          </g>
          <g fill="#a1c9d3" opacity="0.5">
            <circle cx="770" cy="741" r="1.6" /><circle cx="810" cy="711" r="1.2" /><circle cx="842" cy="773" r="1.6" />
            <circle cx="868" cy="739" r="1.1" /><circle cx="896" cy="809" r="1.7" /><circle cx="742" cy="826" r="1.3" />
          </g>
        </g>
      )}

      {/* 光影与雾：二更时青白水汽隔在两扇门前；三更时门缝暖光铺到地上 */}
      {awakened ? (
        <g pointerEvents="none">
          <ellipse cx="504" cy="656" rx="152" ry="280" fill="url(#floor3WarmSeam)" opacity="0.56" />
          <ellipse cx="1100" cy="656" rx="148" ry="275" fill="url(#floor3WarmSeam)" opacity="0.5" />
          <path d="M500 767 L521 773 L753 1000 L558 1000 Z" fill="url(#floor3DoorWedge)" opacity="0.8" />
          <path d="M1098 772 L1374 767 L1413 1000 L1218 1000 Z" fill="url(#floor3DoorWedge)" opacity="0.68" />
          <g fill="none" stroke="#ffd995" strokeLinecap="round" filter="url(#glow-soft)">
            <path d={dutyAjar ? "M493 352 L497 760" : "M504 349 L509 761"} strokeWidth="4.5" opacity="0.88" />
            <path d="M240 767 L507 759" strokeWidth="3" opacity="0.8" />
            <path d={roofAjar ? "M1109 352 L1113 767" : "M1100 352 L1107 766"} strokeWidth="4.5" opacity="0.84" />
            <path d="M1104 767 L1376 759" strokeWidth="3" opacity="0.78" />
          </g>
          <g fill="none" stroke="#ffd995" strokeLinecap="round" opacity="0.32">
            <path d="M516 787 Q530 803 541 828" strokeWidth="3" />
            <path d="M1088 790 Q1075 815 1065 846" strokeWidth="2.6" />
            <path d="M310 900 Q365 890 412 902" strokeWidth="1.8" />
            <path d="M1166 909 Q1225 898 1271 910" strokeWidth="1.8" />
          </g>
          <path d="M678 770 Q654 834 654 906 M946 767 Q975 834 974 906" fill="none" stroke="#6aa5bd" strokeWidth="2" opacity="0.22" />
        </g>
      ) : (
        <g pointerEvents="none">
          <rect x="0" y="280" width="1600" height="720" fill="#8cb6b1" opacity="0.06" />
          <ellipse cx="365" cy="572" rx="306" ry="286" fill="url(#floor3FogCloud)" filter="url(#mid-blur)" opacity="0.9" />
          <ellipse cx="1238" cy="572" rx="292" ry="282" fill="url(#floor3FogCloud)" filter="url(#mid-blur)" opacity="0.9" />
          <ellipse cx="365" cy="744" rx="260" ry="78" fill="url(#floor3FogCloud)" filter="url(#mid-blur)" opacity="0.62" />
          <ellipse cx="1238" cy="744" rx="250" ry="74" fill="url(#floor3FogCloud)" filter="url(#mid-blur)" opacity="0.62" />
          <g filter="url(#mid-blur)" opacity="0.72">
            <ellipse cx="344" cy="496" rx="235" ry="34" fill="url(#floor3FogRibbon)" transform="rotate(-7 344 496)" />
            <ellipse cx="402" cy="621" rx="230" ry="39" fill="url(#floor3FogRibbon)" transform="rotate(5 402 621)" />
            <ellipse cx="1217" cy="467" rx="220" ry="31" fill="url(#floor3FogRibbon)" transform="rotate(6 1217 467)" />
            <ellipse cx="1260" cy="612" rx="216" ry="39" fill="url(#floor3FogRibbon)" transform="rotate(-5 1260 612)" />
            <ellipse cx="780" cy="907" rx="372" ry="29" fill="url(#floor3FogRibbon)" opacity="0.52" />
            <ellipse cx="262" cy="863" rx="235" ry="27" fill="url(#floor3FogRibbon)" opacity="0.5" />
          </g>
          <g fill="none" stroke="#d5ebe5" strokeLinecap="round" opacity="0.28">
            <path d="M152 409 Q244 377 316 399 Q389 422 458 390 Q503 374 544 398" strokeWidth="2.4" />
            <path d="M186 703 Q269 680 345 707 Q425 730 505 702" strokeWidth="2.2" />
            <path d="M1068 412 Q1134 383 1209 406 Q1280 428 1344 402 Q1406 378 1458 406" strokeWidth="2.4" />
            <path d="M1108 724 Q1200 696 1278 719 Q1352 740 1432 712" strokeWidth="2.2" />
          </g>
          <g fill="#d3eae2" opacity="0.5">
            <circle cx="269" cy="403" r="3.2" /><circle cx="283" cy="415" r="1.8" /><circle cx="457" cy="511" r="2.6" /><circle cx="497" cy="528" r="2" />
            <circle cx="331" cy="431" r="2.2" /><circle cx="393" cy="486" r="1.6" /><circle cx="458" cy="655" r="2.6" /><circle cx="453" cy="674" r="1.6" />
            <circle cx="1306" cy="417" r="3.2" /><circle cx="1320" cy="430" r="1.5" /><circle cx="1156" cy="493" r="2.6" /><circle cx="1129" cy="603" r="2.2" />
            <circle cx="1366" cy="462" r="2.1" /><circle cx="1292" cy="527" r="1.8" /><circle cx="1156" cy="641" r="1.8" /><circle cx="1198" cy="555" r="1.5" />
            <circle cx="241" cy="589" r="1.7" /><circle cx="491" cy="609" r="1.6" /><circle cx="1147" cy="579" r="1.9" /><circle cx="1367" cy="608" r="1.6" />
          </g>
          <g fill="none" stroke={awakened ? "#ffd995" : "#c5e5e0"} strokeLinecap="round" filter="url(#glow-soft)">
            <path d="M504 349 L509 761" strokeWidth="2.2" opacity="0.44" />
            <path d="M238 767 L508 759" strokeWidth="2.2" opacity="0.42" />
            <path d="M1100 352 L1107 766" strokeWidth="2.2" opacity="0.4" />
            <path d="M1104 767 L1376 759" strokeWidth="2.2" opacity="0.38" />
          </g>
          <g fill="none" stroke="#b5ddd8" strokeWidth="1.5" opacity="0.36">
            <path d="M478 386 Q502 470 490 558 M482 588 Q498 651 480 723" />
            <path d="M1088 386 Q1074 471 1088 551 M1083 584 Q1070 653 1084 724" />
          </g>
          <path d="M242 430 Q250 451 245 473 Q241 451 242 430 Z" fill="#d3ebe5" opacity="0.46" />
          <path d="M392 491 Q397 506 393 520 Q389 507 392 491 Z" fill="#d3ebe5" opacity="0.41" />
          <path d="M1177 488 Q1182 505 1178 519 Q1173 505 1177 488 Z" fill="#d3ebe5" opacity="0.42" />
          <path d="M1338 511 Q1343 525 1339 540 Q1335 527 1338 511 Z" fill="#d3ebe5" opacity="0.38" />
        </g>
      )}

      {/* 前景：轻尘、碎木屑与最后的纸纹、暗角 */}
      <g fill="none" stroke="#b8a582" strokeWidth="1.4" opacity="0.38">
        <path d="M560 874 L603 865 L618 875 L576 883 M1122 857 L1153 849 M1479 858 L1509 848 M248 762 L265 751" />
      </g>
      <g opacity="0.5">
        <circle cx="555" cy="532" r="1.5" fill="#e6d4af" /><circle cx="588" cy="482" r="1.1" fill="#e6d4af" /><circle cx="1048" cy="554" r="1.4" fill="#e6d4af" />
        <circle cx="1084" cy="628" r="1.2" fill="#e6d4af" /><circle cx="698" cy="761" r="1.2" fill="#e6d4af" /><circle cx="962" cy="774" r="1.3" fill="#9fc7c7" />
        <circle cx="880" cy="544" r="1.3" fill="#e6d4af" /><circle cx="324" cy="668" r="1.2" fill="#a3c5c2" /><circle cx="1298" cy="671" r="1.1" fill="#e6d4af" />
      </g>
      <path d="M72 42 Q128 64 176 54 M1416 46 Q1474 68 1548 50 M252 962 Q336 941 404 960 M1084 972 Q1220 948 1358 971" fill="none" stroke="#e8d7b8" strokeWidth="1.1" opacity="0.09" pointerEvents="none" />
      <rect x="0" y="0" width="1600" height="1000" fill="url(#paper-fibers)" opacity="0.62" pointerEvents="none" />
      <rect x="0" y="0" width="1600" height="1000" fill="url(#vignette)" pointerEvents="none" />
    </svg>
  );
}

function coldLineColor(awakened: boolean) {
  return awakened ? "#ffd995" : "#b7dcd8";
}
