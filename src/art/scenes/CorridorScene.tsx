import type { SceneArtProps } from "./types";

const CORRIDOR_LEFT_STILES = [44, 130, 216, 302, 388, 474, 560, 646, 724];

const CORRIDOR_WINDOW_RAIN: Array<[number, number, number, number, number]> = [
  [314, 322, 311, 362, 0.35], [332, 334, 329, 370, 0.24], [352, 342, 349, 390, 0.32],
  [370, 328, 367, 366, 0.25], [402, 334, 399, 380, 0.3], [424, 352, 421, 394, 0.28],
  [446, 350, 443, 390, 0.26], [462, 366, 459, 404, 0.3], [318, 398, 315, 436, 0.24],
  [342, 414, 339, 452, 0.3], [366, 390, 363, 430, 0.25], [406, 406, 403, 450, 0.28],
  [432, 404, 429, 446, 0.3], [458, 420, 455, 466, 0.26], [316, 448, 313, 486, 0.26],
  [338, 464, 335, 502, 0.24], [362, 456, 359, 498, 0.3], [414, 456, 411, 496, 0.27],
  [440, 468, 437, 506, 0.24], [460, 446, 457, 480, 0.25], [328, 376, 325, 410, 0.22],
  [450, 386, 447, 420, 0.22], [396, 446, 393, 482, 0.23],
];

const CORRIDOR_END_RAIN: Array<[number, number, number, number, number]> = [
  [844, 442, 842, 474, 0.34], [862, 428, 860, 458, 0.26], [880, 436, 878, 468, 0.3],
  [922, 430, 920, 462, 0.27], [942, 444, 940, 478, 0.32], [958, 456, 956, 492, 0.24],
  [850, 494, 848, 528, 0.26], [870, 512, 868, 548, 0.3], [916, 506, 914, 540, 0.24],
  [934, 520, 932, 558, 0.3], [954, 502, 952, 534, 0.25], [846, 548, 844, 580, 0.25],
  [882, 560, 880, 590, 0.27], [926, 560, 924, 590, 0.23], [952, 554, 950, 584, 0.26],
];

const CORRIDOR_SCRATCHES = [
  { main: "M 331 598 C 339 618 339 640 347 668", light: "M 333 601 C 340 620 340 636 346 653" },
  { main: "M 365 595 C 374 618 374 642 381 671", light: "M 367 599 C 375 620 375 640 380 656" },
  { main: "M 401 594 C 409 618 411 643 419 668", light: "M 403 598 C 410 618 411 640 417 655" },
  { main: "M 438 591 C 446 614 450 639 456 663", light: "M 440 596 C 447 616 450 637 454 651" },
];

const CORRIDOR_RUNNER_MOTIFS = Array.from({ length: 10 }, (_, i) => {
  const t = (i + 0.55) / 10.5;
  return {
    key: i,
    y: 604 + t * 392,
    cx: 868 - t * 64,
    s: 0.24 + t * 1.12,
  };
});

export function CorridorScene({ phase, flags }: SceneArtProps) {
  const extraDoor = phase >= 2;
  const lit = Boolean(flags.corridor_lit);
  const tookFlashlight = Boolean(flags.took_flashlight);

  return (
    <svg
      className="scene-svg"
      viewBox="0 0 1600 1000"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id="corridorCeiling" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#061316" />
          <stop offset="0.55" stopColor="#10282d" />
          <stop offset="1" stopColor="#1d3b3e" />
        </linearGradient>
        <linearGradient id="corridorLeftWall" x1="0" y1="0" x2="1" y2="0.3">
          <stop offset="0" stopColor="#25494c" />
          <stop offset="0.5" stopColor="#214348" />
          <stop offset="1" stopColor="#17363c" />
        </linearGradient>
        <linearGradient id="corridorRightWall" x1="0" y1="0" x2="1" y2="0.3">
          <stop offset="0" stopColor="#193a3f" />
          <stop offset="0.6" stopColor="#224247" />
          <stop offset="1" stopColor="#1a363b" />
        </linearGradient>
        <linearGradient id="corridorFloor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#244549" />
          <stop offset="0.35" stopColor="#19383c" />
          <stop offset="0.75" stopColor="#102c31" />
          <stop offset="1" stopColor="#0a2025" />
        </linearGradient>
        <linearGradient id="corridorWindowNight" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#699698" />
          <stop offset="0.35" stopColor="#32626b" />
          <stop offset="0.75" stopColor="#173d47" />
          <stop offset="1" stopColor="#0d2833" />
        </linearGradient>
        <linearGradient id="corridorEndNight" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a0c4bf" />
          <stop offset="0.22" stopColor="#6d9998" />
          <stop offset="0.62" stopColor="#37666b" />
          <stop offset="1" stopColor="#1c424b" />
        </linearGradient>
        <linearGradient id="corridorRunner" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#593738" />
          <stop offset="0.5" stopColor="#6f403d" />
          <stop offset="1" stopColor="#482f33" />
        </linearGradient>
        <linearGradient id="corridorJacket" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#23434b" />
          <stop offset="0.5" stopColor="#18353f" />
          <stop offset="1" stopColor="#102831" />
        </linearGradient>
        <linearGradient id="corridorBagGradient" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#8b7b59" />
          <stop offset="0.45" stopColor="#70654a" />
          <stop offset="1" stopColor="#4e4737" />
        </linearGradient>
        <linearGradient id="corridorDoorWood" x1="0" y1="0" x2="1" y2="0.5">
          <stop offset="0" stopColor="#533b30" />
          <stop offset="0.55" stopColor="#44332b" />
          <stop offset="1" stopColor="#2f2c27" />
        </linearGradient>
        <linearGradient id="corridorExtraDoor" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#112b31" />
          <stop offset="0.7" stopColor="#1a3b41" />
          <stop offset="1" stopColor="#21474b" />
        </linearGradient>
        <linearGradient id="corridorDoorSlit" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#a8d4cf" stopOpacity="0.2" />
          <stop offset="0.45" stopColor="#e1f4ed" stopOpacity="0.95" />
          <stop offset="0.75" stopColor="#a9d6d1" stopOpacity="0.8" />
          <stop offset="1" stopColor="#6e9d9d" stopOpacity="0.2" />
        </linearGradient>
        <radialGradient id="corridorLampGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffe7ad" stopOpacity="0.95" />
          <stop offset="0.22" stopColor="#ecb968" stopOpacity="0.55" />
          <stop offset="0.6" stopColor="#d2994b" stopOpacity="0.16" />
          <stop offset="1" stopColor="#d2994b" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="corridorSconceGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#ffe3a3" stopOpacity="0.85" />
          <stop offset="0.45" stopColor="#e6ad5c" stopOpacity="0.34" />
          <stop offset="1" stopColor="#e6ad5c" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="corridorCold" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#c1e0d9" stopOpacity="0.52" />
          <stop offset="0.45" stopColor="#85b5b2" stopOpacity="0.24" />
          <stop offset="1" stopColor="#6e9d9b" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="corridorDoorHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#d8f1eb" stopOpacity="0.6" />
          <stop offset="0.38" stopColor="#8bc3c1" stopOpacity="0.32" />
          <stop offset="1" stopColor="#5f9c9e" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="corridorScratchGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#d3ede8" stopOpacity="0.54" />
          <stop offset="0.48" stopColor="#8fc0be" stopOpacity="0.22" />
          <stop offset="1" stopColor="#8fc0be" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="corridorDoorSpill" x1="0" y1="0" x2="1" y2="0.5">
          <stop offset="0" stopColor="#a7d7d3" stopOpacity="0.46" />
          <stop offset="0.6" stopColor="#78b2b2" stopOpacity="0.2" />
          <stop offset="1" stopColor="#78b2b2" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="corridorLampBeam" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6cc7e" stopOpacity="0.42" />
          <stop offset="0.5" stopColor="#e4aa58" stopOpacity="0.16" />
          <stop offset="1" stopColor="#e4aa58" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="corridorColdBeam" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#b7d8d2" stopOpacity="0.34" />
          <stop offset="0.55" stopColor="#78a9a9" stopOpacity="0.14" />
          <stop offset="1" stopColor="#78a9a9" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="corridorArchiveGlass" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#96bcb2" />
          <stop offset="0.45" stopColor="#517c77" />
          <stop offset="1" stopColor="#23494a" />
        </linearGradient>
        <pattern id="corridorWallpaper" width="56" height="72" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="#9ab5aa" strokeWidth="1.3" opacity="0.12">
            <path d="M 0 0 V 72 M 28 10 Q 38 22 28 34 Q 18 22 28 10 Z M 28 38 Q 38 50 28 62 Q 18 50 28 38 Z" />
            <path d="M 0 36 H 56" opacity="0.6" />
          </g>
        </pattern>
        <clipPath id="corridorLeftClip">
          <path d="M 0 64 L 760 392 L 760 576 L 0 980 Z" />
        </clipPath>
        <clipPath id="corridorRightClip">
          <path d="M 1090 372 L 1600 16 L 1600 1000 L 1090 720 Z" />
        </clipPath>
        <clipPath id="corridorFloorClip">
          <path d="M 0 980 L 760 576 L 1090 720 L 1600 1000 L 0 1000 Z" />
        </clipPath>
        <clipPath id="corridorWindowClip">
          <path d="M 302 300 L 473 333 L 473 517 L 302 538 Z" />
        </clipPath>
        <clipPath id="corridorEndClip">
          <path d="M 830 600 V 452 Q 830 420 899 411 Q 968 420 968 452 V 600 Z" />
        </clipPath>
        <clipPath id="corridorRunnerClip">
          <path d="M 800 582 L 934 592 L 1132 1000 L 476 1000 Z" />
        </clipPath>
        <clipPath id="corridorArchiveClip">
          <rect x="1316" y="436" width="174" height="104" rx="2" />
        </clipPath>
        <clipPath id="corridorPuddleA">
          <path d="M 150 824 C 168 800 246 790 306 802 C 356 812 364 834 332 850 C 288 866 202 860 164 844 Z" />
        </clipPath>
        <clipPath id="corridorPuddleB">
          <path d="M 1110 884 C 1158 856 1250 850 1310 868 C 1348 882 1344 906 1296 922 C 1226 940 1152 930 1116 910 Z" />
        </clipPath>
        <clipPath id="corridorPuddleC">
          <path d="M 22 958 C 44 934 118 932 154 950 C 166 966 132 984 78 984 C 46 982 18 974 22 958 Z" />
        </clipPath>
      </defs>

      <rect width="1600" height="1000" fill="#071619" />

      {/* Far end wall and rain window */}
      <g>
        <path d="M 760 392 L 1090 372 L 1090 720 L 760 576 Z" fill="#27494c" />
        <path d="M 760 392 L 1090 372 L 1090 720 L 760 576 Z" fill="url(#corridorWallpaper)" opacity="0.64" />
        <ellipse cx="900" cy="512" rx="255" ry="262" fill="url(#corridorCold)" opacity="0.94" />
        <g filter="url(#ink-rough)">
          <path d="M 760 514 L 1090 516 L 1090 720 L 760 576 Z" fill="#153336" opacity="0.65" />
          <path d="M 760 518 L 1090 520" fill="none" stroke="#071316" strokeWidth="5" />
          <path d="M 760 522 L 1090 524" fill="none" stroke="#6f9089" strokeWidth="2" opacity="0.44" />
          <path d="M 817 610 V 448 Q 817 406 899 398 Q 981 406 981 448 V 610 Z" fill="#315354" stroke="#071316" strokeWidth="5.5" />
          <path d="M 830 600 V 452 Q 830 420 899 411 Q 968 420 968 452 V 600 Z" fill="url(#corridorEndNight)" stroke="#071316" strokeWidth="4.5" />
          <path d="M 893 412 H 905 V 600 H 893 Z M 830 472 H 968 V 484 H 830 Z M 830 538 H 968 V 549 H 830 Z" fill="#122d33" stroke="#071316" strokeWidth="3.5" />
          <rect x="810" y="598" width="176" height="15" rx="2" fill="#345758" stroke="#071316" strokeWidth="4.5" />
          <path d="M 820 603 H 978" fill="none" stroke="#92aaa0" strokeWidth="2" opacity="0.46" />
          <path d="M 899 398 V 411 M 817 500 H 830 M 968 500 H 981" fill="none" stroke="#071316" strokeWidth="4" />
        </g>
        <g clipPath="url(#corridorEndClip)">
          <path d="M 826 420 H 972 V 480 Q 944 460 918 472 Q 884 450 826 476 Z" fill="#d5e4d8" opacity="0.16" />
          <ellipse cx="943" cy="454" rx="28" ry="25" fill="#e4ebd5" opacity="0.2" />
          <path d="M 824 518 Q 862 490 902 506 Q 940 484 976 498 L 976 610 L 824 610 Z" fill="#1a444e" opacity="0.86" />
          <path d="M 832 520 L 846 498 L 862 506 L 878 486 L 894 502 L 912 492 L 930 502 L 950 482 L 960 496 L 976 490 L 976 532 L 832 532 Z" fill="#12343e" opacity="0.9" />
          <path d="M 850 522 V 488 M 880 522 V 490 M 908 522 V 498 M 940 520 V 490 M 956 520 V 494" stroke="#0c2832" strokeWidth="4" opacity="0.66" />
          <path d="M 838 516 C 852 470 848 444 870 426 M 852 484 Q 836 470 832 450 M 858 458 Q 874 444 886 442" fill="none" stroke="#0d2a34" strokeWidth="5.5" strokeLinecap="round" opacity="0.68" />
          <g stroke="#d1e7df" strokeWidth="2.2" strokeLinecap="round" fill="none">
            {CORRIDOR_END_RAIN.map(([x1, y1, x2, y2, o], i) => (
              <line key={`corridor-er-${i}`} x1={x1} y1={y1} x2={x2} y2={y2} opacity={o} />
            ))}
          </g>
          <path d="M 830 452 Q 838 424 899 411 L 899 424 Q 848 434 840 452 Z" fill="#e4f1e8" opacity="0.16" />
          <rect x="830" y="410" width="140" height="192" fill="url(#paper-fibers)" opacity="0.6" />
        </g>
        <g fill="none" stroke="#0b2024" strokeWidth="2.4" opacity="0.58" filter="url(#ink-soft)">
          <path d="M 780 434 C 788 458 780 486 790 510 M 782 476 Q 794 480 796 492" />
          <path d="M 1020 460 C 1008 492 1018 516 1006 542 M 1012 502 Q 1028 514 1032 530" />
        </g>
      </g>

      {/* Ceiling planes and receding beams */}
      <g>
        <path d="M 0 0 H 1600 V 16 L 1090 372 L 760 392 L 0 64 Z" fill="url(#corridorCeiling)" />
        <path d="M 0 0 H 1600 V 16 L 1090 372 L 760 392 L 0 64 Z" fill="url(#corridorWallpaper)" opacity="0.2" />
        <g filter="url(#ink-rough)">
          <path d="M 547 300 L 1233 272 L 1233 252 L 547 280 Z" fill="#1c393d" stroke="#071316" strokeWidth="4.5" />
          <path d="M 553 285 L 1224 257" fill="none" stroke="#6e8d85" strokeWidth="2" opacity="0.42" />
          <path d="M 319 202 L 1386 166 L 1386 132 L 319 168 Z" fill="#224145" stroke="#071316" strokeWidth="5" />
          <path d="M 324 164 L 1378 128" fill="none" stroke="#709087" strokeWidth="2.2" opacity="0.46" />
          <path d="M 335 183 Q 520 172 690 169 M 920 160 Q 1120 146 1324 142" fill="none" stroke="#0b2226" strokeWidth="2.4" opacity="0.62" />
          <path d="M 107 111 L 1529 66 L 1528 18 L 108 62 Z" fill="#29484a" stroke="#071316" strokeWidth="5.5" />
          <path d="M 114 65 L 1518 22" fill="none" stroke="#739187" strokeWidth="2.4" opacity="0.48" />
          <path d="M 190 73 Q 228 52 278 62 M 560 92 Q 606 68 654 76 M 1124 68 Q 1178 44 1228 50" fill="none" stroke="#0a2226" strokeWidth="2.6" opacity="0.56" />
          <path d="M 0 64 L 760 392 M 1600 16 L 1090 372" fill="none" stroke="#071316" strokeWidth="6" />
          <path d="M 0 58 L 760 380 M 1600 26 L 1100 372" fill="none" stroke="#5e7f7b" strokeWidth="2.2" opacity="0.38" />
        </g>
        <g filter="url(#wash-edge)" opacity="0.68">
          <path d="M 24 14 C 160 24 300 66 428 110 C 420 136 352 142 268 128 C 174 112 62 70 12 52 Z" fill="#38595a" opacity="0.45" />
          <path d="M 1398 34 C 1470 20 1562 18 1600 26 L 1600 64 C 1520 72 1458 68 1428 54 Z" fill="#365756" opacity="0.42" />
          <path d="M 690 278 C 800 286 918 286 1048 272 C 1010 292 870 306 752 318 Z" fill="#41615f" opacity="0.34" />
        </g>
        <g fill="none" stroke="#071316" strokeWidth="2.2" opacity="0.6" filter="url(#ink-soft)">
          <path d="M 470 232 Q 506 246 520 274 M 1262 100 Q 1238 132 1230 164 M 730 114 Q 750 128 754 146" />
        </g>
      </g>

      {/* Left wall: wash, wallpaper, wainscot */}
      <g clipPath="url(#corridorLeftClip)">
        <rect x="0" y="50" width="770" height="940" fill="url(#corridorLeftWall)" />
        <rect x="0" y="50" width="770" height="940" fill="url(#corridorWallpaper)" opacity="0.8" />
        <g filter="url(#wash-edge)" opacity="0.7">
          <path d="M 0 86 C 120 108 220 140 320 186 C 310 250 204 272 92 254 C 44 238 10 216 0 196 Z" fill="#3e6261" opacity="0.38" />
          <path d="M 314 264 C 400 286 498 312 594 344 C 560 380 448 380 362 358 C 310 332 286 300 314 264 Z" fill="#3a5d5c" opacity="0.38" />
          <path d="M 0 500 C 44 478 102 486 136 516 C 122 564 72 592 0 596 Z" fill="#153136" opacity="0.54" />
          <path d="M 548 420 C 606 418 676 430 716 456 C 708 494 650 508 596 494 C 560 474 542 448 548 420 Z" fill="#345858" opacity="0.46" />
        </g>
        <g filter="url(#ink-soft)">
          <g fill="none" stroke="#071519" strokeWidth="2.5" strokeLinecap="round" opacity="0.66">
            <path d="M 516 302 C 508 334 520 358 508 386 C 502 404 506 424 494 442" />
            <path d="M 514 344 Q 536 354 538 374 M 508 386 Q 490 394 486 410" />
            <path d="M 278 128 C 290 156 282 178 296 204" />
            <path d="M 648 388 C 660 414 654 438 668 460 C 676 480 670 498 680 514" />
            <path d="M 670 460 Q 692 466 698 482" />
            <path d="M 86 276 Q 102 302 94 330 M 732 300 Q 748 322 742 348" />
          </g>
          <g fill="none" stroke="#c8b89a" strokeWidth="2.1" strokeLinecap="round" opacity="0.26">
            <path d="M 262 246 C 270 268 264 288 276 310" />
            <path d="M 542 150 C 548 174 542 196 552 218" />
            <path d="M 734 468 C 742 494 736 518 744 540" />
          </g>
          <g fill="#365856" opacity="0.5">
            <path d="M 256 238 C 272 224 292 228 302 246 C 294 262 270 262 256 238 Z" />
            <path d="M 704 330 C 724 316 744 328 744 348 C 728 360 712 350 704 330 Z" />
          </g>
          <g fill="#b2aa8d" opacity="0.52">
            <path d="M 300 250 L 312 244 L 320 260 L 310 266 Z" />
            <path d="M 574 342 L 586 338 L 592 350 L 582 356 Z" />
            <path d="M 206 418 L 216 412 L 224 424 L 214 430 Z" />
            <path d="M 676 534 L 688 532 L 690 546 L 680 550 Z" />
          </g>
        </g>

        {/* cold glow and light plane around the window */}
        <ellipse cx="390" cy="416" rx="272" ry="300" fill="url(#corridorCold)" opacity="0.78" />
        <path d="M 302 540 L 474 520 L 630 820 L 230 880 Z" fill="url(#corridorColdBeam)" opacity="0.6" />

        {/* wainscot with panel stiles following the wall perspective */}
        <g filter="url(#ink-rough)">
          <path d="M 0 646 L 760 514 L 760 576 L 0 980 Z" fill="#153137" stroke="#071316" strokeWidth="5" />
          <path d="M 0 646 L 760 514" fill="none" stroke="#071316" strokeWidth="15" />
          <path d="M 0 642 L 760 510" fill="none" stroke="#4a6b67" strokeWidth="5" />
          <path d="M 0 637 L 760 505" fill="none" stroke="#84a196" strokeWidth="2.2" opacity="0.5" />
          <path d="M 0 664 L 760 526" fill="none" stroke="#071316" strokeWidth="3" opacity="0.8" />
          <path d="M 0 970 L 760 574" fill="none" stroke="#071316" strokeWidth="10" opacity="0.86" />
        </g>
        <g filter="url(#ink-soft)">
          {CORRIDOR_LEFT_STILES.map((x, i) => {
            const railY = 656 - x * (142 / 770);
            const bottomY = 978 - x * (402 / 760);
            return (
              <g key={`corridor-stile-${i}`}>
                <line x1={x} y1={railY} x2={x} y2={bottomY} stroke="#071316" strokeWidth="5.5" />
                <line x1={x - 2.5} y1={railY + 8} x2={x - 2.5} y2={bottomY - 8} stroke="#587874" strokeWidth="2" opacity="0.42" />
                {i < CORRIDOR_LEFT_STILES.length - 1 && (
                  <path
                    d={`M ${x + 17} ${railY + 18 - 17 * (142 / 770)} L ${CORRIDOR_LEFT_STILES[i + 1] - 17} ${railY + 18 - (CORRIDOR_LEFT_STILES[i + 1] - x) * (142 / 770) - 17 * (142 / 770)} L ${CORRIDOR_LEFT_STILES[i + 1] - 17} ${bottomY - 16 - (CORRIDOR_LEFT_STILES[i + 1] - x) * (402 / 760)} L ${x + 17} ${bottomY - 16} Z`}
                    fill="none"
                    stroke="#071316"
                    strokeWidth="3"
                    opacity="0.7"
                  />
                )}
              </g>
            );
          })}
          <g fill="none" stroke="#5a7b75" strokeWidth="1.8" opacity="0.36">
            <path d="M 68 686 Q 84 742 70 802 M 154 640 Q 140 686 158 704 M 250 628 Q 272 688 252 760 M 482 606 Q 464 650 478 708 M 562 578 Q 578 626 564 650 M 614 566 Q 600 602 616 630" />
          </g>
          <g fill="#0e262a" opacity="0.5">
            <path d="M 98 760 C 112 742 132 750 134 768 C 124 784 104 780 98 760 Z" />
            <path d="M 700 554 C 716 542 736 550 738 566 C 724 578 706 572 700 554 Z" />
          </g>
        </g>

        {/* old sash window on the left wall */}
        <g filter="url(#ink-rough)">
          <path d="M 286 282 L 492 320 L 492 530 L 286 554 Z" fill="#2b4b4d" stroke="#071316" strokeWidth="6" />
          <path d="M 294 290 L 482 326 L 482 522 L 294 544 Z" fill="#173539" stroke="#071316" strokeWidth="3.8" />
          <path d="M 302 300 L 473 333 L 473 517 L 302 538 Z" fill="url(#corridorWindowNight)" stroke="#071316" strokeWidth="4.5" />
          <path d="M 380 314 H 392 V 528 H 380 Z M 302 410 L 473 425 L 473 437 L 302 422 Z" fill="#112c31" stroke="#071316" strokeWidth="3.6" />
          <path d="M 383 318 V 526 M 305 415 L 470 429" fill="none" stroke="#6e958f" strokeWidth="2" opacity="0.48" />
          <path d="M 302 300 L 473 333" fill="none" stroke="#b1cbc3" strokeWidth="2.4" opacity="0.42" />
          <path d="M 274 552 L 498 528 L 506 548 L 276 572 Z" fill="#3e5b59" stroke="#071316" strokeWidth="5" />
          <path d="M 276 572 L 506 546 L 504 560 L 280 586 Z" fill="#183338" stroke="#071316" strokeWidth="4.5" />
          <path d="M 282 556 L 494 533" fill="none" stroke="#9ab0a0" strokeWidth="2.2" opacity="0.58" />
          <path d="M 286 374 L 294 372 V 542 L 286 544 Z" fill="#426260" opacity="0.42" />
        </g>
        <g clipPath="url(#corridorWindowClip)">
          <path d="M 300 300 L 474 332 V 390 Q 420 356 366 370 Q 332 374 300 398 Z" fill="#c5ded6" opacity="0.14" />
          <ellipse cx="424" cy="388" rx="32" ry="27" fill="#c1d8cd" opacity="0.16" />
          <path d="M 298 446 Q 340 418 382 432 Q 426 410 478 438 L 478 544 L 298 544 Z" fill="#1b3f48" opacity="0.86" />
          <path d="M 312 450 L 328 428 L 344 434 L 362 414 L 380 430 L 400 422 L 418 430 L 440 410 L 452 424 L 472 420 L 472 458 L 312 458 Z" fill="#102e38" opacity="0.9" />
          <path d="M 334 456 V 424 M 366 456 V 424 M 400 456 V 428 M 426 456 V 418 M 448 456 V 420" stroke="#0b2630" strokeWidth="4" opacity="0.66" />
          <path d="M 358 440 C 366 384 344 366 362 330 M 366 410 Q 342 390 334 368 M 360 368 Q 390 348 402 320" fill="none" stroke="#0b2731" strokeWidth="6" strokeLinecap="round" opacity="0.72" />
          <g stroke="#d0e8e1" strokeWidth="2.2" strokeLinecap="round" fill="none">
            {CORRIDOR_WINDOW_RAIN.map(([x1, y1, x2, y2, o], i) => (
              <line key={`corridor-wr-${i}`} x1={x1} y1={y1} x2={x2} y2={y2} opacity={o} />
            ))}
          </g>
          <path d="M 302 300 L 400 318 L 302 382 Z" fill="#e5f4ec" opacity="0.1" />
          <path d="M 390 333 L 473 348 L 473 382 L 390 357 Z" fill="#dcece2" opacity="0.08" />
          <rect x="302" y="300" width="172" height="240" fill="url(#paper-fibers)" opacity="0.62" />
        </g>
        <g fill="none" strokeLinecap="round" filter="url(#ink-soft)">
          <path d="M 316 560 Q 314 586 320 610 M 358 556 Q 362 586 356 628 M 420 550 Q 418 574 424 598 M 464 546 Q 468 568 462 594" stroke="#9fc2ba" strokeWidth="2.4" opacity="0.4" />
          <path d="M 332 588 C 340 610 332 628 338 648 M 390 574 Q 384 600 392 618" stroke="#071316" strokeWidth="2.8" opacity="0.58" />
        </g>
        <g fill="#37605b" opacity="0.58">
          <path d="M 512 484 C 538 464 564 478 570 508 C 546 524 522 514 512 484 Z" />
          <path d="M 590 472 C 614 454 644 470 650 502 C 628 518 600 506 590 472 Z" />
        </g>

        {/* window sill flashlight (hidden after the player takes it) */}
        {!tookFlashlight ? (
          <g>
            <g transform="translate(389 527) rotate(-6)" filter="url(#ink-soft)">
              <ellipse cx="2" cy="15" rx="71" ry="8" fill="#071316" opacity="0.56" />
              <path d="M -66 -6 H -74 V 6 H -66" fill="none" stroke="#071316" strokeWidth="5" />
              <rect x="-66" y="-11" width="88" height="24" rx="7" fill="#56716d" stroke="#071316" strokeWidth="4.2" />
              <path d="M -58 -7 H 14" fill="none" stroke="#a8c1b7" strokeWidth="2.6" opacity="0.6" />
              <path d="M -56 8 H 12" fill="none" stroke="#1c3a3c" strokeWidth="2.6" opacity="0.8" />
              <rect x="-48" y="-13" width="10" height="27" rx="2" fill="#355653" stroke="#071316" strokeWidth="2.8" />
              <rect x="-13" y="-14" width="13" height="29" rx="2" fill="#8c744f" stroke="#071316" strokeWidth="2.8" />
              <path d="M -42 -6 V 6 M -35 -5 V 5 M -28 -4 V 4" stroke="#071316" strokeWidth="2" opacity="0.58" />
              <path d="M 15 -16 L 41 -21 Q 48 -20 48 -14 V 17 Q 48 23 41 23 L 15 18 Z" fill="#65817c" stroke="#071316" strokeWidth="4.2" />
              <path d="M 23 -14 L 27 19 M 31 -16 L 35 21 M 39 -18 L 42 22" fill="none" stroke="#243f3f" strokeWidth="2.2" opacity="0.7" />
              <ellipse cx="48" cy="1" rx="9" ry="21" fill="#9bbab3" stroke="#071316" strokeWidth="4" />
              <ellipse cx="49" cy="1" rx="5.2" ry="15" fill="#c3d9d0" opacity="0.55" />
              <path d="M 46 -11 Q 53 -2 48 8" fill="none" stroke="#f0f5e4" strokeWidth="2.4" strokeLinecap="round" opacity="0.72" />
              <rect x="-4" y="-15" width="15" height="8" rx="3" fill="#1c3335" stroke="#071316" strokeWidth="2.4" />
              <path d="M -52 9 Q -40 16 -26 11 M 21 17 Q 31 23 40 18" fill="none" stroke="#7f4038" strokeWidth="3" opacity="0.6" strokeLinecap="round" />
              <circle cx="-60" cy="0" r="2.4" fill="#c8a568" opacity="0.8" />
            </g>
            <path d="M 434 497 C 444 490 455 498 448 506 C 444 511 451 516 458 513" fill="none" stroke="#b6c7b8" strokeWidth="2" strokeLinecap="round" opacity="0.52" />
          </g>
        ) : (
          <g opacity="0.42">
            <ellipse cx="381" cy="552" rx="59" ry="8" fill="none" stroke="#193539" strokeWidth="2.6" strokeDasharray="5 6" transform="rotate(-6 381 552)" />
          </g>
        )}

        {/* four fresh gouges on the wainscot */}
        <g filter="url(#ink-soft)">
          <path d="M 311 600 L 327 589 L 343 593 L 354 585 L 371 591 L 386 584 L 404 588 L 420 582 L 438 586 L 456 581 L 472 590 L 484 606 L 478 624 L 486 641 L 472 659 L 459 673 L 443 677 L 425 682 L 403 677 L 382 683 L 359 677 L 338 676 L 321 663 L 314 645 L 307 627 L 315 612 Z" fill="#0e282e" opacity="0.74" />
          <path d="M 309 600 L 327 587 L 343 592 L 354 584 L 372 589 L 386 582 L 404 586 L 420 580 L 439 584 L 456 579 L 474 588 L 486 606 L 480 625 M 487 642 L 473 661 L 460 676 L 442 680 L 425 686 M 403 680 L 382 686 L 359 680 L 338 680 L 318 665 L 311 646 L 304 626" fill="none" stroke="#a7bba9" strokeWidth="2.6" strokeLinecap="round" opacity="0.54" />
          <path d="M 337 594 L 344 605 L 339 613 L 350 631 L 344 641 L 351 661 L 341 666 L 336 644 L 341 632 L 331 615 L 337 604 Z M 371 592 L 379 604 L 375 615 L 384 636 L 379 646 L 385 666 L 376 670 L 371 646 L 377 636 L 367 616 L 373 604 Z M 406 591 L 414 604 L 410 615 L 419 638 L 414 648 L 422 664 L 412 668 L 406 648 L 413 638 L 402 616 L 409 603 Z M 442 588 L 451 603 L 447 614 L 456 635 L 451 645 L 459 659 L 449 663 L 442 644 L 449 634 L 439 614 L 447 603 Z" fill="#bea77e" opacity="0.58" />
          {CORRIDOR_SCRATCHES.map((s, i) => (
            <g key={`corridor-scratch-${i}`}>
              <path d={s.main} fill="none" stroke="#071316" strokeWidth={i === 3 ? 10 : 8} strokeLinecap="round" />
              <path d={s.light} fill="none" stroke="#c5ad82" strokeWidth="3.6" strokeLinecap="round" opacity="0.94" />
              <path d={s.main} fill="none" stroke="#6b4d3d" strokeWidth="2" strokeLinecap="round" strokeDasharray="9 5 16 4" opacity="0.76" transform="translate(2.1 0.5)" />
              <path d={`M ${324 + i * 35} ${607 + (i % 2) * 2} l -12 -6 M ${332 + i * 35} ${636 - (i % 2) * 3} l 11 5 M ${345 + i * 35} ${665 - (i % 2) * 2} l -10 8`} fill="none" stroke="#d2bc95" strokeWidth="1.7" strokeLinecap="round" opacity="0.74" />
            </g>
          ))}
          <path d="M 450 620 Q 451 638 454 649" fill="none" stroke="#c6e0da" strokeWidth="2.6" strokeLinecap="round" opacity="0.74" />
          <path d="M 454 651 Q 456 661 454 668" fill="none" stroke="#8db8b4" strokeWidth="3.2" strokeLinecap="round" opacity="0.7" />
          <ellipse cx="456" cy="674" rx="7" ry="3.2" fill="#a2c7c2" opacity="0.48" />
          <g fill="#071316" opacity="0.72">
            <circle cx="326" cy="674" r="2" /><circle cx="364" cy="680" r="1.5" /><circle cx="402" cy="679" r="2" /><circle cx="446" cy="674" r="1.6" />
          </g>
          <g fill="#bca478" opacity="0.6">
            <path d="M 334 674 l 6 -3 l 3 4 l -6 3 Z" /><path d="M 386 681 l 5 -2 l 2 3 l -6 3 Z" />
            <path d="M 434 676 l 7 -2 l 1 3 l -7 2 Z" /><path d="M 475 660 l 5 -2 l 2 4 l -6 2 Z" />
          </g>
        </g>
        {lit && (
          <g>
            <ellipse cx="395" cy="630" rx="164" ry="108" fill="url(#corridorScratchGlow)" opacity="0.92" />
            <path d="M 296 566 L 472 540 L 520 714 L 312 730 Z" fill="url(#corridorDoorSpill)" opacity="0.3" />
            <g fill="none" strokeLinecap="round" filter="url(#ink-soft)">
              <path d="M 332 600 C 339 620 339 639 347 665 M 366 597 C 375 619 375 641 381 668 M 402 596 C 410 617 412 640 419 665 M 439 593 C 447 614 451 636 456 660" stroke="#d5ece7" strokeWidth="2.1" opacity="0.62" />
              <path d="M 324 603 Q 335 583 352 586 M 434 596 Q 444 580 460 592 M 360 671 Q 388 682 422 675" stroke="#d6ebe4" strokeWidth="2.2" opacity="0.5" />
              <circle cx="332" cy="603" r="3" fill="#e0f2eb" opacity="0.72" /><circle cx="443" cy="592" r="2.6" fill="#d8ece6" opacity="0.7" />
              <circle cx="381" cy="673" r="2.4" fill="#cbe2dc" opacity="0.62" />
            </g>
          </g>
        )}

        {/* Either the plain damp wall or the extra narrow door */}
        {!extraDoor ? (
          <g>
            <g filter="url(#ink-soft)">
              <path d="M 66 588 C 94 552 152 548 190 572 C 220 604 218 662 184 712 C 154 742 98 732 72 682 C 56 648 58 612 66 588 Z" fill="#345858" opacity="0.62" />
              <path d="M 80 590 Q 112 566 152 572 Q 182 588 196 618 Q 196 662 172 692 Q 130 716 96 696 Q 72 654 80 590 Z" fill="#3d6361" opacity="0.35" />
              <path d="M 82 610 Q 122 594 166 604 M 76 642 Q 120 626 182 640 M 86 676 Q 126 656 170 674 M 98 704 Q 132 688 160 696" fill="none" stroke="#17373b" strokeWidth="2.2" opacity="0.52" />
              <path d="M 148 576 C 158 600 146 624 160 644 C 168 658 162 676 176 692 M 158 628 Q 180 632 190 648" fill="none" stroke="#0a2125" strokeWidth="2.5" strokeLinecap="round" opacity="0.72" />
              <g transform="rotate(-2.4 126 380)">
                <rect x="88" y="320" width="78" height="118" fill="#cab58f" stroke="#4e4637" strokeWidth="2.8" opacity="0.95" />
                <path d="M 166 320 L 148 344 L 166 354 Z M 88 438 L 110 438 L 100 422 Z" fill="#a99269" stroke="#4e4637" strokeWidth="1.8" />
                <path d="M 104 343 H 152 M 104 357 H 146 M 104 371 H 154 M 104 385 H 132 M 104 399 H 148 M 104 413 H 140" fill="none" stroke="#695840" strokeWidth="1.8" opacity="0.7" strokeLinecap="round" />
                <circle cx="144" cy="411" r="12" fill="none" stroke="#a54e43" strokeWidth="2.8" opacity="0.72" />
              </g>
              <circle cx="93" cy="324" r="3.6" fill="#b2925f" stroke="#071316" strokeWidth="1.8" />
              <circle cx="158" cy="318" r="3.6" fill="#b2925f" stroke="#071316" strokeWidth="1.8" />
              <path d="M 208 268 Q 204 320 214 368 Q 222 406 212 446" fill="none" stroke="#17383b" strokeWidth="6" opacity="0.4" strokeLinecap="round" />
            </g>
          </g>
        ) : (
          <g>
            <ellipse cx="152" cy="504" rx="248" ry="350" fill="url(#corridorDoorHalo)" opacity="0.8" />
            <g filter="url(#ink-rough)">
              <path d="M 28 796 L 34 244 L 270 288 L 266 754 Z" fill="#071417" opacity="0.6" transform="translate(8 10)" />
              <path d="M 28 796 L 34 244 L 270 288 L 266 754 Z" fill="#1b3639" stroke="#071316" strokeWidth="6" />
              <path d="M 42 778 L 46 260 L 256 300 L 252 740 Z" fill="#0a1e23" stroke="#071316" strokeWidth="4.5" />
              <path d="M 55 756 L 59 280 L 242 314 L 239 723 Z" fill="url(#corridorExtraDoor)" stroke="#071316" strokeWidth="4.5" />
              <path d="M 80 278 L 78 752 M 104 283 L 102 749 M 128 288 L 126 744 M 152 292 L 150 741 M 176 297 L 174 736 M 200 302 L 198 733 M 222 307 L 220 728" fill="none" stroke="#071316" strokeWidth="3.2" opacity="0.78" />
              <path d="M 62 281 L 60 752 M 86 283 L 84 749 M 134 289 L 132 744 M 182 299 L 180 735 M 208 304 L 206 731" fill="none" stroke="#537773" strokeWidth="1.8" opacity="0.32" />
              <path d="M 58 438 L 241 452 L 240 468 L 58 453 Z M 56 584 L 239 580 L 239 596 L 56 600 Z" fill="#122f35" stroke="#071316" strokeWidth="4" />
              <path d="M 62 445 Q 142 448 232 457 M 62 590 Q 142 586 232 586" fill="none" stroke="#547874" strokeWidth="1.8" opacity="0.36" />
              <path d="M 76 342 L 172 358 L 171 410 L 76 394 Z M 76 484 L 174 492 L 173 566 L 75 558 Z M 74 624 L 178 620 L 177 694 L 73 700 Z" fill="none" stroke="#0a2025" strokeWidth="3.6" opacity="0.74" />
              <g fill="none" stroke="#6d8e87" strokeWidth="2" opacity="0.34">
                <path d="M 70 320 Q 130 306 232 326 M 62 378 Q 104 374 150 380 M 180 392 Q 204 398 234 396" />
                <path d="M 62 520 Q 100 512 136 520 M 184 528 Q 208 534 232 528 M 60 666 Q 96 656 134 660 M 58 724 Q 112 700 182 712" />
              </g>
              <g fill="#0b2226" stroke="#071316" strokeWidth="3">
                <path d="M 54 346 L 84 352 L 82 368 L 54 362 Z M 52 500 L 84 504 L 82 520 L 52 516 Z M 50 648 L 80 650 L 78 668 L 50 666 Z" />
                <circle cx="66" cy="356" r="2.8" fill="#7a9288" /><circle cx="65" cy="510" r="2.8" fill="#7a9288" /><circle cx="63" cy="657" r="2.8" fill="#7a9288" />
              </g>
              <path d="M 218 536 Q 232 536 234 552 L 233 576 Q 230 588 218 584 Q 208 578 210 558 Q 211 542 218 536 Z" fill="#a68654" stroke="#071316" strokeWidth="3.5" />
              <circle cx="223" cy="558" r="9" fill="#c4a46b" stroke="#071316" strokeWidth="3.2" />
              <path d="M 217 558 Q 224 551 230 559" fill="none" stroke="#ffe2a1" strokeWidth="2" opacity="0.6" />
              <path d="M 222 569 V 579" fill="none" stroke="#071316" strokeWidth="3" strokeLinecap="round" />
              <path d="M 228 584 L 225 718 L 237 722 L 242 316 L 234 321 Z" fill="#0a1e23" />
              <path d="M 231 586 L 228 716 L 235 720 L 241 318 L 235 322 Z" fill="url(#corridorDoorSlit)" />
              <path d="M 235 338 L 232 700" fill="none" stroke="#e9f7f1" strokeWidth="1.8" opacity="0.86" />
              <path d="M 40 774 L 54 756 L 239 722 L 252 740 Z" fill="#355455" stroke="#071316" strokeWidth="4" />
              <path d="M 34 244 L 270 288 L 266 302 L 34 260 Z" fill="#365655" stroke="#071316" strokeWidth="4" />
            </g>
            <g filter="url(#glow-soft)" opacity="0.68">
              <path d="M 235 328 L 234 712" fill="none" stroke="#c9ebe5" strokeWidth="7" strokeLinecap="round" />
              <ellipse cx="243" cy="512" rx="26" ry="190" fill="#a5d2cf" opacity="0.24" />
            </g>
            <g fill="none" strokeLinecap="round" opacity="0.38">
              <path d="M 242 428 L 296 458 M 242 482 L 316 520 M 242 548 L 306 584 M 240 626 L 284 650" stroke="#b9dbd5" strokeWidth="1.8" />
              <path d="M 246 460 L 278 490 M 248 576 L 278 606" stroke="#d4ebe4" strokeWidth="2.4" opacity="0.48" />
            </g>
            <g fill="#cfe9e3" opacity="0.62">
              <circle cx="254" cy="426" r="2" /><circle cx="272" cy="466" r="1.5" /><circle cx="268" cy="548" r="1.8" />
              <circle cx="288" cy="594" r="1.4" /><circle cx="258" cy="650" r="1.6" /><circle cx="302" cy="672" r="1.3" />
            </g>
          </g>
        )}
      </g>

      {/* Right wall: wash, damp plaster and wainscot */}
      <g clipPath="url(#corridorRightClip)">
        <rect x="1080" y="0" width="530" height="1000" fill="url(#corridorRightWall)" />
        <rect x="1080" y="0" width="530" height="1000" fill="url(#corridorWallpaper)" opacity="0.62" />
        <g filter="url(#wash-edge)" opacity="0.65">
          <path d="M 1110 388 C 1190 356 1250 348 1320 336 C 1310 404 1250 436 1160 464 Z" fill="#365b5c" opacity="0.42" />
          <path d="M 1508 92 C 1544 74 1578 70 1600 70 L 1600 180 C 1560 196 1522 188 1500 158 Z" fill="#3b5d5b" opacity="0.42" />
          <path d="M 1112 610 C 1154 602 1216 630 1236 682 C 1232 722 1160 726 1114 702 Z" fill="#122e34" opacity="0.62" />
        </g>
        <g filter="url(#ink-soft)">
          <g fill="none" stroke="#071519" strokeWidth="2.6" strokeLinecap="round" opacity="0.66">
            <path d="M 1194 388 C 1200 430 1188 462 1200 500 C 1210 526 1204 550 1218 574" />
            <path d="M 1200 432 Q 1180 446 1174 468 M 1200 500 Q 1216 512 1220 532" />
            <path d="M 1520 88 C 1532 140 1520 176 1538 214 C 1548 240 1540 268 1554 292" />
            <path d="M 1534 158 Q 1556 170 1562 192" />
            <path d="M 1132 484 Q 1126 522 1138 558 M 1140 632 Q 1156 650 1158 676" />
          </g>
          <g fill="#385b5a" opacity="0.46">
            <path d="M 1168 398 C 1182 378 1204 382 1210 402 C 1198 418 1180 416 1168 398 Z" />
            <path d="M 1564 344 C 1582 332 1598 338 1600 354 L 1600 384 C 1580 388 1568 374 1564 344 Z" />
            <path d="M 1122 450 C 1140 434 1160 446 1160 468 C 1142 480 1128 474 1122 450 Z" />
          </g>
          <g fill="#b5ad91" opacity="0.46">
            <path d="M 1254 312 L 1268 308 L 1272 322 L 1258 328 Z" />
            <path d="M 1474 840 L 1486 838 L 1492 852 L 1480 856 Z" />
            <path d="M 1544 374 L 1556 368 L 1562 380 L 1550 386 Z" />
          </g>
        </g>

        {/* right wainscot */}
        <g filter="url(#ink-rough)">
          <path d="M 1090 640 L 1600 806 L 1600 1000 L 1090 720 Z" fill="#173438" stroke="#071316" strokeWidth="5" />
          <path d="M 1090 640 L 1600 806" fill="none" stroke="#071316" strokeWidth="15" />
          <path d="M 1090 632 L 1600 798" fill="none" stroke="#496a66" strokeWidth="5" />
          <path d="M 1090 626 L 1600 791" fill="none" stroke="#869e94" strokeWidth="2.2" opacity="0.46" />
          <path d="M 1090 658 L 1600 824" fill="none" stroke="#071316" strokeWidth="3" opacity="0.8" />
          {[1138, 1210, 1270, 1562].map((x, i) => {
            const top = 660 + (x - 1090) * (166 / 510);
            const bottom = 724 + (x - 1090) * (274 / 510);
            return (
              <g key={`corridor-rwains-${i}`}>
                <line x1={x} y1={top} x2={x} y2={Math.min(bottom, 990)} stroke="#071316" strokeWidth="5.5" />
                <line x1={x - 2.5} y1={top + 7} x2={x - 2.5} y2={Math.min(bottom - 6, 986)} stroke="#5a7b76" strokeWidth="2" opacity="0.4" />
              </g>
            );
          })}
        </g>
      </g>

      {/* Archive room door on the right wall */}
      <g filter="url(#ink-rough)">
        <rect x="1252" y="334" width="316" height="498" rx="5" fill="#051114" opacity="0.55" />
        <path d="M 1242 328 L 1248 312 H 1564 L 1572 334 Z" fill="#3a332c" stroke="#071316" strokeWidth="5" />
        <path d="M 1248 324 L 1566 322" fill="none" stroke="#8e795b" strokeWidth="2.2" opacity="0.52" />
        <rect x="1248" y="332" width="312" height="494" rx="4" fill="#2c494a" stroke="#071316" strokeWidth="6" />
        <rect x="1260" y="344" width="288" height="470" fill="#173538" stroke="#071316" strokeWidth="4.5" />
        <rect x="1274" y="352" width="260" height="456" fill="url(#corridorDoorWood)" stroke="#071316" strokeWidth="5" />
        <path d="M 1282 359 V 800 M 1526 359 V 800" fill="none" stroke="#8a6d50" strokeWidth="2" opacity="0.38" />
        <path d="M 1278 358 H 1532" fill="none" stroke="#b59a6d" strokeWidth="2.4" opacity="0.46" />
        <rect x="1306" y="420" width="196" height="132" rx="2" fill="#233c3d" stroke="#071316" strokeWidth="4.5" />
        <rect x="1316" y="436" width="174" height="104" rx="2" fill="url(#corridorArchiveGlass)" stroke="#071316" strokeWidth="3.5" />
        <g fill="#3b2d26" stroke="#071316" strokeWidth="4">
          <rect x="1298" y="572" width="108" height="196" rx="2" />
          <rect x="1420" y="572" width="100" height="196" rx="2" />
          <rect x="1308" y="582" width="88" height="176" rx="2" fill="#4a362d" />
          <rect x="1430" y="582" width="80" height="176" rx="2" fill="#4a362d" />
        </g>
        <g fill="none" stroke="#9a7b59" strokeWidth="2" opacity="0.44">
          <path d="M 1316 588 H 1388 V 752 H 1316 Z M 1438 588 H 1502 V 752 H 1438 Z" />
          <path d="M 1326 622 Q 1336 664 1324 716 M 1348 604 Q 1358 654 1350 742 M 1372 624 Q 1366 674 1378 730 M 1448 612 Q 1458 654 1446 708 M 1470 636 Q 1482 680 1472 734 M 1492 608 Q 1488 664 1494 716" />
        </g>
        <path d="M 1338 472 H 1468 V 482 H 1338 Z" fill="#1b3235" />
        <path d="M 1400 436 H 1409 V 540 H 1400 Z M 1316 481 H 1490 V 491 H 1316 Z" fill="#173236" stroke="#071316" strokeWidth="3.2" />
        <g fill="#b08c55" stroke="#071316" strokeWidth="3.2">
          <rect x="1286" y="590" width="18" height="62" rx="6" />
          <circle cx="1297" cy="612" r="11" fill="#d1ac6a" />
          <path d="M 1291 607 Q 1298 600 1305 607" fill="none" stroke="#ffe3a4" strokeWidth="2.2" />
          <circle cx="1297" cy="636" r="3.6" fill="#071316" />
          <path d="M 1297 640 V 652 L 1293 652 Z" fill="#071316" />
        </g>
        <g fill="#152d30" stroke="#071316" strokeWidth="3.2">
          <path d="M 1518 398 H 1537 V 452 H 1518 Z M 1518 514 H 1537 V 568 H 1518 Z M 1518 698 H 1537 V 752 H 1518 Z" />
          <circle cx="1528" cy="409" r="2.8" fill="#8b7c61" /><circle cx="1528" cy="525" r="2.8" fill="#8b7c61" /><circle cx="1528" cy="709" r="2.8" fill="#8b7c61" />
        </g>
        <rect x="1332" y="364" width="144" height="42" rx="3" fill="#1b3032" stroke="#071316" strokeWidth="4.5" />
        <rect x="1339" y="370" width="130" height="30" rx="1.5" fill="none" stroke="#b49560" strokeWidth="1.8" opacity="0.7" />
        <circle cx="1340" cy="385" r="2.8" fill="#c6a66f" /><circle cx="1468" cy="385" r="2.8" fill="#c6a66f" />
        <path d="M 1276 810 H 1536 V 822 H 1276 Z" fill="#233c3d" stroke="#071316" strokeWidth="4" />
        <path d="M 1256 818 H 1554" fill="none" stroke="#6e8c85" strokeWidth="2" opacity="0.4" />
      </g>
      <g clipPath="url(#corridorArchiveClip)">
        <rect x="1316" y="436" width="174" height="104" fill="#234b4a" opacity="0.45" />
        <path d="M 1316 476 H 1490 M 1316 502 H 1490" fill="none" stroke="#16393b" strokeWidth="6" opacity="0.66" />
        <g fill="#163739" opacity="0.82">
          <rect x="1324" y="456" width="10" height="20" /><rect x="1338" y="460" width="8" height="16" />
          <rect x="1348" y="452" width="12" height="24" /><rect x="1366" y="458" width="9" height="18" />
          <rect x="1428" y="458" width="9" height="18" /><rect x="1444" y="452" width="11" height="24" />
          <rect x="1460" y="460" width="8" height="16" /><rect x="1472" y="454" width="9" height="22" />
          <rect x="1324" y="514" width="14" height="26" /><rect x="1344" y="508" width="10" height="32" />
          <rect x="1440" y="512" width="12" height="28" /><rect x="1460" y="506" width="14" height="34" />
        </g>
        <ellipse cx="1464" cy="466" rx="34" ry="30" fill="#ffdf99" opacity="0.36" filter="url(#mid-blur)" />
        <circle cx="1462" cy="464" r="8" fill="#ffe4a8" opacity="0.55" />
        <g fill="none" stroke="#c7dfd6" strokeWidth="1.2" opacity="0.23">
          <path d="M 1316 448 L 1360 436 M 1316 476 L 1398 436 M 1316 506 L 1440 436 M 1316 536 L 1480 438 M 1348 540 L 1490 452 M 1390 540 L 1490 482 M 1432 540 L 1490 512" />
          <path d="M 1490 448 L 1448 436 M 1490 476 L 1408 436 M 1490 506 L 1368 436 M 1490 536 L 1326 438 M 1458 540 L 1316 452 M 1416 540 L 1316 482 M 1374 540 L 1316 512" />
        </g>
        <path d="M 1316 436 L 1378 436 L 1316 490 Z" fill="#e8f3e8" opacity="0.17" />
        <path d="M 1416 436 L 1490 436 L 1490 470 L 1416 452 Z" fill="#e8f3e8" opacity="0.09" />
        <rect x="1316" y="436" width="174" height="104" fill="url(#paper-fibers)" opacity="0.55" />
      </g>
      <path d="M 1339 810 H 1534" fill="none" stroke="#8cb6b1" strokeWidth="3.2" strokeLinecap="round" opacity="0.72" />
      <g filter="url(#glow-soft)" opacity="0.5">
        <rect x="1302" y="807" width="236" height="8" rx="3" fill="#a6d1cb" />
      </g>
      <text x="1404" y="397" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="31" fontWeight="700" letterSpacing="8" fill="#dbbd84">档案室</text>
      <g filter="url(#ink-soft)">
        <path d="M 1404 268 V 252" fill="none" stroke="#071316" strokeWidth="6" strokeLinecap="round" />
        <path d="M 1404 266 V 254" fill="none" stroke="#b29360" strokeWidth="2.4" strokeLinecap="round" />
        <ellipse cx="1404" cy="264" rx="10" ry="7" fill="#b08e59" stroke="#071316" strokeWidth="3.2" />
      </g>
      <ellipse cx="1404" cy="300" rx="104" ry="92" fill="url(#corridorSconceGlow)" opacity="0.8" />
      <g filter="url(#ink-soft)">
        <path d="M 1382 268 Q 1404 282 1426 268 L 1438 294 H 1370 Z" fill="#aa8a55" stroke="#071316" strokeWidth="4" />
        <path d="M 1385 271 Q 1404 282 1423 271" fill="none" stroke="#ffe4a5" strokeWidth="2.4" opacity="0.66" />
        <path d="M 1374 294 H 1434 L 1424 308 H 1384 Z" fill="#d3af6d" stroke="#071316" strokeWidth="3.2" />
        <ellipse cx="1404" cy="313" rx="11" ry="8" fill="#fff0bf" stroke="#b88540" strokeWidth="2.2" />
      </g>
      <g fill="none" stroke="#0a2024" strokeWidth="3" opacity="0.7" filter="url(#ink-soft)">
        <path d="M 1212 708 C 1220 728 1214 746 1224 766 M 1548 832 Q 1556 848 1550 862" />
      </g>

      {/* Floor, rug runner and wet reflections */}
      <g>
        <path d="M 0 980 L 760 576 L 1090 720 L 1600 1000 L 0 1000 Z" fill="url(#corridorFloor)" />
        <g clipPath="url(#corridorFloorClip)">
          <path d="M 0 724 L 1600 724 L 1600 1000 L 0 1000 Z" fill="#16353a" opacity="0.55" />
          <g fill="none" stroke="#071519" strokeWidth="3.2" opacity="0.64">
            <path d="M 0 980 L 760 576 L 1090 720 L 1600 1000" strokeWidth="6" />
            {[-420, -180, 40, 250, 440, 610, 760, 910, 1080, 1270, 1480, 1700, 1960].map((bx, i) => (
              <line key={`corridor-fl-${i}`} x1={850 + (bx - 850) * 0.2} y1="566" x2={bx} y2="1000" />
            ))}
            {[604, 638, 684, 742, 816, 906].map((y, i) => (
              <line key={`corridor-fh-${i}`} x1="0" y1={y} x2="1600" y2={y} opacity="0.56" />
            ))}
          </g>
          <g fill="none" stroke="#75958d" strokeWidth="1.7" opacity="0.24">
            {[-420, -180, 40, 250, 440, 610, 760, 910, 1080, 1270, 1480, 1700, 1960].map((bx, i) => (
              <line key={`corridor-flh-${i}`} x1={850 + (bx - 850) * 0.2} y1="566" x2={bx} y2="1000" />
            ))}
            {[742, 816, 906].map((y, i) => (
              <line key={`corridor-fhh-${i}`} x1="0" y1={y + 2} x2="1600" y2={y + 2} opacity="0.36" />
            ))}
          </g>
          <g fill="#224247" opacity="0.34">
            <path d="M 70 918 L 236 826 L 384 872 L 244 990 L 22 988 Z" />
            <path d="M 1028 828 L 1156 790 L 1302 874 L 1142 962 L 958 932 Z" />
          </g>

          {/* long carpet runner */}
          <path d="M 800 582 L 934 592 L 1132 1000 L 476 1000 Z" fill="#061315" opacity="0.52" transform="translate(8 9)" />
          <path d="M 800 582 L 934 592 L 1132 1000 L 476 1000 Z" fill="url(#corridorRunner)" stroke="#33252a" strokeWidth="5" />
          <g clipPath="url(#corridorRunnerClip)">
            <g fill="none" strokeLinecap="round">
              <path d="M 813 586 L 920 594 L 1096 1000 L 510 1000 Z" stroke="#c09a63" strokeWidth="3.2" opacity="0.52" />
              <path d="M 823 590 L 911 596 L 1064 1000 L 540 1000 Z" stroke="#271f24" strokeWidth="4" opacity="0.64" />
              <path d="M 831 592 L 904 598 L 1038 1000 L 564 1000 Z" stroke="#c09a63" strokeWidth="2" opacity="0.36" />
              {CORRIDOR_RUNNER_MOTIFS.map((m) => (
                <g key={`corridor-motif-${m.key}`} opacity="0.42">
                  <path
                    d={`M ${m.cx} ${m.y - 31 * m.s} l ${25 * m.s} ${31 * m.s} l ${-25 * m.s} ${31 * m.s} l ${-25 * m.s} ${-31 * m.s} Z`}
                    fill="none"
                    stroke="#c79770"
                    strokeWidth={2.2 * m.s + 1}
                  />
                  <path
                    d={`M ${m.cx} ${m.y - 14 * m.s} l ${11 * m.s} ${14 * m.s} l ${-11 * m.s} ${14 * m.s} l ${-11 * m.s} ${-14 * m.s} Z`}
                    fill="#a67b65"
                    opacity="0.6"
                  />
                  <path d={`M ${m.cx - 38 * m.s} ${m.y} h ${14 * m.s} M ${m.cx + 24 * m.s} ${m.y} h ${14 * m.s}`} stroke="#c39b6e" strokeWidth={2 * m.s + 0.7} />
                </g>
              ))}
              <g fill="#152c31" opacity="0.5">
                <path d="M 858 742 q 22 -12 40 2 q -18 16 -40 -2 Z" />
                <path d="M 782 882 q 32 -18 62 3 q -28 26 -62 -3 Z" />
                <path d="M 586 966 q 38 -20 70 4 q -34 24 -70 -4 Z" />
                <path d="M 1012 922 q 24 -12 40 1 q -18 15 -40 -1 Z" />
              </g>
              <path d="M 800 586 L 932 596" fill="none" stroke="#caa778" strokeWidth="3.5" opacity="0.6" />
              <path d="M 804 580 L 932 590" fill="none" stroke="#8e6d54" strokeWidth="3" strokeDasharray="4 5" opacity="0.7" />
            </g>
            <rect x="476" y="582" width="656" height="418" fill="url(#paper-fibers)" opacity="0.55" />
          </g>

          {/* stretched reflections of the lamps and cold windows */}
          <g opacity="0.48">
            <path d="M 802 646 H 842 L 862 804 H 780 Z" fill="#e6ad5c" opacity="0.28" />
            <path d="M 810 652 H 834 L 846 786 H 798 Z" fill="#ffd995" opacity="0.24" />
            <path d="M 786 678 H 860 M 784 704 H 864 M 780 734 H 864 M 780 764 H 856" fill="none" stroke="#182b2e" strokeWidth="4.5" opacity="0.74" />
          </g>
          <g opacity="0.46">
            <path d="M 908 616 H 952 L 970 744 H 894 Z" fill="#94c2c0" opacity="0.26" />
            <path d="M 918 622 H 942 L 954 726 H 906 Z" fill="#c9e3dc" opacity="0.22" />
            <path d="M 896 648 H 966 M 894 676 H 970 M 894 704 H 966" fill="none" stroke="#12333a" strokeWidth="4.5" opacity="0.72" />
          </g>
          <g opacity="0.4">
            <path d="M 1328 822 H 1484 L 1452 886 H 1360 Z" fill="#8db8b3" opacity="0.26" />
            <path d="M 1372 824 H 1436 L 1422 876 H 1386 Z" fill="#d6ac6e" opacity="0.22" />
            <path d="M 1342 842 H 1472 M 1340 858 H 1478 M 1342 874 H 1462" fill="none" stroke="#102e35" strokeWidth="4" opacity="0.72" />
          </g>
          <path d="M 0 980 L 760 576 L 1090 720 L 1600 1000 L 0 1000 Z" fill="url(#wet-sheen)" opacity="0.58" />

          {/* soft cold light spilling from the extra door on later watches */}
          {extraDoor && (
            <g opacity="0.72">
              <path d="M 252 782 L 284 746 L 430 798 L 486 892 L 344 922 L 236 840 Z" fill="url(#corridorDoorSpill)" />
              <path d="M 250 818 L 282 792 L 390 852 L 340 888 Z" fill="#a6d6d2" opacity="0.16" />
              <path d="M 276 774 L 304 804 M 300 816 L 330 850 M 284 842 L 316 876" fill="none" stroke="#d2ede6" strokeWidth="2.4" opacity="0.34" />
            </g>
          )}

          {/* puddle A under the window */}
          <g clipPath="url(#corridorPuddleA)">
            <rect x="140" y="784" width="238" height="90" fill="#12353c" />
            <path d="M 164 824 C 208 800 292 796 340 822 C 316 846 234 858 172 842 Z" fill="#275961" opacity="0.68" />
            <path d="M 230 798 H 284 L 300 852 H 214 Z" fill="#79aeb0" opacity="0.36" />
            <path d="M 242 802 H 274 L 282 844 H 230 Z" fill="#b5d5d0" opacity="0.22" />
            <path d="M 162 826 Q 244 806 346 830 M 186 842 Q 250 828 318 842" fill="none" stroke="#8eb7b3" strokeWidth="2" opacity="0.38" />
            <ellipse cx="238" cy="824" rx="26" ry="5" fill="none" stroke="#b7d7d0" strokeWidth="2" opacity="0.5" />
            <ellipse cx="242" cy="826" rx="10" ry="2.2" fill="none" stroke="#d5e9e1" strokeWidth="1.5" opacity="0.46" />
            <path d="M 150 824 C 168 800 246 790 306 802 C 356 812 364 834 332 850 C 288 866 202 860 164 844 Z" fill="url(#wet-sheen)" opacity="0.72" />
          </g>

          {/* puddle B before the archive door */}
          <g clipPath="url(#corridorPuddleB)">
            <rect x="1104" y="848" width="250" height="96" fill="#102e35" />
            <path d="M 1122 890 C 1176 862 1262 862 1322 884 C 1292 916 1182 926 1132 906 Z" fill="#28535a" opacity="0.66" />
            <path d="M 1224 860 H 1284 L 1310 914 H 1192 Z" fill="#dfaa65" opacity="0.28" />
            <path d="M 1236 864 H 1272 L 1288 904 H 1212 Z" fill="#97bfbb" opacity="0.26" />
            <path d="M 1140 882 Q 1222 870 1306 888 M 1152 902 Q 1230 892 1280 902" fill="none" stroke="#91b9b4" strokeWidth="2" opacity="0.34" />
            <ellipse cx="1244" cy="896" rx="25" ry="5" fill="none" stroke="#bbd9d1" strokeWidth="2" opacity="0.45" />
            <path d="M 1110 884 C 1158 856 1250 850 1310 868 C 1348 882 1344 906 1296 922 C 1226 940 1152 930 1116 910 Z" fill="url(#wet-sheen)" opacity="0.72" />
          </g>

          {/* puddle C in the left foreground */}
          <g clipPath="url(#corridorPuddleC)">
            <rect x="16" y="928" width="154" height="62" fill="#0c262c" />
            <path d="M 34 960 C 58 944 116 942 152 958 C 132 978 68 986 34 960 Z" fill="#224d52" opacity="0.68" />
            {extraDoor && (
              <g opacity="0.88">
                <path d="M 84 934 H 108 L 116 984 H 72 Z" fill="#9acdc9" opacity="0.34" />
                <path d="M 91 934 H 102 L 106 982 H 84 Z" fill="#d2ede6" opacity="0.46" />
                <path d="M 76 950 H 114 M 74 964 H 118 M 76 976 H 110" fill="none" stroke="#102e34" strokeWidth="3.2" opacity="0.82" />
              </g>
            )}
            <ellipse cx="134" cy="964" rx="18" ry="3.8" fill="none" stroke="#9ec7c0" strokeWidth="1.8" opacity="0.42" />
            <ellipse cx="134" cy="964" rx="8" ry="1.8" fill="none" stroke="#cbe3dc" strokeWidth="1.4" opacity="0.42" />
            <path d="M 22 958 C 44 934 118 932 154 950 C 166 966 132 984 78 984 C 46 982 18 974 22 958 Z" fill="url(#wet-sheen)" opacity="0.76" />
          </g>

          <g fill="none" stroke="#a8c8bf" strokeLinecap="round">
            <ellipse cx="286" cy="836" rx="19" ry="4" opacity="0.36" />
            <ellipse cx="286" cy="836" rx="8" ry="1.8" opacity="0.26" />
            <ellipse cx="1192" cy="888" rx="18" ry="4" opacity="0.32" />
            <ellipse cx="800" cy="816" rx="22" ry="4" opacity="0.25" />
            <ellipse cx="470" cy="906" rx="16" ry="3.4" opacity="0.26" />
            <ellipse cx="1468" cy="946" rx="24" ry="4.4" opacity="0.26" />
          </g>

          <g filter="url(#ink-soft)">
            <path d="M 590 886 L 618 880 L 630 894 L 602 904 Z" fill="#c6b28d" stroke="#3d382e" strokeWidth="1.8" opacity="0.84" transform="rotate(17 610 892)" />
            <path d="M 616 882 L 630 898" fill="none" stroke="#9e8968" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M 496 940 C 508 930 524 932 530 942 C 520 952 504 950 496 940 Z" fill="#7c4438" stroke="#071316" strokeWidth="2" />
            <path d="M 1100 912 C 1112 900 1128 902 1134 912 C 1124 922 1108 922 1100 912 Z" fill="#556f55" stroke="#071316" strokeWidth="2" />
            <path d="M 600 900 L 612 894 M 624 898 L 634 906" fill="none" stroke="#d4c19b" strokeWidth="2" opacity="0.6" />
            <g fill="#b1a588" opacity="0.66">
              <path d="M 196 872 L 212 866 L 218 878 L 202 884 Z" />
              <path d="M 228 884 L 238 880 L 244 890 L 234 894 Z" />
              <path d="M 154 894 L 168 888 L 174 900 L 160 906 Z" />
              <path d="M 264 880 L 276 876 L 280 886 L 268 892 Z" />
              <path d="M 1516 934 L 1532 928 L 1538 942 L 1522 948 Z" />
              <path d="M 538 962 L 552 958 L 558 970 L 544 974 Z" />
            </g>
          </g>
        </g>
      </g>

      {/* Hanging sound-activated lamp, its warm cone and glow */}
      <ellipse cx="903" cy="218" rx="336" ry="306" fill="url(#corridorLampGlow)" opacity="0.78" />
      <g filter="url(#ink-rough)">
        <ellipse cx="903" cy="86" rx="20" ry="7" fill="#162e32" stroke="#071316" strokeWidth="4" />
        <path d="M 903 88 V 146" fill="none" stroke="#071316" strokeWidth="5" strokeLinecap="round" />
        <path d="M 901 92 V 142" fill="none" stroke="#b49560" strokeWidth="1.6" opacity="0.5" />
      </g>
      <g filter="url(#ink-soft)">
        <rect x="884" y="138" width="38" height="20" rx="5" fill="#213b3e" stroke="#071316" strokeWidth="4" />
        <circle cx="903" cy="148" r="5.5" fill="#0b2125" stroke="#6d8983" strokeWidth="1.8" />
        <circle cx="903" cy="148" r="1.8" fill="#d5a45e" opacity="0.8" />
        <path d="M 878 165 H 928 L 931 173 H 875 Z" fill="#33504f" stroke="#071316" strokeWidth="4" />
        <path d="M 880 174 H 926 L 961 204 H 845 Z" fill="#294544" stroke="#071316" strokeWidth="4.5" />
        <path d="M 857 195 Q 902 186 947 195" fill="none" stroke="#6f8e85" strokeWidth="2.2" opacity="0.42" />
        <path d="M 876 174 Q 884 190 895 198" fill="none" stroke="#071316" strokeWidth="2.6" opacity="0.66" />
        <path d="M 932 175 Q 922 190 914 196" fill="none" stroke="#7f4038" strokeWidth="4" strokeLinecap="round" opacity="0.6" />
        <ellipse cx="903" cy="204" rx="59" ry="11" fill="#b99258" stroke="#071316" strokeWidth="4" />
        <ellipse cx="903" cy="205" rx="39" ry="7" fill="#f4d18a" opacity="0.78" />
        <path d="M 872 204 Q 876 238 890 247 M 934 204 Q 930 238 916 247" fill="none" stroke="#071316" strokeWidth="4" strokeLinecap="round" />
        <path d="M 903 205 V 248 M 886 229 H 920 M 883 216 H 923" fill="none" stroke="#071316" strokeWidth="3.2" strokeLinecap="round" />
        <ellipse cx="903" cy="221" rx="13" ry="18" fill="#ffe6a8" stroke="#d7a45a" strokeWidth="2.5" />
        <ellipse cx="903" cy="222" rx="6" ry="10" fill="#fff5d3" />
      </g>
      <path d="M 845 206 H 961 L 1218 906 L 548 906 Z" fill="url(#corridorLampBeam)" opacity="0.56" pointerEvents="none" />
      <ellipse cx="893" cy="334" rx="258" ry="168" fill="url(#corridorLampGlow)" opacity="0.2" pointerEvents="none" />

      {/* Stairwell cut in the floor, descending to the lobby */}
      <g>
        <path d="M 680 886 H 936 L 976 1000 H 640 Z" fill="#061417" stroke="#071316" strokeWidth="8" />
        <path d="M 672 880 H 944 L 958 898 H 658 Z" fill="#314c4a" stroke="#071316" strokeWidth="5" />
        <path d="M 686 886 H 932" fill="none" stroke="#c09a62" strokeWidth="4" strokeLinecap="round" opacity="0.72" />
        <g filter="url(#ink-rough)">
          {Array.from({ length: 6 }, (_, k) => {
            const y = 889 + k * 20;
            const xL = 686 + k * 7;
            const xR = 932 - k * 6;
            return (
              <g key={`corridor-desc-${k}`}>
                <path d={`M ${xL} ${y} H ${xR} L ${xR - 5} ${y + 13} H ${xL + 5} Z`} fill={k % 2 === 0 ? "#3b5b50" : "#304d48"} stroke="#071316" strokeWidth="3.4" />
                <path d={`M ${xL + 4} ${y + 2} H ${xR - 4}`} fill="none" stroke="#99a889" strokeWidth="1.8" opacity="0.42" />
                <path d={`M ${xL + 5} ${y + 13} H ${xR - 5} V ${y + 20} H ${xL + 5} Z`} fill="#0d2429" opacity="0.9" />
                <path d={`M ${xL + 54 + k * 4} ${y + 1} H ${xR - 62 + k * 4} L ${xR - 64 + k * 4} ${y + 13} H ${xL + 56 + k * 4} Z`} fill="#6f403e" stroke="#35252a" strokeWidth="2.2" opacity="0.86" />
                <circle cx={xL + 66 + k * 4} cy={y + 7} r="2.2" fill="#bf9c62" opacity="0.72" />
                <circle cx={xR - 72 + k * 4} cy={y + 7} r="2.2" fill="#bf9c62" opacity="0.72" />
              </g>
            );
          })}
          <ellipse cx="808" cy="994" rx="74" ry="9" fill="#e6ad5c" opacity="0.26" filter="url(#mid-blur)" />
          <path d="M 680 886 L 640 1000 M 936 886 L 976 1000" fill="none" stroke="#071316" strokeWidth="8" />
          <path d="M 686 889 L 649 1000 M 930 889 L 967 1000" fill="none" stroke="#6b8a82" strokeWidth="2.2" opacity="0.38" />
        </g>
        <g filter="url(#ink-rough)">
          {/* left newel and rail */}
          <path d="M 654 856 Q 654 892 676 926 Q 692 972 716 1000" fill="none" stroke="#071316" strokeWidth="16" strokeLinecap="round" />
          <path d="M 654 856 Q 654 892 676 926 Q 692 972 716 1000" fill="none" stroke="#4b392c" strokeWidth="9" strokeLinecap="round" />
          <path d="M 651 858 Q 651 892 672 924" fill="none" stroke="#b09363" strokeWidth="2.2" strokeLinecap="round" opacity="0.58" />
          <rect x="640" y="864" width="28" height="138" fill="#3b3029" stroke="#071316" strokeWidth="5" />
          <path d="M 645 869 V 996" fill="none" stroke="#8d7658" strokeWidth="2.2" opacity="0.5" />
          <rect x="636" y="860" width="36" height="14" rx="2" fill="#544131" stroke="#071316" strokeWidth="4" />
          <circle cx="654" cy="848" r="15" fill="#4b3b2e" stroke="#071316" strokeWidth="4.5" />
          <path d="M 645 843 Q 653 835 663 843" fill="none" stroke="#bd9f6e" strokeWidth="2.4" opacity="0.56" />
          <line x1="668" y1="878" x2="682" y2="900" stroke="#071316" strokeWidth="5" />
          <line x1="681" y1="920" x2="698" y2="946" stroke="#071316" strokeWidth="5" />
          <line x1="702" y1="962" x2="714" y2="986" stroke="#071316" strokeWidth="5" />
          {/* right newel and rail */}
          <path d="M 962 854 Q 960 888 940 924 Q 924 968 900 1000" fill="none" stroke="#071316" strokeWidth="16" strokeLinecap="round" />
          <path d="M 962 854 Q 960 888 940 924 Q 924 968 900 1000" fill="none" stroke="#4b392c" strokeWidth="9" strokeLinecap="round" />
          <path d="M 965 856 Q 963 888 943 922" fill="none" stroke="#b09363" strokeWidth="2.2" strokeLinecap="round" opacity="0.58" />
          <rect x="948" y="862" width="28" height="138" fill="#3b3029" stroke="#071316" strokeWidth="5" />
          <path d="M 953 868 V 995" fill="none" stroke="#8d7658" strokeWidth="2.2" opacity="0.5" />
          <rect x="944" y="858" width="36" height="14" rx="2" fill="#544131" stroke="#071316" strokeWidth="4" />
          <circle cx="962" cy="846" r="15" fill="#4b3b2e" stroke="#071316" strokeWidth="4.5" />
          <path d="M 953 841 Q 961 833 971 841" fill="none" stroke="#bd9f6e" strokeWidth="2.4" opacity="0.56" />
          <line x1="947" y1="876" x2="934" y2="898" stroke="#071316" strokeWidth="5" />
          <line x1="933" y1="920" x2="918" y2="946" stroke="#071316" strokeWidth="5" />
          <line x1="913" y1="962" x2="900" y2="986" stroke="#071316" strokeWidth="5" />
        </g>
      </g>

      {/* Zhang Ming, camera half-raised to his face */}
      <g>
        <ellipse cx="981" cy="846" rx="110" ry="20" fill="#041012" opacity="0.54" />
        <g filter="url(#ink-soft)">
          {/* trousers and boots */}
          <path d="M 930 674 C 924 716 930 770 942 820 L 976 816 C 966 768 962 720 970 676 Z" fill="#223a42" stroke="#071316" strokeWidth="4.8" />
          <path d="M 970 674 C 982 718 998 770 1006 820 L 1040 814 C 1030 762 1020 714 1012 670 Z" fill="#29444b" stroke="#071316" strokeWidth="4.8" />
          <path d="M 942 706 Q 950 744 948 778 M 976 712 Q 990 752 1002 792" fill="none" stroke="#65847f" strokeWidth="2.6" strokeLinecap="round" opacity="0.4" />
          <path d="M 932 746 Q 944 752 956 744 M 988 748 Q 1000 758 1012 750" fill="none" stroke="#0b2228" strokeWidth="3.2" strokeLinecap="round" opacity="0.7" />
          <path d="M 934 814 L 974 810 L 982 832 Q 1000 838 1002 850 L 934 854 Q 926 842 934 814 Z" fill="#12272c" stroke="#071316" strokeWidth="4.8" />
          <path d="M 938 846 L 996 842" fill="none" stroke="#70887f" strokeWidth="2.2" opacity="0.5" />
          <path d="M 1004 814 L 1038 808 L 1046 830 Q 1068 832 1076 844 L 1018 850 Q 998 842 1004 814 Z" fill="#13282d" stroke="#071316" strokeWidth="4.8" />
          <path d="M 1014 842 L 1068 838" fill="none" stroke="#70887f" strokeWidth="2.2" opacity="0.5" />
          <path d="M 946 821 Q 952 831 960 836 M 1014 820 Q 1024 830 1030 836" fill="none" stroke="#486561" strokeWidth="2.2" strokeLinecap="round" opacity="0.62" />
          <ellipse cx="964" cy="856" rx="35" ry="6" fill="#041012" opacity="0.4" />
          <ellipse cx="1042" cy="852" rx="35" ry="6" fill="#041012" opacity="0.4" />

          {/* hooded jacket torso */}
          <path d="M 905 542 C 905 512 930 492 957 488 L 1004 484 C 1038 488 1058 514 1054 548 L 1038 692 C 1010 708 938 710 904 690 Z" fill="url(#corridorJacket)" stroke="#071316" strokeWidth="5.2" />
          <path d="M 905 678 Q 968 700 1038 680 L 1036 698 Q 972 716 905 696 Z" fill="#10272f" stroke="#071316" strokeWidth="3.6" />
          <path d="M 921 538 Q 910 584 916 640 M 1028 536 Q 1042 588 1028 644" fill="none" stroke="#557974" strokeWidth="2.4" strokeLinecap="round" opacity="0.38" />
          <path d="M 915 618 L 946 638 L 924 648 M 1032 622 L 1004 642 L 1020 652" fill="none" stroke="#081c23" strokeWidth="3.2" strokeLinecap="round" opacity="0.72" />
          <path d="M 958 518 L 950 694" fill="none" stroke="#071316" strokeWidth="4.2" />
          <path d="M 960 528 L 953 684" fill="none" stroke="#9e8764" strokeWidth="1.8" strokeDasharray="4 5" opacity="0.72" />
          {/* hood */}
          <path d="M 918 516 C 910 480 932 456 966 454 C 1006 452 1034 474 1040 506 C 1058 510 1068 524 1070 540 C 1038 536 1008 524 980 518 C 952 524 930 524 918 516 Z" fill="#1c3b44" stroke="#071316" strokeWidth="5" />
          <path d="M 928 506 Q 940 472 974 468 Q 1012 470 1030 500" fill="none" stroke="#74938c" strokeWidth="2.4" strokeLinecap="round" opacity="0.46" />
          <path d="M 944 516 Q 966 530 1000 516 M 1024 522 Q 1044 526 1058 534" fill="none" stroke="#071316" strokeWidth="3" strokeLinecap="round" opacity="0.72" />
          <path d="M 940 518 Q 936 544 942 566 M 992 520 Q 998 542 992 558" fill="none" stroke="#c2ad86" strokeWidth="3.2" strokeLinecap="round" />
          <rect x="938" y="563" width="8" height="11" rx="2" fill="#b39460" stroke="#071316" strokeWidth="2" />
          <rect x="988" y="555" width="8" height="11" rx="2" fill="#b39460" stroke="#071316" strokeWidth="2" />

          {/* camera strap behind hands */}
          <path d="M 909 457 C 886 502 890 550 920 562 M 981 455 C 1012 482 1032 504 1034 532" fill="none" stroke="#071316" strokeWidth="10" strokeLinecap="round" />
          <path d="M 909 457 C 886 502 890 550 920 562 M 981 455 C 1012 482 1032 504 1034 532" fill="none" stroke="#927453" strokeWidth="4" strokeLinecap="round" />
          <path d="M 904 472 Q 891 512 902 546" fill="none" stroke="#cfb181" strokeWidth="1.5" strokeDasharray="3 4" opacity="0.58" />

          {/* neck and head */}
          <path d="M 947 470 L 952 506 L 993 504 L 998 464 Z" fill="#9b826c" stroke="#071316" strokeWidth="3.6" />
          <path d="M 931 433 C 930 410 948 397 971 398 C 995 399 1009 417 1007 443 L 997 471 L 958 487 L 936 473 Z" fill="#caa98a" stroke="#071316" strokeWidth="4.4" />
          <path d="M 995 420 C 1002 436 998 457 989 471 L 974 482 L 959 482 Q 982 464 986 442 Q 989 428 985 414 Z" fill="#a7866f" opacity="0.52" />
          <path d="M 921 438 C 912 410 932 386 964 387 C 997 387 1020 407 1014 439 L 1003 465 L 993 442 Q 983 422 955 418 Q 938 420 932 443 Z" fill="#122b31" stroke="#071316" strokeWidth="4.5" />
          <path d="M 922 427 Q 940 398 978 396 M 945 393 Q 986 394 1007 421 M 928 414 Q 950 397 976 400" fill="none" stroke="#64857f" strokeWidth="2.4" strokeLinecap="round" opacity="0.54" />
          <path d="M 990 402 Q 1008 414 1010 434" fill="none" stroke="#7f9c93" strokeWidth="2.2" strokeLinecap="round" opacity="0.42" />
          <path d="M 1005 443 Q 1018 438 1020 453 Q 1016 468 1004 465" fill="#bc987c" stroke="#071316" strokeWidth="3.6" />
          <path d="M 1010 448 Q 1015 454 1010 461" fill="none" stroke="#755f50" strokeWidth="2" opacity="0.74" />
          <path d="M 935 429 Q 946 423 957 431" fill="none" stroke="#243534" strokeWidth="3.6" strokeLinecap="round" />
          <path d="M 937 441 Q 947 435 956 442 Q 947 448 937 441 Z" fill="#e9dfca" stroke="#132728" strokeWidth="2.4" />
          <circle cx="946" cy="441.5" r="3.5" fill="#263a3b" />
          <circle cx="947" cy="440.3" r="1.1" fill="#fff4dc" />
          <path d="M 936 448 Q 946 452 955 448" fill="none" stroke="#8a705c" strokeWidth="1.7" strokeLinecap="round" opacity="0.7" />
          <path d="M 929 441 Q 922 451 928 459 Q 933 463 940 461" fill="none" stroke="#5e4d40" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M 951 456 Q 958 454 965 458" fill="none" stroke="#806253" strokeWidth="2.2" strokeLinecap="round" opacity="0.72" />
          <path d="M 929 436 Q 936 426 946 428 M 937 468 Q 944 472 950 470" fill="none" stroke="#e8c9a8" strokeWidth="1.8" strokeLinecap="round" opacity="0.52" />
        </g>

        {/* camera cradle hand under the lens */}
        <g filter="url(#ink-soft)" transform="translate(0 20)">
          <path d="M 876 509 Q 890 501 908 508 L 920 522 Q 902 536 882 528 Z" fill="#c4a283" stroke="#071316" strokeWidth="3.8" />
        </g>

        {/* camera raised across the lower half of his face */}
        <g transform="translate(0 20) rotate(-6 944 476)" filter="url(#ink-soft)">
          <ellipse cx="867" cy="479" rx="12" ry="23" fill="#0c2025" stroke="#071316" strokeWidth="4.5" />
          <ellipse cx="868" cy="479" rx="8.5" ry="17.5" fill="#28535a" stroke="#7da19b" strokeWidth="2.4" />
          <path d="M 862 469 Q 868 462 874 470 M 862 481 Q 870 473 875 482" fill="none" stroke="#c4e2da" strokeWidth="2.4" strokeLinecap="round" opacity="0.72" />
          <path d="M 878 456 L 911 452 L 913 503 L 879 500 Z" fill="#1b3035" stroke="#071316" strokeWidth="4.4" />
          <path d="M 885 457 L 886 501 M 891 456 L 892 502 M 897 455 L 898 502 M 904 454 L 904 502 M 909 453 L 910 502" fill="none" stroke="#678781" strokeWidth="2.2" opacity="0.62" />
          <path d="M 876 463 L 910 459 M 877 493 L 912 496" fill="none" stroke="#071316" strokeWidth="2.2" opacity="0.62" />
          <rect x="904" y="450" width="90" height="56" rx="6" fill="#1b3036" stroke="#071316" strokeWidth="4.8" />
          <rect x="906" y="447" width="82" height="14" rx="3.5" fill="#90a69f" stroke="#071316" strokeWidth="3.6" />
          <path d="M 911 451 H 978" fill="none" stroke="#e1eadb" strokeWidth="1.8" strokeLinecap="round" opacity="0.64" />
          <path d="M 934 451 L 943 429 H 975 L 986 451 Z" fill="#1d343a" stroke="#071316" strokeWidth="4.2" />
          <rect x="951" y="425" width="17" height="5" rx="1.5" fill="#9eb0a6" stroke="#071316" strokeWidth="2.5" />
          <rect x="986" y="439" width="15" height="23" rx="4" fill="#0b1e23" stroke="#071316" strokeWidth="3.5" />
          <rect x="989" y="443" width="8" height="15" rx="2" fill="#27464b" />
          <rect x="913" y="461" width="21" height="36" rx="2" fill="#4e3c32" stroke="#071316" strokeWidth="2.5" />
          <path d="M 918 465 V 493 M 925 465 V 493" fill="none" stroke="#896e57" strokeWidth="1.5" opacity="0.58" />
          <circle cx="935" cy="482" r="5" fill="#a78a58" stroke="#071316" strokeWidth="2.4" />
          <circle cx="922" cy="443" r="4.5" fill="#c0aa7b" stroke="#071316" strokeWidth="2.5" />
          <circle cx="981" cy="443" r="5" fill="#d1b170" stroke="#071316" strokeWidth="2.6" />
          <path d="M 917 460 H 984 M 912 504 H 987" fill="none" stroke="#6c8882" strokeWidth="1.8" opacity="0.48" />
          <circle cx="972" cy="461" r="2.2" fill="#a24f44" />
        </g>

        {/* fingers cradling the lens and his right sleeve/arm */}
        <g filter="url(#ink-soft)">
          <g transform="translate(0 20)">
            <path d="M 869 512 Q 873 504 881 505 L 889 509 L 886 517 Q 878 518 873 521 Z" fill="#c9a88b" stroke="#071316" strokeWidth="3" />
            <path d="M 881 505 Q 885 497 892 499 L 900 506 L 895 514 Q 888 513 883 516 Z" fill="#c9a88b" stroke="#071316" strokeWidth="3" />
            <path d="M 895 503 Q 900 496 907 500 L 915 508 L 909 516 Q 902 514 897 513 Z" fill="#c9a88b" stroke="#071316" strokeWidth="3" />
            <path d="M 884 525 Q 900 534 916 528" fill="none" stroke="#745c4c" strokeWidth="2" strokeLinecap="round" opacity="0.72" />
          </g>
          {/* left upper arm */}
          <path d="M 914 534 C 892 548 862 580 850 610 C 846 630 862 644 882 638 C 904 628 920 598 932 566 Z" fill="url(#corridorJacket)" stroke="#071316" strokeWidth="4.8" />
          <path d="M 886 570 Q 870 594 862 618 M 876 632 Q 892 622 902 600" fill="none" stroke="#5a7b77" strokeWidth="2.4" strokeLinecap="round" opacity="0.42" />
          <path d="M 902 594 Q 912 608 904 622" fill="none" stroke="#071316" strokeWidth="3" strokeLinecap="round" opacity="0.62" />
          {/* left forearm */}
          <path d="M 856 622 C 848 602 858 560 877 520 L 903 529 C 893 566 890 600 894 622 Q 876 636 856 622 Z" fill="#23434b" stroke="#071316" strokeWidth="4.8" />
          <path d="M 867 588 Q 868 558 883 532" fill="none" stroke="#6f8e87" strokeWidth="2.4" strokeLinecap="round" opacity="0.44" />
          <path d="M 875 522 L 901 531 L 897 542 L 871 534 Z" fill="#112830" stroke="#071316" strokeWidth="3.4" />
        </g>

        {/* his left hand wrapped around the camera grip */}
        <g filter="url(#ink-soft)">
          <g transform="translate(0 20)">
            <path d="M 982 462 Q 996 455 1010 464 Q 1022 474 1014 490 L 1000 505 Q 987 512 976 502 L 968 488 Z" fill="#c7a587" stroke="#071316" strokeWidth="3.8" />
            <path d="M 988 468 Q 974 462 963 470 Q 968 479 986 480 Z" fill="#c7a587" stroke="#071316" strokeWidth="3.4" />
            <path d="M 988 481 Q 974 476 965 485 Q 973 493 990 492 Z" fill="#c7a587" stroke="#071316" strokeWidth="3.4" />
            <path d="M 989 494 Q 978 491 971 499 Q 979 507 993 504 Z" fill="#c7a587" stroke="#071316" strokeWidth="3.2" />
            <path d="M 980 468 Q 974 471 968 472 M 981 484 Q 975 487 969 488 M 984 498 Q 979 500 975 502" fill="none" stroke="#7c6250" strokeWidth="2" strokeLinecap="round" opacity="0.75" />
          </g>
          <path d="M 996 508 L 1022 500 L 1034 526 L 1008 536 Z" fill="#112830" stroke="#071316" strokeWidth="3.6" />
          {/* right upper arm and forearm */}
          <path d="M 1018 536 C 1046 540 1072 574 1080 618 C 1082 642 1062 654 1042 644 C 1026 622 1014 588 1006 556 Z" fill="url(#corridorJacket)" stroke="#071316" strokeWidth="4.8" />
          <path d="M 1042 556 Q 1066 586 1072 622 M 1038 636 Q 1050 634 1060 624" fill="none" stroke="#66847e" strokeWidth="2.4" strokeLinecap="round" opacity="0.42" />
          <path d="M 1060 648 C 1044 624 1022 560 1000 510 L 1020 498 C 1048 540 1082 598 1090 630 Q 1080 656 1060 648 Z" fill="#20414a" stroke="#071316" strokeWidth="4.8" />
          <path d="M 1032 534 Q 1058 588 1078 628" fill="none" stroke="#708f87" strokeWidth="2.4" strokeLinecap="round" opacity="0.46" />
          <path d="M 1001 508 L 1022 494 L 1033 514 L 1011 528 Z" fill="#112830" stroke="#071316" strokeWidth="3.6" />
        </g>

        {/* warm lamp rim light along his hood, hair and shoulder */}
        <g fill="none" strokeLinecap="round" filter="url(#ink-soft)">
          <path d="M 919 493 Q 932 467 968 460 Q 1003 458 1029 483" stroke="#ecc17c" strokeWidth="3" opacity="0.52" />
          <path d="M 922 402 Q 944 384 975 389" stroke="#f4cc89" strokeWidth="2.6" opacity="0.5" />
          <path d="M 1022 522 Q 1048 534 1066 552" stroke="#e1b573" strokeWidth="2.8" opacity="0.42" />
          <path d="M 1112 638 Q 1098 588 1052 516" stroke="#86aba5" strokeWidth="2.2" opacity="0.3" />
        </g>
      </g>

      {/* Canvas camera bag at Zhang Ming's feet */}
      <g>
        <ellipse cx="857" cy="892" rx="94" ry="17" fill="#041012" opacity="0.58" />
        <g filter="url(#ink-soft)">
          <path d="M 786 802 C 772 818 760 844 784 854 C 812 862 834 848 848 864" fill="none" stroke="#071316" strokeWidth="10" strokeLinecap="round" />
          <path d="M 786 802 C 772 818 760 844 784 854 C 812 862 834 848 848 864" fill="none" stroke="#a0865f" strokeWidth="4.2" strokeLinecap="round" />
          <path d="M 910 790 C 936 796 942 824 916 838" fill="none" stroke="#071316" strokeWidth="9" strokeLinecap="round" />
          <path d="M 910 790 C 936 796 942 824 916 838" fill="none" stroke="#927957" strokeWidth="3.6" strokeLinecap="round" />
          <path d="M 832 786 Q 850 760 876 780" fill="none" stroke="#071316" strokeWidth="11" strokeLinecap="round" />
          <path d="M 832 785 Q 850 764 876 781" fill="none" stroke="#947c5a" strokeWidth="4.4" strokeLinecap="round" />
          <path d="M 782 802 Q 780 790 796 786 L 898 780 Q 918 778 926 794 L 936 868 Q 932 884 914 888 L 798 890 Q 780 888 778 872 Z" fill="url(#corridorBagGradient)" stroke="#071316" strokeWidth="5.2" />
          <path d="M 788 800 Q 786 880 796 884 M 920 793 Q 932 866 918 880" fill="none" stroke="#b49d76" strokeWidth="1.8" strokeDasharray="4 4" opacity="0.6" />
          <path d="M 784 796 Q 850 772 924 790 L 920 822 Q 856 844 786 832 Z" fill="#8e7c5a" stroke="#071316" strokeWidth="4.5" />
          <path d="M 792 800 Q 850 780 916 795 M 792 826 Q 854 836 914 817" fill="none" stroke="#d2be94" strokeWidth="1.8" strokeDasharray="4 3" opacity="0.72" />
          <path d="M 795 796 Q 832 784 874 784 M 886 786 Q 904 788 916 793" fill="none" stroke="#bda67f" strokeWidth="2.4" strokeLinecap="round" opacity="0.58" />
          <path d="M 816 788 L 820 854 M 896 785 L 902 844" fill="none" stroke="#46392e" strokeWidth="10" strokeLinecap="round" />
          <path d="M 813 794 L 817 850 M 893 791 L 899 840" fill="none" stroke="#8f704f" strokeWidth="3.2" strokeLinecap="round" opacity="0.72" />
          <g fill="none" stroke="#c6a569" strokeWidth="4.5">
            <rect x="810" y="817" width="16" height="20" rx="3" />
            <rect x="890" y="809" width="16" height="19" rx="3" />
          </g>
          <path d="M 810 826 H 826 M 890 818 H 906" stroke="#e0c58e" strokeWidth="2" />
          <path d="M 830 842 Q 858 836 884 840 L 888 878 Q 858 884 830 878 Z" fill="#655b43" stroke="#071316" strokeWidth="3.8" />
          <path d="M 837 850 Q 858 846 878 850" fill="none" stroke="#c6a35f" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M 848 858 Q 859 852 870 858 Q 860 864 848 858 Z" fill="#b1915e" stroke="#071316" strokeWidth="1.8" />
          <path d="M 918 812 Q 938 820 940 842 Q 936 864 918 870 Z" fill="#5d543f" stroke="#071316" strokeWidth="4" />
          <circle cx="925" cy="839" r="11.5" fill="#1c3134" stroke="#071316" strokeWidth="3.4" />
          <circle cx="925" cy="839" r="6.5" fill="#4f6e6a" stroke="#a5beb6" strokeWidth="1.8" />
          <path d="M 925 827 V 829 M 937 839 H 935 M 925 851 V 849 M 913 839 H 915" stroke="#c0a572" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M 832 840 Q 850 832 876 838" fill="none" stroke="#a58e68" strokeWidth="2" opacity="0.56" />
          <g fill="#c8b893" opacity="0.76">
            <circle cx="804" cy="874" r="2.2" /><circle cx="850" cy="884" r="1.6" /><circle cx="914" cy="876" r="2" />
            <circle cx="826" cy="890" r="1.4" /><circle cx="878" cy="802" r="1.5" />
          </g>
          <path d="M 806 874 Q 808 886 812 892 M 876 886 Q 878 894 876 898" fill="none" stroke="#a7c8bf" strokeWidth="2" strokeLinecap="round" opacity="0.44" />
        </g>
        <g transform="rotate(-4 860 865)">
          <rect x="846" y="856" width="28" height="17" rx="1.5" fill="#d1be96" stroke="#483d2f" strokeWidth="2" />
        </g>
        <text x="860" y="870" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="11.5" fontWeight="700" letterSpacing="1" fill="#4e3c2c" transform="rotate(-4 860 865)">摄影</text>
      </g>

      {/* Haze, dust motes, cobwebs and stray rain drops near the openings */}
      <g fill="#ffe3a4" opacity="0.58">
        <circle cx="726" cy="322" r="2" /><circle cx="792" cy="378" r="1.4" /><circle cx="628" cy="394" r="1.7" />
        <circle cx="1044" cy="296" r="1.5" /><circle cx="1136" cy="350" r="1.4" /><circle cx="540" cy="352" r="1.5" />
        <circle cx="978" cy="318" r="1.8" /><circle cx="676" cy="456" r="1.3" /><circle cx="1276" cy="250" r="1.4" />
      </g>
      <g fill="#d6ebe5" opacity="0.56">
        <circle cx="286" cy="356" r="1.6" /><circle cx="318" cy="462" r="1.4" /><circle cx="246" cy="622" r="1.4" />
        <circle cx="280" cy="712" r="1.7" /><circle cx="342" cy="780" r="1.3" /><circle cx="156" cy="868" r="1.5" />
        <circle cx="1262" cy="856" r="1.4" /><circle cx="1450" cy="836" r="1.4" />
      </g>
      <g fill="none" strokeLinecap="round" filter="url(#ink-soft)">
        <g stroke="#b7c9bd" strokeWidth="1.6" opacity="0.26">
          <path d="M 0 0 L 140 0 M 0 0 L 118 54 M 0 0 L 78 88 M 0 0 L 30 104 M 0 0 L 0 118" />
          <path d="M 12 0 Q 38 36 92 64 M 0 42 Q 24 58 64 62 M 0 82 Q 14 92 26 96" />
        </g>
        <g stroke="#c3d1bd" strokeWidth="1.5" opacity="0.22">
          <path d="M 1600 0 L 1452 0 M 1600 0 L 1468 48 M 1600 0 L 1496 86 M 1600 0 L 1600 98" />
          <path d="M 1586 0 Q 1564 34 1528 58 M 1600 42 Q 1578 56 1544 62" />
        </g>
        <path d="M 1590 886 Q 1540 850 1520 884 Q 1548 924 1590 946" stroke="#b8c8b6" strokeWidth="1.6" opacity="0.22" />
        <path d="M 1502 886 Q 1526 868 1544 882 M 1572 926 Q 1560 902 1540 886" stroke="#b8c8b6" strokeWidth="1.5" opacity="0.2" />
      </g>
      <rect width="1600" height="1000" fill="url(#paper-fibers)" opacity="0.9" pointerEvents="none" />
      <rect x="0" y="0" width="1600" height="1000" fill="url(#hatch-dark)" opacity="0.28" pointerEvents="none" />
      <rect width="1600" height="1000" fill="url(#bottom-shade)" opacity="0.34" pointerEvents="none" />
      <rect width="1600" height="1000" fill="url(#vignette)" pointerEvents="none" />
    </svg>
  );
}
