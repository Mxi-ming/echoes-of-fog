import type { SceneArtProps } from "./types";

const BASEMENT_CHAIN_SWAY = [0, 2, 5, 8, 11, 13, 14, 14, 13, 11, 8, 6, 4, 5, 9, 15, 22];

export function BasementScene({ phase: _phase, flags }: SceneArtProps) {
  const powerOn = Boolean(flags.basement_power);
  const chainPulled = Boolean(flags.chain_pulled);
  const workbenchSearched = Boolean(flags.workbench_searched);
  const waterY = powerOn ? 860 : 736;
  const wallFill = powerOn ? "#38564e" : "#17373e";
  const ribFill = powerOn ? "#536250" : "#2c474c";
  const pipeFill = powerOn ? "#526357" : "#304e55";
  const doorFill = powerOn ? "#3d5a54" : "#224348";
  const boxFill = powerOn ? "#526960" : "#304f54";
  const metalBright = powerOn ? "#a6b19d" : "#8db2b2";
  const coldLine = powerOn ? "#d2d5b0" : "#9ecbc7";

  const chainLinks = BASEMENT_CHAIN_SWAY.map((offset, index) => ({
    x: chainPulled ? 996 + index * 0.3 : 986 + offset,
    y: 174 + index * 18.7,
    angle: chainPulled
      ? index % 2 === 0
        ? 1
        : 89
      : index % 2 === 0
        ? -7 + offset * 0.35
        : 83 + offset * 0.35,
  }));
  const chainEnd = chainLinks[chainLinks.length - 1];

  return (
    <svg
      className="scene-svg"
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="basementWallWash" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={powerOn ? "#172d2a" : "#081b22"} />
          <stop offset="0.48" stopColor={wallFill} />
          <stop offset="1" stopColor={powerOn ? "#203b37" : "#0d262e"} />
        </linearGradient>
        <linearGradient id="basementExitShade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1a3840" />
          <stop offset="0.55" stopColor="#0d242d" />
          <stop offset="1" stopColor="#07161d" />
        </linearGradient>
        <linearGradient id="basementWaterDark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1d4651" stopOpacity="0.94" />
          <stop offset="0.34" stopColor="#0e2d38" stopOpacity="0.98" />
          <stop offset="1" stopColor="#05151d" />
        </linearGradient>
        <linearGradient id="basementWaterLit" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4e5d54" stopOpacity="0.92" />
          <stop offset="0.32" stopColor="#233e40" stopOpacity="0.98" />
          <stop offset="1" stopColor="#0b1d22" />
        </linearGradient>
        <linearGradient id="basementTorchBeam" x1="46" y1="928" x2="1110" y2="132" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffe0a0" stopOpacity="0.62" />
          <stop offset="0.38" stopColor="#e6ad5c" stopOpacity="0.36" />
          <stop offset="0.76" stopColor="#d99b55" stopOpacity="0.19" />
          <stop offset="1" stopColor="#e6ad5c" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="basementLampCone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe0a0" stopOpacity="0.42" />
          <stop offset="0.5" stopColor="#e6ad5c" stopOpacity="0.14" />
          <stop offset="1" stopColor="#e6ad5c" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="basementTint" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#061722" stopOpacity="0.24" />
          <stop offset="0.55" stopColor="#061722" stopOpacity="0.12" />
          <stop offset="1" stopColor="#020b12" stopOpacity="0.45" />
        </linearGradient>
        <radialGradient id="basementExitLight" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#a9d8d1" stopOpacity="0.42" />
          <stop offset="0.5" stopColor="#4f858b" stopOpacity="0.16" />
          <stop offset="1" stopColor="#345f66" stopOpacity="0" />
        </radialGradient>
        <pattern id="basementBricks" width="112" height="52" patternUnits="userSpaceOnUse">
          <rect width="112" height="52" fill="#527065" fillOpacity="0.04" />
          <path d="M0 0H112M0 26H112M0 0V26M56 0V26M28 26V52M84 26V52" fill="none" stroke="#06161b" strokeWidth="2.2" opacity="0.46" />
          <path d="M1 3H111M1 29H111M2 0V25M30 27V51M58 0V25M86 27V51" fill="none" stroke="#89a397" strokeWidth="1" opacity="0.13" />
          <rect x="58" y="2" width="51" height="22" fill="#7f9c8c" opacity="0.045" />
          <rect x="2" y="28" width="24" height="22" fill="#041317" opacity="0.1" />
          <rect x="86" y="28" width="24" height="22" fill="#7b9688" opacity="0.055" />
        </pattern>
        <clipPath id="basementCrateClip">
          <path d="M286 671 L524 658 L530 815 L294 829 Z" />
        </clipPath>
        <clipPath id="basementWaterClipOff">
          <path d="M0 736 Q96 728 196 734 T402 736 T612 729 T830 736 T1044 732 T1272 737 T1440 731 T1600 735 L1600 1000 L0 1000 Z" />
        </clipPath>
        <clipPath id="basementWaterClipOn">
          <path d="M0 860 Q100 852 202 858 T420 860 T630 854 T854 860 T1076 853 T1290 860 T1480 855 T1600 859 L1600 1000 L0 1000 Z" />
        </clipPath>
      </defs>

      {/* 底色与低拱砖顶结构 */}
      <rect width="1600" height="1000" fill="#061318" />
      <path d="M0 270 Q800 -82 1600 270 L1600 780 L0 780 Z" fill="#08191f" />
      <path d="M0 268 Q800 -74 1600 268 L1600 774 L0 774 Z" fill="url(#basementWallWash)" />
      <path d="M0 270 Q800 -82 1600 270" fill="none" stroke="#051013" strokeWidth="52" />
      <path d="M0 278 Q800 -72 1600 278" fill="none" stroke={ribFill} strokeWidth="31" filter="url(#ink-rough)" />
      <path d="M0 278 Q800 -72 1600 278" fill="none" stroke={powerOn ? "#8b967b" : "#66838a"} strokeWidth="2.5" opacity="0.45" />
      <path d="M22 290 Q800 -54 1578 290" fill="none" stroke="#07181b" strokeWidth="3.5" opacity="0.78" />
      <path d="M176 302 Q800 -24 1424 302" fill="none" stroke="#061418" strokeWidth="25" opacity="0.72" />
      <path d="M178 299 Q800 -24 1422 299" fill="none" stroke={ribFill} strokeWidth="15" opacity="0.88" filter="url(#ink-soft)" />
      <path d="M230 304 Q800 9 1370 304" fill="none" stroke={ribFill} strokeWidth="4" opacity="0.42" />
      <g fill="none" stroke="#061519" strokeWidth="2.6" opacity="0.48">
        <path d="M50 271 Q800 -25 1550 271" />
        <path d="M106 272 Q800 2 1494 272" />
        <path d="M162 274 Q800 27 1438 274" />
        <path d="M216 277 Q800 51 1384 277" />
        <path d="M270 281 Q800 73 1330 281" />
        <path d="M322 286 Q800 95 1278 286" />
      </g>
      <g fill="none" stroke="#041116" strokeWidth="3.5" opacity="0.72">
        <path d="M230 266L215 282M310 246L294 264M398 226L380 247M488 210L470 232M586 197L568 220M688 188L671 211M792 185L776 208M898 188L882 211M1000 197L984 220M1102 212L1086 234M1194 228L1178 251M1286 248L1270 267M1374 266L1360 283" />
      </g>
      <path d="M154 294 L1450 294 L1470 772 L160 770 Z" fill="url(#basementBricks)" opacity="0.9" />
      <path d="M0 294 L160 294 L160 780 L0 780 Z" fill="#07181c" opacity="0.46" />
      <path d="M1460 294 L1600 294 L1600 780 L1460 780 Z" fill="#07181c" opacity="0.46" />
      <path d="M286 508 Q322 464 374 490 Q362 548 376 592 Q348 627 300 610 Q282 558 286 508 Z" fill="#102d32" opacity="0.6" />
      <path d="M1048 476 Q1110 445 1142 492 Q1168 548 1128 612 Q1084 652 1048 616 Q1088 552 1048 476 Z" fill="#0c282e" opacity="0.5" />
      <path d="M930 534 Q970 520 988 554 Q1006 596 954 642 Q914 612 924 570 Z" fill="#688b80" opacity="0.16" />
      <path d="M532 346 Q572 328 610 344 M1374 400 Q1410 392 1434 414 M396 664 Q420 650 442 660 M1140 330 Q1168 318 1190 330" fill="none" stroke="#8caaa0" strokeWidth="1.5" opacity="0.26" />
      <path d="M322 342 L360 330 L352 348 L374 358 L348 362 L338 378 L328 360 L308 357 Z" fill="#779183" opacity="0.18" />
      <path d="M988 606 L1014 600 L1004 620 L1020 630 L996 634 L986 654 L976 634 L958 625 L978 614 Z" fill="#7b9388" opacity="0.16" />

      {/* 顶部管道、锈斑与滴水 */}
      <g filter="url(#ink-rough)">
        <path d="M340 94 L1336 94" fill="none" stroke="#071417" strokeWidth="20" />
        <path d="M340 93 L1336 93" fill="none" stroke={pipeFill} strokeWidth="13" />
        <path d="M348 89 L1330 89" fill="none" stroke="#a2b29e" strokeWidth="2" opacity="0.38" />
        <path d="M292 118 Q300 132 320 133 L1554 133" fill="none" stroke="#051115" strokeWidth="36" />
        <path d="M294 120 Q300 132 320 132 L1554 132" fill="none" stroke={pipeFill} strokeWidth="26" />
        <path d="M310 124 L1552 124" fill="none" stroke="#b0bca6" strokeWidth="2.5" opacity="0.36" />
        <path d="M310 139 L1552 139" fill="none" stroke="#08171b" strokeWidth="4" opacity="0.64" />
        <path d="M429 109 L444 109 L444 158 L429 158 Z M752 108 L768 108 L768 159 L752 159 Z M1098 108 L1115 108 L1115 159 L1098 159 Z M1388 108 L1405 108 L1405 158 L1388 158 Z" fill="#07181c" stroke="#061215" strokeWidth="3" />
        <path d="M340 158 L1552 158" fill="none" stroke="#0d262b" strokeWidth="7" opacity="0.72" />
        <path d="M1546 132 Q1552 150 1552 178 L1552 634" fill="none" stroke="#051115" strokeWidth="35" />
        <path d="M1546 134 Q1552 152 1552 178 L1552 634" fill="none" stroke={pipeFill} strokeWidth="25" />
        <path d="M1540 172 L1540 628" fill="none" stroke="#b1bca6" strokeWidth="2.4" opacity="0.36" />
        <path d="M1528 310 L1576 310 L1576 326 L1528 326 Z M1528 516 L1576 516 L1576 532 L1528 532 Z" fill="#1b3235" stroke="#061215" strokeWidth="3" />
      </g>
      <g opacity="0.78" filter="url(#ink-soft)">
        <path d="M468 119 Q494 113 521 122 Q530 136 505 139 Q473 139 461 129 Z" fill="#7f4038" />
        <path d="M694 127 Q717 118 740 130 Q726 140 703 138 Z" fill="#7f4038" opacity="0.72" />
        <path d="M1136 121 Q1162 117 1184 128 Q1165 137 1140 135 Z" fill="#7f4038" opacity="0.78" />
        <path d="M1284 128 Q1308 123 1339 136 Q1315 141 1290 138 Z" fill="#a25a44" opacity="0.55" />
        <path d="M1537 352 Q1555 365 1561 399 Q1544 395 1537 377 Z" fill="#7f4038" opacity="0.8" />
        <path d="M1549 468 Q1567 482 1566 509 Q1551 505 1547 484 Z" fill="#865044" opacity="0.65" />
      </g>
      <g fill="none" stroke="#06151a" strokeWidth="2" opacity="0.75">
        <path d="M468 134L465 163M716 135L720 160M1154 135L1150 171M1310 136L1317 158M1537 377L1533 430M1547 484L1551 526" />
      </g>
      <g fill="#a8d4d1" opacity={powerOn ? "0.4" : "0.7"}>
        <path d="M460 170 Q466 187 463 201 Q457 189 460 170 Z" />
        <path d="M712 175 Q718 190 714 204 Q708 192 712 175 Z" />
        <path d="M1148 187 Q1153 199 1150 212 Q1144 201 1148 187 Z" />
      </g>
      <g transform="translate(1536 390)" filter="url(#ink-soft)">
        <circle r="27" fill="none" stroke="#061215" strokeWidth="10" />
        <circle r="27" fill="none" stroke="#8a4b3e" strokeWidth="6" />
        <circle r="20" fill="none" stroke="#52372d" strokeWidth="2" />
        <path d="M-25 0H25M0 -25V25M-18 -18L18 18M18 -18L-18 18" fill="none" stroke="#7f4038" strokeWidth="4.5" />
        <circle r="7" fill="#314c4d" stroke="#071416" strokeWidth="3" />
        <path d="M-20 -18 Q-9 -28 7 -27" fill="none" stroke="#c8916c" strokeWidth="2" opacity="0.48" />
      </g>
      <path d="M316 153 Q352 144 388 154 M594 152 Q629 146 662 153 M955 151 Q982 144 1014 151 M1432 149 Q1465 144 1498 151" fill="none" stroke="#071518" strokeWidth="3" opacity="0.7" />

      {/* 拱壁左侧：通往一层的石阶 */}
      <path d="M35 379 Q154 329 270 385 L270 733 L36 743 Z" fill="#07161b" stroke="#041014" strokeWidth="6" filter="url(#ink-rough)" />
      <path d="M45 382 Q154 341 260 388 L260 723 L45 733 Z" fill="#3e544c" opacity="0.65" stroke="#0a1b1f" strokeWidth="4" />
      <path d="M61 395 Q154 361 247 399 L247 725 L62 734 Z" fill="url(#basementExitShade)" stroke="#061318" strokeWidth="5" />
      <path d="M66 397 Q154 366 243 402 L243 430 Q154 398 66 430 Z" fill="#4a6c6a" opacity="0.28" />
      <path d="M75 434 Q109 422 137 434 L137 468 L77 472 Z" fill="#537e80" opacity="0.3" />
      <path d="M91 406 Q106 401 124 404" fill="none" stroke="#a4cfca" strokeWidth="3" opacity="0.44" />
      <g filter="url(#ink-soft)">
        <path d="M74 672 L241 658 L245 704 L74 726 Z" fill="#49615d" stroke="#061317" strokeWidth="4" />
        <path d="M75 672 L241 658 L241 675 L75 690 Z" fill="#7e9488" opacity="0.6" />
        <path d="M78 636 L227 623 L232 660 L76 676 Z" fill="#425b58" stroke="#061317" strokeWidth="4" />
        <path d="M79 636 L227 623 L228 640 L79 654 Z" fill="#7b9288" opacity="0.52" />
        <path d="M82 601 L211 590 L216 626 L80 642 Z" fill="#3b5655" stroke="#061317" strokeWidth="4" />
        <path d="M83 601 L211 590 L212 606 L83 618 Z" fill="#789187" opacity="0.48" />
        <path d="M86 568 L194 558 L199 591 L85 605 Z" fill="#355151" stroke="#061317" strokeWidth="4" />
        <path d="M87 568 L194 558 L195 573 L87 585 Z" fill="#708b83" opacity="0.46" />
        <path d="M91 537 L178 529 L183 558 L89 571 Z" fill="#304b4d" stroke="#061317" strokeWidth="3.5" />
        <path d="M92 537 L178 529 L179 543 L92 552 Z" fill="#6c8983" opacity="0.44" />
        <path d="M98 509 L163 502 L167 528 L96 540 Z" fill="#2b474a" stroke="#061317" strokeWidth="3.5" />
        <path d="M99 509 L163 502 L164 515 L99 523 Z" fill="#688782" opacity="0.4" />
      </g>
      <path d="M104 476 Q113 469 129 469 L158 471 L155 502 L102 506 Z" fill="#142e35" stroke="#061318" strokeWidth="3" />
      <path d="M238 634 L102 424" fill="none" stroke="#061215" strokeWidth="11" />
      <path d="M238 634 L102 424" fill="none" stroke={powerOn ? "#728071" : "#57787a"} strokeWidth="4.5" />
      <path d="M226 613 L226 652 M195 575 L195 614 M163 537 L163 572 M131 499 L131 530 M106 463 L106 492" fill="none" stroke="#061215" strokeWidth="5" />
      <path d="M226 613 L226 650 M195 575 L195 611 M163 537 L163 569" fill="none" stroke="#718886" strokeWidth="1.8" opacity="0.66" />
      <path d="M67 394 Q65 466 69 536 M238 408 Q245 493 242 590" fill="none" stroke="#86b1ac" strokeWidth="1.8" opacity="0.24" />
      <path d="M46 709 L252 693 L266 733 L43 744 Z" fill="#142c31" stroke="#061216" strokeWidth="4" filter="url(#ink-rough)" />
      <path d="M66 388 L68 368 L112 356 L121 377 Z" fill="#324d49" stroke="#061215" strokeWidth="3" />
      <path d="M75 381 Q94 372 110 375" fill="none" stroke="#b0c5b6" strokeWidth="1.6" opacity="0.4" />

      {/* 中央疏散门、门缝冷光与门前台阶 */}
      <path d="M562 405 L878 398 L882 796 L559 808 Z" fill="#041014" opacity="0.45" />
      <path d="M575 389 Q716 375 857 390 L857 781 L575 793 Z" fill="#263b3a" stroke="#051014" strokeWidth="5" filter="url(#ink-rough)" />
      <path d="M589 405 Q715 392 843 406 L843 769 L589 780 Z" fill="#182e32" stroke="#061317" strokeWidth="4" />
      <path d="M600 419 Q715 408 832 421 L832 759 L600 768 Z" fill={doorFill} stroke="#061216" strokeWidth="4.5" filter="url(#ink-rough)" />
      <path d="M609 430 Q715 420 821 431 L820 537 L611 546 Z" fill="#10282c" opacity="0.43" stroke="#122b2e" strokeWidth="2.5" />
      <path d="M611 605 L820 595 L819 702 L613 713 Z" fill="#142d30" opacity="0.4" stroke="#122b2e" strokeWidth="2.5" />
      <path d="M614 727 L823 716 L824 748 L613 757 Z" fill="#5f7064" opacity="0.4" stroke="#0f2427" strokeWidth="2.5" />
      <g fill="none" stroke="#0a1e21" strokeWidth="3" opacity="0.76">
        <path d="M609 444 Q713 432 822 445M815 432 Q823 472 820 516M614 681 Q716 666 822 674M606 731 Q716 720 826 710" />
      </g>
      <g fill="none" stroke="#9eb6a5" strokeWidth="1.4" opacity="0.28">
        <path d="M618 453 Q706 444 796 451M619 463 Q695 455 772 461M620 679 Q715 669 802 675" />
      </g>
      <g filter="url(#ink-soft)" opacity="0.75">
        <path d="M623 478 Q647 470 662 486 Q668 519 641 541 Q616 527 615 502 Z" fill="#7f4038" opacity="0.52" />
        <path d="M775 431 Q805 449 800 490 Q786 487 782 461 Z" fill="#7f4038" opacity="0.5" />
        <path d="M633 705 Q670 694 680 724 Q666 751 639 743 Z" fill="#7f4038" opacity="0.46" />
        <path d="M783 666 Q806 676 809 717 Q788 731 779 697 Z" fill="#8b493c" opacity="0.42" />
      </g>
      <text x="716" y="487" textAnchor="middle" fill="#ccd0b0" opacity="0.56" fontSize="28" letterSpacing="6" fontFamily="KaiTi, STKaiti, serif">疏散门</text>
      <path d="M647 500 Q713 495 783 500" fill="none" stroke="#b5c0a1" strokeWidth="1.5" opacity="0.3" />
      <g filter="url(#ink-soft)">
        <rect x="612" y="561" width="208" height="15" rx="7" fill="#142a2c" stroke="#061216" strokeWidth="4" />
        <rect x="616" y="560" width="200" height="8" rx="4" fill="#91a298" />
        <path d="M627 559 Q621 568 627 578 M806 555 Q812 564 806 574" fill="none" stroke="#b7c1ab" strokeWidth="4" />
        <circle cx="632" cy="568" r="3" fill="#3b4c48" /><circle cx="800" cy="562" r="3" fill="#3b4c48" />
      </g>
      <g fill="#172c2e" stroke="#061216" strokeWidth="2.5">
        <rect x="587" y="454" width="12" height="31" rx="2" />
        <rect x="588" y="577" width="12" height="31" rx="2" />
        <rect x="590" y="691" width="12" height="31" rx="2" />
      </g>
      <g fill="#a9c3bd" opacity="0.47">
        <circle cx="613" cy="439" r="2.2" /><circle cx="613" cy="609" r="2.2" /><circle cx="614" cy="733" r="2.1" />
        <circle cx="819" cy="441" r="2.2" /><circle cx="819" cy="608" r="2.2" /><circle cx="819" cy="725" r="2.1" />
        <circle cx="716" cy="434" r="2.1" /><circle cx="775" cy="430" r="2.1" />
      </g>
      <path d="M840 474 L878 424 L893 431 L852 487 Z" fill="none" stroke="#071315" strokeWidth="8" strokeDasharray="10 5" />
      <path d="M840 474 L878 424 L893 431 L852 487 Z" fill="none" stroke={powerOn ? "#7c8170" : "#638381"} strokeWidth="3.6" strokeDasharray="10 5" />
      <circle cx="888" cy="422" r="8" fill="#2d4342" stroke="#061115" strokeWidth="3" />
      <g filter="url(#ink-soft)">
        <path d="M840 423 L841 756" fill="none" stroke="#061318" strokeWidth="8" />
        <path d="M840 424 L841 756" fill="none" stroke={coldLine} strokeWidth="3" opacity={powerOn ? "0.46" : "0.86"} />
        <path d="M604 758 Q719 760 835 754" fill="none" stroke="#061318" strokeWidth="8" />
        <path d="M605 757 Q719 758 834 752" fill="none" stroke={coldLine} strokeWidth="2.6" opacity={powerOn ? "0.38" : "0.82"} />
      </g>
      <rect x="681" y="371" width="70" height="21" rx="3" fill="#263e3f" stroke="#061115" strokeWidth="3.5" />
      <rect x="691" y="377" width="50" height="8" rx="2" fill={coldLine} opacity={powerOn ? "0.32" : "0.8"} />
      <ellipse cx="735" cy="405" rx="107" ry="260" fill="url(#basementExitLight)" opacity={powerOn ? "0.22" : "0.78"} />
      <path d="M556 781 L875 765 L897 805 L542 821 Z" fill={powerOn ? "#3e514b" : "#1b3540"} stroke="#061318" strokeWidth="4.5" filter="url(#ink-rough)" />
      <path d="M575 787 L863 773" fill="none" stroke="#9bb6ad" strokeWidth="1.8" opacity="0.3" />

      {/* 右侧墙上的配电箱，箱门半开，缺一枚熔丝 */}
      <path d="M1187 245 L1378 238 L1380 479 L1190 489 Z" fill="#031014" opacity="0.5" />
      <path d="M1188 239 Q1244 228 1292 235 L1342 232 L1345 150" fill="none" stroke="#061216" strokeWidth="15" />
      <path d="M1188 239 Q1244 228 1292 235 L1342 232 L1345 150" fill="none" stroke={pipeFill} strokeWidth="9" />
      <g filter="url(#ink-rough)">
        <rect x="1196" y="238" width="178" height="244" rx="4" fill={boxFill} stroke="#061115" strokeWidth="5.5" />
        <rect x="1205" y="248" width="160" height="223" rx="2" fill="none" stroke="#93a696" strokeWidth="1.8" opacity="0.4" />
        <rect x="1210" y="265" width="110" height="187" fill="#0b2024" stroke="#061115" strokeWidth="4" />
        <path d="M1322 251 L1371 241 L1374 465 L1322 460 Z" fill={powerOn ? "#445f57" : "#29474c"} stroke="#061115" strokeWidth="4.5" />
        <path d="M1334 259 L1358 253 L1360 453 L1334 449 Z" fill="none" stroke="#96aa99" strokeWidth="1.5" opacity="0.35" />
        <path d="M1330 303 L1366 291 M1330 416 L1366 409" fill="none" stroke="#2a2e26" strokeWidth="4" opacity="0.62" />
      </g>
      <g fill="none" strokeWidth="2.5" opacity="0.9">
        <path d="M1222 270 Q1236 290 1224 312 Q1219 333 1228 352 Q1240 380 1225 407 L1226 447" stroke="#b88b4d" />
        <path d="M1236 267 Q1256 288 1244 317 Q1232 343 1245 367 Q1259 394 1244 419 L1246 446" stroke="#9e5847" />
        <path d="M1261 265 Q1270 292 1256 316 Q1248 342 1263 363 Q1272 385 1259 410 L1263 447" stroke="#6a998c" />
        <path d="M1307 270 Q1297 295 1308 322 Q1316 341 1304 361 L1302 447" stroke="#c7a764" />
      </g>
      <g filter="url(#ink-soft)">
        <rect x="1219" y="290" width="94" height="30" rx="4" fill="#182d2d" stroke="#061216" strokeWidth="3" />
        <rect x="1228" y="297" width="74" height="16" rx="6" fill="#bca57b" stroke="#28251d" strokeWidth="2" />
        <path d="M1241 297V313M1259 297V313M1277 297V313M1293 297V313" fill="none" stroke="#786849" strokeWidth="2" />
        <rect x="1219" y="338" width="94" height="30" rx="4" fill="#182d2d" stroke="#061216" strokeWidth="3" />
        <rect x="1228" y="345" width="74" height="16" rx="6" fill="#b49d74" stroke="#28251d" strokeWidth="2" />
        <path d="M1241 345V361M1259 345V361M1277 345V361M1293 345V361" fill="none" stroke="#786849" strokeWidth="2" />
        <rect x="1219" y="386" width="94" height="30" rx="4" fill="#0c1c1e" stroke="#061216" strokeWidth="3" />
        <path d="M1230 395H1300M1230 407H1300" fill="none" stroke="#8a7a51" strokeWidth="4" />
        <rect x="1220" y="391" width="10" height="20" fill="#a68a56" stroke="#1b1b14" strokeWidth="2" />
        <rect x="1301" y="391" width="10" height="20" fill="#a68a56" stroke="#1b1b14" strokeWidth="2" />
      </g>
      <g transform={powerOn ? "rotate(-28 1280 437)" : "rotate(30 1280 437)"} filter="url(#ink-soft)">
        <rect x="1254" y="431" width="52" height="12" rx="5" fill="#b89154" stroke="#1b1a13" strokeWidth="2.5" />
        <rect x="1288" y="426" width="21" height="22" rx="3" fill="#7e5b3e" stroke="#171712" strokeWidth="2.5" />
        <circle cx="1260" cy="437" r="6" fill="#344440" stroke="#0a1516" strokeWidth="2" />
      </g>
      <circle cx="1303" cy="271" r="8" fill={powerOn ? "#ffd995" : "#293b3a"} stroke="#071315" strokeWidth="3" />
      <circle cx="1303" cy="271" r="3" fill={powerOn ? "#fff1c7" : "#111d20"} />
      <g transform="rotate(5 1349 288)">
        <path d="M1349 267 L1366 296 L1332 296 Z" fill="#b7924e" opacity="0.78" stroke="#26231a" strokeWidth="2.5" />
        <path d="M1351 277 L1346 287 L1352 287 L1347 295" fill="none" stroke="#2a281e" strokeWidth="2.5" />
      </g>
      <path d="M1358 328 L1366 357 M1361 367 L1357 391 M1358 426 Q1357 445 1364 458" fill="none" stroke="#7d4038" strokeWidth="3.4" opacity="0.7" />
      <g fill="#182c2e" stroke="#061216" strokeWidth="2">
        <circle cx="1205" cy="250" r="3.5" /><circle cx="1364" cy="246" r="3.5" /><circle cx="1205" cy="470" r="3.5" /><circle cx="1370" cy="465" r="3.5" />
      </g>
      <path d="M1274 480 Q1260 510 1278 552 L1284 610" fill="none" stroke="#061216" strokeWidth="10" />
      <path d="M1274 480 Q1260 510 1278 552 L1284 610" fill="none" stroke={pipeFill} strokeWidth="5" />
      <path d="M1321 459 Q1332 514 1320 562" fill="none" stroke="#061216" strokeWidth="7" />
      <path d="M1321 459 Q1332 514 1320 562" fill="none" stroke="#7f4038" strokeWidth="3" opacity="0.76" />

      {/* 左前：泡软的纸箱堆 */}
      <ellipse cx="408" cy="810" rx="176" ry="33" fill="#031014" opacity="0.46" />
      <path d="M243 721 L358 704 L366 714 L250 732 Z" fill="#07171a" opacity="0.72" />
      <g filter="url(#ink-rough)">
        <path d="M257 645 L350 633 L361 712 L269 726 Z" fill="#7e6749" stroke="#071416" strokeWidth="4.5" />
        <path d="M257 645 L274 604 L363 598 L350 633 Z" fill="#a88a61" stroke="#071416" strokeWidth="4" />
        <path d="M274 610 L354 605 L345 627 L265 636 Z" fill="#182728" />
        <path d="M283 617 L321 610 L322 637 L283 642 Z" fill="#cdb58b" stroke="#25261f" strokeWidth="2" />
        <path d="M289 624 L314 621 M289 630 L308 627 M289 636 L303 634" fill="none" stroke="#716247" strokeWidth="1.4" />
        <path d="M334 605 Q343 583 359 585 Q366 609 361 631 L350 634 Z" fill="#9e815b" stroke="#071416" strokeWidth="3.5" />
        <path d="M343 608 Q348 597 355 595" fill="none" stroke="#d1b58a" strokeWidth="1.5" opacity="0.5" />
        <path d="M272 672 Q287 654 312 674 Q333 654 356 677 L360 707 L270 723 Z" fill="#3d4d44" opacity="0.4" />
        <path d="M336 636 L345 717 M269 701 Q315 707 359 692" fill="none" stroke="#c5aa7c" strokeWidth="4" opacity="0.54" />
      </g>
      <g filter="url(#ink-rough)">
        <path d="M285 671 L523 658 L530 816 L294 829 Z" fill="#9a7c55" stroke="#071416" strokeWidth="5" />
        <path d="M298 634 L510 622 L523 658 L285 671 Z" fill="#101e20" stroke="#071416" strokeWidth="4.5" />
        <path d="M300 635 L315 599 L536 583 L511 622 Z" fill="#aa8a61" stroke="#071416" strokeWidth="4.5" />
        <path d="M317 605 L515 592 M317 612 L520 598" fill="none" stroke="#6e5d45" strokeWidth="1.6" opacity="0.66" />
        <path d="M299 636 L284 670 L250 656 L270 620 Z" fill="#8b704f" stroke="#071416" strokeWidth="4" />
        <path d="M511 622 L524 658 L560 640 L544 606 Z" fill="#836847" stroke="#071416" strokeWidth="4" />
        <path d="M388 626 L441 610 L460 634 L449 663 L397 668 Z" fill="#d4be95" stroke="#111e20" strokeWidth="3.5" />
        <path d="M432 614 L438 625 L447 621 L452 634 L460 634 L456 642 L458 649 L448 648 L449 663 L432 658 L424 634 Z" fill="#bda57c" stroke="#6a5b43" strokeWidth="1.4" />
        <path d="M403 637 L433 630 M403 644 L440 637 M401 651 L426 646 M406 628 L425 623" fill="none" stroke="#6c5e48" strokeWidth="1.6" opacity="0.8" />
        <path d="M349 635 Q368 637 390 654 Q402 669 383 665 Q360 654 344 646 Z" fill="#66736b" stroke="#142323" strokeWidth="2.8" />
        <path d="M352 645 Q365 642 379 653" fill="none" stroke="#a1a591" strokeWidth="1.5" opacity="0.45" />
        <path d="M286 671 L524 658 L545 682 L300 705 Z" fill="#b19267" stroke="#071416" strokeWidth="4" />
        <path d="M300 705 L545 682 Q532 697 507 698 L299 718 Z" fill="#826848" stroke="#071416" strokeWidth="3" />
        <path d="M312 688 L521 670" fill="none" stroke="#d3b586" strokeWidth="1.8" opacity="0.42" />
      </g>
      <g clipPath="url(#basementCrateClip)">
        <path
          d={powerOn ? "M274 774 Q337 761 393 778 T536 771 L536 835 L278 844 Z" : "M270 713 Q332 702 391 719 T539 712 L539 839 L278 844 Z"}
          fill="#273c3a"
          opacity="0.66"
        />
        <path
          d={powerOn ? "M274 773 Q337 760 393 777 T536 770" : "M270 712 Q332 701 391 718 T539 711"}
          fill="none"
          stroke="#102224"
          strokeWidth="4"
          opacity="0.65"
        />
        <path d="M275 800 Q362 787 428 796 T531 790 M290 828 Q380 812 456 823" fill="none" stroke="#6d887f" strokeWidth="2" opacity="0.3" />
        <path d="M486 661 L503 660 L525 822 L505 827 Z" fill="#ceb383" opacity="0.5" />
        <path d="M489 662 L506 660 M497 761 L515 760" fill="none" stroke="#5d513f" strokeWidth="1.4" opacity="0.6" />
        <path d="M295 750 Q309 724 334 737 Q344 757 329 780 Q309 792 295 774 Z" fill="#bfa478" opacity="0.23" />
        <path d="M391 761 Q421 745 448 758 Q465 783 443 802 Q410 814 392 789 Z" fill="#3d514a" opacity="0.45" />
      </g>
      <g transform="rotate(-4 352 708)">
        <rect x="318" y="692" width="74" height="34" rx="2" fill="#d6c198" stroke="#28261e" strokeWidth="2.5" />
        <text x="355" y="708" textAnchor="middle" fill="#39382e" fontSize="15" letterSpacing="3" fontFamily="KaiTi, STKaiti, serif">旧档</text>
        <path d="M329 717H379M333 721H375" fill="none" stroke="#7b6d55" strokeWidth="1.4" />
      </g>
      <g fill="none" stroke="#3c3025" strokeWidth="1.7" opacity="0.75">
        <path d="M306 692L356 682L373 703L322 713Z M322 709L375 697 M365 690L395 685" />
        <path d="M459 710L478 719L470 739L450 729Z" strokeWidth="2.2" />
        <path d="M310 799L328 796M339 794L358 792M380 790L408 786M438 783L468 780" />
      </g>
      <path d="M263 653 Q257 675 262 695 M546 619 Q558 623 560 642" fill="none" stroke="#071416" strokeWidth="4" opacity="0.75" />
      <path d="M306 821 Q333 819 350 829 Q334 840 312 833 Z" fill="#273d3b" opacity="0.38" />

      {/* 右前：工具架与工作台 */}
      <g filter="url(#ink-rough)">
        <path d="M1174 581 L1492 566 L1510 635 L1188 651 Z" fill={powerOn ? "#3a4e43" : "#1e383c"} stroke="#061115" strokeWidth="4.5" />
        <path d="M1188 589 L1480 575 L1492 622 L1198 638 Z" fill="none" stroke="#8b9a86" strokeWidth="1.4" opacity="0.25" />
      </g>
      <g filter="url(#ink-soft)" opacity="0.82">
        <path d="M1228 606 L1237 605 L1235 626 Q1233 641 1242 646 Q1254 648 1254 635 L1256 610 L1264 609 L1260 637 Q1258 656 1240 657 Q1222 653 1225 632 Z" fill={metalBright} stroke="#0a191b" strokeWidth="2.5" />
        <path d="M1308 594 L1348 592 L1346 611 L1336 612 L1334 630 L1329 631 L1330 611 L1306 612 Z" fill={metalBright} stroke="#0a191b" strokeWidth="2.5" />
        <path d="M1396 591 Q1405 583 1414 592 L1416 617 Q1411 628 1402 621 L1404 608 L1382 607 L1382 596 L1401 596 Z" fill="#8a5a48" stroke="#0a191b" strokeWidth="2.5" />
        <path d="M1452 593 L1459 592 L1459 620 L1465 629 L1459 634 L1453 624 Z" fill={metalBright} stroke="#0a191b" strokeWidth="2.5" />
        <circle cx="1208" cy="615" r="4" fill="#274044" stroke="#071315" strokeWidth="2" />
        <circle cx="1293" cy="610" r="4" fill="#274044" stroke="#071315" strokeWidth="2" />
        <circle cx="1370" cy="603" r="4" fill="#274044" stroke="#071315" strokeWidth="2" />
        <circle cx="1435" cy="600" r="4" fill="#274044" stroke="#071315" strokeWidth="2" />
        <circle cx="1476" cy="596" r="4" fill="#274044" stroke="#071315" strokeWidth="2" />
      </g>
      <ellipse cx="1318" cy="871" rx="228" ry="40" fill="#020c10" opacity="0.58" />
      <g filter="url(#ink-rough)">
        <path d="M1122 751 L1154 747 L1155 887 L1124 890 Z" fill="#3d342c" stroke="#061114" strokeWidth="4.5" />
        <path d="M1474 726 L1506 723 L1508 867 L1476 872 Z" fill="#3c332c" stroke="#061114" strokeWidth="4.5" />
        <path d="M1150 827 L1488 800 L1494 819 L1148 848 Z" fill="#4a3d31" stroke="#061114" strokeWidth="4" />
        <path d="M1122 760 Q1121 823 1125 884 M1480 731 Q1481 795 1478 866" fill="none" stroke="#8a775e" strokeWidth="1.6" opacity="0.34" />
      </g>
      <g filter="url(#ink-soft)">
        <rect x="1220" y="798" width="105" height="29" rx="3" fill="#5d5140" opacity="0.74" stroke="#071416" strokeWidth="3" />
        <path d="M1220 798 L1240 779 L1335 773 L1325 798 Z" fill="#70624a" opacity="0.68" stroke="#071416" strokeWidth="3" />
        <path d="M1240 804 Q1290 817 1308 801" fill="none" stroke="#9b8b6c" strokeWidth="2" opacity="0.55" />
        <path d="M1372 796 L1404 794 L1403 823 L1372 825 Z" fill="#6b5940" opacity="0.74" stroke="#071416" strokeWidth="3" />
        <ellipse cx="1388" cy="796" rx="16" ry="5" fill="#233d3e" stroke="#071416" strokeWidth="2" />
        <path d="M1383 782 Q1396 775 1407 787" fill="none" stroke="#6d5141" strokeWidth="4" />
      </g>
      <g filter="url(#ink-rough)">
        <path d="M1112 744 L1523 716 L1516 829 L1130 861 Z" fill={powerOn ? "#4b3d30" : "#293837"} stroke="#061114" strokeWidth="5" />
        <path d="M1112 744 L1523 716 L1521 732 L1112 761 Z" fill="#6d5d47" opacity="0.55" />
        <path d="M1150 767 L1314 752 L1310 813 L1154 831 Z" fill={powerOn ? "#5a4938" : "#344645"} stroke="#061216" strokeWidth="3.5" />
        <path d="M1161 777 L1301 764 L1298 800 L1165 815 Z" fill="none" stroke="#a78e68" strokeWidth="1.4" opacity="0.42" />
        <path d="M1339 750 L1494 737 L1491 797 L1338 813 Z" fill={powerOn ? "#564535" : "#314342"} stroke="#061216" strokeWidth="3.5" />
        <path d="M1350 760 L1481 749 L1479 783 L1350 797 Z" fill="none" stroke="#a78e68" strokeWidth="1.4" opacity="0.38" />
        <path d="M1122 784 Q1135 824 1144 850 M1203 830 Q1215 847 1224 857 M1432 808 Q1444 826 1452 836" fill="none" stroke="#261f1a" strokeWidth="2.2" opacity="0.64" />
        <path d="M1114 744 L1522 716 L1522 701 L1108 729 Z" fill={powerOn ? "#7a654a" : "#3b5350"} stroke="#061114" strokeWidth="5" />
        <path d="M1112 728 L1523 700 L1521 715 L1111 746 Z" fill="#30261f" stroke="#061114" strokeWidth="3.5" />
        <path d="M1140 722 L1494 696" fill="none" stroke="#d3b17d" strokeWidth="1.9" opacity="0.33" />
      </g>
      <g filter="url(#ink-soft)">
        <path d="M1192 773 Q1205 778 1214 770 M1192 773 L1192 790 M1214 770 L1214 788" fill="none" stroke="#b09561" strokeWidth="4.5" />
        <path d="M1378 754 Q1392 760 1403 751 M1378 754 L1378 772 M1403 751 L1403 769" fill="none" stroke="#a88b5b" strokeWidth="4.5" />
        <circle cx="1164" cy="780" r="3" fill="#b89a67" /><circle cx="1300" cy="768" r="3" fill="#b89a67" />
        <circle cx="1352" cy="760" r="3" fill="#b89a67" /><circle cx="1476" cy="744" r="3" fill="#b89a67" />
      </g>
      <g>
        <path d="M1158 713 Q1166 707 1176 714 L1171 725 L1162 724 Z" fill="#b18d54" opacity="0.43" />
        <path d="M1192 704 L1226 689 L1232 697 L1198 713 Z" fill="#8e6d4a" stroke="#07101a" strokeWidth="2.5" />
        <path d="M1225 689 L1260 666 L1266 671 L1231 695 Z" fill="#aeb6a5" stroke="#071216" strokeWidth="2.2" />
        <path d="M1257 667 L1267 659 L1272 664 L1264 673 Z" fill="#c7aa72" stroke="#071216" strokeWidth="2" />
        <path d="M1118 715 L1158 705 L1163 718 L1120 728 Z" fill="#445b55" stroke="#061216" strokeWidth="3" />
        <path d="M1175 652 L1192 647 L1200 672 L1184 680 Z" fill="#364c4a" stroke="#061216" strokeWidth="3" />
        <path d="M1179 654 L1210 637" fill="none" stroke="#061216" strokeWidth="12" />
        <path d="M1179 654 L1210 637" fill="none" stroke={metalBright} strokeWidth="7" />
        <path d="M1178 646 L1190 640 L1197 650 L1184 660 Z" fill="#3d5150" stroke="#061216" strokeWidth="3" />
      </g>

      {!workbenchSearched ? (
        <g>
          <g transform="rotate(-8 1247 665)" filter="url(#ink-soft)">
            <ellipse cx="1247" cy="668" rx="32" ry="11" fill="none" stroke="#1a1914" strokeWidth="8" />
            <ellipse cx="1247" cy="668" rx="32" ry="11" fill="none" stroke="#b67a53" strokeWidth="4.2" />
            <ellipse cx="1246" cy="663" rx="25" ry="8" fill="none" stroke="#171812" strokeWidth="7" />
            <ellipse cx="1246" cy="663" rx="25" ry="8" fill="none" stroke="#cd9061" strokeWidth="3.6" />
            <ellipse cx="1245" cy="658" rx="17" ry="5.5" fill="none" stroke="#1a1813" strokeWidth="6.5" />
            <ellipse cx="1245" cy="658" rx="17" ry="5.5" fill="none" stroke="#d39a67" strokeWidth="3.1" />
            <ellipse cx="1244" cy="653" rx="9" ry="3.4" fill="none" stroke="#c08a5c" strokeWidth="2.7" />
            <path d="M1275 663 Q1301 652 1321 667" fill="none" stroke="#191812" strokeWidth="5" />
            <path d="M1275 662 Q1301 651 1321 666" fill="none" stroke="#c78e60" strokeWidth="2.4" />
            <path d="M1222 660 Q1240 652 1256 655" fill="none" stroke="#efc393" strokeWidth="1.6" opacity="0.68" />
          </g>
          <g transform="translate(1334 648) rotate(8)" filter="url(#ink-soft)">
            <path d="M0 2 L0 14 C-1 36 25 40 35 24 C40 14 32 2 21 5" fill="none" stroke="#061216" strokeWidth="12" />
            <path d="M0 2 L0 14 C-1 36 25 40 35 24 C40 14 32 2 21 5" fill="none" stroke={metalBright} strokeWidth="6.4" />
            <path d="M1 14 C7 29 19 31 28 25" fill="none" stroke="#e0c28b" strokeWidth="1.8" opacity="0.55" />
            <circle cx="0" cy="-2" r="9" fill="none" stroke="#061216" strokeWidth="8" />
            <circle cx="0" cy="-2" r="9" fill="none" stroke={metalBright} strokeWidth="4.2" />
          </g>
          <g filter="url(#ink-soft)">
            <path d="M1386 648 L1444 645 L1446 691 L1388 696 Z" fill="#566e65" stroke="#061114" strokeWidth="3.8" />
            <path d="M1386 648 L1375 621 L1427 614 L1444 645 Z" fill="#314a47" stroke="#061114" strokeWidth="3.5" />
            <path d="M1380 622 L1424 618" fill="none" stroke="#b1b99e" strokeWidth="1.8" opacity="0.43" />
            <path d="M1397 655 L1434 652 L1436 684 L1399 688 Z" fill="none" stroke="#a6b29e" strokeWidth="1.3" opacity="0.35" />
            <path d="M1407 632 Q1431 620 1440 641 Q1428 646 1419 637" fill="none" stroke="#bf8b5e" strokeWidth="3.3" strokeLinecap="round" />
            <path d="M1388 686 Q1412 696 1445 682" fill="none" stroke="#8a4b3c" strokeWidth="4" opacity="0.58" />
          </g>
        </g>
      ) : (
        <g filter="url(#ink-soft)">
          <path d="M1224 663 L1272 650 L1280 672 L1232 686 Z" fill="#63716a" stroke="#061114" strokeWidth="3" />
          <g fill="none" stroke="#9e8765" strokeWidth="3">
            <path d="M1240 670 L1254 660 M1260 661 L1264 673 M1249 675 L1268 678 M1234 663 L1241 678 M1265 666 L1277 659" />
          </g>
          <path d="M1345 675 L1356 679 L1351 694 L1342 688 Z M1368 667 L1377 672 L1370 682 L1361 677 Z" fill="none" stroke="#869991" strokeWidth="3" />
          <g transform="translate(1334 648) rotate(8)" filter="url(#ink-soft)">
            <path d="M0 2 L0 14 C-1 36 25 40 35 24" fill="none" stroke="#061216" strokeWidth="12" opacity="0.6" />
          </g>
          <circle cx="1376" cy="671" r="4.2" fill="none" stroke="#b8976c" strokeWidth="2" />
          <circle cx="1414" cy="681" r="2.4" fill="#b7a078" opacity="0.65" />
          <path d="M1248 670L1281 675" fill="none" stroke="#071416" strokeWidth="2" strokeDasharray="4 7" opacity="0.65" />
        </g>
      )}
      <g filter="url(#ink-soft)">
        <circle cx="1451" cy="682" r="8" fill="none" stroke="#071315" strokeWidth="4" />
        <circle cx="1451" cy="682" r="8" fill="none" stroke="#95a49a" strokeWidth="2.2" />
        <circle cx="1467" cy="687" r="5" fill="#263f3e" stroke="#071315" strokeWidth="2.4" />
        <path d="M1301 690 L1321 682 L1327 687 L1307 697 Z" fill="#99a59a" stroke="#071315" strokeWidth="2" />
        <circle cx="1291" cy="689" r="3.5" fill="#847c68" /><circle cx="1361" cy="703" r="3" fill="#97876c" /><circle cx="1380" cy="694" r="2.5" fill="#8f856e" />
      </g>
      <rect x="1478" y="674" width="28" height="39" rx="5" fill="#734a3c" stroke="#061114" strokeWidth="3.5" opacity="0.85" />
      <path d="M1488 674 L1490 661 L1500 661 L1502 674" fill="none" stroke="#061114" strokeWidth="7" />
      <path d="M1489 674 L1490 662 L1500 661 L1501 674" fill="none" stroke="#ad7952" strokeWidth="3" />
      <path d="M1482 686 Q1492 680 1501 686" fill="none" stroke="#cf9a6a" strokeWidth="2" opacity="0.5" />
      <g opacity="0.34" fill="#c8b28a">
        <circle cx="1499" cy="555" r="2" /><circle cx="1054" cy="571" r="1.6" /><circle cx="1100" cy="639" r="1.8" />
        <circle cx="1240" cy="592" r="1.5" /><circle cx="1338" cy="589" r="1.8" /><circle cx="880" cy="567" r="1.5" />
      </g>

      {/* 拱顶中央的旧工业吊灯：断电时暗着，通电时亮起 */}
      <g filter="url(#ink-soft)">
        <path d="M731 137 L761 137 L761 149 L731 149 Z" fill="#263f40" stroke="#051115" strokeWidth="3.5" />
        <path d="M746 148 L746 207" fill="none" stroke="#051115" strokeWidth="7" />
        <path d="M746 149 L746 206" fill="none" stroke={powerOn ? "#8b8b70" : "#436366"} strokeWidth="3" />
        <path d="M692 258 Q699 207 746 202 Q793 207 800 258 Q748 271 692 258 Z" fill={powerOn ? "#63664f" : "#1f3a40"} stroke="#051115" strokeWidth="5" />
        <path d="M705 247 Q715 214 742 207 Q723 228 719 250 Z" fill={powerOn ? "#ada780" : "#365559"} opacity="0.46" />
        <path d="M692 258 Q747 271 800 258" fill="none" stroke={powerOn ? "#d7ad6b" : "#486568"} strokeWidth="4" />
        <ellipse cx="746" cy="271" rx="19" ry="13" fill={powerOn ? "#ffe0a0" : "#172f34"} stroke="#061215" strokeWidth="3.5" />
        {powerOn && (
          <g>
            <path d="M741 260 Q735 269 746 278M751 261 Q756 270 747 279" fill="none" stroke="#d39045" strokeWidth="1.8" />
            <circle cx="746" cy="273" r="46" fill="url(#lamp-glow)" opacity="0.66" />
          </g>
        )}
      </g>
      <path d="M684 250 Q671 256 667 274 M804 250 Q820 256 825 274" fill="none" stroke="#061216" strokeWidth="6" />
      <path d="M684 250 Q671 256 667 274 M804 250 Q820 256 825 274" fill="none" stroke={powerOn ? "#78816f" : "#355357"} strokeWidth="2.6" />

      {/* 水：未通电时漫过箱底，通电后落到工作台下沿 */}
      <path
        d={powerOn
          ? "M0 860 Q100 852 202 858 T420 860 T630 854 T854 860 T1076 853 T1290 860 T1480 855 T1600 859 L1600 1000 L0 1000 Z"
          : "M0 736 Q96 728 196 734 T402 736 T612 729 T830 736 T1044 732 T1272 737 T1440 731 T1600 735 L1600 1000 L0 1000 Z"}
        fill={powerOn ? "url(#basementWaterLit)" : "url(#basementWaterDark)"}
      />
      <path
        d={powerOn
          ? "M0 860 Q100 852 202 858 T420 860 T630 854 T854 860 T1076 853 T1290 860 T1480 855 T1600 859"
          : "M0 736 Q96 728 196 734 T402 736 T612 729 T830 736 T1044 732 T1272 737 T1440 731 T1600 735"}
        fill="none"
        stroke={powerOn ? "#d9bc82" : "#76a6ac"}
        strokeWidth="3"
        opacity="0.55"
        filter="url(#ink-soft)"
      />
      <g clipPath={powerOn ? "url(#basementWaterClipOn)" : "url(#basementWaterClipOff)"}>
        <path d="M0 750 Q290 730 580 754 T1150 746 T1600 754 L1600 1000 L0 1000 Z" fill="#09252f" opacity="0.34" />
        <path d="M0 920 Q420 880 790 908 T1600 887 L1600 1000 L0 1000 Z" fill="#03131c" opacity="0.58" />
        <g fill="none" stroke={powerOn ? "#e7c78a" : "#78aeb5"} strokeWidth="2.4" opacity={powerOn ? "0.28" : "0.42"}>
          <path d="M128 757 Q218 746 303 758Q238 766 158 761Z" />
          <path d="M354 773 Q441 761 531 775Q466 784 384 779Z" />
          <path d="M680 765 Q761 755 844 767Q782 776 704 772Z" />
          <path d="M1094 771 Q1177 761 1259 773Q1195 784 1117 779Z" />
          <path d="M1374 763 Q1458 755 1543 766Q1482 776 1401 772Z" />
        </g>
        <g fill="none" stroke={powerOn ? "#f4d89e" : "#92bbc0"} strokeWidth="1.8" opacity="0.4">
          <path d="M222 803 Q274 795 320 803M500 820 Q556 813 593 819M758 806 Q814 797 850 804M1036 821 Q1084 814 1128 820M1388 809 Q1442 800 1481 806" />
        </g>
      </g>
      <g fill="none" stroke="#06141b" strokeWidth="3" opacity="0.46">
        <path d="M632 852 Q679 834 728 843 Q687 852 632 852Z M1124 894 Q1180 882 1228 889 Q1178 900 1124 894Z M42 886 Q91 873 136 881 Q96 892 42 886Z" />
      </g>

      {powerOn ? (
        <g>
          {/* 通电后：顶灯、暖光和更低的湿地面 */}
          <path d="M0 760 L1600 760 L1600 1000 L0 1000 Z" fill="#e6ad5c" opacity="0.055" />
          <circle cx="746" cy="274" r="450" fill="url(#lamp-glow)" opacity="0.58" />
          <path d="M667 273 L822 273 L1154 866 L330 866 Z" fill="url(#basementLampCone)" opacity="0.68" />
          <circle cx="1278" cy="380" r="255" fill="url(#lamp-glow)" opacity="0.3" />
          <circle cx="1308" cy="706" r="235" fill="url(#lamp-glow)" opacity="0.22" />
          <ellipse cx="726" cy="912" rx="114" ry="25" fill="#ffdf9c" opacity="0.15" />
          <ellipse cx="726" cy="912" rx="65" ry="11" fill="#ffe2a0" opacity="0.2" />
          <g fill="none" stroke="#ffe0a0" strokeLinecap="round" opacity="0.42">
            <path d="M692 880 Q724 871 760 880" strokeWidth="4" />
            <path d="M672 898 Q725 884 783 898" strokeWidth="3" />
            <path d="M656 920 Q724 905 798 919" strokeWidth="2.6" />
            <path d="M684 940 Q731 929 778 941" strokeWidth="2" />
            <path d="M698 961 Q730 952 760 960" strokeWidth="1.6" />
          </g>
          <g fill="none" stroke="#e6ad5c" strokeLinecap="round" opacity="0.24">
            <path d="M1240 888 Q1312 874 1380 888" strokeWidth="3" />
            <path d="M1224 910 Q1302 893 1386 911" strokeWidth="2.5" />
            <path d="M1270 935 Q1310 927 1348 934" strokeWidth="2" />
            <path d="M1318 176 L1317 272 M1318 277 L1319 336" fill="none" stroke="#ffd995" strokeWidth="3" opacity="0.45" />
          </g>
        </g>
      ) : (
        <g>
          {/* 未通电：冷色压暗，只余门缝、台阶、手电和几处水光 */}
          <rect x="0" y="0" width="1600" height="1000" fill="url(#basementTint)" pointerEvents="none" />
          <rect x="0" y="0" width="1600" height="1000" fill="#061b28" opacity="0.12" pointerEvents="none" />
          {/* 未通电时，手电从画面左下扫向纸箱与铁链 */}
          <g pointerEvents="none">
            <path d="M46 928 L1110 132 L650 580 Z" fill="url(#basementTorchBeam)" opacity="0.24" filter="url(#mid-blur)" />
            <path d="M46 928 L1110 132 L650 580 Z" fill="url(#basementTorchBeam)" opacity="0.66" />
            <path d="M66 922 L1084 177 L685 553 Z" fill="url(#basementTorchBeam)" opacity="0.3" />
            <path d="M46 928 L1110 132 L650 580 Z" fill="#ffd995" opacity="0.028" />
          </g>
          <ellipse cx="735" cy="689" rx="118" ry="34" fill="#8cb6b1" opacity="0.13" filter="url(#soft-blur)" />
          <g fill="none" stroke="#a2d0ca" strokeLinecap="round" opacity="0.45">
            <path d="M792 752 Q775 777 792 797 Q809 820 791 841 Q780 865 797 891" strokeWidth="5" />
            <path d="M777 760 Q761 783 776 804 Q788 826 770 853" strokeWidth="2.5" />
            <path d="M814 766 Q829 787 815 811 Q799 832 818 860" strokeWidth="2.3" />
            <path d="M806 885 Q821 901 804 920 Q793 940 812 964" strokeWidth="3" />
          </g>
          <ellipse cx="808" cy="791" rx="86" ry="15" fill="#87bfc3" opacity="0.12" />
          <g fill="none" stroke="#80b6bd" strokeLinecap="round" opacity="0.3">
            <path d="M104 747 Q134 772 111 801 Q91 827 128 850" strokeWidth="4" />
            <path d="M146 757 Q128 785 150 813" strokeWidth="2" />
            <path d="M998 742 Q978 765 998 789 Q1018 812 996 843 Q971 872 1002 901 Q1013 924 988 952" strokeWidth="3.2" />
            <path d="M1023 752 Q1036 778 1018 801" strokeWidth="1.8" />
            <path d="M311 748 Q286 780 315 804 Q341 828 309 865" strokeWidth="3" />
            <path d="M356 752 Q380 782 355 816" strokeWidth="1.8" />
          </g>
          <g fill="none" stroke="#e6bd7c" strokeLinecap="round" opacity="0.36">
            <path d="M164 773 Q230 761 302 773" strokeWidth="5" />
            <path d="M126 800 Q187 787 246 797" strokeWidth="3.4" />
            <path d="M178 826 Q230 817 280 824" strokeWidth="2.5" />
            <path d="M92 857 Q157 844 224 854" strokeWidth="2.8" />
            <path d="M136 891 Q191 879 250 891" strokeWidth="2" />
            <path d="M250 912 Q308 900 369 910" strokeWidth="1.8" />
          </g>
          <circle cx="70" cy="903" r="136" fill="url(#lamp-glow)" opacity="0.32" />
          <path d="M34 936 Q212 976 360 876 Q600 720 1080 218" fill="none" stroke="#e6ad5c" strokeWidth="1.5" opacity="0.3" />
          <path d="M216 938 Q504 742 1018 206" fill="none" stroke="#ffe0a0" strokeWidth="1.2" opacity="0.26" />
          <g fill="none" stroke="#a8d0c9" opacity="0.43">
            <ellipse cx="461" cy="762" rx="36" ry="7" strokeWidth="1.8" />
            <ellipse cx="461" cy="762" rx="18" ry="3.4" strokeWidth="1.4" />
            <ellipse cx="718" cy="775" rx="49" ry="9" strokeWidth="1.8" />
            <ellipse cx="718" cy="775" rx="25" ry="4.2" strokeWidth="1.3" />
            <ellipse cx="1154" cy="783" rx="31" ry="6" strokeWidth="1.4" />
            <ellipse cx="1410" cy="805" rx="57" ry="9" strokeWidth="1.4" />
          </g>
          <g fill="none" stroke="#9ec8c5" strokeLinecap="round" opacity="0.22">
            <path d="M610 861 Q689 848 762 862" strokeWidth="2.2" />
            <path d="M892 887 Q980 869 1062 886" strokeWidth="2.4" />
            <path d="M118 930 Q245 910 361 930" strokeWidth="2.2" />
            <path d="M1334 949 Q1428 930 1532 947" strokeWidth="2" />
          </g>
        </g>
      )}

      {/* 垂下的铁链与开口钩：chain_pulled 时绷成一条近乎垂直的线 */}
      <path d="M970 151 L1030 149 L1036 165 L968 168 Z" fill="#203638" stroke="#051115" strokeWidth="4" filter="url(#ink-soft)" />
      <path d="M980 157 H1022" fill="none" stroke={metalBright} strokeWidth="1.6" opacity="0.44" />
      <circle cx="1000" cy="164" r="6" fill="none" stroke="#061216" strokeWidth="6" />
      <circle cx="1000" cy="164" r="6" fill="none" stroke={powerOn ? "#999981" : "#76928f"} strokeWidth="3" />
      <g filter="url(#ink-soft)">
        {chainLinks.map((link, index) => (
          <g key={`basement-chain-link-${index}`} transform={`translate(${link.x} ${link.y}) rotate(${link.angle})`}>
            <rect
              x={index % 2 === 0 ? -8 : -4.5}
              y="-12"
              width={index % 2 === 0 ? 16 : 9}
              height="24"
              rx={index % 2 === 0 ? 8 : 4.5}
              fill="none"
              stroke="#051115"
              strokeWidth={index % 2 === 0 ? 10 : 9}
            />
            <rect
              x={index % 2 === 0 ? -8 : -4.5}
              y="-12"
              width={index % 2 === 0 ? 16 : 9}
              height="24"
              rx={index % 2 === 0 ? 8 : 4.5}
              fill="none"
              stroke={powerOn ? "#8c8e79" : "#658684"}
              strokeWidth={index % 2 === 0 ? 5.3 : 4.2}
            />
            <path
              d={index % 2 === 0 ? "M-5 -8 Q0 -10 5 -8" : "M-2 -9 L-2 -4"}
              fill="none"
              stroke={powerOn ? "#dac28f" : "#b0cfca"}
              strokeWidth="1.5"
              opacity="0.65"
            />
            <path
              d={index % 2 === 0 ? "M3 7 Q0 10 -3 9" : "M2 8 L2 4"}
              fill="none"
              stroke="#8d4d3e"
              strokeWidth="1.8"
              opacity="0.7"
            />
          </g>
        ))}
        <g transform={`translate(${chainPulled ? chainEnd.x : chainEnd.x} ${chainEnd.y + 14})`}>
          <circle cx="0" cy="0" r="8" fill="none" stroke="#061115" strokeWidth="9" />
          <circle cx="0" cy="0" r="8" fill="none" stroke={powerOn ? "#92947f" : "#71918f"} strokeWidth="4.5" />
          <path d="M0 5 C-2 16 -17 21 -18 35 C-19 49 -4 53 7 43 C15 35 14 27 9 24" fill="none" stroke="#061115" strokeWidth="13" />
          <path d="M0 5 C-2 16 -17 21 -18 35 C-19 49 -4 53 7 43 C15 35 14 27 9 24" fill="none" stroke={powerOn ? "#a0a18a" : "#7d9d9c"} strokeWidth="6.8" />
          <path d="M-14 28 Q-15 38 -7 44" fill="none" stroke={powerOn ? "#e4ce9f" : "#c1d5cf"} strokeWidth="1.8" opacity="0.64" />
          <path d="M10 30 Q15 37 10 43" fill="none" stroke="#905040" strokeWidth="2.5" opacity="0.8" />
        </g>
      </g>
      {chainPulled && (
        <g>
          <path d="M936 508 L966 508" fill="none" stroke="#93bbb9" strokeWidth="2.3" opacity="0.4" strokeDasharray="4 5" />
          <path d="M932 525 L962 525M938 542 L968 542" fill="none" stroke="#93bbb9" strokeWidth="1.8" opacity="0.27" strokeDasharray="3 6" />
        </g>
      )}
      <g transform="rotate(5 1080 312)" filter="url(#ink-soft)">
        <path d="M1076 279 L1083 281 L1079 305" fill="none" stroke="#8f856d" strokeWidth="2.2" />
        <path d="M1056 300 L1104 297 L1112 352 L1063 358 Z" fill="#c4b18d" stroke="#0a171a" strokeWidth="2.5" />
        <rect x="1073" y="293" width="19" height="11" rx="2" fill="#5c6157" stroke="#081417" strokeWidth="2" />
        <path d="M1065 314 L1096 311 M1067 322 L1094 319 M1069 330 L1100 327 M1071 338 L1091 335" fill="none" stroke="#655b48" strokeWidth="1.5" opacity="0.8" />
        <circle cx="1097" cy="344" r="7" fill="none" stroke="#984a3e" strokeWidth="1.8" opacity="0.76" />
        <path d="M1093 344L1100 343M1096 339L1098 348" fill="none" stroke="#984a3e" strokeWidth="1.3" opacity="0.74" />
      </g>

      {/* 波纹、积水里的浮屑和前景砖垛 */}
      <g clipPath={powerOn ? "url(#basementWaterClipOn)" : "url(#basementWaterClipOff)"}>
        <g fill="none" stroke={powerOn ? "#d9c191" : "#8cb6b1"} opacity={powerOn ? "0.3" : "0.32"}>
          <ellipse cx="461" cy={waterY + 24} rx="36" ry="7" strokeWidth="1.7" />
          <ellipse cx="461" cy={waterY + 24} rx="18" ry="3.4" strokeWidth="1.2" />
          <ellipse cx="1148" cy={waterY + 34} rx="27" ry="5.5" strokeWidth="1.5" />
          <ellipse cx="1318" cy={waterY + 61} rx="43" ry="8" strokeWidth="1.6" />
        </g>
        <path d="M590 924 Q632 911 668 920 Q654 932 621 931 Q603 931 590 924Z" fill="#a48e6c" opacity="0.52" stroke="#0a1b20" strokeWidth="2" />
        <path d="M610 921 Q629 917 649 923M601 927 Q619 924 633 928" fill="none" stroke="#5a503d" strokeWidth="1.4" opacity="0.64" />
        <path d="M1416 931 Q1433 921 1448 930 Q1432 941 1416 931Z" fill="#776d50" opacity="0.58" stroke="#0b191b" strokeWidth="1.6" />
        <path d="M169 921 Q185 912 198 922 Q182 930 169 921Z" fill="#827556" opacity="0.52" stroke="#0b191b" strokeWidth="1.5" />
        <g fill="#8ca6a0" opacity="0.5">
          <circle cx="479" cy={waterY + 44} r="2.5" /><circle cx="488" cy={waterY + 39} r="1.4" /><circle cx="1133" cy={waterY + 22} r="2" />
          <circle cx="1398" cy={waterY + 74} r="2.4" /><circle cx="1376" cy={waterY + 62} r="1.3" /><circle cx="245" cy={waterY + 82} r="1.6" />
        </g>
      </g>
      <path d="M0 0 H41 Q26 140 38 266 Q23 374 36 481 Q19 594 37 702 L32 1000 H0 Z" fill="#071519" />
      <path d="M0 0 H22 Q15 168 26 280 Q13 436 27 580 L20 1000 H0 Z" fill="#162d30" opacity="0.85" />
      <g fill="none" stroke="#3c5450" strokeWidth="2.4" opacity="0.46">
        <path d="M0 132H30M0 212H32M0 288H34M0 364H33M0 440H31M0 520H33M0 600H35M0 684H35M0 778H33M0 862H32M0 930H31" />
        <path d="M12 88V130M20 220V286M8 370V438M22 524V598M10 686V774M24 864V926" />
      </g>
      <path d="M1560 0 H1600 V1000 H1566 Q1554 874 1568 762 Q1554 624 1568 494 Q1552 350 1564 224 Q1555 108 1560 0 Z" fill="#061418" />
      <path d="M1574 0 H1600 V1000 H1579 Q1570 868 1581 748 Q1568 610 1581 492 Q1568 348 1579 226 Z" fill="#152d30" opacity="0.74" />
      <g fill="none" stroke="#3b5551" strokeWidth="2.4" opacity="0.42">
        <path d="M1572 126H1600M1568 210H1600M1566 298H1600M1570 382H1600M1564 464H1600M1570 548H1600M1566 636H1600M1568 720H1600M1570 808H1600M1568 892H1600M1572 960H1600" />
        <path d="M1584 134V208M1588 304V380M1578 474V548M1584 644V718M1580 818V892" />
      </g>
      <path d="M1564 224 Q1578 260 1569 300 M1568 530 Q1558 580 1567 626 M1570 760 Q1560 812 1571 852" fill="none" stroke="#6b8f88" strokeWidth="2" opacity="0.22" />
      <g fill="#bfa77b" opacity="0.24">
        <path d="M922 628 Q949 613 974 632 Q966 650 938 647 Z" />
        <path d="M904 690 L919 686 L916 698 L902 699 Z" />
        <circle cx="978" cy="664" r="2.6" /><circle cx="939" cy="721" r="2" /><circle cx="1116" cy="501" r="1.8" />
      </g>
      <path d="M151 32 Q226 53 299 37 M1302 52 Q1374 80 1434 61 M458 976 Q532 953 602 970 M1044 982 Q1125 962 1208 974" fill="none" stroke="#e8d7b8" strokeWidth="1.1" opacity="0.09" pointerEvents="none" />
      <rect x="0" y="0" width="1600" height="1000" fill="url(#paper-fibers)" opacity="0.58" pointerEvents="none" />
      <rect x="0" y="0" width="1600" height="1000" fill="url(#vignette)" pointerEvents="none" />
    </svg>
  );
}
