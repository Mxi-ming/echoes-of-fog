import type { SceneArtProps } from "./types";

export function DutyScene({ phase: _phase, flags: _flags }: SceneArtProps) {
  return (
    <svg
      className="scene-svg"
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="dutyWallWash" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#263d39" />
          <stop offset="0.32" stopColor="#425747" />
          <stop offset="0.74" stopColor="#344e46" />
          <stop offset="1" stopColor="#1e3637" />
        </linearGradient>
        <linearGradient id="dutyFloorWash" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#483c2e" />
          <stop offset="0.45" stopColor="#2e2c25" />
          <stop offset="1" stopColor="#121d20" />
        </linearGradient>
        <radialGradient id="dutyRoomGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#f2c475" stopOpacity="0.42" />
          <stop offset="0.38" stopColor="#d99e55" stopOpacity="0.22" />
          <stop offset="0.76" stopColor="#b88348" stopOpacity="0.07" />
          <stop offset="1" stopColor="#a3713e" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="dutyWindowNight" x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0" stopColor="#0b1c2a" />
          <stop offset="0.48" stopColor="#183846" />
          <stop offset="1" stopColor="#102d35" />
        </linearGradient>
        <linearGradient id="dutyLampBeam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe0a0" stopOpacity="0.46" />
          <stop offset="0.48" stopColor="#eab65f" stopOpacity="0.2" />
          <stop offset="1" stopColor="#e9ae58" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="dutyTableTop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7e6041" />
          <stop offset="0.52" stopColor="#654c35" />
          <stop offset="1" stopColor="#4d392a" />
        </linearGradient>
        <linearGradient id="dutyTableFront" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5e4732" />
          <stop offset="0.62" stopColor="#463528" />
          <stop offset="1" stopColor="#2e2822" />
        </linearGradient>
        <linearGradient id="dutyExitShade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#112b36" />
          <stop offset="0.56" stopColor="#284c58" />
          <stop offset="1" stopColor="#537779" />
        </linearGradient>
        <radialGradient id="dutyLampCore" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffe4a8" stopOpacity="0.84" />
          <stop offset="0.35" stopColor="#efbc6a" stopOpacity="0.34" />
          <stop offset="1" stopColor="#e5ad5a" stopOpacity="0" />
        </radialGradient>
        <pattern id="dutyWallpaper" width="92" height="104" patternUnits="userSpaceOnUse">
          <path d="M20 0V104M72 0V104" fill="none" stroke="#9bab8c" strokeWidth="1" opacity="0.12" />
          <path d="M46 28 Q56 38 46 49 Q36 38 46 28Z M46 80 Q54 88 46 96 Q38 88 46 80Z" fill="none" stroke="#a8af8c" strokeWidth="1.2" opacity="0.13" />
          <path d="M46 39V46M46 88V94M0 12Q12 4 20 12M72 68Q84 59 92 68" fill="none" stroke="#a8af8c" strokeWidth="1" opacity="0.11" />
        </pattern>
        <clipPath id="dutyWindowClip">
          <rect x="119" y="195" width="298" height="268" />
        </clipPath>
      </defs>

      {/* 房间底色：暖旧的小值班室，墙面是洗淡的绿灰墙纸 */}
      <rect width="1600" height="1000" fill="#081416" />
      <rect x="0" y="44" width="1600" height="650" fill="url(#dutyWallWash)" />
      <rect x="0" y="44" width="1600" height="650" fill="url(#dutyWallpaper)" />
      <rect x="0" y="44" width="1600" height="650" fill="url(#paper-fibers)" opacity="0.52" />
      <ellipse cx="700" cy="455" rx="640" ry="440" fill="url(#dutyRoomGlow)" />
      <path d="M0 56 Q300 40 600 54 T1200 48 T1600 54 L1600 122 Q1220 134 820 120 T0 130 Z" fill="#13292c" opacity="0.42" />
      <path d="M448 258 Q520 246 558 282 Q548 346 574 402 Q530 444 470 412 Q438 356 448 258 Z" fill="#122b2e" opacity="0.34" />
      <path d="M946 126 Q1038 98 1110 142 Q1152 178 1122 236 Q1082 276 1014 252 Q946 218 946 126 Z" fill="#10282b" opacity="0.38" />
      <path d="M1452 466 Q1528 442 1600 464 L1600 628 Q1532 656 1466 620 Q1490 544 1452 466 Z" fill="#0a2227" opacity="0.52" />
      <path d="M1438 462 Q1474 422 1526 444 Q1558 466 1544 496 Q1522 516 1530 552 Q1496 566 1464 548 Q1474 508 1438 462 Z" fill="#2a443d" opacity="0.54" stroke="#0c1e21" strokeWidth="3" />
      <path d="M1474 464 Q1494 486 1490 520 M1512 466 Q1520 486 1510 514 M1488 496 Q1504 506 1520 494" fill="none" stroke="#0c2225" strokeWidth="2.2" opacity="0.65" />
      <g fill="none" stroke="#0b1d20" strokeWidth="2.4" opacity="0.5">
        <path d="M62 236 Q78 264 66 302M234 118 Q250 141 244 166M506 276 Q548 308 563 364M472 556 Q514 574 530 610M1194 116 Q1178 158 1198 198M1562 280 Q1546 316 1560 346" />
      </g>
      <path d="M1528 42 Q1550 78 1538 120 M1182 322 Q1196 346 1188 368" fill="none" stroke="#a3b699" strokeWidth="1.4" opacity="0.2" />

      {/* 天花横梁与吊顶线 */}
      <rect x="0" y="0" width="1600" height="60" fill="#0b191c" />
      <path d="M0 44 Q300 34 600 46 T1200 39 T1600 45 L1600 74 Q1200 69 800 75 T0 73 Z" fill="#263c37" />
      <path d="M0 73 Q400 67 800 74 T1600 69" fill="none" stroke="#061215" strokeWidth="5" />
      <path d="M0 96 Q420 86 802 97 T1600 88 L1600 120 Q1200 127 802 118 T0 124 Z" fill="#3f4b3c" opacity="0.72" />
      <path d="M0 121 Q400 115 800 122 T1600 116" fill="none" stroke="#061215" strokeWidth="6" />
      <g fill="#1b302f" stroke="#061215" strokeWidth="3">
        <path d="M84 0H112L118 86H78Z" />
        <path d="M482 0H510L515 84H477Z" />
        <path d="M1124 0H1152L1158 85H1120Z" />
        <path d="M1504 0H1532L1536 82H1500Z" />
      </g>
      <g fill="none" stroke="#87947e" strokeWidth="1.4" opacity="0.34">
        <path d="M90 5L86 78M488 5L484 77M1130 5L1127 78M1510 5L1507 76" />
      </g>
      <path d="M96 86 Q126 105 154 87 M1508 84 Q1534 103 1564 82 M110 100 Q200 94 292 102" fill="none" stroke="#071316" strokeWidth="2.5" opacity="0.7" />

      {/* 木地板透视、暖光擦亮的地板与底部阴影 */}
      <path d="M0 690 Q420 674 802 682 T1600 678 L1600 1000 L0 1000 Z" fill="url(#dutyFloorWash)" />
      <path d="M0 690 Q420 674 802 682 T1600 678 L1600 714 Q1200 722 802 710 T0 724 Z" fill="#786247" opacity="0.24" />
      <ellipse cx="690" cy="850" rx="370" ry="114" fill="#d69b51" opacity="0.08" />
      <g fill="none" stroke="#0a1518" strokeWidth="2.6" opacity="0.72">
        <path d="M0 752 Q366 745 728 756 T1600 743" />
        <path d="M0 840 Q440 824 882 840 T1600 825" />
        <path d="M0 942 Q500 925 1010 940 T1600 918" />
        <path d="M126 1000 L256 701M292 1000 L386 694M468 1000 L522 687M650 1000 L642 686M836 1000 L786 688M1018 1000 L892 692M1198 1000 L1016 698M1378 1000 L1138 704M1550 1000 L1268 696M0 1000 L86 792M1600 1000 L1480 822" />
      </g>
      <g fill="none" stroke="#b39b70" strokeWidth="1.25" opacity="0.25">
        <path d="M26 720 Q336 708 652 719M944 714 Q1274 706 1588 717M38 786 Q288 772 502 782M1076 810 Q1324 801 1580 812M36 903 Q342 889 588 901M1092 902 Q1310 889 1562 900M218 976 Q522 960 832 975" />
        <path d="M168 1000 L276 712M386 1000 L442 706M600 1000 L582 699M766 1000 L714 698" />
      </g>
      <path d="M0 684 L1600 674 L1600 702 Q1200 711 800 700 T0 712 Z" fill="#13282b" />
      <path d="M0 677 Q400 666 802 675 T1600 669" fill="none" stroke="#072024" strokeWidth="7" />
      <path d="M0 681 Q400 670 802 679 T1600 673" fill="none" stroke="#8e8769" strokeWidth="1.6" opacity="0.4" />
      <path d="M0 712 Q400 726 800 713 T1600 705" fill="none" stroke="#071417" strokeWidth="3" opacity="0.75" />

      {/* 手织旧地毯，给桌子椅子垫出暖意 */}
      <g filter="url(#ink-soft)">
        <ellipse cx="772" cy="899" rx="440" ry="103" fill="#071316" opacity="0.46" />
        <ellipse cx="770" cy="890" rx="426" ry="94" fill="#594137" stroke="#15201f" strokeWidth="5" />
        <ellipse cx="770" cy="890" rx="402" ry="84" fill="#7a5944" stroke="#a48962" strokeWidth="3" opacity="0.94" />
        <ellipse cx="770" cy="890" rx="378" ry="75" fill="none" stroke="#2d4843" strokeWidth="8" opacity="0.72" />
        <ellipse cx="770" cy="890" rx="346" ry="64" fill="#685044" opacity="0.78" />
        <ellipse cx="770" cy="890" rx="346" ry="64" fill="none" stroke="#ac936a" strokeWidth="2.2" strokeDasharray="12 8" opacity="0.58" />
        <ellipse cx="770" cy="890" rx="252" ry="43" fill="#594b40" opacity="0.6" />
        <ellipse cx="770" cy="890" rx="252" ry="43" fill="none" stroke="#283f3d" strokeWidth="4" opacity="0.76" />
      </g>
      <g fill="none" stroke="#c3aa7c" strokeWidth="2.2" opacity="0.38">
        <path d="M770 826 L824 890 L770 954 L716 890 Z" />
        <path d="M770 850 L798 890 L770 930 L742 890 Z" stroke="#304945" strokeWidth="4" />
        <path d="M506 868 L548 878 L548 901 L506 914 M1034 868 L992 879 L992 902 L1034 912" />
        <path d="M418 888 Q438 858 488 856 M1124 888 Q1104 858 1054 856" />
        <path d="M115 879 L130 892 M100 892 L117 903 M133 880 L148 892 M90 878 L106 891 M1148 890 L1132 874 M1163 894 L1147 880 M1178 882 L1162 868 M1190 885 L1174 872" />
      </g>
      <ellipse cx="770" cy="890" rx="426" ry="94" fill="url(#hatch-lines)" opacity="0.2" />
      <path d="M432 938 Q520 974 644 981 M1004 969 Q1096 958 1148 927" fill="none" stroke="#baa178" strokeWidth="3" opacity="0.24" strokeDasharray="3 6" />
      <path d="M586 834 Q623 827 658 833 M908 824 Q940 817 967 822" fill="none" stroke="#d4b787" strokeWidth="1.6" opacity="0.2" />

      {/* 左上雨窗：木窗框、旧窗帘、远处新馆模糊的暖灯与雨痕 */}
      <path d="M92 195 L436 186 L443 500 L90 516 Z" fill="#051114" opacity="0.48" />
      <g filter="url(#ink-rough)">
        <path d="M99 177 Q266 167 431 176 L437 483 L98 493 Z" fill="#493b2e" stroke="#061113" strokeWidth="6" />
        <path d="M114 190 Q265 181 418 189 L423 474 L112 483 Z" fill="#1d3235" stroke="#061215" strokeWidth="4" />
      </g>
      <g clipPath="url(#dutyWindowClip)">
        <rect x="119" y="195" width="298" height="268" fill="url(#dutyWindowNight)" />
        <path d="M118 252 Q182 218 246 244 Q300 222 365 246 Q395 260 424 246 L424 304 Q358 288 291 305 Q210 280 118 314 Z" fill="#35565d" opacity="0.3" />
        <path d="M118 296 Q174 282 231 297 Q304 282 360 303 Q397 312 424 298 L424 327 Q350 314 285 325 Q203 306 118 332 Z" fill="#173b47" opacity="0.72" />
        <circle cx="165" cy="237" r="38" fill="#8cb6b1" opacity="0.11" />
        <circle cx="165" cy="237" r="19" fill="#b9d3c8" opacity="0.2" />
        <path d="M132 376 L174 356 L211 366 L244 346 L294 358 L342 342 L386 352 L420 338 L420 466 L132 466 Z" fill="#0b242d" />
        <path d="M152 358 L171 337 L195 348 L195 358 Z M248 351 L271 328 L293 342 L306 351 Z M326 345 L351 321 L377 331 L389 344 Z" fill="#102d36" stroke="#07181f" strokeWidth="2.5" />
        <g fill="#071a22">
          <rect x="158" y="371" width="46" height="91" />
          <rect x="263" y="360" width="35" height="101" />
        </g>
        <path d="M183 386 V459 M171 395 H195 M275 379 V460" fill="none" stroke="#37575d" strokeWidth="2" opacity="0.55" />
        <path d="M199 393 Q230 382 259 395 L266 452 L196 453 Z" fill="#173740" opacity="0.74" />
        {/* 对面新馆的门厅灯：雨里被抹成一条一条的金色 */}
        <ellipse cx="350" cy="416" rx="76" ry="57" fill="url(#lamp-glow)" opacity="0.62" />
        <g filter="url(#ink-soft)">
          <path d="M304 398 L410 394 L414 453 L303 458 Z" fill="#264b52" stroke="#0a1d24" strokeWidth="3" />
          <path d="M300 385 L414 380 L418 397 L298 403 Z" fill="#49635d" stroke="#0a1d24" strokeWidth="3" />
          <path d="M314 412 L326 411 L326 451 L314 452 Z" fill="#ffd995" opacity="0.88" />
          <path d="M335 410 L347 409 L347 451 L335 452 Z" fill="#ffe0a0" opacity="0.95" />
          <path d="M356 409 L369 408 L370 450 L357 451 Z" fill="#ffd995" opacity="0.92" />
          <path d="M380 407 L393 406 L395 449 L382 450 Z" fill="#ffe1a2" opacity="0.88" />
          <path d="M330 380 L383 378 L385 391 L329 393 Z" fill="#d3a35d" opacity="0.76" />
          <path d="M309 369 L401 366" fill="none" stroke="#b38b53" strokeWidth="2" />
        </g>
        <g fill="#ffe0a0" opacity="0.84">
          <circle cx="311" cy="372" r="4.5" /><circle cx="331" cy="370" r="4" /><circle cx="352" cy="369" r="4.5" />
          <circle cx="373" cy="368" r="3.8" /><circle cx="393" cy="367" r="4.2" />
        </g>
        <g fill="#ffd995" opacity="0.26">
          <path d="M329 397 L341 397 L337 453 L324 455 Z" />
          <path d="M364 397 L376 396 L371 451 L358 452 Z" />
          <path d="M393 394 L404 394 L398 453 L386 454 Z" />
        </g>
        <path d="M304 440 Q359 431 415 435 L414 458 L303 461 Z" fill="#bb8f56" opacity="0.15" />
        <g fill="none" stroke="#a8c7c8" strokeLinecap="round">
          <path d="M144 198 L126 267" strokeWidth="2.2" opacity="0.3" />
          <path d="M185 205 L161 294" strokeWidth="1.6" opacity="0.34" />
          <path d="M223 196 L207 253" strokeWidth="2.4" opacity="0.26" />
          <path d="M302 202 L278 301" strokeWidth="1.8" opacity="0.32" />
          <path d="M390 204 L359 326" strokeWidth="2.2" opacity="0.3" />
          <path d="M407 266 L388 344" strokeWidth="1.5" opacity="0.27" />
          <path d="M250 278 L238 334" strokeWidth="1.5" opacity="0.3" />
          <path d="M344 206 L332 261" strokeWidth="2" opacity="0.26" />
        </g>
        <g fill="#b9d6d4" opacity="0.5">
          <path d="M150 289 Q156 301 151 312 Q146 301 150 289 Z" />
          <path d="M212 340 Q218 351 213 363 Q208 352 212 340 Z" />
          <path d="M280 254 Q286 265 281 276 Q276 265 280 254 Z" />
          <path d="M379 278 Q385 291 380 302 Q375 291 379 278 Z" />
          <circle cx="174" cy="327" r="2.4" /><circle cx="242" cy="216" r="2" /><circle cx="324" cy="314" r="2.2" />
          <circle cx="399" cy="333" r="2.6" /><circle cx="139" cy="335" r="1.8" /><circle cx="293" cy="223" r="1.7" />
        </g>
        <path d="M122 218 Q208 206 299 217" fill="none" stroke="#07161c" strokeWidth="18" opacity="0.16" />
      </g>
      <g filter="url(#ink-rough)">
        <path d="M260 190 L276 190 L275 478 L260 479 Z" fill="#4a3c2e" stroke="#061113" strokeWidth="3.5" />
        <path d="M113 326 L422 320 L422 338 L113 344 Z" fill="#4b3d30" stroke="#061113" strokeWidth="4" />
        <path d="M117 473 L423 465" fill="none" stroke="#071316" strokeWidth="5" />
      </g>
      <path d="M264 196 L268 196 L267 472 L263 473 Z" fill="#8e7a59" opacity="0.35" />
      <path d="M122 328 L416 322" fill="none" stroke="#927e5f" strokeWidth="1.6" opacity="0.42" />
      <path d="M98 177 Q266 167 431 176" fill="none" stroke="#b29566" strokeWidth="2" opacity="0.5" />
      {/* 窗帘杆与两侧布帘 */}
      <path d="M73 177 Q266 165 464 173" fill="none" stroke="#061215" strokeWidth="11" />
      <path d="M74 175 Q266 163 463 171" fill="none" stroke="#a08457" strokeWidth="4.5" />
      <circle cx="72" cy="177" r="9" fill="#8a6d46" stroke="#061215" strokeWidth="3" />
      <circle cx="466" cy="172" r="9" fill="#8a6d46" stroke="#061215" strokeWidth="3" />
      <g filter="url(#ink-rough)">
        <path d="M92 183 L139 181 Q132 247 139 310 Q128 346 143 402 Q137 458 152 505 L92 512 Q107 437 97 371 Q109 302 93 248 Z" fill="#796648" stroke="#071316" strokeWidth="4.5" />
        <path d="M437 181 L407 183 Q416 247 406 314 Q417 355 405 411 Q414 465 406 501 L451 497 Q438 426 450 365 Q438 304 452 246 Z" fill="#756347" stroke="#071316" strokeWidth="4.5" />
      </g>
      <g fill="none" stroke="#c1aa7d" strokeWidth="2" opacity="0.35">
        <path d="M108 192 Q122 264 111 344 Q121 405 112 489 M126 190 Q119 258 127 320 Q119 390 131 490" />
        <path d="M424 191 Q434 270 420 346 Q432 401 422 486 M439 191 Q428 269 438 348 Q428 405 437 483" />
      </g>
      <g fill="none" stroke="#2e2d24" strokeWidth="2.3" opacity="0.52">
        <path d="M100 200 Q110 284 101 359M444 201 Q432 273 445 356" />
      </g>
      <path d="M100 349 Q118 360 138 351 M409 354 Q430 360 449 346" fill="none" stroke="#b1955e" strokeWidth="6" />
      <circle cx="96" cy="185" r="5" fill="#273e3d" stroke="#061215" strokeWidth="2" />
      <circle cx="112" cy="184" r="5" fill="#273e3d" stroke="#061215" strokeWidth="2" />
      <circle cx="432" cy="183" r="5" fill="#273e3d" stroke="#061215" strokeWidth="2" />
      <circle cx="446" cy="182" r="5" fill="#273e3d" stroke="#061215" strokeWidth="2" />
      {/* 窗台、旧花盆与小物 */}
      <g filter="url(#ink-rough)">
        <path d="M82 486 L446 476 L463 497 L77 512 Z" fill="#6c553b" stroke="#061215" strokeWidth="5" />
        <path d="M82 486 L446 476" fill="none" stroke="#c0a273" strokeWidth="2" opacity="0.46" />
        <path d="M77 512 L463 497 L460 511 L78 526 Z" fill="#31261e" stroke="#061215" strokeWidth="4" />
      </g>
      <path d="M100 519 Q262 513 438 504" fill="none" stroke="#061318" strokeWidth="3" opacity="0.5" />
      <g filter="url(#ink-small)">
        <path d="M121 481 Q130 475 144 480 L140 491 L127 492 Z" fill="#ccb791" stroke="#0b1718" strokeWidth="2.4" />
        <path d="M129 483 Q135 480 139 483" fill="none" stroke="#776a53" strokeWidth="1.2" />
        <path d="M389 474 L418 473 L414 490 L382 492 Z" fill="#8d5841" stroke="#071315" strokeWidth="3" />
        <path d="M384 481 L416 480" fill="none" stroke="#c48e67" strokeWidth="1.8" opacity="0.54" />
        <path d="M399 474 Q396 453 384 439 M402 475 Q405 449 416 431 M405 463 Q420 452 432 450" fill="none" stroke="#071315" strokeWidth="5" />
        <path d="M399 474 Q396 453 384 439 M402 475 Q405 449 416 431 M405 463 Q420 452 432 450" fill="none" stroke="#4b725d" strokeWidth="2.5" />
        <path d="M387 442 Q375 434 374 425 Q390 430 395 452 Z M416 434 Q424 418 437 421 Q433 438 419 451 Z" fill="#527b65" stroke="#0b1a19" strokeWidth="2" />
        <path d="M407 462 Q422 449 435 453 Q430 469 415 470 Z" fill="#466e5b" stroke="#0b1a19" strokeWidth="2" />
      </g>
      <path d="M394 491 Q401 498 409 491" fill="none" stroke="#0b1719" strokeWidth="2" opacity="0.5" />

      {/* 床头上方的小壁架：旧书、暖水瓶、相框、收音机 */}
      <path d="M478 332 Q662 338 864 325 L864 342 Q660 352 476 345 Z" fill="#071416" opacity="0.42" />
      <g filter="url(#ink-rough)">
        <path d="M466 310 Q650 319 882 307 L882 327 Q650 340 467 331 Z" fill="#5a4732" stroke="#061215" strokeWidth="5" />
        <path d="M469 313 Q652 322 879 310" fill="none" stroke="#b29362" strokeWidth="1.7" opacity="0.42" />
        <path d="M489 331 L489 367 L523 332 Z M821 322 L821 359 L853 325 Z" fill="#37483c" stroke="#061215" strokeWidth="4" />
      </g>
      <g filter="url(#ink-soft)">
        <rect x="485" y="267" width="18" height="45" fill="#7d493c" stroke="#071315" strokeWidth="3" />
        <rect x="505" y="257" width="21" height="55" fill="#375751" stroke="#071315" strokeWidth="3" />
        <rect x="528" y="275" width="16" height="37" fill="#aa8d5b" stroke="#071315" strokeWidth="3" />
        <path d="M491 275H497M491 282H497M512 266H519M512 275H519M512 286H519M534 283H538M534 292H538" fill="none" stroke="#e4c997" strokeWidth="1.7" opacity="0.68" />
        <path d="M547 311 L561 270 L578 275 L565 315 Z" fill="#6c5140" stroke="#071315" strokeWidth="3" />
        <rect x="590" y="261" width="30" height="51" rx="5" fill="#5e7669" stroke="#071315" strokeWidth="3.5" />
        <rect x="593" y="255" width="24" height="8" rx="2" fill="#b38d57" stroke="#071315" strokeWidth="2.5" />
        <rect x="594" y="298" width="22" height="8" rx="2" fill="#b38d57" stroke="#071315" strokeWidth="2.3" />
        <path d="M620 272 Q637 270 635 287 Q633 299 620 296" fill="none" stroke="#071315" strokeWidth="8" />
        <path d="M620 272 Q637 270 635 287 Q633 299 620 296" fill="none" stroke="#839786" strokeWidth="3.5" />
        <path d="M598 267 Q598 287 600 301" fill="none" stroke="#d6d3b4" strokeWidth="1.8" opacity="0.5" />
        <rect x="640" y="266" width="65" height="46" rx="2" fill="#544032" stroke="#071315" strokeWidth="3.5" />
        <rect x="648" y="273" width="49" height="32" fill="#b09a79" stroke="#241f17" strokeWidth="2" />
        <circle cx="673" cy="283" r="7" fill="#5d5849" />
        <path d="M659 303 Q662 287 673 287 Q686 288 689 304 Z" fill="#4f5044" />
        <path d="M667 268L680 260" fill="none" stroke="#61533d" strokeWidth="5" />
        <rect x="708" y="273" width="78" height="38" rx="6" fill="#6f4d38" stroke="#071315" strokeWidth="3.5" />
        <path d="M724 281L764 280" fill="none" stroke="#bd9a6e" strokeWidth="1.6" opacity="0.5" />
        <g fill="none" stroke="#2e2821" strokeWidth="2">
          <path d="M728 286H761M726 291H763M725 296H764M726 301H763" />
        </g>
        <circle cx="775" cy="295" r="5.5" fill="#344b48" stroke="#071315" strokeWidth="2.3" />
        <circle cx="773" cy="295" r="4.3" fill="none" stroke="#d0ac70" strokeWidth="1.8" />
        <path d="M718 272 Q743 254 772 271" fill="none" stroke="#071315" strokeWidth="5" />
        <path d="M718 271 Q743 256 772 270" fill="none" stroke="#a8885a" strokeWidth="2.2" />
        <rect x="803" y="288" width="30" height="23" rx="3" fill="#7b8872" stroke="#071315" strokeWidth="3" />
        <rect x="807" y="282" width="22" height="7" rx="1" fill="#af8a54" stroke="#071315" strokeWidth="2.2" />
        <path d="M809 300 Q816 294 823 299" fill="none" stroke="#d6d1ac" strokeWidth="1.5" opacity="0.46" />
      </g>
      <path d="M614 325 H630 M930 311 H950" fill="none" stroke="#9d8b6c" strokeWidth="2" opacity="0.4" />

      {/* 窄床：叠被、枕头和磨亮的铁床架 */}
      <g>
        <path d="M457 574 L458 340 Q460 321 475 334 L480 379 L496 383 L499 360 Q506 341 514 363 L514 572 Z" fill="#4d4133" stroke="#061115" strokeWidth="4.5" filter="url(#ink-rough)" />
        <path d="M486 389 L489 542 M499 388 L502 542" fill="none" stroke="#0b181b" strokeWidth="3.2" />
        <circle cx="469" cy="329" r="10" fill="#756247" stroke="#061115" strokeWidth="3.5" />
        <circle cx="507" cy="351" r="8" fill="#67553e" stroke="#061115" strokeWidth="3" />
        <path d="M466 358 L471 549" fill="none" stroke="#b1976e" strokeWidth="1.6" opacity="0.42" />
        <g filter="url(#ink-rough)">
          <path d="M501 424 Q672 412 845 419 L863 433 L864 558 L850 568 L503 574 Z" fill="#504333" stroke="#061115" strokeWidth="5" />
          <path d="M503 436 Q673 425 850 431 L851 509 L503 523 Z" fill="#b9a98a" stroke="#071316" strokeWidth="4" />
          <path d="M507 445 Q672 436 846 440 L845 495 L508 512 Z" fill="#ccbb9a" opacity="0.74" />
        </g>
        <path d="M512 449 Q546 440 586 442 Q602 444 602 458 L600 481 Q554 486 512 479 Z" fill="#d6c7a7" stroke="#0a1719" strokeWidth="3.5" filter="url(#ink-soft)" />
        <path d="M517 456 Q548 450 589 451 M519 464 Q547 460 581 460 M520 473 Q555 468 596 470" fill="none" stroke="#8d816b" strokeWidth="1.6" opacity="0.56" />
        <path d="M531 446 Q538 450 541 455" fill="none" stroke="#8d816b" strokeWidth="1.5" opacity="0.5" />
        <path d="M611 456 Q688 444 846 451 L846 514 L611 521 Z" fill="#746b59" opacity="0.68" />
        <g opacity="0.38" fill="none" stroke="#d6c39a" strokeWidth="1.7">
          <path d="M630 468 Q655 459 674 468 Q693 477 714 468 Q737 459 758 468 Q783 477 802 467 M636 487 Q655 479 677 487 Q699 495 723 487 Q747 479 769 487 Q790 495 813 486" />
        </g>
        <g filter="url(#ink-soft)">
          <path d="M651 423 Q739 413 829 423 L841 440 Q752 431 647 443 Z" fill="#c0ab82" stroke="#0a1718" strokeWidth="3.5" />
          <path d="M661 436 Q745 427 834 439 L831 465 Q750 456 659 467 Z" fill="#5d7474" stroke="#0a1718" strokeWidth="3.5" />
          <path d="M655 461 Q746 451 838 462 L833 486 Q748 478 653 489 Z" fill="#b29970" stroke="#0a1718" strokeWidth="3.5" />
          <path d="M666 440 Q746 433 824 442 M663 465 Q748 457 829 467" fill="none" stroke="#dac99f" strokeWidth="1.7" opacity="0.48" />
          <path d="M671 446 L659 460 M690 445 L680 458 M716 445 L704 459 M744 445 L732 458 M772 446 L760 459 M802 449 L789 461" fill="none" stroke="#273d3f" strokeWidth="1.6" opacity="0.56" />
          <path d="M683 427 Q732 421 781 426 M680 471 Q747 463 811 470" fill="none" stroke="#504a3b" strokeWidth="1.6" opacity="0.48" />
        </g>
        <path d="M833 421 Q844 420 846 440 L861 446 L859 558 L844 566 L842 445 Z" fill="#574633" stroke="#061115" strokeWidth="4" filter="url(#ink-soft)" />
        <path d="M503 518 Q672 510 847 505" fill="none" stroke="#1d2b2a" strokeWidth="4" opacity="0.76" />
        <path d="M532 531 L822 520 L817 558 L531 563 Z" fill="#253432" opacity="0.72" />
        <path d="M607 537 Q652 531 710 535 L708 562 Q653 567 608 561 Z" fill="#756049" stroke="#071315" strokeWidth="3.5" filter="url(#ink-soft)" />
        <path d="M620 545 Q657 540 696 543 M622 551 Q657 547 694 549" fill="none" stroke="#b3996e" strokeWidth="2" opacity="0.45" />
        <path d="M574 536 V562 M747 528 V558" fill="none" stroke="#0a171a" strokeWidth="4" />
        <path d="M497 558 Q520 562 531 562 M820 553 Q845 553 867 548" fill="none" stroke="#172627" strokeWidth="3" opacity="0.72" />
      </g>

      {/* 右墙上的旧挂钟与墙面小痕 */}
      <g transform="translate(1370 174)">
        <path d="M-36 -65 L0 -82 L37 -66" fill="none" stroke="#061215" strokeWidth="6" />
        <circle cx="0" cy="4" r="53" fill="#071316" opacity="0.42" />
        <circle cx="0" cy="0" r="51" fill="#453629" stroke="#061215" strokeWidth="5" filter="url(#ink-rough)" />
        <circle cx="0" cy="0" r="42" fill="#c6b18a" stroke="#171e1b" strokeWidth="3" />
        <circle cx="0" cy="0" r="42" fill="url(#paper-fibers)" opacity="0.7" />
        <circle cx="0" cy="0" r="36" fill="none" stroke="#7d6b4f" strokeWidth="1.2" opacity="0.6" />
        <g fill="none" stroke="#37423b" strokeWidth="2.2" strokeLinecap="round">
          <path d="M0 -36V-29M18 -31L15 -25M31 -18L25 -15M36 0H29M31 18L25 15M18 31L15 25M0 36V29M-18 31L-15 25M-31 18L-25 15M-36 0H-29M-31 -18L-25 -15M-18 -31L-15 -25" />
        </g>
        <path d="M0 3V-24M0 3L15 14" fill="none" stroke="#2d332b" strokeWidth="4" strokeLinecap="round" />
        <circle cx="0" cy="0" r="5" fill="#a7824b" stroke="#25231b" strokeWidth="2" />
        <path d="M-28 -14 Q-18 -31 2 -34" fill="none" stroke="#f1e3c4" strokeWidth="2" opacity="0.35" />
        <path d="M-35 22 Q-28 32 -17 37" fill="none" stroke="#5f503b" strokeWidth="2" opacity="0.45" />
      </g>
      <path d="M1380 243 Q1372 278 1382 302" fill="none" stroke="#0b1d20" strokeWidth="3" opacity="0.45" />
      <path d="M1454 262 Q1470 272 1462 288" fill="none" stroke="#a1ad91" strokeWidth="2" opacity="0.28" />
      <g fill="none" stroke="#c0b392" strokeWidth="1.3" opacity="0.28">
        <path d="M448 128 Q482 118 508 130 M1222 96 Q1270 112 1316 100 M952 316 Q1002 303 1048 313" />
      </g>

      {/* 左下出口：半开的木门与门外冷蓝的走廊 */}
      <path d="M27 611 L160 601 L169 867 L25 880 Z" fill="#051012" opacity="0.46" />
      <path d="M124 850 L151 847 L222 1000 L112 1000 Z" fill="#8cb6b1" opacity="0.075" />
      <g filter="url(#ink-rough)">
        <path d="M31 605 L162 598 L166 860 L31 870 Z" fill="#493b2f" stroke="#061114" strokeWidth="6" />
        <path d="M46 618 L150 612 L153 848 L48 855 Z" fill="#18323d" stroke="#061114" strokeWidth="4" />
        <path d="M49 621 L121 626 L124 847 L49 852 Z" fill="#534537" stroke="#061114" strokeWidth="4.5" />
        <path d="M60 633 L109 636 L110 688 L60 686 Z M60 705 L110 708 L111 771 L61 769 Z M62 789 L112 791 L113 833 L62 838 Z" fill="#43372c" stroke="#071416" strokeWidth="3" />
      </g>
      <path d="M121 627 L150 614 L153 846 L125 847 Z" fill="url(#dutyExitShade)" stroke="#061215" strokeWidth="3.5" />
      <path d="M137 630 L138 843" fill="none" stroke="#7ba2a3" strokeWidth="3" opacity="0.48" />
      <path d="M128 630 L129 843" fill="none" stroke="#061317" strokeWidth="3.2" opacity="0.56" />
      <path d="M138 690 L146 686 M139 732 L147 728 M139 772 L148 768" fill="none" stroke="#456b70" strokeWidth="2" opacity="0.6" />
      <path d="M128 834 L150 832 L152 846 L128 849 Z" fill="#0c2028" />
      <g fill="none" stroke="#8f7858" strokeWidth="1.4" opacity="0.38">
        <path d="M54 640 Q78 646 117 637 M55 713 Q82 720 117 712 M56 797 Q87 803 120 795" />
        <path d="M70 661 Q75 695 67 708M78 742 Q70 786 79 824" />
      </g>
      <g fill="none">
        <path d="M118 722 Q130 728 143 720" stroke="#061215" strokeWidth="13" />
        <path d="M118 722 Q130 728 143 720" stroke="#9b814e" strokeWidth="6" />
        <circle cx="121" cy="723" r="7" fill="#b5935b" stroke="#151b18" strokeWidth="2.5" />
        <circle cx="121" cy="722" r="2.1" fill="#f0d292" opacity="0.6" />
      </g>
      <g fill="#1d3133" stroke="#061215" strokeWidth="2.8">
        <path d="M47 627 L57 627 L57 660 L47 660 Z M48 699 L58 699 L58 729 L48 730 Z M49 798 L59 798 L60 828 L49 829 Z" />
      </g>
      <path d="M48 858 L166 847 L172 867 L47 881 Z" fill="#3a4a42" stroke="#061215" strokeWidth="4.5" filter="url(#ink-rough)" />
      <path d="M58 863 L160 854" fill="none" stroke="#a3a78f" strokeWidth="1.6" opacity="0.34" />
      <path d="M150 608 Q165 650 163 704M47 855 Q90 866 124 855" fill="none" stroke="#9b8464" strokeWidth="1.4" opacity="0.3" />
      {/* 门边的小伞桶 */}
      <g filter="url(#ink-soft)">
        <path d="M180 798 L226 795 L221 860 L186 863 Z" fill="#344a43" stroke="#061215" strokeWidth="4" />
        <ellipse cx="203" cy="798" rx="23" ry="7" fill="#12272b" stroke="#061215" strokeWidth="3" />
        <path d="M197 801 Q190 764 206 741 Q213 768 211 802" fill="#213639" stroke="#061215" strokeWidth="5" />
        <path d="M199 800 Q194 769 205 750" fill="none" stroke="#5c7770" strokeWidth="2.2" opacity="0.55" />
        <path d="M208 742 Q216 738 223 742" fill="none" stroke="#061215" strokeWidth="5" />
        <path d="M190 831 Q205 827 219 830" fill="none" stroke="#8b9b86" strokeWidth="1.6" opacity="0.34" />
      </g>
      <path d="M187 863 Q202 870 220 860" fill="none" stroke="#071316" strokeWidth="3" opacity="0.5" />
      <path d="M66 896 L150 887 L168 917 L74 929 Z" fill="#4a3e31" stroke="#071316" strokeWidth="3.5" filter="url(#ink-soft)" />
      <path d="M79 902 L145 894 M82 908 L151 900 M84 915 L155 906" fill="none" stroke="#8d7a5c" strokeWidth="2" opacity="0.48" />

      {/* 登记簿木桌、桌下阴影与椅凳 */}
      <ellipse cx="709" cy="869" rx="263" ry="43" fill="#041013" opacity="0.58" />
      <g filter="url(#ink-rough)">
        <path d="M492 820 L530 816 L532 888 Q510 896 492 884 Z" fill="#3a2b21" stroke="#061114" strokeWidth="5" />
        <path d="M886 804 L919 800 L923 876 Q906 886 891 878 Z" fill="#3b2c22" stroke="#061114" strokeWidth="5" />
        <path d="M478 686 Q704 702 928 675 L922 810 Q709 834 494 820 Z" fill="url(#dutyTableFront)" stroke="#061114" strokeWidth="5.5" />
        <path d="M500 704 L554 706 L558 801 L503 798 Z M866 696 L910 692 L907 786 L865 792 Z" fill="#382c24" opacity="0.68" stroke="#071316" strokeWidth="3" />
        <path d="M576 711 L844 697 L840 780 L580 796 Z" fill="#5a4532" stroke="#061114" strokeWidth="4" />
        <path d="M588 722 L831 710 L829 767 L590 781 Z" fill="none" stroke="#a48a63" strokeWidth="1.5" opacity="0.45" />
        <path d="M680 749 Q705 760 733 746 L732 761 Q707 774 681 764 Z" fill="#221c17" stroke="#071215" strokeWidth="3" />
        <path d="M682 748 Q706 759 732 746" fill="none" stroke="#bb995e" strokeWidth="4" />
        <path d="M674 746 L688 749 L685 765 L674 762 Z M724 746 L738 742 L742 757 L729 764 Z" fill="#8e784e" stroke="#071215" strokeWidth="2.3" />
        <circle cx="707" cy="784" r="9" fill="#1b1b16" stroke="#071215" strokeWidth="2.5" />
        <path d="M707 779 L707 785 L711 788" fill="none" stroke="#c7a66b" strokeWidth="2" />
        <path d="M548 585 Q704 569 899 578 L931 657 Q712 684 478 669 Z" fill="url(#dutyTableTop)" stroke="#061114" strokeWidth="5.5" />
        <path d="M478 669 Q712 684 931 657 L928 676 Q707 702 478 687 Z" fill="#30231c" stroke="#061114" strokeWidth="4.5" />
      </g>
      <path d="M555 588 Q710 575 892 583" fill="none" stroke="#c6a878" strokeWidth="2.2" opacity="0.46" />
      <path d="M490 681 Q708 695 920 671" fill="none" stroke="#9c8060" strokeWidth="1.7" opacity="0.44" />
      <g fill="none" stroke="#34261d" strokeWidth="1.8" opacity="0.68">
        <path d="M531 608 Q627 599 720 603 Q827 599 899 598 M520 643 Q614 633 706 637 Q813 636 907 622" />
        <path d="M617 594 Q638 612 626 637 M843 595 Q862 611 851 632 M577 699 Q590 741 582 793 M862 706 Q855 737 866 777" />
      </g>
      <g fill="none" stroke="#d2b182" strokeWidth="1.2" opacity="0.3">
        <path d="M536 617 Q619 610 700 612 M552 652 Q694 644 830 641 M860 611 Q884 607 903 605" />
      </g>
      <path d="M579 800 L833 785" fill="none" stroke="#a58b65" strokeWidth="1.5" opacity="0.3" />
      <g transform="translate(874 634)">
        <ellipse cx="0" cy="18" rx="20" ry="6" fill="#071316" opacity="0.55" />
        <path d="M-12 17 L-10 -8 Q0 -13 10 -8 L13 17 Q0 23 -12 17 Z" fill="#243d42" stroke="#061114" strokeWidth="3.2" filter="url(#ink-soft)" />
        <rect x="-7" y="-19" width="14" height="11" rx="2" fill="#a88854" stroke="#061114" strokeWidth="2.5" />
        <path d="M-6 -14 H6" fill="none" stroke="#dec28d" strokeWidth="1.6" opacity="0.58" />
        <rect x="-7" y="0" width="15" height="10" rx="1" fill="#cab68e" opacity="0.8" />
        <path d="M-4 4H4M-4 7H2" fill="none" stroke="#4d5246" strokeWidth="1" />
        <path d="M-8 12 Q-11 0 -7 -6" fill="none" stroke="#82a19c" strokeWidth="1.5" opacity="0.42" />
      </g>

      {/* 绿罩台灯、暖光与摊开的硬皮日志 */}
      <ellipse cx="548" cy="593" rx="45" ry="12" fill="#111512" opacity="0.58" />
      <g filter="url(#ink-soft)">
        <ellipse cx="548" cy="588" rx="38" ry="10" fill="#ad8449" stroke="#061114" strokeWidth="4" />
        <ellipse cx="546" cy="585" rx="29" ry="6.5" fill="#d1a860" opacity="0.66" />
        <path d="M547 583 Q537 551 543 519 L553 519 Q548 553 558 582 Z" fill="#a47e45" stroke="#061114" strokeWidth="4" />
        <path d="M544 521 Q544 547 550 572" fill="none" stroke="#f0ca82" strokeWidth="2" opacity="0.67" />
        <path d="M548 577 Q557 567 570 571" fill="none" stroke="#715634" strokeWidth="5" />
      </g>
      <circle cx="550" cy="513" r="238" fill="url(#lamp-glow)" opacity="0.5" />
      <circle cx="548" cy="512" r="106" fill="url(#dutyLampCore)" opacity="0.54" />
      <g filter="url(#ink-rough)">
        <path d="M487 506 Q491 453 548 449 Q604 451 609 507 Q555 525 487 506 Z" fill="#355f4d" stroke="#061114" strokeWidth="5" />
        <path d="M499 498 Q509 463 547 458 Q532 476 527 503 Q510 507 499 498 Z" fill="#78977c" opacity="0.48" />
        <path d="M491 507 Q553 525 607 507 L598 519 Q549 533 499 520 Z" fill="#192b25" />
        <path d="M491 508 Q550 525 607 507" fill="none" stroke="#d6a858" strokeWidth="5" />
        <ellipse cx="549" cy="514" rx="47" ry="7" fill="#ffe0a0" opacity="0.88" />
        <circle cx="549" cy="521" r="11" fill="#ffdf99" stroke="#e7b361" strokeWidth="2" />
        <path d="M585 517 L588 537" fill="none" stroke="#c8a160" strokeWidth="2" />
        <circle cx="588" cy="541" r="3.6" fill="#d4ac64" stroke="#1a1712" strokeWidth="1.6" />
      </g>
      <path d="M492 510 Q548 528 607 510" fill="none" stroke="#f5d28d" strokeWidth="1.5" opacity="0.42" />
      <g fill="none" stroke="#ffe0a0" strokeWidth="2" opacity="0.16">
        <path d="M500 529 Q478 562 460 601M584 530 Q602 558 621 589M541 535 L538 585" />
      </g>
      {/* 摊开的硬皮日志与阅读光锥 */}
      <path d="M591 594 L704 579 L845 588 L841 692 L706 702 L589 692 Z" fill="#061113" opacity="0.52" />
      <g filter="url(#ink-rough)">
        <path d="M586 588 Q654 579 705 573 Q771 574 846 585 L843 691 Q777 701 706 702 Q646 696 586 689 Z" fill="#202b25" stroke="#061114" strokeWidth="5.5" />
        <path d="M594 591 L700 580 L704 686 L592 690 Z" fill="#ddc79c" stroke="#3d3225" strokeWidth="2.2" />
        <path d="M706 580 L835 591 L832 682 L708 687 Z" fill="#ead8b7" stroke="#3d3225" strokeWidth="2.2" />
        <path d="M591 689 Q649 696 705 690 Q773 690 843 691 L841 701 Q773 709 705 702 Q643 704 588 697 Z" fill="#b79d72" stroke="#372b20" strokeWidth="2.5" />
        <path d="M588 597 Q588 644 590 686 M843 592 Q846 638 840 682" fill="none" stroke="#8f7751" strokeWidth="2.2" opacity="0.66" />
      </g>
      <path d="M700 580 Q711 628 705 695" fill="none" stroke="#2b241b" strokeWidth="6" />
      <path d="M707 581 Q716 628 710 691" fill="none" stroke="#c7aa7c" strokeWidth="2" opacity="0.72" />
      <path d="M598 593 L698 584" fill="none" stroke="#f2e1bb" strokeWidth="1.5" opacity="0.52" />
      <path d="M711 585 L831 595" fill="none" stroke="#f5e9ca" strokeWidth="1.5" opacity="0.59" />
      <g fill="none" stroke="#89785b" strokeWidth="1" opacity="0.53">
        <path d="M604 621 L690 614M603 637 L691 630M603 653 L692 646M601 670 L693 663" />
        <path d="M719 613 L822 621M719 629 L824 637M719 645 L823 653M718 662 L823 670M718 676 L822 681" />
      </g>
      <text x="605" y="612" fill="#322c21" fontSize="15" letterSpacing="1" fontFamily="KaiTi, STKaiti, serif">十一月七日</text>
      <text x="605" y="633" fill="#38362b" fontSize="11.5" fontFamily="KaiTi, STKaiti, serif">值班人　周有德</text>
      <text x="604" y="650" fill="#2e3e43" fontSize="11" fontFamily="KaiTi, STKaiti, serif">21:30　胸口发闷，</text>
      <text x="611" y="668" fill="#2e3e43" fontSize="11.5" fontFamily="KaiTi, STKaiti, serif">先去躺一会儿。</text>
      <text x="722" y="610" fill="#322c21" fontSize="14" letterSpacing="3" fontFamily="KaiTi, STKaiti, serif">值班记事</text>
      <g fill="none" stroke="#2b3d44" strokeWidth="1.8" strokeLinecap="round">
        <path d="M722 622 L791 626 M722 638 Q744 632 763 640 T806 642 M722 652 Q741 648 756 653 T795 656" />
        <path d="M722 667 L780 669M722 675 L766 677" />
      </g>
      <g fill="none" stroke="#6e5e43" strokeWidth="1.2">
        <rect x="798" y="621" width="10" height="10" />
        <rect x="798" y="637" width="10" height="10" />
        <rect x="798" y="655" width="10" height="10" />
        <path d="M800 626L803 630L808 622M800 642L803 646L808 639" />
      </g>
      <g transform="rotate(-5 805 679)" opacity="0.59">
        <circle cx="805" cy="678" r="11" fill="none" stroke="#a74c3d" strokeWidth="2.2" />
        <text x="805" y="683" textAnchor="middle" fill="#a74c3d" fontSize="12" fontFamily="KaiTi, STKaiti, serif">值</text>
      </g>
      <path d="M703 690 L714 690 L719 721 L711 714 L704 722 Z" fill="#9e473d" stroke="#221a16" strokeWidth="2.2" filter="url(#ink-small)" />
      <path d="M610 589 L636 586 L672 593 L688 587 L701 584" fill="none" stroke="#a68e67" strokeWidth="1.8" opacity="0.36" />
      {/* 桌上的钢笔 */}
      <g transform="rotate(12 854 664)" filter="url(#ink-soft)">
        <rect x="823" y="662" width="51" height="7.5" rx="3.5" fill="#182b2c" stroke="#061114" strokeWidth="2.5" />
        <path d="M874 663 L884 665.5 L874 670 Z" fill="#caa45f" stroke="#151813" strokeWidth="1.8" />
        <path d="M832 663.5H858" fill="none" stroke="#82a09a" strokeWidth="1.3" opacity="0.52" />
        <rect x="826" y="660" width="17" height="3" rx="1" fill="#c49a5c" />
      </g>
      <path d="M501 515 L591 515 L852 691 L580 733 Z" fill="url(#dutyLampBeam)" opacity="0.5" pointerEvents="none" />
      <g fill="#ffe0a0" opacity="0.35">
        <circle cx="589" cy="606" r="1.5" /><circle cx="637" cy="586" r="1.1" /><circle cx="789" cy="627" r="1.3" />
        <circle cx="617" cy="661" r="1.2" /><circle cx="766" cy="685" r="1.4" /><circle cx="557" cy="643" r="1.3" />
      </g>

      {/* 桌右侧小圆凳与缺口搪瓷杯 */}
      <ellipse cx="976" cy="757" rx="75" ry="18" fill="#031013" opacity="0.5" />
      <g filter="url(#ink-rough)">
        <path d="M917 642 Q918 695 914 754 L933 758 Q938 701 939 646 Z" fill="#3c2e24" stroke="#061114" strokeWidth="4.5" />
        <path d="M1023 645 Q1023 694 1033 751 L1052 747 Q1041 692 1041 640 Z" fill="#3b2e24" stroke="#061114" strokeWidth="4.5" />
        <path d="M935 704 Q979 716 1027 702" fill="none" stroke="#061114" strokeWidth="12" />
        <path d="M935 703 Q979 715 1027 701" fill="none" stroke="#8d7552" strokeWidth="5" />
        <ellipse cx="976" cy="635" rx="75" ry="22" fill="#49392b" stroke="#061114" strokeWidth="5" />
        <ellipse cx="976" cy="627" rx="69" ry="17" fill="#766044" stroke="#061114" strokeWidth="3.5" />
      </g>
      <path d="M917 625 Q974 606 1031 622" fill="none" stroke="#d1b17d" strokeWidth="1.7" opacity="0.42" />
      <path d="M948 642 Q957 649 972 647M999 651 Q1018 646 1028 636" fill="none" stroke="#392c22" strokeWidth="1.6" opacity="0.6" />
      <ellipse cx="928" cy="634" rx="22" ry="6.5" fill="none" stroke="#604a34" strokeWidth="3.2" opacity="0.58" transform="rotate(-5 928 634)" />
      <path d="M898 642 Q910 647 918 642" fill="none" stroke="#5a4431" strokeWidth="2" opacity="0.5" />
      {/* 茶汽 */}
      <g fill="none" stroke="#eadcc3" strokeLinecap="round" opacity="0.25" filter="url(#mid-blur)">
        <path d="M957 562 Q944 546 958 531 Q968 518 958 504" strokeWidth="5" />
        <path d="M978 558 Q991 540 979 523" strokeWidth="4" />
        <path d="M940 555 Q929 541 941 525" strokeWidth="3" />
      </g>
      <ellipse cx="974" cy="640" rx="37" ry="10" fill="#1a1410" opacity="0.47" />
      {/* 杯把 */}
      <g filter="url(#ink-soft)">
        <path d="M1005 588 Q1047 578 1044 609 Q1041 638 1004 634" fill="none" stroke="#061114" strokeWidth="14" />
        <path d="M1005 588 Q1047 578 1044 609 Q1041 638 1004 634" fill="none" stroke="#bdb59e" strokeWidth="7" />
        <path d="M1017 590 Q1035 587 1035 607" fill="none" stroke="#efe5ce" strokeWidth="2" opacity="0.62" />
        <path d="M1007 635 Q1040 638 1044 612" fill="none" stroke="#5e6f6b" strokeWidth="2" opacity="0.4" />
      </g>
      {/* 搪瓷杯身 */}
      <g filter="url(#ink-soft)">
        <path d="M934 570 Q934 607 945 635 Q970 650 997 637 Q1005 607 1008 571 Z" fill="#cfc7b1" stroke="#061114" strokeWidth="4.5" />
        <path d="M990 572 Q998 604 990 638 Q979 646 969 644 Q990 610 982 570 Z" fill="#7b8a80" opacity="0.44" />
        <path d="M943 585 Q942 608 950 628" fill="none" stroke="#f1e7d0" strokeWidth="3.2" opacity="0.56" />
        <path d="M934 582 Q969 593 1007 582" fill="none" stroke="#315a69" strokeWidth="6" />
        <path d="M935 589 Q970 600 1007 589" fill="none" stroke="#8ba6a3" strokeWidth="1.5" opacity="0.52" />
        <ellipse cx="971" cy="571" rx="37" ry="11" fill="#d9d0b8" stroke="#061114" strokeWidth="4" />
        <ellipse cx="971" cy="573" rx="29" ry="7.5" fill="#5c3d29" stroke="#36251a" strokeWidth="1.8" />
        <path d="M950 572 Q964 566 979 569" fill="none" stroke="#d8b785" strokeWidth="2" opacity="0.52" />
        <path d="M937 575 L947 582 L952 578 L959 584 L952 591 L941 588 L934 582 Z" fill="#303c3b" stroke="#0a1517" strokeWidth="2.2" />
        <path d="M941 582 L949 585" fill="none" stroke="#0c181c" strokeWidth="2" />
        <path d="M932 602 Q944 618 943 634" fill="none" stroke="#273f42" strokeWidth="2.2" opacity="0.54" />
        <path d="M979 606 L983 618 L996 618 L986 626 L989 639 L978 631 L967 639 L970 626 L960 618 L973 618 Z" fill="#a74d40" opacity="0.76" />
        <circle cx="978" cy="620" r="2.2" fill="#e3c88c" opacity="0.44" />
        <path d="M992 627 Q997 636 986 642" fill="none" stroke="#8d4b3e" strokeWidth="2" opacity="0.46" />
      </g>
      <g filter="url(#ink-soft)">
        <path d="M1008 630 Q1024 630 1022 641 Q1019 648 1008 646" fill="none" stroke="#061114" strokeWidth="4" />
        <path d="M1008 631 Q1021 632 1019 641" fill="none" stroke="#d4c9b0" strokeWidth="1.6" opacity="0.64" />
      </g>
      <g fill="none" stroke="#e0cda4" strokeWidth="1.5" opacity="0.42">
        <path d="M937 586 L945 589M935 609 L938 621" />
      </g>

      {/* 椅背上的旧制服：空着领口，肩章摘下，纽扣松垂 */}
      <ellipse cx="1236" cy="784" rx="133" ry="30" fill="#031013" opacity="0.54" />
      <g filter="url(#ink-rough)">
        <path d="M1118 415 Q1114 390 1139 368 L1272 354 Q1320 368 1340 410 L1332 622 L1124 642 Z" fill="#3e3c31" stroke="#061114" strokeWidth="5" />
        <path d="M1121 409 L1146 378 L1143 405 L1157 383 L1319 371 L1306 396 L1330 403 L1324 491 Q1228 469 1126 503 Z" fill="#4b4b3c" stroke="#061114" strokeWidth="4" />
        <path d="M1135 632 Q1235 608 1337 604 L1380 660 L1364 700 Q1246 704 1134 714 Z" fill="#514535" stroke="#061114" strokeWidth="5" />
        <path d="M1148 706 Q1150 743 1147 791 L1176 796 Q1181 754 1185 720 Z" fill="#3a2e25" stroke="#061114" strokeWidth="4.5" />
        <path d="M1324 695 Q1331 733 1334 778 L1365 773 Q1357 728 1351 688 Z" fill="#392e25" stroke="#061114" strokeWidth="4.5" />
        <path d="M1184 704 Q1191 746 1188 785 L1212 783 Q1215 739 1218 711 Z" fill="#302820" stroke="#061114" strokeWidth="4" />
        <path d="M1118 722 Q1256 710 1374 700" fill="none" stroke="#061114" strokeWidth="12" />
        <path d="M1118 721 Q1256 709 1374 699" fill="none" stroke="#7e6d51" strokeWidth="5" />
      </g>
      <path d="M1137 634 Q1231 613 1332 608" fill="none" stroke="#ad9470" strokeWidth="1.8" opacity="0.38" />
      <path d="M1140 687 Q1248 675 1356 668" fill="none" stroke="#1b1713" strokeWidth="3" opacity="0.68" />
      <path d="M1148 720 Q1202 715 1250 713" fill="none" stroke="#ccb28a" strokeWidth="1.6" opacity="0.35" />
      {/* 挂着的旧制服外套 */}
      <g filter="url(#ink-rough)">
        <path d="M1216 347 Q1180 357 1153 376 Q1127 399 1118 454 L1111 553 Q1108 609 1132 643 L1167 633 Q1153 597 1159 542 L1176 483 Q1166 572 1154 626 Q1177 667 1146 705 Q1220 724 1291 702 Q1342 719 1356 677 Q1333 626 1325 552 L1322 462 Q1334 500 1334 565 Q1333 609 1318 640 L1355 628 Q1378 566 1354 478 L1328 393 Q1309 364 1264 348 Q1242 374 1216 347 Z" fill="#304452" stroke="#061114" strokeWidth="5.5" />
        <path d="M1130 432 Q1142 397 1174 378 L1164 461 Q1147 514 1146 560 Q1148 603 1163 634 L1132 643 Q1109 608 1112 554 Z" fill="#3e5360" opacity="0.72" />
        <path d="M1318 434 Q1311 399 1293 378 L1303 468 Q1318 524 1318 574 Q1318 611 1319 638 L1353 628 Q1376 567 1354 481 Z" fill="#263b49" opacity="0.74" />
        <path d="M1207 354 L1177 382 L1180 435 L1226 410 L1238 370 L1222 346 Z" fill="#435b69" stroke="#061114" strokeWidth="3.8" />
        <path d="M1268 355 L1307 384 L1310 436 L1258 412 L1241 375 L1258 348 Z" fill="#3a5261" stroke="#061114" strokeWidth="3.8" />
        <path d="M1191 382 L1192 424 M1294 385 L1291 427" fill="none" stroke="#8ea29f" strokeWidth="1.8" opacity="0.42" />
        <path d="M1239 373 Q1235 395 1237 412 L1244 373 Z" fill="#132832" stroke="#061114" strokeWidth="3" />
      </g>
      <path d="M1224 377 Q1240 393 1259 376 Q1250 407 1243 424 Q1232 404 1224 377 Z" fill="#142b38" stroke="#061114" strokeWidth="3.2" />
      <path d="M1213 359 Q1229 369 1242 384 M1265 357 Q1252 367 1244 384" fill="none" stroke="#8ba2a3" strokeWidth="1.7" opacity="0.44" />
      <path d="M1186 389 Q1212 418 1238 449 L1227 596 L1221 703" fill="none" stroke="#07161e" strokeWidth="3.6" opacity="0.74" />
      <path d="M1295 397 Q1269 428 1246 453 L1259 599 L1271 702" fill="none" stroke="#06151d" strokeWidth="3.4" opacity="0.74" />
      <path d="M1240 417 L1247 464 L1237 592 L1234 698" fill="none" stroke="#869b9b" strokeWidth="1.5" opacity="0.28" />
      <g fill="none" stroke="#071720" strokeWidth="2.3" opacity="0.68">
        <path d="M1140 472 Q1148 524 1136 572M1127 586 Q1128 611 1142 633M1335 478 Q1340 527 1330 566M1327 588 Q1328 614 1323 634" />
        <path d="M1181 574 Q1197 594 1172 620M1281 587 Q1302 603 1291 630M1190 654 Q1224 665 1261 655M1287 672 Q1314 680 1335 673" />
        <path d="M1200 427 Q1218 441 1228 470M1282 432 Q1267 450 1264 471" />
      </g>
      <g fill="none" stroke="#a7b9b2" strokeWidth="1.5" opacity="0.27">
        <path d="M1132 442 Q1121 490 1122 530 M1154 410 Q1163 391 1182 379 M1313 418 Q1327 442 1333 470 M1317 544 Q1320 580 1313 613" />
        <path d="M1186 615 Q1199 640 1192 675M1304 636 Q1302 656 1325 670" />
      </g>
      {/* 两只旧口袋与缝线 */}
      <g filter="url(#ink-soft)">
        <path d="M1184 468 L1233 461 L1238 505 L1235 522 L1185 526 Z" fill="#2b404e" stroke="#06121a" strokeWidth="3.2" />
        <path d="M1188 474 L1229 469 L1233 504 L1190 510 Z" fill="none" stroke="#789093" strokeWidth="1.4" opacity="0.38" strokeDasharray="4 4" />
        <path d="M1262 466 L1311 472 L1310 524 L1259 516 Z" fill="#293f4d" stroke="#06121a" strokeWidth="3.2" />
        <path d="M1266 473 L1306 478 L1305 506 L1265 500 Z" fill="none" stroke="#789093" strokeWidth="1.4" opacity="0.34" strokeDasharray="4 4" />
      </g>
      <circle cx="1210" cy="465" r="5" fill="#a68a58" stroke="#181a15" strokeWidth="2.2" />
      <circle cx="1286" cy="468" r="5" fill="#a68a58" stroke="#181a15" strokeWidth="2.2" />
      <circle cx="1264" cy="515" r="4.3" fill="#7a7059" stroke="#141b19" strokeWidth="2" />
      <path d="M1264 519 Q1270 536 1282 546 Q1278 552 1271 549" fill="none" stroke="#bca776" strokeWidth="2.2" />
      <circle cx="1270" cy="552" r="5.2" fill="#b39962" stroke="#141b18" strokeWidth="2.4" />
      <g fill="none" stroke="#071720" strokeWidth="2.2" opacity="0.72">
        <path d="M1186 474 L1186 522 L1235 514 M1263 475 L1260 512 L1309 520" />
      </g>
      {/* 左肩保留肩章绊，右肩只留拆线后的浅痕 */}
      <path d="M1149 393 L1189 377 L1198 390 L1154 407 Z" fill="#536673" stroke="#07161e" strokeWidth="3" filter="url(#ink-soft)" />
      <circle cx="1161" cy="398" r="3.8" fill="#b4945e" stroke="#171912" strokeWidth="1.8" />
      <circle cx="1182" cy="388" r="3.8" fill="#b4945e" stroke="#171912" strokeWidth="1.8" />
      <g fill="none" stroke="#7e969a" strokeWidth="1.4" opacity="0.45">
        <path d="M1291 389 L1321 399 M1296 385 L1325 395 M1290 394 L1318 404" strokeDasharray="3 4" />
      </g>
      <path d="M1325 404 Q1333 412 1324 422 Q1317 412 1325 404 Z" fill="none" stroke="#66828b" strokeWidth="1.6" opacity="0.46" />
      {/* 袖口磨亮、下摆磨白与线头 */}
      <path d="M1117 613 Q1127 634 1146 636 L1133 648 Q1112 634 1115 603 Z" fill="#72878b" opacity="0.34" />
      <path d="M1324 611 Q1320 629 1316 642 L1340 635 Q1356 621 1356 596 Z" fill="#71888c" opacity="0.25" />
      <g fill="none" stroke="#b5b8a1" strokeWidth="1.7" opacity="0.44">
        <path d="M1144 681 L1159 699 M1151 677 L1168 699 M1175 710 L1181 721 M1346 678 L1338 699 M1340 674 L1330 693" />
      </g>
      <path d="M1146 706 Q1221 722 1291 701 Q1322 712 1354 678" fill="none" stroke="#0a1a21" strokeWidth="4" opacity="0.68" />
      <path d="M1155 702 Q1222 717 1290 697 Q1321 707 1348 682" fill="none" stroke="#819797" strokeWidth="1.3" opacity="0.29" />
      <ellipse cx="1178" cy="380" rx="17" ry="6" fill="#8da0a0" opacity="0.16" transform="rotate(-30 1178 380)" />
      <ellipse cx="1298" cy="383" rx="17" ry="6" fill="#7b949a" opacity="0.13" transform="rotate(27 1298 383)" />

      {/* 椅边布鞋、桌下光斑与前景生活小物 */}
      <g filter="url(#ink-soft)">
        <ellipse cx="1084" cy="912" rx="35" ry="11" fill="#071215" opacity="0.48" />
        <path d="M1053 897 Q1062 879 1090 884 Q1119 886 1122 901 Q1111 913 1085 915 Q1059 915 1053 897 Z" fill="#33403d" stroke="#071316" strokeWidth="3.8" />
        <path d="M1064 892 Q1086 897 1109 897" fill="none" stroke="#7f8f7f" strokeWidth="2" opacity="0.48" />
        <path d="M1058 902 Q1088 911 1118 899" fill="none" stroke="#162629" strokeWidth="2.3" opacity="0.68" />
        <ellipse cx="1136" cy="905" rx="34" ry="10" fill="#071215" opacity="0.44" />
        <path d="M1107 891 Q1116 874 1144 879 Q1174 881 1177 896 Q1165 907 1138 909 Q1114 908 1107 891 Z" fill="#303e3c" stroke="#071316" strokeWidth="3.8" />
        <path d="M1118 886 Q1140 891 1163 891" fill="none" stroke="#7f8f7f" strokeWidth="2" opacity="0.44" />
        <path d="M1112 897 Q1142 905 1172 894" fill="none" stroke="#162629" strokeWidth="2.3" opacity="0.68" />
      </g>
      <g filter="url(#ink-soft)">
        <path d="M1130 678 Q1148 671 1160 681 Q1153 699 1134 706 Q1122 692 1130 678 Z" fill="#a5875c" opacity="0.42" />
        <path d="M1098 632 L1118 626 L1128 652 L1106 662 Z" fill="#394c45" stroke="#071316" strokeWidth="3" />
        <path d="M1044 804 L1082 785 L1096 805 L1057 826 Z" fill="#bba27b" opacity="0.8" stroke="#071316" strokeWidth="2.3" />
        <path d="M1054 808 L1080 795 M1060 814 L1085 802" fill="none" stroke="#71634d" strokeWidth="1.4" opacity="0.62" />
      </g>
      <path d="M390 773 Q404 786 394 801 M1550 696 Q1545 716 1556 731" fill="none" stroke="#07161a" strokeWidth="2.5" opacity="0.45" />
      <g fill="#f4d99f" opacity="0.35">
        <circle cx="482" cy="538" r="1.6" /><circle cx="512" cy="564" r="1.1" /><circle cx="630" cy="565" r="1.3" />
        <circle cx="659" cy="552" r="1.1" /><circle cx="735" cy="571" r="1.5" /><circle cx="827" cy="566" r="1" />
        <circle cx="916" cy="570" r="1.3" /><circle cx="778" cy="592" r="1" /><circle cx="447" cy="566" r="1.2" />
      </g>
      <circle cx="550" cy="505" r="225" fill="url(#lamp-glow)" opacity="0.2" pointerEvents="none" />
      <ellipse cx="742" cy="901" rx="280" ry="53" fill="#e6ad5c" opacity="0.055" pointerEvents="none" />
      <path d="M68 24 Q132 42 202 28 M1178 23 Q1254 43 1338 26 M296 973 Q374 954 438 970 M1304 966 Q1396 947 1484 967" fill="none" stroke="#e8d7b8" strokeWidth="1.1" opacity="0.09" pointerEvents="none" />
      <rect x="0" y="0" width="1600" height="1000" fill="url(#paper-fibers)" opacity="0.7" pointerEvents="none" />
      <rect x="0" y="0" width="1600" height="1000" fill="url(#vignette)" pointerEvents="none" />
    </svg>
  );
}
