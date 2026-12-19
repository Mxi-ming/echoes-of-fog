import type { EndingId } from "../game/types";

/**
 * 五种结局各自独立的 1600×1000 手绘插画。
 * 全部为内联 SVG：墨线、水粉平涂、旧纸颗粒与局部晕染。
 * 所有本地 defs id 以 endingE1… / endingE2… 等开头，避免与全局 ArtDefs 冲突。
 */

const endingE1Rain: ReadonlyArray<readonly [number, number, number, number]> = [
  [26, 16, 17, 52], [84, 80, 75, 112], [148, 28, 139, 60], [206, 102, 196, 138],
  [268, 46, 258, 82], [324, 122, 314, 156], [388, 18, 378, 52], [442, 88, 432, 122],
  [504, 30, 493, 68], [562, 108, 551, 144], [628, 54, 617, 90], [694, 16, 684, 49],
  [754, 98, 743, 134], [818, 42, 808, 76], [884, 116, 873, 151], [946, 26, 936, 60],
  [1012, 76, 1001, 112], [1076, 34, 1065, 68], [1138, 92, 1128, 124], [1204, 22, 1194, 56],
  [1268, 102, 1258, 136], [1332, 44, 1322, 78], [1396, 118, 1386, 150], [1462, 26, 1452, 60],
  [1526, 86, 1515, 122], [1574, 34, 1564, 68],
];

function EndingArtE1() {
  return (
    <svg
      className="ending-art-svg"
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      width="100%"
      height="100%"
    >
      <defs>
        <linearGradient id="endingE1Sky" x1="0" y1="0" x2="0.15" y2="1">
          <stop offset="0" stopColor="#9eb8b0" />
          <stop offset="0.38" stopColor="#7c9d98" />
          <stop offset="0.75" stopColor="#53777a" />
          <stop offset="1" stopColor="#375b62" />
        </linearGradient>
        <radialGradient id="endingE1SkyBreak" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#e4e9d8" stopOpacity="0.68" />
          <stop offset="0.55" stopColor="#c6d6c8" stopOpacity="0.3" />
          <stop offset="1" stopColor="#a0bbb2" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="endingE1Plaza" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#53767a" />
          <stop offset="0.45" stopColor="#355960" />
          <stop offset="1" stopColor="#233f48" />
        </linearGradient>
        <linearGradient id="endingE1Desk" x1="0" y1="0" x2="0.12" y2="1">
          <stop offset="0" stopColor="#557471" />
          <stop offset="0.25" stopColor="#3e5e5f" />
          <stop offset="0.56" stopColor="#29484d" />
          <stop offset="0.83" stopColor="#1b353c" />
          <stop offset="1" stopColor="#11262e" />
        </linearGradient>
        <radialGradient id="endingE1DeskSheen" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#c5d9cd" stopOpacity="0.35" />
          <stop offset="0.48" stopColor="#83a6a3" stopOpacity="0.14" />
          <stop offset="1" stopColor="#42676c" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="endingE1Paper" x1="0" y1="0" x2="1" y2="0.35">
          <stop offset="0" stopColor="#eadab9" />
          <stop offset="0.32" stopColor="#f2e4c6" />
          <stop offset="0.7" stopColor="#efe0bf" />
          <stop offset="1" stopColor="#e1ccA6" />
        </linearGradient>
        <linearGradient id="endingE1Fold" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#594834" stopOpacity="0" />
          <stop offset="0.35" stopColor="#594834" stopOpacity="0.13" />
          <stop offset="0.52" stopColor="#30281f" stopOpacity="0.21" />
          <stop offset="0.67" stopColor="#fff4d8" stopOpacity="0.22" />
          <stop offset="1" stopColor="#594834" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="endingE1FormPaper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ead8af" />
          <stop offset="0.55" stopColor="#e3cfa6" />
          <stop offset="1" stopColor="#d3bb91" />
        </linearGradient>
        <radialGradient id="endingE1UmbrellaGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ead7a8" stopOpacity="0.55" />
          <stop offset="1" stopColor="#ead7a8" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="endingE1CupRing" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#b09368" stopOpacity="0.5" />
          <stop offset="1" stopColor="#7e6f58" stopOpacity="0.1" />
        </linearGradient>
        <pattern id="endingE1Newsprint" width="7" height="7" patternUnits="userSpaceOnUse">
          <circle cx="1.2" cy="1.5" r="0.48" fill="#5e5141" opacity="0.2" />
          <circle cx="4.8" cy="4.2" r="0.38" fill="#5e5141" opacity="0.14" />
          <path d="M0 6.5H7" stroke="#77664f" strokeWidth="0.32" opacity="0.12" />
        </pattern>
        <pattern id="endingE1WoodGrain" width="88" height="30" patternUnits="userSpaceOnUse" patternTransform="rotate(-2)">
          <path d="M0 9Q26 3 48 10T88 8M0 22Q31 17 59 24T88 21" fill="none" stroke="#0a1d22" strokeWidth="1.1" opacity="0.22" />
          <path d="M12 15Q28 10 46 15" fill="none" stroke="#89aaa4" strokeWidth="0.8" opacity="0.14" />
        </pattern>
        <clipPath id="endingE1PaperClip">
          <path d="M248 157C364 150 492 154 620 148C692 143 752 153 800 147C874 143 958 153 1044 147C1148 143 1248 151 1352 145C1358 154 1351 184 1355 212C1361 252 1353 302 1357 341C1366 426 1351 512 1358 594C1365 660 1356 724 1361 782C1363 830 1355 872 1357 895C1268 903 1190 912 1114 907C1042 918 956 912 874 913C816 922 760 911 704 911C630 917 552 907 486 912C398 919 310 913 240 899C234 866 245 823 241 779C232 724 249 672 241 620C234 560 248 498 240 436C234 386 249 332 243 283C237 238 245 198 248 157Z" />
        </clipPath>
        <clipPath id="endingE1FormClip">
          <path d="M286 466L650 462L658 499L644 526L657 560L643 596L656 630L645 667L657 704L644 742L656 778L645 815L288 813Z" />
        </clipPath>
        <clipPath id="endingE1TableClip">
          <rect x="0" y="280" width="1600" height="720" />
        </clipPath>
      </defs>

      {/* ── 雨后的清晨广场：浅亮天色与远处人影 ─────────── */}
      <rect width="1600" height="1000" fill="url(#endingE1Sky)" />
      <ellipse cx="332" cy="42" rx="460" ry="190" fill="url(#endingE1SkyBreak)" />
      <ellipse cx="1170" cy="74" rx="410" ry="168" fill="url(#endingE1SkyBreak)" opacity="0.72" />
      <g fill="#a8c1b8" opacity="0.32" filter="url(#mid-blur)">
        <path d="M0 92C140 56 260 84 380 62C460 46 560 68 660 92C540 108 420 100 292 118C180 132 74 120 0 128Z" />
        <path d="M1020 52C1148 24 1288 46 1392 34C1470 26 1538 44 1600 60V94C1508 86 1418 94 1326 88C1194 80 1110 96 1020 52Z" />
      </g>
      <g fill="#e1e6d4" opacity="0.3" filter="url(#soft-blur)">
        <ellipse cx="270" cy="164" rx="284" ry="20" />
        <ellipse cx="1320" cy="154" rx="244" ry="18" />
      </g>

      {/* 广场对面的校舍剪影 */}
      <g filter="url(#ink-rough)" opacity="0.5">
        <path d="M0 194L0 150L86 128L162 148L230 112L314 140L390 104L480 132L556 110L632 148L694 140L744 176L786 198V284H0Z" fill="#4d7074" />
        <path d="M262 196V92H334V196M278 92L298 58L318 92M281 112H315V128H281ZM281 142H315V158H281ZM281 170H315V184H281Z" fill="#688987" opacity="0.7" />
        <path d="M362 196V130L436 112L510 136V196H362Z" fill="#56787a" />
        <path d="M376 144L405 128L435 142M432 129L461 139L492 131" fill="none" stroke="#a1bcb2" strokeWidth="3" opacity="0.35" />
        <path d="M1164 202V120L1248 92L1342 124L1428 86L1520 126L1600 108V206Z" fill="#42666d" />
        <path d="M1228 138L1250 112L1272 138M1250 138V176H1268V138M1438 118L1462 100L1488 124" fill="none" stroke="#84a5a0" strokeWidth="2.4" opacity="0.42" />
        <path d="M1296 144H1380V154H1296ZM1296 166H1380V176H1296Z" fill="#203f48" opacity="0.55" />
        <path d="M1488 144H1572V154H1488ZM1488 166H1572V176H1488Z" fill="#203f48" opacity="0.55" />
      </g>
      <g fill="none" stroke="#31545c" strokeWidth="4.5" strokeLinecap="round" opacity="0.56" filter="url(#ink-soft)">
        <path d="M42 246C40 210 38 180 28 152M38 186C58 166 78 152 105 140M34 168C16 146 12 126 14 102M38 206C66 196 86 196 110 182" />
        <path d="M604 236C602 198 592 174 576 150M596 188C616 178 632 152 640 128M580 158C558 142 548 120 542 98M594 196C568 184 552 164 548 146" />
        <path d="M1186 196C1198 164 1220 140 1246 122M1210 150C1208 126 1212 106 1224 88M1206 154C1182 142 1164 122 1154 102" />
      </g>
      <path d="M0 224C220 210 420 222 650 214C880 204 1140 222 1600 208V298H0Z" fill="url(#endingE1Plaza)" />
      <path d="M0 252C262 238 492 254 734 246C1004 238 1252 254 1600 236" fill="none" stroke="#a9c5bb" strokeWidth="2.3" opacity="0.2" />
      <path d="M108 276C320 256 484 284 686 266M1114 274C1280 252 1424 280 1560 262" fill="none" stroke="#0f2d38" strokeWidth="5" opacity="0.26" filter="url(#mid-blur)" />

      {/* 斜斜的晨雨 */}
      <g fill="none" stroke="#d5e2d6" strokeLinecap="round">
        {endingE1Rain.map(([x1, y1, x2, y2], i) => (
          <line key={`ending-e1-rain-${i}`} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={i % 4 === 0 ? 1.5 : 0.95} opacity={i % 3 === 0 ? 0.36 : 0.2} />
        ))}
      </g>

      {/* 撑伞的人：稍远，像隔着雨幕 */}
      <g filter="url(#ink-soft)">
        {/* 最左：赭伞与深青伞 */}
        <g transform="translate(62 141)">
          <path d="M-60 2C-52 -28 -21 -46 9 -47C38 -46 61 -26 69 3C54 -5 45 1 32 -3C17 -5 7 4 -7 -2C-23 -6 -37 6 -49 -2Z" fill="#ad875e" stroke="#36545a" strokeWidth="3" />
          <path d="M1 -45L3 2M-28 -40L-7 -5L3 2L19 -9L42 -37" fill="none" stroke="#6d5844" strokeWidth="1.6" opacity="0.62" />
          <path d="M2 0V67" stroke="#203c43" strokeWidth="3.2" />
          <path d="M-19 38C-11 28 10 28 21 38L29 107L-24 108Z" fill="#1f3b44" stroke="#132d36" strokeWidth="2.5" />
          <path d="M-15 108L-18 140M14 108L18 140M-22 140H-7M10 140H25" fill="none" stroke="#17323b" strokeWidth="6" strokeLinecap="round" />
          <path d="M6 34L22 59" stroke="#8ea6a1" strokeWidth="2.5" opacity="0.5" strokeLinecap="round" />
        </g>
        <g transform="translate(153 151)">
          <path d="M-69 4C-59 -34 -24 -51 8 -51C40 -50 65 -29 75 4C62 -1 50 6 35 0C21 5 9 -1 -5 3C-22 -2 -34 7 -49 0C-56 6 -62 2 -69 4Z" fill="#2d5057" stroke="#173841" strokeWidth="3" />
          <path d="M6 -49L6 2M-35 -39L-9 2L6 2L24 -9L52 -39" fill="none" stroke="#6b8c89" strokeWidth="1.5" opacity="0.5" />
          <path d="M6 1V75" stroke="#17353e" strokeWidth="3.2" />
          <path d="M-21 42C-9 31 16 32 28 43L32 114L-27 114Z" fill="#74483f" stroke="#412f31" strokeWidth="2.5" />
          <path d="M-23 46L-38 94M30 46L41 92" fill="none" stroke="#543831" strokeWidth="10" strokeLinecap="round" />
          <path d="M-18 114L-20 146M15 114L20 146M-22 146H-7M12 146H27" fill="none" stroke="#29393c" strokeWidth="6" strokeLinecap="round" />
          <path d="M-14 40C-2 34 14 36 24 44" fill="none" stroke="#c28c72" strokeWidth="2" opacity="0.45" />
        </g>
        <g transform="translate(242 144)">
          <path d="M-43 3C-36 -21 -15 -35 5 -35C25 -35 43 -20 50 4C38 -1 31 3 21 0C10 -3 3 4 -7 1C-18 -2 -28 4 -43 3Z" fill="#8e5148" stroke="#3e3b3e" strokeWidth="2.6" />
          <path d="M4 -33V87M-10 62C-2 53 12 53 19 63L21 108H-12Z" fill="#253f47" stroke="#132f39" strokeWidth="2.4" />
        </g>
        <g transform="translate(334 157)">
          <path d="M-49 4C-39 -25 -20 -42 4 -42C28 -41 47 -24 56 4C43 0 34 4 22 0C11 3 0 -1 -11 2C-24 -2 -35 4 -49 4Z" fill="#41656b" stroke="#234750" strokeWidth="2.8" />
          <path d="M3 -41L4 91M-12 66C-3 58 10 58 17 68L19 105H-14Z" fill="#53504a" stroke="#2e3d3f" strokeWidth="2.2" />
        </g>
        <g transform="translate(454 121)">
          <path d="M-54 2C-43 -27 -22 -40 1 -40C24 -40 45 -24 55 3C45 -1 36 4 24 1C12 4 3 -2 -7 1C-22 -2 -35 5 -54 2Z" fill="#c49b64" stroke="#39575b" strokeWidth="2.8" />
          <path d="M1 -39L2 94M-12 68C-4 60 11 60 18 70L20 108H-14Z" fill="#263e46" stroke="#132f39" strokeWidth="2.3" />
        </g>
        <g transform="translate(570 144)">
          <path d="M-50 3C-40 -24 -19 -39 3 -39C26 -38 46 -21 54 4C42 0 32 4 21 0C8 4 -3 -2 -14 1C-25 -2 -37 4 -50 3Z" fill="#26434b" stroke="#17333c" strokeWidth="2.8" />
          <path d="M2 -38L3 92M-12 68C-3 59 11 60 18 69L20 104H-14Z" fill="#3d5657" stroke="#1d3a41" strokeWidth="2.2" />
        </g>
        <g transform="translate(692 137)">
          <path d="M-44 3C-34 -24 -16 -36 2 -36C23 -36 39 -21 48 3C37 -1 28 3 16 0C7 3 -4 0 -13 2C-25 -1 -33 4 -44 3Z" fill="#4d7478" stroke="#294c54" strokeWidth="2.6" />
          <path d="M2 -35L3 89M-10 66C-2 58 10 58 16 67L18 103H-12Z" fill="#6e534a" stroke="#3e3737" strokeWidth="2.2" />
        </g>
        <g transform="translate(824 150)">
          <path d="M-53 4C-42 -24 -21 -40 2 -40C26 -39 45 -22 55 4C44 0 32 4 21 0C9 3 -2 -1 -12 2C-27 -1 -39 5 -53 4Z" fill="#1f3941" stroke="#102b34" strokeWidth="2.8" />
          <path d="M2 -39L2 88M-11 64C-3 56 9 56 16 65L18 101H-13Z" fill="#586157" stroke="#2b3f43" strokeWidth="2.2" />
        </g>
        <g transform="translate(950 126)">
          <path d="M-55 3C-43 -28 -20 -42 3 -42C25 -41 46 -26 57 3C45 -1 34 4 22 0C11 4 0 -1 -12 2C-24 -1 -39 5 -55 3Z" fill="#a8805a" stroke="#405b5d" strokeWidth="2.8" />
          <path d="M2 -41L2 91M-11 66C-2 58 10 58 17 67L19 104H-12Z" fill="#304e55" stroke="#193841" strokeWidth="2.2" />
        </g>
        <g transform="translate(1074 139)">
          <path d="M-51 3C-41 -25 -20 -39 3 -39C25 -38 44 -23 54 3C42 -1 33 3 21 0C8 4 -2 -1 -13 2C-26 -2 -37 5 -51 3Z" fill="#375c63" stroke="#1e434c" strokeWidth="2.8" />
          <path d="M2 -38L3 90M-11 66C-3 58 10 58 17 67L19 104H-13Z" fill="#705247" stroke="#3e3435" strokeWidth="2.2" />
        </g>
        <g transform="translate(1198 151)">
          <path d="M-48 3C-38 -23 -19 -37 2 -37C23 -37 41 -22 50 3C39 -1 28 3 17 0C7 3 -4 -1 -15 2C-27 -1 -37 4 -48 3Z" fill="#2a4a52" stroke="#17363f" strokeWidth="2.6" />
          <path d="M2 -36L3 87M-10 63C-3 55 10 56 16 65L18 100H-12Z" fill="#4e5d5c" stroke="#243e44" strokeWidth="2.2" />
        </g>
        <g transform="translate(1318 143)">
          <path d="M-54 3C-42 -27 -21 -42 2 -42C25 -41 45 -25 56 3C44 -1 34 3 21 0C10 4 0 -1 -11 2C-25 -2 -38 5 -54 3Z" fill="#8e5349" stroke="#403b3c" strokeWidth="2.8" />
          <path d="M2 -41L3 92M-12 67C-3 59 10 59 18 68L20 105H-15Z" fill="#213d45" stroke="#122e38" strokeWidth="2.3" />
        </g>
        <g transform="translate(1430 151)">
          <path d="M-52 3C-41 -26 -20 -40 3 -40C25 -39 44 -24 54 3C42 -1 31 4 20 0C8 4 -2 -1 -14 2C-27 -2 -39 4 -52 3Z" fill="#34565e" stroke="#1b3e48" strokeWidth="2.8" />
          <path d="M2 -39L3 88M-11 64C-2 56 10 56 17 65L19 102H-13Z" fill="#6a5c4f" stroke="#373837" strokeWidth="2.2" />
        </g>
      </g>
      {/* 右侧伞下较为完整的两个人 */}
      <g filter="url(#ink-soft)">
        <g transform="translate(1518 154)">
          <ellipse cx="1" cy="30" rx="98" ry="88" fill="url(#endingE1UmbrellaGlow)" />
          <path d="M-76 3C-63 -38 -30 -60 4 -61C38 -60 68 -37 82 4C67 -2 52 7 35 0C18 5 5 -2 -10 2C-29 -2 -44 7 -60 1C-66 5 -71 3 -76 3Z" fill="#b68e5d" stroke="#37565b" strokeWidth="3.3" />
          <path d="M3 -59L4 3M-42 -45L-12 1L4 2L21 -12L48 -47M-16 -57L4 2M25 -55L4 2" fill="none" stroke="#725d47" strokeWidth="1.6" opacity="0.63" />
          <path d="M4 1V82" stroke="#1b3841" strokeWidth="3.6" strokeLinecap="round" />
          <path d="M2 81V104Q12 112 17 103" fill="none" stroke="#1b3841" strokeWidth="3.4" strokeLinecap="round" />
          <path d="M-25 48C-14 36 17 36 31 48L36 137L-32 139Z" fill="#29444c" stroke="#132f39" strokeWidth="2.8" />
          <path d="M-26 54L-40 107M33 53L45 104" fill="none" stroke="#1d3740" strokeWidth="12" strokeLinecap="round" />
          <path d="M-23 137L-25 173M20 137L22 173M-32 173H-15M14 173H31" fill="none" stroke="#102b35" strokeWidth="7" strokeLinecap="round" />
          <path d="M-18 48C-2 41 15 43 26 51" fill="none" stroke="#8ea8a0" strokeWidth="2" opacity="0.42" />
          <path d="M-13 152V176" stroke="#071b24" strokeWidth="5" opacity="0.25" />
        </g>
        <g transform="translate(1568 186)" opacity="0.84">
          <path d="M-41 2C-33 -22 -15 -34 3 -34C21 -34 37 -22 46 2C35 -1 26 3 16 0C5 3 -5 -1 -15 2C-25 -1 -32 3 -41 2Z" fill="#8f554a" stroke="#423c3d" strokeWidth="2.7" />
          <path d="M2 -32V90M-11 66C-3 58 10 58 16 66L19 110H-14Z" fill="#243f47" stroke="#122f39" strokeWidth="2.4" />
          <path d="M-10 110L-9 144M10 110L12 144" fill="none" stroke="#112c37" strokeWidth="6" strokeLinecap="round" />
        </g>
      </g>
      <g fill="none" stroke="#d6e2d5" strokeLinecap="round" opacity="0.32">
        <path d="M111 276L112 310M162 274L162 311M191 282L190 311M1518 270L1518 304M1578 284L1578 323" strokeWidth="2.2" />
      </g>
      <rect x="0" y="275" width="1600" height="22" fill="#102a32" opacity="0.26" filter="url(#mid-blur)" />

      {/* ── 雨湿的深色木桌 ─────────────────────────────── */}
      <rect x="0" y="283" width="1600" height="717" fill="url(#endingE1Desk)" />
      <g clipPath="url(#endingE1TableClip)">
        <g opacity="0.58" fill="url(#endingE1WoodGrain)">
          <rect x="0" y="283" width="1600" height="717" />
        </g>
        <g fill="none" strokeLinecap="round" filter="url(#ink-soft)">
          <path d="M0 314C240 306 482 317 702 308C936 300 1220 316 1600 300" stroke="#102b31" strokeWidth="3" opacity="0.55" />
          <path d="M0 445C228 436 506 451 760 439C1026 429 1324 444 1600 427" stroke="#102b31" strokeWidth="3.5" opacity="0.44" />
          <path d="M0 658C270 647 516 662 810 648C1070 638 1350 650 1600 640" stroke="#0c242b" strokeWidth="3.6" opacity="0.52" />
          <path d="M0 854C260 843 535 858 800 845C1110 832 1362 848 1600 832" stroke="#0b2229" strokeWidth="4.2" opacity="0.52" />
          <path d="M45 640C120 627 185 633 244 624M1432 717C1486 711 1538 716 1586 706M1404 352C1462 340 1518 348 1594 334" stroke="#789b96" strokeWidth="2" opacity="0.28" />
          <path d="M96 781C154 772 200 774 242 767M1394 525C1454 514 1508 521 1574 508M78 343C130 337 174 340 228 330" stroke="#06171d" strokeWidth="2.2" opacity="0.45" />
          <path d="M1446 772C1472 748 1508 743 1544 756M58 432C89 420 119 420 148 431" stroke="#c1d8cd" strokeWidth="2.2" opacity="0.16" />
          <path d="M1460 914C1508 902 1542 908 1598 892" stroke="#cbdfd2" strokeWidth="2.7" opacity="0.24" />
        </g>
        <ellipse cx="176" cy="376" rx="245" ry="92" fill="url(#endingE1DeskSheen)" />
        <ellipse cx="1458" cy="586" rx="220" ry="182" fill="url(#endingE1DeskSheen)" opacity="0.75" />
        <ellipse cx="1408" cy="916" rx="260" ry="78" fill="url(#endingE1DeskSheen)" opacity="0.42" />
        <g fill="#c9ddd2" opacity="0.26" filter="url(#mid-blur)">
          <ellipse cx="1460" cy="424" rx="80" ry="15" />
          <ellipse cx="166" cy="518" rx="98" ry="11" />
          <ellipse cx="1488" cy="676" rx="58" ry="10" />
        </g>
        <g fill="none" strokeLinecap="round">
          <path d="M48 300C110 302 172 290 246 296M1380 296C1430 286 1512 295 1578 284" stroke="#9ebbb3" strokeWidth="2.6" opacity="0.32" />
          <path d="M1376 318C1438 312 1514 322 1590 310" stroke="#c2d6ca" strokeWidth="1.3" opacity="0.28" />
          <path d="M34 398C76 386 132 394 192 380" stroke="#9bbab3" strokeWidth="1.6" opacity="0.24" />
        </g>
        {/* 桌面上的雨珠与一只茶渍 */}
        <g filter="url(#ink-small)">
          <g transform="translate(146 350)">
            <ellipse cx="0" cy="0" rx="47" ry="16" fill="none" stroke="#b8a37b" strokeWidth="3" opacity="0.22" />
            <ellipse cx="2" cy="1" rx="34" ry="11" fill="none" stroke="#b8a37b" strokeWidth="1.5" opacity="0.2" />
            <path d="M-44 -4A46 15 0 0 1 23 -13" fill="none" stroke="#e2d4b5" strokeWidth="1.4" opacity="0.27" />
          </g>
          <g fill="#a6c5c3" stroke="#e2eee4" strokeWidth="1.1" strokeOpacity="0.5">
            <ellipse cx="1462" cy="332" rx="9" ry="5" opacity="0.38" transform="rotate(-13 1462 332)" />
            <ellipse cx="1488" cy="480" rx="6" ry="3.3" opacity="0.3" transform="rotate(-16 1488 480)" />
            <ellipse cx="134" cy="698" rx="8" ry="4.2" opacity="0.32" transform="rotate(8 134 698)" />
            <ellipse cx="198" cy="575" rx="5" ry="2.6" opacity="0.26" transform="rotate(-8 198 575)" />
            <ellipse cx="1516" cy="800" rx="10" ry="5" opacity="0.3" transform="rotate(12 1516 800)" />
            <ellipse cx="86" cy="892" rx="8" ry="3.8" opacity="0.26" transform="rotate(5 86 892)" />
            <ellipse cx="1414" cy="702" rx="5" ry="2.8" opacity="0.3" />
            <ellipse cx="1446" cy="956" rx="7" ry="3.2" opacity="0.3" />
            <ellipse cx="126" cy="286" rx="10" ry="3" opacity="0.34" />
            <ellipse cx="60" cy="592" rx="5" ry="2.5" opacity="0.25" />
          </g>
        </g>
      </g>

      {/* ── 摊开的报纸：微微斜放在湿桌上 ───────────────── */}
      <g transform="rotate(-2.8 800 535)">
        <path
          d="M248 157C364 150 492 154 620 148C692 143 752 153 800 147C874 143 958 153 1044 147C1148 143 1248 151 1352 145C1358 154 1351 184 1355 212C1361 252 1353 302 1357 341C1366 426 1351 512 1358 594C1365 660 1356 724 1361 782C1363 830 1355 872 1357 895C1268 903 1190 912 1114 907C1042 918 956 912 874 913C816 922 760 911 704 911C630 917 552 907 486 912C398 919 310 913 240 899C234 866 245 823 241 779C232 724 249 672 241 620C234 560 248 498 240 436C234 386 249 332 243 283C237 238 245 198 248 157Z"
          fill="#06171c"
          opacity="0.45"
          transform="translate(17 22)"
          filter="url(#mid-blur)"
        />
        <path
          d="M248 157C364 150 492 154 620 148C692 143 752 153 800 147C874 143 958 153 1044 147C1148 143 1248 151 1352 145C1358 154 1351 184 1355 212C1361 252 1353 302 1357 341C1366 426 1351 512 1358 594C1365 660 1356 724 1361 782C1363 830 1355 872 1357 895C1268 903 1190 912 1114 907C1042 918 956 912 874 913C816 922 760 911 704 911C630 917 552 907 486 912C398 919 310 913 240 899C234 866 245 823 241 779C232 724 249 672 241 620C234 560 248 498 240 436C234 386 249 332 243 283C237 238 245 198 248 157Z"
          fill="#06171c"
          opacity="0.38"
          transform="translate(6 9)"
          filter="url(#ink-soft)"
        />
        <path
          d="M248 157C364 150 492 154 620 148C692 143 752 153 800 147C874 143 958 153 1044 147C1148 143 1248 151 1352 145C1358 154 1351 184 1355 212C1361 252 1353 302 1357 341C1366 426 1351 512 1358 594C1365 660 1356 724 1361 782C1363 830 1355 872 1357 895C1268 903 1190 912 1114 907C1042 918 956 912 874 913C816 922 760 911 704 911C630 917 552 907 486 912C398 919 310 913 240 899C234 866 245 823 241 779C232 724 249 672 241 620C234 560 248 498 240 436C234 386 249 332 243 283C237 238 245 198 248 157Z"
          fill="url(#endingE1Paper)"
          stroke="#a28c6c"
          strokeWidth="2.3"
          filter="url(#ink-small)"
        />

        <g clipPath="url(#endingE1PaperClip)">
          {/* 纸面受光、潮气与细纹 */}
          <ellipse cx="510" cy="380" rx="398" ry="280" fill="#fff6df" opacity="0.3" filter="url(#soft-blur)" />
          <rect x="236" y="140" width="564" height="776" fill="#94b3b0" opacity="0.055" />
          <rect x="800" y="140" width="566" height="776" fill="#d7a267" opacity="0.04" />
          <rect x="236" y="140" width="1130" height="782" fill="url(#paper-fibers)" opacity="0.86" />
          <rect x="236" y="140" width="1130" height="782" fill="url(#endingE1Newsprint)" opacity="0.72" />
          <g filter="url(#wash-edge)" opacity="0.65">
            <path d="M1194 812C1248 787 1308 789 1364 772L1362 905L1190 908Z" fill="#a88b66" opacity="0.22" />
            <path d="M236 172C280 154 332 158 382 166L362 206C310 192 280 212 236 203Z" fill="#a4b9b1" opacity="0.24" />
            <path d="M240 721C270 738 294 773 293 814C280 859 262 882 246 896Z" fill="#b2946b" opacity="0.2" />
            <path d="M1052 148C1094 154 1124 158 1156 153L1164 173C1118 184 1088 171 1050 176Z" fill="#aa9472" opacity="0.22" />
          </g>
          <g fill="none" stroke="#9f8763" opacity="0.3">
            <ellipse cx="1246" cy="836" rx="52" ry="22" strokeWidth="2" transform="rotate(-14 1246 836)" />
            <ellipse cx="1246" cy="836" rx="45" ry="17" strokeWidth="1" transform="rotate(-14 1246 836)" />
            <ellipse cx="330" cy="198" rx="22" ry="13" strokeWidth="1.4" />
          </g>
          <g fill="#a5c1bd" opacity="0.22">
            <ellipse cx="362" cy="836" rx="12" ry="7" transform="rotate(10 362 836)" />
            <ellipse cx="366" cy="833" rx="5" ry="3" fill="#f8f1df" opacity="0.8" />
            <ellipse cx="1006" cy="873" rx="9" ry="5" transform="rotate(-12 1006 873)" />
            <ellipse cx="1314" cy="244" rx="8" ry="4.5" opacity="0.55" />
            <ellipse cx="288" cy="376" rx="7" ry="4" opacity="0.52" />
            <ellipse cx="788" cy="464" rx="5" ry="3" opacity="0.5" />
            <ellipse cx="1272" cy="860" rx="10" ry="5" transform="rotate(-9 1272 860)" />
          </g>

          {/* 报头 */}
          <g stroke="#243c3d" fill="none">
            <path d="M286 163H1316" strokeWidth="2.8" />
            <path d="M286 170H1316" strokeWidth="1" />
            <path d="M286 253H1316" strokeWidth="2.1" />
            <path d="M286 346H1316" strokeWidth="2.4" />
            <path d="M286 352H1316" strokeWidth="0.9" />
          </g>
          <text x="800" y="232" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="68" fontWeight="700" letterSpacing="9" fill="#1a3032">南江大学报</text>
          <g fontFamily="KaiTi, STKaiti, serif" fontSize="16" fill="#485a55" letterSpacing="1.2">
            <text x="288" y="200">1999年11月20日</text>
            <text x="288" y="224">星期六　第四十七期</text>
            <text x="1314" y="200" textAnchor="end">南江大学主办</text>
            <text x="1314" y="224" textAnchor="end">今日四版　头版</text>
          </g>
          <g fill="#8a4038" opacity="0.8">
            <path d="M582 199l5-5l5 5l-5 5zM1008 199l5-5l5 5l-5 5z" />
          </g>
          <text x="800" y="299" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="46" fontWeight="700" letterSpacing="4" fill="#1b3031">同一个雨夜　两套说法</text>
          <text x="800" y="329" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="22" letterSpacing="1.6" fill="#4c554d">消防验收表与值班日志并排见报</text>
          <g stroke="#526358" strokeWidth="1.3" opacity="0.64">
            <path d="M372 322H566M1034 322H1228" />
          </g>

          {/* 左页：半张消防验收表 */}
          <text x="286" y="383" fontFamily="KaiTi, STKaiti, serif" fontSize="16" letterSpacing="2.2" fill="#7f4038">旧馆火灾 · 档案影印</text>
          <text x="286" y="425" fontFamily="KaiTi, STKaiti, serif" fontSize="32" fontWeight="700" letterSpacing="1.8" fill="#1c3133">消防验收检查表</text>
          <text x="286" y="450" fontFamily="KaiTi, STKaiti, serif" fontSize="18" letterSpacing="0.9" fill="#5d5a4c">存根 · 一九九九年十月</text>

          <g transform="rotate(-1.1 472 645)">
            <path
              d="M286 466L650 462L658 499L644 526L657 560L643 596L656 630L645 667L657 704L644 742L656 778L645 815L288 813Z"
              fill="#213c3e"
              opacity="0.24"
              transform="translate(5 7)"
            />
            <path
              d="M286 466L650 462L658 499L644 526L657 560L643 596L656 630L645 667L657 704L644 742L656 778L645 815L288 813Z"
              fill="url(#endingE1FormPaper)"
              stroke="#95805f"
              strokeWidth="2"
              filter="url(#ink-small)"
            />
            <g clipPath="url(#endingE1FormClip)">
              <rect x="280" y="455" width="390" height="372" fill="url(#paper-fibers)" opacity="0.8" />
              <rect x="280" y="455" width="390" height="372" fill="url(#endingE1Newsprint)" opacity="0.6" />
              <path d="M294 510H628" stroke="#5a5545" strokeWidth="1.4" />
              <g fontFamily="KaiTi, STKaiti, serif" fill="#2d3c3c">
                <text x="303" y="497" fontSize="21" fontWeight="700" letterSpacing="2">南江市消防验收检查表</text>
                <text x="303" y="534" fontSize="19">受检单位：钟楼旧馆</text>
                <text x="303" y="559" fontSize="19">检查日期：1999年10月</text>
                <text x="303" y="591" fontSize="17" fill="#5c594d">检查项目</text>
                <text x="486" y="591" fontSize="17" fill="#5c594d">检查情况</text>
                <text x="570" y="591" fontSize="17" fill="#5c594d">结论</text>
                <text x="303" y="625" fontSize="20">消防给水</text>
                <text x="303" y="657" fontSize="20">疏散通道</text>
                <text x="303" y="689" fontSize="20">应急照明</text>
                <text x="303" y="721" fontSize="20">防火分隔</text>
                <text x="303" y="768" fontSize="20">验收结论：</text>
              </g>
              <g fill="none" stroke="#5b665e" strokeWidth="1.2">
                <path d="M303 598H628M303 632H628M303 664H628M303 696H628M303 728H628" />
                <path d="M467 578V598M555 578V598" />
              </g>
              <g fill="none" stroke="#263c44" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <rect x="487" y="608" width="17" height="17" rx="1.6" strokeWidth="1.6" />
                <path d="M491 616L496 621L503 609" />
                <rect x="487" y="640" width="17" height="17" rx="1.6" strokeWidth="1.6" />
                <path d="M491 648L496 653L503 641" />
                <rect x="487" y="672" width="17" height="17" rx="1.6" strokeWidth="1.6" />
                <path d="M491 680L496 685L503 673" />
                <rect x="487" y="704" width="17" height="17" rx="1.6" strokeWidth="1.6" />
                <path d="M491 712L496 717L503 705" />
              </g>
              <g fontFamily="KaiTi, STKaiti, serif" fill="#344b4e" fontSize="19">
                <text x="588" y="624">已检</text>
                <text x="588" y="656">已检</text>
                <text x="588" y="688">已检</text>
                <text x="588" y="720">已检</text>
              </g>
              <rect x="405" y="746" width="202" height="38" rx="2" fill="#e7d6b2" fillOpacity="0.54" stroke="#6f604c" strokeWidth="1.8" />
              <path d="M416 755H593M416 775H593" fill="none" stroke="#8c7b5e" strokeWidth="0.8" strokeDasharray="2 5" opacity="0.48" />
              <text x="303" y="805" fontFamily="KaiTi, STKaiti, serif" fontSize="17" fill="#474f48">检查人（签字）：</text>
              <path d="M437 800C448 784 450 808 461 794C473 780 472 807 487 797C499 788 503 803 518 796C526 792 531 799 541 795" fill="none" stroke="#2b4650" strokeWidth="2" strokeLinecap="round" />
              <g transform="rotate(8 577 791)" opacity="0.8">
                <rect x="550" y="773" width="54" height="36" rx="3" fill="none" stroke="#a84d42" strokeWidth="2.1" />
                <text x="577" y="798" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="18" fontWeight="700" fill="#a84d42" letterSpacing="2">存根</text>
              </g>
              <path d="M286 466L650 462L658 499L644 526L657 560L643 596L656 630L645 667L657 704L644 742L656 778L645 815L288 813Z" fill="none" stroke="#f4e8cb" strokeWidth="1.2" opacity="0.3" />
            </g>
            <g transform="rotate(7 688 558)" opacity="0.78">
              <rect x="659" y="521" width="58" height="101" rx="3" fill="#b85a4c" fillOpacity="0.05" stroke="#a94d41" strokeWidth="2" />
              <text x="688" y="542" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="18" fontWeight="700" fill="#a94d41">档</text>
              <text x="688" y="565" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="18" fontWeight="700" fill="#a94d41">案</text>
              <text x="688" y="588" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="18" fontWeight="700" fill="#a94d41">影</text>
              <text x="688" y="611" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="18" fontWeight="700" fill="#a94d41">印</text>
            </g>
          </g>
          <text x="287" y="853" fontFamily="KaiTi, STKaiti, serif" fontSize="19" fill="#565246" letterSpacing="0.8">原件右半缺失，结论栏留空。</text>
          <path d="M288 866H427M437 866H652" fill="none" stroke="#7b6e58" strokeWidth="1" opacity="0.55" />
          <text x="288" y="885" fontFamily="KaiTi, STKaiti, serif" fontSize="14.5" fill="#756c5a" letterSpacing="1">资料室影印 · 请与右页对照</text>

          {/* 右页：整页值班日志（手写影印） */}
          <text x="828" y="383" fontFamily="KaiTi, STKaiti, serif" fontSize="16" letterSpacing="2.2" fill="#7f4038">旧馆火灾 · 手写原件</text>
          <text x="828" y="424" fontFamily="KaiTi, STKaiti, serif" fontSize="34" fontWeight="700" letterSpacing="1.8" fill="#1c3133">值班日志</text>
          <text x="1320" y="422" textAnchor="end" fontFamily="KaiTi, STKaiti, serif" fontSize="22" fill="#4c564f">1999年11月7日</text>
          <path d="M828 440H1320" fill="none" stroke="#5e5c4d" strokeWidth="1.6" />
          <text x="829" y="473" fontFamily="KaiTi, STKaiti, serif" fontSize="19" fill="#59564b">值班人：</text>
          <text x="924" y="479" fontFamily="KaiTi, STKaiti, serif" fontSize="39" fontWeight="700" fill="#1f343c" transform="rotate(-1.8 924 479)">周有德</text>
          <path d="M925 486C954 490 996 487 1039 483" fill="none" stroke="#324b55" strokeWidth="1.8" opacity="0.72" strokeLinecap="round" />
          <text x="1086" y="472" fontFamily="KaiTi, STKaiti, serif" fontSize="18" fill="#59564b">岗位：夜班巡查</text>
          <g fontFamily="KaiTi, STKaiti, serif" fontSize="15.5" fill="#6b6556">
            <text x="830" y="506">时间</text>
            <text x="982" y="506">巡视情况（值班人记）</text>
          </g>
          <g fill="none" stroke="#7e7c6b" strokeLinecap="round">
            <path d="M828 513H1320" strokeWidth="1.6" />
            <path d="M828 601H1320M828 657H1320M828 713H1320M828 769H1320" strokeWidth="1.25" opacity="0.8" />
            <path d="M829 770V902" strokeWidth="1" opacity="0.35" />
            <path d="M808 164V894" strokeWidth="1" opacity="0.35" />
            <path d="M970 518V768" strokeWidth="1.2" opacity="0.52" />
          </g>
          <g fontFamily="KaiTi, STKaiti, serif" fontWeight="700">
            <text x="834" y="573" fontSize="44" fill="#23383d">21:30</text>
            <text x="835" y="633" fontSize="28" fill="#7c8177" fontWeight="400">22:00</text>
            <text x="835" y="689" fontSize="28" fill="#7c8177" fontWeight="400">00:00</text>
            <text x="835" y="745" fontSize="28" fill="#7c8177" fontWeight="400">02:00</text>
          </g>
          <text x="983" y="552" fontFamily="KaiTi, STKaiti, serif" fontSize="30" fill="#203f52" transform="rotate(-1.2 983 552)">胸口发闷，</text>
          <text x="983" y="590" fontFamily="KaiTi, STKaiti, serif" fontSize="30" fill="#203f52" transform="rotate(0.7 983 590)">先去躺一会儿。</text>
          <g fill="none" stroke="#b85a4c" strokeLinecap="round" opacity="0.9">
            <path d="M939 541C926 518 867 513 826 533C790 550 790 584 832 596C874 610 937 593 956 566C968 548 949 533 921 523" strokeWidth="5.4" />
            <path d="M947 563C931 592 879 604 840 593" strokeWidth="1.7" opacity="0.4" />
            <circle cx="957" cy="552" r="1.8" fill="#b85a4c" stroke="none" opacity="0.45" />
          </g>
          <text x="830" y="804" fontFamily="KaiTi, STKaiti, serif" fontSize="19" fill="#565246" letterSpacing="0.6">原件影印：21:30 以后三格空白。</text>
          <g opacity="0.57" transform="rotate(-5 1261 800)">
            <rect x="1232" y="779" width="58" height="32" rx="2" fill="none" stroke="#a84d42" strokeWidth="1.8" />
            <text x="1261" y="801" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="16" fontWeight="700" fill="#a84d42" letterSpacing="2">影印</text>
          </g>
          <g transform="rotate(3 1258 282)" opacity="0.78">
            <rect x="1188" y="265" width="118" height="29" rx="2" fill="#b85a4c" fillOpacity="0.04" stroke="#a94d41" strokeWidth="1.8" />
            <text x="1247" y="286" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="16" fontWeight="700" fill="#a94d41" letterSpacing="2">原件影印</text>
          </g>

          {/* 中缝的折痕、起皱与压痕 */}
          <rect x="778" y="140" width="46" height="782" fill="url(#endingE1Fold)" />
          <path d="M800 148C798 258 802 364 800 478C798 584 802 702 800 911" fill="none" stroke="#7a664b" strokeWidth="1.4" opacity="0.52" />
          <path d="M809 150C807 290 811 400 809 518C808 634 810 756 808 903" fill="none" stroke="#fff5db" strokeWidth="2" opacity="0.4" />
          <path d="M245 524C402 516 590 531 782 522C970 516 1170 526 1360 518" fill="none" stroke="#817156" strokeWidth="1.3" opacity="0.26" />
          <path d="M246 531C420 525 586 537 781 530C974 522 1170 533 1360 524" fill="none" stroke="#fff2d2" strokeWidth="1.5" opacity="0.24" />
          <path d="M796 880C814 890 827 892 844 903M788 892C807 900 824 906 838 910" fill="none" stroke="#776347" strokeWidth="1.1" opacity="0.3" />
          <path d="M1180 148C1190 156 1201 154 1216 160M1204 149C1221 156 1236 152 1248 156" fill="none" stroke="#79654c" strokeWidth="1" opacity="0.25" />
        </g>

        {/* 右下角略微卷起的湿纸角 */}
        <path
          d="M1358 895C1339 882 1314 870 1294 850C1304 868 1317 883 1334 895Z"
          fill="#091b21"
          opacity="0.5"
          transform="translate(3 3)"
        />
        <path
          d="M1357 895C1338 875 1317 858 1297 843C1304 864 1318 883 1336 897C1343 898 1351 896 1357 895Z"
          fill="#f7edda"
          stroke="#b6a07e"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M1308 853C1317 867 1328 881 1342 892" fill="none" stroke="#c9b694" strokeWidth="1.3" opacity="0.7" />
        <path d="M1350 895C1353 880 1355 864 1355 850" fill="none" stroke="#fff8e7" strokeWidth="1.4" opacity="0.5" />
      </g>

      {/* 桌角的一截朱砂铅笔、零星的雨迹 */}
      <g transform="translate(1458 874) rotate(-64)" filter="url(#ink-soft)">
        <path d="M-112 10L112 10" stroke="#06181e" strokeWidth="19" strokeLinecap="round" opacity="0.44" />
        <path d="M-104 -7L82 -7L112 0L82 7L-104 7Z" fill="#a24b3f" stroke="#4e2928" strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M-104 -3L82 -3L103 0L82 2L-104 2Z" fill="#c36855" opacity="0.72" />
        <path d="M-104 4L82 4L101 0" fill="none" stroke="#6d302c" strokeWidth="1.4" opacity="0.7" />
        <path d="M82 -7L112 0L82 7Z" fill="#e5cda4" stroke="#4e362c" strokeWidth="2" strokeLinejoin="round" />
        <path d="M100 -3L112 0L100 3Z" fill="#233437" />
        <path d="M-104 -7V7M-94 -7V7" fill="none" stroke="#d3b07d" strokeWidth="3.5" />
        <path d="M-76 -3H61" fill="none" stroke="#f2c5aa" strokeWidth="1.2" opacity="0.45" strokeLinecap="round" />
      </g>
      <g fill="none" strokeLinecap="round" filter="url(#ink-soft)">
        <path d="M90 810C126 789 154 785 190 790M78 822C128 802 172 800 222 808" stroke="#9fc0bb" strokeWidth="1.8" opacity="0.26" />
        <path d="M1424 364C1460 354 1502 360 1546 348M1500 910C1532 900 1562 904 1590 896" stroke="#d2e2d4" strokeWidth="1.6" opacity="0.27" />
      </g>

      {/* 纸纹与暗角 */}
      <rect x="0" y="0" width="1600" height="1000" fill="url(#paper-fibers)" opacity="0.52" pointerEvents="none" />
      <rect x="0" y="0" width="1600" height="1000" fill="url(#vignette)" opacity="0.52" pointerEvents="none" />
      <rect x="0" y="950" width="1600" height="50" fill="url(#bottom-shade)" opacity="0.34" pointerEvents="none" />
    </svg>
  );
}

function EndingArtE2() {
  return (
    <svg
      className="ending-art-svg"
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      width="100%"
      height="100%"
    >
      <defs>
        <linearGradient id="endingE2Wall" x1="0.04" y1="0" x2="0.92" y2="1">
          <stop offset="0" stopColor="#d7dacb" />
          <stop offset="0.32" stopColor="#cbd3c4" />
          <stop offset="0.68" stopColor="#adc0b5" />
          <stop offset="1" stopColor="#829f98" />
        </linearGradient>
        <radialGradient id="endingE2Dawn" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#fff6db" stopOpacity="0.8" />
          <stop offset="0.36" stopColor="#f5edda" stopOpacity="0.5" />
          <stop offset="0.72" stopColor="#e1e3cf" stopOpacity="0.16" />
          <stop offset="1" stopColor="#d4dfcf" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="endingE2WindowLight" x1="0.08" y1="0" x2="0.86" y2="1">
          <stop offset="0" stopColor="#fffbe8" />
          <stop offset="0.34" stopColor="#f9f3d8" />
          <stop offset="0.7" stopColor="#dbe8d2" />
          <stop offset="1" stopColor="#b2cdc0" />
        </linearGradient>
        <linearGradient id="endingE2Ray" x1="0" y1="0" x2="1" y2="0.72">
          <stop offset="0" stopColor="#fff8df" stopOpacity="0.58" />
          <stop offset="0.48" stopColor="#fff4d6" stopOpacity="0.25" />
          <stop offset="1" stopColor="#fff6dc" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="endingE2Desk" x1="0.08" y1="0" x2="0.92" y2="1">
          <stop offset="0" stopColor="#c9c0a7" />
          <stop offset="0.28" stopColor="#b6ae96" />
          <stop offset="0.58" stopColor="#928f7e" />
          <stop offset="1" stopColor="#596b68" />
        </linearGradient>
        <linearGradient id="endingE2Frame" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#99856a" />
          <stop offset="0.32" stopColor="#7d6c56" />
          <stop offset="0.68" stopColor="#675846" />
          <stop offset="1" stopColor="#4f483c" />
        </linearGradient>
        <linearGradient id="endingE2RosterPaper" x1="0" y1="0" x2="0.92" y2="1">
          <stop offset="0" stopColor="#f5ebd2" />
          <stop offset="0.48" stopColor="#eee1c3" />
          <stop offset="1" stopColor="#ddcfaf" />
        </linearGradient>
        <linearGradient id="endingE2Cup" x1="0" y1="0" x2="1" y2="0.15">
          <stop offset="0" stopColor="#fff7e0" />
          <stop offset="0.24" stopColor="#eee9d6" />
          <stop offset="0.56" stopColor="#d6ddcf" />
          <stop offset="0.82" stopColor="#a1b5af" />
          <stop offset="1" stopColor="#7f9996" />
        </linearGradient>
        <radialGradient id="endingE2Tea" cx="40%" cy="38%" r="70%">
          <stop offset="0" stopColor="#d5a462" />
          <stop offset="0.55" stopColor="#9d6d3c" />
          <stop offset="1" stopColor="#684b30" />
        </radialGradient>
        <linearGradient id="endingE2Steam" x1="0" y1="1" x2="0.3" y2="0">
          <stop offset="0" stopColor="#fff6dc" stopOpacity="0" />
          <stop offset="0.2" stopColor="#fff7e2" stopOpacity="0.56" />
          <stop offset="0.68" stopColor="#fff8e6" stopOpacity="0.34" />
          <stop offset="1" stopColor="#fff9e9" stopOpacity="0" />
        </linearGradient>
        <pattern id="endingE2Plaster" width="72" height="68" patternUnits="userSpaceOnUse">
          <circle cx="9" cy="17" r="0.9" fill="#6f8d86" opacity="0.16" />
          <circle cx="38" cy="43" r="0.65" fill="#f5edda" opacity="0.27" />
          <circle cx="58" cy="12" r="0.7" fill="#6f8d86" opacity="0.13" />
          <path d="M46 57l7-3M15 49l4 2M63 33l-4 3" fill="none" stroke="#6f8d86" strokeWidth="0.7" opacity="0.11" />
        </pattern>
        <pattern id="endingE2RosterGrain" width="44" height="38" patternUnits="userSpaceOnUse">
          <path d="M3 12q13-4 26 0M18 29q9-3 18-1" fill="none" stroke="#9d8c6b" strokeWidth="0.65" opacity="0.15" />
          <circle cx="37" cy="8" r="0.6" fill="#9d8c6b" opacity="0.2" />
        </pattern>
        <clipPath id="endingE2WindowClip">
          <path d="M88 684V303C88 161 161 77 256 62C351 77 424 161 424 303V684Z" />
        </clipPath>
        <clipPath id="endingE2CurtainClip">
          <path d="M88 684V303C88 161 161 77 256 62C351 77 424 161 424 303V684Z" />
        </clipPath>
      </defs>

      {/* ── 清晨的墙：泛白的旧灰泥 ─────────────────────── */}
      <rect width="1600" height="1000" fill="url(#endingE2Wall)" />
      <ellipse cx="246" cy="306" rx="710" ry="610" fill="url(#endingE2Dawn)" />
      <g filter="url(#wash-edge)" opacity="0.55">
        <path d="M0 0H268C208 110 164 228 182 366C202 509 164 628 38 712L0 734Z" fill="#e7e2ce" opacity="0.42" />
        <path d="M522 0H706C636 98 610 213 646 314C678 401 648 479 562 526C502 466 474 378 490 288C506 189 526 98 522 0Z" fill="#f0ebd6" opacity="0.26" />
        <path d="M1512 0H1600V382C1556 352 1464 326 1422 266C1386 214 1436 104 1512 0Z" fill="#86a49c" opacity="0.29" />
        <path d="M1478 430C1530 408 1578 432 1600 472V648C1534 632 1468 590 1458 516C1454 477 1458 445 1478 430Z" fill="#76978f" opacity="0.22" />
        <path d="M654 520C698 472 744 484 764 524C754 588 704 626 664 606C640 594 636 552 654 520Z" fill="#9eb7aa" opacity="0.3" />
        <path d="M688 690C774 648 904 658 982 706L976 792H648Z" fill="#7e9d95" opacity="0.22" />
      </g>
      <rect x="0" y="0" width="1600" height="810" fill="url(#endingE2Plaster)" opacity="0.82" />
      <g fill="none" strokeLinecap="round" opacity="0.34" filter="url(#ink-soft)">
        <path d="M530 108C554 148 548 184 580 216C604 241 601 264 626 292C640 311 638 336 662 354" stroke="#738e87" strokeWidth="1.7" />
        <path d="M558 155C574 164 580 181 594 188M606 246C627 240 640 248 654 243" stroke="#738e87" strokeWidth="1.2" />
        <path d="M1488 72C1500 115 1534 133 1536 170C1538 198 1565 213 1571 242" stroke="#698881" strokeWidth="1.9" />
        <path d="M1462 374C1480 386 1486 401 1506 414M1560 412C1574 422 1580 434 1592 440" stroke="#7c9990" strokeWidth="1.4" />
        <path d="M28 604C42 579 38 554 56 533M28 470C36 457 44 444 45 430" stroke="#7c9890" strokeWidth="1.5" />
      </g>
      <g fill="#889f97" opacity="0.11">
        <path d="M568 0H582C576 130 590 228 572 340C562 260 562 125 568 0Z" />
        <path d="M1482 0H1493C1480 134 1503 224 1487 332C1478 244 1471 112 1482 0Z" />
      </g>
      {/* 护墙板与腰线 */}
      <path d="M0 686H1600V810H0Z" fill="#8fa9a1" opacity="0.5" />
      <path d="M0 684H1600" fill="none" stroke="#718e87" strokeWidth="3.3" opacity="0.6" />
      <path d="M0 674H1600V685H0Z" fill="#c5d0c1" opacity="0.68" />
      <path d="M0 692H1600" fill="none" stroke="#eef0dd" strokeWidth="2" opacity="0.56" />
      <g fill="none" stroke="#688780" strokeWidth="1.8" opacity="0.35">
        <path d="M66 719H154V806H66ZM240 719H328V806H240ZM414 719H502V806H414ZM588 719H676V806H588Z" />
        <path d="M70 723H150V802H70ZM244 723H324V802H244ZM418 723H498V802H418ZM592 723H672V802H592Z" stroke="#d8dfcf" strokeWidth="1" opacity="0.75" />
      </g>

      {/* ── 高拱窗：晨光从这里漫进来 ───────────────────── */}
      <path
        d="M44 708V304C44 130 134 36 256 20C378 36 468 130 468 304V708Z"
        fill="#c7cec0"
        stroke="#74847e"
        strokeWidth="3.2"
        filter="url(#ink-rough)"
      />
      <path d="M57 699V304C57 140 143 49 256 34C369 49 455 140 455 304V699Z" fill="none" stroke="#98a79d" strokeWidth="2" opacity="0.7" />
      <path
        d="M72 698V304C72 154 150 62 256 46C362 62 440 154 440 304V698Z"
        fill="#6f7464"
        stroke="#4c544a"
        strokeWidth="4"
        filter="url(#ink-rough)"
      />
      <path d="M88 684V303C88 161 161 77 256 62C351 77 424 161 424 303V684Z" fill="#f3eed6" />
      <g clipPath="url(#endingE2WindowClip)">
        <rect x="80" y="50" width="350" height="650" fill="url(#endingE2WindowLight)" />
        <ellipse cx="174" cy="160" rx="190" ry="180" fill="#fff9e4" opacity="0.78" filter="url(#soft-blur)" />
        <g filter="url(#mid-blur)">
          <ellipse cx="116" cy="504" rx="104" ry="206" fill="#86b2a4" opacity="0.5" />
          <ellipse cx="410" cy="576" rx="114" ry="160" fill="#8eb6a5" opacity="0.45" />
          <ellipse cx="244" cy="662" rx="202" ry="74" fill="#80a89a" opacity="0.38" />
          <ellipse cx="346" cy="386" rx="78" ry="86" fill="#c7d8b8" opacity="0.54" />
        </g>
        <g filter="url(#wash-edge)" opacity="0.7">
          <path d="M70 612C122 510 178 458 236 426C286 464 350 502 402 624Z" fill="#a7c3ae" opacity="0.36" />
          <path d="M92 386C140 310 180 264 230 232C268 272 296 328 320 398C258 370 182 368 92 386Z" fill="#d5dbc0" opacity="0.46" />
          <path d="M266 672C304 590 356 548 426 532V686H260Z" fill="#76a294" opacity="0.34" />
        </g>
        <g fill="none" stroke="#6f958b" strokeLinecap="round" opacity="0.49">
          <path d="M88 576C130 512 166 462 214 420C250 452 280 496 302 558" strokeWidth="4.2" />
          <path d="M170 470C152 422 146 384 152 344M198 436C212 396 234 366 262 342M146 504C114 480 96 456 88 426" strokeWidth="2.6" />
          <path d="M406 622C376 568 354 526 316 488C300 516 286 548 278 588" strokeWidth="3.6" />
          <path d="M332 516C344 458 364 414 392 378M366 560C382 532 400 510 424 492" strokeWidth="2.5" />
          <path d="M100 636C134 610 168 598 206 596" strokeWidth="3" />
        </g>
        <g fill="#f8f5dc" opacity="0.52">
          <ellipse cx="154" cy="382" rx="14" ry="7" transform="rotate(-32 154 382)" />
          <ellipse cx="234" cy="364" rx="11" ry="5" transform="rotate(28 234 364)" />
          <ellipse cx="364" cy="422" rx="14" ry="6" transform="rotate(-24 364 422)" />
          <ellipse cx="392" cy="390" rx="9" ry="4" transform="rotate(40 392 390)" />
          <ellipse cx="318" cy="514" rx="13" ry="6" transform="rotate(22 318 514)" />
        </g>
        <g fill="#f7f6e9" opacity="0.6">
          <circle cx="121" cy="212" r="2" /><circle cx="147" cy="258" r="1.3" /><circle cx="302" cy="166" r="1.5" />
          <circle cx="344" cy="250" r="2.2" /><circle cx="372" cy="318" r="1.4" /><circle cx="110" cy="414" r="1.8" />
          <circle cx="398" cy="478" r="1.6" /><circle cx="90" cy="558" r="1.6" /><ellipse cx="383" cy="610" rx="1.8" ry="4" />
        </g>
        {/* 半旧的纱帘 */}
        <g clipPath="url(#endingE2CurtainClip)">
          <path d="M84 104C130 92 178 112 212 143C189 250 178 436 174 685H84Z" fill="#f8f2df" opacity="0.52" />
          <path d="M426 132C386 104 342 104 292 128C318 254 322 438 328 685H428Z" fill="#f8f2df" opacity="0.43" />
          <g fill="none" stroke="#a9baa9" strokeLinecap="round" opacity="0.47">
            <path d="M117 124C142 260 124 472 119 676M148 131C169 281 148 462 147 676M180 147C190 290 174 486 168 680" strokeWidth="2.2" />
            <path d="M307 138C318 291 300 472 306 678M337 122C347 278 328 468 332 678M376 122C378 268 364 454 359 680" strokeWidth="2.2" />
            <path d="M91 188C114 360 98 542 95 668M419 224C401 394 404 560 410 678" strokeWidth="3.4" opacity="0.56" />
          </g>
        </g>
        <g filter="url(#ink-small)" fill="#f8f4e8" opacity="0.62">
          <path d="M132 354q2 6 0 12q-3-5 0-12ZM142 393q2 5 0 10q-3-4 0-10ZM375 348q2 5 0 10q-3-4 0-10ZM385 423q2 5 0 11q-3-5 0-11ZM103 476q2 5 0 11q-3-5 0-11Z" />
        </g>
      </g>
      {/* 窗棂 */}
      <g fill="none" strokeLinecap="round" filter="url(#ink-soft)">
        <path d="M256 62V686" stroke="#65705f" strokeWidth="10.5" />
        <path d="M252 75V676" stroke="#d5d6be" strokeWidth="1.8" opacity="0.5" />
        <path d="M86 232H426M86 416H426M86 560H426" stroke="#65705f" strokeWidth="10.5" />
        <path d="M92 228H420M92 412H420M92 556H420" stroke="#dce0c8" strokeWidth="1.8" opacity="0.55" />
        <path d="M256 64C188 118 139 201 117 302M256 64C324 118 373 201 395 302" stroke="#65705f" strokeWidth="7.5" />
        <path d="M256 64C188 118 139 201 117 302M256 64C324 118 373 201 395 302" stroke="#d5d9c0" strokeWidth="1.4" opacity="0.46" transform="translate(-2 -1)" />
        <path d="M150 306H362" stroke="#65705f" strokeWidth="8.5" opacity="0.9" />
      </g>
      <path d="M53 686H459V713H53Z" fill="#c8cfc0" stroke="#6b7a72" strokeWidth="3.5" filter="url(#ink-rough)" />
      <path d="M58 690H454" fill="none" stroke="#f2f1dc" strokeWidth="2.2" opacity="0.58" />
      <path d="M68 713H446" fill="none" stroke="#637c78" strokeWidth="9" opacity="0.23" filter="url(#mid-blur)" />

      {/* 穿过浮尘的光束 */}
      <g style={{ mixBlendMode: "screen" }}>
        <path d="M92 270L338 112L1216 676L928 800L368 696Z" fill="url(#endingE2Ray)" opacity="0.56" filter="url(#mid-blur)" />
        <path d="M120 178L272 74L1134 548L1064 626Z" fill="url(#endingE2Ray)" opacity="0.33" filter="url(#mid-blur)" />
        <path d="M316 114L404 166L862 740L718 740Z" fill="url(#endingE2Ray)" opacity="0.16" filter="url(#soft-blur)" />
      </g>
      <g filter="url(#soft-blur)" opacity="0.26">
        <path d="M398 380L984 652L960 704L384 462Z" fill="#fff4cf" />
      </g>

      {/* ── 借阅台后墙上的值班表 ───────────────────────── */}
      <g transform="rotate(-0.65 1103 380)">
        <rect x="764" y="88" width="712" height="622" rx="5" fill="#314f50" opacity="0.32" filter="url(#soft-blur)" />
        <rect x="754" y="76" width="706" height="614" rx="4" fill="#183538" opacity="0.23" filter="url(#mid-blur)" />
        <rect x="750" y="70" width="706" height="616" rx="3" fill="url(#endingE2Frame)" stroke="#4c4538" strokeWidth="4.5" filter="url(#ink-rough)" />
        <path d="M758 78H1448V678H758Z" fill="none" stroke="#c1aa80" strokeWidth="1.5" opacity="0.42" />
        <path d="M767 87H1439V669H767Z" fill="none" stroke="#3d3e35" strokeWidth="4.6" />
        <path d="M774 94H1432V662H774Z" fill="none" stroke="#b6a27d" strokeWidth="1.3" opacity="0.45" />
        <g fill="none" strokeLinecap="round" opacity="0.38">
          <path d="M784 73C908 68 1104 78 1296 72C1356 70 1402 75 1440 72" stroke="#514537" strokeWidth="1.6" />
          <path d="M784 79C936 76 1130 84 1336 78M781 686C910 682 1122 689 1426 682" stroke="#d2bc92" strokeWidth="1.2" opacity="0.73" />
          <path d="M754 115C751 234 757 392 753 548M1450 128C1455 266 1451 438 1454 620" stroke="#3e372f" strokeWidth="1.4" />
          <path d="M759 146C758 264 763 422 760 608M1445 168C1448 291 1444 479 1448 641" stroke="#b6a17a" strokeWidth="1.1" />
          <path d="M773 71L756 91M1434 676L1451 653M1435 80L1451 94M754 660L773 676" stroke="#3c3a31" strokeWidth="2" />
        </g>
        <g fill="#caae7a" stroke="#473e33" strokeWidth="1.5">
          <circle cx="758" cy="78" r="3.2" /><circle cx="1448" cy="78" r="3.2" />
          <circle cx="758" cy="678" r="3.2" /><circle cx="1448" cy="678" r="3.2" />
        </g>
        <rect x="768" y="88" width="670" height="580" fill="#596558" />
        <rect x="780" y="100" width="646" height="556" fill="url(#endingE2RosterPaper)" stroke="#6c604e" strokeWidth="2.6" filter="url(#ink-small)" />
        <rect x="780" y="100" width="646" height="556" fill="url(#paper-fibers)" opacity="0.67" />
        <rect x="780" y="100" width="646" height="556" fill="url(#endingE2RosterGrain)" opacity="0.8" />
        {/* 纸张边缘微潮的旧渍 */}
        <g filter="url(#wash-edge)" opacity="0.5">
          <path d="M780 592C816 620 852 632 900 656L780 656Z" fill="#b89e77" opacity="0.24" />
          <path d="M1302 100C1344 113 1372 107 1426 121V100Z" fill="#ad9674" opacity="0.2" />
          <path d="M1397 538C1414 566 1406 612 1391 656H1426V538Z" fill="#ac9470" opacity="0.18" />
        </g>

        <text x="1103" y="148" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="41" fontWeight="700" letterSpacing="4.5" fill="#1b3739">钟楼旧馆值班表</text>
        <text x="1103" y="177" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="22" letterSpacing="3" fill="#50615b">一九九九年十一月</text>
        <g fill="none" stroke="#405651">
          <path d="M812 189H1394" strokeWidth="2.1" />
          <path d="M812 195H1394" strokeWidth="0.85" />
        </g>

        {/* 表格底色与格线 */}
        <rect x="806" y="204" width="594" height="46" fill="#7f9990" opacity="0.68" />
        <rect x="806" y="250" width="594" height="44" fill="#c9b58e" opacity="0.11" />
        <rect x="806" y="338" width="594" height="44" fill="#c9b58e" opacity="0.11" />
        <rect x="806" y="426" width="594" height="112" fill="#fbf4e1" opacity="0.57" />
        <rect x="806" y="426" width="170" height="112" fill="#7d9e94" opacity="0.15" />
        <rect x="806" y="582" width="594" height="44" fill="#c9b58e" opacity="0.11" />
        <g fill="none" stroke="#4f665f" strokeLinecap="round" filter="url(#ink-soft)">
          <path d="M806 204H1400V626H806Z" strokeWidth="2.8" />
          <path d="M806 250H1400M806 294H1400M806 338H1400M806 382H1400M806 426H1400M806 538H1400M806 582H1400" strokeWidth="1.65" />
          <path d="M976 204V626M1178 204V626" strokeWidth="1.65" />
        </g>
        <g fill="none" stroke="#f4edd9" strokeWidth="1" opacity="0.42">
          <path d="M812 251H1394M812 427H1394M812 539H1394M812 583H1394" />
        </g>
        <g fontFamily="KaiTi, STKaiti, serif" fontSize="25" fontWeight="700" letterSpacing="2.5" fill="#1e3b3d" textAnchor="middle">
          <text x="891" y="235">日期</text>
          <text x="1077" y="235">值班人</text>
          <text x="1289" y="235">备注</text>
        </g>
        <g fontFamily="KaiTi, STKaiti, serif" fontSize="23" fill="#314b49" textAnchor="middle">
          <text x="891" y="280">11月3日</text>
          <text x="1077" y="280">陈守义</text>
          <text x="1289" y="280" fill="#56645e">闭馆巡楼</text>
          <text x="891" y="324">11月4日</text>
          <text x="1077" y="324">李桂兰</text>
          <text x="1289" y="324" fill="#56645e">整理旧刊</text>
          <text x="891" y="368">11月5日</text>
          <text x="1077" y="368">赵明远</text>
          <text x="1289" y="368" fill="#56645e">—</text>
          <text x="891" y="412">11月6日</text>
          <text x="1077" y="412">孙德海</text>
          <text x="1289" y="412" fill="#56645e">雨天加巡</text>
          <text x="891" y="492" fontSize="31" fontWeight="700" fill="#193638">11月7日</text>
          <text x="891" y="568">11月8日</text>
          <text x="1077" y="568">钱守业</text>
          <text x="1289" y="568" fill="#56645e">设备检修</text>
          <text x="891" y="612">11月9日</text>
          <text x="1077" y="612">李桂兰</text>
          <text x="1289" y="612" fill="#56645e">—</text>
        </g>
        <path d="M810 432H1396V532H810Z" fill="none" stroke="#a38c63" strokeWidth="1.5" opacity="0.52" />
        <g fill="none" stroke="#f9f1dc" strokeWidth="1" opacity="0.48">
          <path d="M812 428H1394M812 540H1394" />
        </g>

        {/* 姓名格：被刮空的旧纸絮，依旧空着 */}
        <g filter="url(#wash-edge)" opacity="0.8">
          <path d="M1008 469C1032 451 1124 451 1152 467C1167 481 1162 500 1138 509C1103 519 1054 516 1020 506C1001 498 997 481 1008 469Z" fill="#fcf6e7" />
          <path d="M1038 471C1074 461 1114 465 1139 477" fill="none" stroke="#fffdf5" strokeWidth="3" opacity="0.76" />
        </g>
        <g fill="none" strokeLinecap="round">
          <g stroke="#c9b997" strokeWidth="1.35" opacity="0.8">
            <path d="M1019 467l15 2M1041 481l21-3M1067 469l9 2M1092 478l23-2M1125 468l15 3M1142 481l9 2M1013 487l17 2M1035 496l25-3M1069 490l15 1M1097 500l23-2M1132 493l16 2M1150 499l5 1M1032 505l13-2M1074 507l12-1M1115 507l13-1" />
          </g>
          <g stroke="#fffdf5" strokeWidth="1.55" opacity="0.86">
            <path d="M1016 465l14 2M1044 483l20-3M1088 470l9 1M1117 481l20-2M1012 490l18 3M1065 496l17-3M1094 503l16-1M1138 489l13 2" />
          </g>
          <g stroke="#b5b39f" strokeWidth="1" opacity="0.39">
            <path d="M1008 476C1020 494 1052 510 1082 510M1096 458C1126 461 1152 473 1162 488M1110 508C1134 507 1158 498 1165 486" />
          </g>
        </g>
        <g fill="none" stroke="#fff9e9" strokeWidth="2.1" strokeLinecap="round" filter="url(#ink-small)">
          <path d="M1036 510C1041 503 1050 502 1053 508C1047 510 1042 508 1040 505" />
          <path d="M1124 462C1129 456 1138 457 1140 461C1135 464 1129 463 1127 460" />
          <path d="M1167 492C1171 487 1179 488 1181 492" opacity="0.7" />
        </g>
        <g fill="#e9debf" opacity="0.9">
          <ellipse cx="1048" cy="514" rx="4" ry="1.5" transform="rotate(-16 1048 514)" />
          <ellipse cx="1062" cy="519" rx="2.3" ry="1.2" />
          <ellipse cx="1110" cy="458" rx="3" ry="1.4" transform="rotate(22 1110 458)" />
        </g>

        {/* 备注格：擦净了，只剩一道很淡的擦痕和橡皮屑 */}
        <ellipse cx="1286" cy="481" rx="91" ry="30" fill="#fff9ea" opacity="0.74" filter="url(#soft-blur)" />
        <g fill="none" strokeLinecap="round" filter="url(#ink-small)">
          <path d="M1205 477C1242 460 1312 457 1365 470" stroke="#fffdf4" strokeWidth="5.2" opacity="0.66" />
          <path d="M1216 490C1250 499 1312 498 1352 484" stroke="#fffdf4" strokeWidth="3.8" opacity="0.62" />
          <path d="M1203 486C1230 470 1262 467 1296 466" stroke="#c7bca0" strokeWidth="3.2" opacity="0.27" />
          <path d="M1264 507C1296 503 1328 494 1354 482" stroke="#d1c5a8" strokeWidth="2.4" opacity="0.24" />
          <path d="M1248 465C1274 459 1300 463 1324 457" stroke="#fffcee" strokeWidth="1.8" opacity="0.7" />
        </g>
        <g opacity="0.9">
          <path d="M1210 514C1215 509 1223 509 1228 513C1222 518 1215 517 1210 514Z" fill="#d8c9a9" stroke="#a89a7e" strokeWidth="0.8" />
          <path d="M1238 517C1242 511 1252 514 1257 517C1253 523 1244 524 1238 517Z" fill="#e9ddc2" stroke="#b9aa8b" strokeWidth="0.8" />
          <path d="M1268 511C1274 509 1278 512 1281 514C1275 518 1270 517 1268 511Z" fill="#d2c4a7" stroke="#a99a7b" strokeWidth="0.8" />
          <ellipse cx="1300" cy="519" rx="5.5" ry="2.6" fill="#e7dabd" stroke="#ab9d80" strokeWidth="0.8" transform="rotate(-13 1300 519)" />
          <ellipse cx="1323" cy="512" rx="3.4" ry="1.7" fill="#d9caab" stroke="#aa9b7d" strokeWidth="0.7" transform="rotate(8 1323 512)" />
          <ellipse cx="1342" cy="516" rx="2.8" ry="1.4" fill="#e5d8bb" stroke="#b2a384" strokeWidth="0.6" />
          <circle cx="1220" cy="465" r="1.8" fill="#d4c5a6" /><circle cx="1348" cy="473" r="1.4" fill="#d4c5a6" opacity="0.8" />
        </g>
        <text x="1103" y="646" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="15.5" fill="#696958" letterSpacing="1.3">备注栏如有改动，须经值班人签字。</text>
        <path d="M822 631H878M1328 631H1384" fill="none" stroke="#7b7863" strokeWidth="0.9" opacity="0.48" />
      </g>

      {/* ── 空椅、借阅台与一只搪瓷杯 ───────────────────── */}
      <g filter="url(#ink-rough)">
        {/* 桌后的空木椅，只露出椅背 */}
        <g>
          <path d="M1450 612C1476 600 1552 592 1592 603V632C1554 622 1482 628 1456 645Z" fill="#516d69" opacity="0.32" transform="translate(8 7)" filter="url(#mid-blur)" />
          <path d="M1448 607C1476 581 1530 566 1568 578C1582 583 1592 594 1598 609L1593 629C1560 614 1498 621 1454 644Z" fill="#6f8882" stroke="#3b5453" strokeWidth="3.6" />
          <path d="M1456 608C1486 585 1530 576 1566 585C1578 589 1588 597 1594 608" fill="none" stroke="#c7cdb7" strokeWidth="2" opacity="0.5" strokeLinecap="round" />
          <path d="M1470 628L1466 806M1491 620L1489 796M1514 616L1515 800M1537 615L1542 807M1562 613L1569 813" fill="none" stroke="#405b59" strokeWidth="8.5" strokeLinecap="round" />
          <path d="M1468 636L1464 803M1489 628L1487 792M1512 624L1513 794M1535 623L1540 796M1560 621L1567 802" fill="none" stroke="#bcc6b2" strokeWidth="1.7" opacity="0.47" strokeLinecap="round" />
          <path d="M1453 638L1447 848M1589 621L1591 848" fill="none" stroke="#4d6965" strokeWidth="13" strokeLinecap="round" />
          <path d="M1449 643L1443 816M1585 630L1588 820" fill="none" stroke="#d2d2b8" strokeWidth="2.2" opacity="0.42" strokeLinecap="round" />
          <path d="M1471 657C1494 646 1528 641 1560 646" fill="none" stroke="#3f5c59" strokeWidth="4" opacity="0.68" strokeLinecap="round" />
        </g>
      </g>

      {/* 台面 */}
      <path d="M0 787C218 775 482 779 710 785C976 789 1304 779 1600 782V1000H0Z" fill="url(#endingE2Desk)" />
      <path d="M0 787C218 775 482 779 710 785C976 789 1304 779 1600 782V801C1298 797 979 805 713 803C480 798 222 795 0 808Z" fill="#f4e7c6" opacity="0.24" />
      <path d="M0 787C218 775 482 779 710 785C976 789 1304 779 1600 782" fill="none" stroke="#5a6e69" strokeWidth="3.6" opacity="0.67" />
      <g fill="none" strokeLinecap="round">
        <path d="M0 824C242 811 478 817 712 821C986 827 1278 810 1600 816" stroke="#5c6b63" strokeWidth="3" opacity="0.36" />
        <path d="M0 884C280 869 512 878 738 875C1008 871 1296 862 1600 866" stroke="#435e5c" strokeWidth="3.4" opacity="0.4" />
        <path d="M0 937C224 924 486 934 726 926C1012 917 1318 922 1600 910" stroke="#364f51" strokeWidth="3.6" opacity="0.42" />
        <path d="M46 836C138 828 208 832 288 824M1290 840C1372 831 1462 836 1552 824M64 909C148 900 230 904 312 898M1300 900C1394 890 1468 895 1574 886" stroke="#7c8f81" strokeWidth="2" opacity="0.32" />
        <path d="M150 966C230 957 312 964 384 953M1100 959C1184 949 1276 953 1374 942" stroke="#e6d8b9" strokeWidth="1.8" opacity="0.24" />
        <path d="M438 874C570 858 694 864 790 876M690 926C808 915 914 918 1014 925" stroke="#f7e8c7" strokeWidth="4.2" opacity="0.23" filter="url(#mid-blur)" />
      </g>
      <ellipse cx="612" cy="886" rx="316" ry="64" fill="#fff1c9" opacity="0.14" filter="url(#soft-blur)" />
      <g filter="url(#wash-edge)" opacity="0.24">
        <path d="M472 870C562 841 742 846 846 886C778 929 592 936 486 902Z" fill="#efe1bd" />
      </g>

      {/* 一册合上的旧值班簿，停在晨光里 */}
      <g transform="translate(266 827) rotate(-4)" filter="url(#ink-soft)">
        <path d="M-144 13L133 8L148 24L-132 34Z" fill="#233f44" opacity="0.36" filter="url(#mid-blur)" />
        <path d="M-135 -2L124 -7L136 12L-126 22Z" fill="#d8ccb0" stroke="#696757" strokeWidth="2.5" />
        <path d="M-130 4L128 0M-128 11L132 7M-128 17L132 12" fill="none" stroke="#a4987d" strokeWidth="1.1" opacity="0.75" />
        <path d="M-138 -10L120 -15L132 2L-132 13Z" fill="#496d72" stroke="#294a51" strokeWidth="3" />
        <path d="M-125 -7L114 -11" fill="none" stroke="#9ab1aa" strokeWidth="1.6" opacity="0.48" />
        <path d="M-112 -5L-11 -7L-8 0L-114 2Z" fill="#e5d4ac" opacity="0.84" />
        <text x="-60" y="-1" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="8.5" fill="#374e4d" letterSpacing="1">值班记录</text>
        <path d="M12 -9L108 -11" fill="none" stroke="#baa67d" strokeWidth="1.2" opacity="0.55" />
        <path d="M-132 2L-140 4M116 -1L128 2" fill="none" stroke="#dfd1ae" strokeWidth="1.8" opacity="0.65" strokeLinecap="round" />
      </g>

      {/* ── 搪瓷杯、搪瓷缺口与最后一缕热气 ───────────── */}
      <g>
        <ellipse cx="578" cy="866" rx="92" ry="23" fill="#1e383b" opacity="0.36" filter="url(#mid-blur)" />
        <ellipse cx="558" cy="863" rx="82" ry="19" fill="#bfc5b6" stroke="#5d716f" strokeWidth="2.5" filter="url(#ink-soft)" />
        <ellipse cx="558" cy="860" rx="65" ry="12" fill="none" stroke="#7d918d" strokeWidth="1.4" opacity="0.6" />
        {/* 把手 */}
        <path d="M608 793C652 777 676 796 671 821C666 844 641 849 610 837" fill="none" stroke="#546e75" strokeWidth="17" strokeLinecap="round" filter="url(#ink-soft)" />
        <path d="M608 793C646 782 665 797 661 817C657 835 637 841 610 832" fill="none" stroke="#e3e5d4" strokeWidth="11.5" strokeLinecap="round" />
        <path d="M619 794C645 790 658 802 655 817" fill="none" stroke="#fff9e6" strokeWidth="2.5" opacity="0.7" strokeLinecap="round" />
        {/* 杯身 */}
        <path d="M496 780C498 813 506 841 521 858C539 874 580 874 598 858C611 837 620 806 620 780Z" fill="url(#endingE2Cup)" stroke="#4f6b70" strokeWidth="3.4" strokeLinejoin="round" filter="url(#ink-soft)" />
        <path d="M502 797C531 809 582 811 615 795L612 809C578 826 534 825 505 812Z" fill="#4b7283" opacity="0.88" />
        <path d="M507 819C534 829 577 830 607 820" fill="none" stroke="#7997a0" strokeWidth="3.3" opacity="0.72" />
        <path d="M522 797C520 823 526 844 534 857" fill="none" stroke="#fff9e9" strokeWidth="6" opacity="0.53" strokeLinecap="round" />
        <path d="M539 836C538 842 540 848 543 853" fill="none" stroke="#fff9e9" strokeWidth="2.6" opacity="0.5" strokeLinecap="round" />
        {/* 杯口、茶面与搪瓷缺口 */}
        <ellipse cx="558" cy="780" rx="62" ry="17" fill="#e9e7d4" stroke="#4f6b70" strokeWidth="5.8" />
        <ellipse cx="558" cy="782" rx="51" ry="11.5" fill="url(#endingE2Tea)" stroke="#735b3e" strokeWidth="2" />
        <path d="M522 783C541 776 565 775 584 779" fill="none" stroke="#e2b77a" strokeWidth="2.2" opacity="0.55" strokeLinecap="round" />
        <path d="M583 768L591 765L596 768L592 773L586 775L580 774Z" fill="#434a43" stroke="#364344" strokeWidth="1.4" />
        <path d="M576 766L584 763L589 767" fill="none" stroke="#f7f1db" strokeWidth="1.6" opacity="0.75" />
        <path d="M590 851C595 847 601 849 602 855C598 859 591 858 588 854Z" fill="#495b5d" opacity="0.7" />
        <path d="M597 856C600 852 605 854 604 858" fill="none" stroke="#e4dfc8" strokeWidth="1.6" opacity="0.6" />
        <g fill="#4b7283" opacity="0.78">
          <ellipse cx="553" cy="833" rx="3.4" ry="2.2" /><ellipse cx="547" cy="839" rx="2.8" ry="1.8" /><ellipse cx="556" cy="840" rx="2.6" ry="1.8" />
          <path d="M548 841L552 834M553 842L555 836" fill="none" stroke="#3f6675" strokeWidth="1.4" strokeLinecap="round" />
        </g>
      </g>

      {/* 最后一点热气，很轻地往上飘 */}
      <g fill="none" stroke="url(#endingE2Steam)" strokeLinecap="round">
        <path d="M553 760C520 718 591 683 560 631C531 584 579 532 551 480C535 450 545 416 570 390" strokeWidth="10" opacity="0.45" filter="url(#mid-blur)" />
        <path d="M570 760C602 725 561 686 591 645C621 605 583 558 607 512C618 492 615 472 624 454" strokeWidth="6" opacity="0.28" filter="url(#mid-blur)" />
        <path d="M551 758C522 718 589 683 559 631C533 586 574 532 549 482C537 456 541 425 561 402" strokeWidth="6" opacity="0.78" />
        <path d="M564 756C594 725 558 688 584 650C607 614 576 568 598 527C611 503 610 486 616 469" strokeWidth="3.6" opacity="0.6" />
        <path d="M546 750C529 721 566 706 565 678C561 658 544 642 546 619" strokeWidth="2.5" opacity="0.4" />
        <path d="M550 467C540 443 549 424 561 411" strokeWidth="1.8" opacity="0.5" />
      </g>

      {/* 光束里的浮尘，细得像时间停下来 */}
      <g fill="#fff6d4">
        <g filter="url(#soft-blur)" opacity="0.45">
          <circle cx="504" cy="372" r="5" /><circle cx="614" cy="458" r="4.2" /><circle cx="706" cy="545" r="4.8" />
          <circle cx="826" cy="662" r="4.4" /><circle cx="952" cy="726" r="5.2" /><circle cx="654" cy="682" r="4" />
          <circle cx="424" cy="506" r="4.6" /><circle cx="1092" cy="622" r="3.8" />
        </g>
        <g opacity="0.58">
          <circle cx="494" cy="346" r="2.5" /><circle cx="524" cy="388" r="1.7" /><circle cx="553" cy="324" r="1.4" />
          <circle cx="598" cy="410" r="2.2" /><circle cx="634" cy="452" r="1.5" /><circle cx="612" cy="515" r="2.7" />
          <circle cx="678" cy="490" r="1.4" /><circle cx="706" cy="550" r="2.1" /><circle cx="746" cy="606" r="1.6" />
          <circle cx="448" cy="444" r="1.8" /><circle cx="476" cy="538" r="1.3" /><circle cx="416" cy="572" r="2.3" />
          <circle cx="648" cy="682" r="2.2" /><circle cx="712" cy="702" r="1.25" /><circle cx="766" cy="744" r="1.9" />
          <circle cx="824" cy="664" r="2.4" /><circle cx="862" cy="706" r="1.45" /><circle cx="912" cy="746" r="1.2" />
          <circle cx="886" cy="618" r="1.7" /><circle cx="1016" cy="700" r="1.35" /><circle cx="1074" cy="622" r="1.8" />
          <circle cx="392" cy="368" r="1.6" /><circle cx="370" cy="434" r="1.2" /><circle cx="344" cy="492" r="2" />
          <circle cx="596" cy="744" r="1.7" /><circle cx="470" cy="622" r="1.5" /><circle cx="658" cy="330" r="1.25" />
        </g>
        <g opacity="0.3">
          <circle cx="536" cy="582" r="0.9" /><circle cx="784" cy="542" r="1.1" /><circle cx="934" cy="672" r="0.8" />
          <circle cx="406" cy="276" r="1" /><circle cx="666" cy="730" r="1.1" /><circle cx="1152" cy="668" r="0.9" />
        </g>
      </g>

      {/* 纸纹、柔光与很淡的暗角 */}
      <rect x="0" y="0" width="1600" height="1000" fill="#fff5da" opacity="0.07" style={{ mixBlendMode: "screen" }} pointerEvents="none" />
      <rect x="0" y="0" width="1600" height="1000" fill="url(#paper-fibers)" opacity="0.66" pointerEvents="none" />
      <rect x="0" y="0" width="1600" height="1000" fill="url(#vignette)" opacity="0.42" pointerEvents="none" />
      <ellipse cx="210" cy="220" rx="480" ry="420" fill="#fff7e2" opacity="0.13" filter="url(#soft-blur)" style={{ mixBlendMode: "screen" }} pointerEvents="none" />
    </svg>
  );
}

const endingE3PaperOutline =
  "M-146 -129C-96 -140 -30 -127 30 -135C76 -144 112 -143 145 -154L151 -131L138 -119L146 -104L127 -86L140 -70L133 -48L119 -31L142 -14L132 4L141 23L126 43L144 61L116 85L137 98L122 117L131 129C88 136 49 118 8 130C-34 138 -74 120 -112 132C-128 135 -141 131 -150 126C-138 96 -152 61 -140 30C-151 2 -137 -28 -149 -56C-141 -82 -154 -108 -146 -129Z";

const endingE3Drizzle: ReadonlyArray<readonly [number, number, number, number]> = [
  [38, 58, 30, 84], [104, 124, 96, 148], [162, 34, 154, 60], [226, 178, 217, 206],
  [278, 88, 269, 114], [334, 304, 324, 334], [392, 142, 383, 168], [452, 40, 443, 68],
  [506, 228, 497, 254], [562, 104, 552, 134], [606, 318, 596, 348], [684, 66, 674, 94],
  [620, 412, 611, 438], [280, 378, 270, 406], [126, 452, 117, 478], [70, 330, 62, 354],
  [748, 462, 738, 492], [912, 216, 902, 245], [1068, 102, 1058, 129], [1324, 128, 1315, 151],
  [1518, 102, 1508, 130], [770, 888, 761, 913],
];

function EndingArtE3() {
  return (
    <svg
      className="ending-art-svg"
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      width="100%"
      height="100%"
    >
      <defs>
        <linearGradient id="endingE3Sky" x1="0.12" y1="0" x2="0.46" y2="1">
          <stop offset="0" stopColor="#07121f" />
          <stop offset="0.28" stopColor="#122a40" />
          <stop offset="0.56" stopColor="#31566f" />
          <stop offset="0.8" stopColor="#7195a4" />
          <stop offset="1" stopColor="#53798d" />
        </linearGradient>
        <radialGradient id="endingE3Mist" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#c7d9db" stopOpacity="0.4" />
          <stop offset="0.32" stopColor="#8aadb8" stopOpacity="0.25" />
          <stop offset="0.68" stopColor="#4d768a" stopOpacity="0.12" />
          <stop offset="1" stopColor="#345b71" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="endingE3Roof" x1="0.2" y1="0" x2="0.72" y2="1">
          <stop offset="0" stopColor="#24465f" />
          <stop offset="0.36" stopColor="#163449" />
          <stop offset="0.76" stopColor="#0d2336" />
          <stop offset="1" stopColor="#071522" />
        </linearGradient>
        <linearGradient id="endingE3Wall" x1="0" y1="0" x2="0.18" y2="1">
          <stop offset="0" stopColor="#2d5068" />
          <stop offset="0.38" stopColor="#1e3e56" />
          <stop offset="0.74" stopColor="#122c43" />
          <stop offset="1" stopColor="#0a1c30" />
        </linearGradient>
        <linearGradient id="endingE3WindowGlass" x1="0.12" y1="0" x2="0.86" y2="1">
          <stop offset="0" stopColor="#6f96aa" />
          <stop offset="0.3" stopColor="#365e78" />
          <stop offset="0.68" stopColor="#17344d" />
          <stop offset="1" stopColor="#0a1e33" />
        </linearGradient>
        <linearGradient id="endingE3Door" x1="0" y1="0" x2="1" y2="0.45">
          <stop offset="0" stopColor="#244962" />
          <stop offset="0.45" stopColor="#17344c" />
          <stop offset="0.7" stopColor="#112a41" />
          <stop offset="1" stopColor="#0b2035" />
        </linearGradient>
        <linearGradient id="endingE3Lantern" x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#375e77" />
          <stop offset="0.48" stopColor="#18364e" />
          <stop offset="1" stopColor="#0a1c2f" />
        </linearGradient>
        <radialGradient id="endingE3Ember" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#e6a15f" stopOpacity="0.48" />
          <stop offset="0.4" stopColor="#b9744c" stopOpacity="0.16" />
          <stop offset="1" stopColor="#8d5e4a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="endingE3Stone" x1="0.15" y1="0" x2="0.72" y2="1">
          <stop offset="0" stopColor="#476a82" />
          <stop offset="0.26" stopColor="#31556e" />
          <stop offset="0.64" stopColor="#203f58" />
          <stop offset="1" stopColor="#112b42" />
        </linearGradient>
        <linearGradient id="endingE3StoneTop" x1="0" y1="0" x2="0.12" y2="1">
          <stop offset="0" stopColor="#537990" />
          <stop offset="0.45" stopColor="#345970" />
          <stop offset="1" stopColor="#17344d" />
        </linearGradient>
        <linearGradient id="endingE3Ground" x1="0.1" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#365a70" />
          <stop offset="0.36" stopColor="#1e3c54" />
          <stop offset="0.76" stopColor="#10273d" />
          <stop offset="1" stopColor="#071625" />
        </linearGradient>
        <linearGradient id="endingE3Fog" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#b4cfd7" stopOpacity="0" />
          <stop offset="0.36" stopColor="#9bbcc8" stopOpacity="0.29" />
          <stop offset="0.72" stopColor="#80a4b4" stopOpacity="0.16" />
          <stop offset="1" stopColor="#b4cfd7" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="endingE3Haze" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#9bbbc8" stopOpacity="0.4" />
          <stop offset="0.58" stopColor="#5e889e" stopOpacity="0.16" />
          <stop offset="1" stopColor="#315970" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="endingE3Paper" x1="0.06" y1="0" x2="0.95" y2="1">
          <stop offset="0" stopColor="#e0e5d9" />
          <stop offset="0.38" stopColor="#ced9d3" />
          <stop offset="0.72" stopColor="#b7cacb" />
          <stop offset="1" stopColor="#9eb8c2" />
        </linearGradient>
        <pattern id="endingE3Slate" width="98" height="35" patternUnits="userSpaceOnUse" patternTransform="rotate(-8.5) skewX(-19)">
          <path d="M0 23Q24 15 49 23T98 20" fill="none" stroke="#8aaec0" strokeWidth="1.65" opacity="0.3" />
          <path d="M24 16L22 24M69 12L68 21" fill="none" stroke="#061522" strokeWidth="1.5" opacity="0.42" />
          <path d="M39 31Q52 27 63 31" fill="none" stroke="#afcbd8" strokeWidth="1.1" opacity="0.21" />
        </pattern>
        <pattern id="endingE3Masonry" width="116" height="52" patternUnits="userSpaceOnUse" patternTransform="skewY(-8.4)">
          <path d="M0 0H116M0 26H116M26 0V26M86 26V52" fill="none" stroke="#092134" strokeWidth="1.15" opacity="0.28" />
          <circle cx="55" cy="16" r="1" fill="#8cabb9" opacity="0.25" />
          <circle cx="96" cy="39" r="0.8" fill="#061a2b" opacity="0.42" />
        </pattern>
        <pattern id="endingE3StoneGrain" width="46" height="29" patternUnits="userSpaceOnUse">
          <circle cx="7" cy="8" r="1.1" fill="#b0cad4" opacity="0.22" />
          <circle cx="29" cy="19" r="0.9" fill="#061a2b" opacity="0.34" />
          <path d="M10 24l8-2M34 6l5 1" fill="none" stroke="#a5c3d0" strokeWidth="0.9" opacity="0.18" />
        </pattern>
        <pattern id="endingE3FineRain" width="83" height="132" patternUnits="userSpaceOnUse" patternTransform="rotate(11)">
          <path d="M14 0V34M42 22V71M68 63V116M25 91V119" stroke="#c0d7dd" strokeWidth="0.85" opacity="0.13" />
        </pattern>
        <clipPath id="endingE3RoofClip">
          <path d="M610 310L1600 145L1600 0H1136Z" />
        </clipPath>
        <clipPath id="endingE3DoorClip">
          <path d="M1052 748V506Q1052 410 1178 350Q1304 410 1304 506V748Z" />
        </clipPath>
        <clipPath id="endingE3PaperClip">
          <path d={endingE3PaperOutline} />
        </clipPath>
      </defs>

      {/* ── 雨后偏冷的夜空与薄雾 ───────────────────────── */}
      <rect width="1600" height="1000" fill="url(#endingE3Sky)" />
      <ellipse cx="336" cy="262" rx="528" ry="374" fill="url(#endingE3Mist)" />
      <circle cx="336" cy="154" r="47" fill="#d5e2dd" opacity="0.23" filter="url(#mid-blur)" />
      <circle cx="336" cy="154" r="68" fill="none" stroke="#d3e0da" strokeWidth="2.2" opacity="0.07" />
      <g fill="#44697f" opacity="0.4" filter="url(#mid-blur)">
        <path d="M-30 154C68 122 200 138 296 116C376 98 472 105 560 130C468 154 372 147 278 166C172 186 68 178 -30 198Z" />
        <path d="M282 242C372 210 454 214 544 190C614 170 690 182 758 204C664 220 584 224 500 246C424 264 354 260 282 264Z" />
        <path d="M-20 334C78 306 152 314 234 294C290 280 340 294 378 314C300 326 228 330 164 348C88 368 36 354 -20 366Z" />
        <path d="M312 72C376 52 438 56 504 44C544 36 590 42 628 52C562 70 498 64 440 82C392 96 342 90 312 98Z" />
      </g>
      <g filter="url(#wash-edge)" opacity="0.56">
        <path d="M-20 218C64 180 136 196 214 172C262 158 314 178 352 204C288 226 214 218 144 244C80 266 20 248 -20 268Z" fill="#1b3b54" />
        <path d="M118 90C168 66 242 76 296 56C328 46 366 58 394 78C338 96 286 88 234 108C186 124 146 112 118 90Z" fill="#284b64" />
        <path d="M418 306C472 284 536 294 584 278C614 270 644 276 664 292C612 310 562 307 512 324C474 336 438 326 418 306Z" fill="#5c8196" />
      </g>
      <rect x="0" y="0" width="1600" height="1000" fill="url(#endingE3FineRain)" opacity="0.5" />
      <g fill="none" stroke="#c3d8de" strokeLinecap="round">
        {endingE3Drizzle.map(([x1, y1, x2, y2], i) => (
          <line key={`ending-e3-drizzle-${i}`} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={i % 4 === 0 ? 1.5 : 0.95} opacity={i % 3 === 0 ? 0.28 : 0.16} />
        ))}
      </g>

      {/* 远处校舍与树影，渐渐融进冷雾 */}
      <g filter="url(#ink-rough)">
        <path
          d="M0 586C26 562 30 522 64 509C80 474 108 464 126 482C140 440 172 430 190 472C218 452 250 468 270 502C308 490 352 500 384 526C420 510 460 520 498 504L540 546L585 512L630 558L686 550L728 600V802H0Z"
          fill="#17344b"
          opacity="0.76"
        />
        <path
          d="M0 658L50 612L106 604L166 560L224 582L286 536L342 558L382 522L430 558L492 534L548 578L610 554L674 596L720 588L750 624V822H0Z"
          fill="#102b42"
          opacity="0.87"
        />
        <path d="M286 536L308 480L326 468L382 522Z" fill="#1c3d55" />
        <path d="M608 598V502L646 472L684 510V602L672 612H616Z" fill="#143249" />
        <path d="M644 470L654 416L666 470Z" fill="#1a3b52" />
        <path d="M172 598V532L200 512L228 534V600M452 580V514L480 494L508 516V584" fill="none" stroke="#4e7389" strokeWidth="2.6" opacity="0.4" />
        <g fill="#091d31" opacity="0.8">
          <path d="M304 544H314V570H304ZM328 536H338V562H328ZM350 502H360V527H350ZM624 516H634V547H624ZM650 492H660V524H650ZM672 516H680V548H672ZM184 556H194V580H184ZM204 542H214V568H204ZM462 534H472V558H462ZM484 522H494V548H484ZM70 630H84V654H70ZM116 624H130V650H116ZM542 598H556V623H542Z" />
        </g>
        <g fill="none" stroke="#789aab" strokeWidth="1.4" opacity="0.27">
          <path d="M290 540L307 492L328 477L378 518M608 598V506L644 478L681 514V598" />
          <path d="M0 648C120 626 246 652 368 628C434 615 486 642 560 634M44 690C134 664 226 686 316 670" />
        </g>
      </g>
      <g fill="none" stroke="#112b41" strokeLinecap="round" opacity="0.82" filter="url(#ink-soft)">
        <path d="M26 760C26 690 12 628 -8 582M18 664C62 620 96 588 134 548M4 610C34 570 42 536 46 502M20 688C60 666 96 668 124 644" strokeWidth="6" />
        <path d="M18 664C40 622 82 594 112 572M4 610C-2 574 4 548 18 520M74 614C74 590 82 564 98 542" strokeWidth="2.4" />
        <path d="M522 664C520 618 534 570 554 536M530 608C562 590 584 568 600 542M552 568C534 548 518 532 510 512" strokeWidth="4.2" />
      </g>
      <g filter="url(#soft-blur)">
        <ellipse cx="312" cy="612" rx="390" ry="86" fill="#8aadb9" opacity="0.22" />
        <ellipse cx="100" cy="708" rx="308" ry="68" fill="#6e95a6" opacity="0.23" />
      </g>

      {/* ── 旧馆侧墙、斜屋面与阴冷的砖石 ───────────────── */}
      <g filter="url(#ink-rough)" strokeLinejoin="round">
        <path d="M610 310L1600 145V0H1136Z" fill="url(#endingE3Roof)" stroke="#040e19" strokeWidth="4.6" />
        <path d="M610 310L1600 145" fill="none" stroke="#8aafbf" strokeWidth="2.5" opacity="0.39" />
        <path d="M622 301L1137 4" fill="none" stroke="#6d93a7" strokeWidth="2" opacity="0.29" />
        <path d="M882 188C1014 147 1122 116 1248 80C1380 45 1508 24 1600 8" fill="none" stroke="#789dae" strokeWidth="2" opacity="0.2" />
        <path d="M714 275C834 251 982 224 1144 195C1322 163 1486 140 1600 122" fill="none" stroke="#668da2" strokeWidth="1.8" opacity="0.2" />
        {/* 屋脊卷草小铁饰 */}
        <g fill="none" stroke="#0a1d2f" strokeLinecap="round">
          <path d="M1112 4C1112 -26 1118 -40 1136 -48C1143 -64 1160 -65 1167 -51M1130 -35C1141 -25 1155 -28 1160 -38M1120 -52C1104 -56 1098 -70 1106 -82" strokeWidth="5.4" />
          <path d="M1122 -44C1134 -57 1150 -58 1160 -49" strokeWidth="2.2" stroke="#4c7085" opacity="0.5" />
        </g>
      </g>
      <g clipPath="url(#endingE3RoofClip)">
        <rect x="600" y="0" width="1010" height="320" fill="url(#endingE3Slate)" opacity="0.93" />
        <g fill="#071725" opacity="0.27">
          <path d="M720 289C838 263 1022 238 1202 207C1354 181 1502 160 1600 151V163C1420 183 1262 202 1114 226C938 254 802 274 686 304Z" />
          <path d="M1036 92C1122 57 1246 35 1376 15L1368 34C1248 55 1142 77 1060 108Z" />
        </g>
        <g fill="none" stroke="#a0c1cf" strokeWidth="1.7" opacity="0.24" strokeLinecap="round">
          <path d="M760 268Q796 274 828 262M1090 213Q1128 219 1168 207M1378 166Q1412 173 1442 161M928 230Q950 236 970 229" />
        </g>
        <g fill="#83aabd" opacity="0.26">
          <ellipse cx="808" cy="256" rx="4.5" ry="1.5" transform="rotate(-10 808 256)" />
          <ellipse cx="1180" cy="194" rx="6" ry="1.8" transform="rotate(-10 1180 194)" />
          <ellipse cx="1412" cy="155" rx="5" ry="1.6" transform="rotate(-10 1412 155)" />
        </g>
      </g>
      <g filter="url(#ink-rough)">
        <path d="M594 304L1600 137V178L618 340Z" fill="#091929" stroke="#030d18" strokeWidth="4" />
        <path d="M608 309L1600 145" fill="none" stroke="#81a7b8" strokeWidth="2.2" opacity="0.45" strokeLinecap="round" />
        <path d="M634 335L1600 181" fill="none" stroke="#396079" strokeWidth="9" strokeDasharray="5 11" opacity="0.55" />
        <path d="M686 328L1600 190V857L686 808Z" fill="url(#endingE3Wall)" stroke="#051221" strokeWidth="4.6" />
      </g>
      <g clipPath="url(#endingE3RoofClip)" opacity="0.65">
        <path d="M610 310L1600 145V0H1136Z" fill="url(#hatch-dark)" />
      </g>
      <path d="M686 328L1600 190V857L686 808Z" fill="url(#endingE3Masonry)" opacity="0.9" />
      <path d="M686 328L1600 190V857L686 808Z" fill="url(#cross-hatch)" opacity="0.34" />
      <g fill="none" strokeLinecap="round" filter="url(#ink-soft)">
        <g stroke="#071c2e" opacity="0.34" strokeWidth="1.7">
          <path d="M690 378L1600 238M690 426L1600 286M690 474L1600 335M690 523L1600 383M690 572L1600 432M690 620L1600 480M690 670L1600 530M690 718L1600 578M690 768L1600 628M690 802L1600 668" />
        </g>
        <g stroke="#83a4b4" opacity="0.16" strokeWidth="1.25">
          <path d="M690 381L1600 241M690 477L1600 338M690 575L1600 435M690 721L1600 581" />
        </g>
        <g stroke="#0a2033" opacity="0.52" strokeWidth="1.5">
          <path d="M734 350V372M782 342V365M830 366V380M750 399V421M914 356V379M982 345V367M1022 383V406M738 448V470M796 473V497M926 450V472M985 442V463M1034 472V492M704 525V548M754 523V545M824 528V548M960 525V548M1020 561V582M706 600V621M784 601V622M946 600V621M1006 606V627M704 648V669M758 654V673M988 681V700M702 698V720M780 706V727M930 728V746M720 749V768M840 764V780M1040 566V587M1072 395V417" />
        </g>
      </g>
      <g filter="url(#wash-edge)" opacity="0.64">
        <path d="M722 564C744 602 738 658 752 699C768 747 754 782 732 808L688 808V346C714 392 708 472 724 518Z" fill="#305b6c" opacity="0.28" />
        <path d="M928 588C936 640 922 694 932 746C940 783 930 799 920 820L872 816C896 770 888 700 900 650Z" fill="#061b2d" opacity="0.31" />
        <path d="M1066 624C1062 670 1072 722 1058 760L1024 758C1040 700 1036 665 1040 624Z" fill="#071b2c" opacity="0.38" />
        <path d="M1336 552C1352 612 1338 674 1358 724C1370 766 1356 798 1344 822L1288 818C1306 757 1280 676 1300 604Z" fill="#0a2236" opacity="0.3" />
        <path d="M1540 480C1552 530 1538 576 1552 626C1562 666 1552 710 1566 752L1600 756V380C1570 414 1558 442 1540 480Z" fill="#315d70" opacity="0.22" />
        <path d="M686 742C716 720 748 734 774 754C812 741 848 764 862 808L686 808Z" fill="#3d6f75" opacity="0.38" />
        <path d="M1300 802C1340 758 1402 752 1460 772C1504 753 1540 776 1556 822L1600 849L1600 865L1298 835Z" fill="#3b6a70" opacity="0.41" />
      </g>
      <g fill="none" strokeLinecap="round" opacity="0.46">
        <path d="M1310 790C1334 769 1350 774 1360 797M1358 818C1380 792 1406 786 1424 810M1470 788C1490 770 1508 778 1520 799" stroke="#6b939a" strokeWidth="3.2" />
        <path d="M868 342C866 422 874 502 864 588M868 390C860 448 866 500 872 544M1322 244C1326 328 1318 421 1328 514M1325 350C1334 393 1327 445 1329 472" stroke="#061a2c" strokeWidth="8" opacity="0.38" />
        <path d="M870 344C868 425 873 485 866 550" stroke="#8cafbd" strokeWidth="1.6" opacity="0.35" />
      </g>
      {/* 攀在墙角的藤与潮苔 */}
      <g filter="url(#ink-soft)">
        <g fill="none" stroke="#17384e" strokeLinecap="round">
          <path d="M704 812C704 764 728 718 719 658C712 610 732 556 720 510" strokeWidth="5" />
          <path d="M716 728C744 701 758 670 764 640M721 658C696 630 694 602 698 574M724 606C748 586 760 559 770 532M716 552C726 522 742 504 754 488" strokeWidth="2.4" />
        </g>
        <g fill="#2a5365" stroke="#0a2438" strokeWidth="1.3">
          <path d="M715 744C730 730 753 726 769 737C755 752 732 754 715 744Z" />
          <path d="M716 686C694 671 670 674 656 688C673 701 699 701 716 686Z" />
          <path d="M724 630C746 611 766 614 778 627C762 642 741 643 724 630Z" />
          <path d="M718 584C700 568 678 571 668 583C682 598 702 597 718 584Z" />
          <path d="M726 532C744 517 762 517 773 531C758 543 740 545 726 532Z" />
          <path d="M722 494C707 478 689 478 682 491C695 504 711 504 722 494Z" />
          <path d="M750 698C762 683 780 680 793 691C778 705 762 707 750 698Z" />
          <path d="M750 654C762 640 779 640 790 652C778 665 762 666 750 654Z" />
          <path d="M740 512C750 493 766 488 779 496C771 513 754 520 740 512Z" />
        </g>
        <g fill="#507d8b" opacity="0.46">
          <path d="M722 739C732 731 745 730 757 736C740 736 731 740 722 748Z" />
          <path d="M716 683C700 675 681 677 669 686C685 681 699 682 713 690Z" />
          <path d="M730 626C742 617 755 616 767 626C752 622 740 624 730 631Z" />
          <path d="M724 490C712 482 700 481 692 489C705 485 714 486 722 494Z" />
          <path d="M750 695C760 686 773 686 784 691C772 689 761 692 753 699Z" />
        </g>
      </g>

      {/* ── 两扇黑洞洞的拱窗 ──────────────────────────── */}
      <g filter="url(#ink-rough)">
        <path d="M790 588V418Q790 360 862 324Q934 360 934 418V585Z" fill="#2d5069" stroke="#061626" strokeWidth="4" />
        <path d="M814 576V420Q814 376 862 345Q910 376 910 420V574Z" fill="url(#endingE3WindowGlass)" stroke="#061828" strokeWidth="3.2" />
        <path d="M790 582H936V604H790Z" fill="#355b74" stroke="#061626" strokeWidth="3.6" />
        <path d="M792 585H933" fill="none" stroke="#8bafbd" strokeWidth="1.8" opacity="0.4" />
        <path d="M1430 494V347Q1430 291 1486 260Q1542 291 1542 347V492Z" fill="#2d5069" stroke="#061626" strokeWidth="4" />
        <path d="M1448 483V349Q1448 306 1486 281Q1524 306 1524 349V482Z" fill="url(#endingE3WindowGlass)" stroke="#061828" strokeWidth="3.2" />
        <path d="M1428 490H1545V510H1428Z" fill="#355b74" stroke="#061626" strokeWidth="3.6" />
        <path d="M1431 493H1542" fill="none" stroke="#8bafbd" strokeWidth="1.8" opacity="0.38" />
      </g>
      <g filter="url(#ink-soft)">
        <g fill="#a6c4d0" opacity="0.13">
          <path d="M815 465L861 378V421L815 511Z" />
          <path d="M866 446L908 382V418L866 489Z" opacity="0.62" />
          <path d="M1448 400L1485 323V359L1448 441Z" />
          <path d="M1488 394L1522 335V363L1488 427Z" opacity="0.64" />
        </g>
        <g fill="none" stroke="#071a2b" strokeLinecap="round">
          <path d="M862 348V574M816 432H908M816 496H908" strokeWidth="3.6" />
          <path d="M1486 282V482M1450 368H1522M1450 428H1522" strokeWidth="3.4" />
          <path d="M816 432H908M1450 368H1522" stroke="#6d96a9" strokeWidth="1.3" opacity="0.42" />
        </g>
        <g fill="none" stroke="#c2d6d9" strokeLinecap="round" opacity="0.22">
          <path d="M827 441L842 443M884 443L900 441M832 506L849 505M853 454L858 446" strokeWidth="1.4" />
          <path d="M1458 378L1466 379M1500 378L1511 376M1458 438L1473 437" strokeWidth="1.2" />
        </g>
      </g>

      {/* ── 侧门：尖拱石门、旧木门扇 ───────────────────── */}
      <g filter="url(#ink-rough)" strokeLinejoin="round">
        <path d="M1020 756V506Q1020 386 1178 318Q1336 386 1336 506V756Z" fill="#294c64" stroke="#061625" strokeWidth="4.4" />
        <path d="M1052 748V506Q1052 410 1178 350Q1304 410 1304 506V748Z" fill="#0b1d31" stroke="#05121f" strokeWidth="3.8" />
        <path d="M1026 754V506Q1026 391 1178 325Q1330 391 1330 506V754" fill="none" stroke="#7ea2b2" strokeWidth="1.6" opacity="0.36" />
        <path d="M1046 750V506Q1046 414 1178 341" fill="none" stroke="#50798f" strokeWidth="1.5" opacity="0.38" />
        <path d="M1144 318L1161 304L1194 304L1212 318L1201 342H1155Z" fill="#3b6078" stroke="#071a2b" strokeWidth="3" />
      </g>
      <g fill="none" strokeLinecap="round" filter="url(#ink-soft)">
        <g stroke="#06182a" strokeWidth="4.4" opacity="0.65">
          <path d="M1024 499L1054 500M1033 448L1062 458M1050 400L1075 421M1079 361L1098 389M1114 334L1127 365M1159 316L1161 350M1197 316L1195 350M1242 334L1229 365M1277 361L1258 389M1306 400L1281 421M1323 448L1294 458M1332 499L1302 500" />
        </g>
        <g stroke="#85a7b7" strokeWidth="1.6" opacity="0.4">
          <path d="M1026 494L1054 496M1036 444L1060 453M1054 398L1075 416M1083 360L1098 382M1117 332L1122 348M1240 332L1231 348M1274 358L1258 380M1302 398L1281 416M1320 444L1296 453M1330 494L1302 496" />
        </g>
      </g>
      <g clipPath="url(#endingE3DoorClip)">
        <rect x="1050" y="348" width="256" height="404" fill="url(#endingE3Door)" />
        <g filter="url(#wash-edge)" opacity="0.7">
          <path d="M1048 464C1082 420 1124 386 1178 356C1222 380 1264 409 1308 458V506C1262 454 1224 424 1178 398C1130 424 1092 457 1048 503Z" fill="#43708a" opacity="0.35" />
          <path d="M1052 690C1124 663 1244 670 1304 708V754H1052Z" fill="#07192b" opacity="0.5" />
        </g>
        <g fill="none" strokeLinecap="round">
          <g stroke="#061425" strokeWidth="2.8" opacity="0.75">
            <path d="M1074 748V399M1095 748V383M1116 748V370M1137 748V359M1158 748V353M1198 748V353M1219 748V359M1240 748V370M1261 748V383M1282 748V399" />
          </g>
          <g stroke="#47728b" strokeWidth="1.25" opacity="0.39">
            <path d="M1077 618V414M1098 608V398M1119 603V384M1140 601V374M1161 600V368M1201 600V368M1222 601V374M1243 603V384M1264 608V398M1285 618V414" />
          </g>
          <path d="M1178 348V748M1184 356V748" stroke="#030e1b" strokeWidth="4" opacity="0.8" />
          <path d="M1300 368C1308 435 1309 520 1304 586" stroke="#7fa3b3" strokeWidth="2.1" opacity="0.26" />
        </g>
        <g fill="#071828" stroke="#030d19" strokeWidth="2.2">
          <path d="M1046 450H1180V468H1046Z" /><path d="M1176 482H1312V500H1176Z" />
          <path d="M1046 588H1180V606H1046Z" /><path d="M1176 616H1312V632H1176Z" />
          <path d="M1046 697H1180V713H1046Z" /><path d="M1176 706H1312V721H1176Z" />
        </g>
        <g fill="#6e94a7" opacity="0.4">
          <circle cx="1094" cy="459" r="3" /><circle cx="1146" cy="459" r="3" /><circle cx="1220" cy="491" r="3" /><circle cx="1272" cy="491" r="3" />
          <circle cx="1094" cy="597" r="3" /><circle cx="1146" cy="597" r="3" /><circle cx="1220" cy="624" r="3" /><circle cx="1272" cy="624" r="3" />
        </g>
        <g fill="none" strokeLinecap="round">
          <path d="M1054 451H1177M1183 615H1310M1054 698H1177M1183 707H1310" stroke="#7197aa" strokeWidth="1.3" opacity="0.34" />
        </g>
        <g filter="url(#ink-soft)">
          <circle cx="1147" cy="624" r="18" fill="none" stroke="#041120" strokeWidth="8" />
          <circle cx="1147" cy="624" r="18" fill="none" stroke="#6d93a8" strokeWidth="1.5" opacity="0.49" />
          <circle cx="1152" cy="635" r="5.5" fill="#061725" stroke="#547c91" strokeWidth="1.3" />
          <circle cx="1221" cy="626" r="18" fill="none" stroke="#041120" strokeWidth="8" />
          <circle cx="1221" cy="626" r="18" fill="none" stroke="#6d93a8" strokeWidth="1.5" opacity="0.43" />
          <circle cx="1216" cy="637" r="5.5" fill="#061725" stroke="#547c91" strokeWidth="1.3" />
          <ellipse cx="1183" cy="666" rx="11" ry="16" fill="#061524" stroke="#4e768d" strokeWidth="1.5" />
          <circle cx="1183" cy="660" r="2.5" fill="#213f54" /><path d="M1183 664V673" stroke="#213f54" strokeWidth="2.4" />
        </g>
        <path d="M1052 748V506Q1052 410 1178 350Q1304 410 1304 506V748" fill="none" stroke="#030e1b" strokeWidth="3.2" />
      </g>

      {/* ── 刚刚熄灭的壁灯：玻璃里只剩一点余烬 ─────────── */}
      <g filter="url(#ink-rough)" strokeLinejoin="round">
        <path d="M1166 216H1190V272H1166Z" fill="#0c2034" stroke="#040f1c" strokeWidth="3.4" />
        <path d="M1172 221V266" fill="none" stroke="#537b91" strokeWidth="1.5" opacity="0.35" strokeLinecap="round" />
        <path d="M1178 240C1194 231 1211 237 1215 253" fill="none" stroke="#071827" strokeWidth="8.5" strokeLinecap="round" />
        <path d="M1178 244C1193 234 1207 238 1213 252" fill="none" stroke="#658ba1" strokeWidth="1.7" opacity="0.35" strokeLinecap="round" />
        <path d="M1186 250C1186 268 1206 265 1204 249" fill="none" stroke="#071827" strokeWidth="4.6" strokeLinecap="round" />
        <path d="M1214 252V262" fill="none" stroke="#071827" strokeWidth="4" strokeLinecap="round" />
        <circle cx="1214" cy="257" r="4.5" fill="#16354c" stroke="#05111e" strokeWidth="2.4" />
        <path d="M1184 275L1214 258L1244 275Z" fill="#071727" stroke="#030d18" strokeWidth="3.7" />
        <path d="M1192 273L1214 262L1236 273" fill="none" stroke="#6e95aa" strokeWidth="1.4" opacity="0.33" />
        <path d="M1186 276H1242L1238 284H1190Z" fill="#0a1d2f" stroke="#030d18" strokeWidth="2.8" />
        <path d="M1192 281H1236L1231 310Q1214 322 1197 310Z" fill="url(#endingE3Lantern)" stroke="#04101c" strokeWidth="4" />
        <path d="M1204 282L1201 314M1214 282V318M1224 282L1227 314M1194 296Q1214 303 1234 296" fill="none" stroke="#05111f" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M1197 284L1200 303" fill="none" stroke="#9ab9c7" strokeWidth="2" opacity="0.28" strokeLinecap="round" />
        <path d="M1197 312H1231L1227 322H1201Z" fill="#081a2b" stroke="#030d18" strokeWidth="3" />
        <path d="M1214 322V330" fill="none" stroke="#061624" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="1214" cy="331" r="4" fill="#0c2236" stroke="#030d18" strokeWidth="2" />
      </g>
      <g style={{ mixBlendMode: "screen" }}>
        <circle cx="1214" cy="298" r="30" fill="url(#endingE3Ember)" />
        <circle cx="1214" cy="298" r="2.9" fill="#e7a25b" opacity="0.72" />
        <circle cx="1214" cy="298" r="1.25" fill="#ffd99c" opacity="0.72" />
      </g>
      <g fill="none" strokeLinecap="round" filter="url(#ink-soft)">
        <path d="M1217 254C1203 238 1228 224 1216 206C1206 191 1220 180 1216 163" stroke="#a8c3d0" strokeWidth="3.2" opacity="0.3" />
        <path d="M1225 250C1236 236 1226 226 1233 214C1238 205 1235 197 1230 191" stroke="#9bbac8" strokeWidth="1.9" opacity="0.24" />
        <path d="M1208 244C1198 231 1210 220 1204 209" stroke="#9bbac8" strokeWidth="1.5" opacity="0.2" />
      </g>

      {/* 墙脚与台阶之间的冷雾 */}
      <g filter="url(#soft-blur)">
        <ellipse cx="1136" cy="762" rx="470" ry="70" fill="#8eb0be" opacity="0.2" />
        <ellipse cx="702" cy="770" rx="250" ry="64" fill="#7ea3b3" opacity="0.22" />
      </g>
      <g fill="url(#endingE3Fog)" filter="url(#wash-edge)" opacity="0.74">
        <path d="M-30 720C108 688 208 706 324 684C428 664 510 690 614 696C736 702 832 668 960 684C840 728 688 742 536 738C370 734 228 766 -30 770Z" />
      </g>

      {/* ── 石阶以下的湿大地与远处暗影 ─────────────────── */}
      <path d="M0 730C180 704 372 720 552 756C762 798 988 806 1210 800C1380 794 1514 788 1600 798V1000H0Z" fill="url(#endingE3Ground)" />
      <path d="M0 838C190 814 388 832 572 862C636 874 676 905 684 1000H0Z" fill="#102a41" opacity="0.56" />
      <g fill="none" strokeLinecap="round" filter="url(#ink-soft)">
        <path d="M0 792C144 772 294 788 436 810M0 848C126 830 254 838 378 856M0 902C94 884 192 892 296 912" stroke="#061b2d" strokeWidth="3" opacity="0.36" />
        <path d="M64 770C140 760 212 772 288 780M88 824C144 811 208 821 260 827" stroke="#88a9b8" strokeWidth="1.7" opacity="0.24" />
      </g>
      <g filter="url(#wash-edge)" opacity="0.66">
        <path d="M64 868C122 846 218 850 282 872C248 898 134 906 64 868Z" fill="#31576f" opacity="0.54" />
        <path d="M296 928C354 908 440 914 488 936C432 958 348 962 296 928Z" fill="#274d67" opacity="0.56" />
      </g>
      <g fill="none" stroke="#99bdcc" strokeLinecap="round">
        <path d="M87 870C138 857 208 860 253 873M321 932C368 921 422 923 459 937" strokeWidth="2" opacity="0.25" />
        <ellipse cx="178" cy="880" rx="49" ry="6" strokeWidth="1.2" opacity="0.18" />
      </g>
      <g fill="#071a2a" opacity="0.7" filter="url(#wash-edge)">
        <path d="M0 1000V906C38 860 66 854 102 868C64 894 48 944 64 1000Z" />
        <path d="M268 1000C284 954 322 942 354 958C330 972 320 986 318 1000Z" />
      </g>
      <g fill="none" stroke="#0b2437" strokeLinecap="round" opacity="0.74" filter="url(#ink-soft)">
        <path d="M18 944C32 898 60 878 94 866M62 912C86 890 114 884 142 886M304 982C316 954 340 934 368 926" strokeWidth="4.5" />
      </g>
      <g filter="url(#soft-blur)">
        <ellipse cx="128" cy="958" rx="286" ry="70" fill="#7296a9" opacity="0.19" />
      </g>

      {/* ── 湿台阶：六级，从门槛往前展开 ───────────────── */}
      <g filter="url(#ink-rough)" strokeLinejoin="round">
        <path d="M966 749C1084 746 1296 745 1408 748L1416 781C1302 779 1088 783 954 786Z" fill="url(#endingE3StoneTop)" stroke="#051321" strokeWidth="3.8" />
        <path d="M1038 777C1124 775 1244 775 1330 778L1340 808C1244 811 1124 811 1030 808Z" fill="url(#endingE3Stone)" stroke="#051321" strokeWidth="3.5" />
        <path d="M998 807C1092 804 1270 804 1370 807L1384 841C1284 844 1096 843 986 841Z" fill="url(#endingE3Stone)" stroke="#051321" strokeWidth="3.6" />
        <path d="M952 839C1060 836 1320 836 1420 840L1438 878C1328 881 1066 881 938 878Z" fill="url(#endingE3Stone)" stroke="#051321" strokeWidth="3.7" />
        <path d="M896 876C1044 873 1348 874 1480 878L1502 921C1374 925 1020 925 878 921Z" fill="url(#endingE3Stone)" stroke="#051321" strokeWidth="3.8" />
        <path d="M830 920C1016 916 1378 917 1544 920L1570 972C1404 976 994 976 806 971Z" fill="url(#endingE3Stone)" stroke="#051321" strokeWidth="3.9" />
        <path d="M748 970C970 965 1408 965 1608 971L1664 1012V1030H696L720 992Z" fill="url(#endingE3Stone)" stroke="#051321" strokeWidth="4" />
      </g>
      <g fill="url(#endingE3StoneGrain)" opacity="0.8">
        <path d="M1030 778H1330L1340 808H1030Z" />
        <path d="M986 807H1370L1384 841H986Z" />
        <path d="M938 839H1420L1438 878H938Z" />
        <path d="M878 876H1480L1502 921H878Z" />
        <path d="M806 920H1544L1570 972H806Z" />
        <path d="M720 970H1608L1664 1012V1030H696Z" />
      </g>
      <g filter="url(#ink-soft)" fill="none" strokeLinecap="round">
        {/* 每级石阶的暗面与湿漉漉的棱 */}
        <g stroke="#04111e" opacity="0.56">
          <path d="M962 786C1110 792 1312 791 1426 783" strokeWidth="10" />
          <path d="M1010 811C1134 815 1304 815 1378 809" strokeWidth="8" />
          <path d="M966 844C1116 849 1326 848 1418 842" strokeWidth="8.5" />
          <path d="M902 881C1062 886 1344 886 1468 880" strokeWidth="9" />
          <path d="M838 925C1014 931 1398 930 1528 922" strokeWidth="10" />
          <path d="M754 975C1000 982 1422 980 1594 972" strokeWidth="10" />
        </g>
        <g stroke="#a9c8d5" opacity="0.45">
          <path d="M990 752C1064 749 1150 749 1212 750M1282 749C1324 749 1366 751 1396 753" strokeWidth="2.5" />
          <path d="M1048 781C1100 778 1162 778 1208 780M1258 779C1288 778 1310 780 1326 782" strokeWidth="2.2" />
          <path d="M1010 811C1054 808 1114 808 1152 810M1190 808C1258 808 1318 810 1364 812" strokeWidth="2.4" />
          <path d="M961 843C1010 841 1058 841 1100 842M1204 842C1272 840 1340 842 1398 843M1412 844L1422 846" strokeWidth="2.4" />
          <path d="M912 881C976 878 1062 880 1128 882M1168 881C1250 880 1352 882 1436 884M1458 882L1480 884" strokeWidth="2.4" />
          <path d="M850 926C918 923 1004 923 1066 925M1128 924C1220 922 1332 925 1398 926M1440 924C1486 923 1520 925 1538 927" strokeWidth="2.5" />
          <path d="M778 975C860 972 960 972 1028 974M1100 974C1204 971 1326 972 1400 975M1452 974C1512 972 1560 973 1594 976" strokeWidth="2.6" />
        </g>
        <g stroke="#071b2c" opacity="0.56" strokeWidth="1.7">
          <path d="M1128 780L1124 806M1256 780L1260 806M1095 814L1092 838M1284 815L1288 839M1046 846L1040 872L1050 877M1178 844L1180 876M1328 849L1335 875M962 884L954 915L969 918M1110 886L1104 918M1288 887L1292 918M1406 888L1416 916M870 929L862 968M1004 929L996 968M1168 931L1170 968M1330 931L1336 968M1476 928L1490 968M814 977L802 1014M920 977L916 1012M1068 976L1064 1014M1232 978L1228 1012M1396 978L1404 1010M1520 978L1534 1010" />
        </g>
        <g stroke="#afcedb" opacity="0.34" strokeWidth="2.1">
          <path d="M1168 790C1166 795 1171 798 1168 804M1238 820L1232 836M1006 848L1000 867L1006 874M1350 887L1356 904M1040 933L1036 951L1044 961M1456 937L1464 958M882 982L876 997M1186 983L1182 998M1306 981L1314 998" />
        </g>
        <path d="M924 850C964 846 1014 849 1044 853M1210 892C1276 890 1328 893 1372 899M830 944C892 939 962 942 994 948" stroke="#c0dae3" strokeWidth="2.6" opacity="0.25" filter="url(#mid-blur)" />
      </g>
      <g filter="url(#wash-edge)" opacity="0.68">
        <path d="M984 855C1056 838 1160 842 1224 860C1242 870 1206 880 1152 879C1082 878 1012 877 974 869C970 864 974 858 984 855Z" fill="#7ca5b8" opacity="0.31" />
        <path d="M1290 888C1374 875 1458 880 1510 896C1488 910 1410 913 1344 907C1312 903 1290 897 1290 888Z" fill="#769eb3" opacity="0.23" />
        <path d="M846 940C920 923 1004 926 1058 941C1020 956 914 959 846 940Z" fill="#6d98ae" opacity="0.24" />
        <path d="M1218 986C1334 963 1514 968 1624 988V1030H1170C1176 1007 1190 995 1218 986Z" fill="#6a96ad" opacity="0.28" />
        <path d="M746 986C792 958 852 962 884 982C852 1000 772 1002 746 986Z" fill="#183950" opacity="0.74" />
      </g>
      <g fill="none" strokeLinecap="round" filter="url(#ink-soft)">
        <path d="M1022 864C1088 850 1158 852 1218 863M1298 898C1364 890 1438 890 1498 900M1190 998C1346 980 1500 984 1602 995" stroke="#d1e4e8" strokeWidth="1.8" opacity="0.29" />
        <ellipse cx="1172" cy="986" rx="188" ry="15" stroke="#a9cbd8" strokeWidth="1.4" opacity="0.32" />
        <ellipse cx="1378" cy="993" rx="132" ry="9" stroke="#9fc3d3" strokeWidth="1.1" opacity="0.24" />
        <ellipse cx="1120" cy="869" rx="37" ry="5" stroke="#b6d4de" strokeWidth="1.2" opacity="0.31" />
      </g>
      {/* 石阶上的湿叶 */}
      <g filter="url(#ink-small)">
        <g transform="translate(1258 832) rotate(14)">
          <path d="M-18 2C-8 -10 10 -10 22 -1C9 8 -7 9 -18 2Z" fill="#6d5b62" stroke="#1e3244" strokeWidth="1.7" />
          <path d="M-14 1L16 -2" fill="none" stroke="#ab8881" strokeWidth="1.2" opacity="0.52" />
        </g>
        <g transform="translate(932 891) rotate(-21)">
          <path d="M-15 2C-7 -8 8 -8 18 -1C8 7 -6 8 -15 2Z" fill="#3e5c6c" stroke="#10283b" strokeWidth="1.6" />
          <path d="M-11 1L13 -1" fill="none" stroke="#799aa7" strokeWidth="1" opacity="0.5" />
        </g>
        <g transform="translate(1420 901) rotate(10)">
          <path d="M-13 2C-6 -7 7 -7 16 -1C7 5 -5 7 -13 2Z" fill="#65545b" stroke="#1a2e40" strokeWidth="1.5" opacity="0.86" />
        </g>
        <g transform="translate(1028 935) rotate(-25)">
          <path d="M-16 2C-7 -8 8 -8 19 -1C8 7 -5 8 -16 2Z" fill="#365565" stroke="#11293b" strokeWidth="1.6" />
        </g>
        <g transform="translate(1310 983) rotate(24)">
          <path d="M-16 2C-8 -8 7 -8 18 -1C8 7 -6 8 -16 2Z" fill="#4c5260" stroke="#12283a" strokeWidth="1.5" />
        </g>
        <g transform="translate(826 998) rotate(-10)">
          <path d="M-13 2C-6 -7 7 -7 16 -1C7 5 -5 7 -13 2Z" fill="#536169" stroke="#132a3c" strokeWidth="1.4" opacity="0.86" />
        </g>
      </g>

      {/* ── 旧铁扶手：一道从墙上垂下来的冷黑曲线 ───────── */}
      <g filter="url(#ink-rough)" strokeLinejoin="round">
        <path d="M1008 650C976 690 946 732 919 782C891 835 850 887 794 946C778 964 762 978 744 987" fill="none" stroke="#051524" strokeWidth="10" strokeLinecap="round" />
        <path d="M1008 650C976 692 949 730 922 780C894 834 852 886 797 944" fill="none" stroke="#62889f" strokeWidth="2" opacity="0.37" strokeLinecap="round" />
        <path d="M744 987C725 990 705 979 702 962C699 946 713 935 727 941C737 946 737 959 728 963" fill="none" stroke="#051524" strokeWidth="7.8" strokeLinecap="round" />
        <path d="M1000 647C1010 659 1006 678 990 680C978 682 968 670 974 660" fill="none" stroke="#051524" strokeWidth="7.2" strokeLinecap="round" />
        <path d="M963 731V874" fill="none" stroke="#061727" strokeWidth="8.5" strokeLinecap="round" />
        <path d="M861 882V967" fill="none" stroke="#061727" strokeWidth="8.5" strokeLinecap="round" />
        <path d="M960 738C954 752 955 770 962 777C971 784 982 774 979 761C977 751 967 749 964 758" fill="none" stroke="#061727" strokeWidth="4.4" strokeLinecap="round" />
        <path d="M859 888C851 904 852 922 861 928C870 934 880 925 878 913C876 903 866 901 863 910" fill="none" stroke="#061727" strokeWidth="4.2" strokeLinecap="round" />
        <path d="M964 754V861M862 904V956" fill="none" stroke="#6b91a6" strokeWidth="1.4" opacity="0.36" strokeLinecap="round" />
        <path d="M957 876H971M854 969H871" fill="none" stroke="#041321" strokeWidth="11" strokeLinecap="round" />
      </g>

      {/* ── 被风带起的半张稿纸 ─────────────────────────── */}
      <g transform="translate(486 713) rotate(-11.5)">
        <path d={endingE3PaperOutline} fill="#03111f" opacity="0.55" transform="translate(18 27)" filter="url(#mid-blur)" />
        <path d={endingE3PaperOutline} fill="#020f1d" opacity="0.46" transform="translate(6 8)" filter="url(#ink-soft)" />
        <path d={endingE3PaperOutline} fill="url(#endingE3Paper)" stroke="#496d83" strokeWidth="2.4" filter="url(#ink-small)" />
        <g clipPath="url(#endingE3PaperClip)">
          <ellipse cx="-54" cy="-80" rx="142" ry="92" fill="#f3f4e9" opacity="0.33" filter="url(#soft-blur)" />
          <rect x="-160" y="-165" width="330" height="320" fill="url(#paper-fibers)" opacity="0.88" />
          <g fill="none" stroke="#5e8a9f" strokeWidth="1.05" opacity="0.3">
            <path d="M-140 -102H147M-140 -60H147M-140 -18H147M-140 24H147M-140 66H147M-140 108H147" />
          </g>
          <path d="M-127 -148V132" fill="none" stroke="#a85048" strokeWidth="1.6" opacity="0.45" />
          <path d="M-132 -150V134" fill="none" stroke="#a85048" strokeWidth="0.8" opacity="0.23" />
          <g filter="url(#wash-edge)" opacity="0.56">
            <path d="M-150 70C-104 84 -64 115 -41 140L-150 139Z" fill="#6e96a9" opacity="0.34" />
            <path d="M82 -152C105 -123 129 -121 147 -125L152 -152Z" fill="#749aab" opacity="0.25" />
          </g>
          <g fill="#193d57" fontFamily="KaiTi, STKaiti, serif">
            <text x="-108" y="-73" fontSize="28" transform="rotate(-1  -108 -73)">雾把旧馆</text>
            <text x="-78" y="-30" fontSize="28" transform="rotate(0.6  -78 -30)">藏了起来。</text>
            <text x="-116" y="13" fontSize="27" transform="rotate(-0.8 -116 13)">有些晚上，</text>
            <text x="-116" y="55" fontSize="26" transform="rotate(0.5 -116 55)">什么都没带走，</text>
            <text x="-99" y="98" fontSize="26" transform="rotate(-0.5 -99 98)">也是一种答案。</text>
          </g>
          <g fill="#1b3e58" opacity="0.5">
            <circle cx="-44" cy="-25" r="1.2" /><circle cx="-42" cy="-24.2" r="0.6" /><circle cx="53" cy="48" r="0.8" />
            <circle cx="-60" cy="57" r="0.6" /><circle cx="-18" cy="99" r="0.9" />
          </g>
          <path d="M24 -137C27 -95 22 -45 25 0C28 51 23 92 26 127" fill="none" stroke="#6d8d9f" strokeWidth="1.2" opacity="0.36" />
          <path d="M28 -138C31 -94 26 -45 29 1C32 50 27 94 30 130" fill="none" stroke="#f2f4e9" strokeWidth="1.6" opacity="0.33" />
          <path d="M-140 -10C-86 -18 -14 -11 55 -15C89 -18 116 -16 138 -20" fill="none" stroke="#6b8d9f" strokeWidth="1" opacity="0.22" />
          <g opacity="0.54">
            <ellipse cx="55" cy="112" rx="6.5" ry="3.2" fill="#88aebe" transform="rotate(-8 55 112)" />
            <ellipse cx="53" cy="111" rx="2" ry="1" fill="#f9fbf4" />
            <ellipse cx="88" cy="-118" rx="5" ry="2.5" fill="#86adba" transform="rotate(12 88 -118)" />
            <ellipse cx="86" cy="-119" rx="1.6" ry="0.8" fill="#f9fbf4" />
          </g>
        </g>
        <path d={endingE3PaperOutline} fill="none" stroke="#e2ebe2" strokeWidth="1.5" opacity="0.52" transform="translate(-1 -1)" />
        {/* 卷起的一角 */}
        <path d="M128 127C126 111 132 92 144 82C145 99 143 116 138 127Z" fill="#e9eee2" opacity="0.76" />
        <path d="M128 127C130 111 134 95 143 84" fill="none" stroke="#7a9aa9" strokeWidth="1.2" opacity="0.7" />
      </g>
      {/* 风线、飘走的纸屑与小小的回旋 */}
      <g fill="none" strokeLinecap="round" filter="url(#ink-soft)">
        <path d="M846 655C758 606 668 588 588 602C534 612 484 640 439 685" stroke="#b6d3de" strokeWidth="3.2" opacity="0.24" />
        <path d="M748 728C688 692 625 704 578 741C525 786 466 821 394 835" stroke="#a9c9d6" strokeWidth="2.5" opacity="0.2" />
        <path d="M700 822C618 853 550 886 475 902C422 914 371 905 334 880" stroke="#a6c6d4" strokeWidth="2.2" opacity="0.22" />
        <path d="M359 867C324 840 278 847 272 875C268 897 294 909 312 894C322 885 315 872 303 875" stroke="#bbd7e0" strokeWidth="2.2" opacity="0.28" />
        <path d="M306 758C274 742 240 744 209 758" stroke="#b2d0db" strokeWidth="2" opacity="0.18" />
        <path d="M889 714C848 680 812 664 774 662" stroke="#a4c4d2" strokeWidth="1.8" opacity="0.19" />
      </g>
      <g filter="url(#ink-small)">
        <g transform="translate(247 689) rotate(-22)">
          <path d="M0 0L28 -7L34 5L5 12Z" fill="#adc5ce" stroke="#54798e" strokeWidth="1.3" opacity="0.84" />
          <path d="M5 3L23 -1M6 7L25 3" fill="none" stroke="#436c84" strokeWidth="0.9" opacity="0.48" />
        </g>
        <g transform="translate(778 573) rotate(28)">
          <path d="M0 0L21 -3L23 6L3 9Z" fill="#9bb8c5" stroke="#4a7088" strokeWidth="1.2" opacity="0.78" />
          <path d="M4 3L16 1" fill="none" stroke="#3f6880" strokeWidth="0.8" opacity="0.45" />
        </g>
        <g transform="translate(183 806) rotate(-34)">
          <path d="M0 0L17 -4L20 3L4 8Z" fill="#93b2c0" stroke="#466e86" strokeWidth="1.2" opacity="0.71" />
        </g>
        <g transform="translate(718 855) rotate(12)">
          <path d="M0 0L13 -2L15 5L2 8Z" fill="#a4c0cd" stroke="#4d738a" strokeWidth="1.1" opacity="0.63" />
        </g>
      </g>
      <g fill="#c3dbe2" opacity="0.26">
        <circle cx="320" cy="833" r="2" /><circle cx="288" cy="903" r="1.4" /><circle cx="690" cy="600" r="1.6" />
        <circle cx="754" cy="649" r="1.2" /><circle cx="412" cy="866" r="1.5" /><circle cx="598" cy="553" r="1.5" />
      </g>

      {/* 屋檐滴水 */}
      <g fill="none" stroke="#b2cfda" strokeLinecap="round" filter="url(#ink-soft)">
        <path d="M704 326V349M756 319V356M823 309V337M1468 208V243M1536 197V224M1590 187V214" strokeWidth="1.7" opacity="0.3" />
        <g fill="#bbd5df" stroke="none" opacity="0.5">
          <ellipse cx="704" cy="353" rx="2.2" ry="4.2" /><ellipse cx="756" cy="361" rx="2.4" ry="4.6" />
          <ellipse cx="823" cy="342" rx="2" ry="3.8" /><ellipse cx="1468" cy="248" rx="2.2" ry="4.2" />
          <ellipse cx="1536" cy="229" rx="2" ry="4" />
        </g>
      </g>
      <g fill="none" stroke="#b5d1dc" strokeLinecap="round" opacity="0.2">
        <ellipse cx="704" cy="974" rx="22" ry="3" /><ellipse cx="756" cy="984" rx="15" ry="2.3" />
      </g>

      {/* 冷雾收尾、纸纹与暗角 */}
      <g filter="url(#soft-blur)">
        <ellipse cx="188" cy="744" rx="360" ry="102" fill="#6f96aa" opacity="0.15" />
        <ellipse cx="420" cy="930" rx="300" ry="44" fill="#6f96aa" opacity="0.13" />
        <ellipse cx="1320" cy="752" rx="320" ry="38" fill="#88aebc" opacity="0.1" />
      </g>
      <g fill="url(#endingE3Fog)" opacity="0.34" filter="url(#wash-edge)">
        <path d="M-40 770C108 738 216 758 338 742C430 730 512 750 594 756C450 804 232 802 -40 834Z" />
      </g>
      <rect x="0" y="0" width="1600" height="1000" fill="url(#paper-fibers)" opacity="0.7" pointerEvents="none" />
      <rect x="0" y="0" width="1600" height="1000" fill="url(#vignette)" opacity="0.86" pointerEvents="none" />
      <rect x="0" y="925" width="1600" height="75" fill="url(#bottom-shade)" opacity="0.38" pointerEvents="none" />
    </svg>
  );
}

const endingE4Rain: ReadonlyArray<readonly [number, number, number, number]> = [
  [38, 52, 26, 89], [112, 144, 101, 178], [174, 62, 163, 95], [246, 214, 233, 254],
  [316, 112, 304, 146], [386, 268, 373, 305], [454, 48, 443, 82], [526, 164, 513, 201],
  [598, 302, 584, 341], [664, 72, 651, 109], [734, 196, 721, 232], [802, 112, 788, 152],
  [868, 246, 855, 281], [942, 74, 930, 110], [1016, 148, 1003, 185], [1086, 54, 1073, 90],
  [1164, 174, 1152, 209], [1244, 104, 1232, 140], [1324, 54, 1311, 92], [1426, 122, 1413, 158],
  [1512, 52, 1500, 87], [1572, 168, 1558, 207], [74, 394, 62, 431], [204, 472, 191, 511],
  [318, 424, 305, 462], [628, 370, 615, 408], [74, 612, 60, 656], [178, 586, 163, 626],
];

const endingE4Windows: ReadonlyArray<{ x: number; y: number; s: "b" | "w" | "d" | "k" }> = [
  { x: 36, y: 30, s: "d" }, { x: 120, y: 30, s: "b" }, { x: 204, y: 30, s: "b" }, { x: 288, y: 30, s: "w" },
  { x: 372, y: 30, s: "b" }, { x: 456, y: 30, s: "d" }, { x: 540, y: 30, s: "b" },
  { x: 36, y: 118, s: "w" }, { x: 120, y: 118, s: "b" }, { x: 204, y: 118, s: "w" }, { x: 288, y: 118, s: "d" },
  { x: 372, y: 118, s: "b" }, { x: 456, y: 118, s: "b" }, { x: 540, y: 118, s: "w" },
  { x: 36, y: 206, s: "k" }, { x: 120, y: 206, s: "w" }, { x: 204, y: 206, s: "b" }, { x: 288, y: 206, s: "b" },
  { x: 372, y: 206, s: "w" }, { x: 456, y: 206, s: "d" }, { x: 540, y: 206, s: "b" },
  { x: 36, y: 294, s: "w" }, { x: 120, y: 294, s: "d" }, { x: 204, y: 294, s: "w" }, { x: 288, y: 294, s: "b" },
  { x: 372, y: 294, s: "b" }, { x: 456, y: 294, s: "w" }, { x: 540, y: 294, s: "d" },
];

const endingE4Bulbs: ReadonlyArray<readonly [number, number, number]> = [
  [766, 439, 3.6], [820, 428, 3.7], [874, 417, 3.9],
  [880, 331, 4.6], [933, 332, 4], [986, 311, 4.6], [1040, 312, 4], [1094, 291, 4.6],
  [1148, 291.5, 4], [1202, 270, 4.6], [1256, 271, 4], [1310, 250, 4.6], [1364, 250.5, 4],
  [1418, 229, 4.6], [1474, 229.8, 4], [1530, 208, 4.6],
];

const endingE4Balusters: readonly number[] = [
  42, 108, 174, 240, 306, 372, 438, 504, 570, 636, 702, 768, 834, 900, 966, 1032, 1098, 1164, 1230, 1296, 1362, 1428, 1494, 1560,
];

const endingE4FloatingPages: ReadonlyArray<{ x: number; y: number; w: number; h: number; rot: number; o: number }> = [
  { x: 294, y: 575, w: 48, h: 64, rot: -22, o: 0.44 },
  { x: 398, y: 508, w: 64, h: 84, rot: 13, o: 0.35 },
  { x: 518, y: 566, w: 36, h: 46, rot: 28, o: 0.34 },
  { x: 586, y: 420, w: 68, h: 90, rot: -15, o: 0.4 },
  { x: 744, y: 374, w: 52, h: 70, rot: 19, o: 0.33 },
  { x: 838, y: 302, w: 84, h: 108, rot: 10, o: 0.31 },
  { x: 978, y: 236, w: 46, h: 62, rot: -25, o: 0.29 },
  { x: 1124, y: 166, w: 36, h: 48, rot: 16, o: 0.3 },
  { x: 1300, y: 138, w: 52, h: 68, rot: -14, o: 0.28 },
  { x: 1396, y: 466, w: 32, h: 44, rot: 24, o: 0.31 },
  { x: 1286, y: 354, w: 26, h: 34, rot: -30, o: 0.33 },
  { x: 520, y: 286, w: 30, h: 40, rot: -10, o: 0.23 },
];

function EndingArtE4() {
  return (
    <svg
      className="ending-art-svg"
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      width="100%"
      height="100%"
    >
      <defs>
        <linearGradient id="endingE4Sky" x1="0" y1="0" x2="0.16" y2="1">
          <stop offset="0" stopColor="#06131d" />
          <stop offset="0.32" stopColor="#0d2533" />
          <stop offset="0.58" stopColor="#153744" />
          <stop offset="0.82" stopColor="#244b53" />
          <stop offset="1" stopColor="#143541" />
        </linearGradient>
        <radialGradient id="endingE4WarmGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#f7cf89" stopOpacity="0.36" />
          <stop offset="0.32" stopColor="#e2a45f" stopOpacity="0.22" />
          <stop offset="0.66" stopColor="#a97052" stopOpacity="0.09" />
          <stop offset="1" stopColor="#805346" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="endingE4Clearing" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#bdd5c9" stopOpacity="0.27" />
          <stop offset="0.48" stopColor="#7ca4a0" stopOpacity="0.12" />
          <stop offset="1" stopColor="#4a747d" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="endingE4Facade" x1="0" y1="0" x2="0.2" y2="1">
          <stop offset="0" stopColor="#294954" />
          <stop offset="0.45" stopColor="#1a3946" />
          <stop offset="1" stopColor="#102a37" />
        </linearGradient>
        <linearGradient id="endingE4Annex" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#203f4b" />
          <stop offset="0.5" stopColor="#16333f" />
          <stop offset="1" stopColor="#0c232f" />
        </linearGradient>
        <linearGradient id="endingE4WindowBright" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff1c2" />
          <stop offset="0.44" stopColor="#fbce86" />
          <stop offset="1" stopColor="#e09e56" />
        </linearGradient>
        <linearGradient id="endingE4WindowWarm" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6c77e" />
          <stop offset="0.55" stopColor="#dea15c" />
          <stop offset="1" stopColor="#ad764b" />
        </linearGradient>
        <linearGradient id="endingE4WindowDim" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#aa8158" />
          <stop offset="1" stopColor="#765e4e" />
        </linearGradient>
        <radialGradient id="endingE4BulbHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffe6a9" stopOpacity="0.8" />
          <stop offset="0.38" stopColor="#f4bb70" stopOpacity="0.32" />
          <stop offset="1" stopColor="#d99454" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="endingE4PaperWarm" x1="0.08" y1="0" x2="0.92" y2="1">
          <stop offset="0" stopColor="#f5e3bc" />
          <stop offset="0.42" stopColor="#ecd4a5" />
          <stop offset="1" stopColor="#cfb180" />
        </linearGradient>
        <linearGradient id="endingE4PaperCool" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e0d7b8" />
          <stop offset="0.55" stopColor="#c7c7ad" />
          <stop offset="1" stopColor="#aab5a3" />
        </linearGradient>
        <linearGradient id="endingE4PaperName" x1="0.08" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#fff4d1" />
          <stop offset="0.48" stopColor="#f5dfb0" />
          <stop offset="1" stopColor="#e1be86" />
        </linearGradient>
        <linearGradient id="endingE4PaperLog" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#f4e4bf" />
          <stop offset="0.55" stopColor="#e9d1a2" />
          <stop offset="1" stopColor="#cbb083" />
        </linearGradient>
        <linearGradient id="endingE4Rail" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b5b60" />
          <stop offset="0.26" stopColor="#23434b" />
          <stop offset="0.7" stopColor="#0d2731" />
          <stop offset="1" stopColor="#04121b" />
        </linearGradient>
        <linearGradient id="endingE4Parapet" x1="0" y1="0" x2="0.18" y2="1">
          <stop offset="0" stopColor="#2a4c53" />
          <stop offset="0.48" stopColor="#173540" />
          <stop offset="1" stopColor="#09202b" />
        </linearGradient>
        <linearGradient id="endingE4Floor" x1="0.1" y1="0" x2="0.38" y2="1">
          <stop offset="0" stopColor="#1b3a44" />
          <stop offset="0.42" stopColor="#102a35" />
          <stop offset="1" stopColor="#06131d" />
        </linearGradient>
        <linearGradient id="endingE4Coat" x1="0" y1="0" x2="1" y2="0.12">
          <stop offset="0" stopColor="#0a2230" />
          <stop offset="0.38" stopColor="#153643" />
          <stop offset="0.72" stopColor="#20434e" />
          <stop offset="0.93" stopColor="#3a5051" />
          <stop offset="1" stopColor="#756454" />
        </linearGradient>
        <linearGradient id="endingE4SleeveRight" x1="0" y1="0" x2="1" y2="0.2">
          <stop offset="0" stopColor="#0e2735" />
          <stop offset="0.55" stopColor="#1c3d49" />
          <stop offset="0.86" stopColor="#395051" />
          <stop offset="1" stopColor="#806957" />
        </linearGradient>
        <linearGradient id="endingE4SleeveLeft" x1="0" y1="1" x2="0.8" y2="0">
          <stop offset="0" stopColor="#0e2837" />
          <stop offset="0.5" stopColor="#193b48" />
          <stop offset="1" stopColor="#36535a" />
        </linearGradient>
        <linearGradient id="endingE4Cap" x1="0" y1="0" x2="0.95" y2="0.8">
          <stop offset="0" stopColor="#2c5060" />
          <stop offset="0.38" stopColor="#173746" />
          <stop offset="0.78" stopColor="#0d2636" />
          <stop offset="1" stopColor="#17333f" />
        </linearGradient>
        <linearGradient id="endingE4Skin" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#d4b093" />
          <stop offset="0.48" stopColor="#b28e75" />
          <stop offset="1" stopColor="#796055" />
        </linearGradient>
        <linearGradient id="endingE4Pants" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#0c2332" />
          <stop offset="0.55" stopColor="#102b3a" />
          <stop offset="1" stopColor="#081b29" />
        </linearGradient>
        <pattern id="endingE4Concrete" width="57" height="43" patternUnits="userSpaceOnUse">
          <circle cx="9" cy="12" r="1.05" fill="#9bbab6" opacity="0.18" />
          <circle cx="38" cy="27" r="0.9" fill="#04141e" opacity="0.35" />
          <path d="M22 34l7-2M46 10l5 1" fill="none" stroke="#86a7a6" strokeWidth="0.9" opacity="0.16" />
        </pattern>
        <pattern id="endingE4GlassGrain" width="38" height="31" patternUnits="userSpaceOnUse">
          <path d="M5 7L18 21M22 5L34 17" stroke="#fff2cd" strokeWidth="0.8" opacity="0.27" />
          <circle cx="28" cy="25" r="0.8" fill="#7d553f" opacity="0.3" />
        </pattern>
        <clipPath id="endingE4PuddleLeftClip">
          <path d="M208 961C290 944 452 942 550 958C504 978 306 987 208 961Z" />
        </clipPath>
        <clipPath id="endingE4PuddleRightClip">
          <path d="M1150 936C1252 905 1446 901 1552 924C1506 958 1334 979 1170 957C1157 951 1150 944 1150 936Z" />
        </clipPath>
      </defs>

      {/* 夜空与残雨 */}
      <rect width="1600" height="1000" fill="url(#endingE4Sky)" />
      <ellipse cx="1190" cy="360" rx="620" ry="420" fill="url(#endingE4WarmGlow)" />
      <ellipse cx="428" cy="308" rx="510" ry="350" fill="url(#endingE4Clearing)" />
      <g fill="#abd0c7" opacity="0.46">
        <circle cx="96" cy="110" r="1.5" /><circle cx="248" cy="76" r="1.1" /><circle cx="412" cy="164" r="1.3" />
        <circle cx="596" cy="64" r="1.2" /><circle cx="728" cy="124" r="1" /><circle cx="1042" cy="48" r="1.1" />
        <circle cx="1488" cy="74" r="1.2" /><circle cx="312" cy="338" r="1" opacity="0.6" />
      </g>
      <g fill="#3f6572" opacity="0.32" filter="url(#mid-blur)">
        <path d="M-40 188C72 146 202 164 316 138C394 121 470 132 560 162C470 196 346 188 232 212C134 232 40 222 -40 232Z" />
        <path d="M-20 394C68 366 166 378 246 352C310 332 380 352 434 378C348 398 258 398 180 416C92 436 28 420 -20 432Z" />
        <path d="M680 132C770 106 856 112 944 96C1000 86 1054 96 1090 114C1006 132 934 128 858 148C786 166 726 154 680 132Z" />
      </g>
      <g fill="#6c8e95" opacity="0.12" filter="url(#soft-blur)">
        <ellipse cx="366" cy="250" rx="266" ry="18" /><ellipse cx="172" cy="318" rx="200" ry="16" /><ellipse cx="1010" cy="146" rx="242" ry="14" />
      </g>
      <g filter="url(#wash-edge)" opacity="0.58">
        <path d="M40 300C124 270 208 284 286 260C334 246 396 260 432 284C364 304 292 300 218 322C150 340 84 324 40 300Z" fill="#264c5a" />
        <path d="M472 90C526 68 592 80 646 60C680 52 718 62 748 80C694 98 636 92 586 112C542 130 500 114 472 90Z" fill="#325965" />
        <path d="M1358 138C1414 116 1474 124 1520 108C1550 102 1578 110 1600 122V164C1548 156 1516 162 1472 164C1432 162 1392 158 1358 138Z" fill="#8c7863" opacity="0.72" />
        <path d="M1010 154C1078 130 1148 142 1210 124C1274 104 1326 118 1370 132C1298 150 1244 148 1176 166C1112 184 1050 172 1010 154Z" fill="#c2915e" opacity="0.64" />
      </g>
      <g fill="none" stroke="#b6d1ca" strokeLinecap="round">
        {endingE4Rain.map(([x1, y1, x2, y2], i) => (
          <line key={`ending-e4-rain-${i}`} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth={i % 4 === 0 ? 1.45 : 0.95} opacity={i % 3 === 0 ? 0.25 : 0.15} />
        ))}
      </g>
      <g fill="none" stroke="#f3c886" strokeLinecap="round" opacity="0.25">
        <path d="M948 164L937 196M1488 118L1479 145M844 214L835 239" strokeWidth="1.3" />
      </g>

      {/* 对面的新馆：窗与灯，一盏接一盏复述 */}
      <g transform="translate(742 448) skewY(-11.5)" filter="url(#ink-rough)">
        <rect x="-6" y="-12" width="168" height="17" rx="1" fill="#0d232e" stroke="#06151e" strokeWidth="3.2" />
        <rect x="0" y="0" width="156" height="290" fill="url(#endingE4Annex)" stroke="#06151e" strokeWidth="3.6" />
        <path d="M12 0V290M144 0V290M0 92H156M0 170H156" fill="none" stroke="#081c27" strokeWidth="4" opacity="0.65" />
        <g stroke="#061520" strokeWidth="2.2">
          <rect x="20" y="24" width="48" height="56" fill="#142e3b" />
          <rect x="86" y="24" width="48" height="56" fill="url(#endingE4WindowDim)" />
          <rect x="20" y="101" width="48" height="56" fill="url(#endingE4WindowWarm)" />
          <rect x="86" y="101" width="48" height="56" fill="url(#endingE4WindowWarm)" />
          <rect x="20" y="178" width="48" height="56" fill="url(#endingE4WindowDim)" />
          <rect x="86" y="178" width="48" height="56" fill="url(#endingE4WindowBright)" />
        </g>
        <path d="M36 24V80M52 24V80M20 52H68M102 24V80M118 24V80M86 52H134M36 101V157M52 101V157M20 129H68M102 101V157M118 101V157M86 129H134M36 178V234M52 178V234M20 206H68M102 178V234M118 178V234M86 206H134" fill="none" stroke="#5f4d41" strokeWidth="1.3" opacity="0.52" />
        <path d="M26 28V77M92 28V77M26 105V154M92 105V154M26 182V230M92 182V230" fill="none" stroke="#fff0c2" strokeWidth="2.5" opacity="0.24" />
        <path d="M-6 -9H162" fill="none" stroke="#76969a" strokeWidth="1.6" opacity="0.42" />
        <path d="M150 0V290" fill="none" stroke="#61848d" strokeWidth="1.3" opacity="0.24" />
      </g>
      <g transform="translate(886 348) skewY(-10.7)">
        <rect x="-8" y="-17" width="657" height="22" rx="2" fill="#345560" stroke="#071720" strokeWidth="3.6" filter="url(#ink-rough)" />
        <rect x="0" y="0" width="640" height="410" fill="url(#endingE4Facade)" stroke="#06151e" strokeWidth="4.2" filter="url(#ink-rough)" />
        <g style={{ mixBlendMode: "screen" }} filter="url(#soft-blur)" opacity="0.55">
          <ellipse cx="158" cy="68" rx="132" ry="60" fill="#f2bb72" opacity="0.24" />
          <ellipse cx="350" cy="154" rx="190" ry="82" fill="#f3bc73" opacity="0.2" />
          <ellipse cx="498" cy="232" rx="150" ry="86" fill="#e7a260" opacity="0.18" />
        </g>
        <g fill="none" stroke="#081b25" strokeLinecap="round">
          <path d="M14 0V410M608 0V410" strokeWidth="11" opacity="0.7" />
          <path d="M18 4V402M612 4V402" stroke="#658890" strokeWidth="1.4" opacity="0.27" />
          <path d="M0 108H640M0 196H640M0 284H640M0 372H640" strokeWidth="12" opacity="0.48" />
          <path d="M0 104H640M0 192H640M0 280H640M0 368H640" stroke="#4f737e" strokeWidth="1.2" opacity="0.35" />
          <path d="M0 402H640" strokeWidth="9" opacity="0.5" />
        </g>
        {endingE4Windows.map((w, i) => {
          const winFill =
            w.s === "b"
              ? "url(#endingE4WindowBright)"
              : w.s === "w"
                ? "url(#endingE4WindowWarm)"
                : w.s === "d"
                  ? "url(#endingE4WindowDim)"
                  : "#142f3c";
          return (
            <g key={`ending-e4-window-${i}`}>
              <rect x={w.x - 4} y={w.y - 4} width="72" height="79" rx="2" fill="#081b25" stroke="#06131b" strokeWidth="2.3" />
              <rect x={w.x} y={w.y} width="64" height="70" rx="1.5" fill={winFill} stroke="#0b202b" strokeWidth="1.7" />
              {w.s !== "k" && <rect x={w.x} y={w.y} width="64" height="70" rx="1.5" fill="url(#endingE4GlassGrain)" opacity="0.6" />}
              <rect x={w.x + 4} y={w.y + 4} width="12" height="62" fill="#fff4cc" opacity={w.s === "b" ? 0.23 : w.s === "w" ? 0.15 : 0.06} />
              <path
                d={`M${w.x + 21} ${w.y}V${w.y + 70}M${w.x + 43} ${w.y}V${w.y + 70}M${w.x} ${w.y + 25}H${w.x + 64}M${w.x} ${w.y + 49}H${w.x + 64}`}
                fill="none"
                stroke={w.s === "k" ? "#294552" : "#6a5041"}
                strokeWidth="1.5"
                opacity={w.s === "k" ? 0.65 : 0.55}
              />
              <path d={`M${w.x - 6} ${w.y + 75}H${w.x + 70}`} fill="none" stroke="#3c5b63" strokeWidth="3" opacity="0.8" />
              <path d={`M${w.x + 4} ${w.y + 66}V${w.y + 8}`} fill="none" stroke="#fff4d1" strokeWidth="1.4" opacity={w.s === "b" ? 0.48 : w.s === "w" ? 0.25 : 0.08} strokeLinecap="round" />
            </g>
          );
        })}
        <path d="M-6 1H646" fill="none" stroke="#7b9ca1" strokeWidth="2" opacity="0.45" strokeLinecap="round" />
        <path d="M-6 -12H649" fill="none" stroke="#a5bdbb" strokeWidth="1.4" opacity="0.38" />
        <path d="M-2 409H644" fill="none" stroke="#071923" strokeWidth="4" opacity="0.8" />
      </g>
      <g fill="none" stroke="#f6dba6" strokeLinecap="round" opacity="0.19" filter="url(#ink-soft)">
        <path d="M1164 590V594M1166 590V594M1222 574V578M1224 574V578M1318 562V566M1320 562V566M1438 530V534M1440 530V534M1492 512V516M1494 512V516" strokeWidth="1.4" />
      </g>
      <g fill="none" strokeLinecap="round">
        <path d="M750 445Q760 449 766 439M766 439Q790 441 820 428M820 428Q847 431 874 417" stroke="#1a2e35" strokeWidth="2.1" opacity="0.8" />
        <path d="M880 331Q933 343 986 311M986 311Q1040 323 1094 291M1094 291Q1148 303 1202 270M1202 270Q1256 282 1310 250M1310 250Q1364 262 1418 229M1418 229Q1474 241 1530 208" stroke="#182b33" strokeWidth="2.3" opacity="0.88" />
        <path d="M880 329Q933 341 986 309M1094 289Q1148 301 1202 268M1310 248Q1364 260 1418 227" stroke="#b99d73" strokeWidth="1" opacity="0.38" />
      </g>
      <g>
        {endingE4Bulbs.map(([cx, cy, r], i) => (
          <g key={`ending-e4-bulb-${i}`}>
            <circle cx={cx} cy={cy} r={r * 5.2} fill="url(#endingE4BulbHalo)" />
            <circle cx={cx} cy={cy} r={r} fill="#ffe2a2" stroke="#d89350" strokeWidth="1.1" />
            <circle cx={cx - r * 0.25} cy={cy - r * 0.28} r={r * 0.38} fill="#fff6d5" opacity="0.86" />
          </g>
        ))}
      </g>

      {/* 重复的余响：声纹弧线与飘起来的纸页 */}
      <g fill="none" stroke="#efc486" strokeLinecap="round">
        <path d="M902 176A350 330 0 0 1 1568 262" strokeWidth="3" opacity="0.12" />
        <path d="M848 144A440 410 0 0 1 1592 246" strokeWidth="2.3" opacity="0.075" />
        <path d="M964 208A272 258 0 0 1 1498 290" strokeWidth="2" opacity="0.14" />
        <path d="M1008 240A208 196 0 0 1 1438 322" strokeWidth="1.6" opacity="0.12" strokeDasharray="4 10 22 8" />
      </g>
      <g style={{ mixBlendMode: "screen" }}>
        <ellipse cx="1180" cy="384" rx="530" ry="270" fill="#e7ab60" opacity="0.11" filter="url(#soft-blur)" />
      </g>
      <g fill="none" strokeLinecap="round">
        <path d="M286 600C332 562 388 544 438 528M560 450C618 426 660 392 706 362M846 336C892 292 930 264 968 236M1312 164C1354 144 1398 128 1444 122" stroke="#f4d8a0" strokeWidth="1.6" opacity="0.17" strokeDasharray="2 9 16 12" />
      </g>
      <g filter="url(#ink-soft)">
        {endingE4FloatingPages.map((p, i) => {
          const hw = p.w / 2;
          const hh = p.h / 2;
          const shape = `M${-hw} ${-hh + 2}C${-hw / 3} ${-hh - 3} ${hw / 4} ${-hh + 4} ${hw - 2} ${-hh}L${hw} ${-hh + 6}L${hw - 2} ${hh - 4}L${hw - 6} ${hh}C${hw / 4} ${hh + 3} ${-hw / 4} ${hh - 3} ${-hw + 2} ${hh + 1}L${-hw} ${hh - 4}Z`;
          return (
            <g key={`ending-e4-echo-page-${i}`} transform={`translate(${p.x} ${p.y}) rotate(${p.rot})`}>
              <path d={shape} fill="#f2cf8f" opacity={p.o * 0.48} filter="url(#mid-blur)" transform="translate(3 5)" />
              <path d={shape} fill="#f8dca5" fillOpacity={p.o * 0.43} stroke="#ffe2a9" strokeOpacity={Math.min(0.84, p.o + 0.28)} strokeWidth="1.65" />
              <path d={`M${-hw + 9} ${-hh + 16}H${hw - 11}M${-hw + 10} ${-hh + 26}H${hw - 15}M${-hw + 9} ${-hh + 36}H${hw - 17}M${-hw + 10} ${-hh + 46}H${hw - 22}M${-hw + 10} ${hh - 12}H${hw - 13}`} fill="none" stroke="#ffe8b9" strokeWidth="1.1" opacity={Math.min(0.68, p.o + 0.16)} strokeLinecap="round" />
              <path d={`M${hw - 17} ${hh - 3}L${hw - 3} ${hh - 13}L${hw - 2} ${hh - 3}Z`} fill="#fff0c8" opacity={Math.min(0.55, p.o + 0.05)} />
            </g>
          );
        })}
      </g>
      <g fill="#ffdf9f">
        <circle cx="452" cy="458" r="2.4" opacity="0.5" /><circle cx="474" cy="488" r="1.4" opacity="0.34" />
        <circle cx="554" cy="530" r="1.8" opacity="0.4" /><circle cx="692" cy="338" r="2" opacity="0.44" />
        <circle cx="922" cy="190" r="2.2" opacity="0.44" /><circle cx="1060" cy="214" r="1.6" opacity="0.46" />
        <circle cx="1210" cy="122" r="2.3" opacity="0.48" /><circle cx="1378" cy="112" r="1.7" opacity="0.43" />
        <circle cx="1464" cy="386" r="1.9" opacity="0.42" /><circle cx="1334" cy="424" r="1.4" opacity="0.34" />
        <circle cx="808" cy="266" r="1.4" opacity="0.36" /><circle cx="630" cy="390" r="1.3" opacity="0.31" />
        <circle cx="1156" cy="436" r="1.8" opacity="0.35" /><circle cx="1488" cy="176" r="1.5" opacity="0.43" />
      </g>
      <g fill="url(#endingE4WarmGlow)" opacity="0.55" filter="url(#soft-blur)">
        <ellipse cx="1158" cy="636" rx="450" ry="126" />
      </g>
      <ellipse cx="874" cy="678" rx="322" ry="80" fill="#1e454e" opacity="0.5" filter="url(#soft-blur)" />

      {/* 天台地面、积水与石栏底座 */}
      <path d="M0 948L1600 814V1000H0Z" fill="url(#endingE4Floor)" />
      <path d="M0 948L1600 814V1000H0Z" fill="url(#endingE4Concrete)" opacity="0.9" />
      <path d="M0 948L1600 814" fill="none" stroke="#06151f" strokeWidth="5" opacity="0.7" />
      <g fill="none" strokeLinecap="round" filter="url(#ink-soft)">
        <path d="M0 979C270 961 514 950 782 934M842 929C1076 911 1322 886 1600 862" stroke="#061823" strokeWidth="3" opacity="0.62" />
        <path d="M42 997C64 976 104 959 158 942M266 1000C290 978 328 962 378 946M1366 1000C1404 965 1468 933 1534 908M1560 1000C1576 986 1588 974 1600 968" stroke="#051721" strokeWidth="2.5" opacity="0.64" />
        <path d="M104 996C106 979 114 966 128 952M386 998C418 964 458 950 512 940M1408 994C1430 970 1462 948 1500 930" stroke="#64888e" strokeWidth="1.5" opacity="0.24" />
        <path d="M164 930C252 918 344 908 438 902M1000 891C1112 879 1218 868 1328 858" stroke="#7da1a3" strokeWidth="2" opacity="0.22" />
        <path d="M44 966C116 958 180 952 250 946M1250 850C1314 840 1384 832 1450 826M1494 898C1530 891 1564 886 1596 882" stroke="#c1d8cb" strokeWidth="1.7" opacity="0.2" />
        <path d="M1162 899L1178 910L1173 922L1198 934M372 955L390 961L404 975L418 978M796 926L810 918L828 922L844 914" stroke="#061722" strokeWidth="1.8" opacity="0.71" />
        <path d="M1218 892C1272 886 1328 880 1364 874M604 930C654 922 718 918 760 912" stroke="#73969a" strokeWidth="3.2" opacity="0.14" />
      </g>
      <g filter="url(#mid-blur)" opacity="0.28">
        <ellipse cx="1372" cy="917" rx="222" ry="42" fill="#e6ac64" />
        <ellipse cx="454" cy="947" rx="170" ry="24" fill="#6999a0" />
      </g>
      {/* 左洼：天色与飘纸的冷光 */}
      <path d="M208 961C290 944 452 942 550 958C504 978 306 987 208 961Z" fill="#315864" opacity="0.66" />
      <g clipPath="url(#endingE4PuddleLeftClip)">
        <rect x="200" y="938" width="360" height="54" fill="#122f3c" opacity="0.64" />
        <g fill="none" strokeLinecap="round" filter="url(#ink-soft)">
          <path d="M230 960Q328 952 438 957M286 970Q360 963 490 967M244 964Q290 967 330 964" stroke="#a5c8c6" strokeWidth="2.4" opacity="0.36" />
          <path d="M348 951Q393 946 432 951M370 974Q414 970 452 972" stroke="#e8c88f" strokeWidth="2.6" opacity="0.34" />
          <path d="M268 955Q300 950 326 954M438 961L492 958" stroke="#0a2431" strokeWidth="4" opacity="0.43" />
        </g>
        <ellipse cx="380" cy="960" rx="22" ry="3" fill="none" stroke="#bdd8d4" strokeWidth="1.1" opacity="0.36" />
        <ellipse cx="480" cy="968" rx="15" ry="2.2" fill="none" stroke="#a7c9c8" strokeWidth="1" opacity="0.27" />
      </g>
      {/* 右洼：新馆成串的暖灯倒影 */}
      <path d="M1150 936C1252 905 1446 901 1552 924C1506 958 1334 979 1170 957C1157 951 1150 944 1150 936Z" fill="#0b222e" opacity="0.74" />
      <g clipPath="url(#endingE4PuddleRightClip)">
        <ellipse cx="1348" cy="941" rx="186" ry="31" fill="#d59656" opacity="0.34" filter="url(#mid-blur)" />
        <g fill="none" strokeLinecap="round" filter="url(#ink-soft)">
          <g stroke="#ffdc98" opacity="0.42">
            <path d="M1204 941Q1248 934 1296 939M1342 927Q1408 918 1478 926M1396 915Q1436 911 1470 915M1272 920Q1312 915 1346 919M1460 944Q1500 939 1530 943" strokeWidth="4.2" />
            <path d="M1242 953Q1296 945 1356 951M1400 936Q1456 930 1508 935M1328 939Q1364 935 1388 938" strokeWidth="3" opacity="0.74" />
          </g>
          <g stroke="#ffeed0" opacity="0.37">
            <path d="M1360 921V942M1426 912V928M1486 915V934M1302 929V948" strokeWidth="2.6" />
          </g>
          <g stroke="#071c28" opacity="0.46">
            <path d="M1182 939Q1240 923 1280 922M1368 947Q1420 940 1480 943M1330 960Q1392 954 1458 953M1500 954Q1528 952 1548 946" strokeWidth="5" />
            <path d="M1322 917V948M1392 908V939M1454 908V936M1528 916V945" strokeWidth="5.5" />
          </g>
          <g stroke="#e4b876" opacity="0.27">
            <path d="M1184 947Q1262 961 1338 957M1348 965Q1418 959 1468 952M1242 913Q1288 908 1330 910" strokeWidth="2.2" />
          </g>
        </g>
        <g fill="none" stroke="#ffe6b0" strokeWidth="1.2" opacity="0.32">
          <ellipse cx="1384" cy="932" rx="29" ry="4.2" /><ellipse cx="1398" cy="948" rx="18" ry="2.8" />
          <ellipse cx="1280" cy="940" rx="22" ry="3.4" /><ellipse cx="1482" cy="941" rx="17" ry="2.6" />
        </g>
        <path d="M1150 936C1252 905 1446 901 1552 924C1506 958 1334 979 1170 957C1157 951 1150 944 1150 936Z" fill="none" stroke="#779ca1" strokeWidth="1.8" opacity="0.36" />
      </g>
      <g fill="none" stroke="#90b1b3" strokeLinecap="round" opacity="0.28">
        <path d="M265 945Q315 940 360 944M1392 908Q1420 905 1440 908" strokeWidth="1.3" />
        <ellipse cx="1508" cy="938" rx="25" ry="3.5" strokeWidth="1.1" /><ellipse cx="1282" cy="966" rx="14" ry="2.2" strokeWidth="1" />
      </g>

      {/* 石栏底座与青苔 */}
      <g filter="url(#ink-rough)" strokeLinejoin="round">
        <path d="M0 874.6L1600 744.6V814L0 949Z" fill="url(#endingE4Parapet)" stroke="#041019" strokeWidth="3.8" />
        <path d="M0 874.6L1600 744.6V758L0 888.7Z" fill="#3c5d61" opacity="0.78" />
        <path d="M0 949L1600 814" fill="none" stroke="#06151f" strokeWidth="4.5" />
      </g>
      <g fill="none" strokeLinecap="round" filter="url(#ink-soft)">
        <path d="M0 886.7L1600 756" stroke="#a8c3bd" strokeWidth="1.8" opacity="0.32" />
        <path d="M0 912L1600 780" stroke="#061621" strokeWidth="2.1" opacity="0.55" />
        <path d="M92 886V909M242 874V896M394 861V886M558 847V872M738 832V855M916 816V840M1114 799V824M1292 783V808M1472 768V790" stroke="#061621" strokeWidth="2" opacity="0.6" />
        <path d="M60 910C92 899 122 903 140 922L138 933L56 941Z" stroke="none" fill="#3e6b6a" opacity="0.28" filter="url(#wash-edge)" />
        <path d="M1260 828C1318 798 1376 808 1402 840L1394 856L1264 867Z" stroke="none" fill="#396564" opacity="0.34" filter="url(#wash-edge)" />
        <path d="M968 878C1002 865 1032 872 1040 895L1034 906L964 912Z" stroke="none" fill="#386263" opacity="0.3" filter="url(#wash-edge)" />
        <path d="M544 874C560 894 556 921 550 940M736 840C748 859 744 878 736 894M1116 808C1124 829 1118 847 1110 862M1480 770C1488 788 1482 805 1480 820" stroke="#0a202b" strokeWidth="3.4" opacity="0.46" />
        <path d="M200 878C272 873 330 863 392 862M1012 814C1084 806 1158 800 1222 796M1392 784C1452 779 1508 773 1580 765" stroke="#7b9d9e" strokeWidth="1.4" opacity="0.27" />
      </g>

      {/* 铁栏杆：竖条、下梁、上梁与卷花 */}
      <g strokeLinecap="round" fill="none">
        {endingE4Balusters.map((x, i) => {
          const yTop = 746.25 - 0.0805 * x + 3;
          const yBottom = 875 - 0.0815 * x - 4;
          return (
            <g key={`ending-e4-baluster-${i}`}>
              <line x1={x} y1={yTop} x2={x} y2={yBottom} stroke="#04121b" strokeWidth="8" />
              <line x1={x + 1.5} y1={yTop + 7} x2={x + 1.5} y2={yBottom - 8} stroke={x > 1000 ? "#dba66f" : "#749596"} strokeWidth="1.25" opacity="0.24" />
              <line x1={x - 1.2} y1={yTop + 19} x2={x - 1.2} y2={yTop + 65} stroke="#8babad" strokeWidth="1.1" opacity="0.17" />
            </g>
          );
        })}
      </g>
      <g filter="url(#ink-rough)" fill="none" strokeLinecap="round" strokeLinejoin="round">
        <g stroke="#04121b" strokeWidth="4.6">
          <path d="M190 786C210 768 238 772 242 791C245 806 228 815 216 804C208 797 216 786 226 791" />
          <path d="M266 791C286 772 314 779 314 798C314 815 294 819 285 807C279 799 288 790 298 794" />
          <path d="M1114 735C1136 716 1164 720 1168 741C1171 758 1150 767 1138 754C1131 746 1140 735 1152 741" />
          <path d="M1430 710C1450 692 1478 698 1480 716C1481 732 1462 738 1452 727C1446 720 1454 711 1464 715" />
          <path d="M1500 716C1522 699 1548 706 1550 722C1552 737 1534 743 1524 733C1518 726 1526 718 1535 722" />
        </g>
        <g stroke="#6f8f91" strokeWidth="1.25" opacity="0.26">
          <path d="M192 784C212 768 236 772 241 790M1120 732C1140 716 1162 722 1166 739M1432 708C1450 694 1474 698 1479 714" />
        </g>
      </g>
      <g filter="url(#ink-rough)" strokeLinejoin="round">
        <path d="M0 869.5L1600 739.1V750.1L0 880.5Z" fill="#0a1d27" stroke="#041019" strokeWidth="3.4" />
        <path d="M0 871.5L1600 741.1" fill="none" stroke="#739293" strokeWidth="1.4" opacity="0.28" />
        <path d="M0 738.4L1600 609.6V625.3L0 754.1Z" fill="url(#endingE4Rail)" stroke="#041019" strokeWidth="3.6" />
        <path d="M18 741.7L1584 614.7" fill="none" stroke="#a6c1bb" strokeWidth="2.1" opacity="0.36" strokeLinecap="round" />
        <path d="M44 737.5L372 710.7M742 680.3L1092 651.4" fill="none" stroke="#c0d6cd" strokeWidth="1.4" opacity="0.31" strokeLinecap="round" />
        <path d="M1138 650.4L1582 613.9" fill="none" stroke="#f0c281" strokeWidth="1.9" opacity="0.28" strokeLinecap="round" />
      </g>

      {/* 栏杆上排开的纸页：最后一页是名字 */}
      {/* 1. 最左边被雨打湿的小半页 */}
      <g transform="translate(148 698) rotate(-11)" filter="url(#ink-soft)">
        <path d="M-34 -47C-14 -50 10 -47 32 -48L36 -42L34 45C15 48 -9 45 -30 47L-36 41L-34 -40Z" fill="#03111b" opacity="0.5" transform="translate(5 8)" filter="url(#mid-blur)" />
        <path d="M-34 -47C-14 -50 10 -47 32 -48L36 -42L34 45C15 48 -9 45 -30 47L-36 41L-34 -40Z" fill="url(#endingE4PaperCool)" stroke="#27393e" strokeWidth="2.4" />
        <path d="M-34 -47C-14 -50 10 -47 32 -48L36 -42L34 45C15 48 -9 45 -30 47L-36 41L-34 -40Z" fill="url(#paper-fibers)" opacity="0.72" />
        <g fill="none" stroke="#38545d" strokeLinecap="round" opacity="0.6">
          <path d="M-23 -27H5M-23 -15H24M-24 -3H19M-24 9H25M-24 21H12M-24 33H22" strokeWidth="1.35" />
        </g>
        <path d="M14 -34H28V-16H14Z" fill="none" stroke="#9b5148" strokeWidth="1.5" opacity="0.65" />
        <ellipse cx="-4" cy="-29" rx="12" ry="8" fill="none" stroke="#6b4c4b" strokeWidth="1.2" opacity="0.46" />
        <path d="M-27 -41C-12 -43 5 -41 19 -42" fill="none" stroke="#fff3d2" strokeWidth="1.3" opacity="0.5" strokeLinecap="round" />
      </g>
      {/* 2. 借阅卡 */}
      <g transform="translate(248 677) rotate(-6)" filter="url(#ink-soft)">
        <path d="M-49 -61C-20 -65 18 -60 48 -62L52 -56L49 58C20 62 -16 59 -45 61L-52 55Z" fill="#03111b" opacity="0.5" transform="translate(5 8)" filter="url(#mid-blur)" />
        <path d="M-49 -61C-20 -65 18 -60 48 -62L52 -56L49 58C20 62 -16 59 -45 61L-52 55Z" fill="url(#endingE4PaperWarm)" stroke="#403a33" strokeWidth="2.5" />
        <path d="M-49 -61C-20 -65 18 -60 48 -62L52 -56L49 58C20 62 -16 59 -45 61L-52 55Z" fill="url(#paper-fibers)" opacity="0.73" />
        <text x="0" y="-31" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="22" fontWeight="700" letterSpacing="3" fill="#23393e">借阅卡</text>
        <path d="M-39 -20H39" fill="none" stroke="#5c5547" strokeWidth="1.4" />
        <g fontFamily="KaiTi, STKaiti, serif" fontSize="13.5" fill="#445154">
          <text x="-39" y="0">姓名</text><text x="-39" y="22">系别</text><text x="-39" y="44">编号</text>
        </g>
        <g fill="none" stroke="#536166" strokeWidth="1.15" opacity="0.72">
          <path d="M-8 -3H24M-8 19H36M-8 41H11" />
        </g>
        <g transform="rotate(7 28 36)" opacity="0.78">
          <rect x="13" y="24" width="31" height="30" rx="2" fill="#a64c42" fillOpacity="0.04" stroke="#a64c42" strokeWidth="1.6" />
          <text x="28.5" y="38" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="12" fill="#a64c42">旧</text>
          <text x="28.5" y="50" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="12" fill="#a64c42">馆</text>
        </g>
        <path d="M-42 -53C-20 -57 8 -53 32 -55" fill="none" stroke="#fff4d4" strokeWidth="1.5" opacity="0.48" strokeLinecap="round" />
        <path d="M45 42C48 43 50 44 52 46" fill="none" stroke="#8a7a62" strokeWidth="1.3" opacity="0.45" />
      </g>
      {/* 3. 一封没写完的信 */}
      <g transform="translate(352 663) rotate(-4)" filter="url(#ink-soft)">
        <path d="M-53 -69C-22 -73 21 -67 52 -70L56 -63L54 65C22 70 -15 65 -48 68L-55 61Z" fill="#03111b" opacity="0.5" transform="translate(5 8)" filter="url(#mid-blur)" />
        <path d="M-53 -69C-22 -73 21 -67 52 -70L56 -63L54 65C22 70 -15 65 -48 68L-55 61Z" fill="url(#endingE4PaperCool)" stroke="#354247" strokeWidth="2.5" />
        <path d="M-53 -69C-22 -73 21 -67 52 -70L56 -63L54 65C22 70 -15 65 -48 68L-55 61Z" fill="url(#paper-fibers)" opacity="0.74" />
        <g fill="none" stroke="#5c7e8c" strokeWidth="1" opacity="0.32">
          <path d="M-46 -12H50M-46 12H50M-46 36H50M-46 55H50" />
        </g>
        <g fontFamily="KaiTi, STKaiti, serif" fill="#213e4e">
          <text x="-40" y="-37" fontSize="23" fontWeight="700" letterSpacing="2" transform="rotate(-2 -40 -37)">那晚</text>
          <text x="-40" y="-6" fontSize="14.5" transform="rotate(-0.7 -40 -6)">他回了值班室</text>
          <text x="-40" y="17" fontSize="14.5" transform="rotate(0.6 -40 17)">火还没有起来</text>
          <text x="-40" y="40" fontSize="14.5" transform="rotate(-0.5 -40 40)">门是开着的</text>
        </g>
        <path d="M-22 57C-9 49 3 59 14 52C21 48 28 54 37 51" fill="none" stroke="#29495b" strokeWidth="1.6" strokeLinecap="round" opacity="0.74" />
        <path d="M-19 64C-4 60 7 65 19 62" fill="none" stroke="#6c5b5a" strokeWidth="1.1" opacity="0.45" strokeLinecap="round" />
        <path d="M36 -68L53 -67L54 -51Z" fill="#e8e3cb" opacity="0.7" />
        <path d="M37 -66L52 -64" fill="none" stroke="#7a8e92" strokeWidth="1.1" opacity="0.68" />
      </g>
      {/* 4. 值班日志：21:30 以后，三格空着 */}
      <g transform="translate(498 634) rotate(-2)" filter="url(#ink-soft)">
        <path d="M-75 -86C-40 -90 14 -84 73 -88L79 -82L76 83C41 90 -9 84 -72 88L-78 81Z" fill="#03111b" opacity="0.53" transform="translate(6 9)" filter="url(#mid-blur)" />
        <path d="M-75 -86C-40 -90 14 -84 73 -88L79 -82L76 83C41 90 -9 84 -72 88L-78 81Z" fill="url(#endingE4PaperLog)" stroke="#453c32" strokeWidth="2.7" />
        <path d="M-75 -86C-40 -90 14 -84 73 -88L79 -82L76 83C41 90 -9 84 -72 88L-78 81Z" fill="url(#paper-fibers)" opacity="0.78" />
        <ellipse cx="-24" cy="-40" rx="94" ry="72" fill="#fff3cf" opacity="0.22" filter="url(#soft-blur)" />
        <text x="-67" y="-53" fontFamily="KaiTi, STKaiti, serif" fontSize="25" fontWeight="700" letterSpacing="2.6" fill="#21383d">值班日志</text>
        <path d="M-68 -42H68M-68 -38H68" fill="none" stroke="#5e5546" strokeWidth="1.25" />
        <text x="-67" y="-20" fontFamily="KaiTi, STKaiti, serif" fontSize="16" fill="#465254">11月7日</text>
        <text x="68" y="-20" textAnchor="end" fontFamily="KaiTi, STKaiti, serif" fontSize="14" fill="#5e5b4d">夜班</text>
        <path d="M-68 -11H68" fill="none" stroke="#676352" strokeWidth="1.15" />
        <text x="-67" y="23" fontFamily="KaiTi, STKaiti, serif" fontSize="34" fontWeight="700" fill="#1c3339">21:30</text>
        <g fill="#fff3d0" fillOpacity="0.25" stroke="#56645d" strokeWidth="1.55">
          <rect x="17" y="1" width="14" height="19" rx="1.2" />
          <rect x="38" y="1" width="14" height="19" rx="1.2" />
          <rect x="59" y="1" width="14" height="19" rx="1.2" />
        </g>
        <g fill="none" stroke="#77715f" strokeLinecap="round">
          <path d="M-68 36H68M-68 54H68M-68 72H68" strokeWidth="1.15" opacity="0.68" />
          <path d="M-67 74V82" strokeWidth="1" opacity="0.35" />
        </g>
        <path d="M-73 -80C-36 -84 10 -79 67 -83" fill="none" stroke="#fff3d0" strokeWidth="1.5" opacity="0.5" strokeLinecap="round" />
        <path d="M73 -88L79 -82L76 83L70 82Z" fill="#c3a778" opacity="0.35" />
      </g>
      {/* 5. 被红线绕住的名字页 */}
      <g transform="translate(758 627) rotate(-2.5)" filter="url(#ink-soft)">
        <ellipse cx="0" cy="0" rx="68" ry="86" fill="#f4c271" opacity="0.2" filter="url(#soft-blur)" />
        <path d="M-44 -67C-16 -71 16 -66 44 -69L48 -63L45 65C17 69 -12 66 -41 68L-47 62Z" fill="#03111b" opacity="0.52" transform="translate(5 9)" filter="url(#mid-blur)" />
        <path d="M-44 -67C-16 -71 16 -66 44 -69L48 -63L45 65C17 69 -12 66 -41 68L-47 62Z" fill="url(#endingE4PaperName)" stroke="#514235" strokeWidth="2.7" />
        <path d="M-44 -67C-16 -71 16 -66 44 -69L48 -63L45 65C17 69 -12 66 -41 68L-47 62Z" fill="url(#paper-fibers)" opacity="0.76" />
        <path d="M-35 -55H36V54H-36Z" fill="none" stroke="#8b7354" strokeWidth="1.15" opacity="0.55" />
        <text x="0" y="-17" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="36" fontWeight="700" fill="#1a3039">周</text>
        <text x="0" y="20" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="36" fontWeight="700" fill="#1a3039">有</text>
        <text x="3" y="56" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="34" fontWeight="700" fill="#1a3039" transform="rotate(1.2 3 56)">德</text>
        <path d="M-41 -61C-15 -65 12 -61 39 -64" fill="none" stroke="#fff7dc" strokeWidth="1.5" opacity="0.62" strokeLinecap="round" />
        <circle cx="30" cy="45" r="2" fill="#b05a4d" opacity="0.58" />
      </g>
      {/* 6. 折过的小纸页 */}
      <g transform="translate(822 635) rotate(3)" filter="url(#ink-soft)">
        <path d="M-33 -49C-12 -52 12 -48 32 -51L36 -45L34 46C14 50 -10 46 -30 48L-35 42Z" fill="#03111b" opacity="0.48" transform="translate(5 8)" filter="url(#mid-blur)" />
        <path d="M-33 -49C-12 -52 12 -48 32 -51L36 -45L34 46C14 50 -10 46 -30 48L-35 42Z" fill="url(#endingE4PaperCool)" stroke="#334247" strokeWidth="2.4" />
        <path d="M-33 -49C-12 -52 12 -48 32 -51L36 -45L34 46C14 50 -10 46 -30 48L-35 42Z" fill="url(#paper-fibers)" opacity="0.73" />
        <path d="M18 -49L36 -45L34 -28Z" fill="#e8e4ce" opacity="0.68" />
        <path d="M19 -47L34 -42" fill="none" stroke="#768e93" strokeWidth="1" opacity="0.62" />
        <g fontFamily="KaiTi, STKaiti, serif" fontSize="13.8" fill="#274350">
          <text x="-27" y="-17" transform="rotate(-1 -27 -17)">纸会响。</text>
          <text x="-27" y="4" transform="rotate(0.7 -27 4)">灯会亮。</text>
          <text x="-27" y="25" transform="rotate(-0.4 -27 25)">会记得。</text>
        </g>
        <path d="M-25 -31H8" fill="none" stroke="#466371" strokeWidth="1.1" opacity="0.46" />
        <path d="M-17 36C-4 33 4 38 17 36" fill="none" stroke="#4d6470" strokeWidth="1.2" opacity="0.5" strokeLinecap="round" />
      </g>

      {/* 半透明带壳、盘绕的带芯 */}
      <g transform="translate(648 660) rotate(-7)" filter="url(#ink-soft)">
        <rect x="-64" y="-40" width="128" height="83" rx="12" fill="#021019" opacity="0.55" transform="translate(5 9)" filter="url(#mid-blur)" />
        <rect x="-62" y="-41" width="124" height="80" rx="10" fill="#86afab" fillOpacity="0.22" stroke="#c4dad2" strokeWidth="2.6" strokeOpacity="0.8" />
        <rect x="-57" y="-35" width="114" height="68" rx="7" fill="#061722" fillOpacity="0.25" stroke="#a7c4bd" strokeWidth="1.15" opacity="0.75" />
        <rect x="-34" y="-20" width="68" height="36" rx="6" fill="#06151f" fillOpacity="0.56" stroke="#b8d0c8" strokeWidth="1.35" opacity="0.85" />
        <ellipse cx="-23" cy="-1" rx="15" ry="16" fill="#33221f" stroke="#8f6150" strokeWidth="1.35" />
        <ellipse cx="-23" cy="-1" rx="12" ry="13" fill="none" stroke="#bc8d72" strokeWidth="0.95" opacity="0.48" />
        <ellipse cx="-23" cy="-1" rx="9" ry="10" fill="none" stroke="#bc8d72" strokeWidth="0.9" opacity="0.35" />
        <circle cx="-23" cy="-1" r="6" fill="#c6cebc" stroke="#344346" strokeWidth="1.4" />
        <circle cx="-23" cy="-1" r="2.3" fill="#0b1c25" />
        <path d="M-27 -4L-19 2M-19 -4L-27 2" fill="none" stroke="#576969" strokeWidth="0.9" />
        <ellipse cx="23" cy="-1" rx="13.5" ry="14.5" fill="#3b2721" stroke="#936453" strokeWidth="1.3" />
        <ellipse cx="23" cy="-1" rx="10.5" ry="11.5" fill="none" stroke="#bc8d72" strokeWidth="0.9" opacity="0.43" />
        <circle cx="23" cy="-1" r="6" fill="#c6cebc" stroke="#344346" strokeWidth="1.4" />
        <circle cx="23" cy="-1" r="2.3" fill="#0b1c25" />
        <path d="M19 -4L27 2M27 -4L19 2" fill="none" stroke="#576969" strokeWidth="0.9" />
        <path d="M-23 15Q0 25 23 14" fill="none" stroke="#805444" strokeWidth="2.1" opacity="0.85" />
        <rect x="-48" y="23" width="96" height="12" rx="1.6" fill="#dfd0aa" fillOpacity="0.78" stroke="#8b7f67" strokeWidth="0.8" />
        <text x="-40" y="33" fontFamily="KaiTi, STKaiti, serif" fontSize="11" fill="#304449" letterSpacing="1.5">回声</text>
        <path d="M12 29H38M12 32H29" fill="none" stroke="#56686a" strokeWidth="0.85" opacity="0.65" />
        <g fill="#d4e0d2" stroke="#263d44" strokeWidth="0.7">
          <circle cx="-53" cy="-31" r="2.4" /><circle cx="53" cy="-31" r="2.4" />
          <circle cx="-53" cy="30" r="2.4" /><circle cx="53" cy="30" r="2.4" />
        </g>
        <path d="M-55 -34H52" fill="none" stroke="#eff4e5" strokeWidth="1.4" opacity="0.38" strokeLinecap="round" />
        <path d="M-56 34C-20 38 22 38 54 34" fill="none" stroke="#122b35" strokeWidth="1.4" opacity="0.42" strokeLinecap="round" />
        <path d="M-51 -24L-51 14" fill="none" stroke="#e5f0e5" strokeWidth="1.5" opacity="0.22" strokeLinecap="round" />
      </g>
      <g fill="none" strokeLinecap="round" filter="url(#ink-soft)">
        <path d="M704 661C735 672 747 700 724 735C705 715 669 713 651 738C637 758 649 783 674 787C694 790 714 774 710 753C707 737 686 727 671 739C659 748 660 766 674 773C684 778 698 770 696 759C695 751 687 749 682 754" stroke="#03111d" strokeWidth="6.2" opacity="0.33" transform="translate(1.5 3)" />
        <path d="M704 661C735 672 747 700 724 735C705 715 669 713 651 738C637 758 649 783 674 787C694 790 714 774 710 753C707 737 686 727 671 739C659 748 660 766 674 773C684 778 698 770 696 759C695 751 687 749 682 754" stroke="#7a4b38" strokeWidth="4.4" opacity="0.9" />
        <path d="M682 754C708 775 752 765 798 786C817 795 838 790 852 779" stroke="#764835" strokeWidth="3.9" opacity="0.82" />
        <path d="M706 664C733 675 743 699 724 730C706 714 676 712 657 732" stroke="#d9aa84" strokeWidth="1.1" opacity="0.5" strokeDasharray="11 7 5 8" />
        <path d="M650 747C646 765 660 779 677 782C692 785 705 775 706 762" stroke="#d9aa84" strokeWidth="1" opacity="0.43" strokeDasharray="9 7 4 8" />
        <path d="M720 755C735 758 760 761 782 771C804 781 828 786 846 781" stroke="#d9aa84" strokeWidth="0.95" opacity="0.4" strokeDasharray="12 9 5 8" />
      </g>

      {/* 红线：从纸页间穿过，把名字轻轻系在栏杆上 */}
      <g fill="none" strokeLinecap="round" filter="url(#ink-small)">
        <path d="M82 735C108 724 130 717 152 728C188 740 214 724 254 733C288 735 322 722 352 727C388 733 410 716 442 716C466 716 480 707 502 706C528 704 548 696 578 702C600 707 618 680 648 676C675 672 690 648 713 642C735 636 748 616 759 602" stroke="#b95547" strokeWidth="3.6" />
        <path d="M759 602C730 598 712 626 720 660C728 694 757 711 784 699C808 688 819 654 807 623C799 599 777 593 759 602Z" stroke="#c15f50" strokeWidth="3.5" />
        <path d="M807 623C816 649 811 675 794 691C811 688 829 674 846 672C864 669 880 687 899 677C908 672 916 672 926 676" stroke="#bc594a" strokeWidth="3.4" />
        <path d="M84 733C109 723 132 718 152 728C188 740 214 724 254 733C288 735 322 722 352 727" stroke="#eba48e" strokeWidth="1" opacity="0.45" />
        <path d="M797 698C823 685 829 673 846 672" stroke="#eba48e" strokeWidth="1" opacity="0.42" />
        <path d="M789 704C784 738 799 764 779 790C770 802 764 813 769 832" stroke="#b85345" strokeWidth="2.4" opacity="0.82" />
      </g>
      <g fill="#c76354" opacity="0.82">
        <circle cx="646" cy="642" r="2.4" /><circle cx="720" cy="660" r="1.8" /><circle cx="294" cy="685" r="1.7" />
      </g>

      {/* 老周：只画背影，面向对面的灯 */}
      <ellipse cx="1092" cy="947" rx="160" ry="20" fill="#020d16" opacity="0.62" filter="url(#mid-blur)" />
      <g filter="url(#ink-rough)" strokeLinejoin="round">
        <path d="M998 851L1077 856L1073 930L1014 934L1000 907Z" fill="url(#endingE4Pants)" stroke="#04111c" strokeWidth="4" />
        <path d="M1102 855L1184 848L1178 925L1119 934L1108 909Z" fill="url(#endingE4Pants)" stroke="#04111c" strokeWidth="4" />
        <path d="M1015 924L1070 921L1086 940C1084 950 1070 953 1046 954L1004 953C996 949 997 936 1015 924Z" fill="#071925" stroke="#031019" strokeWidth="4" />
        <path d="M1119 922L1176 915L1199 928C1205 940 1199 951 1182 954L1127 955C1116 950 1112 937 1119 922Z" fill="#091c29" stroke="#031019" strokeWidth="4" />
        <path d="M1014 928C1028 935 1046 939 1068 938M1123 926C1138 934 1158 936 1182 934" fill="none" stroke="#66858e" strokeWidth="2.1" opacity="0.4" strokeLinecap="round" />
        <path d="M1178 923C1184 930 1192 934 1200 934" fill="none" stroke="#dca66a" strokeWidth="1.8" opacity="0.49" strokeLinecap="round" />
        <path d="M1015 860L1047 865M1122 863L1162 855" fill="none" stroke="#355866" strokeWidth="1.5" opacity="0.35" strokeLinecap="round" />

        {/* 旧制服外套的背 */}
        <path
          d="M1068 464C1033 474 994 486 964 511C947 533 948 588 955 642L963 701C958 751 949 810 943 870C1005 882 1086 887 1170 879C1190 876 1211 871 1228 863C1217 802 1207 744 1199 690L1194 616C1207 576 1212 526 1191 500C1154 473 1111 466 1068 464Z"
          fill="url(#endingE4Coat)"
          stroke="#05131d"
          strokeWidth="4.4"
        />
        <path d="M1068 464C1033 474 994 486 964 511C947 533 948 588 955 642L963 701C958 751 949 810 943 870C1005 882 1086 887 1170 879C1190 876 1211 871 1228 863C1217 802 1207 744 1199 690L1194 616C1207 576 1212 526 1191 500C1154 473 1111 466 1068 464Z" fill="url(#cross-hatch)" opacity="0.34" />
        <path d="M1056 467C1079 480 1112 478 1139 464L1151 480C1121 495 1073 496 1044 480Z" fill="#0a1f2b" stroke="#05131d" strokeWidth="3.2" />
        <path d="M1050 476C1077 487 1112 485 1145 472" fill="none" stroke="#688896" strokeWidth="1.5" opacity="0.44" strokeLinecap="round" />
        <path d="M973 504L1033 479L1044 489L984 517Z" fill="#102d3a" stroke="#061722" strokeWidth="2.8" />
        <path d="M1138 476L1186 492L1189 504L1142 488Z" fill="#193947" stroke="#061722" strokeWidth="2.8" />
        <path d="M1142 480L1182 494" fill="none" stroke="#e3b172" strokeWidth="1.6" opacity="0.45" strokeLinecap="round" />
        <circle cx="978" cy="510" r="3" fill="#a38e68" stroke="#253b43" strokeWidth="1.2" />
        <circle cx="1182" cy="497" r="3" fill="#b3986e" stroke="#253b43" strokeWidth="1.2" />
        <path d="M1090 500C1085 536 1084 574 1088 612C1092 644 1090 672 1085 701M1088 726C1092 768 1094 814 1089 862C1087 873 1085 880 1083 884" fill="none" stroke="#061724" strokeWidth="2.7" opacity="0.63" />
        <path d="M1095 501C1090 537 1089 573 1093 610C1097 643 1095 672 1090 700" fill="none" stroke="#5a7b85" strokeWidth="1.4" opacity="0.31" strokeLinecap="round" />
        <g fill="none" strokeLinecap="round">
          <path d="M1012 538C1030 578 1024 631 1038 684M1138 548C1150 598 1130 654 1143 686M976 656C1002 675 1032 678 1066 670M1110 668C1142 676 1172 667 1192 648" stroke="#051724" strokeWidth="4.4" opacity="0.48" filter="url(#ink-soft)" />
          <path d="M1038 718C1031 763 1022 806 1012 853M1159 716C1168 769 1177 812 1189 856M1068 730C1070 774 1064 815 1061 862" stroke="#061724" strokeWidth="3.5" opacity="0.4" filter="url(#ink-soft)" />
          <path d="M1018 536C1036 576 1030 629 1043 681M1142 548C1152 592 1138 634 1144 664M1172 699C1182 750 1191 804 1201 848" stroke="#517b88" strokeWidth="1.8" opacity="0.3" />
          <path d="M1167 490C1195 506 1206 535 1208 568" stroke="#e7b577" strokeWidth="2.3" opacity="0.53" />
        </g>
        <path d="M958 681C1020 694 1136 695 1198 678L1202 711C1132 727 1020 725 956 711Z" fill="#0a202c" stroke="#05131c" strokeWidth="3.3" />
        <path d="M962 689C1032 702 1128 702 1194 687" fill="none" stroke="#517482" strokeWidth="1.5" opacity="0.36" strokeLinecap="round" />
        <rect x="1067" y="686" width="45" height="36" rx="4" fill="#7e765f" stroke="#242f31" strokeWidth="3.2" />
        <rect x="1075" y="693" width="29" height="22" rx="2" fill="#102631" stroke="#a59470" strokeWidth="2.1" />
        <path d="M1084 703H1094" fill="none" stroke="#c0ac82" strokeWidth="2.3" strokeLinecap="round" />
        <path d="M1071 689H1108" fill="none" stroke="#d8be8f" strokeWidth="1.3" opacity="0.52" strokeLinecap="round" />
        <path d="M1175 690C1187 686 1195 681 1200 684" fill="none" stroke="#d8a76d" strokeWidth="1.7" opacity="0.45" strokeLinecap="round" />
        <g fill="none" stroke="#061824" strokeLinecap="round">
          <path d="M992 756L1066 760L1060 844C1036 850 1011 848 980 841Z" strokeWidth="3.1" opacity="0.64" />
          <path d="M1112 759L1174 754L1184 833C1160 841 1136 842 1108 838Z" strokeWidth="3.1" opacity="0.64" />
          <path d="M982 760L1065 765L1063 782L984 778ZM1111 763L1173 758L1176 774L1112 779Z" fill="#0d2735" strokeWidth="2.2" />
          <path d="M988 766L1058 770M1118 768L1168 764" stroke="#5b7e89" strokeWidth="1.2" opacity="0.34" />
        </g>
        <path d="M948 864C1016 878 1090 882 1166 875M952 870C1024 883 1094 886 1168 880" fill="none" stroke="#617e84" strokeWidth="1.2" opacity="0.29" strokeLinecap="round" />

        {/* 左手按在栏杆上：微微弯曲的袖子 */}
        <path
          d="M988 501C958 512 934 548 926 591C920 621 923 647 938 658C922 656 908 650 897 656L900 675C916 677 930 688 951 684C977 678 1001 652 1013 620C1026 585 1027 545 1017 519C1010 506 1000 501 988 501Z"
          fill="url(#endingE4SleeveLeft)"
          stroke="#05131d"
          strokeWidth="4"
        />
        <path d="M986 510C960 525 942 557 933 593C928 619 931 642 945 657" fill="none" stroke="#63838d" strokeWidth="1.7" opacity="0.38" strokeLinecap="round" />
        <path d="M979 627C967 634 954 641 943 651M970 648C978 653 988 653 998 649M946 664C959 676 978 675 994 660" fill="none" stroke="#051724" strokeWidth="2.8" opacity="0.58" strokeLinecap="round" filter="url(#ink-soft)" />
        <path d="M898 655L917 660L909 683L891 677Z" fill="#0c2431" stroke="#05131d" strokeWidth="2.7" />
        <path d="M902 660L914 663" fill="none" stroke="#688994" strokeWidth="1.3" opacity="0.4" strokeLinecap="round" />
        <path d="M902 656C886 651 867 654 852 662C845 667 848 676 858 675C873 673 885 672 900 677C901 686 912 690 922 685C931 680 932 669 924 661C918 656 910 655 902 656Z" fill="url(#endingE4Skin)" stroke="#4b3b37" strokeWidth="2.6" />
        <path d="M854 669C867 662 882 661 896 663M863 673C877 668 889 668 902 671M904 679C911 675 920 675 926 674" fill="none" stroke="#765a4d" strokeWidth="1.2" opacity="0.62" strokeLinecap="round" />
        <path d="M857 661C872 655 886 655 898 657" fill="none" stroke="#e4bd9a" strokeWidth="1.5" opacity="0.56" strokeLinecap="round" />

        {/* 右臂自然垂下，半拢在衣兜边 */}
        <path
          d="M1157 475C1189 482 1213 512 1222 552C1233 596 1231 636 1227 678C1224 718 1214 754 1192 782L1156 766C1163 728 1166 693 1166 658C1156 620 1146 578 1146 528C1146 504 1149 487 1157 475Z"
          fill="url(#endingE4SleeveRight)"
          stroke="#05131d"
          strokeWidth="4"
        />
        <path d="M1215 579C1222 619 1218 666 1212 705C1206 738 1198 758 1186 772" fill="none" stroke="#e4b278" strokeWidth="2.4" opacity="0.48" strokeLinecap="round" filter="url(#glow-soft)" />
        <path d="M1190 513C1205 539 1212 563 1215 589M1206 641C1208 676 1201 716 1188 744" fill="none" stroke="#061824" strokeWidth="2.9" opacity="0.55" strokeLinecap="round" filter="url(#ink-soft)" />
        <path d="M1161 747C1170 755 1182 761 1193 765L1184 783L1157 769Z" fill="#0b2230" stroke="#05131d" strokeWidth="2.7" />

        {/* 后颈、灰发与耳 */}
        <path d="M1066 426C1085 435 1111 436 1130 425L1139 474C1122 486 1081 486 1055 472Z" fill="#806a60" stroke="#353639" strokeWidth="2.8" />
        <path d="M1129 433C1136 444 1136 458 1129 469" fill="none" stroke="#d1a782" strokeWidth="2.4" opacity="0.46" strokeLinecap="round" />
        <path d="M1063 429C1084 442 1111 443 1132 431L1136 454C1110 465 1080 461 1058 450Z" fill="#4c676b" stroke="#233b45" strokeWidth="2.2" />
        <g fill="none" strokeLinecap="round">
          <path d="M1067 434C1082 443 1096 445 1112 444M1071 444C1088 454 1108 455 1126 446M1084 436L1090 448M1104 438L1110 452" stroke="#a8bbb1" strokeWidth="1.3" opacity="0.42" />
        </g>
        <path d="M1064 384C1066 357 1082 345 1104 347C1129 350 1138 366 1140 392C1141 417 1125 435 1099 438C1077 438 1061 420 1064 384Z" fill="#405b63" stroke="#102a36" strokeWidth="2.8" />
        <g fill="none" strokeLinecap="round" opacity="0.35">
          <path d="M1074 372C1070 392 1073 411 1083 427M1088 366C1080 388 1084 410 1093 432M1103 366C1096 389 1099 412 1106 433M1118 373C1110 393 1111 413 1118 431M1129 389C1125 404 1125 417 1121 427" stroke="#91aaa7" strokeWidth="1.5" />
          <path d="M1080 363C1075 379 1074 391 1076 405M1112 364C1108 376 1108 388 1110 400" stroke="#c0d0c1" strokeWidth="1.1" opacity="0.6" />
        </g>
        <path d="M1134 397C1146 391 1156 400 1153 414C1151 427 1141 435 1132 427C1139 417 1138 407 1134 397Z" fill="url(#endingE4Skin)" stroke="#51443f" strokeWidth="2.6" />
        <path d="M1141 402C1147 402 1149 409 1146 417C1144 422 1140 423 1138 420" fill="none" stroke="#795c4e" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M1126 389C1136 393 1141 397 1143 404L1135 402L1124 396Z" fill="#8da099" />

        {/* 旧鸭舌帽，帽檐微微偏向对面灯光 */}
        <path
          d="M1048 391C1047 365 1065 343 1100 338C1134 334 1158 348 1166 372C1171 386 1162 399 1148 402C1121 393 1088 395 1059 406C1052 402 1049 397 1048 391Z"
          fill="url(#endingE4Cap)"
          stroke="#05131d"
          strokeWidth="4"
        />
        <path d="M1050 390C1079 394 1121 390 1152 395L1150 410C1120 400 1084 401 1053 411Z" fill="#091e2c" stroke="#04111c" strokeWidth="3.2" />
        <path d="M1148 395C1163 392 1179 399 1188 414C1174 415 1159 411 1142 408Z" fill="#0d2534" stroke="#04111c" strokeWidth="3.2" />
        <path d="M1153 398C1164 397 1174 402 1181 408" fill="none" stroke="#e2b172" strokeWidth="1.7" opacity="0.58" strokeLinecap="round" />
        <path d="M1062 390C1087 384 1119 386 1145 392" fill="none" stroke="#678794" strokeWidth="1.5" opacity="0.4" strokeLinecap="round" />
        <path d="M1071 360C1090 348 1120 348 1141 362M1080 373C1101 363 1127 365 1151 379" fill="none" stroke="#406270" strokeWidth="1.8" opacity="0.39" strokeLinecap="round" />
        <circle cx="1133" cy="398" r="3.2" fill="#b29b71" stroke="#3b403c" strokeWidth="1.2" />
        <path d="M1057 405C1070 396 1085 392 1100 391" fill="none" stroke="#7a9aa5" strokeWidth="1.4" opacity="0.24" strokeLinecap="round" />
      </g>
      {/* 帽檐、肩头与袖侧的暖光描边 */}
      <g fill="none" strokeLinecap="round">
        <path d="M1146 351C1158 360 1166 376 1166 390" stroke="#f4c684" strokeWidth="3" opacity="0.56" filter="url(#glow-soft)" />
        <path d="M1148 351C1159 360 1166 376 1166 390" stroke="#ffe3ad" strokeWidth="1.6" opacity="0.7" />
        <path d="M1171 477C1202 484 1219 514 1228 555C1235 592 1233 631 1231 662" stroke="#f0bd7a" strokeWidth="3.2" opacity="0.45" filter="url(#glow-soft)" />
        <path d="M1171 477C1202 484 1219 514 1228 555C1235 592 1233 631 1231 662" stroke="#ffdf9f" strokeWidth="1.5" opacity="0.55" />
        <path d="M1210 717C1205 743 1196 766 1182 782" stroke="#e7ad6e" strokeWidth="1.8" opacity="0.5" />
        <path d="M1148 401C1140 417 1140 427 1131 433" stroke="#e5b680" strokeWidth="1.6" opacity="0.46" />
        <path d="M1129 441C1122 455 1115 469 1106 474" stroke="#c39a78" strokeWidth="1.4" opacity="0.33" />
      </g>
      {/* 手腕处的红线小结：系住，不再勒紧 */}
      <g fill="none" strokeLinecap="round" filter="url(#ink-small)">
        <path d="M902 675C913 664 926 656 939 660C932 669 919 677 903 679" stroke="#c35c4d" strokeWidth="3.1" />
        <path d="M902 677C917 678 930 681 938 676C929 667 916 667 901 674" stroke="#b95345" strokeWidth="3" />
        <path d="M899 676C879 684 866 692 856 707M904 679C896 694 890 709 895 725" stroke="#bc5749" strokeWidth="2.4" opacity="0.88" />
        <path d="M903 675C911 669 920 663 928 661" stroke="#ea9f88" strokeWidth="0.95" opacity="0.53" />
        <circle cx="901" cy="676" r="3.1" fill="#b95345" stroke="#6e302c" strokeWidth="1" />
      </g>
      <g fill="#bf5a4c" opacity="0.82">
        <circle cx="938" cy="660" r="1.6" /><circle cx="897" cy="722" r="1.4" />
      </g>

      {/* 残雨落在帽檐、栏杆与水洼 */}
      <g fill="none" strokeLinecap="round" filter="url(#ink-soft)">
        <path d="M67 742L62 760M1129 625L1126 639M1522 613L1518 631M360 714L356 730" stroke="#bdcdbb" strokeWidth="1.5" opacity="0.24" />
        <path d="M134 744C116 742 102 750 100 761M1390 638C1410 634 1428 642 1434 654M1486 772C1506 769 1522 777 1530 790" stroke="#f4c987" strokeWidth="1.6" opacity="0.24" />
      </g>
      <g fill="#d4b073" opacity="0.32">
        <circle cx="56" cy="780" r="1.4" /><circle cx="129" cy="772" r="1.2" /><circle cx="690" cy="704" r="1.5" />
        <circle cx="1520" cy="670" r="1.3" /><circle cx="1420" cy="690" r="1.1" /><circle cx="1000" cy="706" r="1.2" />
        <circle cx="920" cy="616" r="1.4" /><circle cx="1028" cy="630" r="1.1" />
      </g>
      <g fill="#a7c6c2" opacity="0.22">
        <circle cx="228" cy="760" r="1.2" /><circle cx="552" cy="738" r="1.1" /><circle cx="866" cy="700" r="1.3" />
        <circle cx="38" cy="700" r="1" /><circle cx="620" cy="572" r="1.2" />
      </g>

      {/* 纸纹、暗角与脚下湿暗 */}
      <rect x="0" y="0" width="1600" height="1000" fill="url(#paper-fibers)" opacity="0.68" pointerEvents="none" />
      <rect x="0" y="0" width="1600" height="1000" fill="url(#vignette)" opacity="0.78" pointerEvents="none" />
      <rect x="0" y="912" width="1600" height="88" fill="url(#bottom-shade)" opacity="0.38" pointerEvents="none" />
    </svg>
  );
}

type EndingE5Side = "L" | "R";

function endingE5DoorPoint(side: EndingE5Side, xa: number, xb: number, u: number, v: number): readonly [number, number] {
  const x = xa + (xb - xa) * u;
  const span = side === "R" ? (x - 1040) / 560 : (560 - x) / 560;
  const yt = 300 - span * 300;
  const yb = 690 + span * 310;
  return [x, yt + (yb - yt) * v];
}

function endingE5DoorPath(side: EndingE5Side, xa: number, xb: number, u0: number, u1: number, v0: number, v1: number): string {
  const a = endingE5DoorPoint(side, xa, xb, u0, v0);
  const b = endingE5DoorPoint(side, xa, xb, u1, v0);
  const c = endingE5DoorPoint(side, xa, xb, u1, v1);
  const d = endingE5DoorPoint(side, xa, xb, u0, v1);
  return `M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}L${c[0].toFixed(1)} ${c[1].toFixed(1)}L${d[0].toFixed(1)} ${d[1].toFixed(1)}Z`;
}

const endingE5RightDoors: ReadonlyArray<readonly [number, number]> = [
  [1056, 1099], [1120, 1184], [1218, 1304], [1350, 1458],
];

const endingE5LeftDoors: ReadonlyArray<readonly [number, number]> = [
  [489, 529], [390, 448], [242, 330],
];

const endingE5StepEdges: readonly number[] = [690, 712, 738, 768, 804, 847, 898, 958, 1028];

function endingE5StairPoint(y: number, u: number): readonly [number, number] {
  const xl = 560 - 1.8064516 * (y - 690);
  const xr = 1040 + 1.8064516 * (y - 690);
  return [xl + (xr - xl) * u, y];
}

function EndingArtE5() {
  return (
    <svg
      className="ending-art-svg"
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      width="100%"
      height="100%"
    >
      <defs>
        <linearGradient id="endingE5BackWall" x1="0" y1="0" x2="0.12" y2="1">
          <stop offset="0" stopColor="#294f68" />
          <stop offset="0.45" stopColor="#1c3c55" />
          <stop offset="1" stopColor="#102a42" />
        </linearGradient>
        <linearGradient id="endingE5LeftWall" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#061320" />
          <stop offset="0.58" stopColor="#0d2338" />
          <stop offset="0.9" stopColor="#183850" />
          <stop offset="1" stopColor="#23485f" />
        </linearGradient>
        <linearGradient id="endingE5RightWall" x1="0" y1="0" x2="1" y2="0.18">
          <stop offset="0" stopColor="#2a536d" />
          <stop offset="0.34" stopColor="#234961" />
          <stop offset="0.68" stopColor="#142f48" />
          <stop offset="1" stopColor="#081a2c" />
        </linearGradient>
        <linearGradient id="endingE5Ceiling" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#030b15" />
          <stop offset="0.58" stopColor="#0d2135" />
          <stop offset="1" stopColor="#1c3a50" />
        </linearGradient>
        <radialGradient id="endingE5LampHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#f4f8ec" stopOpacity="0.96" />
          <stop offset="0.15" stopColor="#d6e9e8" stopOpacity="0.76" />
          <stop offset="0.4" stopColor="#8cb8ca" stopOpacity="0.36" />
          <stop offset="0.72" stopColor="#477995" stopOpacity="0.12" />
          <stop offset="1" stopColor="#224b68" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="endingE5LampCone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e1f1ed" stopOpacity="0.46" />
          <stop offset="0.34" stopColor="#9bc4d2" stopOpacity="0.22" />
          <stop offset="0.7" stopColor="#6597af" stopOpacity="0.085" />
          <stop offset="1" stopColor="#4b7e99" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="endingE5BackLight" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6ea5bc" stopOpacity="0.18" />
          <stop offset="1" stopColor="#0e263e" stopOpacity="0.04" />
        </linearGradient>
        <linearGradient id="endingE5Door" x1="0" y1="0" x2="0.18" y2="1">
          <stop offset="0" stopColor="#234d67" />
          <stop offset="0.36" stopColor="#173b54" />
          <stop offset="0.72" stopColor="#102d48" />
          <stop offset="1" stopColor="#0a2137" />
        </linearGradient>
        <linearGradient id="endingE5StepA" x1="0.2" y1="0" x2="0.65" y2="1">
          <stop offset="0" stopColor="#274f6b" />
          <stop offset="0.42" stopColor="#163650" />
          <stop offset="1" stopColor="#0a2136" />
        </linearGradient>
        <linearGradient id="endingE5StepB" x1="0.2" y1="0" x2="0.65" y2="1">
          <stop offset="0" stopColor="#1d425e" />
          <stop offset="0.46" stopColor="#102e48" />
          <stop offset="1" stopColor="#071a2d" />
        </linearGradient>
        <linearGradient id="endingE5ShadowGrad" gradientUnits="userSpaceOnUse" x1="0" y1="410" x2="0" y2="1020">
          <stop offset="0" stopColor="#01070e" stopOpacity="0.82" />
          <stop offset="0.36" stopColor="#020a13" stopOpacity="0.72" />
          <stop offset="0.72" stopColor="#020a14" stopOpacity="0.53" />
          <stop offset="1" stopColor="#020b15" stopOpacity="0.24" />
        </linearGradient>
        <radialGradient id="endingE5ColdPuddle" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#9ac4d5" stopOpacity="0.4" />
          <stop offset="0.58" stopColor="#53829e" stopOpacity="0.17" />
          <stop offset="1" stopColor="#2d5a79" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="endingE5Bulb" cx="44%" cy="38%" r="65%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.46" stopColor="#f0f6e9" />
          <stop offset="0.82" stopColor="#c2dde3" />
          <stop offset="1" stopColor="#86b0c4" />
        </radialGradient>
        <pattern id="endingE5Plaster" width="91" height="79" patternUnits="userSpaceOnUse">
          <circle cx="9" cy="16" r="1" fill="#9bbdcc" opacity="0.13" />
          <circle cx="43" cy="52" r="0.8" fill="#051423" opacity="0.36" />
          <path d="M24 65l9-3M68 21l8 2M59 72l5-3M79 46l5 1" fill="none" stroke="#82a9bd" strokeWidth="0.9" opacity="0.11" />
        </pattern>
        <pattern id="endingE5Grit" width="47" height="39" patternUnits="userSpaceOnUse">
          <circle cx="7" cy="9" r="1" fill="#a5c9da" opacity="0.16" />
          <circle cx="28" cy="23" r="0.85" fill="#030f1c" opacity="0.42" />
          <path d="M14 31l5-2M35 9l4 2" fill="none" stroke="#93b7c9" strokeWidth="0.8" opacity="0.12" />
        </pattern>
        <pattern id="endingE5Wallpaper" width="52" height="88" patternUnits="userSpaceOnUse">
          <path d="M26 0Q14 22 26 44Q38 66 26 88M0 0V88M52 0V88" fill="none" stroke="#071b2e" strokeWidth="1.1" opacity="0.24" />
          <circle cx="26" cy="22" r="2.4" fill="none" stroke="#628ea5" strokeWidth="0.8" opacity="0.17" />
        </pattern>
      </defs>

      {/* 楼梯间：四壁、天花与向下的透视 */}
      <rect width="1600" height="1000" fill="#061321" />
      <path d="M0 0H1600L1040 300H560Z" fill="url(#endingE5Ceiling)" />
      <path d="M0 0H1600L1040 300H560Z" fill="url(#endingE5Plaster)" opacity="0.6" />
      <g fill="#071828" opacity="0.62" filter="url(#ink-rough)">
        <path d="M124 86H1476L1406 140H194Z" />
        <path d="M332 188H1268L1225 223H375Z" />
      </g>
      <path d="M124 86H1476M194 140H1406M332 188H1268M375 223H1225" fill="none" stroke="#426c83" strokeWidth="1.8" opacity="0.26" strokeLinecap="round" />
      <g fill="none" strokeLinecap="round" opacity="0.65">
        <path d="M0 0L560 300M1600 0L1040 300" stroke="#04111e" strokeWidth="10" />
        <path d="M28 0L564 290M1572 0L1036 290" stroke="#5f8aa1" strokeWidth="1.6" opacity="0.38" />
      </g>

      {/* 尽头那面墙 */}
      <g filter="url(#ink-rough)">
        <rect x="560" y="300" width="480" height="390" fill="url(#endingE5BackWall)" stroke="#04101d" strokeWidth="4.4" />
      </g>
      <rect x="560" y="300" width="480" height="390" fill="url(#endingE5Plaster)" opacity="0.82" />
      <rect x="560" y="300" width="480" height="390" fill="url(#endingE5BackLight)" />
      <path d="M560 576H1040V690H560Z" fill="#112c45" opacity="0.62" />
      <g fill="none" stroke="#061a2d" strokeLinecap="round" filter="url(#ink-soft)">
        <path d="M560 570H1040M560 577H1040" strokeWidth="2.6" opacity="0.68" />
        <path d="M580 604H1020M580 640H1020" strokeWidth="1.5" opacity="0.38" />
        <path d="M740 576V690M824 576V690M908 576V690M992 576V690" strokeWidth="1.6" opacity="0.43" />
      </g>
      <g fill="none" strokeLinecap="round" filter="url(#ink-soft)">
        <path d="M585 322C603 352 593 379 615 405C633 428 624 455 642 478C654 495 647 518 665 543" stroke="#0a2237" strokeWidth="2.2" opacity="0.7" />
        <path d="M606 378L629 369M625 446L648 455M646 512L625 526" stroke="#0a2237" strokeWidth="1.5" opacity="0.65" />
        <path d="M1009 314C996 349 1013 383 992 414C977 438 988 469 969 495" stroke="#709bb1" strokeWidth="1.5" opacity="0.24" />
        <path d="M994 392L977 384M985 451L1000 444" stroke="#709bb1" strokeWidth="1.1" opacity="0.24" />
        <path d="M680 309C674 349 686 388 678 427M898 321C904 355 892 389 898 425M1010 531C994 551 996 569 985 581M602 537C612 549 608 563 619 572" stroke="#0a2238" strokeWidth="4.5" opacity="0.34" />
      </g>
      {/* 尽头偏右，一扇通向更暗处的窄门 */}
      <g filter="url(#ink-rough)" strokeLinejoin="round">
        <path d="M898 690V482L907 470L977 470L988 482V690Z" fill="#071827" stroke="#04101c" strokeWidth="4" />
        <path d="M908 690V486L915 478L970 478L978 486V690Z" fill="#020a13" stroke="#31546c" strokeWidth="2.2" />
      </g>
      <g filter="url(#ink-soft)">
        <path d="M909 690V488L915 480L969 480L977 488V690Z" fill="#061521" />
        <g fill="#3d6883">
          <path d="M913 622H975V630H913ZM913 638H973V646H913ZM913 655H968V664H913ZM913 673H961V682H913Z" opacity="0.21" />
        </g>
        <path d="M918 600H970V610H918Z" fill="#0d263d" opacity="0.65" />
        <path d="M924 578H964V588H924Z" fill="#13334b" opacity="0.48" />
      </g>
      <g fill="#b7d1d8" opacity="0.54">
        <circle cx="947" cy="616" r="1.5" /><circle cx="944" cy="632" r="1.2" /><circle cx="947" cy="650" r="0.9" />
      </g>

      {/* 左墙与右墙 */}
      <g filter="url(#ink-rough)">
        <path d="M0 0L560 300V690L0 1000Z" fill="url(#endingE5LeftWall)" stroke="#030f1c" strokeWidth="4.4" />
        <path d="M1600 0L1040 300V690L1600 1000Z" fill="url(#endingE5RightWall)" stroke="#030f1c" strokeWidth="4.4" />
      </g>
      <path d="M0 0L560 300V690L0 1000Z" fill="url(#endingE5Plaster)" opacity="0.58" />
      <path d="M1600 0L1040 300V690L1600 1000Z" fill="url(#endingE5Plaster)" opacity="0.72" />
      <path d="M0 0L560 300V690L0 1000Z" fill="url(#endingE5Wallpaper)" opacity="0.46" />
      <path d="M1600 0L1040 300V690L1600 1000Z" fill="url(#endingE5Wallpaper)" opacity="0.42" />
      <path d="M560 605L0 780V1000L560 690Z" fill="#061829" opacity="0.58" />
      <path d="M1040 605L1600 780V1000L1040 690Z" fill="#0b2238" opacity="0.58" />
      <g fill="none" strokeLinecap="round" filter="url(#ink-soft)">
        <path d="M560 605L0 780" stroke="#061423" strokeWidth="4" opacity="0.72" />
        <path d="M1040 605L1600 780" stroke="#061423" strokeWidth="4" opacity="0.72" />
        <path d="M559 600L0 774M1041 600L1600 774" stroke="#5c859c" strokeWidth="1.7" opacity="0.33" />
        <path d="M560 612L0 786M1040 612L1600 786" stroke="#3e6881" strokeWidth="1.2" opacity="0.28" />
        <g stroke="#06182a" opacity="0.54" strokeWidth="1.8">
          <path d="M488 630L446 806M378 667L321 842M252 710L186 879M126 751L50 920M1100 630L1142 806M1202 667L1266 842M1324 711L1398 880M1452 753L1536 930" />
        </g>
      </g>
      <path d="M1600 0L1040 300V690L1600 1000Z" fill="url(#cross-hatch)" opacity="0.3" />
      <g fill="none" strokeLinecap="round" filter="url(#ink-soft)">
        <path d="M1168 296C1178 346 1162 385 1178 432C1188 462 1181 494 1196 529" stroke="#071a2e" strokeWidth="2.3" opacity="0.68" />
        <path d="M1178 432C1198 420 1207 421 1222 411M1186 472C1166 485 1150 483 1137 494" stroke="#071a2e" strokeWidth="1.6" opacity="0.65" />
        <path d="M1498 290C1508 341 1490 387 1507 432C1517 464 1508 500 1520 534" stroke="#041524" strokeWidth="2.6" opacity="0.66" />
        <path d="M1507 398C1527 426 1547 429 1562 453M1512 470C1492 490 1485 520 1468 535" stroke="#041524" strokeWidth="1.8" opacity="0.63" />
        <path d="M1296 186C1283 236 1301 274 1289 320M1289 320C1273 333 1258 331 1244 343" stroke="#071a2d" strokeWidth="2" opacity="0.6" />
        <path d="M110 258C138 289 126 327 155 354C171 369 176 396 195 414" stroke="#030f1c" strokeWidth="2.8" opacity="0.78" />
        <path d="M155 354C176 341 195 345 215 331M166 376C144 393 132 414 109 424" stroke="#030f1c" strokeWidth="1.9" opacity="0.72" />
        <path d="M342 422C332 463 348 487 335 521M335 521C319 538 306 542 293 562" stroke="#030f1c" strokeWidth="2.2" opacity="0.72" />
      </g>
      <g filter="url(#wash-edge)" opacity="0.6">
        <path d="M1040 300C1058 360 1043 430 1063 496C1078 544 1062 594 1078 642L1040 664Z" fill="#0b263d" opacity="0.6" />
        <path d="M1600 280C1548 340 1564 403 1542 472C1528 518 1548 569 1528 613L1600 660Z" fill="#061a2c" opacity="0.56" />
        <path d="M560 300C556 362 574 410 563 466C552 516 564 569 556 609L560 650Z" fill="#0b273d" opacity="0.53" />
        <path d="M0 354C35 386 60 423 80 478C98 529 107 572 134 602C90 591 42 563 0 554Z" fill="#061a2b" opacity="0.61" />
        <path d="M0 819C82 790 150 809 203 834C168 865 91 874 0 879Z" fill="#294d64" opacity="0.28" />
        <path d="M1444 852C1496 817 1554 809 1600 825V874C1548 872 1500 881 1452 886Z" fill="#375e76" opacity="0.27" />
      </g>
      <g fill="none" strokeLinecap="round" filter="url(#ink-soft)">
        <path d="M1600 42L1060 331" stroke="#04111f" strokeWidth="13" />
        <path d="M1600 38L1060 327" stroke="#648ca3" strokeWidth="2.1" opacity="0.36" />
        <path d="M1450 117L1457 130M1320 187L1327 200M1180 262L1187 275M1100 304L1107 317" stroke="#071a2b" strokeWidth="4.5" />
      </g>

      {/* 灯光先在背后铺一层冷白 */}
      <g style={{ mixBlendMode: "screen" }}>
        <ellipse cx="800" cy="160" rx="606" ry="510" fill="url(#endingE5LampHalo)" opacity="0.9" />
        <ellipse cx="800" cy="176" rx="238" ry="200" fill="url(#endingE5LampHalo)" opacity="0.7" />
      </g>
      {/* 一排没有门牌的门 */}
      <g>
        {endingE5RightDoors.map(([xa, xb], i) => {
          const knob = endingE5DoorPoint("R", xa, xb, 0.15, 0.575);
          const key = endingE5DoorPoint("R", xa, xb, 0.15, 0.625);
          return (
            <g key={`ending-e5-right-door-${i}`} filter="url(#ink-soft)">
              <path d={endingE5DoorPath("R", xa - 9, xb + 9, 0, 1, 0.20, 0.935)} fill="#315c76" opacity="0.72" stroke="#061321" strokeWidth="3.4" strokeLinejoin="round" />
              <path d={endingE5DoorPath("R", xa, xb, 0, 1, 0.222, 0.925)} fill="url(#endingE5Door)" stroke="#061423" strokeWidth="3.7" strokeLinejoin="round" />
              <path d={endingE5DoorPath("R", xa, xb, 0.09, 0.91, 0.25, 0.9)} fill="none" stroke="#6e98af" strokeWidth="1.6" opacity="0.31" />
              <g fill="#081d31" fillOpacity="0.47" stroke="#061322" strokeWidth="2.2">
                <path d={endingE5DoorPath("R", xa, xb, 0.15, 0.44, 0.325, 0.555)} />
                <path d={endingE5DoorPath("R", xa, xb, 0.56, 0.85, 0.325, 0.555)} />
                <path d={endingE5DoorPath("R", xa, xb, 0.15, 0.44, 0.605, 0.855)} />
                <path d={endingE5DoorPath("R", xa, xb, 0.56, 0.85, 0.605, 0.855)} />
              </g>
              <g fill="none" stroke="#5e8aa1" strokeWidth="1.15" opacity="0.28">
                <path d={endingE5DoorPath("R", xa, xb, 0.17, 0.42, 0.343, 0.538)} />
                <path d={endingE5DoorPath("R", xa, xb, 0.58, 0.83, 0.343, 0.538)} />
                <path d={endingE5DoorPath("R", xa, xb, 0.17, 0.42, 0.623, 0.838)} />
                <path d={endingE5DoorPath("R", xa, xb, 0.58, 0.83, 0.623, 0.838)} />
              </g>
              <path d={endingE5DoorPath("R", xa, xb, 0.335, 0.665, 0.267, 0.314)} fill="#193a52" stroke="#7ba0b3" strokeWidth="1.6" opacity="0.83" />
              <path d={endingE5DoorPath("R", xa, xb, 0.35, 0.65, 0.276, 0.305)} fill="#071b2f" fillOpacity="0.42" stroke="#061425" strokeWidth="1.2" />
              <circle cx={knob[0]} cy={knob[1]} r={i === 3 ? 5.5 : 4.3} fill="#6b8088" stroke="#061421" strokeWidth="1.8" />
              <circle cx={knob[0] - 1} cy={knob[1] - 1} r="1.4" fill="#cbdcda" opacity="0.62" />
              <ellipse cx={key[0]} cy={key[1]} rx="1.5" ry="2.5" fill="#061421" />
              <path d={endingE5DoorPath("R", xa, xb, 0.17, 0.83, 0.887, 0.9)} fill="#436b82" opacity="0.24" />
              <path d={endingE5DoorPath("R", xa, xb, 0.88, 0.9, 0.29, 0.78)} fill="#86afc0" opacity="0.17" />
            </g>
          );
        })}
        {endingE5LeftDoors.map(([xa, xb], i) => {
          const knob = endingE5DoorPoint("L", xa, xb, 0.86, 0.575);
          const key = endingE5DoorPoint("L", xa, xb, 0.86, 0.625);
          return (
            <g key={`ending-e5-left-door-${i}`} filter="url(#ink-soft)">
              <path d={endingE5DoorPath("L", xa - 8, xb + 8, 0, 1, 0.20, 0.935)} fill="#254b65" opacity="0.5" stroke="#04111e" strokeWidth="3.2" strokeLinejoin="round" />
              <path d={endingE5DoorPath("L", xa, xb, 0, 1, 0.222, 0.925)} fill="url(#endingE5Door)" stroke="#04111e" strokeWidth="3.5" strokeLinejoin="round" />
              <path d={endingE5DoorPath("L", xa, xb, 0.09, 0.91, 0.25, 0.9)} fill="none" stroke="#527f98" strokeWidth="1.5" opacity="0.29" />
              <g fill="#06182b" fillOpacity="0.52" stroke="#04101d" strokeWidth="2.1">
                <path d={endingE5DoorPath("L", xa, xb, 0.15, 0.44, 0.325, 0.555)} />
                <path d={endingE5DoorPath("L", xa, xb, 0.56, 0.85, 0.325, 0.555)} />
                <path d={endingE5DoorPath("L", xa, xb, 0.15, 0.44, 0.605, 0.855)} />
                <path d={endingE5DoorPath("L", xa, xb, 0.56, 0.85, 0.605, 0.855)} />
              </g>
              <g fill="none" stroke="#4c7890" strokeWidth="1.1" opacity="0.26">
                <path d={endingE5DoorPath("L", xa, xb, 0.17, 0.42, 0.343, 0.538)} />
                <path d={endingE5DoorPath("L", xa, xb, 0.58, 0.83, 0.343, 0.538)} />
                <path d={endingE5DoorPath("L", xa, xb, 0.17, 0.42, 0.623, 0.838)} />
                <path d={endingE5DoorPath("L", xa, xb, 0.58, 0.83, 0.623, 0.838)} />
              </g>
              <path d={endingE5DoorPath("L", xa, xb, 0.335, 0.665, 0.267, 0.314)} fill="#123048" stroke="#4c7a94" strokeWidth="1.4" opacity="0.72" />
              <path d={endingE5DoorPath("L", xa, xb, 0.35, 0.65, 0.276, 0.305)} fill="#041526" fillOpacity="0.5" stroke="#04101e" strokeWidth="1.1" />
              <circle cx={knob[0]} cy={knob[1]} r="3.7" fill="#506d7b" stroke="#04111e" strokeWidth="1.6" />
              <circle cx={knob[0] - 0.8} cy={knob[1] - 0.8} r="1.1" fill="#a6c1c7" opacity="0.46" />
              <ellipse cx={key[0]} cy={key[1]} rx="1.3" ry="2.2" fill="#04111e" />
              <path d={endingE5DoorPath("L", xa, xb, 0.88, 0.9, 0.29, 0.78)} fill="#7198ad" opacity="0.18" />
            </g>
          );
        })}
      </g>

      {/* 一级一级向下退去的台阶 */}
      <path d="M560 690H1040L1600 1000H0Z" fill="#061522" />
      <g filter="url(#ink-rough)" strokeLinejoin="round">
        {endingE5StepEdges.slice(0, -1).map((yTop, i) => {
          const yBot = endingE5StepEdges[i + 1];
          const a = endingE5StairPoint(yTop, 0);
          const b = endingE5StairPoint(yTop, 1);
          const c = endingE5StairPoint(yBot, 1);
          const d = endingE5StairPoint(yBot, 0);
          const band = `M${a[0].toFixed(1)} ${a[1]}L${b[0].toFixed(1)} ${b[1]}L${c[0].toFixed(1)} ${c[1]}L${d[0].toFixed(1)} ${d[1]}Z`;
          return (
            <g key={`ending-e5-step-${i}`}>
              <path d={band} fill={i % 2 === 0 ? "url(#endingE5StepA)" : "url(#endingE5StepB)"} stroke="#051321" strokeWidth="3.4" />
              <path d={band} fill="url(#endingE5Grit)" opacity="0.62" stroke="none" />
            </g>
          );
        })}
      </g>
      <g fill="none" strokeLinecap="round" filter="url(#ink-soft)">
        {endingE5StepEdges.slice(1, -1).map((y, i) => {
          const left = endingE5StairPoint(y, 0.015);
          const right = endingE5StairPoint(y, 0.985);
          const mid = endingE5StairPoint(y, 0.5);
          return (
            <g key={`ending-e5-nosing-${i}`}>
              <path d={`M${left[0].toFixed(1)} ${y}Q${mid[0].toFixed(1)} ${y + 4 + i} ${right[0].toFixed(1)} ${y}`} stroke="#041222" strokeWidth={5.5 + i * 0.75} opacity="0.67" />
              <path d={`M${left[0].toFixed(1)} ${y - 3}Q${mid[0].toFixed(1)} ${y + 1 + i} ${right[0].toFixed(1)} ${y - 3}`} stroke="#8bb7ca" strokeWidth={1.5 + i * 0.16} opacity={0.25 + i * 0.025} />
              <path d={`M${(left[0] + (right[0] - left[0]) * 0.28).toFixed(1)} ${y - 1}Q${mid[0].toFixed(1)} ${y + i} ${(left[0] + (right[0] - left[0]) * 0.73).toFixed(1)} ${y - 1}`} stroke="#d0e4e9" strokeWidth={1.1 + i * 0.1} opacity={0.2 + i * 0.025} />
            </g>
          );
        })}
        <g stroke="#071b2e" opacity="0.56" strokeWidth="2">
          <path d="M592 746L628 751L646 747M998 773L1014 780L1038 777M558 812L598 820L612 816M930 855L958 849L974 853M294 894L332 901L350 897M1218 911L1248 904L1268 909M112 951L146 959L170 956M1458 953L1488 948L1510 952" />
        </g>
        <g stroke="#a5c8d6" opacity="0.3" strokeWidth="2.1">
          <path d="M722 920Q810 914 892 919M638 874Q736 866 846 871M704 756Q804 751 898 756M726 720Q796 717 870 722M484 941Q544 935 612 939M1020 887Q1118 880 1210 886" />
        </g>
        <path d="M1054 807L1074 814L1084 824L1110 823M602 901L624 912L642 908L664 918M1260 959L1290 953L1310 960M236 966L256 961L270 971" stroke="#03101d" strokeWidth="2.4" opacity="0.64" />
      </g>
      <g filter="url(#wash-edge)" opacity="0.66">
        <path d="M618 926C712 900 845 901 931 920C914 943 832 953 744 948C686 946 642 940 618 926Z" fill="#6f9eb5" opacity="0.24" />
        <path d="M1068 884C1142 869 1252 876 1328 896C1280 917 1164 924 1094 908C1076 903 1066 893 1068 884Z" fill="#7ca7bc" opacity="0.22" />
        <path d="M664 757C728 745 866 748 940 760C902 775 744 778 664 757Z" fill="#7faabd" opacity="0.2" />
        <path d="M302 976C396 953 522 957 590 975C548 996 358 1003 302 976Z" fill="#6c9cb2" opacity="0.22" />
      </g>
      <g fill="none" strokeLinecap="round" filter="url(#ink-soft)">
        <path d="M664 929Q748 914 826 920M714 937Q766 930 808 934M1120 885Q1208 879 1288 892M328 982Q422 968 492 977" stroke="#d1e6ea" strokeWidth="1.6" opacity="0.3" />
        <ellipse cx="782" cy="925" rx="64" ry="7" stroke="#b5d3df" strokeWidth="1.25" opacity="0.3" />
        <ellipse cx="1198" cy="894" rx="35" ry="4" stroke="#a9ccd9" strokeWidth="1" opacity="0.26" />
      </g>

      {/* 从顶灯落下来的冷光锥 */}
      <g style={{ mixBlendMode: "screen" }}>
        <path d="M778 151H822L1320 1034H270Z" fill="url(#endingE5LampCone)" opacity="0.6" filter="url(#mid-blur)" />
        <path d="M788 152H812L1006 940H590Z" fill="url(#endingE5LampCone)" opacity="0.52" filter="url(#soft-blur)" />
        <ellipse cx="800" cy="604" rx="308" ry="208" fill="url(#endingE5ColdPuddle)" opacity="0.36" filter="url(#soft-blur)" />
      </g>
      <g filter="url(#soft-blur)" opacity="0.27">
        <ellipse cx="800" cy="894" rx="284" ry="75" fill="#9ac3d5" />
        <ellipse cx="800" cy="720" rx="230" ry="58" fill="#7fb0c6" />
      </g>

      {/* 被拉得很长的人影：没有脸，没有血，只有影子 */}
      <g fill="url(#endingE5ShadowGrad)" filter="url(#ink-soft)">
        <path d="M769 452C765 429 782 414 803 414C824 414 839 430 837 448L851 456L848 467L833 464C824 476 808 481 794 479C779 475 769 465 769 452Z" />
        <path d="M786 469H830V489H784Z" />
        <path d="M781 477C753 484 729 498 716 523C694 559 678 608 660 666C638 730 612 789 578 825C562 842 541 845 531 831C524 818 535 798 550 776C580 732 603 678 622 618C634 578 658 543 699 572C704 607 716 638 727 664C737 693 744 721 742 750C736 786 710 833 691 868C663 924 614 976 566 1018H716C742 977 770 925 782 879C792 838 797 794 795 753C800 790 810 832 823 879C845 935 868 980 888 1018H952C929 974 902 917 881 862C865 817 854 782 854 750C858 719 874 688 878 657C886 625 887 595 896 572C919 605 942 662 968 718C988 762 1018 800 1056 832C1076 837 1080 851 1067 859C1052 866 1032 850 1012 832C975 791 941 731 916 674C896 628 879 574 885 540C888 528 884 519 879 507C870 492 853 482 830 473C813 473 797 474 781 477Z" />
      </g>
      {/* 影子里比楼梯多出来的一点脚步声 */}
      <g fill="none" stroke="#061727" strokeLinecap="round" opacity="0.34" filter="url(#ink-soft)">
        <path d="M585 826C606 832 622 836 642 842M1068 824C1090 830 1110 838 1128 846M744 910C752 948 764 985 780 1018M842 904C853 950 872 988 890 1015" strokeWidth="4.5" />
      </g>

      {/* 头顶唯一的一盏灯 */}
      <g style={{ mixBlendMode: "screen" }}>
        <ellipse cx="800" cy="181" rx="210" ry="125" fill="url(#endingE5LampHalo)" opacity="0.78" filter="url(#mid-blur)" />
        <ellipse cx="800" cy="160" rx="92" ry="84" fill="url(#endingE5LampHalo)" opacity="0.76" filter="url(#soft-blur)" />
      </g>
      <g filter="url(#ink-rough)" strokeLinejoin="round">
        <ellipse cx="800" cy="5" rx="30" ry="8" fill="#10293e" stroke="#030e1a" strokeWidth="3.6" />
        <path d="M800 2V98" fill="none" stroke="#051421" strokeWidth="5.2" strokeLinecap="round" />
        <path d="M804 5V92" fill="none" stroke="#578097" strokeWidth="1.1" opacity="0.28" strokeLinecap="round" />
        <path d="M785 96H815V113H785Z" fill="#193950" stroke="#04111d" strokeWidth="3.4" />
        <path d="M790 99V111" fill="none" stroke="#7ba5b9" strokeWidth="1.4" opacity="0.37" strokeLinecap="round" />
        <path d="M752 143C757 120 777 108 800 106C823 108 843 120 848 143Z" fill="#14354c" stroke="#030e1a" strokeWidth="4.6" />
        <path d="M759 138C771 120 787 113 800 112C813 113 830 120 842 138" fill="none" stroke="#6f9db3" strokeWidth="2.1" opacity="0.44" strokeLinecap="round" />
        <path d="M765 128C775 118 783 115 790 114" fill="none" stroke="#a7c8d1" strokeWidth="1.4" opacity="0.38" strokeLinecap="round" />
        <ellipse cx="800" cy="143" rx="48" ry="9.8" fill="#2a5068" stroke="#030e1a" strokeWidth="3.8" />
        <ellipse cx="800" cy="144" rx="38" ry="6.4" fill="#d6e9e6" opacity="0.78" />
      </g>
      <ellipse cx="800" cy="157" rx="22" ry="25" fill="url(#endingE5Bulb)" stroke="#6f9db1" strokeWidth="2.1" />
      <path d="M788 156Q800 163 812 156M791 165Q800 160 809 165M800 149V175" fill="none" stroke="#fffdeb" strokeWidth="1.6" opacity="0.68" strokeLinecap="round" />
      <circle cx="800" cy="157" r="9" fill="#ffffff" opacity="0.56" filter="url(#mid-blur)" />
      <g style={{ mixBlendMode: "screen" }}>
        <circle cx="800" cy="156" r="64" fill="url(#endingE5LampHalo)" opacity="0.7" />
      </g>

      {/* 光里的浮尘与极小的声音 */}
      <g fill="#d1e5e5">
        <g opacity="0.28" filter="url(#soft-blur)">
          <circle cx="606" cy="224" r="4.2" /><circle cx="675" cy="312" r="3.6" /><circle cx="932" cy="271" r="4" />
          <circle cx="1010" cy="406" r="4.4" /><circle cx="681" cy="514" r="3.8" /><circle cx="897" cy="582" r="4.6" />
          <circle cx="562" cy="442" r="3.8" /><circle cx="1094" cy="654" r="4.2" />
        </g>
        <g opacity="0.55">
          <circle cx="624" cy="188" r="2.2" /><circle cx="650" cy="226" r="1.4" /><circle cx="712" cy="204" r="1.8" />
          <circle cx="684" cy="294" r="2.4" /><circle cx="748" cy="262" r="1.25" /><circle cx="896" cy="238" r="1.8" />
          <circle cx="948" cy="286" r="2.1" /><circle cx="996" cy="256" r="1.3" /><circle cx="1052" cy="338" r="1.5" />
          <circle cx="606" cy="456" r="1.7" /><circle cx="658" cy="482" r="2.1" /><circle cx="536" cy="520" r="1.4" />
          <circle cx="728" cy="548" r="1.8" /><circle cx="902" cy="514" r="1.3" /><circle cx="1000" cy="576" r="1.9" />
          <circle cx="1060" cy="602" r="1.25" /><circle cx="686" cy="702" r="1.6" /><circle cx="892" cy="668" r="2" />
          <circle cx="1134" cy="710" r="1.5" /><circle cx="472" cy="634" r="1.2" /><circle cx="1208" cy="484" r="1.3" />
          <circle cx="780" cy="364" r="1.15" /><circle cx="874" cy="408" r="1.45" /><circle cx="710" cy="424" r="1.2" />
        </g>
        <g opacity="0.25">
          <circle cx="670" cy="406" r="0.9" /><circle cx="824" cy="452" r="0.8" /><circle cx="1004" cy="470" r="1" />
          <circle cx="558" cy="338" r="0.9" /><circle cx="1158" cy="610" r="1.1" /><circle cx="752" cy="624" r="0.85" />
        </g>
      </g>
      {/* 左上角一线将尽未尽的蛛网 */}
      <g fill="none" stroke="#86adbf" strokeWidth="1.05" opacity="0.21" strokeLinecap="round">
        <path d="M0 16L168 48M0 48L139 82M0 90L108 122M0 137L68 154" />
        <path d="M37 26Q58 42 52 60Q52 74 41 86M76 34Q96 52 88 72Q86 91 73 108M119 43Q134 60 127 80Q123 100 102 119" />
      </g>
      <g filter="url(#ink-soft)" fill="#071725">
        <path d="M74 139C86 135 98 138 108 146C95 151 82 150 74 139Z" opacity="0.62" />
        <path d="M110 94C120 90 130 92 137 99C127 105 117 104 110 94Z" opacity="0.5" />
      </g>

      {/* 左下角，极小的朱砂字 */}
      <g>
        <path d="M38 920C82 902 146 909 183 929C170 961 96 980 44 963Z" fill="#04101c" opacity="0.62" filter="url(#wash-edge)" />
        <g transform="rotate(-3.5 112 948)">
          <text x="65" y="951" fontFamily="KaiTi, STKaiti, serif" fontSize="28" fontWeight="700" letterSpacing="3.5" fill="#bd5b4f">不是他</text>
          <path d="M67 962C88 958 112 961 134 956M147 957L158 954" fill="none" stroke="#a0473f" strokeWidth="2" opacity="0.41" strokeLinecap="round" />
          <circle cx="170" cy="947" r="1.5" fill="#a0473f" opacity="0.45" />
        </g>
      </g>

      {/* 冷雾、纸纹与暗角：把光收紧 */}
      <g filter="url(#soft-blur)" opacity="0.23">
        <ellipse cx="800" cy="972" rx="600" ry="72" fill="#6a9bb3" />
        <ellipse cx="160" cy="902" rx="236" ry="88" fill="#132e47" />
        <ellipse cx="1460" cy="914" rx="226" ry="92" fill="#132e47" />
      </g>
      <rect x="0" y="0" width="1600" height="1000" fill="url(#endingE5Grit)" opacity="0.7" pointerEvents="none" />
      <rect x="0" y="0" width="1600" height="1000" fill="url(#paper-fibers)" opacity="0.66" pointerEvents="none" />
      <rect x="0" y="0" width="1600" height="1000" fill="url(#vignette)" opacity="0.9" pointerEvents="none" />
      <rect x="0" y="932" width="1600" height="68" fill="url(#bottom-shade)" opacity="0.42" pointerEvents="none" />
    </svg>
  );
}

export function EndingArt({ id }: { id: EndingId }) {
  if (id === "E1") return <EndingArtE1 />;
  if (id === "E2") return <EndingArtE2 />;
  if (id === "E3") return <EndingArtE3 />;
  if (id === "E4") return <EndingArtE4 />;
  return <EndingArtE5 />;
}
