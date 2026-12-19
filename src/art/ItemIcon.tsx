/**
 * 《雾屿回声》物品栏小图。
 * 原创内联 SVG，透明背景、无卡片底；每件物品保留独立轮廓与材质。
 * 本地 defs 以 itemIcon-<id>- 为前缀，避免与全局 ArtDefs 重名。
 */

import type { ReactNode } from "react";

const INK = "#0a191c";

/* ───────────────────────── 01 值班室铜钥匙 ───────────────────────── */
function BrassKeyIcon() {
  return (
    <g>
      <defs>
        <linearGradient id="itemIcon-brass_key-brass" x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor="#ffe3a3" />
          <stop offset="0.32" stopColor="#d7a558" />
          <stop offset="0.68" stopColor="#9a692f" />
          <stop offset="1" stopColor="#5f3c1b" />
        </linearGradient>
        <linearGradient id="itemIcon-brass_key-bit" x1="0" y1="0" x2="0.6" y2="1">
          <stop offset="0" stopColor="#c9984f" />
          <stop offset="0.55" stopColor="#98672f" />
          <stop offset="1" stopColor="#583619" />
        </linearGradient>
        <linearGradient id="itemIcon-brass_key-tag" x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#f3e3c0" />
          <stop offset="0.55" stopColor="#dcc79c" />
          <stop offset="1" stopColor="#b39a70" />
        </linearGradient>
      </defs>

      {/* 系着钥匙牌的细麻绳（背面一段） */}
      <path d="M42 89 C36 73 54 64 70 62" fill="none" stroke="#2a1e12" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
      <path d="M42 89 C36 73 54 64 70 62" fill="none" stroke="#a88a58" strokeWidth="2.2" strokeLinecap="round" />

      {/* 磨毛的旧纸钥匙牌 */}
      <g transform="rotate(-8 44 108)">
        <path d="M20 86 L30 80 H62 L70 88 V128 Q70 133 65 134 H22 Q16 134 16 128 V92 Z" transform="translate(3 4)" fill="#051215" opacity="0.32" />
        <path d="M20 86 L30 80 H62 L70 88 V128 Q70 133 65 134 H22 Q16 134 16 128 V92 Z" fill="url(#itemIcon-brass_key-tag)" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
        <path d="M27 94 L59 92.4" fill="none" stroke="#fff4d9" strokeWidth="1.2" opacity="0.55" strokeLinecap="round" />
        <path d="M21 96 V127 Q21 130 24 130" fill="none" stroke="#8c7657" strokeWidth="1" opacity="0.4" />
        <g fill="#8a6e4a" opacity="0.3">
          <circle cx="24" cy="122" r="1.2" /><circle cx="62" cy="92" r="0.8" /><circle cx="64" cy="126" r="1.1" />
        </g>
        <g fill="none" stroke="#8a724f" strokeWidth="0.8" opacity="0.4" strokeLinecap="round">
          <path d="M22 108 q6 -2 10 0 M50 126 q5 -3 10 -1 M39 96 q5 1 7 -1" />
        </g>
        <text x="43.5" y="119.6" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="18.5" fontWeight="700" letterSpacing="1" fill="#2e3635">值班</text>
        {/* 磨出毛边的角与边 */}
        <g fill="none" strokeLinecap="round">
          <path d="M19 133 q1.6 4.4 -0.6 7 M28 135 q1.8 3.6 0.2 6 M42 135 q1.4 3.6 0 6.6 M56 135 q1.6 3 0.4 6 M68 131 q3 2.4 4.6 4.8" stroke="#f2e3c4" strokeWidth="1.3" opacity="0.9" />
          <path d="M66 81 q3 1.4 5 3.4 M70 96 q3 0.4 4 1.6 M70 112 q2.6 0.6 3.4 1.4" stroke="#f2e3c4" strokeWidth="1.1" opacity="0.8" />
        </g>
        <path d="M20 86 L17 92 L16 101" fill="none" stroke="#8c7658" strokeWidth="1.1" opacity="0.5" />
        {/* 铜气眼与穿绳孔 */}
        <circle cx="44" cy="89.4" r="5.6" fill="#b48a4e" stroke="#422d16" strokeWidth="1.4" />
        <circle cx="44" cy="89.4" r="3.2" fill="#0b181b" stroke="#3a2712" strokeWidth="0.9" />
        <path d="M40.6 86.6 A4.4 4.4 0 0 1 45.6 85.2" fill="none" stroke="#ffe0a0" strokeWidth="1" opacity="0.7" strokeLinecap="round" />
      </g>

      {/* 钥匙本体：斜向的旧黄铜 */}
      <g transform="translate(52 46) rotate(42)">
        <g transform="translate(3 5)" fill="#041215" opacity="0.3">
          <circle r="25" /><rect x="20" y="-6" width="95" height="12" rx="3" />
          <path d="M83 5 L83 24 L90.4 24 L90.4 17 L97 17 L97 26 L110 26 L110 5 Z" />
        </g>
        {/* 钥匙齿 */}
        <path d="M83 4.6 L83 24 L90.4 24 L90.4 17 L97 17 L97 26 L110 26 L110 4.6 Z" fill="url(#itemIcon-brass_key-bit)" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
        <path d="M86 8 L86 21 M93 19 L93 22.6 M100 19 L100 23 M106 8 L106 22" fill="none" stroke="#ffe1a1" strokeWidth="1.1" opacity="0.42" strokeLinecap="round" />
        {/* 杆身 */}
        <rect x="35" y="-5.4" width="82" height="10.8" rx="3" fill="url(#itemIcon-brass_key-brass)" stroke={INK} strokeWidth="3" />
        <path d="M41 -2.3 H73 M82 -2.3 H111" fill="none" stroke="#ffe9b4" strokeWidth="1.6" opacity="0.65" strokeLinecap="round" />
        <path d="M42 2.6 H91 M99 2.6 H111" fill="none" stroke="#573716" strokeWidth="1.2" opacity="0.5" strokeLinecap="round" />
        {/* 轴环 */}
        <rect x="21" y="-8.4" width="9" height="16.8" rx="3.2" fill="url(#itemIcon-brass_key-brass)" stroke={INK} strokeWidth="2.6" />
        <rect x="31.4" y="-6.8" width="5.6" height="13.6" rx="2" fill="#d6a354" stroke={INK} strokeWidth="2.3" />
        <path d="M24 -6 V-2 M25.4 -6 V-2 M34.2 -4 V-1.4" fill="none" stroke="#fff0c2" strokeWidth="1" opacity="0.65" strokeLinecap="round" />
        {/* 钥匙环首 */}
        <circle r="25.2" fill="url(#itemIcon-brass_key-brass)" stroke={INK} strokeWidth="3.3" />
        <circle r="20.6" fill="none" stroke="#67421c" strokeWidth="1.4" opacity="0.65" />
        <path d="M-16.4 -13.4 A20.8 20.8 0 0 1 7.4 -20.2" fill="none" stroke="#fff2c2" strokeWidth="2.5" opacity="0.76" strokeLinecap="round" />
        <path d="M15 14.6 A20.4 20.4 0 0 1 -11.6 18.8" fill="none" stroke="#4e3115" strokeWidth="2.2" opacity="0.6" strokeLinecap="round" />
        <circle r="9.8" fill="#0b1a1e" stroke="#4e3317" strokeWidth="2.2" />
        <path d="M-6.6 -4.8 A8.4 8.4 0 0 1 1.4 -8.2" fill="none" stroke="#be9454" strokeWidth="1.3" opacity="0.6" strokeLinecap="round" />
        {/* 环首上的小圆珠与錾刻 */}
        {[45, 135, 225, 315].map((a) => (
          <circle key={a} cx={Math.cos((a * Math.PI) / 180) * 15.2} cy={Math.sin((a * Math.PI) / 180) * 15.2} r="1.5" fill="#6a451f" opacity="0.7" />
        ))}
        <g fill="none" stroke="#7a5124" strokeWidth="1.1" opacity="0.55" strokeLinecap="round">
          <path d="M-19.6 3.8 q4 3 8 .8 M-15.8 10.6 q3.4 1 5.6 -0.6 M4 20.2 q3.4 -1 5 -3.4" />
        </g>
        {/* 黄铜的亮斑与铜绿 */}
        <g fill="#4f8679" opacity="0.55">
          <ellipse cx="-7" cy="17.4" rx="3.4" ry="1.8" transform="rotate(-26 -7 17.4)" /><circle cx="5.6" cy="21.2" r="1.2" /><circle cx="56" cy="3.2" r="1.1" /><circle cx="101" cy="3.6" r="0.9" />
        </g>
        <g fill="#fff4cf" opacity="0.72">
          <circle cx="-17.2" cy="-10.2" r="1.5" /><circle cx="58" cy="-2.4" r="0.9" /><circle cx="4" cy="6.6" r="0.8" />
        </g>
      </g>

      {/* 绳扣：绕过轴环 */}
      <path d="M41 89 C38 79 48 67 61 63 C67 60 72 59 75 62 C79 66 72 70 66 68" fill="none" stroke="#2a1e12" strokeWidth="4" strokeLinecap="round" />
      <path d="M41 89 C38 79 48 67 61 63 C67 60 72 59 75 62 C79 66 72 70 66 68" fill="none" stroke="#b29562" strokeWidth="2.3" strokeLinecap="round" />
      <path d="M43 84 C44 76 53 67 63 64" fill="none" stroke="#e2c895" strokeWidth="0.8" strokeLinecap="round" opacity="0.7" />
      <ellipse cx="41" cy="89.4" rx="3.8" ry="2.8" fill="#a98a58" stroke="#302316" strokeWidth="1.2" />
    </g>
  );
}

/* ───────────────────────── 02 地下室钥匙 ───────────────────────── */
function BasementKeyIcon() {
  return (
    <g transform="translate(0 6)">
      <defs>
        <linearGradient id="itemIcon-basement_key-steel" x1="0" y1="0" x2="1" y2="0.2">
          <stop offset="0" stopColor="#dfe1cf" />
          <stop offset="0.35" stopColor="#a2b1aa" />
          <stop offset="0.72" stopColor="#5d7374" />
          <stop offset="1" stopColor="#2d454a" />
        </linearGradient>
        <linearGradient id="itemIcon-basement_key-bit" x1="0" y1="0" x2="1" y2="0.4">
          <stop offset="0" stopColor="#92a39d" />
          <stop offset="0.55" stopColor="#4e6568" />
          <stop offset="1" stopColor="#243c42" />
        </linearGradient>
        <linearGradient id="itemIcon-basement_key-enamel" x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#f1e8cf" />
          <stop offset="0.5" stopColor="#d6ceb2" />
          <stop offset="0.82" stopColor="#a9b09f" />
          <stop offset="1" stopColor="#87968f" />
        </linearGradient>
      </defs>

      {/* 铁丝连接的前后两段 */}
      <path d="M121 66 C112 55 90 55 76 60 C71 61 68 61 65 62" fill="none" stroke="#172326" strokeWidth="4" strokeLinecap="round" />
      <path d="M121 66 C112 55 90 55 76 60 C71 61 68 61 65 62" fill="none" stroke="#8a9f9b" strokeWidth="2" strokeLinecap="round" />
      <path d="M118 62 C107 56 90 56.6 78 60.4" fill="none" stroke="#d9e4d8" strokeWidth="0.8" strokeLinecap="round" opacity="0.65" />

      {/* B1 搪瓷牌 */}
      <g transform="rotate(6 120 86)">
        <rect x="96" y="60" width="52" height="49" rx="10" transform="translate(3 4)" fill="#051215" opacity="0.3" />
        <rect x="95" y="58" width="52" height="49" rx="10" fill="url(#itemIcon-basement_key-enamel)" stroke={INK} strokeWidth="2.9" />
        <rect x="99.6" y="62.6" width="42.8" height="39.8" rx="7" fill="none" stroke="#224555" strokeWidth="2.3" />
        <path d="M101 62.4 Q106 59.2 115 59.2" fill="none" stroke="#fffbe9" strokeWidth="2" opacity="0.7" strokeLinecap="round" />
        <path d="M104 102.6 Q123 105.6 140.4 101" fill="none" stroke="#657974" strokeWidth="1.3" opacity="0.35" strokeLinecap="round" />
        <text x="121" y="95.6" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="25" fontWeight="700" letterSpacing="1" fill="#204050">B1</text>
        {/* 磕掉的搪瓷与锈边 */}
        <path d="M137 58 C142 59 147 64 147 70 C143.6 72 140 68.4 138.6 65.4 C136.6 64 136.2 61 137 58 Z" fill="#433026" stroke="#a5684a" strokeWidth="0.9" />
        <path d="M95.4 99.6 C99 100 103 102 104.4 105.6 L97.6 107 Z" fill="#483329" stroke="#a7694c" strokeWidth="0.9" />
        <g fill="#533b2c" opacity="0.85"><circle cx="100" cy="69" r="1.2" /><circle cx="143" cy="95" r="1.4" /><circle cx="131" cy="104.2" r="0.9" /></g>
        <g fill="none" stroke="#6e5b47" strokeWidth="0.8" opacity="0.6" strokeLinecap="round">
          <path d="M134.4 66.4 Q139 70 140 77 M101.6 99.6 Q107 98 110.4 100" />
        </g>
        <circle cx="121.2" cy="66" r="3.6" fill="#0a171a" stroke="#5a4e39" strokeWidth="1.5" />
        <path d="M118.6 65.2 A3.2 3.2 0 0 1 122.6 63.6" fill="none" stroke="#b8c3b3" strokeWidth="1" opacity="0.7" strokeLinecap="round" />
        <g fill="#8c7353" opacity="0.32"><circle cx="104" cy="94" r="0.9" /><circle cx="137" cy="77" r="0.8" /><circle cx="129" cy="103" r="0.8" /></g>
      </g>

      {/* 长柄铁钥匙 */}
      <g transform="translate(72 30) rotate(12)">
        <g transform="translate(3 4)" fill="#041215" opacity="0.3">
          <ellipse cx="0" cy="-4" rx="21" ry="27" /><rect x="-6" y="22" width="12" height="88" rx="3" />
          <path d="M5 78 H24 V86 H15 V93 H27 V101 H17 V109 H5 Z" />
        </g>
        {/* 钥匙齿 */}
        <path d="M4.6 77 L24.4 77 L24.4 86 L15.6 86 L15.6 92.6 L27 92.6 L27 101.6 L17.6 101.6 L17.6 109 L4.6 109 Z" fill="url(#itemIcon-basement_key-bit)" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
        <path d="M8 80 V106 M19.4 80.6 V84 M21.6 96 V99.4" fill="none" stroke="#c9d8cc" strokeWidth="1.2" opacity="0.4" strokeLinecap="round" />
        {/* 长杆 */}
        <rect x="-5.2" y="30" width="10.4" height="80" rx="2.4" fill="url(#itemIcon-basement_key-steel)" stroke={INK} strokeWidth="2.8" />
        <path d="M-2.4 38 V104" fill="none" stroke="#f2f2df" strokeWidth="1.5" opacity="0.58" strokeLinecap="round" />
        <path d="M2.4 37 V102" fill="none" stroke="#12262b" strokeWidth="1.2" opacity="0.48" strokeLinecap="round" />
        <path d="M-2.8 52 L-2.8 70" fill="none" stroke="#172a2d" strokeWidth="1" opacity="0.5" />
        {/* 轴颈 */}
        <rect x="-9" y="22" width="18" height="7" rx="2.2" fill="#a7b6ae" stroke={INK} strokeWidth="2.4" />
        <rect x="-11" y="29" width="22" height="6.6" rx="2.4" fill="#70888a" stroke={INK} strokeWidth="2.4" />
        <path d="M-6 24.4 H4 M-8 31.6 H2" fill="none" stroke="#f0f0dc" strokeWidth="1.1" opacity="0.6" strokeLinecap="round" />
        {/* 椭圆环首 */}
        <path d="M0 -28 C14 -28 22 -17 22 -4 C22 7 17 18 9 22 C3 25 -4 25 -10 21 C-18 16 -22 7 -22 -4 C-22 -17 -14 -28 0 -28 Z" fill="url(#itemIcon-basement_key-steel)" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
        <ellipse cx="0" cy="-4.6" rx="8.6" ry="13.4" fill="#0a181c" stroke="#263c40" strokeWidth="1.8" />
        <path d="M-15.4 -16.6 C-9.4 -23 -1 -24 5 -22.4" fill="none" stroke="#f4f5e0" strokeWidth="2.3" opacity="0.64" strokeLinecap="round" />
        <path d="M12.6 12.8 C8.6 18.2 1 20.6 -4.8 19.6" fill="none" stroke="#13272c" strokeWidth="2" opacity="0.5" strokeLinecap="round" />
        <path d="M-9.6 -15.4 A11.4 11.4 0 0 1 1.2 -18.6" fill="none" stroke="#708b8c" strokeWidth="1.1" opacity="0.6" strokeLinecap="round" />
        <circle cx="-14.2" cy="0.6" r="1.6" fill="#1d3338" opacity="0.5" />
        {/* 锈斑与冷铁高光 */}
        <g fill="#9f5f42" opacity="0.55">
          <ellipse cx="12.4" cy="13.6" rx="4" ry="2.2" transform="rotate(-38 12.4 13.6)" /><circle cx="2.2" cy="45" r="1.3" /><circle cx="-2.8" cy="72" r="1.1" />
          <circle cx="16.6" cy="80.2" r="1.3" /><circle cx="10.4" cy="100" r="1.5" />
        </g>
        <g fill="#4f8b7d" opacity="0.45"><circle cx="-13.6" cy="9.4" r="1.5" /><circle cx="1.6" cy="60.4" r="1.1" /><circle cx="4.2" cy="89.4" r="1" /></g>
        <g fill="#f6f4df" opacity="0.7"><circle cx="-17.4" cy="-7.4" r="1.1" /><circle cx="-1.2" cy="40.4" r="0.9" /></g>
      </g>

      {/* 铁丝绕在轴颈上 */}
      <path d="M65 60 C60 61 60 68 67 70 C72 71 76 67 75 63" fill="none" stroke="#172326" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M65 60 C60 61 60 68 67 70 C72 71 76 67 75 63" fill="none" stroke="#9aaca6" strokeWidth="1.7" strokeLinecap="round" />
    </g>
  );
}

/* ───────────────────────── 03 半截铅笔 ───────────────────────── */
function PencilIcon() {
  return (
    <g>
      <defs>
        <linearGradient id="itemIcon-pencil-paint" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ca7a5c" />
          <stop offset="0.28" stopColor="#ab5a46" />
          <stop offset="0.62" stopColor="#8d4638" />
          <stop offset="1" stopColor="#5e2d27" />
        </linearGradient>
        <linearGradient id="itemIcon-pencil-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f5d9a9" />
          <stop offset="0.55" stopColor="#d9b17c" />
          <stop offset="1" stopColor="#aa7c50" />
        </linearGradient>
      </defs>

      <g transform="translate(27 95) rotate(-38)">
        {/* 铅笔在纸上的薄影 */}
        <g transform="translate(3 6)" fill="#041215" opacity="0.24">
          <path d="M10 4 L22 -9 H104 L129 -3 L136 0 L104 9.4 Z" />
        </g>
        {/* 断口：参差的木茬与露出的笔芯 */}
        <path d="M10 4 L13 -3.4 L16.6 0.6 L20 -8.4 L24 -9.4 L24 9.4 L19 8 L15.6 4.8 L12 7.6 Z" fill="url(#itemIcon-pencil-wood)" stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M11.6 1.8 L17.4 -1.6 L20 1.4 L20 4.2 L15 3.2 Z" fill="#4f4943" />
        <path d="M13.6 -2.8 L16.4 -2.4 M15.8 4.6 L17.4 6.4" fill="none" stroke="#8e6749" strokeWidth="1" strokeLinecap="round" />
        {/* 笔杆：半截红褐漆，磨掉了好几处 */}
        <rect x="23" y="-9.6" width="83" height="19.2" rx="1" fill="url(#itemIcon-pencil-paint)" stroke={INK} strokeWidth="2.8" />
        <path d="M27 -6.8 H101" fill="none" stroke="#f5d2a2" strokeWidth="1.7" opacity="0.6" strokeLinecap="round" />
        <path d="M28 -3.2 H104 M28 3.4 H104" fill="none" stroke="#421d1b" strokeWidth="1.15" opacity="0.5" />
        <path d="M29 6.6 H70 M78 6.6 H103" fill="none" stroke="#e0a27e" strokeWidth="0.9" opacity="0.24" strokeLinecap="round" />
        {/* 磕掉的漆与木纹 */}
        <path d="M31 -9.2 C33 -6.2 36 -5.8 38 -8.8 C40 -6.4 43 -5.8 46 -8.4 L46 -9.2 Z" fill="#d9b581" stroke="#7e5b3f" strokeWidth="0.8" />
        <path d="M74 9.2 C77 5.8 81 6 84 9.2 Z" fill="#d4ad7b" stroke="#74543b" strokeWidth="0.8" />
        <g fill="none" stroke="#d7a886" strokeWidth="0.8" opacity="0.5" strokeLinecap="round">
          <path d="M52 -1.6 l9 -0.6 M64 1.4 l6 -0.4 M88 -1.2 l7 0.2 M94 4.6 l5 -1.6 M80 1.2 l3 2" />
        </g>
        <g fill="#e6bd95" opacity="0.32"><circle cx="92" cy="-5.2" r="0.9" /><circle cx="58" cy="5" r="0.8" /><circle cx="99" cy="2" r="0.7" /></g>
        {/* 削尖的木头与石墨尖 */}
        <path d="M103.4 -9.6 C107.6 -6.6 104.4 -3.8 107.8 -0.8 C105 1.6 108.2 4.6 103.4 9.6 L104 9.6 L127 3.8 L135 0 L127 -3.8 L104 -9.6 Z" fill="url(#itemIcon-pencil-wood)" stroke="none" />
        <path d="M104 -9.6 C108.4 -6.6 105 -3.8 108.6 -0.6 C105.6 2.2 108.6 5.2 104 9.6" fill="none" stroke="#6d382e" strokeWidth="1.5" />
        <path d="M104.4 -9.6 L127.2 -3.8 L135 0 L127.2 3.8 L104.4 9.6" fill="none" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
        <path d="M111 -4.4 L125.6 -0.8 M112 3.4 L125 1" fill="none" stroke="#9b744d" strokeWidth="0.9" opacity="0.65" strokeLinecap="round" />
        <path d="M127.6 -3.8 L135.4 0 L127.6 3.8 Z" fill="#182427" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M128.6 -1.8 L133 0" fill="none" stroke="#93a5a0" strokeWidth="0.9" opacity="0.65" strokeLinecap="round" />
        <path d="M133.6 0.2 L137 0.4" fill="none" stroke="#1b2628" strokeWidth="2.2" strokeLinecap="round" />
        {/* 旧麻绳：两圈捆扎，绳头垂出 */}
        <g fill="none" strokeLinecap="round">
          <path d="M57 -11.6 C61 -4 61 4 57 11.8 M64 -11.6 C68 -4 68 4 64 11.8" stroke="#2a2118" strokeWidth="4.4" />
          <path d="M57 -11.6 C61 -4 61 4 57 11.8 M64 -11.6 C68 -4 68 4 64 11.8" stroke="#ac9262" strokeWidth="2.5" />
          <path d="M56.4 -8.4 C58.6 -4 58.8 0 58 3.2 M63.4 -8.2 C65.8 -3.8 65.8 0.4 64.8 3.8" stroke="#e3ca94" strokeWidth="0.8" opacity="0.7" />
          <path d="M58 12 C52 24 40 36 22 34 C10 32 8 19 17 14 C25 10 32 19 26 25" stroke="#1d1a15" strokeWidth="4.4" />
          <path d="M58 12 C52 24 40 36 22 34 C10 32 8 19 17 14 C25 10 32 19 26 25" stroke="#a88e5f" strokeWidth="2.5" />
          <path d="M57 13 C50 22 39 31 25 30.4 M21 15.8 C18 21 22.6 25.2 26.6 23.4" stroke="#e3ca94" strokeWidth="0.8" opacity="0.55" />
          <path d="M62 12 C71 24 88 27 97 42 C99 46 101 50 106 52" stroke="#1d1a15" strokeWidth="4.4" />
          <path d="M62 12 C71 24 88 27 97 42 C99 46 101 50 106 52" stroke="#a88e5f" strokeWidth="2.5" />
          <path d="M63 13 C72 22 86 25 95 38" stroke="#e3ca94" strokeWidth="0.8" opacity="0.55" />
        </g>
        <ellipse cx="61" cy="12" rx="6" ry="4.4" fill="#b09663" stroke="#2b2117" strokeWidth="1.9" />
        <path d="M58 11.4 q3 -1.8 6 -0.4" fill="none" stroke="#e6cd96" strokeWidth="1" opacity="0.65" strokeLinecap="round" />
      </g>
      {/* 笔尖旁的几点石墨灰 */}
      <g fill="#596764" opacity="0.48">
        <circle cx="139" cy="29" r="1.1" /><circle cx="143" cy="34" r="0.7" /><circle cx="134" cy="35" r="0.8" /><circle cx="146" cy="27" r="0.6" />
      </g>
      <path d="M143 38 q5 2 8 0" fill="none" stroke="#798883" strokeWidth="1" opacity="0.4" strokeLinecap="round" />
    </g>
  );
}

/* ───────────────────────── 04 空白借阅凭条 ───────────────────────── */
function BlankSlipIcon() {
  return (
    <g>
      <defs>
        <linearGradient id="itemIcon-blank_slip-paper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f8eed7" />
          <stop offset="0.5" stopColor="#ead8b2" />
          <stop offset="1" stopColor="#c5ad83" />
        </linearGradient>
      </defs>
      <g transform="rotate(7 80 80)">
        <path d="M45 13 L116 11 Q121 12 121 18 L119 82 L121 139 Q119 146 112 147 L51 148 Q44 148 43 141 L42 82 L41 21 Q41 14 45 13 Z" transform="translate(4 5)" fill="#041215" opacity="0.28" />
        <path d="M45 13 L116 11 Q121 12 121 18 L119 82 L121 139 Q119 146 112 147 L51 148 Q44 148 43 141 L42 82 L41 21 Q41 14 45 13 Z" fill="url(#itemIcon-blank_slip-paper)" stroke={INK} strokeWidth="2.7" strokeLinejoin="round" />
        <path d="M45 13 L116 11 Q121 12 121 18 L119 82 L121 139 Q119 146 112 147 L51 148 Q44 148 43 141 L42 82 L41 21 Q41 14 45 13 Z" fill="url(#paper-fibers)" opacity="0.6" />
        {/* 折角与纸纹 */}
        <path d="M42 28 L42 15 Q42 13.6 45 13 L59 12.6 Z" fill="#fdf6e4" stroke="#4a4334" strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M42 28 L59 12.6 L57 17 L47 25 Z" fill="#a28c69" opacity="0.35" />
        <path d="M80.2 15 C80.8 52 79.4 103 80.6 144" fill="none" stroke="#fff6df" strokeWidth="1.1" opacity="0.45" />
        <path d="M81.6 15 C82.2 52 80.8 103 82 144" fill="none" stroke="#7f6c4f" strokeWidth="0.8" opacity="0.22" />
        <path d="M46 94 C66 92.4 92 93.6 118 91.8" fill="none" stroke="#8e7a5a" strokeWidth="0.8" opacity="0.16" />
        <path d="M44 14 L44 58 M117 13 L118 44" fill="none" stroke="#fff8e6" strokeWidth="0.9" opacity="0.5" />
        {/* 顶部撕线 */}
        <g fill="#9d8765" opacity="0.55">
          {[52, 60, 68, 76, 84, 92, 100, 108, 114].map((x) => <circle key={x} cx={x} cy={25.2} r="0.85" />)}
        </g>
        {/* 印刷抬头 */}
        <text x="81.4" y="42.6" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="16" fontWeight="700" letterSpacing="2.2" fill="#233536">借阅凭条</text>
        <path d="M52 48.4 L111 47.8" fill="none" stroke="#9c473c" strokeWidth="1.2" opacity="0.85" />
        <path d="M52 51.2 L111 50.6" fill="none" stroke="#4d5e56" strokeWidth="0.6" opacity="0.65" />
        {/* 空白栏位 */}
        <g fontFamily="KaiTi, STKaiti, serif" fontSize="10.2" letterSpacing="0.8" fill="#675a48">
          <text fontFamily="KaiTi, STKaiti, serif" x="51" y="67">姓名</text><text fontFamily="KaiTi, STKaiti, serif" x="51" y="85">证号</text><text fontFamily="KaiTi, STKaiti, serif" x="51" y="103">书名</text><text fontFamily="KaiTi, STKaiti, serif" x="51" y="121">借期</text>
        </g>
        <g fill="none" stroke="#6c6657" strokeWidth="0.95" strokeDasharray="1.4 2.7" opacity="0.72">
          <path d="M76 68 L109 67.6" /><path d="M76 86 L109 85.6" /><path d="M76 104 L109 103.6" /><path d="M76 122 L109 121.6" />
        </g>
        {/* 空印格 */}
        <rect x="86" y="129" width="22" height="11.6" rx="1" fill="none" stroke="#9e4a3e" strokeWidth="0.8" opacity="0.42" transform="rotate(-3 97 135)" />
        <g fill="none" stroke="#8d7758" strokeWidth="0.8" opacity="0.35" strokeLinecap="round">
          <path d="M51 133 H78 M51 140 H76" />
        </g>
        {/* 右下角卷起的纸边 */}
        <path d="M121 131 C120 138 115.6 143.6 108 147 L121 145 Z" fill="#f9efd8" stroke="#4f4535" strokeWidth="1.3" strokeLinejoin="round" />
        <path d="M121 131 C119.6 138 114.6 142.6 108 147 L113 146.4 Z" fill="#957f5e" opacity="0.38" />
        <g fill="#836d4e" opacity="0.3">
          <circle cx="54" cy="58" r="0.9" /><circle cx="105" cy="77" r="0.7" /><circle cx="62" cy="118" r="0.8" /><circle cx="111" cy="112" r="0.6" />
        </g>
        <g fill="none" stroke="#8c7352" strokeWidth="0.8" opacity="0.3" strokeLinecap="round">
          <path d="M56 75 q6 -2 11 0 M93 94 q5 -2 9 0 M59 126 q4 1 8 -1" />
        </g>
      </g>
    </g>
  );
}

/* ───────────────────────── 05 姓名拓印包 ───────────────────────── */
function RubbingKitIcon() {
  return (
    <g>
      <defs>
        <linearGradient id="itemIcon-rubbing_kit-paper" x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#f5e8ca" />
          <stop offset="0.45" stopColor="#dfcaa2" />
          <stop offset="1" stopColor="#ad9876" />
        </linearGradient>
        <linearGradient id="itemIcon-rubbing_kit-paint" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#cb7a5c" />
          <stop offset="0.5" stopColor="#a55442" />
          <stop offset="1" stopColor="#612e28" />
        </linearGradient>
        <linearGradient id="itemIcon-rubbing_kit-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2d5a5" />
          <stop offset="1" stopColor="#ac8157" />
        </linearGradient>
      </defs>
      <g transform="translate(86 80) rotate(-41)">
        {/* 卷筒与铅笔的投影 */}
        <g transform="translate(3 6)" fill="#041215" opacity="0.25">
          <rect x="-31" y="-17" width="76" height="37" rx="17" />
          <path d="M-79 0 L-60 -6.6 H-34 V6.6 H-60 Z" />
        </g>
        {/* 露出一截的铅笔：笔尖朝左下 */}
        <path d="M-60 -6.6 L-74 -2.8 L-80.6 0 L-74 2.8 L-60 6.6 Z" fill="url(#itemIcon-rubbing_kit-wood)" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <path d="M-74.6 -2 L-80.8 0 L-74.6 2 Z" fill="#192528" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M-63 -3.6 L-72 -1.6" fill="none" stroke="#916b49" strokeWidth="0.9" opacity="0.6" strokeLinecap="round" />
        <rect x="-60" y="-6.6" width="36" height="13.2" rx="1" fill="url(#itemIcon-rubbing_kit-paint)" stroke={INK} strokeWidth="2.4" />
        <path d="M-58 -4.6 H-40" fill="none" stroke="#f2cfa5" strokeWidth="1.3" opacity="0.6" strokeLinecap="round" />
        <path d="M-58 -1.8 H-36 M-58 2.2 H-36" fill="none" stroke="#3f1c1b" strokeWidth="0.9" opacity="0.5" />
        <path d="M-60 -6.6 C-56.2 -4.2 -57 -1.8 -59 0 C-56.6 2.2 -57 4.4 -60 6.6" fill="none" stroke="#5c2c25" strokeWidth="1.8" />

        {/* 卷成筒的薄凭条 */}
        <path d="M-34 -18 C-10 -21 16 -22 40 -19 C47 -16 49 -8 48 2 C48 11 44 17 38 19 C18 21 -8 20 -32 18 C-38 12 -39 2 -38 -8 C-38 -13 -37 -16 -34 -18 Z" fill="url(#itemIcon-rubbing_kit-paper)" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
        {/* 卷口：一层层纸的螺旋 */}
        <ellipse cx="38.4" cy="0" rx="9.8" ry="19.4" fill="#ddcaa5" stroke={INK} strokeWidth="2.5" />
        <path d="M41 -16.4 C35 -12 33.4 -3 36 7 C38.4 14.4 44 15.6 45.6 9.6 C47 4 44.4 -4.6 41.2 -9 C39 -11.4 36.6 -8 37.6 -2.6 C38.8 3 42 4.4 43.6 1" fill="none" stroke="#675640" strokeWidth="1.7" strokeLinecap="round" opacity="0.85" />
        <path d="M42.8 -14.8 C40 -10 39.4 -5 40.6 0" fill="none" stroke="#fff3d6" strokeWidth="1.1" opacity="0.65" strokeLinecap="round" />
        <ellipse cx="34" cy="0" rx="3.6" ry="18.6" fill="#8f7c5e" opacity="0.16" />

        {/* 纸筒表面的高光、折印与石墨蹭痕 */}
        <path d="M-31 -15.6 C-8 -18.4 14 -19.2 34 -17.2" fill="none" stroke="#fff7df" strokeWidth="1.5" opacity="0.6" strokeLinecap="round" />
        <path d="M-29 16 C-8 18 15 18.2 34 16.8" fill="none" stroke="#63513e" strokeWidth="1.4" opacity="0.36" strokeLinecap="round" />
        <g fill="none" strokeLinecap="round">
          <path d="M-26 -13 L-6 12 M-4 -17 L20 14 M16 -16 L36 8 M-31 5 L-11 17" stroke="#8a7658" strokeWidth="0.85" opacity="0.36" />
          <path d="M-24 -12.4 L-4 12.6 M-2 -16.4 L22 14.4" stroke="#fff5d9" strokeWidth="0.8" opacity="0.36" />
        </g>
        <g fill="#56615d" opacity="0.2">
          <ellipse cx="8" cy="-5" rx="16" ry="5" transform="rotate(8 8 -5)" /><ellipse cx="25" cy="9" rx="10" ry="3.4" /><ellipse cx="-16" cy="9" rx="9" ry="3" />
        </g>
        <g fill="none" stroke="#475350" strokeWidth="1.1" strokeLinecap="round" opacity="0.35">
          <path d="M-12 -6 l6 2 l5 -2 l6 2 M16 4 l5 1.4 l4 -1.6 M-2 6 l5 1 l5 -1.4" />
        </g>
        {/* 捆住纸卷的麻绳 */}
        <g fill="none" strokeLinecap="round">
          <path d="M7 -20.8 C3.4 -9 3.4 9 7 20.8 M13.4 -20.8 C9.8 -9 9.8 9 13.4 20.8" stroke="#2b2118" strokeWidth="4.6" />
          <path d="M7 -20.8 C3.4 -9 3.4 9 7 20.8 M13.4 -20.8 C9.8 -9 9.8 9 13.4 20.8" stroke="#b19562" strokeWidth="2.6" />
          <path d="M6 -17.6 C4 3 4 12 5.8 17.8 M12.4 -17.6 C10.4 3 10.4 12 12 17.8" stroke="#e7cd97" strokeWidth="0.8" opacity="0.65" />
          <path d="M10 21 C2 29 11 41 22 37 C29 33 27 25 20 25 C15 25 14 32 19 34" stroke="#241b14" strokeWidth="4.4" />
          <path d="M10 21 C2 29 11 41 22 37 C29 33 27 25 20 25 C15 25 14 32 19 34" stroke="#ad915f" strokeWidth="2.5" />
          <path d="M11 22 C6 26 7 32 11 35.4 M21 26.6 C24 29 24 32 22.6 34.2" stroke="#e7cd97" strokeWidth="0.8" opacity="0.6" />
          <path d="M11 21 C20 26 26 33 37 33 C44 32 46 25 42 21" stroke="#241b14" strokeWidth="4.4" />
          <path d="M11 21 C20 26 26 33 37 33 C44 32 46 25 42 21" stroke="#ad915f" strokeWidth="2.5" />
          <path d="M17 23.6 C24 28 30 30.6 36 30.8" stroke="#e7cd97" strokeWidth="0.8" opacity="0.6" />
        </g>
        <ellipse cx="10" cy="21.8" rx="6.2" ry="4.4" fill="#b39663" stroke="#2a2016" strokeWidth="2" />
        <path d="M7 21 q3 -2 6 -0.4" fill="none" stroke="#efd7a1" strokeWidth="1" opacity="0.65" strokeLinecap="round" />
      </g>
    </g>
  );
}

/* ───────────────────────── 06 / 08 旧手电（没电 / 已点亮） ───────────────────────── */
function FlashlightDrawing({ p, lit }: { p: string; lit: boolean }) {
  return (
    <>
      <defs>
        <linearGradient id={`${p}-metal`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={lit ? "#fff4d4" : "#c7d0bc"} />
          <stop offset="0.25" stopColor={lit ? "#d7d4b5" : "#90a49a"} />
          <stop offset="0.58" stopColor={lit ? "#8e9e90" : "#617b7b"} />
          <stop offset="0.83" stopColor={lit ? "#405b5c" : "#334e52"} />
          <stop offset="1" stopColor={lit ? "#1f3a40" : "#192f35"} />
        </linearGradient>
        <linearGradient id={`${p}-bezel`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={lit ? "#e3c990" : "#8fa29a"} />
          <stop offset="0.4" stopColor={lit ? "#9a8f70" : "#576f70"} />
          <stop offset="1" stopColor={lit ? "#2d3c3c" : "#1b3238"} />
        </linearGradient>
        <radialGradient id={`${p}-lens`} cx="0.42" cy="0.4" r="0.66">
          {lit ? (
            <>
              <stop offset="0" stopColor="#fffbe3" />
              <stop offset="0.28" stopColor="#ffe6a0" />
              <stop offset="0.55" stopColor="#ffc05d" />
              <stop offset="0.82" stopColor="#e3913c" />
              <stop offset="1" stopColor="#a95a2c" />
            </>
          ) : (
            <>
              <stop offset="0" stopColor="#86a59e" />
              <stop offset="0.38" stopColor="#45676a" />
              <stop offset="0.78" stopColor="#18343c" />
              <stop offset="1" stopColor="#0b1d24" />
            </>
          )}
        </radialGradient>
        <radialGradient id={`${p}-glow`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffe6a3" stopOpacity="0.72" />
          <stop offset="0.45" stopColor="#f2b45d" stopOpacity="0.3" />
          <stop offset="1" stopColor="#e6a34f" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${p}-beam`} x1="64" y1="0" x2="103" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#fff1b9" stopOpacity="0.88" />
          <stop offset="0.36" stopColor="#ffd57e" stopOpacity="0.5" />
          <stop offset="0.75" stopColor="#f0b058" stopOpacity="0.16" />
          <stop offset="1" stopColor="#e6a34f" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g transform="translate(74 86) rotate(-36) scale(0.92)">
        {lit && (
          <g>
            <ellipse cx="67" cy="0" rx="22" ry="28" fill={`url(#${p}-glow)`} />
            <path d="M65.6 -16 L97 -27 L92.6 -16 L67.4 -5 Z" fill={`url(#${p}-beam)`} />
            <path d="M68 -4 L101 -3.4 L95.4 6 L69 4 Z" fill={`url(#${p}-beam)`} />
            <path d="M67.4 9 L92 17.2 L85 22.4 L65.8 14 Z" fill={`url(#${p}-beam)`} />
          </g>
        )}
        {/* 投影 */}
        <g transform="translate(3 6)" fill="#031013" opacity="0.28">
          <rect x="-66" y="-11" width="22" height="22" rx="4.5" />
          <rect x="-48" y="-10" width="76" height="20" rx="3" />
          <path d="M27.4 -10 L48 -22 Q55.6 -24 55.6 -17.4 V17.4 Q55.6 24 48 22 L27.4 10 Z" />
          <rect x="52.6" y="-25" width="11" height="50" rx="4" />
        </g>
        {/* 尾盖与挂环 */}
        <circle cx="-68.4" cy="0" r="4.4" fill="none" stroke={INK} strokeWidth="4" />
        <circle cx="-68.4" cy="0" r="4.4" fill="none" stroke={lit ? "#c3bfa0" : "#6e8786"} strokeWidth="1.7" />
        <rect x="-66.4" y="-11" width="21" height="22" rx="4.4" fill={`url(#${p}-metal)`} stroke={INK} strokeWidth="3" />
        <g fill="none" strokeLinecap="round">
          <path d="M-62 -8 V8 M-58.4 -8 V8 M-54.8 -8 V8 M-51.2 -8 V8" stroke={INK} strokeWidth="1.2" opacity="0.45" />
          <path d="M-60.2 -7 V6 M-56.6 -7 V6 M-53 -7 V6" stroke={lit ? "#fff1d1" : "#b3c6b6"} strokeWidth="0.8" opacity="0.4" />
          <path d="M-59 -8.4 H-51" stroke="#fff1d1" strokeWidth="1.1" opacity={lit ? "0.65" : "0.4"} />
        </g>
        {/* 筒身 */}
        <rect x="-48" y="-9.8" width="77" height="19.6" rx="2.8" fill={`url(#${p}-metal)`} stroke={INK} strokeWidth="3" />
        <path d="M-43 -6.1 H25" fill="none" stroke={lit ? "#fff3d4" : "#d2ddcb"} strokeWidth="1.7" opacity={lit ? "0.72" : "0.42"} strokeLinecap="round" />
        <path d="M-43 6.2 H22" fill="none" stroke="#061416" strokeWidth="1.3" opacity="0.42" strokeLinecap="round" />
        <path d="M-46 0 H-30" fill="none" stroke="#061416" strokeWidth="1" opacity="0.25" />
        {/* 滚花握把 */}
        <g fill="none" strokeLinecap="round">
          <path d="M-12 -6.4 H23 M-12 -3.2 H23 M-12 0 H23 M-12 3.2 H23 M-12 6.4 H23" stroke="#0a2024" strokeWidth="1.3" opacity={lit ? "0.32" : "0.42"} strokeDasharray="1.1 2.5" />
          <path d="M-11 -6.4 H23 M-11 -3.2 H23 M-11 0 H23 M-11 3.2 H23" stroke="#fff0cf" strokeWidth="0.7" opacity={lit ? "0.3" : "0.16"} strokeDasharray="1 2.6" transform="translate(0.6 1.5)" />
          <path d="M-13 -10 V10 M24 -10 V10" stroke={INK} strokeWidth="1.3" opacity="0.4" />
        </g>
        {/* 刻在筒身上的小闪电（通电后才亮） */}
        <path d="M4 -7.6 L-2.4 1.4 H2.8 L0.6 8 L8.4 -2 H3.4 Z" fill={lit ? "#ffdf98" : "#8ba196"} stroke={lit ? "#a06a31" : "#314e52"} strokeWidth="0.9" strokeLinejoin="round" opacity={lit ? "0.95" : "0.55"} />
        {/* 开关座与按钮 */}
        <rect x="-27" y="-11.2" width="12.6" height="22.4" rx="2.4" fill={`url(#${p}-metal)`} stroke={INK} strokeWidth="2.8" />
        <path d="M-24 -8.6 V8.4" fill="none" stroke={lit ? "#fff2d2" : "#c1d0bf"} strokeWidth="1.2" opacity="0.45" strokeLinecap="round" />
        <path d="M-17.4 -9.4 V9.4" fill="none" stroke="#07171a" strokeWidth="1.1" opacity="0.4" />
        <rect x="-23.4" y="-15.8" width="5.8" height="6.2" rx="1.6" fill={lit ? "#e8b25d" : "#78614c"} stroke={INK} strokeWidth="2.1" />
        <path d="M-22.2 -14.4 H-19.2" fill="none" stroke={lit ? "#fff3c7" : "#c5b293"} strokeWidth="0.9" opacity="0.7" strokeLinecap="round" />
        {/* 灯头与压圈 */}
        <path d="M27.4 -9.8 L48 -21.6 Q55.6 -24 55.6 -17.4 V17.4 Q55.6 24 48 21.6 L27.4 9.8 Z" fill={`url(#${p}-metal)`} stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <path d="M30 -8.4 L49 -19.2" fill="none" stroke={lit ? "#fff6da" : "#d7e0cf"} strokeWidth="1.9" opacity={lit ? "0.72" : "0.42"} strokeLinecap="round" />
        <path d="M30 8.2 L48 19.2" fill="none" stroke="#061416" strokeWidth="1.8" opacity="0.45" strokeLinecap="round" />
        <path d="M37 -12.6 Q40 -6 39.6 0 Q40 6 37.4 12.6" fill="none" stroke="#07181b" strokeWidth="1.1" opacity="0.32" />
        <path d="M42 -15.4 Q45.4 -7 45 0 Q45.4 7 42.2 15.4" fill="none" stroke="#07181b" strokeWidth="1.1" opacity="0.24" />
        <rect x="52.6" y="-25" width="10.6" height="50" rx="4" fill={`url(#${p}-bezel)`} stroke={INK} strokeWidth="3" />
        <g fill="none" strokeLinecap="round">
          <path d="M55.2 -21 V21 M57.6 -22 V22 M60 -21 V21" stroke="#061416" strokeWidth="1.15" opacity="0.42" />
          <path d="M56.4 -20 V19 M58.8 -20.6 V20" stroke={lit ? "#fff0c8" : "#b7c8b9"} strokeWidth="0.8" opacity="0.36" />
        </g>
        {/* 灯罩玻璃 */}
        <ellipse cx="63.2" cy="0" rx="4.7" ry="20.4" fill={`url(#${p}-lens)`} stroke={INK} strokeWidth="2.7" />
        {lit ? (
          <>
            <ellipse cx="63.6" cy="-1" rx="2.6" ry="14.8" fill="#fff5c1" opacity="0.5" />
            <path d="M62.4 -16 C64.6 -10 64.8 8 62.8 16" fill="none" stroke="#fffbe5" strokeWidth="1.3" opacity="0.85" strokeLinecap="round" />
            <path d="M61.4 10 C61.4 13 62 15.4 62.8 16.8" fill="none" stroke="#fffbdc" strokeWidth="1.4" opacity="0.65" strokeLinecap="round" />
            <g fill="#fff8d6" opacity="0.85"><circle cx="62.4" cy="-11" r="0.9" /><circle cx="63" cy="5" r="0.7" /></g>
          </>
        ) : (
          <>
            {/* 没电的暗玻璃：雨汽与灰尘 */}
            <ellipse cx="62.4" cy="-6" rx="2.2" ry="8.4" fill="#c8d8cb" opacity="0.24" />
            <path d="M61.8 -15 C63.6 -9 63.6 7 62.2 15" fill="none" stroke="#c7d8cb" strokeWidth="1" opacity="0.34" strokeLinecap="round" />
            <g fill="#d4e0d2" opacity="0.58"><circle cx="62.2" cy="-9.4" r="1.3" /><circle cx="63.2" cy="1.4" r="1" /><circle cx="62.4" cy="9.6" r="1.5" /><circle cx="61.8" cy="12.8" r="0.6" /></g>
            <g fill="#07171b" opacity="0.5"><circle cx="62.4" cy="-5" r="1.4" /><circle cx="63.2" cy="7" r="1.1" /></g>
            <path d="M63.4 12 C62.6 14 62.8 16.8 63.6 18.4" fill="none" stroke="#a9c2b8" strokeWidth="0.9" opacity="0.45" strokeLinecap="round" />
          </>
        )}
        {/* 没电的旧手电：积灰、锈点与蛛丝 */}
        {!lit && (
          <>
            <g fill="#d8c39a" opacity="0.4">
              <circle cx="-38" cy="-4" r="1" /><circle cx="-32" cy="3.2" r="0.7" /><circle cx="-15" cy="-7.4" r="0.8" /><circle cx="15" cy="4.4" r="0.9" />
              <circle cx="46" cy="-7.4" r="0.8" /><circle cx="34" cy="6" r="0.9" /><circle cx="56.4" cy="8.4" r="0.7" /><circle cx="-53" cy="4.2" r="0.8" />
            </g>
            <g fill="#9d5c43" opacity="0.52">
              <ellipse cx="28.6" cy="-8.8" rx="3" ry="1.3" transform="rotate(28 28.6 -8.8)" /><circle cx="-45.6" cy="6.2" r="1.5" /><circle cx="52.6" cy="18.2" r="1.4" /><circle cx="-18.6" cy="-9" r="1.1" />
            </g>
            <g fill="none" stroke="#c1cfbe" strokeLinecap="round" opacity="0.42">
              <path d="M55.6 -25 C53 -32 45 -35 37 -32 M47 -33 l-2 -4 M42 -32.6 l-1.4 3.2 M50 -33 l3.6 -2.4" strokeWidth="0.9" />
              <path d="M-15 10 C-8 13 -2 12.4 5 10.4" strokeWidth="0.8" opacity="0.55" />
            </g>
            <g fill="none" stroke="#788e8b" strokeLinecap="round" opacity="0.35">
              <path d="M-39 -2.6 l7 3 M-33 5.4 l5 -1.6 M44 2.4 l6 -2.4" strokeWidth="0.8" />
            </g>
          </>
        )}
        {/* 点亮后的高光与星芒 */}
        {lit && (
          <>
            <g fill="none" strokeLinecap="round">
              <path d="M31 -7.6 L45 -15.6" stroke="#fff9df" strokeWidth="1.4" opacity="0.75" />
              <path d="M54.4 -22.4 V-15 M53 -19.4 H58.4" stroke="#ffe5a8" strokeWidth="1.1" opacity="0.7" />
            </g>
            <path d="M77 -34 l1.7 4.5 l4.7 1.7 l-4.7 1.7 l-1.7 4.5 l-1.7 -4.5 l-4.7 -1.7 l4.7 -1.7 Z" fill="#fff0b3" opacity="0.88" />
            <path d="M91 -12 l1.2 3.2 l3.4 1.2 l-3.4 1.2 l-1.2 3.2 l-1.2 -3.2 l-3.4 -1.2 l3.4 -1.2 Z" fill="#ffe9a4" opacity="0.72" />
            <g fill="#fff2bc" opacity="0.68"><circle cx="70" cy="-30" r="1.2" /><circle cx="84" cy="23" r="1" /><circle cx="96" cy="5" r="0.9" /></g>
          </>
        )}
      </g>
    </>
  );
}

/* ───────────────────────── 07 两节旧电池 ───────────────────────── */
function BatteryAAIcon() {
  const battery = (key: string, tx: number, ty: number, rot: number, shadow = false) => (
    <g key={key} transform={`translate(${tx} ${ty}) rotate(${rot})`} opacity={shadow ? 0.28 : 1} fill={shadow ? "#031013" : undefined}>
      {shadow ? (
        <>
          <rect x="-47.6" y="-12.5" width="88" height="25" rx="4" />
          <rect x="44.6" y="-5" width="6" height="10" rx="2.6" />
        </>
      ) : (
        <>
          {/* 负极钢壳 */}
          <path d="M-43.6 -12.5 H-34.6 V12.5 H-43.6 Q-48 12.5 -48 8 V-8 Q-48 -12.5 -43.6 -12.5 Z" fill="url(#itemIcon-battery_aa-steel)" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M-44.4 -9.4 H-39 M-44.4 -6.6 H-36" fill="none" stroke="#fbf9e7" strokeWidth="1" opacity="0.62" strokeLinecap="round" />
          <path d="M-40.6 6.8 H-37.6 M-39 9.2 H-36.6" fill="none" stroke="#162c30" strokeWidth="1.2" opacity="0.5" strokeLinecap="round" />
          {/* 深青外皮 */}
          <rect x="-36" y="-12.5" width="74" height="25" fill="url(#itemIcon-battery_aa-wrap)" />
          <rect x="-10" y="-12.5" width="22" height="25" fill="url(#itemIcon-battery_aa-gold)" />
          <path d="M-36 -12.5 H38 M-36 12.5 H38" fill="none" stroke={INK} strokeWidth="2.8" />
          <path d="M-34 -9.8 H34" fill="none" stroke="#fff2d1" strokeWidth="2" opacity="0.36" strokeLinecap="round" />
          <path d="M-34 9.8 H34" fill="none" stroke="#04161b" strokeWidth="3" opacity="0.34" strokeLinecap="round" />
          <path d="M-10 -12.2 V12.2 M12 -12.2 V12.2" fill="none" stroke="#2d2016" strokeWidth="1" opacity="0.42" />
          {/* 锌锰电池的记号：正负与闪电 */}
          <path d="M20.4 -6.4 H28 M24.2 -10.2 V-2.6" fill="none" stroke="#ffe6b7" strokeWidth="2.1" strokeLinecap="round" opacity="0.82" />
          <path d="M-28 -6.4 H-20.4" fill="none" stroke="#f2dcb3" strokeWidth="2.1" strokeLinecap="round" opacity="0.72" />
          <path d="M1.6 -8.2 L-4.8 1 H0.2 L-2.2 8.6 L6.2 -2 H1.4 Z" fill="#223d40" stroke="#10292c" strokeWidth="0.8" strokeLinejoin="round" />
          <path d="M0.2 -5 L-2.4 0.2" fill="none" stroke="#f3d594" strokeWidth="0.8" opacity="0.65" strokeLinecap="round" />
          {/* 正极铜帽与凸点 */}
          <path d="M38 -12.5 H43.6 Q46.6 -12.5 46.6 -9.4 V9.4 Q46.6 12.5 43.6 12.5 H38 Z" fill="url(#itemIcon-battery_aa-copper)" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
          <rect x="45.4" y="-5.1" width="5.8" height="10.2" rx="2.7" fill="url(#itemIcon-battery_aa-copper)" stroke={INK} strokeWidth="2.4" />
          <path d="M39.4 -9.4 H44.2" fill="none" stroke="#ffe1b4" strokeWidth="1.3" opacity="0.65" strokeLinecap="round" />
          <path d="M47.4 -2.6 H49.2" fill="none" stroke="#fff0cd" strokeWidth="1" opacity="0.6" strokeLinecap="round" />
          <path d="M-35 -7.2 V-2 M-33 -7.2 V-1" fill="none" stroke="#05171c" strokeWidth="1" opacity="0.3" />
          {/* 潮气水珠、旧痕 */}
          <g>
            <ellipse cx="-21.4" cy="3.8" rx="2.9" ry="1.8" fill="#0a2429" opacity="0.5" />
            <ellipse cx="-21.8" cy="3.4" rx="2.5" ry="1.5" fill="#a9d4cc" opacity="0.55" />
            <circle cx="-22.6" cy="3" r="0.75" fill="#fff7da" opacity="0.8" />
            <ellipse cx="22.4" cy="6.2" rx="2" ry="1.3" fill="#0a2429" opacity="0.45" />
            <ellipse cx="22.1" cy="5.9" rx="1.7" ry="1.1" fill="#9fcbc4" opacity="0.55" />
            <circle cx="21.5" cy="5.6" r="0.5" fill="#fff7da" opacity="0.8" />
            <ellipse cx="-28.6" cy="-2" rx="1.4" ry="1" fill="#a9d4cc" opacity="0.45" />
          </g>
          <g fill="#9c5b3d" opacity="0.55">
            <circle cx="37.4" cy="7.4" r="1.4" /><circle cx="41.2" cy="-6.2" r="0.8" /><circle cx="-36" cy="7.8" r="1.1" />
          </g>
          <g fill="#4f8d7e" opacity="0.5"><circle cx="38.8" cy="9.6" r="1" /><circle cx="-35.4" cy="-8.6" r="0.9" /><circle cx="15.6" cy="8.8" r="0.8" /></g>
          <g fill="#e5bb91" opacity="0.35"><circle cx="-14" cy="5" r="0.8" /><circle cx="27" cy="-2.4" r="0.7" /><circle cx="6" cy="5.6" r="0.8" /></g>
        </>
      )}
    </g>
  );
  return (
    <g>
      <defs>
        <linearGradient id="itemIcon-battery_aa-wrap" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7aa9a2" />
          <stop offset="0.22" stopColor="#447e7a" />
          <stop offset="0.58" stopColor="#225158" />
          <stop offset="1" stopColor="#0c2931" />
        </linearGradient>
        <linearGradient id="itemIcon-battery_aa-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffdf9e" />
          <stop offset="0.3" stopColor="#dcaa62" />
          <stop offset="0.66" stopColor="#a66c36" />
          <stop offset="1" stopColor="#643d22" />
        </linearGradient>
        <linearGradient id="itemIcon-battery_aa-copper" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd19a" />
          <stop offset="0.3" stopColor="#df9860" />
          <stop offset="0.68" stopColor="#a55b38" />
          <stop offset="1" stopColor="#683624" />
        </linearGradient>
        <linearGradient id="itemIcon-battery_aa-steel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2f2df" />
          <stop offset="0.34" stopColor="#b0beb7" />
          <stop offset="0.72" stopColor="#647d7d" />
          <stop offset="1" stopColor="#314a50" />
        </linearGradient>
      </defs>
      <ellipse cx="81" cy="104" rx="53" ry="31" fill="#031013" opacity="0.24" transform="rotate(6 81 104)" />
      {battery("bottom-shadow", 84, 104, 24, true)}
      {battery("top-shadow", 78, 69, -25, true)}
      {battery("bottom", 82, 101, 24)}
      {battery("top", 76, 66, -25)}
    </g>
  );
}

/* ───────────────────────── 09 / 11 旧相机（空灯座 / 装好闪光泡） ───────────────────────── */
function CameraDrawing({ p, flash }: { p: string; flash: boolean }) {
  return (
    <g transform={flash ? "translate(80 105) scale(0.9) translate(-80 -92)" : "translate(80 96) scale(1.02) translate(-80 -90)"}>
      <defs>
        <linearGradient id={`${p}-leather`} x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#3b5556" />
          <stop offset="0.45" stopColor="#20383d" />
          <stop offset="1" stopColor="#0c1e23" />
        </linearGradient>
        <linearGradient id={`${p}-silver`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6f2dd" />
          <stop offset="0.35" stopColor="#cfd4c4" />
          <stop offset="0.68" stopColor="#889b98" />
          <stop offset="1" stopColor="#4b6568" />
        </linearGradient>
        <linearGradient id={`${p}-ring`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e3e5d2" />
          <stop offset="0.42" stopColor="#8ea3a0" />
          <stop offset="0.78" stopColor="#3f5b60" />
          <stop offset="1" stopColor="#1a333a" />
        </linearGradient>
        <radialGradient id={`${p}-glass`} cx="0.4" cy="0.36" r="0.68">
          <stop offset="0" stopColor={flash ? "#c2e6df" : "#8dbfc0"} />
          <stop offset="0.32" stopColor={flash ? "#5b9aa3" : "#3f7e8a"} />
          <stop offset="0.72" stopColor="#173e50" />
          <stop offset="1" stopColor="#071c28" />
        </radialGradient>
        <radialGradient id={`${p}-flashglow`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff6d7" stopOpacity="0.95" />
          <stop offset="0.38" stopColor="#ffe3a0" stopOpacity="0.55" />
          <stop offset="1" stopColor="#f2bd6e" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${p}-flashcube`} x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#f6f5e2" />
          <stop offset="0.42" stopColor="#c3ded6" />
          <stop offset="1" stopColor="#5f9197" />
        </linearGradient>
        <linearGradient id={`${p}-flashside`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#86b3b1" />
          <stop offset="0.55" stopColor="#4b7d83" />
          <stop offset="1" stopColor="#244c58" />
        </linearGradient>
      </defs>

      {/* 机身背后的一点落影 */}
      <rect x="26" y="66" width="112" height="64" rx="11" fill="#031013" opacity="0.26" transform="translate(3 5)" />

      {/* 闪光灯座：空着，或已扣进一枚方形闪光泡 */}
      <rect x="63" y="42" width="36" height="9" rx="2.4" fill={`url(#${p}-silver)`} stroke={INK} strokeWidth="2.5" />
      <path d="M69 45 H93" fill="none" stroke="#fff8df" strokeWidth="1.1" opacity="0.65" strokeLinecap="round" />
      {!flash ? (
        <>
          <rect x="69" y="38.6" width="24" height="5" rx="1.4" fill="#0a1b20" stroke={INK} strokeWidth="1.7" />
          <rect x="73" y="41.2" width="5" height="2" rx="0.7" fill="#c69b59" />
          <rect x="84" y="41.2" width="5" height="2" rx="0.7" fill="#c69b59" />
          <path d="M70 35.6 Q81 32.6 92 35.6" fill="none" stroke="#8ea4a0" strokeWidth="1.8" opacity="0.4" strokeLinecap="round" />
        </>
      ) : (
        <>
          {/* 插进灯座的卡脚 */}
          <rect x="72.4" y="33" width="17.6" height="12" rx="2.2" fill={`url(#${p}-silver)`} stroke={INK} strokeWidth="2.2" />
          <path d="M75.6 36 V42 M86.4 36 V42" fill="none" stroke="#172b2f" strokeWidth="1.2" opacity="0.5" />
          <circle cx="82" cy="19" r="31" fill={`url(#${p}-flashglow)`} />
          {/* 方形闪光泡（小立方体） */}
          <path d="M59 28 L68 12 H101 L96 26 Z" fill={`url(#${p}-flashcube)`} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M96 26 L101 12 L102 29 L97 41 Z" fill={`url(#${p}-flashside)`} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="57" y="25" width="40" height="27" rx="3.6" fill={`url(#${p}-flashcube)`} stroke={INK} strokeWidth="2.5" />
          <path d="M62 28 L94 28" fill="none" stroke="#fffbe8" strokeWidth="1.2" opacity="0.75" strokeLinecap="round" />
          <path d="M69 39 Q77 33 85 39 Q77 45 69 39 Z" fill="#fff8dc" opacity="0.62" />
          <path d="M69 40 l4 -2.2 l3 2.2 l-3 2.2 l-4 -2.2 l4 -2.2 l4 2.2 l3 -2.2 l-3 2.2 l-4 -2.2 Z" fill="none" stroke="#e6a64f" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M63 45 L85 29" fill="none" stroke="#ffffff" strokeWidth="1.3" opacity="0.44" strokeLinecap="round" />
          <path d="M91 31 l2 4.8 l4.8 2 l-4.8 2 l-2 4.8 l-2 -4.8 l-4.8 -2 l4.8 -2 Z" fill="#fff5cb" opacity="0.9" />
        </>
      )}

      {/* 机顶与手柄 */}
      <rect x="34" y="48" width="94" height="25" rx="5.4" fill={`url(#${p}-silver)`} stroke={INK} strokeWidth="2.8" />
      <path d="M38.6 51 H88" fill="none" stroke="#fffbe8" strokeWidth="1.5" opacity="0.68" strokeLinecap="round" />
      <rect x="37" y="43.6" width="13" height="6.4" rx="2" fill={`url(#${p}-silver)`} stroke={INK} strokeWidth="2.1" />
      <path d="M39.6 45.8 H45" fill="none" stroke="#fff9e4" strokeWidth="0.9" opacity="0.7" strokeLinecap="round" />
      {/* 快门钮 */}
      <rect x="92.6" y="38.8" width="10.4" height="9.2" rx="2.6" fill={`url(#${p}-silver)`} stroke={INK} strokeWidth="2.2" />
      <ellipse cx="97.8" cy="38.8" rx="5.2" ry="2.7" fill="#d9c69c" stroke={INK} strokeWidth="2" />
      {/* 卷片扳手 */}
      <path d="M109 50 C114 45 123 41 133 39" fill="none" stroke={INK} strokeWidth="6.6" strokeLinecap="round" />
      <path d="M109 50 C114 45 123 41 133 39" fill="none" stroke="#b9c5b9" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M121 43 C125 41 130 39.6 134 38.6" fill="none" stroke="#f4f3dd" strokeWidth="1" opacity="0.6" strokeLinecap="round" />
      <ellipse cx="133.4" cy="39.4" rx="6.2" ry="4.6" fill="#253b3e" stroke={INK} strokeWidth="2" transform="rotate(-12 133.4 39.4)" />
      <ellipse cx="132.2" cy="38.2" rx="2.8" ry="1.5" fill="#6e8784" opacity="0.55" transform="rotate(-12 132.2 38.2)" />
      {/* 倒片轴 */}
      <rect x="43" y="38.6" width="8" height="9" rx="2" fill={`url(#${p}-silver)`} stroke={INK} strokeWidth="2.1" />
      <path d="M45 41 H49" fill="none" stroke="#fff7df" strokeWidth="0.9" opacity="0.6" />
      {/* 取景窗、测距窗 */}
      <rect x="103" y="52.4" width="21" height="12" rx="2.4" fill="#0c2026" stroke="#15292c" strokeWidth="1.6" />
      <rect x="104.6" y="54" width="17.8" height="8.8" rx="1.6" fill={`url(#${p}-glass)`} opacity="0.8" />
      <path d="M106.6 61 L113 55" fill="none" stroke="#e2f4e9" strokeWidth="1.1" opacity="0.55" strokeLinecap="round" />
      <rect x="39" y="53.4" width="11.4" height="7.6" rx="1.6" fill="#0c2026" stroke="#1e3336" strokeWidth="1.3" />
      <rect x="40.4" y="54.8" width="8.6" height="4.8" rx="1" fill="#5e8d92" opacity="0.55" />
      <path d="M108 57 H118" fill="none" stroke="#f4efda" strokeWidth="0.8" opacity="0.4" strokeLinecap="round" />

      {/* 蒙皮的机身 */}
      <rect x="25" y="62" width="110" height="61" rx="10" fill={`url(#${p}-leather)`} stroke={INK} strokeWidth="3.2" />
      <rect x="29" y="66" width="102" height="53" rx="7" fill="none" stroke="#8fa6a2" strokeWidth="1.1" opacity="0.26" />
      <path d="M29.6 65.2 H94" fill="none" stroke="#c7d6cc" strokeWidth="1.4" opacity="0.35" strokeLinecap="round" />
      {/* 皮革纹 */}
      <g fill="none" stroke="#07171b" strokeWidth="1" opacity="0.4" strokeDasharray="0.9 3.2" strokeLinecap="round">
        <path d="M33 76 H130 M33 83 H130 M33 90 H130 M33 97 H130 M33 104 H130 M33 111 H130 M33 117 H130" />
      </g>
      <g fill="none" stroke="#8ea7a3" strokeWidth="0.8" opacity="0.24" strokeDasharray="0.8 3.6" strokeLinecap="round">
        <path d="M34 78.4 H129 M34 85.4 H129 M34 92.4 H129 M34 99.4 H129 M34 106.4 H129 M34 113.4 H129" />
      </g>
      {/* 底部金属条与背带环 */}
      <rect x="26" y="119.6" width="108" height="6.4" rx="3" fill={`url(#${p}-silver)`} stroke={INK} strokeWidth="2.2" />
      <path d="M33 122.2 H72" fill="none" stroke="#fff6de" strokeWidth="1" opacity="0.55" strokeLinecap="round" />
      <circle cx="28.6" cy="64" r="4.2" fill="none" stroke={INK} strokeWidth="3.2" />
      <circle cx="28.6" cy="64" r="4.2" fill="none" stroke="#899e9b" strokeWidth="1.4" />
      <circle cx="131.4" cy="64" r="4.2" fill="none" stroke={INK} strokeWidth="3.2" />
      <circle cx="131.4" cy="64" r="4.2" fill="none" stroke="#899e9b" strokeWidth="1.4" />
      {/* 右侧小铭牌 */}
      <rect x="113" y="80" width="15" height="13" rx="2" fill={`url(#${p}-silver)`} stroke={INK} strokeWidth="1.7" />
      <path d="M116 84 H125 M116 87.4 H123" fill="none" stroke="#334b4e" strokeWidth="1" opacity="0.65" strokeLinecap="round" />
      <g fill="#d8b16d" opacity="0.75"><circle cx="118" cy="90.6" r="0.8" /><circle cx="123" cy="90.6" r="0.8" /></g>
      {/* 镜头：金属压环、滚花对焦环、内玻璃 */}
      <circle cx="82" cy="93" r="30.4" fill="#031013" opacity="0.35" transform="translate(2.4 3.4)" />
      <circle cx="82" cy="93" r="29.4" fill={`url(#${p}-ring)`} stroke={INK} strokeWidth="3.1" />
      <circle cx="82" cy="93" r="24.6" fill="#102a2e" stroke={INK} strokeWidth="2.2" />
      {/* 对焦环滚花 */}
      <g fill="none" strokeLinecap="round">
        {Array.from({ length: 20 }, (_, i) => {
          const a = (i / 20) * Math.PI * 2;
          return (
            <path
              key={i}
              d={`M${(82 + Math.cos(a) * 25.6).toFixed(1)} ${(93 + Math.sin(a) * 25.6).toFixed(1)} L${(82 + Math.cos(a) * 28.4).toFixed(1)} ${(93 + Math.sin(a) * 28.4).toFixed(1)}`}
              stroke={i % 2 === 0 ? "#06171b" : "#d9decb"}
              strokeWidth="1.2"
              opacity={i % 2 === 0 ? "0.62" : "0.35"}
            />
          );
        })}
      </g>
      <circle cx="82" cy="93" r="22.4" fill={`url(#${p}-ring)`} stroke={INK} strokeWidth="2.4" />
      <circle cx="82" cy="93" r="18.8" fill={`url(#${p}-glass)`} stroke="#0a1e25" strokeWidth="2.2" />
      {/* 镜片镀膜反光、光圈叶与高光 */}
      <path d="M67.4 93 C69.4 82.6 78 76.4 87 78.2" fill="none" stroke="#e3f2e8" strokeWidth="1.7" opacity="0.58" strokeLinecap="round" />
      <path d="M90.6 84.8 C96.4 88 99 95.6 96 102" fill="none" stroke="#8bd0c6" strokeWidth="1.3" opacity="0.4" strokeLinecap="round" />
      <path d="M74 97.4 C77 101.6 82.4 103.8 87 102.6" fill="none" stroke="#1f5967" strokeWidth="1.4" opacity="0.55" strokeLinecap="round" />
      <g fill="none" stroke="#0c2734" strokeWidth="0.9" opacity="0.4">
        <path d="M82 84 L77.6 91.4 L82 99 L86.4 91.4 Z" />
      </g>
      <ellipse cx="80.6" cy="87.4" rx="3.6" ry="2.2" fill="#f4f8e7" opacity="0.34" transform="rotate(-30 80.6 87.4)" />
      <circle cx="89.4" cy="101.6" r="1.4" fill="#e3f0df" opacity="0.42" />
      <path d="M60 84.4 A25 25 0 0 1 79.6 68.8" fill="none" stroke="#fff7df" strokeWidth="1.7" opacity="0.62" strokeLinecap="round" />
      <path d="M104 99.6 A23 23 0 0 1 97.8 112.6" fill="none" stroke="#06171b" strokeWidth="2.4" opacity="0.4" strokeLinecap="round" />
      {flash && <circle cx="82" cy="93" r="22" fill="none" stroke="#ffe6a5" strokeWidth="1.1" opacity="0.35" />}
      {/* 机身上的磨痕与高光 */}
      <g fill="none" stroke="#dae2d1" strokeWidth="0.9" opacity="0.35" strokeLinecap="round">
        <path d="M37 71.4 l9 -1.6 M108 116 l10 -2 M42 116.4 l6 -1.2" />
      </g>
      <g fill="#9c5e43" opacity="0.5"><circle cx="30.6" cy="115.6" r="1.5" /><circle cx="128" cy="72.4" r="1.2" /><circle cx="36" cy="67.8" r="0.9" /></g>
      <g fill="#e8d4a7" opacity="0.45"><circle cx="44" cy="59" r="0.8" /><circle cx="116" cy="47.6" r="0.8" /><circle cx="24.6" cy="102.6" r="0.7" /></g>
    </g>
  );
}

function OldCameraIcon() {
  return <CameraDrawing p="itemIcon-old_camera" flash={false} />;
}

function CameraReadyIcon() {
  return <CameraDrawing p="itemIcon-camera_ready" flash />;
}

/* ───────────────────────── 10 方形闪光泡 ───────────────────────── */
function FlashBulbIcon() {
  return (
    <g>
      <defs>
        <linearGradient id="itemIcon-flash_bulb-front" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#dcf0e8" />
          <stop offset="0.4" stopColor="#a3c9c7" />
          <stop offset="0.78" stopColor="#608f98" />
          <stop offset="1" stopColor="#3e6a76" />
        </linearGradient>
        <linearGradient id="itemIcon-flash_bulb-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fbf9e8" />
          <stop offset="0.55" stopColor="#d4e8de" />
          <stop offset="1" stopColor="#96c0bd" />
        </linearGradient>
        <linearGradient id="itemIcon-flash_bulb-side" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7eafb0" />
          <stop offset="0.6" stopColor="#407581" />
          <stop offset="1" stopColor="#214c5b" />
        </linearGradient>
        <linearGradient id="itemIcon-flash_bulb-base" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe6a8" />
          <stop offset="0.35" stopColor="#d6a55b" />
          <stop offset="0.72" stopColor="#946a38" />
          <stop offset="1" stopColor="#5e4021" />
        </linearGradient>
        <linearGradient id="itemIcon-flash_bulb-pin" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f4edcd" />
          <stop offset="0.5" stopColor="#b6b494" />
          <stop offset="1" stopColor="#6e786d" />
        </linearGradient>
        <radialGradient id="itemIcon-flash_bulb-filament" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff2bb" stopOpacity="0.85" />
          <stop offset="0.5" stopColor="#f6c46d" stopOpacity="0.35" />
          <stop offset="1" stopColor="#eda44f" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* 一点透明玻璃体的柔影 */}
      <path d="M42 50 L60 32 H122 L110 48 V114 L102 118 Z" fill="#031013" opacity="0.2" transform="translate(3 4)" />

      {/* 立方玻璃罩的顶面、侧面、正面 */}
      <path d="M36 44 L54 25 H118 L102 44 Z" fill="url(#itemIcon-flash_bulb-top)" fillOpacity="0.88" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
      <path d="M102 44 L118 25 V92 L102 110 Z" fill="url(#itemIcon-flash_bulb-side)" fillOpacity="0.92" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
      <rect x="36" y="44" width="66" height="66" rx="5.4" fill="url(#itemIcon-flash_bulb-front)" fillOpacity="0.93" stroke={INK} strokeWidth="3.2" />

      {/* 玻璃的厚度、棱边亮线与内反光 */}
      <path d="M38.4 45.6 H98 M56 28.2 H115" fill="none" stroke="#fffae8" strokeWidth="1.5" opacity="0.72" strokeLinecap="round" />
      <path d="M104.2 48 L114.8 32.4 V86" fill="none" stroke="#d1e8df" strokeWidth="1.2" opacity="0.5" strokeLinecap="round" />
      <path d="M41.4 48 L57.4 30.4 H77" fill="none" stroke="#ffffff" strokeWidth="1.1" opacity="0.42" strokeLinecap="round" />
      <rect x="41.6" y="49.6" width="54.8" height="54.8" rx="3" fill="none" stroke="#e5f4e9" strokeWidth="1.15" opacity="0.36" />
      {/* 正面里镀银的反射面 */}
      <path d="M69 50.4 L96 77.2 L69 104 L42 77.2 Z" fill="#e4f1e8" opacity="0.2" stroke="#f3f8e8" strokeWidth="0.9" strokeLinejoin="round" />
      <path d="M42 50 H69 L42 77.2 Z" fill="#f8f7e4" opacity="0.3" />
      <path d="M96 50 H69 V77.2 Z" fill="#eef7ec" opacity="0.15" />
      <path d="M42 104 H69 V77.2 Z" fill="#f2f5e1" opacity="0.14" />
      <path d="M96 104 H69 V77.2 Z" fill="#173f4e" opacity="0.2" />
      <path d="M43 100 L95 51" fill="none" stroke="#fbf3db" strokeWidth="0.9" opacity="0.26" />
      {/* 灯丝与支架 */}
      <ellipse cx="69" cy="77" rx="21" ry="18" fill="url(#itemIcon-flash_bulb-filament)" />
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M47 73 H55 M49 73 V82 M52 73 V83" stroke="#3e5f65" strokeWidth="1.5" opacity="0.7" />
        <path d="M55 77 H91" stroke="#5b4c2f" strokeWidth="3.4" opacity="0.65" />
        <path d="M55 77 L59 71.6 L63 82.4 L67 71.6 L71 82.4 L75 71.6 L79 82.4 L83 71.6 L87 82.4 L91 77" stroke="#e6a755" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M57 74.6 L59 71.6 L61 76" stroke="#fff1bd" strokeWidth="0.9" opacity="0.75" />
        <path d="M91 77 V68 M91 77 V86" stroke="#3e5f65" strokeWidth="1.3" opacity="0.65" />
      </g>
      <circle cx="69" cy="77" r="2.6" fill="#fff1bd" opacity="0.34" />

      {/* 玻璃高光：没有裂纹，只有完好的一道斜光 */}
      <path d="M43.8 69 L62 49.2 H68 L46.6 72.4 Z" fill="#fff9e7" opacity="0.42" />
      <path d="M47.4 101.4 L94.4 51.4" fill="none" stroke="#fff9e5" strokeWidth="1.2" opacity="0.42" strokeLinecap="round" />
      <path d="M86.6 99.4 L93.6 91.8" fill="none" stroke="#d9ebe2" strokeWidth="1.1" opacity="0.32" strokeLinecap="round" />
      <path d="M93.4 56.4 L99 50.8 L98.4 57.4 Z" fill="#fff8e2" opacity="0.45" />
      <path d="M40.4 50.2 l1.6 -4.2 l1.6 4.2 l4.2 1.6 l-4.2 1.6 l-1.6 4.2 l-1.6 -4.2 l-4.2 -1.6 Z" fill="#fffbe8" opacity="0.9" transform="translate(3 -2)" />
      <circle cx="98.6" cy="37.4" r="1.3" fill="#fff9e5" opacity="0.8" />
      <circle cx="108.6" cy="62.4" r="1" fill="#d5ebe2" opacity="0.6" />
      <circle cx="100" cy="98.6" r="0.9" fill="#fff4d8" opacity="0.55" />

      {/* 黄铜灯座与两根接脚 */}
      <ellipse cx="79" cy="137" rx="28" ry="5.4" fill="#031013" opacity="0.24" />
      <rect x="63.4" y="133" width="9" height="6.6" rx="2.8" fill="url(#itemIcon-flash_bulb-pin)" stroke={INK} strokeWidth="2.2" />
      <rect x="83.8" y="133" width="9" height="6.6" rx="2.8" fill="url(#itemIcon-flash_bulb-pin)" stroke={INK} strokeWidth="2.2" />
      <path d="M61.4 110.6 H92.4 L97.4 118.6 H57.4 Z" fill="url(#itemIcon-flash_bulb-base)" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      <path d="M64.4 113 H90.6" fill="none" stroke="#fff0c2" strokeWidth="1.1" opacity="0.6" strokeLinecap="round" />
      <path d="M56.6 118 C58.6 115.8 62 117 64 119.4 V129.4 Q64 132.6 67.2 132.6 H90.8 Q94 132.6 94 129.4 V119.4 C96 117 99.4 115.8 101.4 118 C99 116.6 96.6 117 94.6 119 H57.4 C56 117.6 56 117 56.6 118 Z" fill="#0a1c20" opacity="0.2" />
      <rect x="56" y="117.6" width="49" height="15.4" rx="4.6" fill="url(#itemIcon-flash_bulb-base)" stroke={INK} strokeWidth="2.9" />
      <g fill="none" strokeLinecap="round">
        <path d="M62.6 120.4 V130.2 M68.4 120.4 V130.2 M74.2 120.4 V130.2 M80 120.4 V130.2 M85.8 120.4 V130.2 M91.6 120.4 V130.2 M97.4 120.4 V130.2" stroke="#4f361d" strokeWidth="1.15" opacity="0.48" />
        <path d="M63.6 121.4 V129 M69.4 121.4 V129 M75.2 121.4 V129 M81 121.4 V129 M86.8 121.4 V129 M92.6 121.4 V129" stroke="#ffe9b5" strokeWidth="0.8" opacity="0.4" />
        <path d="M60 121.6 Q62 119.4 66 119.2 H89" stroke="#fff2c8" strokeWidth="1.2" opacity="0.56" />
      </g>
      <g fill="#9a5c40" opacity="0.55"><circle cx="61" cy="128.6" r="1.5" /><circle cx="99.4" cy="124.6" r="1.3" /><circle cx="89" cy="130.4" r="1" /></g>
      <g fill="#4c8d80" opacity="0.5"><circle cx="59" cy="122.4" r="1.1" /><circle cx="97" cy="128.6" r="1" /><circle cx="72.4" cy="127.6" r="0.8" /></g>
      <path d="M88.4 132.6 H92.4 M68 132.6 H72" fill="none" stroke="#fff0bf" strokeWidth="1" opacity="0.5" strokeLinecap="round" />
    </g>
  );
}

/* ───────────────────────── 12 / 14 旧式对讲机（没电 / 回响电台） ───────────────────────── */
function RadioDrawing({ p, on }: { p: string; on: boolean }) {
  return (
    <g>
      <defs>
        <linearGradient id={`${p}-body`} x1="0" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor={on ? "#7da095" : "#66817a"} />
          <stop offset="0.26" stopColor={on ? "#426c68" : "#385653"} />
          <stop offset="0.62" stopColor={on ? "#204444" : "#203b3c"} />
          <stop offset="1" stopColor={on ? "#0f282d" : "#0b2025"} />
        </linearGradient>
        <linearGradient id={`${p}-cap`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={on ? "#47686a" : "#354e51"} />
          <stop offset="0.45" stopColor={on ? "#29464a" : "#223b3f"} />
          <stop offset="1" stopColor="#0c2025" />
        </linearGradient>
        <linearGradient id={`${p}-knob`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={on ? "#cbb587" : "#9c8c6f"} />
          <stop offset="0.45" stopColor={on ? "#94805d" : "#756751"} />
          <stop offset="1" stopColor="#443d32" />
        </linearGradient>
        <linearGradient id={`${p}-screen`} x1="0" y1="0" x2="0" y2="1">
          {on ? (
            <>
              <stop offset="0" stopColor="#fff1b9" />
              <stop offset="0.45" stopColor="#f6bd63" />
              <stop offset="1" stopColor="#d2823c" />
            </>
          ) : (
            <>
              <stop offset="0" stopColor="#214045" />
              <stop offset="0.55" stopColor="#102a30" />
              <stop offset="1" stopColor="#0a1c22" />
            </>
          )}
        </linearGradient>
        <linearGradient id={`${p}-label`} x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor={on ? "#f1e2bd" : "#d9c8a5"} />
          <stop offset="1" stopColor={on ? "#bfa77f" : "#9d8d70"} />
        </linearGradient>
        <linearGradient id={`${p}-pack`} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#8b7957" />
          <stop offset="0.45" stopColor="#5b5746" />
          <stop offset="1" stopColor="#2b3f3e" />
        </linearGradient>
        <linearGradient id={`${p}-copper`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe1a6" />
          <stop offset="0.45" stopColor="#d49b58" />
          <stop offset="1" stopColor="#88552e" />
        </linearGradient>
        <radialGradient id={`${p}-glow`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffd98a" stopOpacity="0.5" />
          <stop offset="0.5" stopColor="#f2b05b" stopOpacity="0.18" />
          <stop offset="1" stopColor="#f2b05b" stopOpacity="0" />
        </radialGradient>
      </defs>

      <g transform="rotate(-3 80 84)">
        {/* 投影 */}
        <g fill="#031013" opacity="0.26" transform="translate(3 5)">
          <rect x="28" y="48" width="104" height="96" rx="13" />
          <rect x="18" y="80" width="16" height="27" rx="4" />
        </g>

        {/* 按讲键 */}
        <rect x="19" y="81" width="15" height="25" rx="4.2" fill={on ? "#9c5843" : "#744b3e"} stroke={INK} strokeWidth="2.6" />
        <path d="M22.6 85.4 V101.4" fill="none" stroke={on ? "#e7ae86" : "#a58773"} strokeWidth="1.3" opacity="0.55" strokeLinecap="round" />
        <path d="M26.4 86 H30 M26.4 91 H30 M26.4 96 H30" fill="none" stroke="#2b1918" strokeWidth="1.2" opacity="0.55" strokeLinecap="round" />

        {/* 短天线 */}
        <g transform="rotate(-6 46 48)">
          <rect x="40.6" y="9" width="11.2" height="39" rx="5.2" fill={`url(#${p}-cap)`} stroke={INK} strokeWidth="2.9" />
          <g fill="none" strokeLinecap="round">
            <path d="M42.8 17.4 H49.6 M42.6 23 H49.8 M42.6 28.6 H49.8 M42.6 34.2 H49.8 M42.6 39.8 H49.8" stroke="#061519" strokeWidth="1.2" opacity="0.55" />
            <path d="M43.4 15.4 C42.6 20 42.6 28 43.4 34" stroke={on ? "#b7d0c1" : "#97aaa3"} strokeWidth="1.3" opacity="0.45" />
          </g>
          <rect x="37.4" y="43" width="17.6" height="8.4" rx="2.6" fill={`url(#${p}-knob)`} stroke={INK} strokeWidth="2.5" />
          <path d="M40 45.8 H51" fill="none" stroke="#f5e4b7" strokeWidth="1" opacity="0.5" strokeLinecap="round" />
        </g>

        {/* 顶部旋钮 */}
        <rect x="78" y="35.4" width="14.6" height="13.6" rx="3" fill={`url(#${p}-knob)`} stroke={INK} strokeWidth="2.6" />
        <g fill="none" strokeLinecap="round"><path d="M82 38 V44.6 M86 38 V44.6 M90 38 V44.6" stroke="#2e261c" strokeWidth="1.1" opacity="0.55" /><path d="M81 37.4 H85" stroke="#f9e7be" strokeWidth="0.9" opacity="0.5" /></g>
        <rect x="102" y="34" width="24.4" height="15" rx="3.4" fill={`url(#${p}-knob)`} stroke={INK} strokeWidth="2.8" />
        <g fill="none" strokeLinecap="round">
          <path d="M106.6 37 V46 M111 37 V46 M115.4 37 V46 M119.8 37 V46 M123.6 37 V46" stroke="#2e261c" strokeWidth="1.15" opacity="0.55" />
          <path d="M105.4 36.4 H111" stroke="#f9e7be" strokeWidth="0.9" opacity="0.5" />
        </g>
        <path d="M114 37.8 L116.6 33.2 L119.2 37.8 Z" fill={on ? "#ffe3a1" : "#d7c097"} stroke={INK} strokeWidth="1.3" strokeLinejoin="round" />

        {/* 机身 */}
        <rect x="28" y="48" width="104" height="96" rx="13" fill={`url(#${p}-body)`} stroke={INK} strokeWidth="3.3" />
        <path d="M35.6 57.4 Q35.6 52.4 42.4 52.4 H84" fill="none" stroke={on ? "#d5e6d6" : "#b4c5b9"} strokeWidth="1.8" opacity={on ? "0.56" : "0.38"} strokeLinecap="round" />
        <path d="M128.6 126 V134" fill="none" stroke={on ? "#8fc4bb" : "#6b918b"} strokeWidth="1.4" opacity="0.4" strokeLinecap="round" />
        <path d="M33.4 128 Q34 137.6 44 139.4" fill="none" stroke="#061418" strokeWidth="2.4" opacity="0.45" strokeLinecap="round" />
        <g fill="none" stroke="#06171b" strokeWidth="1.1" opacity="0.38" strokeLinecap="round">
          <path d="M128.8 78 H131 M128.8 85 H131 M128.8 92 H131 M128.8 99 H131 M128.8 106 H131" />
        </g>

        {/* 扬声器格栅 */}
        <rect x="39" y="58" width="48" height="48" rx="6.4" fill="#0a2024" stroke="#07171a" strokeWidth="2.4" />
        <path d="M42 61.4 H75" fill="none" stroke="#6d938a" strokeWidth="1" opacity="0.42" strokeLinecap="round" />
        <g fill="#061418" stroke="#6e8b83" strokeWidth="0.65" strokeOpacity="0.5">
          {[65, 71.4, 77.8, 84.2, 90.6, 97].map((y) => <rect key={y} x="45.6" y={y} width="34.8" height="3.4" rx="1.7" />)}
        </g>
        <g fill="#95b2a8" opacity="0.22">
          <circle cx="74.4" cy="62.4" r="1" /><circle cx="70.4" cy="101.6" r="0.8" /><circle cx="46.8" cy="101.4" r="0.7" />
        </g>

        {/* 小屏幕：没电时是暗的；“回响电台”亮起琥珀色背光 */}
        {on && <ellipse cx="109.4" cy="67" rx="27" ry="21" fill={`url(#${p}-glow)`} />}
        <rect x="93" y="57.8" width="32.6" height="18.6" rx="3" fill={`url(#${p}-screen)`} stroke={INK} strokeWidth="2.3" />
        {on ? (
          <>
            <text x="109.4" y="70.4" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="9.4" fontWeight="700" letterSpacing="0.1" fill="#3a2515">值班室</text>
            <path d="M95.6 60 H121" fill="none" stroke="#fff7d6" strokeWidth="1" opacity="0.6" strokeLinecap="round" />
            <path d="M95.8 74 Q109 76 122.4 73.6" fill="none" stroke="#8e4d23" strokeWidth="0.8" opacity="0.4" strokeLinecap="round" />
          </>
        ) : (
          <>
            <path d="M96.4 72.4 L104.4 60.4" fill="none" stroke="#c7dcd3" strokeWidth="1.3" opacity="0.24" strokeLinecap="round" />
            <path d="M100.6 72.8 L106.2 64.4" fill="none" stroke="#c7dcd3" strokeWidth="0.8" opacity="0.16" strokeLinecap="round" />
            <g fill="#a1b7ae" opacity="0.32"><circle cx="118.6" cy="64.2" r="0.8" /><circle cx="114" cy="71.6" r="0.6" /><circle cx="121.6" cy="70.4" r="0.5" /></g>
          </>
        )}

        {/* 指示灯 */}
        {on && <circle cx="98.6" cy="86" r="6.4" fill="#ef7959" opacity="0.24" />}
        <circle cx="98.6" cy="86" r="2.7" fill={on ? "#f08362" : "#4c2d2c"} stroke="#0d2024" strokeWidth="1.4" />
        <circle cx="97.8" cy="85.2" r="0.8" fill={on ? "#ffe5bc" : "#8c6e60"} opacity="0.8" />

        {/* 贴着的手写小纸条：频道停在“值班室” */}
        <g transform="rotate(-1.6 110 100)">
          <rect x="94" y="91" width="32" height="18" rx="1.8" fill={`url(#${p}-label)`} stroke="#3c3225" strokeWidth="1.4" transform="translate(1 1.6)" opacity="0.3" />
          <rect x="94" y="91" width="32" height="18" rx="1.8" fill={`url(#${p}-label)`} stroke="#3c3225" strokeWidth="1.4" />
          <text x="110" y="103.8" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="10.4" fontWeight="700" letterSpacing="0.2" fill="#293a3a">值班室</text>
          <path d="M124.4 92.6 L126 94.4" fill="none" stroke="#fff5dd" strokeWidth="1" opacity="0.7" strokeLinecap="round" />
          <path d="M95.2 91.8 H107" fill="none" stroke="#fff5dd" strokeWidth="0.8" opacity="0.5" strokeLinecap="round" />
          <path d="M124.6 107.6 Q126 105 125.2 102.4" fill="none" stroke="#6e5b43" strokeWidth="0.8" opacity="0.45" strokeLinecap="round" />
        </g>

        {on ? (
          <>
            {/* 装好的电池盒盖 */}
            <rect x="40" y="113.6" width="80" height="23.6" rx="4.6" fill={`url(#${p}-pack)`} stroke={INK} strokeWidth="2.6" />
            <path d="M44.4 117.4 H115.6" fill="none" stroke="#f4dba9" strokeWidth="1.2" opacity="0.48" strokeLinecap="round" />
            <path d="M43 125.6 H117" fill="none" stroke="#07181b" strokeWidth="1" opacity="0.4" />
            <rect x="73.4" y="111.2" width="13.2" height="6.8" rx="1.8" fill="url(#itemIcon-radio-latch)" stroke={INK} strokeWidth="1.8" />
            <path d="M47 120 L53 119 L49 125.6 H55 L47.6 133 L50.4 126.6 H45.4 Z" fill="#ffdc91" stroke="#4e351e" strokeWidth="0.7" strokeLinejoin="round" opacity="0.86" />
            <g fill="none" stroke="#b7a580" strokeWidth="1.2" opacity="0.45" strokeLinecap="round"><path d="M65 122 H69 M65 128 H69 M104 122 H108 M104 128 H108" /></g>
            <circle cx="99.4" cy="129" r="1.2" fill="#d7b272" opacity="0.65" /><circle cx="113.4" cy="129" r="1.2" fill="#d7b272" opacity="0.65" />
            <g fill="#9a5e42" opacity="0.45"><circle cx="46" cy="132.4" r="1.3" /><circle cx="114.6" cy="118" r="1" /></g>
            <g fill="#5d9d8c" opacity="0.45"><circle cx="108" cy="133" r="1" /><circle cx="61" cy="118.6" r="0.8" /></g>
          </>
        ) : (
          <>
            {/* 空着的电池仓 */}
            <rect x="43.6" y="114" width="72.8" height="21.6" rx="4" fill="#061417" stroke="#132d31" strokeWidth="2.1" />
            <path d="M47.4 118 H88" fill="none" stroke="#516c67" strokeWidth="1.4" opacity="0.32" strokeLinecap="round" />
            <rect x="49.2" y="118.2" width="5" height="13" rx="1.4" fill={`url(#${p}-copper)`} stroke="#33261a" strokeWidth="1.1" />
            <path d="M103.2 118.4 l-4.4 2.1 l4.4 2.2 l-4.4 2.2 l4.4 2.2 l-4.4 2.2 l4.4 2" fill="none" stroke="#d29a58" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M62 126 H69.4 M65.7 122.3 V129.7" fill="none" stroke="#b4c1ad" strokeWidth="1.5" opacity="0.62" strokeLinecap="round" />
            <path d="M86.4 126 H93.4" fill="none" stroke="#b4c1ad" strokeWidth="1.5" opacity="0.55" strokeLinecap="round" />
            <path d="M51 117.6 V132.6 M72.4 117.4 V133.2 M84 118.2 V132.8 M101 117.6 V132.8" fill="none" stroke="#021013" strokeWidth="1.8" opacity="0.4" />
            <g fill="#233d3d"><path d="M44 128.8 l5.4 5.4 v-4 H54 v-3 H49.4 Z" /><path d="M116 128.8 l-5.4 5.4 v-4 H106 v-3 H110.6 Z" /></g>
            <path d="M96 133.8 q6 2.2 11.8 0" fill="none" stroke="#8ea69a" strokeWidth="1.1" opacity="0.35" strokeLinecap="round" />
          </>
        )}

        {/* 旧塑料上的小磨痕与积尘 */}
        <g fill="none" stroke={on ? "#d3e2d2" : "#a9bcba"} strokeWidth="0.9" opacity={on ? "0.34" : "0.3"} strokeLinecap="round">
          <path d="M32.6 64 Q34 57 42 53.6 M30.4 132 Q31 138.4 37 141" />
          <path d="M40 110.4 l3 -1.2 M114 55.4 l5 -1" />
        </g>
        <g fill={on ? "#f4e1b8" : "#bda98a"} opacity="0.4">
          <circle cx="36.4" cy="104" r="0.9" /><circle cx="120" cy="110" r="0.8" /><circle cx="66" cy="138.6" r="0.8" /><circle cx="30.4" cy="77.4" r="0.7" />
        </g>
        <g fill="#8f5c42" opacity="0.38"><circle cx="36.6" cy="133" r="1.4" /><circle cx="124.6" cy="132.6" r="1.2" /><circle cx="86" cy="53" r="1" /></g>

        {/* 回响电台：从扬声器上方传出的几道声波 */}
        {on && (
          <g fill="none" strokeLinecap="round">
            <path d="M61.4 38 C65.6 29.4 73.4 23.4 84 21" stroke="#ffd98a" strokeWidth="2.9" opacity="0.9" />
            <path d="M61.8 28 C67.8 17.6 79 11.4 92.4 10.6" stroke="#ffd085" strokeWidth="2.3" opacity="0.68" />
            <path d="M64 19 C71.6 9.8 83.4 5.6 95.6 6.6" stroke="#ffc777" strokeWidth="1.9" opacity="0.48" />
            <g fill="#fff0bd" opacity="0.85"><circle cx="56.4" cy="40.4" r="1.7" /><circle cx="96.8" cy="6.2" r="1.2" /><circle cx="86" cy="8.6" r="0.9" /></g>
          </g>
        )}
      </g>
    </g>
  );
}

function OldRadioIcon() {
  return <RadioDrawing p="itemIcon-old_radio" on={false} />;
}

function RadioIcon() {
  return (
    <>
      <defs>
        <linearGradient id="itemIcon-radio-latch" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe4a3" />
          <stop offset="0.5" stopColor="#c99b55" />
          <stop offset="1" stopColor="#7e592b" />
        </linearGradient>
      </defs>
      <RadioDrawing p="itemIcon-radio" on />
    </>
  );
}

/* ───────────────────────── 13 对讲机电池 ───────────────────────── */
function BatteryRadioIcon() {
  return (
    <g>
      <defs>
        <linearGradient id="itemIcon-battery_radio-top" x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#9ab9b4" />
          <stop offset="0.5" stopColor="#638a91" />
          <stop offset="1" stopColor="#3d6878" />
        </linearGradient>
        <linearGradient id="itemIcon-battery_radio-front" x1="0" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor="#5b7b89" />
          <stop offset="0.42" stopColor="#3a5a6d" />
          <stop offset="0.78" stopColor="#244355" />
          <stop offset="1" stopColor="#16303e" />
        </linearGradient>
        <linearGradient id="itemIcon-battery_radio-side" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#23485b" />
          <stop offset="0.6" stopColor="#16364a" />
          <stop offset="1" stopColor="#0d2433" />
        </linearGradient>
        <linearGradient id="itemIcon-battery_radio-label" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#e4bc7e" />
          <stop offset="0.5" stopColor="#bd8c52" />
          <stop offset="1" stopColor="#7e5934" />
        </linearGradient>
        <radialGradient id="itemIcon-battery_radio-pad" cx="0.36" cy="0.3" r="0.75">
          <stop offset="0" stopColor="#ffe2ad" />
          <stop offset="0.42" stopColor="#d59a5a" />
          <stop offset="0.8" stopColor="#8d633e" />
          <stop offset="1" stopColor="#4f4b38" />
        </radialGradient>
      </defs>

      <g transform="rotate(-3 80 88)">
        {/* 方块电池的落影 */}
        <path d="M44 67 L61 48 Q63 46 67 46 H131 Q134 46 134 50 L134 120 L116 140 H49 Z" transform="translate(3 5)" fill="#031013" opacity="0.26" />

        {/* 侧面 */}
        <path d="M114 64 L132 47 V117 Q132 121 129.6 123.6 L114 136 Z" fill="url(#itemIcon-battery_radio-side)" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <g fill="none" strokeLinecap="round">
          <path d="M117.6 84 L128.4 74.4 M117.6 93 L128.4 83.4 M117.6 102 L128.4 92.4 M117.6 111 L128.4 101.4 M117.6 120 L128.4 110.4" stroke="#061722" strokeWidth="2.2" opacity="0.62" />
          <path d="M117.4 86 L128 77 M117.4 95 L128 86 M117.4 104 L128 95 M117.4 113 L128 104" stroke="#6f9ba2" strokeWidth="0.9" opacity="0.36" />
          <path d="M116 133.4 L130.8 120.6" stroke="#3b6370" strokeWidth="1.4" opacity="0.5" />
        </g>
        <path d="M115.4 65.4 L131 49.6" fill="none" stroke="#a2c6c2" strokeWidth="1.2" opacity="0.4" strokeLinecap="round" />

        {/* 顶面：三枚带铜绿的触点 */}
        <path d="M44 64 L61.6 46 Q63.6 43.6 67 43.6 H128.4 Q132 43.6 132 47.4 V47.8 L114 64 Z" fill="url(#itemIcon-battery_radio-top)" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <path d="M68.4 46.2 H124.4" fill="none" stroke="#d8ece4" strokeWidth="1.4" opacity="0.5" strokeLinecap="round" />
        <path d="M48.6 61.8 L63.6 47.8" fill="none" stroke="#d5e9e1" strokeWidth="1" opacity="0.36" strokeLinecap="round" />
        <path d="M61.4 54.6 C76 51.2 104 51 125.6 53.2" fill="none" stroke="#234959" strokeWidth="1.2" opacity="0.38" strokeLinecap="round" />
        {/* 铜绿锈霜与铜触点 */}
        <g>
          <ellipse cx="77.6" cy="55.4" rx="12.4" ry="6.8" fill="#3f857c" opacity="0.42" />
          <ellipse cx="98" cy="55.2" rx="8.6" ry="5.4" fill="#4f9688" opacity="0.4" />
          <ellipse cx="115" cy="54.2" rx="8" ry="5.2" fill="#477f7b" opacity="0.4" />
          <ellipse cx="77.6" cy="55.2" rx="8.2" ry="4.4" fill="url(#itemIcon-battery_radio-pad)" stroke="#33271a" strokeWidth="1.5" />
          <ellipse cx="98" cy="55" rx="5.6" ry="3.5" fill="url(#itemIcon-battery_radio-pad)" stroke="#33271a" strokeWidth="1.5" />
          <ellipse cx="115" cy="54" rx="5.4" ry="3.4" fill="url(#itemIcon-battery_radio-pad)" stroke="#33271a" strokeWidth="1.5" />
          <path d="M73 53.6 Q77 51.6 82 52.8" fill="none" stroke="#fff0c9" strokeWidth="1.2" opacity="0.62" strokeLinecap="round" />
          <path d="M95 53.6 H100.4 M112.4 52.8 H117" fill="none" stroke="#ffe1ae" strokeWidth="1" opacity="0.55" strokeLinecap="round" />
        </g>
        <g fill="#8ec4ae" opacity="0.82">
          <ellipse cx="67.8" cy="55.8" rx="2.8" ry="1.7" /><ellipse cx="84.2" cy="52" rx="2.2" ry="1.3" /><ellipse cx="88.4" cy="58.6" rx="2.6" ry="1.5" />
          <ellipse cx="100.6" cy="58.8" rx="2.1" ry="1.2" /><ellipse cx="122" cy="52.4" rx="2.8" ry="1.5" /><ellipse cx="108.8" cy="57.4" rx="1.8" ry="1.1" />
        </g>
        <g fill="#d5e7d4" opacity="0.85">
          <circle cx="68.4" cy="54.4" r="1" /><circle cx="72.4" cy="58" r="0.8" /><circle cx="86" cy="51.4" r="0.9" /><circle cx="92" cy="58.6" r="0.8" />
          <circle cx="104" cy="59.8" r="0.8" /><circle cx="123.4" cy="52.6" r="0.9" /><circle cx="109" cy="56.4" r="0.7" /><circle cx="82.4" cy="60" r="0.7" />
        </g>
        <g fill="#3a7f78" opacity="0.72">
          <circle cx="61.8" cy="58.6" r="1.1" /><circle cx="87.4" cy="48.8" r="0.8" /><circle cx="99" cy="51.4" r="0.7" /><circle cx="124.8" cy="56" r="1.3" /><circle cx="115.6" cy="49.8" r="0.9" />
        </g>
        <g fill="none" stroke="#c8dccf" strokeWidth="0.9" opacity="0.7" strokeLinecap="round">
          <path d="M68.4 58.2 l2.2 1.2 M85.8 56.4 l1.8 -1.2 M101 60.4 l2.4 0.8 M122.4 54.6 l1.6 -1 M109.6 51.4 l2.2 -0.6" />
        </g>
        {/* 顶面的正负极浮刻 */}
        <path d="M63.4 50.6 H69 M66.2 47.8 V53.4" fill="none" stroke="#d8e9dc" strokeWidth="1.4" opacity="0.72" strokeLinecap="round" />
        <path d="M122.4 59.4 H126.8" fill="none" stroke="#d8e9dc" strokeWidth="1.4" opacity="0.64" strokeLinecap="round" />
        {/* 铜绿顺着缝隙淌下的痕迹 */}
        <path d="M74 63.4 C74.6 69 72.8 73.4 74.4 79.4" fill="none" stroke="#8bc0ab" strokeWidth="2.2" opacity="0.42" strokeLinecap="round" />
        <path d="M98.6 63.4 C99 68 97.8 70.6 98.6 73.6" fill="none" stroke="#7fb3a2" strokeWidth="1.8" opacity="0.38" strokeLinecap="round" />

        {/* 正面：冷蓝旧壳、泛黄的“电池”标签 */}
        <rect x="44" y="64" width="70" height="72" rx="6" fill="url(#itemIcon-battery_radio-front)" stroke={INK} strokeWidth="3.2" />
        <rect x="48.6" y="68.6" width="60.8" height="62.8" rx="4" fill="none" stroke="#a3c2c2" strokeWidth="1.1" opacity="0.24" />
        <path d="M50 68 H74" fill="none" stroke="#d5e7dc" strokeWidth="1.4" opacity="0.36" strokeLinecap="round" />
        <path d="M110.6 120 V131" fill="none" stroke="#0b2230" strokeWidth="2.2" opacity="0.5" strokeLinecap="round" />
        <g transform="rotate(-1.5 79 100)">
          <rect x="54.6" y="76.4" width="49.6" height="47.6" rx="4" fill="#051318" opacity="0.34" />
          <rect x="53.4" y="74.6" width="49.6" height="47.6" rx="4" fill="url(#itemIcon-battery_radio-label)" stroke={INK} strokeWidth="2.2" />
          <rect x="57.2" y="78.4" width="42" height="40" rx="2.4" fill="none" stroke="#563b21" strokeWidth="0.9" opacity="0.6" />
          <path d="M57.6 79.2 H87" fill="none" stroke="#ffedc3" strokeWidth="1" opacity="0.45" strokeLinecap="round" />
          <path d="M79 86.6 L73.4 94.2 H77.6 L75.2 101.4 L83.8 91.4 H79.2 Z" fill="#2b3c3a" stroke="#152523" strokeWidth="0.7" strokeLinejoin="round" />
          <text x="78.2" y="114.2" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="15.4" fontWeight="700" letterSpacing="2.4" fill="#2b3533">电池</text>
          <g fill="none" stroke="#6d4d2b" strokeWidth="0.8" opacity="0.55" strokeLinecap="round"><path d="M62 117.4 H70 M86 117.4 H94" /></g>
          <g fill="#6f5232" opacity="0.38"><circle cx="59" cy="85" r="1" /><circle cx="97" cy="111" r="1.1" /><circle cx="64" cy="111.4" r="0.7" /><circle cx="95" cy="84" r="0.8" /></g>
          <path d="M96 122 q3 -4 6 0 q-2 4 -4.6 3 Z" fill="#a69a7c" opacity="0.45" />
        </g>
        {/* 外壳的旧化与高光 */}
        <g fill="none" stroke="#d7e6dc" strokeWidth="1" opacity="0.36" strokeLinecap="round">
          <path d="M47.6 108 l5.4 -2 M108.6 111 l3.6 -2.8 M47 74 l4 -3" />
        </g>
        <g fill="none" stroke="#07161f" strokeWidth="1.1" opacity="0.36" strokeLinecap="round">
          <path d="M101 132.4 H109 M47.6 132.4 H56" />
        </g>
        <g fill="#d9bd8e" opacity="0.42"><circle cx="48.4" cy="72.6" r="0.8" /><circle cx="110.6" cy="77" r="0.8" /><circle cx="107.4" cy="132.8" r="0.7" /></g>
        <g fill="#a16347" opacity="0.46"><circle cx="108.4" cy="131.6" r="1.5" /><circle cx="46.4" cy="128.4" r="1.2" /><circle cx="70.6" cy="68.2" r="0.9" /></g>
      </g>
    </g>
  );
}

/* ───────────────────────── 15 裸铜线 ───────────────────────── */
function WireIcon() {
  const loops = [
    { cy: 75, rx: 43, ry: 27, rot: -4 },
    { cy: 85, rx: 46, ry: 28, rot: 2 },
    { cy: 95, rx: 47, ry: 28.5, rot: -2 },
    { cy: 105, rx: 44, ry: 27.5, rot: 3 },
  ];
  return (
    <g>
      <defs>
        <linearGradient id="itemIcon-wire-copper" x1="24" y1="46" x2="134" y2="140" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#f6c17a" />
          <stop offset="0.25" stopColor="#d69658" />
          <stop offset="0.52" stopColor="#b36d3e" />
          <stop offset="0.76" stopColor="#d59056" />
          <stop offset="1" stopColor="#81502f" />
        </linearGradient>
      </defs>
      <ellipse cx="80" cy="120" rx="45" ry="22" fill="#031013" opacity="0.24" transform="rotate(-8 80 120)" />
      <g transform="rotate(-10 78 94)">
        {loops.map(({ cy, rx, ry, rot }, i) => (
          <g key={i} transform={`translate(77 ${cy + 4}) rotate(${rot + 10})`}>
            <ellipse rx={rx} ry={ry} fill="none" stroke="#21140e" strokeWidth="14" opacity="0.86" />
            <ellipse rx={rx} ry={ry} fill="none" stroke="url(#itemIcon-wire-copper)" strokeWidth="10.4" />
            <path d={`M${-rx * 0.9} ${-ry * 0.43} A${rx} ${ry} 0 0 1 ${rx * 0.5} ${-ry * 0.87}`} fill="none" stroke="#ffe6b4" strokeWidth="2.4" opacity="0.78" strokeLinecap="round" />
            <path d={`M${rx * 0.94} ${ry * 0.34} A${rx} ${ry} 0 0 1 ${-rx * 0.72} ${ry * 0.69}`} fill="none" stroke="#4d2a19" strokeWidth="2.2" opacity="0.48" strokeLinecap="round" />
            <path d={`M${-rx * 0.68} ${-ry * 0.72} A${rx} ${ry} 0 0 1 ${-rx * 0.16} ${-ry * 0.98}`} fill="none" stroke="#fff3d0" strokeWidth="1.1" opacity="0.68" strokeLinecap="round" />
          </g>
        ))}
      </g>
      <g fill="none" strokeLinecap="round">
        {/* 松出来的一截铜线 */}
        <path d="M122 100 C138 104 149 94 145 82 C141 71 128 72 126 81 C124.4 89 132 92 135 86" stroke="#21140e" strokeWidth="13.5" opacity="0.86" />
        <path d="M122 100 C138 104 149 94 145 82 C141 71 128 72 126 81 C124.4 89 132 92 135 86" stroke="url(#itemIcon-wire-copper)" strokeWidth="9.4" />
        <path d="M124 96.6 C137 99 145 91 143 82 C141.6 76 136.6 73.6 132 74.4" stroke="#ffe5b0" strokeWidth="2.1" opacity="0.76" />
        <path d="M133 101.6 C138 100.4 142 97.4 144 93.4" stroke="#643820" strokeWidth="1.6" opacity="0.45" />
        <path d="M33 101 C20 105 14 117 22 127 C28 133.6 38 131 39 124 C39.8 118 34.4 116 32 120" stroke="#21140e" strokeWidth="13.5" opacity="0.86" />
        <path d="M33 101 C20 105 14 117 22 127 C28 133.6 38 131 39 124 C39.8 118 34.4 116 32 120" stroke="url(#itemIcon-wire-copper)" strokeWidth="9.4" />
        <path d="M30.6 99 C22 102.6 17 109 19 116.6" stroke="#ffe5b0" strokeWidth="2" opacity="0.68" />
        <path d="M33 104 C25 107 21 114 23 119.4" stroke="#643820" strokeWidth="1.5" opacity="0.4" />
      </g>
      {/* 铜丝上细细的高光与氧化点 */}
      <g fill="#fff2cb" opacity="0.78">
        <circle cx="41" cy="76" r="1.7" /><circle cx="48" cy="67.4" r="1.1" /><circle cx="84" cy="59.4" r="1.3" /><circle cx="35" cy="106" r="1.2" /><circle cx="33" cy="116" r="1" />
      </g>
      <g fill="#6c3d25" opacity="0.44">
        <circle cx="91" cy="116" r="2" /><circle cx="100" cy="118.6" r="1.1" /><circle cx="67" cy="110.6" r="1.3" /><circle cx="117" cy="95.6" r="1.4" /><circle cx="26" cy="96.6" r="1.2" />
      </g>
      <g fill="#f1b572" opacity="0.4">
        <circle cx="54" cy="123" r="1" /><circle cx="142" cy="90.4" r="0.9" /><circle cx="109" cy="104.4" r="0.8" />
      </g>
    </g>
  );
}

/* ───────────────────────── 16 黑胶布 ───────────────────────── */
function BlackTapeIcon() {
  return (
    <g>
      <defs>
        <linearGradient id="itemIcon-black_tape-face" x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#597677" />
          <stop offset="0.25" stopColor="#304c4f" />
          <stop offset="0.62" stopColor="#182f33" />
          <stop offset="1" stopColor="#0b1a1e" />
        </linearGradient>
        <linearGradient id="itemIcon-black_tape-ribbon" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#3e5b5d" />
          <stop offset="0.4" stopColor="#1d3438" />
          <stop offset="1" stopColor="#081518" />
        </linearGradient>
        <linearGradient id="itemIcon-black_tape-core" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d2b07c" />
          <stop offset="0.45" stopColor="#9a7950" />
          <stop offset="1" stopColor="#5e492f" />
        </linearGradient>
        <mask id="itemIcon-black_tape-hole">
          <rect x="0" y="0" width="160" height="160" fill="#ffffff" />
          <ellipse cx="78" cy="86" rx="19.2" ry="15.6" fill="#000000" />
        </mask>
      </defs>
      <g transform="translate(-3 0) rotate(-7 80 86)">
        <ellipse cx="86" cy="106" rx="49" ry="31" fill="#031013" opacity="0.26" />
        <g mask="url(#itemIcon-black_tape-hole)">
          {/* 卷的厚度：后侧一圈 */}
          <ellipse cx="86" cy="95" rx="45" ry="38" fill="#0a1b1e" stroke={INK} strokeWidth="3.2" />
          <g fill="none" strokeLinecap="round">
            <path d="M119 114 A44 37 0 0 1 92 131.6" stroke="#557574" strokeWidth="2.4" opacity="0.5" />
            <path d="M123 106 A44 37 0 0 1 112 123.4" stroke="#314f51" strokeWidth="1.7" opacity="0.6" />
            <path d="M126.4 94 A44 37 0 0 1 124.4 109" stroke="#6b8b88" strokeWidth="1.2" opacity="0.4" />
          </g>
          {/* 胶布卷正面 */}
          <ellipse cx="78" cy="86" rx="45" ry="38" fill="url(#itemIcon-black_tape-face)" stroke={INK} strokeWidth="3.3" />
          {/* 纸芯环 */}
          <ellipse cx="78" cy="86" rx="25.8" ry="21.6" fill="url(#itemIcon-black_tape-core)" stroke={INK} strokeWidth="2.6" />
          <ellipse cx="78" cy="86" rx="23.4" ry="19.6" fill="none" stroke="#513c25" strokeWidth="1" opacity="0.6" />
          <path d="M57 79.4 A23.4 19.4 0 0 1 78 65.4" fill="none" stroke="#fff0c7" strokeWidth="1.7" opacity="0.66" strokeLinecap="round" />
          <path d="M92 102.4 A23 19 0 0 1 80 105.6" fill="none" stroke="#4c3822" strokeWidth="1.5" opacity="0.5" strokeLinecap="round" />
        </g>
        {/* 卷面的高光、哑光擦痕与积尘 */}
        <g fill="none" strokeLinecap="round">
          <path d="M40.4 78 A40 34 0 0 1 79 49.4" stroke="#a3c2bc" strokeWidth="3" opacity="0.52" />
          <path d="M42 83 A41 35 0 0 1 55 58.8" stroke="#e2f0e7" strokeWidth="1.2" opacity="0.5" />
          <path d="M111.4 110 A42 35 0 0 0 121 95" stroke="#6c9495" strokeWidth="2.2" opacity="0.38" />
          <path d="M96 120.6 A43 36 0 0 0 110 114" stroke="#3e6165" strokeWidth="1.3" opacity="0.5" />
          <path d="M104 54.4 C108 55.6 111 57 114 59.4" stroke="#82a3a0" strokeWidth="1.2" opacity="0.3" />
        </g>
        <g fill="none" stroke="#1e3538" strokeWidth="1" opacity="0.5" strokeLinecap="round">
          <path d="M52 69 l8 -4 M61 64.6 l9 -3.6 M92 118.6 l8 -3.4 M103 114 l6 -3 M118 78 l5.6 -1 M121 86 l5.4 -0.8" />
        </g>
        <g fill="none" stroke="#9ab5ae" strokeWidth="0.9" opacity="0.32" strokeLinecap="round">
          <path d="M54 65.2 l5 2.2 M98 121 l4 2.2 M64 52 l4 2.2 M110 65.4 l3.4 2.4" />
        </g>
        <g fill="#c2b89d" opacity="0.42">
          <circle cx="48" cy="94" r="1" /><circle cx="59" cy="113.4" r="0.8" /><circle cx="86" cy="119.6" r="0.9" /><circle cx="110" cy="70" r="0.8" /><circle cx="115.4" cy="86" r="0.6" />
        </g>
        <g fill="#a06444" opacity="0.38"><circle cx="42.6" cy="88.4" r="1.1" /><circle cx="84" cy="53.6" r="0.9" /><circle cx="118.4" cy="102" r="1" /></g>

        {/* 拉开的一截黑胶布：有胶的光面与撕口 */}
        <path d="M91 128 C108 136 126 139 145 129.4 L150.4 137.6 C131 147.4 109 143.4 88 135.4 Z" transform="translate(2 4)" fill="#031013" opacity="0.3" />
        <path d="M94 121.4 C110 128.6 127.6 132.4 144 126 L149.6 135 C132 143.6 110 138 90 130 Z" fill="url(#itemIcon-black_tape-ribbon)" stroke={INK} strokeWidth="2.9" strokeLinejoin="round" />
        <path d="M97.4 124.6 C112 131 128 133.8 142.6 129.2" fill="none" stroke="#b7d1ca" strokeWidth="2.3" opacity="0.55" strokeLinecap="round" />
        <path d="M99 127.6 C113 133.8 129 136 142 132.6" fill="none" stroke="#88aba6" strokeWidth="1" opacity="0.4" strokeLinecap="round" />
        <path d="M144.6 129.6 L148 132 L144.2 133 L147.6 136 L142.6 136.8" fill="none" stroke="#0b1b1e" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M92 128.6 C95 128.4 98 129.8 99 132.4" fill="none" stroke="#071518" strokeWidth="1.4" opacity="0.6" strokeLinecap="round" />
      </g>
    </g>
  );
}

/* ───────────────────────── 17 临时保险丝 ───────────────────────── */
function FuseKitIcon() {
  return (
    <g>
      <defs>
        <linearGradient id="itemIcon-fuse_kit-tape" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#78928e" />
          <stop offset="0.28" stopColor="#456466" />
          <stop offset="0.68" stopColor="#223d42" />
          <stop offset="1" stopColor="#0c1d22" />
        </linearGradient>
        <linearGradient id="itemIcon-fuse_kit-copper" x1="-50" y1="-30" x2="56" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ffe3a8" />
          <stop offset="0.3" stopColor="#dfa25e" />
          <stop offset="0.6" stopColor="#b36e3c" />
          <stop offset="0.82" stopColor="#e0a160" />
          <stop offset="1" stopColor="#8b5332" />
        </linearGradient>
        <radialGradient id="itemIcon-fuse_kit-spark" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff1b9" stopOpacity="0.8" />
          <stop offset="1" stopColor="#ffd076" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g transform="translate(80 84) rotate(-30)">
        {/* 落影 */}
        <g transform="translate(3 5)" fill="none" stroke="#031013" strokeWidth="9" opacity="0.25" strokeLinecap="round">
          <path d="M-22 2 C-36 4 -45 12 -42 21 C-39 29 -29 27 -29 20 C-29 16 -33 16 -34 19" />
          <path d="M22 -2 C36 -4 46 -13 52 -6 C56 0 50 8 45 3 C43 0 46 -3 49 0" />
          <rect x="-31" y="-14.5" width="62" height="29" rx="8" fill="#031013" stroke="none" />
        </g>
        {/* 两端裸铜引线 */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M-24 2 C-37 3 -45 11 -43 19 C-41 27 -31 27 -29 20 C-27.6 15 -32 12 -34.6 15.6" stroke="#21130d" strokeWidth="8.4" />
          <path d="M-24 2 C-37 3 -45 11 -43 19 C-41 27 -31 27 -29 20 C-27.6 15 -32 12 -34.6 15.6" stroke="url(#itemIcon-fuse_kit-copper)" strokeWidth="5.6" />
          <path d="M-25 0.4 C-36 1.8 -42.8 9 -41.4 16.6" stroke="#ffe5b2" strokeWidth="1.5" opacity="0.72" />
          <path d="M-30 25.2 C-28.4 23.6 -28.6 20 -30.6 18.4" stroke="#6e3f24" strokeWidth="1.3" opacity="0.44" />
          <path d="M24 -2 C37 -4 46 -13 52 -6 C56 0 50 8 44.6 3.2 C42.6 0.6 45.6 -3 49 0" stroke="#21130d" strokeWidth="8.4" />
          <path d="M24 -2 C37 -4 46 -13 52 -6 C56 0 50 8 44.6 3.2 C42.6 0.6 45.6 -3 49 0" stroke="url(#itemIcon-fuse_kit-copper)" strokeWidth="5.6" />
          <path d="M25 -3.8 C36 -6 44.4 -12.2 49.4 -8" stroke="#ffe5b2" strokeWidth="1.5" opacity="0.76" />
          <path d="M45.4 5 C47.6 4.6 50.2 2.6 51.4 0.2" stroke="#6e3f24" strokeWidth="1.3" opacity="0.45" />
        </g>
        {/* 黑胶布缠成的保险丝芯 */}
        <rect x="-31" y="-14.5" width="62" height="29" rx="8" fill="url(#itemIcon-fuse_kit-tape)" stroke={INK} strokeWidth="3.2" />
        <path d="M-25.4 -10.8 H26" fill="none" stroke="#e1e9d8" strokeWidth="1.8" opacity="0.52" strokeLinecap="round" />
        <path d="M-25 10.8 H24" fill="none" stroke="#061418" strokeWidth="2.6" opacity="0.48" strokeLinecap="round" />
        {/* 胶布一层压一层的边 */}
        <g fill="none" strokeLinecap="round">
          <path d="M-24.6 -13.4 C-21 -5 -21 5 -24.6 13.4 M-16 -13.8 C-12.2 -5 -12.2 5 -16 13.8 M-7.4 -13.8 C-3.6 -5 -3.6 5 -7.4 13.8 M1.2 -13.8 C5 -5 5 5 1.2 13.8 M9.8 -13.8 C13.6 -5 13.6 5 9.8 13.8 M18.4 -13.6 C22.2 -5 22.2 5 18.4 13.6 M26.4 -12.8 C28.6 -5 28.6 4 26.4 12.6" stroke="#071619" strokeWidth="1.8" opacity="0.62" />
          <path d="M-23.2 -11.8 C-20.4 -5 -20.4 4 -23 11.4 M-14.6 -12.2 C-11.8 -5 -11.8 4 -14.6 12.2 M-6 -12.2 C-3.2 -5 -3.2 4 -6 12.2 M2.6 -12.2 C5.4 -5 5.4 4 2.6 12.2 M11.2 -12.2 C14 -5 14 4 11.2 12.2 M19.8 -12 C22.6 -5 22.6 4 19.8 11.6" stroke="#a9c2b7" strokeWidth="1" opacity="0.36" />
        </g>
        {/* 一小截翘起的胶布边 */}
        <path d="M22 -13.6 L30.6 -17.4 L28.4 -8.6 Z" fill="#4a6969" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M23.4 -13.6 L28.2 -15.6" fill="none" stroke="#b2cabe" strokeWidth="0.9" opacity="0.6" />
        {/* 缠在胶布上的裸铜线：四圈，两端留出黑胶布 */}
        {[-16.6, -5.2, 6.2, 17.4].map((x) => (
          <g key={x}>
            <ellipse cx={x} cy="0" rx="4" ry="16.2" fill="none" stroke="#21130d" strokeWidth="7.4" />
            <ellipse cx={x} cy="0" rx="4" ry="16.2" fill="none" stroke="url(#itemIcon-fuse_kit-copper)" strokeWidth="4.8" />
            <path d={`M${x - 3.1} ${-9.2} C${x - 4} -12 ${x - 2.8} -14.4 ${x - 0.6} -15.2`} fill="none" stroke="#ffe7b8" strokeWidth="1.5" opacity="0.82" strokeLinecap="round" />
            <path d={`M${x + 2.8} ${7} C${x + 3.4} 9.8 ${x + 2.6} 12.8 ${x + 0.6} 14.6`} fill="none" stroke="#6e3f24" strokeWidth="1.4" opacity="0.46" strokeLinecap="round" />
          </g>
        ))}
        {/* 铜丝上的小高光与氧化 */}
        <circle cx="11.4" cy="-19.4" r="10" fill="url(#itemIcon-fuse_kit-spark)" />
        <g fill="#fff1c8" opacity="0.85"><circle cx="-19.8" cy="-11.4" r="1.4" /><circle cx="-0.6" cy="-13.6" r="1.2" /><circle cx="18" cy="-10.4" r="1.1" /></g>
        <g fill="#5c9b86" opacity="0.55"><circle cx="4" cy="11.6" r="1.5" /><circle cx="15" cy="-9.4" r="1.1" /><circle cx="-13.6" cy="9.8" r="1" /></g>
        <path d="M8.6 -19.6 l1.6 -4.4 l1.4 4.2 l4.2 1.4 l-4 1.6 l-1.4 4 l-1.6 -4 l-4.2 -1.2 Z" fill="#fff4cc" opacity="0.92" />
      </g>
    </g>
  );
}

/* ───────────────────────── 18 旧铁钩 ───────────────────────── */
function IronHookIcon() {
  const hookPath = "M80 39 C80 58 80 76 80 92 C80 111 92 123 105 117 C116 111.5 117 96 114.4 83.6";
  return (
    <g>
      <defs>
        <linearGradient id="itemIcon-iron_hook-iron" x1="60" y1="14" x2="126" y2="136" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#dde3d4" />
          <stop offset="0.17" stopColor="#aebdb7" />
          <stop offset="0.42" stopColor="#738b8b" />
          <stop offset="0.68" stopColor="#405c61" />
          <stop offset="0.88" stopColor="#263f47" />
          <stop offset="1" stopColor="#172f38" />
        </linearGradient>
      </defs>
      <g transform="rotate(9 80 86)">
        {/* 落影 */}
        <g fill="none" transform="translate(3 5)" opacity="0.27">
          <circle cx="80" cy="25" r="11.4" stroke="#031013" strokeWidth="12.4" />
          <path d={hookPath} stroke="#031013" strokeWidth="15.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M110.8 86.8 L114.4 75.4 L119.2 86.4 L115 91.8 Z" fill="#031013" />
        </g>
        {/* 环首与钩身：先墨线、再铁色、最后高光 */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="80" cy="25" r="11.4" stroke={INK} strokeWidth="12.2" />
          <path d={hookPath} stroke={INK} strokeWidth="15.6" />
          <path d="M110.2 88.2 L114.4 75 L119.8 86.6 L115.4 93 Z" fill={INK} stroke={INK} strokeWidth="2.4" />
          <circle cx="80" cy="25" r="11.4" stroke="url(#itemIcon-iron_hook-iron)" strokeWidth="7.4" />
          <path d={hookPath} stroke="url(#itemIcon-iron_hook-iron)" strokeWidth="10.6" />
          <path d="M110.6 86.6 L114.5 78.4 L118 86.4 L115 90.4 Z" fill="url(#itemIcon-iron_hook-iron)" />
        </g>
        {/* 锻铁的高光、暗面与弧度 */}
        <g fill="none" strokeLinecap="round">
          <path d="M70.6 24.4 A10.4 10.4 0 0 1 84 14.8" stroke="#e6ebde" strokeWidth="2" opacity="0.68" />
          <path d="M86.4 32.8 A10 10 0 0 0 91 28.4" stroke="#142b32" strokeWidth="1.8" opacity="0.55" />
          <path d="M76.4 51 C76.4 66 76.4 79 76.8 91 C77.4 102 82 111 90 116" stroke="#e1e8dc" strokeWidth="2" opacity="0.55" />
          <path d="M84 53 C84 68 84 83 84.4 92 C85 105 91 117 102 119" stroke="#b5c8c1" strokeWidth="1.3" opacity="0.3" />
          <path d="M96 122.4 C104 124.2 110.8 120.6 114.4 113.6" stroke="#0f252c" strokeWidth="2.2" opacity="0.55" />
          <path d="M114.8 88.6 C117.2 94 117.4 102 114.8 108.4" stroke="#cdd9cd" strokeWidth="1.3" opacity="0.4" />
        </g>
        {/* 钩柄上两道缠过东西留下的浅槽 */}
        <g fill="none" strokeLinecap="round">
          <path d="M74.2 59.6 C78 61.8 82.4 61.8 86 59.6" stroke="#0d2027" strokeWidth="2.4" opacity="0.85" />
          <path d="M74.6 62 C78.2 63.8 82.2 63.8 85.6 62" stroke="#dce3d5" strokeWidth="1" opacity="0.52" />
          <path d="M74.2 68 C78 70.2 82.4 70.2 86 68" stroke="#0d2027" strokeWidth="2.4" opacity="0.85" />
          <path d="M74.6 70.4 C78.2 72.2 82.2 72.2 85.6 70.4" stroke="#dce3d5" strokeWidth="1" opacity="0.48" />
          <path d="M77.4 57.6 l1.2 2.2 M83 66.4 l0.8 2 M79 73.4 l1.4 2.4 M82.4 104.6 l2.2 2.4 M106.2 120.6 l2.2 -2.2" stroke="#f0f2e2" strokeWidth="1" opacity="0.34" />
        </g>
        {/* 锈斑、麻点与磨亮的边缘 */}
        <g fill="#a46147" opacity="0.58">
          <ellipse cx="97.6" cy="121.4" rx="5" ry="2.5" transform="rotate(26 97.6 121.4)" /><circle cx="110.6" cy="118.8" r="1.7" /><circle cx="115.8" cy="99.4" r="1.5" />
          <circle cx="73.2" cy="19.4" r="1.4" /><circle cx="77.4" cy="84.4" r="1.2" /><circle cx="104.6" cy="112.6" r="1.1" />
        </g>
        <g fill="#0a1d24" opacity="0.5">
          <circle cx="86.2" cy="48.2" r="1" /><circle cx="79.6" cy="98.4" r="0.9" /><circle cx="94" cy="119.4" r="1.1" /><circle cx="113.8" cy="104.4" r="1" /><circle cx="75.4" cy="36" r="0.8" />
        </g>
        <g fill="#f5f4e5" opacity="0.75">
          <circle cx="68.6" cy="19.4" r="1.5" /><circle cx="76.8" cy="60" r="0.9" /><circle cx="90.4" cy="114" r="1" /><circle cx="114.6" cy="90.6" r="1.2" />
        </g>
      </g>
    </g>
  );
}

/* ───────────────────────── 19 帆布相机带 ───────────────────────── */
function CameraStrapIcon() {
  const strap = "M40 36 C27 62 30 100 54 119 C78 138 119 132 129 104 C135 86 130 62 118 42";
  return (
    <g>
      <defs>
        <linearGradient id="itemIcon-camera_strap-canvas" x1="26" y1="32" x2="136" y2="134" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ead2a2" />
          <stop offset="0.32" stopColor="#ceb180" />
          <stop offset="0.68" stopColor="#aa8e62" />
          <stop offset="1" stopColor="#846b48" />
        </linearGradient>
        <linearGradient id="itemIcon-camera_strap-brass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffe4a6" />
          <stop offset="0.45" stopColor="#cf9f55" />
          <stop offset="1" stopColor="#805a2d" />
        </linearGradient>
        <linearGradient id="itemIcon-camera_strap-leather" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#996444" />
          <stop offset="0.55" stopColor="#734633" />
          <stop offset="1" stopColor="#4a2a22" />
        </linearGradient>
      </defs>
      <g transform="rotate(-3 80 86)">
        {/* 投影 */}
        <path d={strap} transform="translate(3 5)" fill="none" stroke="#031013" strokeWidth="19" strokeLinecap="butt" opacity="0.24" />
        {/* 帆布带：墨边、布面、横织纹、锈红条纹 */}
        <g fill="none" strokeLinejoin="round" strokeLinecap="butt">
          <path d={strap} stroke={INK} strokeWidth="19" />
          <path d={strap} stroke="url(#itemIcon-camera_strap-canvas)" strokeWidth="15.2" />
          <path d={strap} stroke="#fff0cb" strokeWidth="15.2" strokeDasharray="1.05 4.55" opacity="0.3" />
          <path d={strap} stroke="#2d2118" strokeWidth="15.2" strokeDasharray="0.9 9.4" strokeDashoffset="2.6" opacity="0.16" />
          <path d={strap} stroke="#994d3f" strokeWidth="3.6" opacity="0.84" />
          <path d={strap} stroke="#e1b392" strokeWidth="0.9" opacity="0.36" />
        </g>
        {/* 布面上的磨损与旧渍 */}
        <g fill="none" strokeLinecap="round">
          <path d="M71 131 C81 134.4 92 133.6 102 129.4" stroke="#f3e0b8" strokeWidth="1.2" opacity="0.34" />
          <path d="M35.6 72 C34.6 82 36 92 39.6 100" stroke="#f5e3bc" strokeWidth="1.5" opacity="0.28" />
          <path d="M119.6 112 C124 106.4 126.6 100 128 93.4" stroke="#42321f" strokeWidth="1.6" opacity="0.32" />
        </g>
        <g fill="#735b3b" opacity="0.4">
          <circle cx="47" cy="112" r="1.5" /><circle cx="83" cy="134" r="1.2" /><circle cx="125" cy="112" r="1.1" /><circle cx="33" cy="60" r="1" /><circle cx="119" cy="63" r="1" />
        </g>
        {/* 黄铜调节扣 */}
        <g transform="rotate(8 34 82)">
          <rect x="23.6" y="72.2" width="21.2" height="20.4" rx="3" fill="none" stroke={INK} strokeWidth="5.8" />
          <rect x="23.6" y="72.2" width="21.2" height="20.4" rx="3" fill="none" stroke="url(#itemIcon-camera_strap-brass)" strokeWidth="3" />
          <path d="M24.4 73.4 L31 73.4" fill="none" stroke="#fff1c4" strokeWidth="1.1" opacity="0.7" strokeLinecap="round" />
          <path d="M34.2 73 V91.6" fill="none" stroke={INK} strokeWidth="4.2" />
          <path d="M34.2 73.4 V91.4" fill="none" stroke="url(#itemIcon-camera_strap-brass)" strokeWidth="2" />
        </g>
        {/* 两端的黄铜圆环 */}
        <g fill="none">
          <circle cx="37.4" cy="24" r="9.6" stroke={INK} strokeWidth="6.6" />
          <circle cx="37.4" cy="24" r="9.6" stroke="url(#itemIcon-camera_strap-brass)" strokeWidth="3.6" />
          <path d="M29.6 22.6 A8.4 8.4 0 0 1 37 15.6" stroke="#fff3cb" strokeWidth="1.2" opacity="0.72" strokeLinecap="round" />
          <circle cx="117.6" cy="32" r="9.6" stroke={INK} strokeWidth="6.6" />
          <circle cx="117.6" cy="32" r="9.6" stroke="url(#itemIcon-camera_strap-brass)" strokeWidth="3.6" />
          <path d="M109.8 30.6 A8.4 8.4 0 0 1 117 23.6" stroke="#fff3cb" strokeWidth="1.2" opacity="0.72" strokeLinecap="round" />
        </g>
        {/* 两端的皮革加固片与铆钉 */}
        <g transform="rotate(-5 40 37)">
          <rect x="30.6" y="28.4" width="19.2" height="18.4" rx="4.2" fill="url(#itemIcon-camera_strap-leather)" stroke={INK} strokeWidth="2.5" />
          <rect x="33.4" y="31" width="13.6" height="13.2" rx="2.4" fill="none" stroke="#e2b48a" strokeWidth="0.9" strokeDasharray="1.5 1.9" opacity="0.66" />
          <circle cx="40.2" cy="37.6" r="3.1" fill="url(#itemIcon-camera_strap-brass)" stroke={INK} strokeWidth="1.4" />
          <circle cx="39.4" cy="36.8" r="0.9" fill="#fff3c6" opacity="0.78" />
        </g>
        <g transform="rotate(8 117.6 37)">
          <rect x="108.2" y="28.4" width="19.2" height="18.4" rx="4.2" fill="url(#itemIcon-camera_strap-leather)" stroke={INK} strokeWidth="2.5" />
          <rect x="111" y="31" width="13.6" height="13.2" rx="2.4" fill="none" stroke="#e2b48a" strokeWidth="0.9" strokeDasharray="1.5 1.9" opacity="0.66" />
          <circle cx="117.8" cy="37.6" r="3.1" fill="url(#itemIcon-camera_strap-brass)" stroke={INK} strokeWidth="1.4" />
          <circle cx="117" cy="36.8" r="0.9" fill="#fff3c6" opacity="0.78" />
        </g>
        {/* 带子边缘磨出的细毛 */}
        <g fill="none" strokeLinecap="round" opacity="0.8">
          <path d="M104 135.2 q2.2 3.4 0.6 6.2 M108 134.8 q3 3 2.4 6.4 M112.6 133 q2.6 2.6 3.4 5.4" stroke="#dcc395" strokeWidth="1.1" />
          <path d="M134 83 q4.6 1.2 6 3.8 M133.6 88 q4 0.8 6.2 2.4" stroke="#c1a477" strokeWidth="1" />
        </g>
        <g fill="#e4c99b" opacity="0.45"><circle cx="54" cy="123.6" r="0.8" /><circle cx="101" cy="131.4" r="0.8" /><circle cx="33.6" cy="91" r="0.7" /></g>
      </g>
    </g>
  );
}

/* ───────────────────────── 20 长钩（铁钩绑帆布带） ───────────────────────── */
function LongHookIcon() {
  const strap = "M103 95 C88 85 72 77 61 61 C50 45 56 25 76 18 C96 11 116 24 115 42 C114 58 98 64 84 56 C78 52 78 46 84 42";
  const hook = "M103 98 C103 106 103 114 105 121 C109 131.5 125 128.5 127 116.5 L125.6 109.6";
  return (
    <g>
      <defs>
        <linearGradient id="itemIcon-long_hook-canvas" x1="48" y1="16" x2="118" y2="98" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#ead2a2" />
          <stop offset="0.38" stopColor="#c9ad7c" />
          <stop offset="0.74" stopColor="#a3875d" />
          <stop offset="1" stopColor="#7e6645" />
        </linearGradient>
        <linearGradient id="itemIcon-long_hook-iron" x1="92" y1="82" x2="132" y2="134" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#d3dcd0" />
          <stop offset="0.34" stopColor="#8ea19e" />
          <stop offset="0.7" stopColor="#4e696c" />
          <stop offset="1" stopColor="#1e3740" />
        </linearGradient>
        <linearGradient id="itemIcon-long_hook-leather" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#996444" />
          <stop offset="1" stopColor="#4a2a22" />
        </linearGradient>
      </defs>

      {/* 帆布带的投影 */}
      <path d={strap} transform="translate(3 5)" fill="none" stroke="#031013" strokeWidth="18.4" strokeLinecap="butt" opacity="0.25" />
      {/* 绕过左上方的帆布带 */}
      <g fill="none" strokeLinejoin="round" strokeLinecap="butt">
        <path d={strap} stroke={INK} strokeWidth="18.4" />
        <path d={strap} stroke="url(#itemIcon-long_hook-canvas)" strokeWidth="14.8" />
        <path d={strap} stroke="#fff0cb" strokeWidth="14.8" strokeDasharray="1.05 4.5" opacity="0.3" />
        <path d={strap} stroke="#934a3c" strokeWidth="3.4" opacity="0.85" />
      </g>
      <g fill="#735b3b" opacity="0.38"><circle cx="59" cy="42" r="1.3" /><circle cx="82" cy="18.4" r="1" /><circle cx="112" cy="48" r="1.1" /></g>

      {/* 铁钩：环眼、钩身、尖端 */}
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <g transform="translate(3 5)" opacity="0.27">
          <circle cx="103" cy="91.6" r="9.4" stroke="#031013" strokeWidth="10.8" />
          <path d={hook} stroke="#031013" strokeWidth="13.6" />
          <path d="M121.6 111.6 L125.6 102 L130 112.6 L126 118 Z" fill="#031013" stroke="#031013" strokeWidth="2.2" />
        </g>
        <circle cx="103" cy="91.6" r="9.4" stroke={INK} strokeWidth="10.6" />
        <path d={hook} stroke={INK} strokeWidth="13.6" />
        <path d="M121.4 114 L125.6 101.4 L130.4 112.8 L126.2 118.4 Z" fill={INK} stroke={INK} strokeWidth="2.4" />
        <circle cx="103" cy="91.6" r="9.4" stroke="url(#itemIcon-long_hook-iron)" strokeWidth="6.2" />
        <path d={hook} stroke="url(#itemIcon-long_hook-iron)" strokeWidth="8.8" />
        <path d="M121.4 114 L125.6 105 L129 112.6 L126 116.4 Z" fill="url(#itemIcon-long_hook-iron)" />
        <path d="M99.6 109 C99.6 116 103.4 123.2 109.6 125.4" stroke="#dfe7d9" strokeWidth="1.7" opacity="0.56" />
        <path d="M111.6 126.4 C114.8 125.4 117.4 123 119 119.8" stroke="#dbe4d7" strokeWidth="1.2" opacity="0.38" />
        <path d="M126.2 115 C127.4 111 127.4 107.4 126.4 104.4" stroke="#d1ddd1" strokeWidth="1.2" opacity="0.45" />
        <path d="M97.8 107.4 C101 108.8 104.2 108.8 107.4 107.4 M98 112.6 C101 114 104.2 114 107.2 112.6" stroke="#0b2027" strokeWidth="1.9" opacity="0.8" />
        <path d="M98.2 114.4 C101 115.6 104 115.6 107 114.4" stroke="#d8e1d4" strokeWidth="0.9" opacity="0.46" />
      </g>
      <g fill="#a46147" opacity="0.58"><ellipse cx="110.6" cy="125.4" rx="3.8" ry="1.9" transform="rotate(22 110.6 125.4)" /><circle cx="120.8" cy="122.4" r="1.3" /><circle cx="127.4" cy="111.4" r="1.1" /></g>

      {/* 绕过环眼把钩子绑住的帆布与麻绳 */}
      <g fill="none" strokeLinecap="round">
        <path d="M91 92 C97.6 87.4 105 84 112 82.6" stroke={INK} strokeWidth="14.6" />
        <path d="M91 92 C97.6 87.4 105 84 112 82.6" stroke="#cbb080" strokeWidth="11.4" />
        <path d="M91 92 C97.6 87.4 105 84 112 82.6" stroke="#fff0cb" strokeWidth="11.4" strokeDasharray="1 4.4" opacity="0.28" />
        <path d="M93 99.4 C99.4 94.8 106.4 91.4 114 89.4" stroke={INK} strokeWidth="14.6" />
        <path d="M93 99.4 C99.4 94.8 106.4 91.4 114 89.4" stroke="#bea170" strokeWidth="11.4" />
        <path d="M93 99.4 C99.4 94.8 106.4 91.4 114 89.4" stroke="#fff0cb" strokeWidth="11.4" strokeDasharray="1 4.4" opacity="0.28" />
        <path d="M98.4 104.6 C104 100.6 110 97.4 116.6 95.6" stroke={INK} strokeWidth="14.2" />
        <path d="M98.4 104.6 C104 100.6 110 97.4 116.6 95.6" stroke="#b6996a" strokeWidth="11" />
        <path d="M98.4 104.6 C104 100.6 110 97.4 116.6 95.6" stroke="#fff0cb" strokeWidth="11" strokeDasharray="1 4.4" opacity="0.26" />
        {/* 十字捆扎的麻绳 */}
        <path d="M91 87.4 C94 96 101.6 103 112.4 105" stroke="#2a2117" strokeWidth="4.6" />
        <path d="M91 87.4 C94 96 101.6 103 112.4 105" stroke="#c5a979" strokeWidth="2.5" />
        <path d="M92 89 C95 96 101.4 101 109.4 103.4" stroke="#f0d7a2" strokeWidth="0.8" opacity="0.6" />
        <path d="M115 84 C109.6 92 101 99.4 90.4 103.6" stroke="#2a2117" strokeWidth="4.6" />
        <path d="M115 84 C109.6 92 101 99.4 90.4 103.6" stroke="#b89d6c" strokeWidth="2.5" />
        <path d="M112.4 87.4 C107.4 93.4 101.4 98 94.4 101.4" stroke="#f0d7a2" strokeWidth="0.8" opacity="0.55" />
        <ellipse cx="102" cy="94.4" rx="5.4" ry="4.2" fill="#b99c68" stroke="#2a2117" strokeWidth="1.9" transform="rotate(-30 102 94.4)" />
        <path d="M99 93.6 q3 -2 6 -0.8" stroke="#f3dba7" strokeWidth="0.9" opacity="0.65" />
      </g>

      {/* 另一头：磨出毛边的帆布带头与小铜环 */}
      <g transform="rotate(-28 86 44)">
        <circle cx="89" cy="30.4" r="7.2" fill="none" stroke={INK} strokeWidth="5.2" />
        <circle cx="89" cy="30.4" r="7.2" fill="none" stroke="#cfa257" strokeWidth="2.6" />
        <path d="M83 29 A6.2 6.2 0 0 1 89 23.8" fill="none" stroke="#fff0c4" strokeWidth="1" opacity="0.7" strokeLinecap="round" />
        <rect x="80.2" y="34" width="17.6" height="16.6" rx="3.8" fill="url(#itemIcon-long_hook-leather)" stroke={INK} strokeWidth="2.3" />
        <rect x="82.8" y="36.4" width="12.4" height="11.8" rx="2.2" fill="none" stroke="#e2b48a" strokeWidth="0.8" strokeDasharray="1.4 1.8" opacity="0.64" />
        <circle cx="89" cy="42.6" r="2.8" fill="#d4a65c" stroke={INK} strokeWidth="1.3" />
        <circle cx="88.2" cy="41.8" r="0.8" fill="#fff0c2" opacity="0.75" />
      </g>
    </g>
  );
}

/* ───────────────────────── 21 黄铜摆锤 ───────────────────────── */
function PendulumIcon() {
  return (
    <g>
      <defs>
        <radialGradient id="itemIcon-pendulum-brass" cx="0.34" cy="0.28" r="0.8">
          <stop offset="0" stopColor="#fff2bd" />
          <stop offset="0.22" stopColor="#f0cb7d" />
          <stop offset="0.48" stopColor="#c9964c" />
          <stop offset="0.74" stopColor="#91602f" />
          <stop offset="1" stopColor="#4e311d" />
        </radialGradient>
        <radialGradient id="itemIcon-pendulum-medal" cx="0.36" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#e7ba6d" />
          <stop offset="0.55" stopColor="#bc8a45" />
          <stop offset="1" stopColor="#80572b" />
        </radialGradient>
        <linearGradient id="itemIcon-pendulum-rod" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffe6a6" />
          <stop offset="0.4" stopColor="#cda056" />
          <stop offset="0.8" stopColor="#8d602e" />
          <stop offset="1" stopColor="#583a1e" />
        </linearGradient>
        <linearGradient id="itemIcon-pendulum-collar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f5d48b" />
          <stop offset="0.5" stopColor="#c0904a" />
          <stop offset="1" stopColor="#6f4a24" />
        </linearGradient>
      </defs>
      <g transform="rotate(5 80 42)">
        {/* 摆锤在桌面上的柔影 */}
        <ellipse cx="82" cy="138" rx="38" ry="7" fill="#031013" opacity="0.24" />
        {/* 悬环 */}
        <circle cx="80" cy="20.4" r="9.4" fill="url(#itemIcon-pendulum-rod)" stroke={INK} strokeWidth="2.9" />
        <circle cx="80" cy="20.4" r="4.2" fill="#0a191c" stroke="#3e2a15" strokeWidth="1.3" />
        <path d="M73.4 19.4 A7.4 7.4 0 0 1 81 13.2" fill="none" stroke="#fff2c3" strokeWidth="1.6" opacity="0.75" strokeLinecap="round" />
        {/* 摆杆与接头 */}
        <rect x="75.4" y="28" width="9.2" height="22.4" rx="1.6" fill="url(#itemIcon-pendulum-rod)" stroke={INK} strokeWidth="2.6" />
        <path d="M77.8 30.4 V46" fill="none" stroke="#fff1c0" strokeWidth="1.2" opacity="0.65" strokeLinecap="round" />
        <rect x="70.8" y="45.4" width="18.4" height="6.6" rx="2.2" fill="url(#itemIcon-pendulum-collar)" stroke={INK} strokeWidth="2.4" />
        <path d="M73.4 48.6 H85.4" fill="none" stroke="#fff0bc" strokeWidth="1" opacity="0.55" strokeLinecap="round" />
        <path d="M73 57.6 H87 L92.8 68 H67.2 Z" fill="url(#itemIcon-pendulum-rod)" stroke={INK} strokeWidth="2.7" strokeLinejoin="round" />
        <path d="M75.4 60.2 H84.2" fill="none" stroke="#fff0c0" strokeWidth="1.3" opacity="0.55" strokeLinecap="round" />
        {/* 圆摆盘 */}
        <circle cx="80" cy="96" r="42" fill="url(#itemIcon-pendulum-brass)" stroke={INK} strokeWidth="3.4" />
        <circle cx="80" cy="96" r="36.4" fill="none" stroke="#66401d" strokeWidth="2" opacity="0.62" />
        <circle cx="80" cy="96" r="35.2" fill="none" stroke="#ffe9aa" strokeWidth="1" opacity="0.4" />
        <circle cx="80" cy="96" r="30.8" fill="none" stroke="#5f3d1c" strokeWidth="2.4" opacity="0.66" />
        <circle cx="80" cy="96" r="29.4" fill="none" stroke="#ffe5a0" strokeWidth="1.1" opacity="0.48" />
        {/* 凹槽里一圈细密的钟刻度 */}
        <g fill="none" strokeLinecap="round">
          {Array.from({ length: 24 }, (_, i) => {
            const a = (i / 24) * Math.PI * 2 - Math.PI / 2;
            const r1 = i % 2 === 0 ? 31.6 : 32.4;
            const r2 = i % 2 === 0 ? 34.4 : 33.6;
            return (
              <path
                key={i}
                d={`M${(80 + Math.cos(a) * r1).toFixed(1)} ${(96 + Math.sin(a) * r1).toFixed(1)} L${(80 + Math.cos(a) * r2).toFixed(1)} ${(96 + Math.sin(a) * r2).toFixed(1)}`}
                stroke={i % 6 === 0 ? "#4b2f15" : "#6e4822"}
                strokeWidth={i % 6 === 0 ? "1.7" : "1.1"}
                opacity="0.7"
              />
            );
          })}
        </g>
        {/* 中心铭牌与阴刻 */}
        <circle cx="80" cy="96" r="22.6" fill="url(#itemIcon-pendulum-medal)" stroke="#573817" strokeWidth="1.7" />
        <path d="M60.4 89.6 A21.6 21.6 0 0 1 83 75.2" fill="none" stroke="#ffe8a9" strokeWidth="1.5" opacity="0.62" strokeLinecap="round" />
        <path d="M99.6 103.6 A21.6 21.6 0 0 1 81 117.2" fill="none" stroke="#5c3d1d" strokeWidth="1.6" opacity="0.5" strokeLinecap="round" />
        <g textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontWeight="700" fill="#4a3016">
          <text fontFamily="KaiTi, STKaiti, serif" x="80.6" y="93.4" fontSize="11.4" letterSpacing="1.8" opacity="0.4" fill="#ffe5a6">馆钟</text>
          <text fontFamily="KaiTi, STKaiti, serif" x="80" y="92.8" fontSize="11.4" letterSpacing="1.8">馆钟</text>
          <text fontFamily="KaiTi, STKaiti, serif" x="80.6" y="107.4" fontSize="11.4" letterSpacing="1.8" opacity="0.4" fill="#ffe5a6">丙辰</text>
          <text fontFamily="KaiTi, STKaiti, serif" x="80" y="106.8" fontSize="11.4" letterSpacing="1.8">丙辰</text>
        </g>
        {/* 亮斑、倒影与铜绿 */}
        <path d="M46.8 81.6 A35.8 35.8 0 0 1 77.4 60.2" fill="none" stroke="#fff6cc" strokeWidth="3.1" opacity="0.72" strokeLinecap="round" />
        <path d="M46.2 91.4 A35 35 0 0 1 48.6 84" fill="none" stroke="#fffbe4" strokeWidth="1.6" opacity="0.7" strokeLinecap="round" />
        <path d="M112.6 115 A37 37 0 0 1 97 126.8" fill="none" stroke="#7bb2a6" strokeWidth="1.9" opacity="0.36" strokeLinecap="round" />
        <ellipse cx="58.6" cy="74.4" rx="5.4" ry="3" fill="#fff9dc" opacity="0.52" transform="rotate(-36 58.6 74.4)" />
        <g fill="#4e8b7c" opacity="0.46">
          <ellipse cx="99.6" cy="125.4" rx="5" ry="2.4" transform="rotate(-34 99.6 125.4)" /><circle cx="111.6" cy="105.4" r="1.5" /><circle cx="76" cy="131.2" r="1.3" /><circle cx="49.4" cy="108.4" r="1.2" />
        </g>
        <g fill="none" stroke="#ffe9af" strokeWidth="0.85" opacity="0.42" strokeLinecap="round">
          <path d="M62.4 118.6 l7 -6 M68 122.4 l4.6 -3.6 M100.6 68.4 l4.4 3.2 M47.4 101.4 l4.6 -1.6" />
        </g>
        <g fill="#fff5cf" opacity="0.72"><circle cx="52.6" cy="78.4" r="1.4" /><circle cx="71.6" cy="63.4" r="1" /></g>
        <circle cx="80" cy="96" r="42" fill="none" stroke="#1e140b" strokeWidth="0.8" opacity="0.4" />
      </g>
    </g>
  );
}

/* ───────────────────────── 22 缠成一团的磁带 ───────────────────────── */
function TangledTapeIcon() {
  const strands = [
    "M49 92 C60 60 88 32 114 34 C137 36 143 60 129 77 C116 92 93 92 84 77 C77 65 91 51 108 53",
    "M61 97 C84 109 116 98 132 82 C147 67 150 93 133 107 C116 121 89 123 71 112",
    "M59 124 C48 105 39 104 33 121 C28 134 42 146 58 143 C74 139 75 124 65 125 C59 126 56 120 62 114",
    "M49 136 C72 142 109 137 131 123 C146 112 148 98 140 99 C130 100 122 117 107 126 C91 136 75 134 64 130",
    "M40 112 C24 124 19 139 31 145 C44 151 57 141 51 131 C47 124 37 127 39 133",
  ];
  return (
    <g>
      <defs>
        <linearGradient id="itemIcon-tangled_tape-ribbon" x1="28" y1="32" x2="142" y2="146" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#b6855e" />
          <stop offset="0.24" stopColor="#87583f" />
          <stop offset="0.52" stopColor="#603c2c" />
          <stop offset="0.76" stopColor="#7e5038" />
          <stop offset="1" stopColor="#3a2119" />
        </linearGradient>
        <radialGradient id="itemIcon-tangled_tape-hub" cx="0.36" cy="0.28" r="0.8">
          <stop offset="0" stopColor="#f1ecd6" />
          <stop offset="0.52" stopColor="#c0c1ac" />
          <stop offset="1" stopColor="#818f8a" />
        </radialGradient>
        <radialGradient id="itemIcon-tangled_tape-pack" cx="0.36" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#976747" />
          <stop offset="0.5" stopColor="#603b2b" />
          <stop offset="1" stopColor="#2a1a15" />
        </radialGradient>
      </defs>
      <ellipse cx="88" cy="102" rx="53" ry="40" fill="#031013" opacity="0.22" transform="rotate(-12 88 102)" />

      {/* 从带轴扯出来、缠成一团的棕色带芯 */}
      {strands.map((d, i) => (
        <g key={i} fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={d} transform="translate(2 3)" stroke="#02090b" strokeWidth="7.4" opacity="0.25" />
          <path d={d} stroke="#170e0d" strokeWidth="8.2" />
          <path d={d} stroke="url(#itemIcon-tangled_tape-ribbon)" strokeWidth="5.4" />
          <path d={d} stroke="#d8a078" strokeWidth="1.25" opacity="0.58" transform="translate(-0.6 -0.9)" />
          <path d={d} stroke="#261512" strokeWidth="0.9" opacity="0.4" transform="translate(1.2 1.5)" />
        </g>
      ))}
      {/* 交叉处的压叠与带芯的折角 */}
      <g fill="none" strokeLinecap="round">
        <path d="M117 68.6 l5.4 2.2 l1.8 5.2" stroke="#ffd0a2" strokeWidth="1.1" opacity="0.42" />
        <path d="M106 117.6 l-4.4 3.8 M102 123.6 l-3.8 3.2" stroke="#2b1814" strokeWidth="1.1" opacity="0.45" />
        <path d="M68 52.6 C72 49 76 46.4 80 44.4 M115.4 85.4 C120 87 124.6 88.6 128.4 91.4" stroke="#e2af84" strokeWidth="1" opacity="0.4" />
        <path d="M44 77.6 C48 71 53 65.4 58 61" stroke="#deb08a" strokeWidth="1" opacity="0.32" />
      </g>
      <g fill="#e0b288" opacity="0.45">
        <circle cx="113" cy="37.6" r="1.3" /><circle cx="131.6" cy="70" r="1.1" /><circle cx="142.4" cy="106" r="1" /><circle cx="114.6" cy="131.4" r="1.1" /><circle cx="42.6" cy="143.4" r="0.9" />
      </g>

      {/* 半截带轴：白色齿轮与缠在外圈的带芯 */}
      <circle cx="48" cy="108" r="25.4" fill="url(#itemIcon-tangled_tape-pack)" stroke={INK} strokeWidth="2.6" />
      <g fill="none" strokeLinecap="round">
        <path d="M28.8 100 A21.6 21.6 0 0 1 47 86.6" stroke="#d6a078" strokeWidth="1.6" opacity="0.55" />
        <path d="M32.6 116.4 A21 21 0 0 0 56 127.6" stroke="#a97658" strokeWidth="1.3" opacity="0.42" />
        <circle cx="48" cy="108" r="20.6" stroke="#8f6248" strokeWidth="0.9" opacity="0.45" />
      </g>
      <circle cx="48" cy="108" r="17.2" fill="url(#itemIcon-tangled_tape-hub)" stroke={INK} strokeWidth="2.4" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <rect key={a} x="46.4" y="92.4" width="3.2" height="6" rx="1" fill="#1a2b2b" transform={`rotate(${a} 48 108)`} />
      ))}
      <circle cx="48" cy="108" r="5.2" fill="#0c1a1d" stroke="#263a3a" strokeWidth="1.4" />
      <path d="M36.4 101.4 A13.6 13.6 0 0 1 50.6 94.8" fill="none" stroke="#fffce8" strokeWidth="1.5" opacity="0.68" strokeLinecap="round" />
      <path d="M61.4 118 A14.4 14.4 0 0 1 52 123.4" fill="none" stroke="#3a504e" strokeWidth="1.4" opacity="0.45" strokeLinecap="round" />
      <g fill="none" strokeLinecap="round">
        <path d="M42.4 106.4 C43.6 110.6 47.6 113.4 51.6 113.4" stroke="#f3efd7" strokeWidth="1" opacity="0.42" />
      </g>

      {/* 带尾与最后一点散开的卷 */}
      <g fill="none" strokeLinecap="round">
        <path d="M29 142 C38 149 50 146 53 137" stroke="#c59168" strokeWidth="1.2" opacity="0.5" />
        <path d="M40 70 C43 65 47 61 51 58" stroke="#dca77c" strokeWidth="1.2" opacity="0.5" />
      </g>
      <g fill="#5e9a88" opacity="0.3"><circle cx="68.4" cy="110" r="1.4" /><circle cx="82.6" cy="46.4" r="1.2" /><circle cx="124.6" cy="113.4" r="1" /></g>
    </g>
  );
}

/* ───────────────────────── 23 绕好的磁带（铅笔卷带） ───────────────────────── */
function WoundTapeIcon() {
  return (
    <g>
      <defs>
        <linearGradient id="itemIcon-wound_tape-shell" x1="0" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor="#5f5446" />
          <stop offset="0.35" stopColor="#3e3830" />
          <stop offset="0.74" stopColor="#222a29" />
          <stop offset="1" stopColor="#101b1e" />
        </linearGradient>
        <linearGradient id="itemIcon-wound_tape-label" x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#f3e3bc" />
          <stop offset="0.55" stopColor="#dcbf90" />
          <stop offset="1" stopColor="#b09569" />
        </linearGradient>
        <radialGradient id="itemIcon-wound_tape-pack" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#a16e4a" />
          <stop offset="0.45" stopColor="#603b2b" />
          <stop offset="1" stopColor="#2a1915" />
        </radialGradient>
        <linearGradient id="itemIcon-wound_tape-pencil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f0cc8d" />
          <stop offset="0.32" stopColor="#d4a262" />
          <stop offset="0.7" stopColor="#a7713f" />
          <stop offset="1" stopColor="#6d4528" />
        </linearGradient>
        <linearGradient id="itemIcon-wound_tape-wood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f8dfb2" />
          <stop offset="1" stopColor="#b98d5c" />
        </linearGradient>
      </defs>
      <g transform="rotate(-7 80 100)">
        {/* 投影 */}
        <path d="M35 72 H125 Q133 72 133 80 V128 L125 139 H35 L27 128 V80 Q27 72 35 72 Z" transform="translate(3 5)" fill="#031013" opacity="0.27" />
        {/* 带壳 */}
        <path d="M35 66 H125 Q133 66 133 74 V124 L125 134 H35 L27 124 V74 Q27 66 35 66 Z" fill="url(#itemIcon-wound_tape-shell)" stroke={INK} strokeWidth="3.2" strokeLinejoin="round" />
        <path d="M33.4 72.4 Q33.4 69 38 69 H86" fill="none" stroke="#dcc8a6" strokeWidth="1.5" opacity="0.46" strokeLinecap="round" />
        <path d="M29.6 116 V75" fill="none" stroke="#a8977c" strokeWidth="0.9" opacity="0.25" />
        <path d="M55 131.6 H110" fill="none" stroke="#b8a88b" strokeWidth="1" opacity="0.3" strokeLinecap="round" />

        {/* 手写标签 */}
        <rect x="34" y="71.6" width="92" height="25.6" rx="2.2" fill="url(#itemIcon-wound_tape-label)" stroke="#24231d" strokeWidth="1.8" />
        <path d="M35.4 73 H121.6" fill="none" stroke="#fff5dc" strokeWidth="0.9" opacity="0.55" strokeLinecap="round" />
        <path d="M40 93.8 C64 92.8 100 94.4 128 91.4" fill="none" stroke="#9c4a3e" strokeWidth="0.8" opacity="0.45" />
        <text x="42" y="89.6" fontFamily="KaiTi, STKaiti, serif" fontSize="15.4" fontWeight="700" letterSpacing="1.2" fill="#283333" transform="rotate(-2 42 89)">林晚</text>
        <g transform="rotate(2 116 83)">
          <circle cx="116" cy="83" r="5.2" fill="none" stroke="#9a463b" strokeWidth="1.05" opacity="0.72" />
          <text x="116" y="86.4" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="8.2" fill="#9a463b" opacity="0.86">A</text>
        </g>
        <g fill="#826c4e" opacity="0.32"><circle cx="126" cy="76.6" r="0.8" /><circle cx="94" cy="80.4" r="0.7" /><circle cx="38.4" cy="85.4" r="0.7" /></g>
        {/* 标签右下角的受潮卷口 */}
        <path d="M126 92.4 C125.4 95.6 122.4 97 118.6 97.2 L126 97.2 Z" fill="#f2e2bd" stroke="#3e3728" strokeWidth="0.9" strokeLinejoin="round" />

        {/* 带窗：两卷绕得整齐的带芯 */}
        <rect x="38" y="101.6" width="84" height="24.4" rx="8.4" fill="#0a171a" stroke="#7c8d84" strokeWidth="1.1" opacity="0.95" />
        {[
          { cx: 55, cy: 113.8, pack: 10.6, hub: 5.3 },
          { cx: 106, cy: 113.8, pack: 9.3, hub: 5 },
        ].map(({ cx, cy, pack, hub }) => (
          <g key={cx}>
            <circle cx={cx} cy={cy} r={pack} fill="url(#itemIcon-wound_tape-pack)" stroke="#0b1315" strokeWidth="1" />
            <g fill="none" strokeLinecap="round">
              <path d={`M${cx - pack + 2.4} ${cy + 1} A${pack - 2.4} ${pack - 2.4} 0 0 1 ${cx + 1.4} ${cy - pack + 2.4}`} stroke="#dea77a" strokeWidth="1.1" opacity="0.55" />
              <path d={`M${cx - pack + 4.6} ${cy + 2.8} A${pack - 4.6} ${pack - 4.6} 0 0 1 ${cx + 3} ${cy - pack + 4.8}`} stroke="#b58565" strokeWidth="0.8" opacity="0.46" />
            </g>
            <circle cx={cx} cy={cy} r={hub} fill="#d9d5bd" stroke="#172729" strokeWidth="1.3" />
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <rect key={a} x={cx - 0.8} y={cy - hub + 0.3} width="1.6" height="2.4" rx="0.5" fill="#1d3030" transform={`rotate(${a} ${cx} ${cy})`} />
            ))}
            <circle cx={cx} cy={cy} r="2.3" fill="#081517" stroke="#52645f" strokeWidth="0.6" />
          </g>
        ))}
        <path d="M44 104.4 C62 102.8 88 103 114 104" fill="none" stroke="#d5e4dc" strokeWidth="1.1" opacity="0.26" strokeLinecap="round" />
        <path d="M112.4 112 C112 116 112.8 120 115 122.6" fill="none" stroke="#cfe2d9" strokeWidth="1.2" opacity="0.25" strokeLinecap="round" />

        {/* 插进右侧带轴当摇把的铅笔 */}
        <g transform="translate(106 113.8) rotate(-48)">
          <rect x="-3" y="-3.6" width="54" height="8.6" rx="4" fill="#031013" opacity="0.24" transform="translate(2 4.4)" />
          <rect x="-6" y="-5.6" width="46.6" height="11.2" rx="1" fill="url(#itemIcon-wound_tape-pencil)" stroke={INK} strokeWidth="2.4" />
          <path d="M0 -3.6 H38" fill="none" stroke="#ffebbe" strokeWidth="1.4" opacity="0.62" strokeLinecap="round" />
          <path d="M0 -0.8 H39 M0 2.4 H39" fill="none" stroke="#5e3d21" strokeWidth="0.9" opacity="0.46" />
          <path d="M14 -5.4 C17 -2.6 20 -2.4 23 -5.2 Z" fill="#f2dab0" stroke="#7a5838" strokeWidth="0.7" />
          <path d="M31 5.4 C33 2.6 36 2.4 39 5.2 Z" fill="#ad865b" opacity="0.8" />
          <path d="M40 -5.6 L52 -2.4 L56.4 0 L52 2.4 L40 5.6 Z" fill="url(#itemIcon-wound_tape-wood)" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M44 -2.2 L51 -0.4 M45 2.4 L51 1.2" fill="none" stroke="#927050" strokeWidth="0.8" opacity="0.68" strokeLinecap="round" />
          <path d="M50.4 -3.2 L56.6 0 L50.4 3.2 Z" fill="#1a2628" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M51.2 -1.4 L54.4 0" fill="none" stroke="#9aac9f" strokeWidth="0.8" opacity="0.62" strokeLinecap="round" />
          {/* 铅笔上的小铜箍与缠线 */}
          <path d="M1.4 -5.8 C3 -2 3 2 1.4 5.8 M5 -5.8 C6.6 -2 6.6 2 5 5.8" fill="none" stroke="#37291b" strokeWidth="2.8" />
          <path d="M1.4 -5.8 C3 -2 3 2 1.4 5.8 M5 -5.8 C6.6 -2 6.6 2 5 5.8" fill="none" stroke="#b89563" strokeWidth="1.5" />
        </g>

        {/* 四角的小螺丝与磨损高光 */}
        {[[34, 73.4], [126, 73.4], [34, 126.6], [126, 126.6]].map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r="1.9" fill="#1e3234" stroke="#09171a" strokeWidth="0.9" />
            <path d={`M${x - 1} ${y + 0.5} L${x + 1} ${y - 0.5}`} stroke="#a6b3a5" strokeWidth="0.7" opacity="0.55" strokeLinecap="round" />
          </g>
        ))}
        <g fill="none" stroke="#d0c2a7" strokeWidth="0.9" opacity="0.3" strokeLinecap="round">
          <path d="M30.8 80.6 Q32 73.4 38.6 70.4 M30.6 119.4 Q31.4 127 38 131.4" />
        </g>
        <g fill="#c2b69c" opacity="0.42"><circle cx="119" cy="129.4" r="0.8" /><circle cx="42.4" cy="129" r="0.7" /><circle cx="131" cy="112" r="0.7" /></g>
      </g>
    </g>
  );
}

/* ───────────────────────── 未知物品：纸卷 fallback ───────────────────────── */
function PaperScrollIcon() {
  return (
    <g>
      <defs>
        <linearGradient id="itemIcon-fallback-sheet" x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#f5e7c8" />
          <stop offset="0.5" stopColor="#e0c9a0" />
          <stop offset="1" stopColor="#b99b70" />
        </linearGradient>
        <linearGradient id="itemIcon-fallback-roll" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbf0d4" />
          <stop offset="0.45" stopColor="#dfc69a" />
          <stop offset="1" stopColor="#a98c63" />
        </linearGradient>
        <linearGradient id="itemIcon-fallback-ribbon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c16b58" />
          <stop offset="0.55" stopColor="#99483c" />
          <stop offset="1" stopColor="#692f2b" />
        </linearGradient>
      </defs>
      <g transform="rotate(-10 80 86)">
        {/* 投影 */}
        <path d="M32 65 C60 56 102 58 132 64 L136 114 C104 108 62 111 36 119 Z" fill="#031013" opacity="0.24" transform="translate(4 6)" />
        {/* 展开的纸面 */}
        <path d="M35 60 C62 52 101 52 128 58 L131 109 C104 102 64 104 38 113 Z" fill="url(#itemIcon-fallback-sheet)" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
        <path d="M44 68 C70 63 100 64 122 68" fill="none" stroke="#fff6dd" strokeWidth="1.4" opacity="0.55" strokeLinecap="round" />
        <g fill="none" stroke="#8e7655" strokeWidth="0.85" opacity="0.36" strokeLinecap="round">
          <path d="M52 77 C68 74.6 90 74.6 108 76.6 M50 84.6 C72 82 96 82 116 84.6 M52 92 C68 90 84 89.6 98 91 M56 100.6 C72 98 90 99 106 98" />
        </g>
        {/* 左侧卷起的纸筒 */}
        <ellipse cx="35.4" cy="86.2" rx="12.6" ry="27.2" fill="url(#itemIcon-fallback-roll)" stroke={INK} strokeWidth="2.8" />
        <ellipse cx="37.4" cy="86.2" rx="6.6" ry="18.6" fill="#e2cda6" stroke="#5a4935" strokeWidth="1.4" />
        <path d="M37.4 74 C32.8 77 31.4 85 33.4 92 C35 97 39.6 96.6 40 91 C40.4 86.6 38.4 83.6 36.4 86" fill="none" stroke="#6c5941" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M26 76.4 C23.4 83 23.6 93 27 100" fill="none" stroke="#fff3d5" strokeWidth="1.8" opacity="0.62" strokeLinecap="round" />
        {/* 右侧卷起的纸筒 */}
        <ellipse cx="127" cy="84.2" rx="12.4" ry="26.8" fill="url(#itemIcon-fallback-roll)" stroke={INK} strokeWidth="2.8" />
        <ellipse cx="125" cy="84.2" rx="6.6" ry="18.4" fill="#d8c097" stroke="#5a4935" strokeWidth="1.4" />
        <path d="M125 72 C129.6 75 131 83 128.6 90 C126.8 95 122.4 94 122.4 88.6 C122.4 84.4 124.6 81.6 126.6 84.4" fill="none" stroke="#6c5941" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M134.6 74.6 C137.4 81 137 91 134 98" fill="none" stroke="#fff3d5" strokeWidth="1.8" opacity="0.5" strokeLinecap="round" />
        {/* 系住纸卷的锈红丝带 */}
        <path d="M72.6 53.6 C73.8 69 71.2 94 74 106 L84.4 104.6 C82 91 82 72 83.4 53 Z" fill="url(#itemIcon-fallback-ribbon)" stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
        <path d="M76 55 C77 70 75 90 77 101" fill="none" stroke="#e4a58e" strokeWidth="1.1" opacity="0.55" strokeLinecap="round" />
        <path d="M76.4 104 C72 115 64 122 58.6 133 L68.2 129.6 L75.4 136 C79.6 124 82 114 82.6 104.6 Z" fill="url(#itemIcon-fallback-ribbon)" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M80.6 105 C86 113 93 117.4 98.6 122.6 L91 122.6 L87 128.4 C83.8 120.4 81 112 79 105.8 Z" fill="#8b3e35" stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
        <ellipse cx="79" cy="104.8" rx="6" ry="4.8" fill="#b65d4c" stroke={INK} strokeWidth="2.1" />
        <path d="M76.6 103.6 q3 -1.8 6 -0.4" fill="none" stroke="#eeaf95" strokeWidth="1" opacity="0.6" strokeLinecap="round" />
        <g fill="#826b4c" opacity="0.32"><circle cx="58" cy="65.4" r="0.9" /><circle cx="112" cy="61.6" r="0.8" /><circle cx="104" cy="98.6" r="0.8" /><circle cx="50" cy="105.4" r="0.7" /></g>
      </g>
    </g>
  );
}

// __MORE_ITEMS__

export function ItemIcon({ id, className }: { id: string; className?: string }) {
  let art: ReactNode = null;
  switch (id) {
    case "brass_key": art = <BrassKeyIcon />; break;
    case "basement_key": art = <BasementKeyIcon />; break;
    case "pencil": art = <PencilIcon />; break;
    case "blank_slip": art = <BlankSlipIcon />; break;
    case "rubbing_kit": art = <RubbingKitIcon />; break;
    case "old_flashlight": art = <FlashlightDrawing p="itemIcon-old_flashlight" lit={false} />; break;
    case "battery_aa": art = <BatteryAAIcon />; break;
    case "flashlight": art = <FlashlightDrawing p="itemIcon-flashlight" lit />; break;
    case "old_camera": art = <OldCameraIcon />; break;
    case "flash_bulb": art = <FlashBulbIcon />; break;
    case "camera_ready": art = <CameraReadyIcon />; break;
    case "old_radio": art = <OldRadioIcon />; break;
    case "battery_radio": art = <BatteryRadioIcon />; break;
    case "radio": art = <RadioIcon />; break;
    case "wire": art = <WireIcon />; break;
    case "black_tape": art = <BlackTapeIcon />; break;
    case "fuse_kit": art = <FuseKitIcon />; break;
    case "iron_hook": art = <IronHookIcon />; break;
    case "camera_strap": art = <CameraStrapIcon />; break;
    case "long_hook": art = <LongHookIcon />; break;
    case "pendulum": art = <PendulumIcon />; break;
    case "tangled_tape": art = <TangledTapeIcon />; break;
    case "wound_tape": art = <WoundTapeIcon />; break;
    default: art = <PaperScrollIcon />;
  }
  return (
    <svg
      viewBox="0 0 160 160"
      className={`item-icon ${className ?? ""}`}
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMid meet"
    >
      {art}
    </svg>
  );
}
