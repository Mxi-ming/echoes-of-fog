import type { SceneArtProps } from "./types";

export function ArchiveScene({ phase: _phase, flags }: SceneArtProps) {
  const drawerOpen = Boolean(flags.archive_drawer_open);
  const pendulumTaken = Boolean(flags.took_pendulum);
  const chenVisible = drawerOpen && !flags.chen_softened;

  return (
    <svg
      className="scene-svg"
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="archiveWallWash" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#102629" />
          <stop offset="0.55" stopColor="#294441" />
          <stop offset="1" stopColor="#182f31" />
        </linearGradient>
        <linearGradient id="archiveFloorWash" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#203737" />
          <stop offset="0.62" stopColor="#112326" />
          <stop offset="1" stopColor="#071214" />
        </linearGradient>
        <linearGradient id="archiveBeam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd995" stopOpacity="0.5" />
          <stop offset="0.55" stopColor="#e6ad5c" stopOpacity="0.17" />
          <stop offset="1" stopColor="#e6ad5c" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="archiveExitHaze" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#213f48" />
          <stop offset="0.58" stopColor="#3d666c" />
          <stop offset="1" stopColor="#132b35" />
        </linearGradient>
        <linearGradient id="archiveTableTop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7a5b3e" />
          <stop offset="0.55" stopColor="#5f4733" />
          <stop offset="1" stopColor="#3f2f25" />
        </linearGradient>
        <linearGradient id="archivePaper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e0cda5" />
          <stop offset="0.6" stopColor="#cbb58c" />
          <stop offset="1" stopColor="#a98f69" />
        </linearGradient>
        <linearGradient id="archiveBoxInterior" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#080f10" />
          <stop offset="1" stopColor="#29342d" />
        </linearGradient>
        <clipPath id="archiveMasterClip">
          <path d="M646 131 Q800 124 960 133 L956 415 Q803 421 649 414 Z" />
        </clipPath>
        <clipPath id="archiveDrawerClip">
          <rect x="168" y="526" width="306" height="116" />
        </clipPath>
      </defs>

      {/* 底色与后墙：旧馆档案室的湿绿灰泥 */}
      <rect width="1600" height="1000" fill="#081416" />
      <path d="M0 0H1600V710H0Z" fill="url(#archiveWallWash)" />
      <path d="M0 0H1600V142Q1220 168 1010 148T560 152T0 130Z" fill="#0b1d20" opacity="0.82" />
      <path d="M126 154 L1592 146 L1588 516 L124 530 Z" fill="#36524c" opacity="0.16" />
      <path d="M1130 212 Q1232 152 1358 204 Q1436 256 1388 360 Q1330 438 1278 510 L1150 498 Z" fill="#0c2225" opacity="0.52" />
      <path d="M482 162 Q538 184 562 252 Q522 334 530 446 Q526 532 580 614 L494 612 Z" fill="#0c2225" opacity="0.44" />
      <path d="M1382 482 Q1442 520 1450 602 Q1476 658 1440 700 L1366 704 Q1398 614 1348 560 Z" fill="#0b2023" opacity="0.55" />
      <path d="M925 470 Q972 482 986 536 Q958 590 918 610 Q904 548 925 470Z" fill="#284f4c" opacity="0.35" />
      <path d="M154 180H1590V706H154Z" fill="url(#hatch-dark)" opacity="0.42" />
      <path d="M154 180H1590V706H154Z" fill="url(#paper-fibers)" opacity="0.44" />

      {/* 墙裙：竖向旧木板、踢脚线和受潮的漆面 */}
      <path d="M0 532 Q404 524 806 536 T1600 522 L1600 708 L0 718 Z" fill="#263b35" />
      <path d="M0 526 Q394 518 800 530 T1600 516 L1600 542 Q1206 552 802 544 T0 550 Z" fill="#4b5c4e" />
      <path d="M0 526 Q394 518 800 530 T1600 516" fill="none" stroke="#071315" strokeWidth="5" />
      <path d="M128 556V704M246 554V703M372 556V704M512 552V704M650 552V704M790 550V704M932 550V704M1072 548V704M1214 546V704M1354 544V704M1494 542V704" fill="none" stroke="#0a1b1d" strokeWidth="3" opacity="0.78" />
      <path d="M142 566V692M260 564V692M386 566V692M526 562V692M664 562V692M804 560V692M946 560V692M1086 558V692M1228 556V692M1368 554V692M1508 552V692" fill="none" stroke="#698072" strokeWidth="1.4" opacity="0.34" />
      <path d="M506 544 Q553 605 532 685 L596 698 Q598 612 562 546 Z" fill="#12282a" opacity="0.52" />
      <path d="M1496 550 Q1462 598 1488 682 L1542 680 Q1524 608 1542 548 Z" fill="#102527" opacity="0.62" />
      <path d="M352 594 Q393 586 422 602 Q397 620 414 659 Q378 674 351 650 Q370 624 352 594 Z" fill="#6d7e66" opacity="0.22" />
      <path d="M1120 602 L1140 598 L1132 614 L1148 623 L1128 626 L1123 646 L1114 629 L1096 625 L1112 614 Z" fill="#6f8170" opacity="0.24" />

      {/* 剥落的墙皮：右上角露出的旧砖 */}
      <path d="M1374 156 Q1444 139 1526 157 Q1552 196 1548 246 Q1494 279 1418 280 Q1372 250 1364 208 Z" fill="#0c1e21" stroke="#071214" strokeWidth="3" />
      <g fill="#503e34" opacity="0.78">
        <rect x="1386" y="176" width="42" height="17" rx="2" />
        <rect x="1434" y="177" width="50" height="17" rx="2" />
        <rect x="1490" y="175" width="38" height="18" rx="2" />
        <rect x="1408" y="199" width="48" height="17" rx="2" />
        <rect x="1462" y="198" width="46" height="18" rx="2" />
        <rect x="1514" y="199" width="24" height="17" rx="2" />
        <rect x="1384" y="222" width="36" height="18" rx="2" />
        <rect x="1426" y="223" width="48" height="17" rx="2" />
        <rect x="1480" y="222" width="50" height="18" rx="2" />
        <rect x="1412" y="247" width="46" height="16" rx="2" />
        <rect x="1464" y="246" width="38" height="17" rx="2" />
      </g>
      <g fill="none" stroke="#172325" strokeWidth="1.6" opacity="0.8">
        <path d="M1384 194H1428M1434 195H1484M1495 194H1531M1406 217H1457M1462 216H1508M1520 217H1542M1385 240H1421M1429 241H1474M1482 240H1532M1460 229H1518" />
        <path d="M1428 176V193M1456 199V216M1484 177V194M1462 216V234M1418 240V263M1482 240V263" />
      </g>
      <path d="M1352 168 Q1338 206 1354 252 M1552 148 Q1568 212 1558 274 M1496 284 Q1472 318 1478 348" fill="none" stroke="#8ba59b" strokeWidth="2" opacity="0.25" />
      <path d="M1128 290 Q1146 342 1124 402 Q1108 446 1120 486" fill="none" stroke="#061214" strokeWidth="4" opacity="0.5" />
      <path d="M1138 292 Q1158 350 1136 404" fill="none" stroke="#7b978f" strokeWidth="1.8" opacity="0.28" />
      <path d="M596 452 Q615 486 604 526 M1542 438 Q1520 490 1544 536" fill="none" stroke="#071416" strokeWidth="3" opacity="0.42" />

      {/* 地面：旧木地板、受潮反光与纸屑 */}
      <path d="M0 706 L1600 696 L1600 1000 L0 1000 Z" fill="url(#archiveFloorWash)" />
      <path d="M0 706 L1600 696 L1600 742 L0 754 Z" fill="#213b3b" opacity="0.64" />
      <g fill="none" stroke="#071416" strokeWidth="2.5" opacity="0.7">
        <path d="M168 1000L342 708M341 1000L444 707M536 1000L552 706M727 1000L654 705M910 1000L756 704M1084 1000L858 703M1258 1000L955 702M1428 1000L1057 701M1598 1000L1164 700" />
        <path d="M0 790Q340 779 682 788T1320 774T1600 776M0 882Q442 868 870 884T1600 858M0 967Q500 950 980 964T1600 946" />
      </g>
      <g fill="none" stroke="#76958c" strokeWidth="1.1" opacity="0.25">
        <path d="M30 746Q248 736 452 746M726 750Q1016 738 1314 744M128 832Q476 818 786 830M1004 826Q1316 814 1550 822M424 914Q742 900 1102 912" />
        <path d="M704 742 Q790 728 906 742 Q886 760 778 754 Z" fill="#4d7776" stroke="none" opacity="0.48" />
        <path d="M1078 928 Q1190 918 1310 932 Q1276 952 1168 952 Q1100 950 1078 928 Z" fill="#365c60" stroke="none" opacity="0.48" />
      </g>
      <path d="M0 706 L1600 696 L1600 752 L0 764Z" fill="url(#hatch-dark)" opacity="0.36" />
      <path d="M20 716H1600V736H20Z" fill="#162e30" />
      <path d="M20 708 Q400 702 800 710 T1600 698 L1600 722 Q1200 728 800 720 T20 732 Z" fill="#4a5d50" />
      <path d="M20 730 Q400 724 800 732 T1600 720" fill="none" stroke="#081517" strokeWidth="5" />
      <path d="M118 704 L1600 688" fill="none" stroke="#7c927f" strokeWidth="2" opacity="0.35" />

      {/* 左侧出口：门框、冷光走廊与斜落到地板上的光 */}
      <path d="M33 704 L47 309 L138 312 L137 709 Z" fill="#102224" opacity="0.55" />
      <path d="M28 305 L139 308 L140 719 L28 726 Z" fill="#182d2d" stroke="#051012" strokeWidth="5" filter="url(#ink-rough)" />
      <path d="M41 320 L126 322 L124 707 L41 712 Z" fill="#314b44" stroke="#071315" strokeWidth="3" filter="url(#ink-rough)" />
      <path d="M52 334 L117 335 L114 696 L52 701 Z" fill="url(#archiveExitHaze)" stroke="#071316" strokeWidth="4" />
      <path d="M66 378 L102 380 L102 692 L65 695 Z" fill="#1b3540" opacity="0.9" />
      <path d="M74 403 L94 404 L94 616 L73 618 Z" fill="#0d222c" opacity="0.66" />
      <path d="M46 657 L112 649 L114 696 L48 700 Z" fill="#19333a" />
      <path d="M46 657 L112 649 M47 672 L113 664 M48 687 L114 679" fill="none" stroke="#6e9998" strokeWidth="2.2" opacity="0.55" />
      <path d="M111 339 L119 340 L117 692 L109 694 Z" fill="#9fc2bb" opacity="0.44" />
      <path d="M41 323 L48 324 L46 709 L40 710 Z" fill="#6e8f84" opacity="0.3" />
      <circle cx="117" cy="528" r="6" fill="#c19454" stroke="#291b13" strokeWidth="2.5" />
      <path d="M63 314 L64 300 L120 300 L122 315 Z" fill="#314440" stroke="#071316" strokeWidth="3" />
      <path d="M29 720 L135 711 L256 1000 L24 1000 Z" fill="#6fa4a0" opacity="0.11" />
      <path d="M52 702 L114 698 L163 838 L56 852 Z" fill="#8cb6b1" opacity="0.1" />
      <path d="M62 714 L116 709 L134 762 L70 767 Z" fill="#264b57" opacity="0.45" />
      <path d="M132 694 L140 690 L139 720 L132 720 Z" fill="#071214" />

      {/* 墙上挂历：1999 年十一月七日被红笔圈过 */}
      <path d="M1048 124 L1018 142 M1053 125 L1086 143" fill="none" stroke="#8e8067" strokeWidth="1.8" />
      <circle cx="1051" cy="124" r="4" fill="#ad8a50" stroke="#0a1414" strokeWidth="2" />
      <g transform="rotate(-1.5 1052 208)">
        <rect x="1008" y="142" width="91" height="135" fill="#071315" opacity="0.5" />
        <rect x="1003" y="138" width="91" height="135" fill="#c8b28a" stroke="#0a1618" strokeWidth="3.5" filter="url(#ink-rough)" />
        <rect x="1003" y="138" width="91" height="25" fill="#8e4338" stroke="#0a1618" strokeWidth="2.5" />
        <text x="1048" y="157" textAnchor="middle" fill="#ead8b7" fontSize="17" fontFamily="KaiTi, STKaiti, serif">十一月</text>
        <text x="1020" y="176" fill="#4e402f" fontSize="9" fontFamily="KaiTi, STKaiti, serif">1999</text>
        <g fill="none" stroke="#6b5943" strokeWidth="1" opacity="0.65">
          <path d="M1012 184H1084M1012 199H1084M1012 214H1084M1012 229H1084M1012 244H1084M1012 259H1084" />
          <path d="M1022 180V265M1032 180V265M1042 180V265M1052 180V265M1062 180V265M1072 180V265M1082 180V265" />
        </g>
        <g fill="#4c4134" fontSize="8" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif">
          <text x="1017" y="193" fontFamily="KaiTi, STKaiti, serif">1</text><text x="1057" y="193" fontFamily="KaiTi, STKaiti, serif">6</text><text x="1077" y="193" fontFamily="KaiTi, STKaiti, serif">8</text>
          <text x="1037" y="208" fontFamily="KaiTi, STKaiti, serif">3</text><text x="1057" y="208" fontFamily="KaiTi, STKaiti, serif">7</text><text x="1077" y="208" fontFamily="KaiTi, STKaiti, serif">9</text>
          <text x="1017" y="223" fontFamily="KaiTi, STKaiti, serif">4</text><text x="1037" y="223" fontFamily="KaiTi, STKaiti, serif">5</text><text x="1067" y="223" fontFamily="KaiTi, STKaiti, serif">10</text>
          <text x="1027" y="238" fontFamily="KaiTi, STKaiti, serif">11</text><text x="1057" y="238" fontFamily="KaiTi, STKaiti, serif">13</text><text x="1077" y="238" fontFamily="KaiTi, STKaiti, serif">15</text>
          <text x="1017" y="253" fontFamily="KaiTi, STKaiti, serif">17</text><text x="1047" y="253" fontFamily="KaiTi, STKaiti, serif">20</text><text x="1077" y="253" fontFamily="KaiTi, STKaiti, serif">22</text>
        </g>
        <circle cx="1057" cy="202" r="7" fill="none" stroke="#a8463b" strokeWidth="1.8" opacity="0.8" />
        <path d="M1052 202L1070 202" fill="none" stroke="#a8463b" strokeWidth="1.2" opacity="0.7" />
        <path d="M1008 265 Q1046 272 1090 263" fill="none" stroke="#0a1517" strokeWidth="2" opacity="0.55" />
      </g>

      {/* 右侧壁架、档案盒与落灰 */}
      <path d="M1276 316 L1548 308 L1548 327 L1278 335 Z" fill="#4a4032" stroke="#071214" strokeWidth="4" filter="url(#ink-rough)" />
      <path d="M1278 333 L1548 325 L1548 338 L1280 346 Z" fill="#172729" />
      <path d="M1304 334 L1304 366 L1278 334 Z M1512 326 L1512 357 L1538 325 Z" fill="#2e3d36" stroke="#071214" strokeWidth="3" />
      <g stroke="#071214" strokeWidth="3" strokeLinejoin="round">
        <rect x="1294" y="254" width="48" height="61" fill="#3e4c40" />
        <rect x="1346" y="242" width="38" height="73" fill="#746044" />
        <rect x="1388" y="266" width="56" height="48" fill="#574537" />
        <rect x="1448" y="248" width="33" height="65" fill="#40524f" />
        <rect x="1485" y="238" width="45" height="75" fill="#6b5140" />
      </g>
      <g fill="#cbb58c" opacity="0.82">
        <rect x="1304" y="268" width="28" height="19" rx="1" transform="rotate(-3 1318 277)" />
        <rect x="1354" y="260" width="23" height="30" rx="1" />
        <rect x="1398" y="278" width="34" height="17" rx="1" />
        <rect x="1456" y="260" width="18" height="25" rx="1" transform="rotate(4 1465 272)" />
        <rect x="1495" y="252" width="25" height="34" rx="1" transform="rotate(-2 1508 269)" />
      </g>
      <g fill="none" stroke="#283026" strokeWidth="1.5" opacity="0.8">
        <path d="M1308 275H1328M1308 281H1323M1358 268H1374M1358 274H1372M1358 281H1374M1403 284H1427M1500 261H1516M1500 269H1514M1500 278H1510" />
        <path d="M1304 300H1334M1354 304H1376M1394 307H1436M1457 304H1474M1494 305H1518" />
      </g>
      <path d="M1284 318 Q1400 306 1544 312" fill="none" stroke="#a1b29d" strokeWidth="1.5" opacity="0.35" />
      <path d="M1550 328 Q1536 400 1548 458M1294 324 Q1318 376 1298 420" fill="none" stroke="#071416" strokeWidth="2.4" opacity="0.55" />
      <path d="M1552 356H1566V696H1552Z" fill="#40554f" stroke="#071315" strokeWidth="3" />
      <path d="M1556 360V694" fill="none" stroke="#8da597" strokeWidth="2" opacity="0.34" />
      <path d="M1548 430H1570V443H1548Z M1548 588H1570V601H1548Z" fill="#1e2d2d" stroke="#071214" strokeWidth="2" />

      {/* 值班母本：木镜框、被刮空的姓名格与玻璃反光 */}
      <path d="M628 111 Q807 102 1004 111 L1002 462 Q805 474 618 460 Z" fill="#030c0e" opacity="0.54" />
      <path d="M618 97 Q800 87 995 99 L991 447 Q808 460 622 446 Z" fill="#4d3629" stroke="#061113" strokeWidth="5" filter="url(#ink-rough)" />
      <path d="M632 111 Q802 102 981 111 L978 432 Q805 443 636 432 Z" fill="#7a5a3d" stroke="#15211f" strokeWidth="3" filter="url(#ink-soft)" />
      <path d="M644 124 Q800 116 968 125 L966 420 Q803 428 648 419 Z" fill="#302a22" />
      <path d="M648 127 Q801 119 964 128 L961 417 Q804 424 650 416 Z" fill="url(#archivePaper)" />
      <path d="M648 127 Q801 119 964 128 L961 417 Q804 424 650 416 Z" fill="url(#paper-fibers)" opacity="0.85" />
      <g clipPath="url(#archiveMasterClip)">
        <path d="M700 119 L772 121 L676 425 L641 421 Z" fill="#e5eee0" opacity="0.12" />
        <path d="M826 121 L852 123 L760 425 L733 423 Z" fill="#e5eee0" opacity="0.07" />
        <path d="M648 263 Q718 251 773 266 T962 246 L962 268 Q870 280 778 269 T648 280 Z" fill="#9c835f" opacity="0.15" />
        <path d="M650 405 Q746 391 806 407 T960 396 L963 422 L646 420 Z" fill="#6b573d" opacity="0.23" />
        <path d="M653 137 Q688 174 678 212 M653 394 Q670 402 690 408" fill="none" stroke="#7c674c" strokeWidth="1.6" opacity="0.62" />
        <g transform="rotate(-1.2 804 280)">
          <text x="805" y="176" textAnchor="middle" fill="#28271f" fontSize="31" letterSpacing="5" fontFamily="KaiTi, STKaiti, serif">值班母本</text>
          <text x="805" y="197" textAnchor="middle" fill="#5c4c39" fontSize="13" letterSpacing="1.5" fontFamily="KaiTi, STKaiti, serif">一九九九年十一月 · 档案室存</text>
          <path d="M671 203 Q807 199 941 204" fill="none" stroke="#3a3328" strokeWidth="2.2" />
          <path d="M671 207 Q807 203 941 208" fill="none" stroke="#8b7456" strokeWidth="1.1" />
          <rect x="665" y="211" width="280" height="24" fill="#b59d75" opacity="0.58" />
          <g fill="#322c23" textAnchor="middle" fontSize="13" fontFamily="KaiTi, STKaiti, serif">
            <text x="692" y="228" fontFamily="KaiTi, STKaiti, serif">日期</text>
            <text x="758" y="228" fontFamily="KaiTi, STKaiti, serif">姓名</text>
            <text x="832" y="228" fontFamily="KaiTi, STKaiti, serif">班次</text>
            <text x="905" y="228" fontFamily="KaiTi, STKaiti, serif">备注</text>
          </g>
          <g fill="none" stroke="#554736" strokeWidth="1.2" opacity="0.82">
            <path d="M665 235H945M665 261H945M665 287H945M665 313H945M665 339H945M665 365H945M665 389H945" />
            <path d="M717 211V389M797 211V389M867 211V389" />
          </g>
          <g fill="#473b2e" fontSize="11" fontFamily="KaiTi, STKaiti, serif">
            <text x="690" y="252" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif">11.03</text>
            <text x="690" y="278" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif">11.04</text>
            <text x="690" y="304" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif">11.05</text>
            <text x="690" y="330" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif">11.06</text>
            <text x="690" y="356" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif">11.07</text>
            <text x="690" y="380" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif">11.08</text>
          </g>
          <g fill="none" stroke="#5c5144" strokeWidth="1.7" opacity="0.7">
            <path d="M726 251Q742 243 760 250T788 249M729 275Q748 268 768 275M728 300Q746 294 780 300M728 325Q746 319 773 326" />
            <path d="M722 354Q739 345 768 350T791 352" stroke="#302c25" strokeWidth="2.3" />
            <path d="M730 380Q748 373 771 378M876 250Q894 243 912 250T935 248M877 276Q895 269 932 276M876 301Q905 294 932 300M877 326Q897 320 933 325M875 378Q903 370 932 377" />
          </g>
          <path d="M799 344 L942 342 L942 365 L799 366 Z" fill="#e0cda7" opacity="0.84" />
          <path d="M803 345 L818 353 L810 358 L827 364 L813 361 L800 364 L806 354 Z" fill="#cbb790" opacity="0.92" />
          <g fill="none" stroke="#70614b" strokeWidth="1.1" opacity="0.82">
            <path d="M809 347L834 346M818 351L900 349M808 356L877 355M829 361L925 359M844 346L860 346M866 356L888 355" />
            <path d="M816 363L840 361M851 364L935 362" />
          </g>
          <path d="M802 340L938 338M801 368L940 366" fill="none" stroke="#9f8a68" strokeWidth="1" strokeDasharray="4 5" />
          <g transform="rotate(9 923 393)" opacity="0.65">
            <circle cx="923" cy="393" r="15" fill="none" stroke="#9e463c" strokeWidth="2.4" />
            <circle cx="923" cy="393" r="11" fill="none" stroke="#9e463c" strokeWidth="1" />
            <text x="923" y="398" textAnchor="middle" fill="#9e463c" fontSize="13" fontFamily="KaiTi, STKaiti, serif">档</text>
          </g>
        </g>
        <path d="M758 125 L770 188 L764 230 L777 274 L769 320" fill="none" stroke="#e5d8bd" strokeWidth="1.3" opacity="0.6" />
        <path d="M900 132 L935 142 L924 151 L940 159" fill="none" stroke="#ded1b6" strokeWidth="1" opacity="0.48" />
        <path d="M663 149 Q790 138 951 146" fill="none" stroke="#f0dfba" strokeWidth="1.3" opacity="0.35" />
      </g>
      <g fill="#9d7c49" stroke="#1b1a15" strokeWidth="1.8">
        <circle cx="640" cy="118" r="5" /><circle cx="972" cy="119" r="5" />
        <circle cx="642" cy="428" r="5" /><circle cx="970" cy="429" r="5" />
      </g>
      <path d="M621 96 Q800 86 994 98" fill="none" stroke="#b29362" strokeWidth="1.7" opacity="0.5" />
      <path d="M648 446 Q805 459 972 444" fill="none" stroke="#061214" strokeWidth="4" opacity="0.7" />

      {/* 天花横梁与吊灯 */}
      <rect x="0" y="0" width="1600" height="142" fill="#091719" />
      <path d="M0 0H1600V52Q1210 75 820 57T0 68Z" fill="#10272a" />
      <path d="M0 52 Q340 42 700 55 T1600 44 L1600 74 Q1200 83 820 75 T0 84 Z" fill="#253a36" opacity="0.82" />
      <path d="M0 78 Q400 69 800 80 T1600 70 L1600 93 Q1210 104 806 95 T0 104 Z" fill="#162b2c" />
      <path d="M0 79 Q400 70 800 81 T1600 71" fill="none" stroke="#071315" strokeWidth="4" />
      <path d="M0 104 Q400 96 800 106 T1600 97 L1600 122 Q1200 130 800 121 T0 130 Z" fill="#405346" opacity="0.75" />
      <path d="M0 131 Q400 123 800 132 T1600 124" fill="none" stroke="#071315" strokeWidth="5" />
      <g fill="#182c2c" stroke="#071214" strokeWidth="3">
        <path d="M86 0H117L125 126H79Z" />
        <path d="M442 0H473L481 122H436Z" />
        <path d="M1108 0H1138L1144 126H1102Z" />
        <path d="M1490 0H1522L1528 118H1483Z" />
      </g>
      <g fill="none" stroke="#61776c" strokeWidth="1.4" opacity="0.4">
        <path d="M90 5L86 120M447 5L442 116M1113 5L1109 120M1496 5L1490 112" />
      </g>
      <path d="M80 126 Q108 118 126 127 L133 141 Q104 134 74 140 Z" fill="#5d6e5d" opacity="0.58" />
      <path d="M1520 150 Q1562 160 1600 148 L1600 238 Q1552 208 1530 186 Q1512 170 1520 150 Z" fill="url(#hatch-lines)" opacity="0.54" />
      <path d="M1522 150 Q1562 160 1600 148 M1540 170 Q1568 186 1600 192 M1532 190 Q1564 212 1598 234" fill="none" stroke="#8ca49a" strokeWidth="1.2" opacity="0.3" />
      <path d="M573 101 L573 205" fill="none" stroke="#061214" strokeWidth="6" />
      <path d="M573 103 L573 204" fill="none" stroke="#788475" strokeWidth="1.5" strokeDasharray="5 6" opacity="0.65" />
      <path d="M552 205 Q571 190 592 206" fill="none" stroke="#191d18" strokeWidth="7" />
      <path d="M540 213 Q571 193 604 213 L637 252 Q575 265 510 251 Z" fill="#395a4c" stroke="#061214" strokeWidth="5" filter="url(#ink-rough)" />
      <path d="M549 218 Q572 205 594 217 L611 243 Q572 250 533 241 Z" fill="#66806b" opacity="0.45" />
      <path d="M510 251 Q575 264 637 252" fill="none" stroke="#bd9557" strokeWidth="5" />
      <path d="M514 255 Q574 267 633 256" fill="none" stroke="#3a2a1b" strokeWidth="2" />
      <ellipse cx="573" cy="267" rx="16" ry="22" fill="#ffe0a0" stroke="#e0a758" strokeWidth="2" />
      <path d="M569 255 Q564 267 573 278M578 257 Q582 269 574 279" fill="none" stroke="#c78f48" strokeWidth="1.6" />
      <circle cx="573" cy="290" r="242" fill="url(#lamp-glow)" opacity="0.54" />
      <path d="M523 255 L620 255 L890 724 L284 724 Z" fill="url(#archiveBeam)" opacity="0.6" />
      <path d="M544 260 L518 394 M588 261 L642 412" fill="none" stroke="#ffe1a0" strokeWidth="1.4" opacity="0.22" />

      {/* 左侧顶天立地的木抽屉柜：1999 抽屉是第三排下的宽抽屉 */}
      <rect x="143" y="151" width="375" height="681" fill="#020a0c" opacity="0.42" />
      <path d="M163 165 L482 156 L489 801 L156 817 Z" fill="#39291f" stroke="#061012" strokeWidth="5" filter="url(#ink-rough)" />
      <path d="M171 170 L476 162 L482 794 L165 808 Z" fill="#2b211b" opacity="0.68" />
      <path d="M166 178 L178 178 L172 802 L161 804 Z" fill="#6b5238" opacity="0.42" />
      <path d="M472 165 L482 162 L488 793 L477 797 Z" fill="#0b1617" opacity="0.65" />
      <path d="M138 128 L504 114 L509 160 L143 173 Z" fill="#58422f" stroke="#061012" strokeWidth="5" filter="url(#ink-rough)" />
      <path d="M143 145 L503 131 L505 143 L143 158 Z" fill="#8d7250" opacity="0.45" />
      <path d="M151 170 L500 158 L500 174 L150 187 Z" fill="#14211f" opacity="0.68" />
      <path d="M145 168 Q328 156 498 153" fill="none" stroke="#0a1516" strokeWidth="3" />

      {/* 普通卷宗抽屉，两列六排 */}
      {([
        [180, "#443327", "#403026"],
        [236, "#403026", "#473529"],
        [292, "#473529", "#3f3027"],
        [348, "#3f3027", "#453328"],
        [404, "#453328", "#403026"],
        [460, "#403026", "#443327"],
      ] as Array<[number, string, string]>).map(([top, leftFill, rightFill], row) => (
        <g key={`archive-drawer-row-${row}`}>
          <g transform={`translate(169 ${top})`}>
            <rect width="143" height="46" fill={leftFill as string} stroke="#081315" strokeWidth="3.5" filter="url(#ink-rough)" />
            <rect x="8" y="7" width="127" height="32" fill="none" stroke="#947752" strokeWidth="1.4" opacity="0.48" />
            <rect x="55" y="10" width="34" height="12" rx="1" fill="#bca47d" opacity="0.76" />
            <path d="M60 15H84" fill="none" stroke="#65543d" strokeWidth="1.2" opacity="0.75" />
            <path d="M48 29 Q71.5 39 95 29" fill="none" stroke="#b18a52" strokeWidth="3" />
            <path d="M48 29 Q71.5 37 95 29" fill="none" stroke="#221a14" strokeWidth="1.2" />
            <circle cx="52" cy="28" r="2.1" fill="#c79c58" /><circle cx="91" cy="28" r="2.1" fill="#c79c58" />
          </g>
          <g transform={`translate(328 ${top - 2})`}>
            <rect width="143" height="46" fill={rightFill as string} stroke="#081315" strokeWidth="3.5" filter="url(#ink-rough)" />
            <rect x="8" y="7" width="127" height="32" fill="none" stroke="#947752" strokeWidth="1.4" opacity="0.42" />
            <rect x="54" y="10" width="36" height="12" rx="1" fill="#c1aa82" opacity="0.72" />
            <path d="M60 15H83" fill="none" stroke="#65543d" strokeWidth="1.2" opacity="0.72" />
            <path d="M48 29 Q71.5 39 95 29" fill="none" stroke="#b18a52" strokeWidth="3" />
            <path d="M48 29 Q71.5 37 95 29" fill="none" stroke="#221a14" strokeWidth="1.2" />
            <circle cx="52" cy="28" r="2.1" fill="#c79c58" /><circle cx="91" cy="28" r="2.1" fill="#c79c58" />
          </g>
        </g>
      ))}

      {/* 1999 抽屉：打开时露出纸页和蓝色副本，未开时严丝合缝 */}
      {drawerOpen && (
        <g>
          <rect x="169" y="524" width="304" height="160" fill="#040c0e" />
          <rect x="169" y="524" width="304" height="43" fill="#0a1514" />
          <path d="M170 567 L472 562" fill="none" stroke="#5d4d38" strokeWidth="2" opacity="0.65" />
          <g clipPath="url(#archiveDrawerClip)">
            <path d="M188 566 L205 500 L437 488 L456 558 Z" fill="#a58c67" stroke="#071316" strokeWidth="2.5" />
            <path d="M202 564 L225 508 L437 500 L447 557 Z" fill="#d1ba91" />
            <path d="M216 560 L240 497 L472 480 L470 548 Z" fill="#27475b" stroke="#071316" strokeWidth="3" />
            <path d="M237 513 L448 495 L446 517 L239 535 Z" fill="#d8c39c" opacity="0.9" />
            <path d="M247 520 L336 512 M250 527 L384 516 M366 502 L416 498" fill="none" stroke="#6a5d4a" strokeWidth="2" opacity="0.78" />
            <path d="M430 492 L460 548 L471 542 L447 488 Z" fill="#162f3e" opacity="0.8" />
            <path d="M196 564 Q228 531 249 559 T296 550 T338 555" fill="none" stroke="#b89b6b" strokeWidth="2" opacity="0.7" />
          </g>
          <path d="M472 564 L488 574 L482 614 L470 604 Z" fill="#2c3028" stroke="#071315" strokeWidth="3" />
          <path d="M169 566 L154 576 L155 617 L168 603 Z" fill="#4a392a" stroke="#071315" strokeWidth="3" />
        </g>
      )}
      <g transform={drawerOpen ? "translate(-18 45) rotate(-1.1 321 605)" : undefined}>
        <path d="M169 527 Q320 522 473 527 L473 675 Q320 689 168 682 Z" fill="#5b422f" stroke="#071214" strokeWidth="5" filter="url(#ink-rough)" />
        <path d="M180 538 Q320 533 462 538 L462 665 Q320 678 180 671 Z" fill="#473326" stroke="#a3875d" strokeWidth="1.8" strokeOpacity="0.55" filter="url(#ink-soft)" />
        <path d="M182 541 Q320 536 460 541" fill="none" stroke="#b29265" strokeWidth="1.4" opacity="0.42" />
        <path d="M188 659 Q320 672 453 660" fill="none" stroke="#0c1717" strokeWidth="3" opacity="0.7" />
        <rect x="235" y="537" width="170" height="39" rx="3" fill="#d3bc92" stroke="#191d19" strokeWidth="3" filter="url(#ink-small)" />
        <rect x="241" y="542" width="158" height="29" rx="1" fill="none" stroke="#8e7856" strokeWidth="1.3" />
        <text x="320" y="568" textAnchor="middle" fill="#2d2a22" fontSize="31" letterSpacing="6" fontFamily="KaiTi, STKaiti, serif">1999</text>
        <circle cx="242" cy="556" r="2.6" fill="#776142" /><circle cx="398" cy="556" r="2.6" fill="#776142" />
        <g filter="url(#ink-soft)">
          <path d="M243 604 L408 602 L410 658 L246 663 Z" fill="#ad874b" stroke="#201a13" strokeWidth="3.5" />
          <path d="M249 610 L402 608 L403 652 L252 656 Z" fill="none" stroke="#e0bd7b" strokeWidth="1.5" opacity="0.68" />
          <circle cx="283" cy="632" r="17" fill="#6a4d2b" stroke="#e0b970" strokeWidth="2" />
          <circle cx="283" cy="632" r="13" fill="#c9a35e" stroke="#362718" strokeWidth="1.5" />
          <circle cx="320" cy="631" r="17" fill="#6a4d2b" stroke="#e0b970" strokeWidth="2" />
          <circle cx="320" cy="631" r="13" fill="#c9a35e" stroke="#362718" strokeWidth="1.5" />
          <circle cx="357" cy="630" r="17" fill="#6a4d2b" stroke="#e0b970" strokeWidth="2" />
          <circle cx="357" cy="630" r="13" fill="#c9a35e" stroke="#362718" strokeWidth="1.5" />
          <path d="M265 616L274 611M303 615L312 610M340 614L349 609" fill="none" stroke="#f1d39a" strokeWidth="1.4" opacity="0.6" />
        </g>
        <g fill="#2b2118" fontSize="15" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif">
          <text x="283" y="637" fontFamily="KaiTi, STKaiti, serif">{drawerOpen ? "1" : "4"}</text>
          <text x="320" y="636" fontFamily="KaiTi, STKaiti, serif">{drawerOpen ? "1" : "2"}</text>
          <text x="357" y="635" fontFamily="KaiTi, STKaiti, serif">{drawerOpen ? "7" : "9"}</text>
        </g>
        <circle cx="264" cy="650" r="2.2" fill="#e0bd7b" /><circle cx="376" cy="648" r="2.2" fill="#e0bd7b" />
        <path d="M180 541 Q190 600 182 666" fill="none" stroke="#33251b" strokeWidth="2" opacity="0.7" />
      </g>
      <path d="M333 698 L468 689 L474 770 L329 783 Z" fill="#3e2e24" stroke="#071214" strokeWidth="3.5" filter="url(#ink-rough)" />
      <path d="M174 696 L326 694 L330 771 L169 775 Z" fill="#423126" stroke="#071214" strokeWidth="3.5" filter="url(#ink-rough)" />
      <path d="M199 711H299M200 750H298M355 710H449M354 748H446" fill="none" stroke="#977b55" strokeWidth="1.3" opacity="0.38" />
      <g fill="#b28c52" stroke="#241a12" strokeWidth="1.6">
        <path d="M232 731 Q251 743 270 730" fill="none" stroke="#b28c52" strokeWidth="3.2" />
        <circle cx="232" cy="730" r="2.6" /><circle cx="270" cy="730" r="2.6" />
        <path d="M382 729 Q401 741 420 728" fill="none" stroke="#b28c52" strokeWidth="3.2" />
        <circle cx="382" cy="728" r="2.6" /><circle cx="420" cy="728" r="2.6" />
      </g>
      <path d="M142 797 L495 783 L505 807 L137 823 Z" fill="#23332f" stroke="#061012" strokeWidth="4.5" filter="url(#ink-rough)" />
      <path d="M151 801 L489 788" fill="none" stroke="#6b7d69" strokeWidth="1.5" opacity="0.42" />
      <path d="M155 812 L496 800" fill="none" stroke="#061214" strokeWidth="3" opacity="0.8" />

      {/* 柜顶的卷宗、报纸和封蜡瓶 */}
      <g filter="url(#ink-soft)">
        <path d="M210 129 Q250 114 300 121 L339 108 Q357 110 353 127 L240 142 Z" fill="#b8a078" stroke="#0b1617" strokeWidth="3" />
        <path d="M220 131 Q266 124 305 126 M313 117 Q331 114 345 118" fill="none" stroke="#665840" strokeWidth="1.4" opacity="0.7" />
        <path d="M278 136 L311 108 L321 120 L296 148 Z" fill="#23414d" stroke="#0b1617" strokeWidth="3" />
        <path d="M287 134 L310 115 L316 121 L295 143Z" fill="#c3ad84" opacity="0.72" />
        <rect x="362" y="97" width="92" height="26" rx="2" fill="#6d4a36" stroke="#0b1617" strokeWidth="3" />
        <rect x="366" y="92" width="84" height="26" rx="2" fill="#3d5548" stroke="#0b1617" strokeWidth="3" />
        <rect x="371" y="87" width="76" height="25" rx="2" fill="#8e4a3d" stroke="#0b1617" strokeWidth="3" />
        <path d="M382 96H436M384 103H430" fill="none" stroke="#d2b888" strokeWidth="2" opacity="0.55" />
        <path d="M433 125 L439 87 L456 86 L462 124 Z" fill="#213b3d" stroke="#0a1415" strokeWidth="3" />
        <rect x="443" y="74" width="10" height="14" fill="#a9854e" stroke="#0a1415" strokeWidth="2" />
        <path d="M435 111 L460 110" fill="none" stroke="#bca37a" strokeWidth="5" opacity="0.72" />
        <path d="M230 142 Q260 137 291 139" fill="none" stroke="#857354" strokeWidth="1.2" opacity="0.7" />
      </g>
      <path d="M154 158 Q318 145 500 148" fill="none" stroke="#7f998b" strokeWidth="1.3" opacity="0.24" />

      {/* 登记簿长桌与桌下暗影 */}
      <ellipse cx="792" cy="884" rx="292" ry="46" fill="#020a0c" opacity="0.6" />
      <path d="M584 648 L612 648 L615 880 L583 894 Z" fill="#2c211b" stroke="#061012" strokeWidth="4.5" filter="url(#ink-rough)" />
      <path d="M972 632 L1003 628 L1001 872 L973 879 Z" fill="#31231c" stroke="#061012" strokeWidth="4.5" filter="url(#ink-rough)" />
      <path d="M598 681 L1009 657 L1003 820 L578 844 Z" fill="#382a22" stroke="#071214" strokeWidth="5" filter="url(#ink-rough)" />
      <path d="M585 599 L999 579 L1020 649 L554 670 Z" fill="url(#archiveTableTop)" stroke="#071214" strokeWidth="5" filter="url(#ink-rough)" />
      <path d="M554 670 L1020 649 L1015 670 L560 693 Z" fill="#33251d" stroke="#071214" strokeWidth="4" />
      <path d="M598 603 L986 586 L997 624 L581 646 Z" fill="#8c6c4a" opacity="0.22" />
      <g fill="none" stroke="#3d2c21" strokeWidth="1.5" opacity="0.68">
        <path d="M584 617 Q692 607 798 607 T989 595 M581 631 Q744 616 895 617 M572 656 Q754 643 998 632" />
        <path d="M661 606Q674 619 663 636M812 596Q798 611 820 624M921 590Q936 604 927 622" />
      </g>
      <path d="M594 697 L993 676 L990 785 L596 810 Z" fill="none" stroke="#887052" strokeWidth="1.8" opacity="0.46" />
      <path d="M622 713 L776 705 L778 772 L623 783 Z M808 703 L965 696 L963 765 L809 774 Z" fill="none" stroke="#17211e" strokeWidth="2.4" />
      <path d="M632 721 L767 714 M634 727 L760 721 M817 711 L956 704" fill="none" stroke="#8e7251" strokeWidth="1.2" opacity="0.38" />
      <path d="M861 707 L900 705 L900 731 Q883 744 860 732 Z" fill="none" stroke="#8e7251" strokeWidth="1.8" opacity="0.5" />
      <circle cx="879" cy="720" r="4" fill="#b18b52" stroke="#241a12" strokeWidth="2" />
      <path d="M586 842 L616 866 L614 884 L586 890 Z M972 820 L1001 827 L999 871 L974 877 Z" fill="#0b1616" opacity="0.7" />

      {/* 桌面灯光与摊开的登记簿 */}
      <circle cx="946" cy="518" r="198" fill="url(#lamp-glow)" opacity="0.42" />
      <path d="M898 512 L980 512 L916 692 L608 700 Z" fill="#ffdc96" opacity="0.11" />
      <path d="M638 591 L844 580 L856 678 L632 695 Z" fill="#061113" opacity="0.45" />
      <path d="M633 583 Q742 569 848 581 L843 683 Q742 694 626 693 Z" fill="#1e2622" stroke="#061012" strokeWidth="4.5" filter="url(#ink-rough)" />
      <path d="M642 586 Q739 574 839 584 L833 680 Q738 688 635 686 Z" fill="#9b805a" opacity="0.8" />
      <path d="M646 589 Q743 578 837 587 L831 677 Q739 685 639 683 Z" fill="#ddc79f" />
      <path d="M739 581 Q748 628 737 685" fill="none" stroke="#463727" strokeWidth="5" />
      <path d="M741 584 Q749 630 740 682" fill="none" stroke="#c4aa7e" strokeWidth="2.2" opacity="0.8" />
      <path d="M646 589 Q692 582 738 583 L735 684 Q694 682 639 683 Z" fill="#d6be95" />
      <path d="M742 583 Q788 582 836 588 L831 676 Q786 682 740 684 Z" fill="#e2cda6" />
      <path d="M650 594 Q694 588 732 588" fill="none" stroke="#f4e3bd" strokeWidth="1.4" opacity="0.6" />
      <path d="M748 588 Q789 587 830 593" fill="none" stroke="#f5e7c6" strokeWidth="1.4" opacity="0.56" />
      <g fill="none" stroke="#68573f" strokeWidth="1" opacity="0.62">
        <path d="M655 609H727M655 620H727M656 631H728M654 642H727M655 653H728M656 664H726" />
        <path d="M752 610H822M752 621H822M753 632H821M751 643H822M752 654H821M753 665H820" />
      </g>
      <text x="659" y="605" fill="#3b3024" fontSize="11" fontFamily="KaiTi, STKaiti, serif">十一月七日　登记</text>
      <text x="754" y="606" fill="#3b3024" fontSize="11" fontFamily="KaiTi, STKaiti, serif">值夜卷宗</text>
      <g fill="none" stroke="#304048" strokeWidth="1.7" strokeLinecap="round" opacity="0.86">
        <path d="M657 614q8-6 17 0t17 0M664 625q9-5 18 0t19-1M657 636q10-5 20 0t21-1M656 647q12-6 23 0t19-1M658 658q9-4 18 0t20-1" />
        <path d="M759 615q9-5 18 0t18 0M766 626q8-5 18 0t17-1M759 637q10-5 20 0t21-1M758 648q12-6 23 0t18-1M760 659q9-4 18 0t20 0" />
        <path d="M792 612l15 3-2 10-15-3Z M765 664l5 11M815 620l7-1M802 648l9 2" strokeWidth="1.2" />
      </g>
      <path d="M721 589 L727 590 L714 675 L707 673 Z" fill="#758d84" opacity="0.62" />
      <path d="M786 605 L823 603 L823 623 L789 624 Z" fill="#ba5b4b" opacity="0.78" />
      <path d="M790 607L820 605L820 619L792 621Z" fill="none" stroke="#e4b089" strokeWidth="1.2" strokeDasharray="3 2" opacity="0.65" />
      <path d="M647 690 Q744 684 843 678 L845 687 Q744 693 645 698 Z" fill="#bda47c" stroke="#34291f" strokeWidth="1.8" />
      <path d="M636 696 Q744 686 850 681" fill="none" stroke="#091416" strokeWidth="2" opacity="0.58" />
      <path d="M707 686 L735 686 L733 692 L705 693 Z" fill="#7a4d37" />
      <path d="M653 583 Q678 568 699 581 M798 579 Q820 569 838 581" fill="none" stroke="#dbc59d" strokeWidth="2" opacity="0.7" />

      {/* 蓝色硬壳副本、钢笔与绿罩台灯 */}
      <g transform="rotate(7 882 628)">
        <path d="M842 583 L937 588 L940 679 L846 682 Z" fill="#061113" opacity="0.45" />
        <path d="M837 580 L930 581 L935 678 L840 681 Z" fill="#243f52" stroke="#061113" strokeWidth="4" filter="url(#ink-rough)" />
        <path d="M843 587 L862 587 L864 671 L847 673 Z" fill="#172f3f" />
        <path d="M925 588 L910 589 L911 628 L931 641 Z" fill="#bca57d" opacity="0.89" />
        <rect x="873" y="598" width="40" height="25" rx="1" fill="#c8b38c" opacity="0.9" />
        <text x="893" y="615" textAnchor="middle" fill="#2d302b" fontSize="14" letterSpacing="2" fontFamily="KaiTi, STKaiti, serif">副本</text>
        <path d="M873 636H920M872 643H914M872 650H905" fill="none" stroke="#a2b8b8" strokeWidth="1.2" opacity="0.4" />
        <path d="M842 632 Q884 620 929 636" fill="none" stroke="#d1b05e" strokeWidth="3.2" opacity="0.86" />
        <circle cx="927" cy="633" r="5" fill="#b79152" stroke="#1f1b13" strokeWidth="1.8" />
      </g>
      <path d="M648 676 L686 648 L691 652 L654 681 Z" fill="#1d2d2c" stroke="#071214" strokeWidth="1.8" />
      <path d="M686 648 L696 642 L694 651 Z" fill="#c89e58" />
      <path d="M661 674 L665 669" fill="none" stroke="#b99358" strokeWidth="2" />
      <g filter="url(#ink-rough)">
        <path d="M918 597 L959 595 L966 603 L914 605 Z" fill="#0b1617" opacity="0.42" />
        <ellipse cx="941" cy="592" rx="46" ry="13" fill="#55432c" stroke="#071214" strokeWidth="4" />
        <ellipse cx="940" cy="587" rx="37" ry="9" fill="#89704a" />
        <path d="M941 586 Q929 554 936 520 L943 520 Q937 554 947 585 Z" fill="#9f7b45" stroke="#071214" strokeWidth="3" />
        <path d="M937 520 Q938 546 944 568" fill="none" stroke="#e0ba73" strokeWidth="2" opacity="0.72" />
        <path d="M884 508 Q892 450 947 448 Q994 451 1006 507 Q954 521 884 508 Z" fill="#2d5142" stroke="#061113" strokeWidth="5" />
        <path d="M897 493 Q911 461 949 455 Q938 477 929 501 Q908 504 897 493 Z" fill="#6e8e72" opacity="0.52" />
        <path d="M887 508 Q951 523 1004 507 L995 519 Q946 530 896 519 Z" fill="#172923" />
        <path d="M887 509 Q947 523 1004 507" fill="none" stroke="#d7a958" strokeWidth="4.5" />
        <ellipse cx="943" cy="512" rx="43" ry="7" fill="#ffe0a0" opacity="0.86" />
        <path d="M982 514 L984 532" fill="none" stroke="#c8a263" strokeWidth="2" />
        <circle cx="984" cy="535" r="3.5" fill="#dcb66d" stroke="#1c1812" strokeWidth="1.5" />
      </g>
      <path d="M939 528 L939 535" fill="none" stroke="#b7a581" strokeWidth="2" opacity="0.5" />
      <circle cx="943" cy="532" r="90" fill="url(#lamp-glow)" opacity="0.27" />

      {/* 抽屉打开且陈老师尚未松口时，灯影里的半身人影 */}
      {chenVisible && (
        <g>
          <path d="M1022 778 Q1060 741 1124 746 Q1194 748 1232 784 L1224 848 Q1128 867 1032 847 Z" fill="#030d0f" opacity="0.45" />
          <ellipse cx="1127" cy="740" rx="131" ry="38" fill="#041012" opacity="0.42" />
          <path d="M1048 486 Q1071 454 1111 447 L1155 449 Q1195 462 1221 495 L1214 704 Q1208 750 1178 768 L1072 763 Q1046 732 1043 676 Z" fill="#142a2e" stroke="#061114" strokeWidth="5" filter="url(#ink-rough)" />
          <path d="M1049 487 Q1079 459 1109 454 L1100 577 L1066 751 L1072 763 Q1046 732 1043 676 Z" fill="#20383a" opacity="0.78" />
          <path d="M1154 453 Q1192 462 1221 495 L1214 704 Q1207 749 1178 768 L1152 764 L1167 553 Z" fill="#0b1f24" opacity="0.76" />
          <path d="M1114 454 L1101 494 L1115 514 L1090 557 L1103 677 L1088 750 L1132 766 L1162 644 L1160 542 L1144 507 L1151 455 Z" fill="#304c4b" opacity="0.62" />
          <path d="M1107 453 L1137 479 L1155 452 L1165 470 L1139 499 L1114 484 L1098 464 Z" fill="#b7b399" />
          <path d="M1125 469 L1148 466 L1143 498 L1137 524 L1125 497 Z" fill="#1a282a" stroke="#081416" strokeWidth="2" />
          <path d="M1052 478 Q1084 453 1111 447 M1157 449 Q1190 460 1221 495" fill="none" stroke="#7a968c" strokeWidth="1.8" opacity="0.42" />
          <path d="M1066 505 Q1051 548 1044 603 Q1040 636 1062 657 L1080 657 L1087 623 L1072 602 L1086 534 Z" fill="#1d3537" stroke="#071316" strokeWidth="3.2" filter="url(#ink-soft)" />
          <path d="M1065 654 Q1072 636 1090 640 L1104 662 Q1093 675 1074 671 Z" fill="#a28d70" stroke="#15201f" strokeWidth="2.2" />
          <path d="M1072 659 L1084 648 M1076 666 L1090 653 M1082 669 L1095 661" fill="none" stroke="#5a5042" strokeWidth="1.5" />
          <path d="M1112 679 Q1127 686 1141 678 M1110 703 Q1125 708 1137 702" fill="none" stroke="#07161a" strokeWidth="2.4" opacity="0.72" />
          <g fill="#b08f54" stroke="#1c1a13" strokeWidth="1.7">
            <circle cx="1138" cy="557" r="5.5" />
            <circle cx="1135" cy="614" r="5.5" />
            <circle cx="1130" cy="671" r="5.5" />
          </g>
          <path d="M1112 434 L1143 435 L1140 471 Q1128 482 1111 470 Z" fill="#8c7c64" stroke="#0a1617" strokeWidth="3" />
          <path d="M1087 401 Q1088 366 1120 358 Q1156 357 1165 392 Q1168 433 1149 459 Q1132 481 1109 468 Q1084 452 1081 420 Z" fill="#a99375" stroke="#081416" strokeWidth="4" filter="url(#ink-soft)" />
          <path d="M1109 366 Q1137 356 1158 374 Q1168 391 1162 418 Q1130 421 1113 401 Q1097 410 1087 430 Q1080 396 1098 373 Z" fill="#243133" stroke="#091517" strokeWidth="2.3" />
          <path d="M1104 365 Q1126 356 1150 369 M1096 380 Q1120 366 1157 384" fill="none" stroke="#66736a" strokeWidth="1.6" opacity="0.52" />
          <path d="M1150 408 Q1164 400 1165 418 Q1163 435 1152 437" fill="#968366" stroke="#172120" strokeWidth="2.2" />
          <path d="M1093 398 Q1098 391 1110 393 M1120 393 Q1131 389 1142 395" fill="none" stroke="#30332e" strokeWidth="2.5" />
          <path d="M1117 397 L1119 425 L1110 428" fill="none" stroke="#5b5142" strokeWidth="2.2" />
          <path d="M1103 444 Q1117 439 1132 443" fill="none" stroke="#5a463d" strokeWidth="2" />
          <path d="M1116 443 Q1122 441 1130 444" fill="none" stroke="#754a3e" strokeWidth="1.4" opacity="0.6" />
          <g fill="none" stroke="#c9a260" strokeWidth="2.2">
            <ellipse cx="1104" cy="404" rx="15" ry="11" fill="#e6ad5c" fillOpacity="0.13" />
            <ellipse cx="1136" cy="405" rx="15" ry="11" fill="#e6ad5c" fillOpacity="0.11" />
            <path d="M1119 403 Q1126 400 1122 404M1089 400 L1091 409M1151 400 L1154 407" />
          </g>
          <path d="M1090 401 L1106 395 M1125 397 L1139 392" fill="none" stroke="#ffe0a0" strokeWidth="2.5" opacity="0.72" />
          <path d="M1078 424 Q1080 464 1103 482 Q1088 462 1089 433 Z" fill="#e6ad5c" opacity="0.27" />
          <path d="M1082 405 Q1091 369 1122 360" fill="none" stroke="#ddbb84" strokeWidth="1.7" opacity="0.42" />
          <path d="M1187 468 Q1207 483 1219 511" fill="none" stroke="#d2a45f" strokeWidth="2" opacity="0.34" />
        </g>
      )}

      {/* 灯影下的旧木盒与黄铜摆锤 */}
      <ellipse cx="1310" cy="822" rx="151" ry="32" fill="#020a0c" opacity="0.62" />
      <g filter="url(#ink-rough)">
        <path d="M1197 664 L1216 614 Q1221 604 1236 602 L1402 592 Q1419 592 1425 610 L1435 665 Z" fill="#5c4d3a" stroke="#071315" strokeWidth="5" />
        <path d="M1222 611 L1404 601 L1390 628 L1206 648 Z" fill="#877055" opacity="0.48" />
        <path d="M1210 648 L1430 640 L1439 683 L1195 702 Z" fill="#121d1b" stroke="#071315" strokeWidth="4" />
        <path d="M1195 692 L1432 676 L1421 814 L1201 825 Z" fill="#624832" stroke="#071315" strokeWidth="5" />
        <path d="M1192 698 L1432 681 L1430 705 L1191 722 Z" fill="#866746" stroke="#071315" strokeWidth="3" />
        <path d="M1198 704 Q1308 704 1425 689" fill="none" stroke="#c19e6d" strokeWidth="1.8" opacity="0.5" />
        <path d="M1421 687 L1436 682 L1428 799 L1418 812 Z" fill="#332a23" stroke="#071315" strokeWidth="3.5" />
        <path d="M1216 732 L1210 813 M1379 717 L1382 803 M1248 731 Q1268 736 1262 809 M1332 720 Q1313 758 1327 808" fill="none" stroke="#2e251e" strokeWidth="2" opacity="0.6" />
        <path d="M1238 756 Q1272 735 1306 765 Q1292 790 1261 791 Q1233 784 1238 756 Z" fill="#3c5a53" opacity="0.46" />
        <path d="M1353 765 Q1383 750 1400 774 Q1374 793 1349 786 Z" fill="#8f463b" opacity="0.48" />
        <path d="M1220 725 L1422 712 L1420 724 L1220 738 Z" fill="#30433f" opacity="0.82" />
      </g>
      <g fill="#223237" stroke="#071315" strokeWidth="3">
        <path d="M1200 700 L1224 698 L1216 819 L1200 824 Z" />
        <path d="M1396 690 L1426 685 L1418 807 L1394 813 Z" />
        <path d="M1244 706 L1430 680 L1430 692 L1244 718 Z" />
      </g>
      <g fill="#8c9e94" opacity="0.58">
        <circle cx="1211" cy="718" r="2.5" /><circle cx="1210" cy="740" r="2.5" /><circle cx="1208" cy="765" r="2.5" /><circle cx="1207" cy="790" r="2.5" />
        <circle cx="1411" cy="704" r="2.5" /><circle cx="1409" cy="727" r="2.5" /><circle cx="1408" cy="750" r="2.5" /><circle cx="1406" cy="775" r="2.5" />
      </g>
      {!pendulumTaken ? (
        <g>
          <ellipse cx="1312" cy="745" rx="54" ry="17" fill="#020809" opacity="0.58" />
          <g filter="url(#ink-soft)">
            <path d="M1268 661 L1306 713 L1314 708 L1277 656 Z" fill="#b68b49" stroke="#1b1710" strokeWidth="3.5" />
            <path d="M1270 661 L1308 708" fill="none" stroke="#efd18c" strokeWidth="2" opacity="0.69" />
            <circle cx="1266" cy="655" r="10" fill="none" stroke="#241c12" strokeWidth="6" />
            <circle cx="1266" cy="655" r="10" fill="none" stroke="#c79a50" strokeWidth="3" />
            <circle cx="1320" cy="725" r="39" fill="#b58946" stroke="#17150f" strokeWidth="5" />
            <circle cx="1320" cy="725" r="31" fill="#c89c54" stroke="#6b4d27" strokeWidth="2" />
            <circle cx="1320" cy="725" r="23" fill="none" stroke="#7c5c31" strokeWidth="1.8" />
            <path d="M1291 704 Q1304 685 1333 691" fill="none" stroke="#f2d491" strokeWidth="3" opacity="0.68" />
            <path d="M1335 761 Q1304 778 1284 747" fill="none" stroke="#624624" strokeWidth="3" opacity="0.54" />
            <circle cx="1320" cy="725" r="5" fill="#7c5e34" stroke="#2e2114" strokeWidth="2" />
          </g>
          <text x="1320" y="741" textAnchor="middle" fill="#3c2e1b" fontSize="12" letterSpacing="2" fontFamily="KaiTi, STKaiti, serif">丙辰</text>
          <path d="M1299 733L1338 729 M1305 747L1334 745" fill="none" stroke="#ead08d" strokeWidth="1.5" opacity="0.48" />
        </g>
      ) : (
        <g>
          <ellipse cx="1312" cy="742" rx="47" ry="21" fill="#0a1212" opacity="0.74" />
          <ellipse cx="1312" cy="742" rx="37" ry="18" fill="none" stroke="#8e8065" strokeWidth="2" strokeDasharray="4 5" opacity="0.58" />
          <path d="M1289 709L1294 716M1332 702L1335 711M1343 749L1351 751M1279 733L1288 736M1312 720L1315 726" fill="none" stroke="#b9a37a" strokeWidth="1.5" opacity="0.45" />
          <circle cx="1304" cy="704" r="2" fill="#c7b58c" opacity="0.55" />
          <path d="M1284 707Q1268 695 1258 706Q1273 714 1284 707Z" fill="none" stroke="#a78e60" strokeWidth="1.5" opacity="0.42" />
        </g>
      )}
      <path d="M1304 783 Q1304 763 1321 765 Q1338 767 1336 786 Q1334 801 1318 799 Q1306 796 1304 783 Z" fill="#2a2921" stroke="#061012" strokeWidth="3" />
      <path d="M1319 782 L1315 790 L1323 793" fill="none" stroke="#c69d59" strokeWidth="2" />
      <path d="M1203 822 L1420 809 L1422 820 L1202 832 Z" fill="#081315" opacity="0.8" />
      <path d="M1223 827 Q1312 839 1420 817" fill="none" stroke="#73a19d" strokeWidth="2.5" opacity="0.34" />
      <path d="M1184 833 Q1306 856 1444 833" fill="none" stroke="#0a1c20" strokeWidth="4" opacity="0.52" />

      {/* 散落纸页、桌边和柜脚的细碎物件 */}
      <g>
        <path d="M649 887 L717 868 L744 903 L675 930 Z" fill="#bca57e" stroke="#071316" strokeWidth="2.5" filter="url(#ink-small)" />
        <path d="M661 891 L715 877 M670 901 L724 887 M682 911 L726 898" fill="none" stroke="#6d604b" strokeWidth="1.4" opacity="0.72" />
        <path d="M711 870 L718 865 L723 875 Z" fill="#d8c39d" />
        <path d="M1034 873 L1106 854 L1126 891 L1055 917 Z" fill="#c9b38a" stroke="#071316" strokeWidth="2.5" filter="url(#ink-small)" />
        <path d="M1047 879 L1104 864 M1055 891 L1112 875 M1066 903 L1108 890" fill="none" stroke="#796950" strokeWidth="1.3" opacity="0.66" />
        <path d="M496 917 L552 899 L570 915 L513 936 Z" fill="#9f8d6c" stroke="#071316" strokeWidth="2" filter="url(#ink-small)" />
      </g>
      <g fill="none" stroke="#bfa87d" strokeWidth="1.4" opacity="0.5">
        <path d="M573 861L603 851L614 862L586 869M563 878L580 884M1012 925L1042 916M1038 936L1056 930" />
      </g>
      <g fill="#c9b58c" opacity="0.55">
        <circle cx="742" cy="357" r="1.6" /><circle cx="766" cy="391" r="1.1" /><circle cx="699" cy="331" r="1.2" />
        <circle cx="872" cy="344" r="1.5" /><circle cx="925" cy="418" r="1.2" /><circle cx="1004" cy="372" r="1.4" />
        <circle cx="616" cy="408" r="1.2" /><circle cx="868" cy="514" r="1.5" /><circle cx="1160" cy="593" r="1.2" />
      </g>
      <path d="M0 0H1600V1000H0Z" fill="url(#wet-sheen)" opacity="0.12" pointerEvents="none" />
      <rect x="0" y="0" width="1600" height="1000" fill="url(#paper-fibers)" opacity="0.7" pointerEvents="none" />
      <path d="M43 51 Q124 67 162 46 M1335 74 Q1410 102 1488 84 M201 942 Q298 916 382 941 M1182 957 Q1376 933 1561 963" fill="none" stroke="#e7d7b8" strokeWidth="1.1" opacity="0.09" pointerEvents="none" />
      <rect x="0" y="0" width="1600" height="1000" fill="url(#vignette)" pointerEvents="none" />
    </svg>
  );
}
