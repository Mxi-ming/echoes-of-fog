import type { SceneArtProps } from "./types";

const ROOF_RAIL_POSTS = [
  { x: 300, top: 451 },
  { x: 494, top: 446 },
  { x: 688, top: 442 },
  { x: 882, top: 438 },
  { x: 1076, top: 433 },
  { x: 1270, top: 428 },
  { x: 1464, top: 424 },
  { x: 1588, top: 421 },
];

const ROOF_RAIN = [
  [92, 48, 45, 178], [184, 108, 138, 232], [284, 44, 235, 176], [390, 92, 344, 216], [488, 32, 446, 160],
  [578, 124, 535, 250], [668, 48, 624, 170], [752, 96, 712, 218], [840, 34, 798, 156], [924, 112, 884, 236],
  [1016, 24, 974, 152], [1108, 86, 1066, 210], [1190, 42, 1149, 164], [1288, 92, 1248, 218], [1384, 28, 1344, 154],
  [1470, 104, 1428, 228], [1548, 50, 1510, 168], [162, 242, 119, 364], [320, 238, 278, 360], [474, 260, 432, 382],
  [630, 230, 588, 354], [796, 248, 754, 372], [962, 224, 920, 350], [1130, 250, 1088, 372], [1328, 256, 1286, 380],
  [1482, 234, 1440, 356], [58, 386, 22, 494], [242, 394, 208, 512], [426, 376, 392, 494], [610, 390, 576, 510],
  [816, 378, 780, 500], [1002, 388, 968, 506], [1212, 382, 1176, 504], [1404, 394, 1368, 512], [1552, 376, 1520, 502],
  [110, 596, 84, 694], [268, 650, 238, 764], [476, 616, 448, 716], [688, 652, 656, 768], [864, 622, 836, 710],
  [1082, 646, 1052, 748], [1292, 616, 1262, 712], [1488, 650, 1458, 756], [586, 780, 562, 864], [136, 820, 114, 902],
  [998, 820, 974, 904], [1538, 808, 1516, 894],
];

export function RoofScene({ phase: _phase, flags }: SceneArtProps) {
  const tapePlayed = Boolean(flags.tape_played);
  const chestOpened = Boolean(flags.chest_opened);

  return (
    <svg
      className="scene-svg"
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="roofSkyWash" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#061317" />
          <stop offset="0.32" stopColor="#102932" />
          <stop offset="0.5" stopColor="#274752" />
          <stop offset="0.62" stopColor="#3c6069" />
          <stop offset="0.72" stopColor="#142c34" />
          <stop offset="1" stopColor="#07151a" />
        </linearGradient>
        <linearGradient id="roofDeckWash" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#254448" />
          <stop offset="0.28" stopColor="#18343a" />
          <stop offset="0.7" stopColor="#0f252c" />
          <stop offset="1" stopColor="#061317" />
        </linearGradient>
        <radialGradient id="roofHallGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffe0a0" stopOpacity="0.7" />
          <stop offset="0.34" stopColor="#e6ad5c" stopOpacity="0.36" />
          <stop offset="0.68" stopColor="#c38d4e" stopOpacity="0.12" />
          <stop offset="1" stopColor="#aa7b44" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="roofHallEntry" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe6ad" />
          <stop offset="0.45" stopColor="#ecb767" />
          <stop offset="1" stopColor="#a47445" />
        </linearGradient>
        <linearGradient id="roofMistBand" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#9bbdb7" stopOpacity="0" />
          <stop offset="0.25" stopColor="#9bbdb7" stopOpacity="0.25" />
          <stop offset="0.58" stopColor="#7fa6a5" stopOpacity="0.15" />
          <stop offset="0.84" stopColor="#cfbe99" stopOpacity="0.18" />
          <stop offset="1" stopColor="#c7a878" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="roofPuddleCold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5c898c" stopOpacity="0.46" />
          <stop offset="0.44" stopColor="#23464f" stopOpacity="0.72" />
          <stop offset="1" stopColor="#071920" stopOpacity="0.94" />
        </linearGradient>
        <linearGradient id="roofPuddleWarm" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8b8068" stopOpacity="0.6" />
          <stop offset="0.42" stopColor="#3d5558" stopOpacity="0.76" />
          <stop offset="1" stopColor="#071a22" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id="roofWarmWash" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd995" stopOpacity="0.3" />
          <stop offset="0.55" stopColor="#e6ad5c" stopOpacity="0.11" />
          <stop offset="1" stopColor="#e6ad5c" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="roofMoonHaze" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#d1ded0" stopOpacity="0.28" />
          <stop offset="0.45" stopColor="#a6c3bc" stopOpacity="0.11" />
          <stop offset="1" stopColor="#8cb6b1" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="roofTapeSheen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e0b894" stopOpacity="0.6" />
          <stop offset="0.55" stopColor="#b65d4e" stopOpacity="0.12" />
          <stop offset="1" stopColor="#7f4038" stopOpacity="0.3" />
        </linearGradient>
        <clipPath id="roofHallEntryClip">
          <rect x="1295" y="213" width="66" height="83" />
        </clipPath>
      </defs>

      {/* 夜空：饱含水汽的雨云与被云遮住的月亮 */}
      <rect width="1600" height="1000" fill="#061318" />
      <rect width="1600" height="680" fill="url(#roofSkyWash)" />
      <circle cx="436" cy="124" r="154" fill="url(#roofMoonHaze)" />
      <circle cx="436" cy="122" r="42" fill="#c9d2bd" opacity="0.28" />
      <path d="M391 112 Q420 90 469 103 Q450 121 413 126 Z" fill="#1a3942" opacity="0.62" />
      <path d="M-30 138 Q152 88 352 118 Q452 88 570 106 Q720 72 862 120 Q758 166 584 151 Q455 185 278 162 Q114 185 -30 158 Z" fill="#17343f" opacity="0.64" />
      <path d="M896 86 Q1036 48 1166 87 Q1250 66 1368 92 Q1498 68 1640 108 L1640 168 Q1465 144 1328 160 Q1180 140 1048 157 Q966 134 896 114 Z" fill="#112d38" opacity="0.76" />
      <path d="M-24 218 Q160 186 328 208 Q488 174 660 210 Q798 187 958 219 Q1116 184 1308 214 Q1452 188 1632 220 L1632 274 Q1384 252 1210 276 Q1004 246 802 271 Q574 246 372 267 Q170 246 -24 272 Z" fill="#31545e" opacity="0.34" />
      <path d="M168 170 Q288 138 422 164 Q538 137 655 168 Q545 196 412 188 Q280 198 168 170 Z" fill="#6d9293" opacity="0.16" />
      <path d="M946 188 Q1084 152 1226 180 Q1120 207 1008 204 Q973 203 946 188 Z" fill="#7d9d9b" opacity="0.13" />
      <path d="M1300 102 Q1424 78 1558 106 Q1480 131 1378 128 Q1330 126 1300 102 Z" fill="#7b9d9c" opacity="0.12" />
      <path d="M0 286 Q370 250 734 282 Q1016 254 1304 286 Q1452 264 1600 286 L1600 304 Q1260 288 1030 302 Q650 278 302 302 L0 310 Z" fill="#709595" opacity="0.12" />

      {/* 远处旧城的屋脊、矮烟囱、零星的窗 */}
      <path d="M0 418 L58 384 L112 401 L176 368 L230 391 L292 364 L358 392 L422 360 L486 390 L548 352 L610 384 L675 366 L740 394 L804 358 L868 385 L930 354 L994 388 L1056 366 L1122 395 L1184 374 L1252 405 L1252 470 L0 470 Z" fill="#081e27" />
      <path d="M182 424 L266 392 L306 410 L364 378 L420 405 L466 391 L518 416 L580 392 L638 419 L702 389 L760 415 L826 384 L888 408 L958 380 L1012 405 L1084 381 L1148 407 L1200 393 L1218 450 L182 460 Z" fill="#0d2830" />
      <g fill="none" stroke="#1f4047" strokeWidth="2.2" opacity="0.7">
        <path d="M264 393 L294 412 L368 379 M364 379 L380 392 L415 385 L421 406 M548 353 L569 376 L605 370 L611 385" />
        <path d="M804 359 L826 380 L858 373 L869 386 M930 355 L949 379 L978 372 L994 389 M1122 396 L1142 401 L1149 408" />
        <path d="M252 432 Q420 422 584 429 M622 424 Q768 416 918 424 M974 421 Q1084 410 1190 418" />
      </g>
      <g fill="#dfb36d" opacity="0.6">
        <rect x="338" y="408" width="7" height="9" rx="1" /><rect x="582" y="407" width="6" height="8" rx="1" />
        <rect x="824" y="403" width="7" height="8" rx="1" /><rect x="1010" y="397" width="6" height="8" rx="1" />
        <rect x="1214" y="408" width="7" height="9" rx="1" /><rect x="230" y="412" width="6" height="8" rx="1" />
      </g>
      <g fill="none" stroke="#537a79" strokeWidth="1.5" opacity="0.3">
        <path d="M288 372 L302 343 L318 374 M566 360 L578 333 L590 364 M1090 380 L1106 350 L1122 383" />
      </g>
      <path d="M890 388 L890 322 L900 322 L900 388 M880 322 L910 322" fill="none" stroke="#0b242c" strokeWidth="5" />
      <path d="M878 340 H912 M874 350 H916" fill="none" stroke="#102e36" strokeWidth="3" />

      {/* 对面的新馆：一长排暖得发亮的门厅玻璃与雨雾里的金边 */}
      <ellipse cx="1324" cy="214" rx="260" ry="176" fill="url(#roofHallGlow)" />
      <ellipse cx="1324" cy="292" rx="195" ry="42" fill="#e6ad5c" opacity="0.14" filter="url(#mid-blur)" />
      <g filter="url(#ink-rough)">
        <path d="M1190 132 L1468 121 L1471 317 L1188 324 Z" fill="#14333d" stroke="#061a22" strokeWidth="5.5" />
        <path d="M1470 160 L1502 168 L1500 316 L1470 319 Z" fill="#0b252e" stroke="#061821" strokeWidth="4.5" />
        <path d="M1168 128 L1486 117 L1493 143 L1161 154 Z" fill="#2d4e52" stroke="#061a21" strokeWidth="4.5" />
        <path d="M1172 131 L1481 121" fill="none" stroke="#b0bda4" strokeWidth="1.8" opacity="0.42" />
        <path d="M1171 154 L1492 143 L1490 158 L1170 168 Z" fill="#0d262f" />
        <path d="M1207 168 L1284 165 L1285 287 L1206 290 Z" fill="#173c46" stroke="#071b23" strokeWidth="3.5" />
        <path d="M1371 163 L1444 160 L1445 284 L1372 287 Z" fill="#173c46" stroke="#071b23" strokeWidth="3.5" />
        <path d="M1283 152 L1372 149 L1374 297 L1283 300 Z" fill="#27494b" stroke="#071b23" strokeWidth="4" />
      </g>
      <g stroke="#081d25" strokeWidth="3" fill="none">
        <path d="M1233 167V289M1259 166V288M1396 162V285M1420 161V284M1299 201V298M1312 211V298M1332 211V298M1352 211V298M1289 235H1367M1292 267H1366" />
        <path d="M1207 208H1284M1206 246H1285M1371 204H1444M1372 243H1445" />
      </g>
      <g opacity="0.9">
        <rect x="1211" y="171" width="19" height="32" fill="#e7bb71" opacity="0.72" />
        <rect x="1237" y="171" width="19" height="32" fill="#e8bd76" opacity="0.86" />
        <rect x="1262" y="170" width="19" height="32" fill="#b58e59" opacity="0.62" />
        <rect x="1211" y="213" width="19" height="29" fill="#e7bb71" opacity="0.78" />
        <rect x="1237" y="212" width="19" height="30" fill="#b58e59" opacity="0.46" />
        <rect x="1262" y="212" width="19" height="30" fill="#edc37b" opacity="0.86" />
        <rect x="1211" y="250" width="19" height="30" fill="#b58e59" opacity="0.56" />
        <rect x="1237" y="250" width="19" height="30" fill="#eac079" opacity="0.82" />
        <rect x="1262" y="249" width="19" height="30" fill="#e7bb71" opacity="0.74" />
        <rect x="1376" y="167" width="18" height="30" fill="#eac079" opacity="0.86" />
        <rect x="1400" y="166" width="18" height="31" fill="#b58e59" opacity="0.5" />
        <rect x="1424" y="165" width="17" height="32" fill="#efc682" opacity="0.82" />
        <rect x="1376" y="208" width="18" height="29" fill="#b58e59" opacity="0.48" />
        <rect x="1400" y="207" width="18" height="30" fill="#eac079" opacity="0.88" />
        <rect x="1424" y="206" width="17" height="30" fill="#e7bb71" opacity="0.76" />
        <rect x="1376" y="250" width="18" height="28" fill="#edc37b" opacity="0.84" />
        <rect x="1400" y="249" width="18" height="29" fill="#e7bb71" opacity="0.78" />
        <rect x="1424" y="248" width="17" height="29" fill="#a98556" opacity="0.48" />
      </g>
      <path d="M1296 208 Q1325 194 1362 206 L1377 214 L1288 217 Z" fill="#385853" stroke="#071b21" strokeWidth="4" filter="url(#ink-soft)" />
      <path d="M1296 217 L1360 215 L1358 296 L1298 299 Z" fill="#e9b867" stroke="#4e412e" strokeWidth="3.5" />
      <g clipPath="url(#roofHallEntryClip)">
        <rect x="1295" y="213" width="66" height="83" fill="url(#roofHallEntry)" />
        <path d="M1294 245 Q1327 233 1362 245 L1362 297 L1294 297 Z" fill="#ffe1a0" opacity="0.38" />
        <path d="M1314 214V298M1333 214V298M1352 214V298" fill="none" stroke="#5f4c32" strokeWidth="3.8" />
        <path d="M1326 251V277M1339 251V277" fill="none" stroke="#4c402f" strokeWidth="3" />
        <path d="M1298 281 Q1327 271 1357 281" fill="none" stroke="#ffebbd" strokeWidth="3" opacity="0.55" />
      </g>
      <g filter="url(#ink-soft)">
        <path d="M1194 185 L1458 175" fill="none" stroke="#071c23" strokeWidth="4" />
        <path d="M1194 183 L1458 173" fill="none" stroke="#b09360" strokeWidth="1.6" opacity="0.64" />
      </g>
      <g fill="#ffe0a0" stroke="#ffdf9b" strokeWidth="2" filter="url(#glow-soft)">
        <circle cx="1210" cy="177" r="5.5" /><circle cx="1246" cy="176" r="6" /><circle cx="1282" cy="175" r="5.5" />
        <circle cx="1318" cy="174" r="6.2" /><circle cx="1354" cy="173" r="5.5" /><circle cx="1390" cy="172" r="6" />
        <circle cx="1426" cy="171" r="5.5" /><circle cx="1456" cy="170" r="4.8" />
      </g>
      <g fill="none" stroke="#ffe0a0" opacity="0.2">
        <path d="M1208 179 L1208 240M1244 178 L1244 246M1280 177 L1280 252M1316 176 L1316 290M1352 175 L1352 278M1388 174 L1388 244M1424 173 L1424 250M1454 172 L1454 236" strokeWidth="5" />
      </g>
      <path d="M1188 304 Q1300 294 1468 297 L1492 306 L1186 320 Z" fill="#efc57c" opacity="0.2" />
      <g filter="url(#ink-soft)" opacity="0.8">
        <path d="M1196 121 L1200 100 L1248 96 L1254 119 Z" fill="#27474b" stroke="#071b22" strokeWidth="3" />
        <path d="M1406 112 L1414 86 L1452 84 L1458 112 Z" fill="#23434a" stroke="#071b22" strokeWidth="3" />
        <path d="M1442 86 L1448 62 L1454 64 L1450 86 Z" fill="#3d5551" stroke="#071b22" strokeWidth="2.5" />
      </g>
      <path d="M1184 322 Q1300 313 1474 314 L1520 329 L1170 339 Z" fill="url(#roofMistBand)" opacity="0.8" filter="url(#mid-blur)" />
      <path d="M780 380 Q982 358 1168 373 Q1268 363 1390 379 Q1248 399 1051 392 Q901 403 780 380 Z" fill="#b2b391" opacity="0.12" filter="url(#mid-blur)" />
      <path d="M0 396 Q162 370 328 394 Q460 374 594 398 Q384 423 186 414 L0 425 Z" fill="#86aaa4" opacity="0.13" filter="url(#mid-blur)" />
      <ellipse cx="1324" cy="366" rx="144" ry="22" fill="#e6ad5c" opacity="0.16" filter="url(#soft-blur)" />

      {/* 天台地面：湿黑水泥、伸缩缝、积水和远景倒光 */}
      <path d="M0 617 Q800 600 1600 607 L1600 1000 L0 1000 Z" fill="url(#roofDeckWash)" />
      <path d="M0 617 Q800 600 1600 607 L1600 660 Q1080 648 620 658 T0 672 Z" fill="#5c7e79" opacity="0.12" />
      <path d="M0 607 Q800 593 1600 602 L1600 636 Q800 622 0 643 Z" fill="#1b3438" />
      <path d="M0 608 Q800 594 1600 603" fill="none" stroke="#07161b" strokeWidth="7" />
      <path d="M0 612 Q800 598 1600 607" fill="none" stroke="#8ca79c" strokeWidth="1.8" opacity="0.34" />
      <path d="M0 640 Q400 633 800 634 T1600 626" fill="none" stroke="#081a1f" strokeWidth="5" opacity="0.64" />
      <g fill="none" stroke="#06141a" strokeWidth="3" opacity="0.7">
        <path d="M0 720 Q436 706 900 718 T1600 704" />
        <path d="M0 822 Q508 803 1014 818 T1600 802" />
        <path d="M0 944 Q556 924 1112 939 T1600 924" />
        <path d="M74 1000 L220 626M304 1000 L394 620M546 1000 L572 616M790 1000 L752 614M1030 1000 L938 616M1274 1000 L1124 620M1512 1000 L1314 624M1584 574 L1600 624" />
      </g>
      <g fill="none" stroke="#91aaa1" strokeWidth="1.3" opacity="0.22">
        <path d="M20 716 Q348 707 682 712M932 711 Q1242 702 1562 709M44 886 Q402 870 730 879M1124 872 Q1362 864 1542 876" />
        <path d="M242 1000 L368 620M520 1000 L562 617M902 1000 L874 615M1108 1000 L982 618M1392 1000 L1224 622M736 1000 L730 616" />
      </g>
      <path d="M0 617 Q800 602 1600 607 L1600 703 Q1000 688 372 702 L0 722 Z" fill="url(#hatch-dark)" opacity="0.26" />
      <g fill="none" stroke="#06141a" strokeWidth="2" opacity="0.62">
        <path d="M152 826 Q166 808 178 826 Q187 840 200 818M1084 736 Q1102 719 1118 737 Q1130 753 1145 729" />
        <path d="M622 698 Q644 685 661 701 L672 712M1398 790 Q1420 775 1434 791 L1453 777" />
        <path d="M78 880 Q98 866 112 882M510 906 Q532 892 548 906M1528 868 Q1544 853 1562 872" />
      </g>
      <g fill="none" stroke="#d2bb8e" strokeWidth="1.3" opacity="0.24">
        <path d="M120 706 Q210 698 260 702M700 707 Q780 702 840 704M985 732 Q1012 727 1040 730M1466 710 Q1504 706 1538 709M432 714 Q470 709 508 712" />
      </g>
      <path d="M0 610 Q800 596 1600 603 L1600 701 Q1000 686 372 700 L0 720 Z" fill="url(#wet-sheen)" opacity="0.36" />

      {/* 铁栏杆与垂落的旧警戒带 */}
      <g filter="url(#ink-rough)">
        <path d="M0 462 Q800 433 1600 418" fill="none" stroke="#051215" strokeWidth="20" />
        <path d="M0 461 Q800 432 1600 417" fill="none" stroke="#3c5a57" strokeWidth="11" />
        <path d="M0 458 Q800 429 1600 414" fill="none" stroke="#a5b7a4" strokeWidth="2.1" opacity="0.42" />
        <path d="M0 600 Q800 586 1600 582" fill="none" stroke="#051215" strokeWidth="15" />
        <path d="M0 599 Q800 585 1600 581" fill="none" stroke="#2f4e4f" strokeWidth="8" />
        <path d="M0 596 Q800 582 1600 578" fill="none" stroke="#8fa59a" strokeWidth="1.5" opacity="0.36" />
      </g>
      {ROOF_RAIL_POSTS.slice(0, -1).map((post, postIndex) => {
        const next = ROOF_RAIL_POSTS[postIndex + 1];
        return (
          <g key={`roof-rail-bay-${postIndex}`}>
            {[0.25, 0.5, 0.75].map((fraction, rodIndex) => {
              const x = post.x + (next.x - post.x) * fraction;
              const top = post.top + (next.top - post.top) * fraction + 15;
              const bottom = 599 - (x / 1600) * 17;
              return (
                <g key={`roof-rail-rod-${postIndex}-${rodIndex}`}>
                  <path d={`M${x} ${top} L${x} ${bottom}`} fill="none" stroke="#051216" strokeWidth="7" />
                  <path d={`M${x} ${top} L${x} ${bottom}`} fill="none" stroke="#315050" strokeWidth="3.4" />
                  <path d={`M${x - 1} ${top + 4} L${x - 1} ${bottom - 8}`} fill="none" stroke="#8fa69d" strokeWidth="1" opacity="0.35" />
                </g>
              );
            })}
          </g>
        );
      })}
      <g filter="url(#ink-rough)">
        {ROOF_RAIL_POSTS.map((post, index) => (
          <g key={`roof-rail-post-${index}`}>
            <path d={`M${post.x - 8} ${post.top} L${post.x + 8} ${post.top} L${post.x + 7} 642 L${post.x - 7} 642 Z`} fill="#274648" stroke="#051216" strokeWidth="5" />
            <path d={`M${post.x - 4} ${post.top + 3} L${post.x - 4} 636`} fill="none" stroke="#91a99e" strokeWidth="1.6" opacity="0.36" />
            <path d={`M${post.x + 2} ${post.top + 34} Q${post.x - 3} 513 ${post.x + 3} 558`} fill="none" stroke="#7f4038" strokeWidth="2.4" opacity="0.62" />
            <circle cx={post.x} cy={post.top - 9} r="8" fill="#385756" stroke="#051216" strokeWidth="4" />
            <path d={`M${post.x - 5} ${post.top - 13} Q${post.x} ${post.top - 18} ${post.x + 5} ${post.top - 13}`} fill="none" stroke="#9eb3a6" strokeWidth="1.6" opacity="0.42" />
          </g>
        ))}
        <path d="M298 638 Q332 646 368 637 M878 634 Q914 641 946 630 M1266 628 Q1302 635 1338 627" fill="none" stroke="#0c2327" strokeWidth="4" opacity="0.75" />
      </g>
      <g filter="url(#ink-soft)">
        <path d="M294 493 Q392 564 490 493" fill="none" stroke="#061216" strokeWidth="20" strokeLinecap="butt" />
        <path d="M294 493 Q392 564 490 493" fill="none" stroke="#b25b4c" strokeWidth="14" strokeLinecap="butt" />
        <path d="M294 491 Q392 562 490 491" fill="none" stroke="#e1b08c" strokeWidth="2" opacity="0.56" />
        <path d="M294 493 Q392 564 490 493" fill="none" stroke="#d8bd8d" strokeWidth="5" strokeDasharray="8 15" opacity="0.62" />
        <path d="M486 494 Q589 584 692 489" fill="none" stroke="#061216" strokeWidth="20" strokeLinecap="butt" />
        <path d="M486 494 Q589 584 692 489" fill="none" stroke="#ad594a" strokeWidth="14" strokeLinecap="butt" />
        <path d="M486 492 Q589 582 692 487" fill="none" stroke="#e1b08c" strokeWidth="2" opacity="0.52" />
        <path d="M486 494 Q589 584 692 489" fill="none" stroke="#d8bd8d" strokeWidth="5" strokeDasharray="8 15" opacity="0.58" />
        <path d="M688 491 Q785 568 880 488" fill="none" stroke="#061216" strokeWidth="20" strokeLinecap="butt" />
        <path d="M688 491 Q785 568 880 488" fill="none" stroke="#b05a4b" strokeWidth="14" strokeLinecap="butt" />
        <path d="M688 489 Q785 566 880 486" fill="none" stroke="#e1b08c" strokeWidth="2" opacity="0.5" />
        <path d="M688 491 Q785 568 880 488" fill="none" stroke="#d8bd8d" strokeWidth="5" strokeDasharray="8 15" opacity="0.56" />
        <path d="M876 489 Q922 529 950 598 L937 612 Q908 552 864 499 Z" fill="#a14e41" stroke="#071316" strokeWidth="3" />
        <path d="M884 502 Q910 538 928 579" fill="none" stroke="#e0b28d" strokeWidth="2" opacity="0.45" />
        <path d="M912 540 L923 550 M918 557 L933 576" fill="none" stroke="#d8bd8d" strokeWidth="5" opacity="0.6" />
        <path d="M1458 487 Q1508 526 1496 603 L1480 610 Q1493 546 1442 498 Z" fill="#8d443c" opacity="0.88" stroke="#061216" strokeWidth="3" />
        <path d="M1470 509 Q1490 543 1489 578" fill="none" stroke="#d3a078" strokeWidth="2" opacity="0.4" />
      </g>
      <g fill="#061317" stroke="#071215" strokeWidth="2.5">
        <ellipse cx="294" cy="494" rx="11" ry="22" transform="rotate(-12 294 494)" />
        <ellipse cx="489" cy="496" rx="10" ry="22" transform="rotate(9 489 496)" />
        <ellipse cx="690" cy="491" rx="10" ry="21" transform="rotate(-8 690 491)" />
        <ellipse cx="874" cy="494" rx="11" ry="21" transform="rotate(10 874 494)" />
      </g>
      <g fill="none" stroke="#b96353" strokeWidth="3" opacity="0.88">
        <path d="M287 480 Q300 493 298 511M486 481 Q494 496 489 513M688 477 Q694 492 689 508M870 481 Q880 496 874 512" />
      </g>

      {/* 左侧出口：低矮铁皮棚下的下行台阶与半开的绿漆铁门 */}
      <ellipse cx="158" cy="665" rx="130" ry="24" fill="#041014" opacity="0.55" />
      <path d="M67 365 L251 353 L253 653 L70 669 Z" fill="#1d3638" stroke="#071519" strokeWidth="5" filter="url(#ink-rough)" />
      <path d="M80 374 L237 364 L238 643 L83 657 Z" fill="#08191f" stroke="#061418" strokeWidth="4" />
      <path d="M83 374 L98 370 L100 654 L84 657 Z" fill="#3f5550" opacity="0.7" />
      <path d="M92 375 L221 367 L222 618 L93 632 Z" fill="#06141b" />
      <path d="M100 398 Q158 372 216 394 L218 436 L100 448 Z" fill="#10272f" opacity="0.8" />
      <path d="M108 434 L217 428" fill="none" stroke="#4c7475" strokeWidth="2" opacity="0.33" />
      {/* 棚内向下延伸的台阶 */}
      <g filter="url(#ink-soft)">
        <path d="M120 493 L204 487 L205 508 L120 514 Z" fill="#4c6561" stroke="#06131a" strokeWidth="3.5" />
        <path d="M114 513 L211 506 L213 529 L113 537 Z" fill="#415b5c" stroke="#06131a" strokeWidth="3.5" />
        <path d="M108 537 L218 529 L220 554 L107 563 Z" fill="#385354" stroke="#06131a" strokeWidth="3.5" />
        <path d="M102 563 L224 554 L226 581 L101 591 Z" fill="#304b50" stroke="#06131a" strokeWidth="3.5" />
        <path d="M97 591 L229 581 L231 609 L96 621 Z" fill="#28444b" stroke="#06131a" strokeWidth="3.5" />
        <path d="M92 621 L233 609 L233 636 L92 650 Z" fill="#1e3942" stroke="#06131a" strokeWidth="4" />
      </g>
      <g fill="#07171f">
        <path d="M120 507 L205 502 L205 510 L120 515 Z M112 530 L213 524 L214 532 L112 539 Z M106 554 L220 548 L222 557 L106 565 Z M100 582 L226 574 L227 584 L100 593 Z M96 610 L230 602 L231 613 L96 622 Z" />
      </g>
      <g fill="none" stroke="#92b0a6" strokeWidth="1.4" opacity="0.48">
        <path d="M127 496 L197 491 M119 517 L205 511 M114 541 L212 534 M108 567 L218 559 M102 595 L224 587 M98 625 L226 616" />
      </g>
      <path d="M104 471 L199 464" fill="none" stroke="#071317" strokeWidth="5" />
      <g fill="none" stroke="#061115">
        <path d="M178 436 Q168 540 170 624" strokeWidth="8" />
        <path d="M188 439 Q179 540 182 621" strokeWidth="4" />
        <path d="M174 469 L193 468 M173 500 L192 499 M174 551 L190 549 M174 589 L192 588" strokeWidth="4" />
      </g>
      <path d="M173 439 Q164 540 166 614" fill="none" stroke="#6c908b" strokeWidth="2" opacity="0.38" />
      {/* 铁皮棚屋顶与雨檐 */}
      <g filter="url(#ink-rough)">
        <path d="M52 358 L112 320 L270 333 L258 376 L63 386 Z" fill="#385550" stroke="#061216" strokeWidth="5" />
        <path d="M62 361 L114 327 L258 338 L249 366 Z" fill="#58716a" opacity="0.45" />
        <path d="M62 386 L258 376 L258 390 L63 401 Z" fill="#172e32" stroke="#061216" strokeWidth="4" />
      </g>
      <g fill="none" stroke="#0b2227" strokeWidth="3" opacity="0.7">
        <path d="M90 348 L227 358M76 362 L238 368M69 378 L249 376" />
        <path d="M104 325 L84 380M136 327 L122 380M168 329 L159 378M201 331 L197 378M234 333 L234 376" />
      </g>
      <g fill="none" stroke="#a1b09b" strokeWidth="1.4" opacity="0.34">
        <path d="M70 359 L115 329 M118 348 L168 341 M144 361 L212 357 M80 370 L102 368" />
      </g>
      <g filter="url(#ink-soft)">
        <path d="M226 365 L263 370 L263 633 L226 647 Z" fill="#365650" stroke="#061216" strokeWidth="4.5" />
        <path d="M234 378 L255 380 L255 435 L234 434 Z M234 454 L255 455 L255 529 L234 530 Z M235 548 L255 548 L255 614 L235 617 Z" fill="#264440" stroke="#071519" strokeWidth="2.8" />
        <path d="M247 556 L253 556 L254 583 L248 584 Z" fill="#1d2e2e" stroke="#071215" strokeWidth="1.8" />
        <path d="M240 569 Q250 573 258 567" fill="none" stroke="#8d9b82" strokeWidth="4" />
      </g>
      <g filter="url(#ink-soft)">
        <path d="M242 392 Q254 405 250 428 Q239 434 236 416 Q236 400 242 392 Z" fill="#86483a" opacity="0.72" />
        <path d="M252 458 Q261 480 257 500 Q247 490 250 472 Z" fill="#95513f" opacity="0.62" />
        <path d="M232 590 Q250 597 259 616 Q246 630 232 614 Z" fill="#7f4038" opacity="0.68" />
        <path d="M253 431 Q256 476 255 521" fill="none" stroke="#7f4038" strokeWidth="2.6" opacity="0.55" />
      </g>
      <path d="M228 368 L231 641" fill="none" stroke="#0b1d21" strokeWidth="3" opacity="0.7" />
      <path d="M114 323 L256 334" fill="none" stroke="#c0c2a3" strokeWidth="1.4" opacity="0.26" />
      <g fill="none" stroke="#b8d3cf" strokeWidth="2.5" strokeLinecap="round" opacity="0.45">
        <path d="M92 400 Q89 416 92 430M166 396 Q163 410 167 422M243 389 Q240 405 243 417M132 391 Q131 400 133 409" />
      </g>
      <path d="M122 661 Q147 673 175 660" fill="none" stroke="#061317" strokeWidth="4" opacity="0.52" />
      <path d="M254 626 Q272 646 290 652" fill="none" stroke="#07161b" strokeWidth="3" opacity="0.4" />

      {/* 天台积水：铁盒与录音机脚边、正中、右侧新馆倒影 */}
      <g>
        <path d="M270 683 Q298 674 332 683 Q347 693 327 703 Q299 711 274 700 Q260 691 270 683 Z" fill="url(#roofPuddleCold)" stroke="#8cb6b1" strokeWidth="1.8" strokeOpacity="0.34" />
        <path d="M306 807 Q331 781 408 788 Q469 775 548 789 Q633 779 699 800 Q738 820 686 844 Q591 863 456 854 Q322 844 306 807 Z" fill="url(#roofPuddleWarm)" stroke="#98bbb1" strokeWidth="2.2" strokeOpacity="0.36" filter="url(#ink-soft)" />
        <path d="M522 869 Q614 840 746 849 Q870 836 961 863 Q998 888 947 919 Q811 944 664 929 Q554 918 522 869 Z" fill="url(#roofPuddleWarm)" stroke="#9eb9a8" strokeWidth="2" strokeOpacity="0.32" filter="url(#ink-soft)" />
        <path d="M1195 865 Q1287 839 1402 849 Q1505 843 1552 871 Q1567 898 1499 924 Q1376 944 1268 926 Q1205 909 1195 865 Z" fill="url(#roofPuddleWarm)" stroke="#d0b78c" strokeWidth="2" strokeOpacity="0.3" filter="url(#ink-soft)" />
        <path d="M523 868 Q614 841 746 850 L747 857 Q614 848 530 878 Z" fill="#c3b18a" opacity="0.2" />
        <path d="M1199 866 Q1286 842 1402 852 Q1498 846 1544 871 Q1405 857 1290 859 Q1235 859 1199 866 Z" fill="#d8bd8d" opacity="0.22" />
        {/* 倒影：新馆的一长串暖灯被雨点揉碎 */}
        <g fill="none" strokeLinecap="round">
          <path d="M1222 882 Q1272 875 1322 881 Q1356 886 1398 880" stroke="#ffd995" strokeWidth="4" opacity="0.5" />
          <path d="M1260 897 Q1338 885 1414 896 Q1440 900 1472 893" stroke="#f2c77f" strokeWidth="5" opacity="0.42" />
          <path d="M1244 914 Q1318 902 1382 911 Q1434 921 1490 911" stroke="#ffd995" strokeWidth="3" opacity="0.38" />
          <path d="M1327 930 Q1374 922 1434 929" stroke="#e6ad5c" strokeWidth="2.6" opacity="0.34" />
          <path d="M1278 888 L1273 910M1316 883 L1321 908M1352 885 L1347 910M1388 882 L1393 912M1420 888 L1415 909" stroke="#ffdaa0" strokeWidth="3.5" opacity="0.25" />
          <path d="M1214 875 L1211 894M1245 867 L1249 885M1466 873 L1470 894" stroke="#f0c782" strokeWidth="2.2" opacity="0.28" />
          <path d="M572 882 Q640 870 706 882 Q778 872 844 884 Q886 890 929 883" stroke="#e6c18a" strokeWidth="3.2" opacity="0.42" />
          <path d="M594 900 Q672 889 750 899 Q822 892 900 902" stroke="#f2cf96" strokeWidth="2.6" opacity="0.36" />
          <path d="M631 919 Q702 908 774 917 Q836 925 899 916" stroke="#d2b68a" strokeWidth="2.4" opacity="0.3" />
          <path d="M757 860 L752 892M797 857 L802 892M839 860 L834 891M875 863 L880 895" stroke="#ffd995" strokeWidth="5" opacity="0.23" />
          <path d="M340 815 Q390 806 444 815 Q492 807 540 817" stroke="#a9ceca" strokeWidth="2.6" opacity="0.3" />
          <path d="M360 833 Q415 824 464 833 Q520 826 566 834" stroke="#e2c894" strokeWidth="2.6" opacity="0.35" />
          <path d="M605 851 Q670 840 734 851" stroke="#a1c6c1" strokeWidth="2.3" opacity="0.3" />
          <path d="M1270 848 Q1364 838 1460 850" stroke="#92bdb8" strokeWidth="2" opacity="0.25" />
        </g>
        <g fill="none" stroke="#8cb6b1" opacity="0.32">
          <ellipse cx="454" cy="828" rx="61" ry="9" strokeWidth="1.7" />
          <ellipse cx="454" cy="828" rx="30" ry="4.4" strokeWidth="1.2" />
          <ellipse cx="740" cy="905" rx="77" ry="12" strokeWidth="1.8" />
          <ellipse cx="740" cy="905" rx="37" ry="5.5" strokeWidth="1.2" />
          <ellipse cx="1364" cy="899" rx="68" ry="10" strokeWidth="1.6" />
          <ellipse cx="1364" cy="899" rx="31" ry="4.6" strokeWidth="1.2" />
          <ellipse cx="301" cy="691" rx="24" ry="4.2" strokeWidth="1.4" />
        </g>
        <g fill="none" stroke="#f1c77e" opacity="0.34">
          <ellipse cx="1342" cy="894" rx="114" ry="14" strokeWidth="1.5" />
          <ellipse cx="788" cy="895" rx="102" ry="14" strokeWidth="1.4" />
        </g>
        <path d="M594 886 Q611 874 632 882 Q612 894 594 886 Z" fill="#baa17c" opacity="0.47" stroke="#0b1c22" strokeWidth="1.8" />
        <path d="M600 885 Q612 881 623 884" fill="none" stroke="#625846" strokeWidth="1.3" opacity="0.6" />
        <path d="M1470 906 Q1487 897 1503 907 Q1488 918 1470 906 Z" fill="#796f56" opacity="0.47" stroke="#0b1c22" strokeWidth="1.8" />
        <path d="M322 839 Q334 832 343 840M528 818 Q538 812 547 820" fill="none" stroke="#a9c8c0" strokeWidth="1.6" opacity="0.34" />
      </g>

      {/* 掉漆的铁盒：未开时盖子错开一道缝；打开后露出空盒与圆印 */}
      <ellipse cx="478" cy="803" rx="156" ry="26" fill="#031014" opacity="0.6" />
      <path d="M333 667 L343 786 L350 806 L335 790 Z" fill="#182f32" stroke="#051115" strokeWidth="3.5" filter="url(#ink-soft)" />
      <g filter="url(#ink-rough)">
        <path d="M346 675 L597 657 L603 788 L352 805 Z" fill="#345651" stroke="#051115" strokeWidth="5.5" />
        <path d="M350 760 L602 741 L603 788 L352 805 Z" fill="#182e32" opacity="0.48" />
        <path d="M330 650 L574 633 L597 658 L346 677 Z" fill="#0c1c1e" stroke="#051115" strokeWidth="4" />
        <path d="M341 653 L566 637 L581 655 L350 672 Z" fill="#182b29" opacity="0.7" />
      </g>
      {chestOpened ? (
        <g>
          <ellipse cx="457" cy="656" rx="46" ry="10" fill="none" stroke="#8d8168" strokeWidth="3.5" strokeDasharray="5 4" opacity="0.68" />
          <ellipse cx="457" cy="656" rx="29" ry="6" fill="none" stroke="#a69676" strokeWidth="2" opacity="0.48" />
          <ellipse cx="457" cy="656" rx="12" ry="2.5" fill="none" stroke="#b6a480" strokeWidth="1.6" opacity="0.38" />
          <g fill="#b9a784" opacity="0.58">
            <circle cx="421" cy="648" r="1.8" /><circle cx="493" cy="651" r="1.6" /><circle cx="478" cy="665" r="1.2" />
            <circle cx="438" cy="668" r="1.5" /><circle cx="404" cy="656" r="1.2" /><circle cx="522" cy="646" r="1.3" />
          </g>
          <g filter="url(#ink-rough)">
            <path d="M329 648 L574 632 L560 579 L313 596 Z" fill="#426460" stroke="#051115" strokeWidth="5.5" />
            <path d="M313 596 L560 579 L563 590 L318 608 Z" fill="#273e3d" stroke="#051115" strokeWidth="3.5" />
            <path d="M337 618 Q361 604 389 605 Q409 592 456 592 Q483 600 512 598 Q532 603 541 615 Q514 626 477 624 Q426 635 374 632 Z" fill="#9d8e73" opacity="0.45" />
            <path d="M343 606 Q382 588 432 591 Q456 584 484 592 Q517 590 541 602" fill="none" stroke="#acb090" strokeWidth="1.6" opacity="0.38" />
            <path d="M330 628 Q360 619 389 629 Q405 639 425 629 Q444 618 464 627 Q488 640 516 624 Q540 614 567 621" fill="none" stroke="#8dc0b7" strokeWidth="2.3" opacity="0.28" />
            <path d="M523 594 Q544 592 549 610 Q548 631 530 644 Q519 633 523 612 Z" fill="#7f4038" opacity="0.77" />
            <path d="M326 610 Q344 603 350 623 Q344 640 331 641 Q323 629 326 610 Z" fill="#7f4038" opacity="0.7" />
            <path d="M395 594 Q410 590 416 603 Q408 614 398 608 Z" fill="#8c4b3e" opacity="0.62" />
            <path d="M462 601 Q477 597 480 612 Q468 620 460 612 Z" fill="#754739" opacity="0.56" />
          </g>
          <g fill="#1e3435" stroke="#061216" strokeWidth="2.5">
            <path d="M337 640 L357 639 L356 654 L337 656 Z" />
            <path d="M548 630 L568 628 L568 643 L548 645 Z" />
          </g>
          <g fill="none" stroke="#a8b49e" strokeWidth="1.5" opacity="0.58">
            <circle cx="343" cy="648" r="2.8" /><circle cx="553" cy="635" r="2.8" /><circle cx="421" cy="625" r="1.4" />
            <path d="M362 641 Q390 630 422 634" />
          </g>
        </g>
      ) : (
        <g>
          <g filter="url(#ink-rough)">
            <path d="M335 654 Q354 645 382 647 L349 669 Z" fill="#061316" opacity="0.86" />
            <g transform="translate(19 -6) rotate(2.2 464 645)">
              <path d="M323 632 L578 611 L613 645 L351 668 Z" fill="#456561" stroke="#051115" strokeWidth="5.5" />
              <path d="M351 668 L613 645 L610 658 L351 680 Z" fill="#263e3d" stroke="#051115" strokeWidth="4" />
              <path d="M385 630 Q425 613 477 618 Q503 630 480 645 L383 654 Q373 642 385 630 Z" fill="#a69579" opacity="0.43" />
              <path d="M334 628 Q370 618 407 621 Q448 611 485 616 Q532 614 571 623" fill="none" stroke="#b0b697" strokeWidth="1.6" opacity="0.42" />
              <path d="M359 646 Q391 635 423 641 Q448 646 471 635 Q499 627 531 637 Q562 641 592 630" fill="none" stroke="#8db8af" strokeWidth="2.3" opacity="0.3" />
              <path d="M327 641 Q345 632 355 648 Q353 665 338 666 Q327 657 327 641 Z" fill="#7f4038" opacity="0.76" />
              <path d="M558 622 Q580 615 599 632 Q601 648 585 656 Q568 650 564 638 Z" fill="#88473b" opacity="0.7" />
              <path d="M492 623 Q515 620 517 634 Q507 643 494 637 Z" fill="#8c4c3e" opacity="0.52" />
            </g>
          </g>
          <g transform="rotate(-7 390 664)">
            <rect x="359" y="650" width="62" height="23" rx="2" fill="#1e2a2d" stroke="#041014" strokeWidth="3" />
            <rect x="365" y="654" width="36" height="9" rx="1" fill="#cdb992" opacity="0.9" />
            <path d="M370 658H394" fill="none" stroke="#76664e" strokeWidth="1.2" opacity="0.72" />
            <circle cx="371" cy="668" r="2.4" fill="#a6906b" opacity="0.86" />
            <circle cx="409" cy="667" r="2.4" fill="#a6906b" opacity="0.86" />
            <path d="M380 668H398" fill="none" stroke="#7c6b50" strokeWidth="1.5" />
          </g>
          <path d="M360 667 Q449 653 607 636" fill="none" stroke="#061114" strokeWidth="3.2" opacity="0.58" />
        </g>
      )}
      <g filter="url(#ink-soft)">
        <path d="M351 687 L584 672 L590 776 L362 792 Z" fill="none" stroke="#789083" strokeWidth="1.8" opacity="0.42" />
        <path d="M349 677 L367 676 L372 801 L352 803 Z" fill="#243e40" stroke="#061216" strokeWidth="3" />
        <path d="M579 660 L598 658 L604 787 L585 789 Z" fill="#223b3f" stroke="#061216" strokeWidth="3" />
        <path d="M354 777 L600 761 L603 787 L353 804 Z" fill="#233c40" stroke="#061216" strokeWidth="3" />
        <path d="M338 714 Q318 714 320 732 Q326 754 345 749" fill="none" stroke="#061216" strokeWidth="11" />
        <path d="M338 714 Q318 714 320 732 Q326 754 345 749" fill="none" stroke="#879789" strokeWidth="5.5" />
        <path d="M602 697 Q622 696 624 714 Q620 734 603 730" fill="none" stroke="#061216" strokeWidth="11" />
        <path d="M602 697 Q622 696 624 714 Q620 734 603 730" fill="none" stroke="#7f9488" strokeWidth="5.5" />
      </g>
      <g filter="url(#ink-soft)">
        <path d="M374 700 Q390 693 399 711 Q393 731 379 728 Q369 718 374 700 Z" fill="#8a4b3c" opacity="0.68" />
        <path d="M550 675 Q577 670 583 696 Q573 715 561 703 Q548 692 550 675 Z" fill="#7f4038" opacity="0.68" />
        <path d="M522 749 Q544 741 555 759 Q552 780 535 779 Q520 768 522 749 Z" fill="#8a4a3c" opacity="0.6" />
        <path d="M390 748 Q404 741 414 753 Q409 770 396 767 Z" fill="#3f635e" opacity="0.6" />
        <path d="M484 705 Q500 698 509 711 Q503 727 492 724 Z" fill="#6f8b7d" opacity="0.38" />
        <path d="M565 706 Q571 727 563 743M377 706 Q371 729 381 742M538 676 Q544 698 539 718" fill="none" stroke="#8c493b" strokeWidth="2.6" opacity="0.54" />
      </g>
      <g filter="url(#ink-soft)">
        <path d="M461 683 L489 681 L491 731 L463 733 Z" fill="#a38b58" stroke="#061215" strokeWidth="3.8" />
        <path d="M467 689 L484 688 L485 725 L468 726 Z" fill="none" stroke="#e3c98c" strokeWidth="1.5" opacity="0.56" />
        <circle cx="476" cy="700" r="4.3" fill="#25261f" />
        <path d="M476 703 L476 712" fill="none" stroke="#25261f" strokeWidth="3.2" />
        <path d="M462 683 Q476 666 490 681" fill="none" stroke="#061216" strokeWidth="9" />
        <path d="M462 683 Q476 666 490 681" fill="none" stroke="#a69b7e" strokeWidth="4.5" />
        <path d="M467 739 Q476 735 485 739 L484 753 Q477 763 468 754 Z" fill="#20393c" stroke="#061216" strokeWidth="3" />
        <path d="M469 745 Q477 741 483 746" fill="none" stroke="#8fa094" strokeWidth="1.8" opacity="0.55" />
      </g>
      <g fill="#a1b2a0" opacity="0.56">
        <circle cx="357" cy="683" r="2.4" /><circle cx="357" cy="700" r="2.2" /><circle cx="360" cy="786" r="2.2" />
        <circle cx="590" cy="668" r="2.4" /><circle cx="594" cy="684" r="2.2" /><circle cx="597" cy="776" r="2.2" />
        <circle cx="378" cy="793" r="2.2" /><circle cx="416" cy="790" r="2.2" /><circle cx="454" cy="787" r="2.2" />
        <circle cx="534" cy="782" r="2.2" /><circle cx="574" cy="780" r="2.2" />
      </g>
      <g fill="#c3d3c6" opacity="0.54">
        <path d="M373 621 Q386 612 401 616 Q385 622 373 621 Z" />
        <path d="M501 620 Q517 612 534 616 Q519 624 501 620 Z" />
        <path d="M398 775 Q411 771 423 776 Q411 780 398 775 Z" />
        <circle cx="407" cy="594" r="2.2" fill="#d6e1d7" /><circle cx="450" cy="588" r="1.6" fill="#d6e1d7" />
        <circle cx="463" cy="643" r="2.6" fill="#c0d3cd" /><circle cx="582" cy="635" r="2.1" fill="#c0d3cd" />
      </g>
      <path d="M339 742 Q327 764 337 792" fill="none" stroke="#6e968f" strokeWidth="2.2" opacity="0.34" />
      <path d="M359 798 Q467 818 599 791" fill="none" stroke="#061318" strokeWidth="3.5" opacity="0.54" />
      <g fill="none" stroke="#d9c294" strokeWidth="1.5" opacity="0.38">
        <path d="M358 690 Q364 720 361 751M574 669 Q580 703 577 735M369 791 L416 788" />
      </g>

      {/* 铁盒旁倒扣的塑料筐与旧录音机 */}
      <ellipse cx="741" cy="817" rx="111" ry="22" fill="#031014" opacity="0.58" />
      <g filter="url(#ink-soft)">
        <path d="M656 751 L807 742 L831 762 L650 774 Z" fill="#37514f" stroke="#051115" strokeWidth="4" />
        <path d="M650 774 L831 762 L826 801 L655 814 Z" fill="#263e41" stroke="#051115" strokeWidth="4" />
        <path d="M659 763 L696 760 L697 774 L660 778 Z M712 758 L749 755 L750 769 L713 773 Z M766 754 L803 752 L806 766 L767 769 Z" fill="#10272c" />
        <path d="M662 785 L697 782 L697 797 L663 801 Z M712 780 L748 777 L748 792 L713 796 Z M766 777 L801 774 L800 789 L766 793 Z" fill="#12282d" />
        <path d="M659 775 L823 765" fill="none" stroke="#9aafa2" strokeWidth="1.6" opacity="0.36" />
      </g>
      <path d="M655 814 Q744 830 826 801" fill="none" stroke="#061318" strokeWidth="4" opacity="0.55" />
      <g filter="url(#ink-soft)">
        <path d="M691 642 Q691 618 711 616 L769 609 Q790 608 792 632" fill="none" stroke="#051115" strokeWidth="16" />
        <path d="M691 642 Q691 618 711 616 L769 609 Q790 608 792 632" fill="none" stroke="#6f7f73" strokeWidth="8" />
        <path d="M697 635 Q699 621 716 620 L760 614" fill="none" stroke="#c4c5a5" strokeWidth="1.9" opacity="0.5" />
        <path d="M686 644 L699 641 L700 655 L688 658 Z M785 630 L798 631 L798 644 L785 645 Z" fill="#2a4242" stroke="#061216" strokeWidth="3" />
      </g>
      <g filter="url(#ink-rough)">
        <path d="M665 663 Q665 653 677 650 L792 639 Q807 638 809 654 L808 740 Q808 752 795 756 L679 766 Q664 765 664 751 Z" fill="#526860" stroke="#051115" strokeWidth="5.5" />
        <path d="M669 664 L681 646 L791 635 L808 651 L795 662 L676 675 Z" fill="#73877a" stroke="#061216" strokeWidth="3.8" />
        <path d="M674 675 L796 663 L807 654 L806 739 L794 753 L676 764 L665 750 Z" fill="#3b5351" opacity="0.62" />
      </g>
      <path d="M685 655 L785 645 L799 654 L679 666 Z" fill="#8fa08e" opacity="0.44" />
      <g filter="url(#ink-soft)">
        <path d="M680 684 Q680 676 690 675 L725 672 Q734 672 735 682 L736 721 Q735 730 726 731 L690 734 Q680 734 679 725 Z" fill="#243a3c" stroke="#051115" strokeWidth="3.5" />
        <g fill="none" stroke="#82958a" strokeWidth="2" opacity="0.65">
          <path d="M688 686 H727M687 693 H728M686 700 H729M686 707 H729M686 714 H728M688 721 H726" />
        </g>
        <path d="M690 678 L728 675" fill="none" stroke="#b7b99c" strokeWidth="1.6" opacity="0.42" />
      </g>
      <g filter="url(#ink-soft)">
        <rect x="741" y="668" width="59" height="51" rx="5" fill="#0f2528" stroke="#051115" strokeWidth="4" />
        <path d="M748 678 Q748 675 752 675 L791 673 Q794 673 794 677 L795 711 Q795 714 792 715 L751 717 Q748 717 748 713 Z" fill="#b7a57f" stroke="#0a1b19" strokeWidth="2.5" />
        <rect x="752" y="678" width="39" height="11" rx="1" fill="#e1d2ad" />
        <path d="M756 682H772M756 686H785" fill="none" stroke="#716650" strokeWidth="1.2" opacity="0.7" />
        <path d="M777 683H787" fill="none" stroke="#a65343" strokeWidth="1.5" opacity="0.72" />
        <circle cx="763" cy="698" r="8.2" fill="#4c3a2a" stroke="#17211e" strokeWidth="2.2" />
        <circle cx="763" cy="698" r="4.6" fill="none" stroke="#aa9877" strokeWidth="1.4" opacity="0.65" />
        <circle cx="763" cy="698" r="3.1" fill="#d4c8aa" stroke="#2e2b20" strokeWidth="1.5" />
        <circle cx="783" cy="697" r="7.2" fill="#4c3a2a" stroke="#17211e" strokeWidth="2.2" />
        <circle cx="783" cy="697" r="4" fill="none" stroke="#aa9877" strokeWidth="1.3" opacity="0.62" />
        <circle cx="783" cy="697" r="2.7" fill="#d4c8aa" stroke="#2e2b20" strokeWidth="1.5" />
        <rect x="752" y="705" width="39" height="6.5" rx="1.5" fill="#272a22" stroke="#18231f" strokeWidth="1.2" />
        <path d="M755 707H788" fill="none" stroke="#947c55" strokeWidth="1.6" opacity="0.66" />
        <circle cx="752" cy="680" r="1.1" fill="#433e31" /><circle cx="792" cy="678" r="1.1" fill="#433e31" />
        <circle cx="752" cy="712" r="1.1" fill="#433e31" /><circle cx="791" cy="710" r="1.1" fill="#433e31" />
        <path d="M750 677 L773 673" fill="none" stroke="#e1e6d6" strokeWidth="1.8" opacity="0.44" />
        <rect x="747" y="656" width="32" height="9" rx="2" fill="#bda77f" opacity="0.74" />
        <path d="M753 661H773" fill="none" stroke="#665b47" strokeWidth="1.4" opacity="0.7" />
        <circle cx="794" cy="661" r="4.6" fill={tapePlayed ? "#ffd995" : "#5d5142"} stroke="#071315" strokeWidth="2.2" />
        <circle cx="793" cy="660" r="1.3" fill={tapePlayed ? "#fff3c9" : "#8a785f"} opacity="0.7" />
      </g>
      <g filter="url(#ink-soft)">
        <rect x="738" y="729" width="11" height="13" rx="2" fill="#aab29d" stroke="#051115" strokeWidth="2.2" />
        <rect x="752" y="727" width="11" height={tapePlayed ? "10" : "13"} rx="2" fill={tapePlayed ? "#d8c796" : "#aab29d"} stroke="#051115" strokeWidth="2.2" />
        <rect x="766" y="725" width="11" height="13" rx="2" fill="#929f91" stroke="#051115" strokeWidth="2.2" />
        <rect x="780" y="723" width="11" height="13" rx="2" fill="#aab29d" stroke="#051115" strokeWidth="2.2" />
        <circle cx="689" cy="679" r="3.5" fill="#b58a55" opacity="0.6" />
      </g>
      <path d="M752 735 L760 734M780 731 L788 730M749 664 L754 663" fill="none" stroke="#d0dfd4" strokeWidth="1.4" opacity="0.46" />
      <g filter="url(#ink-soft)">
        <circle cx="686" cy="667" r="7" fill="#273e3e" stroke="#051115" strokeWidth="2.5" />
        <circle cx="703" cy="666" r="5" fill="#273e3e" stroke="#051115" strokeWidth="2.2" />
        <path d="M682 665 H690M700 664 H706" fill="none" stroke="#bcc2a2" strokeWidth="1.4" opacity="0.46" />
        <path d="M786 643 L803 618 L809 622 L792 646 Z" fill="#73887b" stroke="#051115" strokeWidth="3" />
        <circle cx="806" cy="619" r="4.5" fill="#a7ad95" stroke="#051115" strokeWidth="2.2" />
      </g>
      <g fill="#b9cfc8" opacity="0.5">
        <path d="M674 653 Q684 645 698 646 Q685 652 674 653 Z" />
        <path d="M744 649 Q754 643 765 644 Q755 651 744 649 Z" />
        <circle cx="791" cy="646" r="2.4" /><circle cx="669" cy="686" r="2.1" /><circle cx="801" cy="743" r="2.4" />
        <circle cx="712" cy="657" r="1.8" /><circle cx="766" cy="650" r="1.7" />
      </g>
      <path d="M665 682 Q661 710 669 737 M806 672 Q809 702 804 732" fill="none" stroke="#6e8e85" strokeWidth="2" opacity="0.3" />
      <path d="M678 764 Q740 778 798 754" fill="none" stroke="#051216" strokeWidth="3.8" opacity="0.6" />
      <g fill="none" stroke="#0a1c20" strokeWidth="2" opacity="0.66">
        <path d="M659 770 Q642 784 625 796M811 762 Q832 772 848 787" />
      </g>
      <path d="M617 797 Q631 788 645 797" fill="none" stroke="#c9b58b" strokeWidth="2.2" opacity="0.45" />

      {/* 磁带响过之后：栏杆边面向灯的老周背影 */}
      {tapePlayed && (
        <g>
          <ellipse cx="1131" cy="826" rx="108" ry="22" fill="#020c10" opacity="0.62" />
          <g filter="url(#ink-rough)">
            <path d="M1070 618 L1123 624 Q1125 680 1118 737 Q1111 778 1102 812 L1068 816 Q1073 764 1067 708 Z" fill="#1d303c" stroke="#051115" strokeWidth="5" />
            <path d="M1127 623 L1181 612 Q1186 666 1189 717 Q1188 773 1201 808 L1168 819 Q1143 771 1137 716 Z" fill="#213642" stroke="#051115" strokeWidth="5" />
            <path d="M1098 647 Q1103 705 1090 762M1178 641 Q1179 704 1182 762" fill="none" stroke="#0b1c27" strokeWidth="2.6" opacity="0.72" />
            <path d="M1079 672 Q1082 723 1078 763M1149 661 Q1158 710 1157 753M1168 779 L1182 792" fill="none" stroke="#51636b" strokeWidth="1.6" opacity="0.42" />
            <path d="M1070 809 Q1091 799 1110 815 L1117 825 Q1094 832 1059 823 Z" fill="#142027" stroke="#051115" strokeWidth="4" />
            <path d="M1168 807 Q1188 800 1208 813 L1220 823 Q1197 833 1160 823 Z" fill="#131f26" stroke="#051115" strokeWidth="4" />
            <path d="M1075 817 Q1091 821 1107 817M1178 817 Q1196 821 1211 816" fill="none" stroke="#76918e" strokeWidth="1.6" opacity="0.38" />
          </g>
          {/* 旧制服上衣 */}
          <g filter="url(#ink-rough)">
            <path d="M1082 444 Q1053 445 1034 464 Q1024 488 1025 528 Q1020 580 1034 646 Q1079 666 1122 664 Q1169 663 1205 640 L1207 535 Q1203 477 1172 444 Q1150 432 1128 433 Z" fill="#334b59" stroke="#051115" strokeWidth="5.5" />
            <path d="M1040 455 Q1068 442 1101 440 L1085 536 Q1082 605 1091 657 Q1060 654 1034 646 Q1020 580 1025 528 Q1025 482 1040 455 Z" fill="#405968" opacity="0.6" />
            <path d="M1172 444 Q1203 477 1207 535 L1205 640 Q1185 653 1160 657 Q1181 590 1170 527 Q1161 480 1149 440 Z" fill="#243a49" opacity="0.62" />
          </g>
          <path d="M1043 472 Q1071 448 1104 441" fill="none" stroke="#8fa6a8" strokeWidth="2" opacity="0.42" />
          <path d="M1175 448 Q1202 478 1207 526" fill="none" stroke="#e8be79" strokeWidth="2.6" opacity="0.58" />
          <path d="M1128 460 Q1118 535 1123 598 Q1128 633 1125 660" fill="none" stroke="#0a1b26" strokeWidth="3" opacity="0.72" />
          <path d="M1131 462 Q1125 530 1129 592 Q1134 629 1131 657" fill="none" stroke="#718690" strokeWidth="1.3" opacity="0.34" />
          <path d="M1042 484 Q1091 500 1140 493 Q1183 486 1205 470" fill="none" stroke="#0b1e29" strokeWidth="2.5" opacity="0.7" />
          <path d="M1044 488 Q1090 504 1140 497 Q1181 490 1204 475" fill="none" stroke="#879b9f" strokeWidth="1.3" opacity="0.33" />
          <path d="M1039 546 Q1044 574 1038 603M1198 532 Q1204 561 1198 590M1041 614 Q1117 634 1201 606 L1201 618 Q1120 646 1038 626 Z" fill="#9caa9e" opacity="0.22" />
          <path d="M1062 575 Q1118 588 1176 568 L1179 584 Q1121 605 1063 591 Z" fill="#29414f" stroke="#071823" strokeWidth="3" filter="url(#ink-soft)" />
          <circle cx="1087" cy="584" r="5" fill="#b1975f" stroke="#151912" strokeWidth="2.2" />
          <circle cx="1148" cy="584" r="5" fill="#b1975f" stroke="#151912" strokeWidth="2.2" />
          <g fill="none" stroke="#0a1b26" strokeWidth="2.2" opacity="0.72">
            <path d="M1039 514 Q1048 547 1038 553M1190 509 Q1183 548 1194 557M1043 632 Q1071 643 1098 645M1145 642 Q1175 640 1202 627" />
          </g>
          <g fill="none" stroke="#9cb0b2" strokeWidth="1.4" opacity="0.3">
            <path d="M1047 514 Q1052 542 1047 572M1188 509 Q1182 536 1186 561M1062 597 Q1084 605 1106 606M1158 600 Q1179 594 1194 586" />
          </g>
          <path d="M1034 646 Q1079 665 1122 663 Q1169 662 1205 640" fill="none" stroke="#071923" strokeWidth="3.6" opacity="0.8" />
          {/* 衣领与空着的后领口 */}
          <path d="M1100 438 L1130 448 L1137 441 L1162 430 L1170 443 L1188 461 L1163 476 L1129 465 L1102 457 Z" fill="#3b5664" stroke="#051115" strokeWidth="4" filter="url(#ink-soft)" />
          <path d="M1135 439 Q1151 449 1166 439" fill="none" stroke="#0a1c27" strokeWidth="7" />
          <path d="M1107 443 Q1122 454 1134 450M1169 445 Q1181 453 1185 463" fill="none" stroke="#8ea4a4" strokeWidth="1.6" opacity="0.42" />
          {/* 左臂垂着，右臂微微向灯那边偏 */}
          <g filter="url(#ink-rough)">
            <path d="M1038 466 Q1014 484 1012 527 L1010 584 Q1011 625 1018 650 L1044 660 Q1048 611 1045 568 L1053 518 Q1055 490 1067 470 Z" fill="#2d4554" stroke="#051115" strokeWidth="5" />
            <path d="M1185 452 Q1208 465 1213 507 L1215 574 Q1214 613 1197 642 L1168 634 Q1184 598 1180 555 L1174 506 Q1166 477 1156 460 Z" fill="#314b5b" stroke="#051115" strokeWidth="5" />
          </g>
          <g fill="none" stroke="#0a1b26" strokeWidth="2.2" opacity="0.7">
            <path d="M1023 507 Q1033 537 1021 555M1042 574 Q1031 600 1039 625M1207 498 Q1194 519 1206 538M1204 572 Q1187 596 1198 616" />
          </g>
          <g fill="none" stroke="#91a6a7" strokeWidth="1.5" opacity="0.3">
            <path d="M1025 492 Q1018 521 1020 551M1189 465 Q1203 491 1206 526M1013 608 Q1013 627 1018 642" />
          </g>
          <path d="M1021 638 Q1033 648 1049 647M1174 622 Q1184 631 1198 626" fill="none" stroke="#a8b2a0" strokeWidth="7" opacity="0.24" />
          <path d="M1017 650 Q1020 670 1037 673 Q1052 668 1049 652 Z" fill="#9c876d" stroke="#051115" strokeWidth="3.2" filter="url(#ink-soft)" />
          <path d="M1026 654 Q1028 663 1035 668M1036 653 Q1038 663 1043 666" fill="none" stroke="#5f5344" strokeWidth="1.7" opacity="0.68" />
          <path d="M1170 633 Q1177 644 1196 640" fill="none" stroke="#071923" strokeWidth="3.4" />
          {/* 后颈、侧脸一点暖光与旧制服帽 */}
          <path d="M1126 420 L1168 418 L1167 446 Q1146 453 1127 445 Z" fill="#8e7f69" stroke="#051115" strokeWidth="3.6" />
          <path d="M1130 426 Q1146 432 1161 426" fill="none" stroke="#5d5345" strokeWidth="1.8" opacity="0.66" />
          <g filter="url(#ink-soft)">
            <path d="M1108 382 Q1113 349 1152 343 Q1180 345 1191 376 Q1195 403 1182 427 Q1166 441 1144 431 Q1117 419 1108 393 Z" fill="#a38d72" stroke="#051115" strokeWidth="4" />
            <path d="M1170 386 Q1188 398 1184 423 Q1177 436 1163 435 Q1175 415 1170 386 Z" fill="#8a775f" opacity="0.58" />
            <path d="M1158 394 Q1172 387 1177 400 Q1174 416 1162 418 Q1154 409 1158 394 Z" fill="#958068" stroke="#0a1718" strokeWidth="2.8" />
            <path d="M1162 400 Q1168 398 1169 406" fill="none" stroke="#5b4f40" strokeWidth="1.6" opacity="0.7" />
            <path d="M1108 388 Q1106 410 1120 426 Q1137 440 1157 432 Q1131 433 1118 406 Z" fill="#555f5c" stroke="#06151c" strokeWidth="2.8" />
            <path d="M1112 393 Q1118 411 1136 423M1121 388 Q1127 405 1143 418" fill="none" stroke="#8d9690" strokeWidth="1.5" opacity="0.48" />
          </g>
          <g filter="url(#ink-rough)">
            <path d="M1098 382 Q1097 351 1139 335 Q1178 334 1190 370 L1179 389 Q1148 370 1112 394 Z" fill="#263d4a" stroke="#051115" strokeWidth="4.8" />
            <path d="M1098 382 Q1097 351 1139 335 Q1178 334 1190 370" fill="none" stroke="#7d9396" strokeWidth="1.8" opacity="0.38" />
            <path d="M1109 380 Q1139 366 1180 380 L1180 393 Q1146 378 1111 397 Z" fill="#172b37" stroke="#06151d" strokeWidth="2.6" />
            <path d="M1175 369 Q1204 368 1223 388 Q1208 399 1179 390 Z" fill="#192e3a" stroke="#051115" strokeWidth="4" />
            <path d="M1180 390 Q1202 395 1218 390" fill="none" stroke="#d7ae6e" strokeWidth="2.2" opacity="0.46" />
          </g>
          <path d="M1138 340 Q1168 340 1187 367" fill="none" stroke="#e0b775" strokeWidth="2.8" opacity="0.54" />
          <path d="M1122 349 Q1144 339 1165 343" fill="none" stroke="#9bb0b1" strokeWidth="1.6" opacity="0.38" />
          <path d="M1187 376 Q1204 378 1218 389" fill="none" stroke="#f0c77e" strokeWidth="2.3" opacity="0.68" />
          <path d="M1213 506 L1215 574 Q1214 607 1202 633" fill="none" stroke="#eabe79" strokeWidth="2.4" opacity="0.52" />
          <path d="M1187 703 Q1189 764 1200 802" fill="none" stroke="#d4ae74" strokeWidth="2.2" opacity="0.27" />
          {/* 肩头雨珠 */}
          <g fill="none" stroke="#b4d3ce" strokeWidth="2" strokeLinecap="round" opacity="0.5">
            <path d="M1070 451 Q1063 463 1065 473M1104 444 Q1098 456 1102 463M1152 449 Q1158 457 1155 465M1036 487 Q1033 498 1037 507M1194 488 Q1199 498 1196 508" />
          </g>
          <g fill="#c0dcd5" opacity="0.54">
            <circle cx="1086" cy="453" r="2.2" /><circle cx="1128" cy="449" r="1.6" /><circle cx="1172" cy="457" r="2" />
            <circle cx="1046" cy="488" r="1.8" /><circle cx="1180" cy="481" r="1.6" /><circle cx="1102" cy="439" r="1.4" />
            <circle cx="1164" cy="341" r="1.8" /><circle cx="1131" cy="351" r="1.4" />
          </g>
          <ellipse cx="1140" cy="581" rx="13" ry="6" fill="#99a99f" opacity="0.15" />
          <ellipse cx="1062" cy="532" rx="12" ry="20" fill="#8ea5a8" opacity="0.11" transform="rotate(16 1062 532)" />
        </g>
      )}
      {tapePlayed && (
        <g opacity="0.42" filter="url(#ink-soft)">
          <path d="M1048 838 Q1128 829 1207 840 L1194 875 Q1122 888 1042 872 Z" fill="#071a24" />
          <path d="M1070 852 Q1080 875 1103 873 Q1108 882 1092 885 M1136 845 Q1148 867 1179 866 L1187 856" fill="none" stroke="#e2ba78" strokeWidth="3" opacity="0.34" />
          <path d="M1044 861 Q1052 882 1074 882M1188 847 L1205 873" fill="none" stroke="#7eaaa9" strokeWidth="2.4" opacity="0.28" />
        </g>
      )}

      {/* 雨点砸进脚边水洼的小圈与溅起的水线 */}
      <g fill="none" strokeLinecap="round">
        <g stroke="#c3dcd5" opacity="0.44">
          <ellipse cx="392" cy="838" rx="29" ry="5.5" strokeWidth="1.8" />
          <ellipse cx="392" cy="838" rx="14" ry="2.8" strokeWidth="1.2" />
          <path d="M391 829L386 818M396 828L402 817" strokeWidth="1.6" />
          <ellipse cx="676" cy="892" rx="34" ry="6" strokeWidth="1.8" />
          <ellipse cx="676" cy="892" rx="17" ry="3.2" strokeWidth="1.2" />
          <path d="M676 884 L670 871M681 883 L688 871" strokeWidth="1.6" />
          <ellipse cx="1282" cy="912" rx="38" ry="7" strokeWidth="1.8" />
          <ellipse cx="1282" cy="912" rx="18" ry="3.4" strokeWidth="1.2" />
          <path d="M1283 904 L1278 891M1288 903 L1295 890" strokeWidth="1.6" />
          <ellipse cx="1464" cy="879" rx="21" ry="4.2" strokeWidth="1.5" />
          <ellipse cx="870" cy="928" rx="24" ry="4.8" strokeWidth="1.5" />
          <ellipse cx="314" cy="692" rx="14" ry="2.8" strokeWidth="1.3" />
        </g>
        <g stroke="#f1cf97" opacity="0.36">
          <ellipse cx="1378" cy="876" rx="25" ry="4.6" strokeWidth="1.5" />
          <ellipse cx="754" cy="873" rx="25" ry="4.5" strokeWidth="1.5" />
          <ellipse cx="532" cy="848" rx="19" ry="3.8" strokeWidth="1.4" />
        </g>
      </g>
      <g fill="#b6d1cb" opacity="0.48">
        <circle cx="365" cy="824" r="2" /><circle cx="410" cy="845" r="1.6" /><circle cx="656" cy="902" r="1.8" />
        <circle cx="698" cy="886" r="1.5" /><circle cx="1262" cy="904" r="2" /><circle cx="1310" cy="919" r="1.6" />
        <circle cx="1458" cy="887" r="1.8" /><circle cx="904" cy="920" r="1.5" /><circle cx="785" cy="924" r="1.4" />
      </g>

      {/* 右下角雨箅子与游走的积水 */}
      <g filter="url(#ink-soft)">
        <path d="M1454 946 L1564 941 L1586 966 L1462 975 Z" fill="#10252a" stroke="#061418" strokeWidth="4.5" />
        <path d="M1468 950 L1556 946 L1571 963 L1474 970 Z" fill="#07191f" stroke="#284448" strokeWidth="2" />
        <g fill="#365a5d" opacity="0.74">
          <path d="M1478 951 L1485 950 L1491 967 L1483 969 Z" />
          <path d="M1496 950 L1503 949 L1509 966 L1501 968 Z" />
          <path d="M1514 949 L1521 949 L1528 965 L1519 967 Z" />
          <path d="M1532 948 L1539 948 L1546 964 L1537 966 Z" />
          <path d="M1549 947 L1555 947 L1563 962 L1555 965 Z" />
        </g>
        <path d="M1460 957 Q1485 968 1513 962M1528 970 Q1550 964 1576 967" fill="none" stroke="#9bc5c1" strokeWidth="2.2" opacity="0.42" />
        <path d="M1464 977 Q1524 991 1594 970" fill="none" stroke="#06151a" strokeWidth="4" opacity="0.6" />
      </g>
      <g fill="none" stroke="#86a39b" strokeWidth="1.4" opacity="0.32">
        <path d="M1438 947 Q1448 951 1454 957M1419 939 Q1428 942 1434 948" />
      </g>

      {/* 细雨斜落、湿肩的水汽与来自对面新馆的暖光 */}
      <g fill="none" stroke="#aac9c9" strokeLinecap="round" pointerEvents="none">
        {ROOF_RAIN.map(([x1, y1, x2, y2], index) => (
          <path
            key={`roof-rain-${index}`}
            d={`M${x1} ${y1} L${x2} ${y2}`}
            strokeWidth={index % 4 === 0 ? 2 : index % 3 === 0 ? 1.7 : 1.2}
            opacity={index % 5 === 0 ? 0.28 : index % 3 === 0 ? 0.21 : 0.15}
          />
        ))}
      </g>
      <g fill="none" stroke="#d6e6df" strokeWidth="1.2" opacity="0.16" filter="url(#mid-blur)" pointerEvents="none">
        <path d="M850 300 Q1030 278 1174 294M1088 328 Q1252 312 1434 329M120 470 Q252 454 340 468M324 592 Q454 579 588 593M710 640 Q852 628 1004 642" />
      </g>
      <ellipse cx="1318" cy="258" rx="192" ry="132" fill="url(#roofHallGlow)" opacity="0.36" pointerEvents="none" />
      <path d="M1300 302 L1380 292 L1180 1000 L900 1000 Z" fill="url(#roofWarmWash)" opacity="0.25" pointerEvents="none" />
      <g fill="none" stroke="#ffd995" strokeWidth="2.4" opacity="0.26" filter="url(#glow-soft)" pointerEvents="none">
        <path d="M1322 310 Q1314 377 1338 444M1364 308 Q1374 366 1358 428M1284 314 Q1274 372 1290 424" />
      </g>
      <g fill="#f3cf91" opacity="0.36" pointerEvents="none">
        <circle cx="1216" cy="470" r="1.6" /><circle cx="1276" cy="528" r="1.2" /><circle cx="1454" cy="468" r="1.5" />
        <circle cx="1368" cy="588" r="1.3" /><circle cx="1486" cy="562" r="1.1" /><circle cx="1272" cy="648" r="1.2" />
      </g>
      <g fill="#c0d7cf" opacity="0.32" pointerEvents="none">
        <circle cx="314" cy="508" r="1.5" /><circle cx="604" cy="378" r="1.3" /><circle cx="932" cy="474" r="1.2" />
        <circle cx="962" cy="610" r="1.5" /><circle cx="852" cy="290" r="1.3" /><circle cx="610" cy="760" r="1.1" />
      </g>
      <rect x="0" y="0" width="1600" height="1000" fill="url(#wet-sheen)" opacity="0.1" pointerEvents="none" />
      <path d="M64 62 Q132 84 196 67 M1398 78 Q1478 102 1560 82 M142 958 Q234 936 304 956 M1186 982 Q1318 958 1466 978" fill="none" stroke="#e7d7b8" strokeWidth="1.1" opacity="0.09" pointerEvents="none" />
      <rect x="0" y="0" width="1600" height="1000" fill="url(#paper-fibers)" opacity="0.6" pointerEvents="none" />
      <rect x="0" y="0" width="1600" height="1000" fill="url(#vignette)" pointerEvents="none" />
    </svg>
  );
}
