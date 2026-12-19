/**
 * 《雾屿回声》证物卡插画。
 * 全部为原创内联 SVG：旧书插图 / 雨夜墨线本风格，共用 ArtDefs 中的滤镜与图案。
 * 每个证物一套独立构图，本地 defs 均以 evidenceArt-<id>- 为前缀。
 */

function Vignette() {
  return <rect width="360" height="240" fill="url(#vignette)" pointerEvents="none" />;
}

function Chrysanthemum({ x, y, s }: { x: number; y: number; s: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
        <ellipse key={a} cx="0" cy="-5" rx="1.9" ry="4.6" fill="#e9e1c6" stroke="#5d675e" strokeWidth="0.6" transform={`rotate(${a})`} />
      ))}
      <circle r="2.1" fill="#c99a4c" stroke="#5b4b2c" strokeWidth="0.5" />
    </g>
  );
}

/* ───────────────────────── 01 新馆纪念墙剪报 ───────────────────────── */
function MemorialArt() {
  return (
    <g>
      <defs>
        <linearGradient id="evidenceArt-memorial-bg" x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#233d3e" />
          <stop offset="0.5" stopColor="#11272a" />
          <stop offset="1" stopColor="#071214" />
        </linearGradient>
        <radialGradient id="evidenceArt-memorial-glow" cx="0.1" cy="0.04" r="0.8">
          <stop offset="0" stopColor="#e6ad5c" stopOpacity="0.34" />
          <stop offset="0.45" stopColor="#b58147" stopOpacity="0.1" />
          <stop offset="1" stopColor="#b58147" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="evidenceArt-memorial-paper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f1e1bd" />
          <stop offset="0.55" stopColor="#e3cfa7" />
          <stop offset="1" stopColor="#c5ac80" />
        </linearGradient>
        <linearGradient id="evidenceArt-memorial-stone" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#c6c4a9" />
          <stop offset="0.55" stopColor="#a2a78f" />
          <stop offset="1" stopColor="#75877c" />
        </linearGradient>
        <linearGradient id="evidenceArt-memorial-slab" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e0d4b3" />
          <stop offset="0.6" stopColor="#c9c1a2" />
          <stop offset="1" stopColor="#a3a48d" />
        </linearGradient>
        <pattern id="evidenceArt-memorial-dots" width="3.6" height="3.6" patternUnits="userSpaceOnUse" patternTransform="rotate(18)">
          <circle cx="1" cy="1" r="0.65" fill="#10201f" />
        </pattern>
        <clipPath id="evidenceArt-memorial-photoClip">
          <rect x="42" y="56" width="182" height="141" />
        </clipPath>
      </defs>

      {/* 公告栏的暗绿底子与灯光 */}
      <rect width="360" height="240" fill="url(#evidenceArt-memorial-bg)" />
      <rect width="360" height="240" fill="url(#evidenceArt-memorial-glow)" />
      <g fill="none" stroke="#7f9d96" strokeLinecap="round" opacity="0.13">
        <path d="M-8 54 C60 46 120 58 192 50" strokeWidth="2" />
        <path d="M-8 66 C72 58 148 70 232 58" strokeWidth="1" />
        <path d="M206 228 C252 214 312 216 366 206" strokeWidth="1.6" />
        <path d="M156 10 C214 4 290 8 364 0" strokeWidth="1.2" />
      </g>
      {/* 压在下面的旧告示纸角 */}
      <path d="M0 58 L22 54 L26 190 L0 198 Z" fill="#213b3c" stroke="#081314" strokeWidth="1.4" />
      <path d="M336 28 L360 24 L360 182 L338 176 Z" fill="#1e3637" stroke="#081314" strokeWidth="1.4" />
      <path d="M2 88 L20 84 M2 96 L17 92 M2 104 L21 99 M2 144 L24 140 M2 152 L18 149" fill="none" stroke="#7f9d96" strokeWidth="1.2" opacity="0.3" />
      <path d="M341 64 L360 60 M341 72 L357 68 M342 112 L360 108 M342 120 L355 117" fill="none" stroke="#7f9d96" strokeWidth="1.2" opacity="0.3" />
      <circle cx="12" cy="64" r="2.6" fill="#b85a4c" stroke="#3d201d" strokeWidth="1" />
      <circle cx="349" cy="36" r="2.4" fill="#b85a4c" stroke="#3d201d" strokeWidth="1" />

      <g transform="rotate(-2 180 120)">
        {/* 剪报的投影与纸面 */}
        <path d="M28 21 L332 14 L335 195 L308 220 L26 225 L22 130 Z" transform="translate(5 7)" fill="#02090b" opacity="0.55" />
        <path d="M28 21 L332 14 L335 195 L308 220 L26 225 L22 130 Z" fill="url(#evidenceArt-memorial-paper)" stroke="#241f18" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M28 21 L332 14 L335 195 L308 220 L26 225 L22 130 Z" fill="url(#paper-fibers)" opacity="0.55" />
        {/* 折角、折痕和纸边 */}
        <path d="M335 195 L308 220 L335 218 Z" fill="#f2e2bd" stroke="#3b3226" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M308 220 L335 195 L327 211 Z" fill="#a88e66" opacity="0.45" />
        <path d="M298 15 L290 219" fill="none" stroke="#fff4d8" strokeWidth="1" opacity="0.38" />
        <path d="M300 15 L292 219" fill="none" stroke="#655439" strokeWidth="0.9" opacity="0.22" />
        <path d="M30 20 L330 14" fill="none" stroke="#fff6dd" strokeWidth="1" opacity="0.5" />
        <g fill="#7d6848" opacity="0.35">
          <circle cx="52" cy="210" r="1" /><circle cx="60" cy="214" r="0.7" /><circle cx="286" cy="184" r="0.9" />
          <circle cx="322" cy="86" r="0.8" /><circle cx="318" cy="165" r="1.1" /><circle cx="70" cy="38" r="0.7" />
        </g>
        <g fill="#b08e5e" opacity="0.22">
          <ellipse cx="304" cy="178" rx="9" ry="7" /><ellipse cx="40" cy="186" rx="6" ry="5" />
        </g>

        {/* 报头 */}
        <text x="42" y="42" fontFamily="KaiTi, STKaiti, serif" fontSize="18.5" fontWeight="700" letterSpacing="1.6" fill="#222a29">新馆纪念墙落成</text>
        <text x="326" y="40" textAnchor="end" fontFamily="KaiTi, STKaiti, serif" fontSize="9.5" letterSpacing="0.3" fill="#4b4c42">1999 年 11 月 7 日</text>
        <path d="M42 47 L327 46 M42 50.4 L327 49.4" fill="none" stroke="#4d4f44" strokeWidth="0.9" opacity="0.75" />
        {/* 日期旁的铅笔划痕与石墨屑 */}
        <ellipse cx="273" cy="48" rx="36" ry="4" fill="#66645d" opacity="0.12" />
        <path d="M230 45.5 C246 43.8 262 46.8 279 45 C291 43.7 303 46.2 318 43.6 C322 43 326 42.4 330 41" fill="none" stroke="#444644" strokeWidth="2.2" strokeLinecap="round" opacity="0.8" />
        <path d="M241 47.6 C258 46 274 48 292 46.2 C304 45 312 46.4 325 44.2" fill="none" stroke="#696963" strokeWidth="1" strokeLinecap="round" opacity="0.65" />
        <g fill="#40413e" opacity="0.55">
          <circle cx="293" cy="42.6" r="0.8" /><circle cx="301" cy="47.6" r="0.6" /><circle cx="312" cy="42" r="0.7" />
          <circle cx="323" cy="46.8" r="0.6" /><circle cx="268" cy="50.4" r="0.6" /><circle cx="318" cy="39.8" r="0.5" />
        </g>

        {/* 新闻照片：石刻纪念墙 */}
        <g clipPath="url(#evidenceArt-memorial-photoClip)">
          <rect x="42" y="56" width="182" height="141" fill="url(#evidenceArt-memorial-stone)" />
          <g fill="none" stroke="#4d6059" strokeWidth="1.1" opacity="0.5">
            <path d="M42 80 L224 80 M42 112 L224 112 M42 148 L224 148 M42 180 L224 180" />
            <path d="M76 56 L76 80 M146 56 L146 80 M190 56 L190 80 M58 80 L58 112 M120 80 L120 112 M210 80 L210 112" />
            <path d="M96 112 L96 148 M158 112 L158 148 M204 112 L204 148 M70 148 L70 180 M180 148 L180 180 M54 180 L54 197 M214 180 L214 197" />
          </g>
          <path d="M42 56 L224 56 L224 70 L42 74 Z" fill="#0c1c1d" opacity="0.22" />
          {/* 中央石板 */}
          <rect x="66" y="72" width="137" height="114" fill="#0e1e1f" opacity="0.4" transform="translate(2.5 3)" />
          <rect x="64" y="70" width="137" height="114" fill="url(#evidenceArt-memorial-slab)" stroke="#3a4b45" strokeWidth="1.6" />
          <path d="M66 182 L66 72 L199 72" fill="none" stroke="#f5eccf" strokeWidth="1.4" opacity="0.6" />
          <path d="M199 72 L199 182 L66 182" fill="none" stroke="#4d5e55" strokeWidth="1.2" opacity="0.45" />
          <path d="M78 80 L187 80 M78 176 L187 176" fill="none" stroke="#697564" strokeWidth="0.8" opacity="0.55" />
          {/* 刻字：暗字+浅色高光 */}
          <text x="137" y="122" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="30" fontWeight="700" letterSpacing="2" fill="#f7eed4" opacity="0.9">周有德</text>
          <text x="135.5" y="120.6" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="30" fontWeight="700" letterSpacing="2" fill="#29322f">周有德</text>
          <text x="137" y="143.6" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="15.5" letterSpacing="3" fill="#f5ecd1" opacity="0.85">因公殉职</text>
          <text x="135.6" y="142.4" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="15.5" letterSpacing="3" fill="#37443e">因公殉职</text>
          <path d="M92 151 L180 151" fill="none" stroke="#4d5c51" strokeWidth="0.9" opacity="0.65" />
          <text x="136.6" y="166.2" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="11" letterSpacing="1.4" fill="#3c4942">1999.11.07</text>
          <g fill="none" stroke="#6e7968" strokeWidth="1" opacity="0.75">
            <path d="M136 81 L139.5 86 L136 91 L132.5 86 Z" />
            <path d="M95 158 L101 158 M172 158 L178 158" />
          </g>
          {/* 石缝里的暗色与潮痕 */}
          <path d="M42 56 L76 56 L48 128 Z" fill="#e9dfbf" opacity="0.13" />
          <path d="M198 70 C203 96 197 124 203 152 L224 168 L224 56 Z" fill="#0c1c1e" opacity="0.14" />
          <path d="M71 150 C69 157 72 165 70 174 M176 76 C179 84 175 88 177 96" fill="none" stroke="#5b796d" strokeWidth="1.6" opacity="0.35" strokeLinecap="round" />
          {/* 石脚前的一小束白菊 */}
          <g fill="none" stroke="#31504a" strokeWidth="1.7" strokeLinecap="round">
            <path d="M56 197 C60 189 64 184 67 179" /><path d="M64 198 C70 185 75 178 80 173" /><path d="M76 198 C82 188 86 183 90 179" />
          </g>
          <path d="M68 188 C62 184 58 187 62 190 C66 191 70 190 72 192 Z" fill="#3d5e55" />
          <path d="M84 188 C90 183 95 185 91 189 C88 191 86 192 84 194 Z" fill="#3d5e55" />
          <Chrysanthemum x={67} y={178} s={1.05} />
          <Chrysanthemum x={80} y={172} s={0.9} />
          <Chrysanthemum x={91} y={178} s={0.8} />
          {/* 印刷网点与褪色水渍 */}
          <rect x="42" y="56" width="182" height="141" fill="url(#evidenceArt-memorial-dots)" opacity="0.2" />
          <ellipse cx="196" cy="184" rx="26" ry="15" fill="#d7bd8e" opacity="0.16" />
          <path d="M42 56 L224 56 L224 62 L42 62 Z" fill="#0b1819" opacity="0.2" />
        </g>
        <rect x="42" y="56" width="182" height="141" fill="none" stroke="#222b26" strokeWidth="1.7" />
        <path d="M44 58 L222 58" fill="none" stroke="#fbf0d4" strokeWidth="0.8" opacity="0.35" />
        <text x="42" y="210" fontFamily="KaiTi, STKaiti, serif" fontSize="9.6" letterSpacing="0.4" fill="#484b40">新馆门厅里的纪念墙。</text>

        {/* 右侧正文栏（模拟铅字排版） */}
        <text x="235" y="69" fontFamily="KaiTi, STKaiti, serif" fontSize="11.4" fontWeight="700" letterSpacing="0.4" fill="#2a3230">纪念墙上的名字</text>
        <g fill="none" stroke="#343a35" strokeLinecap="round">
          <path d="M235 81 L318 80.4 M235 87 L322 86.2 M235 93 L314 92.4" strokeWidth="1.9" opacity="0.68" />
          {[101, 109, 117, 125, 133, 141, 149, 157, 165, 173, 181, 189].map((y, i) => (
            <path key={y} d={`M235 ${y} L${i % 4 === 3 ? 296 : i % 3 === 1 ? 318 : 323} ${y - 0.5}`} strokeWidth="1.35" opacity="0.55" />
          ))}
          <path d="M235 197 L286 196.6" strokeWidth="1.35" opacity="0.5" />
        </g>

        {/* 旧纸纤维、污点与边角磨损 */}
        <g fill="none" stroke="#8d7758" strokeLinecap="round" opacity="0.3">
          <path d="M82 214 q14 -5 28 -1 M276 30 q8 3 15 0 M60 65 q10 -4 16 0" strokeWidth="0.8" />
        </g>
        <path d="M26 225 L44 224 M308 220 L328 218" fill="none" stroke="#fff2d2" strokeWidth="0.8" opacity="0.4" />
      </g>

      <Vignette />
    </g>
  );
}

/* ───────────────────────── 02 被刮空的值班表 ───────────────────────── */
function RosterGashArt() {
  return (
    <g>
      <defs>
        <linearGradient id="evidenceArt-roster_gash-bg" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#25403f" />
          <stop offset="0.55" stopColor="#13292c" />
          <stop offset="1" stopColor="#081417" />
        </linearGradient>
        <radialGradient id="evidenceArt-roster_gash-glow" cx="0.08" cy="0.02" r="0.85">
          <stop offset="0" stopColor="#e6ad5c" stopOpacity="0.3" />
          <stop offset="0.5" stopColor="#b58147" stopOpacity="0.08" />
          <stop offset="1" stopColor="#b58147" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="evidenceArt-roster_gash-paper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f0e0bd" />
          <stop offset="0.5" stopColor="#e3cda3" />
          <stop offset="1" stopColor="#c3a97c" />
        </linearGradient>
        <linearGradient id="evidenceArt-roster_gash-scrape" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#fbf3df" />
          <stop offset="0.55" stopColor="#ece0c5" />
          <stop offset="1" stopColor="#cdbfa2" />
        </linearGradient>
        <linearGradient id="evidenceArt-roster_gash-curl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff7e3" />
          <stop offset="1" stopColor="#bfae8c" />
        </linearGradient>
      </defs>

      <rect width="360" height="240" fill="url(#evidenceArt-roster_gash-bg)" />
      <rect width="360" height="240" fill="url(#evidenceArt-roster_gash-glow)" />
      {/* 墙板的竖缝与旧钉痕 */}
      <g fill="none" stroke="#071214" strokeWidth="2" opacity="0.55">
        <path d="M82 0 L79 240 M188 0 L186 240 M296 0 L300 240" />
      </g>
      <g fill="none" stroke="#8aa59e" strokeWidth="1" opacity="0.16">
        <path d="M86 0 L83 240 M192 0 L190 240 M300 0 L304 240" />
        <path d="M12 34 C54 24 98 38 138 28 M224 214 C264 204 310 220 354 208" />
      </g>
      <g fill="#0a1517" opacity="0.45">
        <circle cx="294" cy="56" r="3" /><circle cx="283" cy="202" r="2.6" /><circle cx="34" cy="88" r="2.2" />
      </g>

      <g transform="rotate(1.4 180 120)">
        {/* 纸张与投影 */}
        <path d="M24 17 C94 11 212 22 337 15 L332 204 C333 216 326 222 314 224 L24 225 C19 206 25 172 21 136 C24 100 19 56 24 17 Z" transform="translate(5 7)" fill="#02090b" opacity="0.55" />
        <path d="M24 17 C94 11 212 22 337 15 L332 204 C333 216 326 222 314 224 L24 225 C19 206 25 172 21 136 C24 100 19 56 24 17 Z" fill="url(#evidenceArt-roster_gash-paper)" stroke="#231e17" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M24 17 C94 11 212 22 337 15 L332 204 C333 216 326 222 314 224 L24 225 C19 206 25 172 21 136 C24 100 19 56 24 17 Z" fill="url(#paper-fibers)" opacity="0.55" />
        <path d="M26 18 C94 12 212 23 336 16" fill="none" stroke="#fff5da" strokeWidth="1" opacity="0.55" />
        <path d="M23 226 L314 224 L332 205" fill="none" stroke="#f5e7c6" strokeWidth="0.8" opacity="0.35" />
        {/* 纸面折痕、旧渍 */}
        <path d="M56 18 L48 224" fill="none" stroke="#fff4d8" strokeWidth="1" opacity="0.28" />
        <path d="M58 18 L50 224" fill="none" stroke="#6d5b41" strokeWidth="0.9" opacity="0.2" />
        <ellipse cx="298" cy="206" rx="26" ry="14" fill="#8c6c44" opacity="0.12" />
        <ellipse cx="300" cy="206" rx="19" ry="9" fill="none" stroke="#765a39" strokeWidth="1.2" opacity="0.16" />
        <g fill="#806947" opacity="0.32">
          <circle cx="42" cy="60" r="1.1" /><circle cx="323" cy="74" r="0.9" /><circle cx="314" cy="166" r="1" /><circle cx="38" cy="204" r="0.8" />
        </g>
        <path d="M324 222 C326 206 330 196 335 186 L337 197 C334 207 331 213 328 223 Z" fill="#bca37a" opacity="0.8" />

        {/* 标题 */}
        <text x="42" y="43" fontFamily="KaiTi, STKaiti, serif" fontSize="15.5" fontWeight="700" letterSpacing="1.4" fill="#202a29">旧馆夜间值班表</text>
        <text x="319" y="42" textAnchor="end" fontFamily="KaiTi, STKaiti, serif" fontSize="10.6" letterSpacing="0.6" fill="#4d5046">1999 年 11 月</text>
        <path d="M40 50 L322 49.3 M40 53.2 L322 52.5" fill="none" stroke="#3d4743" strokeWidth="1" opacity="0.85" />

        {/* 表格 */}
        <g fill="none" stroke="#303b38" strokeLinecap="round" strokeLinejoin="round">
          <rect x="40" y="62" width="282" height="150" strokeWidth="1.9" />
          <path d="M40 84 L322 83.4 M40 113 L322 112.4 M40 142 L322 141.4 M40 181 L322 180.4 M40 202 L322 201.4" strokeWidth="1.35" />
          <path d="M100 62 L100 212 M198 62 L198 212" strokeWidth="1.35" />
          <path d="M40 62 L322 61.4 L322 84 L40 84.6 Z" fill="#203e52" fillOpacity="0.1" stroke="none" />
        </g>
        <text x="70" y="78" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="11.5" letterSpacing="1.5" fill="#3c4743">日期</text>
        <text x="149" y="78" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="11.5" letterSpacing="2" fill="#3c4743">值班人</text>
        <text x="260" y="78" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="11.5" letterSpacing="2" fill="#3c4743">备注</text>

        {/* 其他行的手写笔迹（不写具体姓名，只留墨迹） */}
        <g fill="none" stroke="#3d423e" strokeLinecap="round" strokeLinejoin="round" opacity="0.78">
          <path d="M116 101 C121 95 125 97 124 103 C128 97 133 98 132 104 C136 99 142 98 143 104 C147 100 152 102 152 104" strokeWidth="1.8" />
          <path d="M216 101 C220 96 224 98 223 104 C228 99 232 99 232 104 C237 98 243 99 246 103 C250 98 256 99 259 104 C264 99 270 100 273 103 C278 98 282 100 284 103" strokeWidth="1.6" />
          <path d="M113 131 C117 124 122 127 121 133 C126 127 131 129 130 134 C135 128 140 128 144 133 C148 129 153 130 154 134" strokeWidth="1.8" />
          <path d="M216 131 C220 126 225 127 223 133 C229 128 233 129 234 134 C240 130 246 130 250 133 C255 128 260 131 262 133" strokeWidth="1.6" />
          <path d="M115 192 C119 186 124 188 123 193 C128 188 133 189 135 194 C140 189 146 189 150 192" strokeWidth="1.8" />
          <path d="M217 183 C221 187 226 191 232 193 C237 188 240 186 244 191 C250 186 257 186 262 191 C268 186 274 187 278 191 C283 186 288 188 292 192" strokeWidth="1.6" />
        </g>
        {/* 11.05 / 11.06 / 11.08 日期 */}
        <g fontFamily="KaiTi, STKaiti, serif" fill="#303b38">
          <text fontFamily="KaiTi, STKaiti, serif" x="70" y="102" textAnchor="middle" fontSize="13.5" letterSpacing="0.6">11.05</text>
          <text fontFamily="KaiTi, STKaiti, serif" x="70" y="131" textAnchor="middle" fontSize="13.5" letterSpacing="0.6">11.06</text>
          <text fontFamily="KaiTi, STKaiti, serif" x="70" y="196" textAnchor="middle" fontSize="13.5" letterSpacing="0.6">11.08</text>
          <text fontFamily="KaiTi, STKaiti, serif" x="70" y="166.5" textAnchor="middle" fontSize="15.5" fontWeight="700" letterSpacing="0.6" fill="#172425">11.07</text>
        </g>

        {/* 重点行底色 */}
        <path d="M40.8 142 L321.2 141.4" fill="none" stroke="#f9edcf" strokeWidth="0.8" opacity="0.6" />
        <path d="M199 143 L320 142.4 L320 180.2 L199 180.8 Z" fill="#dfe2cf" fillOpacity="0.3" />
        <path d="M200 144 L200 180" fill="none" stroke="#5e786f" strokeWidth="0.9" opacity="0.45" />

        {/* 被刀片刮空的姓名格 */}
        <path d="M102 144 C118 140 156 143 194 144 C196 152 192 164 195 175 C177 179 138 176 103 179 C100 169 103 157 102 144 Z" fill="url(#evidenceArt-roster_gash-scrape)" />
        <path d="M104 146 C124 143 154 146 191 146" fill="none" stroke="#b9a887" strokeWidth="1.2" opacity="0.55" />
        {/* 深刮口：露出底板 */}
        <g fill="none" strokeLinecap="round">
          <path d="M124 174 C137 163 148 153 162 145" stroke="#6d6654" strokeWidth="3.6" opacity="0.45" />
          <path d="M126 173 C138 162 150 153 164 146" stroke="#24383a" strokeWidth="2" />
          <path d="M146 176 C156 167 168 158 182 150" stroke="#6d6654" strokeWidth="3" opacity="0.4" />
          <path d="M147 175 C157 166 169 158 182 151" stroke="#2e4041" strokeWidth="1.5" />
          <path d="M112 165 C121 158 128 153 137 148" stroke="#fff9e9" strokeWidth="1.2" opacity="0.9" />
        </g>
        <path d="M142 156 C150 156 155 162 153 168 C148 170 144 165 140 162 Z" fill="#213638" opacity="0.8" />
        <path d="M144 158 C149 158 152 162 151 166 C147 166 144 162 144 158 Z" fill="#0e2023" />
        {/* 纸絮、毛边与纸屑 */}
        <g fill="none" strokeLinecap="round">
          {[
            "M107 150 q4 -4 8 -1", "M113 148 q3 4 6 1", "M120 149 q4 -5 9 -2", "M131 147 q2 5 7 3",
            "M154 148 q5 -4 8 0", "M166 147 q3 4 7 2", "M175 148 q4 -3 8 -2", "M183 151 q5 3 6 8",
            "M186 161 q-4 3 -9 2", "M184 169 q4 2 3 6", "M175 173 q2 -4 7 -3", "M164 172 q4 4 8 1",
            "M155 174 q-2 4 -7 3", "M142 172 q-3 4 -8 2", "M131 173 q2 4 -2 6", "M118 173 q-4 3 -9 1",
            "M109 169 q4 -3 8 0", "M107 160 q3 2 7 0", "M108 155 q-4 2 -3 6", "M126 151 q6 -2 10 1",
            "M139 150 q3 4 8 2", "M170 158 q3 3 2 7", "M158 160 q4 -3 7 0", "M124 160 q4 2 8 0",
            "M133 166 q4 -3 8 0", "M140 158 q4 -2 8 0", "M174 164 q-3 3 -7 2", "M117 165 q5 -2 9 0",
          ].map((d) => (
            <path key={d} d={d} stroke={d.length % 3 === 0 ? "#fffaf0" : "#a99879"} strokeWidth={d.length % 3 === 0 ? 1 : 0.85} opacity={d.length % 3 === 0 ? 0.9 : 0.65} />
          ))}
        </g>
        {/* 卷起的纸边与纸卷 */}
        <path d="M104 145 C118 139 137 142 154 143 C143 146 136 149 126 148 C117 147 110 148 104 151 Z" fill="url(#evidenceArt-roster_gash-curl)" stroke="#70624c" strokeWidth="1" />
        <path d="M113 146 C120 145 126 146 132 145" fill="none" stroke="#9d8c6e" strokeWidth="0.9" />
        <path d="M139 146 C144 142 154 141.5 161 143.6 C164 145 161 147 156 147.2 C149 147.6 143 148 139 146 Z" fill="#f8efd8" stroke="#6d604b" strokeWidth="1" />
        <path d="M144 145.4 C149 143.3 154 143.6 158 145.2" fill="none" stroke="#93826a" strokeWidth="0.9" />
        <path d="M158 180.5 C169 177 180 178.5 190 177.8 C190 181 180 182.2 168 183.5 C163 184 158 183.5 158 180.5 Z" fill="#d5c4a1" stroke="#75664d" strokeWidth="0.9" />
        <path d="M179 178.8 C185 178.2 190 179 191 180.2 C189 181.5 183 181.6 179 180.8 Z" fill="#f3e7cc" stroke="#6d604b" strokeWidth="0.9" />
        <path d="M163 181.2 C171 179.6 178 180 185 180.8" fill="none" stroke="#93826a" strokeWidth="0.8" opacity="0.8" />
        <path d="M106 178.5 C118 176 130 178 140 177.4 C132 181.4 118 182.2 106 181.6 Z" fill="#e1d0ae" stroke="#796b54" strokeWidth="0.9" />
        {/* 落在桌上的纸屑 */}
        <g fill="#efe2c5" stroke="#88775a" strokeWidth="0.7">
          <path d="M148 218 q4 -5 9 -2 q-2 5 -9 2 Z" /><path d="M167 207 q5 -1 7 3 q-5 2 -7 -3 Z" />
          <path d="M187 216 q3 -4 7 -1 q-3 3 -7 1 Z" /><path d="M130 209 q4 -2 5 2 q-4 2 -5 -2 Z" />
          <path d="M213 214 q4 -3 7 1 q-4 3 -7 -1 Z" /><path d="M96 219 q4 -3 7 0 q-3 3 -7 0 Z" />
        </g>
        <g fill="none" stroke="#c9b995" strokeWidth="1.2" strokeLinecap="round" opacity="0.8">
          <path d="M156 214 q4 -5 7 -1 M172 220 q3 -3 6 -1 M199 208 q2 -3 7 -2 M118 215 q3 -3 6 -1" />
        </g>

        {/* 打印的“擅离职守” */}
        <g>
          <rect x="204" y="149" width="113" height="26" rx="0.8" fill="#cdd3c3" opacity="0.34" />
          <text x="260.5" y="167.8" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="22.5" fontWeight="700" letterSpacing="1.2" fill="#182324">擅离职守</text>
          <path d="M207 176.4 L312 176.4" fill="none" stroke="#1f2b2c" strokeWidth="0.7" opacity="0.35" strokeDasharray="1.5 2.2" />
        </g>

        {/* 图钉 */}
        <ellipse cx="180.5" cy="24.5" rx="7.5" ry="4.6" fill="#061113" opacity="0.5" />
        <circle cx="180" cy="21.5" r="6.4" fill="#a94e42" stroke="#2a1715" strokeWidth="1.4" />
        <circle cx="178" cy="19.2" r="2.2" fill="#f3b49b" opacity="0.75" />
        <circle cx="184" cy="24.6" r="1" fill="#6e2e28" />
      </g>

      <Vignette />
    </g>
  );
}

/* ───────────────────────── 03 档案室母本值班表 ───────────────────────── */
function MasterRosterArt() {
  return (
    <g>
      <defs>
        <linearGradient id="evidenceArt-master_roster-bg" x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#1e393a" />
          <stop offset="0.5" stopColor="#10262a" />
          <stop offset="1" stopColor="#071315" />
        </linearGradient>
        <radialGradient id="evidenceArt-master_roster-glow" cx="0.16" cy="0.18" r="0.72">
          <stop offset="0" stopColor="#9fc0b2" stopOpacity="0.24" />
          <stop offset="0.5" stopColor="#5d8a86" stopOpacity="0.08" />
          <stop offset="1" stopColor="#5d8a86" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="evidenceArt-master_roster-frame" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5d3c29" />
          <stop offset="0.4" stopColor="#352117" />
          <stop offset="1" stopColor="#1a100c" />
        </linearGradient>
        <linearGradient id="evidenceArt-master_roster-paper" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#e9d5ac" />
          <stop offset="0.55" stopColor="#d5bd92" />
          <stop offset="1" stopColor="#b29568" />
        </linearGradient>
        <linearGradient id="evidenceArt-master_roster-brass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#d6b16a" />
          <stop offset="0.5" stopColor="#9a723b" />
          <stop offset="1" stopColor="#5e431f" />
        </linearGradient>
        <clipPath id="evidenceArt-master_roster-glass">
          <rect x="56" y="42" width="250" height="166" />
        </clipPath>
      </defs>

      <rect width="360" height="240" fill="url(#evidenceArt-master_roster-bg)" />
      <rect width="360" height="240" fill="url(#evidenceArt-master_roster-glow)" />
      {/* 档案室暗墙的潮气与壁纸纹 */}
      <g fill="none" stroke="#7f9d96" strokeLinecap="round" opacity="0.12">
        <path d="M0 36 L64 32 M296 214 L360 208" strokeWidth="1.8" />
        <path d="M14 198 C28 180 20 160 30 144" strokeWidth="1.2" />
        <path d="M344 56 C336 74 346 90 340 108" strokeWidth="1.2" />
      </g>
      <g stroke="#0c1e20" strokeWidth="1.2" opacity="0.35">
        {[24, 70, 120, 170, 220, 270, 320, 356].map((x) => (
          <path key={x} d={`M${x} 0 L${x + 4} 240`} fill="none" />
        ))}
      </g>
      <ellipse cx="182" cy="236" rx="138" ry="12" fill="#030c0e" opacity="0.4" />

      {/* 挂钉与挂绳 */}
      <path d="M39 29 L184 7 L320 23" fill="none" stroke="#17120d" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M39 28 L184 6 L320 22" fill="none" stroke="#7a6b50" strokeWidth="1.1" strokeLinecap="round" opacity="0.8" />
      <circle cx="184" cy="7" r="3.4" fill="#9b855c" stroke="#211910" strokeWidth="1.2" />
      <circle cx="183" cy="6" r="1" fill="#f3e4bd" opacity="0.7" />

      <g transform="rotate(-1.1 180 125)">
        {/* 镜框投影 */}
        <rect x="42" y="31" width="292" height="204" rx="4" fill="#020a0b" opacity="0.55" />
        {/* 木框 */}
        <rect x="36" y="24" width="292" height="204" rx="3" fill="url(#evidenceArt-master_roster-frame)" stroke="#130c08" strokeWidth="2.8" />
        <rect x="42" y="30" width="280" height="192" rx="2" fill="none" stroke="#92643c" strokeWidth="1.7" opacity="0.55" />
        <rect x="46" y="34" width="272" height="184" rx="1.5" fill="none" stroke="#160d09" strokeWidth="2" />
        <rect x="48" y="36" width="268" height="180" fill="none" stroke="#7c5635" strokeWidth="1" opacity="0.55" />
        {/* 木纹 */}
        <g fill="none" stroke="#a5774c" strokeLinecap="round" opacity="0.25">
          <path d="M60 27 C120 24 180 29 250 25 C280 24 310 27 323 25" strokeWidth="1" />
          <path d="M40 219 C110 223 190 217 270 222 C288 223 304 222 324 223" strokeWidth="1.2" />
          <path d="M38 60 C40 100 37 150 39 200" strokeWidth="1" />
          <path d="M326 56 C328 100 326 144 328 194" strokeWidth="1" />
          <path d="M86 221 C100 219 120 222 140 220" strokeWidth="0.9" />
        </g>
        {/* 黄铜包角与铆钉 */}
        {[
          { x: 36, y: 24, sx: 1, sy: 1 },
          { x: 328, y: 24, sx: -1, sy: 1 },
          { x: 36, y: 228, sx: 1, sy: -1 },
          { x: 328, y: 228, sx: -1, sy: -1 },
        ].map(({ x, y, sx, sy }) => (
          <g key={`${x}-${y}`}>
            <path d={`M${x} ${y} h${24 * sx} l${-24 * sx} ${24 * sy} Z`} fill="url(#evidenceArt-master_roster-brass)" stroke="#2a1b0d" strokeWidth="1.4" strokeLinejoin="round" />
            <path d={`M${x + 7 * sx} ${y + 3 * sy} L${x + 3 * sx} ${y + 7 * sy}`} fill="none" stroke="#ffe3a3" strokeWidth="1.2" opacity="0.6" />
            <circle cx={x + 9 * sx} cy={y + 9 * sy} r="1.9" fill="#4d3419" stroke="#e1bd75" strokeWidth="0.6" />
          </g>
        ))}

        {/* 镜框内的母本纸页 */}
        <rect x="56" y="42" width="250" height="166" fill="url(#evidenceArt-master_roster-paper)" stroke="#1d130d" strokeWidth="2" />
        <g clipPath="url(#evidenceArt-master_roster-glass)">
          <rect x="56" y="42" width="250" height="166" fill="url(#paper-fibers)" opacity="0.5" />
          {/* 受潮与霉斑 */}
          <ellipse cx="284" cy="190" rx="28" ry="18" fill="#81643e" opacity="0.22" />
          <ellipse cx="70" cy="48" rx="24" ry="13" fill="#6f5a3d" opacity="0.18" />
          <g fill="#7a5f3e" opacity="0.3">
            <circle cx="72" cy="190" r="1.4" /><circle cx="80" cy="184" r="0.8" /><circle cx="90" cy="195" r="1" />
            <circle cx="294" cy="64" r="1.1" /><circle cx="286" cy="57" r="0.7" /><circle cx="299" cy="86" r="0.8" />
            <circle cx="64" cy="96" r="0.8" /><circle cx="292" cy="186" r="1.2" /><circle cx="278" cy="198" r="0.7" />
          </g>
          <path d="M228 48 C232 76 224 98 229 126 C232 150 227 178 231 203" fill="none" stroke="#fff3d4" strokeWidth="1" opacity="0.3" />
          <path d="M198 44 C200 84 196 122 200 162 C201 179 200 193 201 207" fill="none" stroke="#6e583a" strokeWidth="0.9" opacity="0.18" />

          {/* 卷首 */}
          <text x="70" y="60" fontFamily="KaiTi, STKaiti, serif" fontSize="8.5" letterSpacing="0.8" fill="#594b38">旧馆档案室　永久保存</text>
          <text x="296" y="60" textAnchor="end" fontFamily="KaiTi, STKaiti, serif" fontSize="8.5" letterSpacing="0.5" fill="#594b38">卷宗 1999-11</text>
          <text x="180" y="81" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="18" fontWeight="700" letterSpacing="3" fill="#262e2b">值班母本</text>
          <path d="M68 87 L296 86.4 M68 90 L296 89.4" fill="none" stroke="#4b4f42" strokeWidth="0.9" opacity="0.8" />

          {/* 母本表格 */}
          <g fill="none" stroke="#34403b" strokeLinejoin="round">
            <rect x="70" y="98" width="226" height="86" strokeWidth="1.7" />
            <path d="M70 116 L296 115.4 M70 135 L296 134.4 M70 155 L296 154.4 M70 185 L296 184.4" strokeWidth="1.15" />
            <path d="M122 98 L122 184 M204 98 L204 184" strokeWidth="1.15" />
            <path d="M70 98 L296 97.4 L296 116 L70 116.6 Z" fill="#203e52" fillOpacity="0.11" stroke="none" />
          </g>
          <g textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="10" letterSpacing="1.6" fill="#3f4a43">
            <text fontFamily="KaiTi, STKaiti, serif" x="96" y="111">日期</text><text fontFamily="KaiTi, STKaiti, serif" x="163" y="111">值班人</text><text fontFamily="KaiTi, STKaiti, serif" x="250" y="111">备注</text>
          </g>
          <g textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="12.5" fill="#35423c">
            <text fontFamily="KaiTi, STKaiti, serif" x="96" y="130.5">11.05</text><text fontFamily="KaiTi, STKaiti, serif" x="96" y="150">11.06</text><text fontFamily="KaiTi, STKaiti, serif" x="96" y="177" fontWeight="700" fill="#1c2927">11.07</text><text fontFamily="KaiTi, STKaiti, serif" x="96" y="199" fontSize="12">11.08</text>
          </g>
          {/* 其他格子的手写痕迹 */}
          <g fill="none" stroke="#3e4239" strokeLinecap="round" opacity="0.75">
            <path d="M132 128 C137 122 140 126 140 130 C144 124 148 125 148 130 C152 124 157 126 159 130 C164 125 170 126 173 130 C178 125 184 127 188 129" strokeWidth="1.5" />
            <path d="M213 128 C218 123 222 126 223 130 C229 125 233 126 235 130 C241 124 248 127 252 129 C257 124 263 127 265 129 C271 124 278 127 283 129" strokeWidth="1.4" />
            <path d="M132 148 C138 142 142 146 144 150 C149 145 154 147 157 150 C161 145 168 145 172 149 C177 144 183 147 187 149" strokeWidth="1.5" />
            <path d="M213 148 C218 143 224 146 227 149 C233 144 240 146 244 149 C250 144 256 147 259 149 C265 145 272 146 277 148" strokeWidth="1.4" />
            <path d="M132 178 C138 172 143 176 144 180 C150 174 156 176 158 180 C164 174 170 177 172 179 C178 174 184 177 187 180" strokeWidth="1.5" />
            <path d="M132 198 C138 193 144 196 146 199 C153 194 160 196 164 199 C170 194 177 197 181 199" strokeWidth="1.5" />
            <path d="M213 198 C219 193 224 196 227 199 C234 194 240 196 245 199 C251 195 258 196 263 199 C268 194 275 197 281 199" strokeWidth="1.4" />
          </g>
          {/* 11.07 行：同样被刮空的姓名格 */}
          <path d="M123 156 C140 153 172 156 203 156.4 L203 183.6 C175 184.8 146 184 123 182.8 Z" fill="#f2e7cd" opacity="0.88" />
          <g fill="none" strokeLinecap="round">
            <path d="M135 177 C146 167 158 158 172 153" stroke="#857356" strokeWidth="3" opacity="0.38" />
            <path d="M136 176 C147 166 159 158 173 153.6" stroke="#2f4040" strokeWidth="1.8" />
            <path d="M158 179 C168 171 179 163 192 157" stroke="#8a795e" strokeWidth="2.4" opacity="0.35" />
            <path d="M159 178 C169 170 180 163 192 157.6" stroke="#3d4b48" strokeWidth="1.3" />
            {[
              "M128 160 q4 -4 8 -1", "M133 163 q3 4 7 2", "M142 157 q4 -3 8 -1", "M151 159 q2 4 7 2",
              "M163 160 q4 -4 8 -1", "M175 156 q4 3 8 1", "M184 159 q4 -3 8 -2", "M193 161 q4 3 5 7",
              "M192 170 q-4 2 -8 2", "M183 174 q3 3 2 7", "M174 179 q3 -4 8 -3", "M162 174 q3 4 8 1",
              "M149 179 q-2 4 -7 3", "M137 176 q3 -3 7 -2", "M130 172 q3 2 7 1", "M127 168 q4 -2 8 -4",
              "M148 169 q4 -3 8 0", "M158 166 q4 2 8 0", "M170 163 q3 3 7 1", "M181 167 q3 -2 7 -1",
            ].map((d) => (
              <path key={d} d={d} stroke={d.length % 3 === 0 ? "#fff8e8" : "#9a8769"} strokeWidth={d.length % 3 === 0 ? 0.9 : 0.8} opacity="0.7" />
            ))}
          </g>
          <path d="M124 156.5 C138 153.5 150 156 161 155.8 C153 159 141 160 126 160.5 Z" fill="#f8efd8" stroke="#7e6e53" strokeWidth="0.8" />
          <ellipse cx="188" cy="182.4" rx="8" ry="2.4" fill="#eadcbe" stroke="#75654d" strokeWidth="0.8" />
          <ellipse cx="190" cy="182" rx="2.3" ry="1" fill="#8d7c60" opacity="0.7" />

          {/* 右下角的档案红章 */}
          <g transform="translate(270 170) rotate(-9)" opacity="0.8">
            <circle r="20" fill="none" stroke="#9f4438" strokeWidth="2.2" />
            <circle r="16" fill="none" stroke="#9f4438" strokeWidth="0.8" />
            <path d="M0 -9 L2.6 -3 L9 -2.6 L4 1.4 L5.4 7.4 L0 3.8 L-5.4 7.4 L-4 1.4 L-9 -2.6 L-2.6 -3 Z" fill="#9f4438" opacity="0.85" />
            <path d="M-11 -10 C-7 -15 -3 -16 0 -16 M6 -15 C10 -13 13 -9 14 -6 M10 10 C6 14 2 16 -2 15 M-12 7 C-10 11 -7 13 -4 14" fill="none" stroke="#9f4438" strokeWidth="1.2" opacity="0.8" />
          </g>
          <text x="280" y="203" textAnchor="end" fontFamily="KaiTi, STKaiti, serif" fontSize="8" letterSpacing="0.6" fill="#6a5942">旧馆档案室　封存</text>

          {/* 镜片反光与内框投影 */}
          <path d="M196 42 L252 42 L154 208 L112 208 Z" fill="#e8f3ea" opacity="0.1" />
          <path d="M262 42 L278 42 L182 208 L172 208 Z" fill="#e8f3ea" opacity="0.07" />
          <path d="M56 42 L306 42 L306 50 L56 50 Z" fill="#061214" opacity="0.32" />
          <path d="M56 42 L65 42 L65 208 L56 208 Z" fill="#061214" opacity="0.25" />
          <path d="M296 42 L306 42 L306 208 L296 208 Z" fill="#061214" opacity="0.16" />
          <g fill="#e9f2e6" opacity="0.3">
            <circle cx="236" cy="84" r="0.9" /><circle cx="220" cy="128" r="0.6" /><circle cx="278" cy="118" r="0.8" /><circle cx="92" cy="150" r="0.7" />
          </g>
        </g>
        <rect x="56" y="42" width="250" height="166" fill="none" stroke="#140d09" strokeWidth="2.2" />

        {/* 框下的黄铜铭牌 */}
        <rect x="144" y="211" width="72" height="13" rx="1.6" fill="url(#evidenceArt-master_roster-brass)" stroke="#24170a" strokeWidth="1.1" />
        <circle cx="150" cy="217.5" r="1.2" fill="#3a2813" /><circle cx="210" cy="217.5" r="1.2" fill="#3a2813" />
        <text x="180" y="221" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="8.6" letterSpacing="1.6" fill="#2a1d0e">旧馆档案</text>
      </g>

      <Vignette />
    </g>
  );
}

/* ───────────────────────── 04 排班副本 ───────────────────────── */
function ShiftCopyArt() {
  return (
    <g>
      <defs>
        <linearGradient id="evidenceArt-shift_copy-bg" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#1a3238" />
          <stop offset="0.55" stopColor="#0d1e24" />
          <stop offset="1" stopColor="#060f12" />
        </linearGradient>
        <radialGradient id="evidenceArt-shift_copy-glow" cx="0.82" cy="0.08" r="0.8">
          <stop offset="0" stopColor="#8cb6b1" stopOpacity="0.26" />
          <stop offset="0.5" stopColor="#4a777c" stopOpacity="0.08" />
          <stop offset="1" stopColor="#4a777c" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="evidenceArt-shift_copy-cloth" x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#37627a" />
          <stop offset="0.45" stopColor="#254b64" />
          <stop offset="1" stopColor="#132d43" />
        </linearGradient>
        <linearGradient id="evidenceArt-shift_copy-spine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0e2334" />
          <stop offset="0.55" stopColor="#1d3e57" />
          <stop offset="1" stopColor="#0f2537" />
        </linearGradient>
        <linearGradient id="evidenceArt-shift_copy-paper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f0e0bc" />
          <stop offset="0.55" stopColor="#e2cda5" />
          <stop offset="1" stopColor="#c4aa7d" />
        </linearGradient>
        <linearGradient id="evidenceArt-shift_copy-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#edcd8d" />
          <stop offset="0.45" stopColor="#b58a4c" />
          <stop offset="1" stopColor="#6b4a22" />
        </linearGradient>
        <pattern id="evidenceArt-shift_copy-fabric" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
          <path d="M0 0V5" stroke="#8cb6c2" strokeWidth="0.6" opacity="0.4" />
          <path d="M0 0H5" stroke="#061423" strokeWidth="0.55" opacity="0.45" />
        </pattern>
      </defs>

      <rect width="360" height="240" fill="url(#evidenceArt-shift_copy-bg)" />
      <rect width="360" height="240" fill="url(#evidenceArt-shift_copy-glow)" />
      <g fill="none" stroke="#7f9d96" strokeLinecap="round" opacity="0.1">
        <path d="M0 42 C60 34 130 46 200 36 M180 222 C244 214 302 222 360 210" strokeWidth="1.6" />
        <path d="M16 20 L58 17 M306 228 L350 222" strokeWidth="0.9" />
      </g>

      <g transform="rotate(-2.2 180 120)">
        {/* 硬壳夹投影 */}
        <rect x="34" y="20" width="298" height="214" rx="9" fill="#02090c" opacity="0.6" />
        {/* 蓝色硬壳封面 */}
        <rect x="30" y="14" width="300" height="214" rx="8" fill="url(#evidenceArt-shift_copy-cloth)" stroke="#07141d" strokeWidth="3" />
        <rect x="30" y="14" width="300" height="214" rx="8" fill="url(#evidenceArt-shift_copy-fabric)" />
        <rect x="30" y="14" width="300" height="214" rx="8" fill="url(#evidenceArt-shift_copy-cloth)" opacity="0.35" />
        <rect x="30" y="14" width="300" height="214" rx="8" fill="url(#hatch-lines)" opacity="0.35" />
        {/* 书脊压槽 */}
        <rect x="30" y="14" width="24" height="214" rx="7" fill="url(#evidenceArt-shift_copy-spine)" />
        <path d="M54 15 L54 227" fill="none" stroke="#06121c" strokeWidth="2.4" />
        <path d="M56.6 15 L56.6 227" fill="none" stroke="#6b95a6" strokeWidth="1" opacity="0.5" />
        <g fill="none" stroke="#d7b678" strokeWidth="1.3" opacity="0.6">
          <path d="M33 38 L48 38 M33 42 L48 42 M33 202 L48 202 M33 206 L48 206" />
        </g>
        <g fill="none" stroke="#0b2130" strokeWidth="1.1" opacity="0.6">
          <path d="M33 40 L48 40 M33 204 L48 204" />
        </g>
        {/* 封面的磨损、布纹高光 */}
        <path d="M57 15.6 C140 13 240 15.8 320 14.4" fill="none" stroke="#a7c9d3" strokeWidth="1.2" opacity="0.4" />
        <path d="M33 16 C150 12.6 258 15 327 16" fill="none" stroke="#d4edf0" strokeWidth="0.8" opacity="0.2" />
        <path d="M60 205 C84 203 96 207 120 208 C108 212 78 212 64 208 Z" fill="#638aa0" opacity="0.2" />
        <path d="M292 17 C304 16 318 18 324 24 C318 21 306 20 294 20 Z" fill="#90b1bf" opacity="0.24" />
        <g fill="none" stroke="#8eb2c0" strokeLinecap="round" opacity="0.35">
          <path d="M64 219 C90 217 120 221 156 218" strokeWidth="1.1" />
          <path d="M230 220 C262 218 292 219 314 216" strokeWidth="1" />
        </g>
        {/* 封面的烫金压线与竖排题签 */}
        <rect x="60.5" y="25" width="262" height="191" rx="3" fill="none" stroke="#c9a56b" strokeWidth="1" opacity="0.42" />
        <path d="M64 71 L76 71 M64 97 L76 97 M64 124 L76 124 M64 151 L76 151" fill="none" stroke="#e0bc7e" strokeWidth="0.9" opacity="0.38" />
        <g textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontWeight="700" fill="#e1c083">
          <text fontFamily="KaiTi, STKaiti, serif" x="66" y="69" fontSize="19" letterSpacing="0">排</text>
          <text fontFamily="KaiTi, STKaiti, serif" x="66" y="97" fontSize="19">班</text>
          <text fontFamily="KaiTi, STKaiti, serif" x="66" y="125" fontSize="19">副</text>
          <text fontFamily="KaiTi, STKaiti, serif" x="66" y="153" fontSize="19">本</text>
          <text fontFamily="KaiTi, STKaiti, serif" x="66" y="180" fontSize="9.4" letterSpacing="0.8" fill="#c7a56d">1999</text>
        </g>
        <path d="M66 160.5 L71 163.5 L66 166.5 L61 163.5 Z" fill="#d6b374" opacity="0.7" />
        <path d="M60.8 84 C61 130 60 172 61.2 205" fill="none" stroke="#8bb1c2" strokeWidth="0.8" opacity="0.22" />
        <path d="M72.5 24 L72.5 218" fill="none" stroke="#071827" strokeWidth="1.2" opacity="0.5" />

        {/* 黄铜包角 */}
        {[
          { d: "M330 14 L330 52 L306 14 Z", r: true },
          { d: "M330 228 L330 188 L304 228 Z" },
          { d: "M30 228 L30 196 L58 228 Z" },
        ].map(({ d }, i) => (
          <g key={i}>
            <path d={d} fill="url(#evidenceArt-shift_copy-gold)" stroke="#3c2a12" strokeWidth="1.6" strokeLinejoin="round" />
            <path d={d} fill="none" stroke="#ffe5a9" strokeWidth="0.8" opacity="0.45" transform="translate(-0.8 -0.8)" />
          </g>
        ))}
        <g fill="#4b3418" stroke="#f2d797" strokeWidth="0.6">
          <circle cx="325" cy="30" r="1.8" /><circle cx="324" cy="209" r="1.8" /><circle cx="44" cy="218" r="1.8" />
        </g>

        {/* 贴在硬壳上的排班表纸页 */}
        <path d="M86 41 L311 37 L316 205 L90 210 Z" transform="translate(4 5)" fill="#030c10" opacity="0.5" />
        <path d="M84 38 L312 35 L314 204 C300 207 220 207 92 211 C85 211 82 207 83 200 Z" fill="url(#evidenceArt-shift_copy-paper)" stroke="#251e16" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M84 38 L312 35 L314 204 C300 207 220 207 92 211 C85 211 82 207 83 200 Z" fill="url(#paper-fibers)" opacity="0.55" />
        <path d="M85 39 L311 36" fill="none" stroke="#fff6dd" strokeWidth="1" opacity="0.55" />
        {/* 纸页卷起的右下角 */}
        <path d="M314 187 C310 196 305 201 298 205 C304 204 310 203 314 202 Z" fill="#f6e4bc" stroke="#534432" strokeWidth="1" />
        <path d="M314 187 C309 196 304 200 298 205 C303 205 309 204 314 203 Z" fill="#a98a5e" opacity="0.45" />
        {/* 顶部题头 */}
        <text x="101" y="59" fontFamily="KaiTi, STKaiti, serif" fontSize="14" fontWeight="700" letterSpacing="1.2" fill="#242e2c">旧馆值班排班表</text>
        <text x="101" y="71.5" fontFamily="KaiTi, STKaiti, serif" fontSize="9.5" letterSpacing="0.4" fill="#5a5545">1999 年 11 月　档案室副本</text>
        <g transform="rotate(4 287 54)" opacity="0.85">
          <rect x="272" y="44" width="32" height="19" rx="1" fill="none" stroke="#a1473c" strokeWidth="1.2" />
          <text x="288" y="58.2" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="11.5" fontWeight="700" letterSpacing="1" fill="#a1473c">副本</text>
        </g>
        <path d="M98 77 L299 75" fill="none" stroke="#35423f" strokeWidth="0.9" opacity="0.7" />
        <path d="M98 79.4 L299 77.4" fill="none" stroke="#35423f" strokeWidth="0.5" opacity="0.55" />

        {/* 表格 */}
        <g fill="none" stroke="#354341" strokeLinejoin="round">
          <rect x="97" y="87" width="204" height="105" strokeWidth="1.7" />
          <path d="M97 104 L301 102.4 M97 123 L301 121.4 M97 142 L301 140.4 M97 168 L301 166.4 M97 184 L301 182.4" strokeWidth="1.15" />
          <path d="M148 87 L148 191 M221 88 L221 190" strokeWidth="1.15" />
          <path d="M97 87 L301 86 L301 104 L97 104.6 Z" fill="#203e52" fillOpacity="0.1" stroke="none" />
        </g>
        <g textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fill="#3f4c47">
          <text fontFamily="KaiTi, STKaiti, serif" x="122" y="100.5" fontSize="10.5" letterSpacing="1.6">日期</text>
          <text fontFamily="KaiTi, STKaiti, serif" x="184" y="100" fontSize="10.5" letterSpacing="1.6">值班人</text>
          <text fontFamily="KaiTi, STKaiti, serif" x="261" y="99.6" fontSize="11" letterSpacing="2" fontWeight="700" fill="#243333">代班</text>
        </g>
        <g textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="12.5" fill="#303d3a">
          <text fontFamily="KaiTi, STKaiti, serif" x="122" y="117.5">11.05</text><text fontFamily="KaiTi, STKaiti, serif" x="122" y="136.5">11.06</text><text fontFamily="KaiTi, STKaiti, serif" x="122" y="159" fontWeight="700" fontSize="13.5" fill="#192829">11.07</text><text fontFamily="KaiTi, STKaiti, serif" x="122" y="178.5">11.08</text>
        </g>
        {/* 11.07 行提亮 */}
        <path d="M98 142.2 L300 140.6 L300 166.2 L98 167.6 Z" fill="#f8ecd0" opacity="0.42" />
        {/* 其他格的手写笔迹 */}
        <g fill="none" stroke="#3e443e" strokeLinecap="round" opacity="0.78">
          <path d="M158 115 C163 110 167 113 167 117 C171 111 175 112 175 117 C180 111 185 112 188 116 C192 111 198 112 201 116 C205 111 210 113 213 116" strokeWidth="1.6" />
          <path d="M234 113 C238 108 243 111 243 116 C249 110 254 112 255 116 C261 111 266 113 270 116 C276 111 281 113 284 116" strokeWidth="1.7" />
          <path d="M156 134 C161 128 166 131 166 136 C170 130 175 131 175 136 C180 131 186 131 190 135 C195 130 200 132 203 136 C207 131 212 132 214 135" strokeWidth="1.6" />
          <path d="M234 132 C239 127 243 130 243 135 C249 129 254 131 255 135 C261 130 266 132 270 135 C276 130 282 131 286 135" strokeWidth="1.7" />
          <path d="M157 176 C162 170 167 173 167 178 C171 172 177 172 180 176 C185 171 191 172 195 177 C199 172 205 173 209 176 C212 172 216 174 218 176" strokeWidth="1.6" />
          <path d="M232 175 C237 170 242 173 243 177 C249 171 254 173 256 177 C262 172 267 173 270 177 C276 171 282 173 287 177" strokeWidth="1.7" />
        </g>
        <g fill="none" stroke="#3e443e" strokeLinecap="round" opacity="0.82">
          <path d="M157 156 C163 151 168 154 172 158 C175 153 180 153 182 157 C187 152 193 153 196 157 C201 152 206 154 209 157 C213 154 216 155 218 157" strokeWidth="1.7" />
        </g>
        {/* 干净得反常的空白“代班”格 */}
        <path d="M222.2 142.2 L300 141.6 L300 165.8 L222.2 166.6 Z" fill="#fcf2d9" opacity="0.82" />
        <path d="M223.4 143.4 L298.8 142.8" fill="none" stroke="#fffdf1" strokeWidth="0.9" opacity="0.85" />
        <path d="M225 151 C246 148.8 270 149.2 295 147" fill="none" stroke="#ffffff" strokeWidth="1.6" opacity="0.32" />
        <path d="M222 142 L222 167" fill="none" stroke="#5a6d63" strokeWidth="0.8" opacity="0.4" />
        {/* 黄铜票夹 */}
        <g transform="translate(95 45) rotate(-14)">
          <ellipse cx="0.8" cy="1.6" rx="8.5" ry="7" fill="#041013" opacity="0.35" />
          <circle r="7.6" fill="url(#evidenceArt-shift_copy-gold)" stroke="#33230f" strokeWidth="1.4" />
          <circle r="4.2" fill="none" stroke="#3a2a14" strokeWidth="1" />
          <path d="M-4 -3.5 A5.5 5.5 0 0 1 2 -5" fill="none" stroke="#fff0c0" strokeWidth="1.3" opacity="0.75" strokeLinecap="round" />
          <path d="M-9.5 4 C-20 9 -27 20 -34 35" fill="none" stroke="#392b18" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M-9.5 3.2 C-20 8 -27 19 -34 34" fill="none" stroke="#b08a53" strokeWidth="0.8" strokeLinecap="round" opacity="0.7" />
        </g>
        <path d="M88 60 C90 92 86 130 89 168 C90 184 88 194 90 204" fill="none" stroke="#6e573c" strokeWidth="0.8" opacity="0.2" />
        <g fill="#816b4a" opacity="0.34"><circle cx="302" cy="70" r="0.9" /><circle cx="107" cy="199" r="0.8" /><circle cx="291" cy="197" r="1" /></g>
      </g>

      <Vignette />
    </g>
  );
}

/* ───────────────────────── 05 姓名拓片 ───────────────────────── */
function NameRubbingArt() {
  return (
    <g>
      <defs>
        <linearGradient id="evidenceArt-name_rubbing-bg" x1="0" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor="#2f3a32" />
          <stop offset="0.5" stopColor="#172827" />
          <stop offset="1" stopColor="#081315" />
        </linearGradient>
        <radialGradient id="evidenceArt-name_rubbing-glow" cx="0.06" cy="0.0" r="0.82">
          <stop offset="0" stopColor="#f0bb6d" stopOpacity="0.4" />
          <stop offset="0.42" stopColor="#c08b4c" stopOpacity="0.11" />
          <stop offset="1" stopColor="#c08b4c" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="evidenceArt-name_rubbing-paper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e2dfcf" />
          <stop offset="0.5" stopColor="#c6c9ba" />
          <stop offset="1" stopColor="#a4ada3" />
        </linearGradient>
        <linearGradient id="evidenceArt-name_rubbing-graphite" x1="0" y1="0" x2="0.15" y2="1">
          <stop offset="0" stopColor="#6a706c" />
          <stop offset="0.2" stopColor="#4e5653" />
          <stop offset="0.6" stopColor="#5e6560" />
          <stop offset="0.86" stopColor="#464f4d" />
          <stop offset="1" stopColor="#6f7570" />
        </linearGradient>
        <linearGradient id="evidenceArt-name_rubbing-pencil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c06f54" />
          <stop offset="0.35" stopColor="#92483c" />
          <stop offset="1" stopColor="#4d2925" />
        </linearGradient>
        <pattern id="evidenceArt-name_rubbing-strokes" width="11" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(-31)">
          <path d="M0 0V16" fill="none" stroke="#141d1d" strokeWidth="1.5" opacity="0.48" />
          <path d="M4.6 0V16" fill="none" stroke="#d9dccd" strokeWidth="0.8" opacity="0.3" />
          <path d="M8.8 0V16" fill="none" stroke="#101919" strokeWidth="0.7" opacity="0.4" />
        </pattern>
        <pattern id="evidenceArt-name_rubbing-grain" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(17)">
          <circle cx="1.4" cy="1.6" r="0.55" fill="#f4edda" opacity="0.45" />
          <circle cx="4.8" cy="4.4" r="0.5" fill="#293332" opacity="0.4" />
        </pattern>
      </defs>

      <rect width="360" height="240" fill="url(#evidenceArt-name_rubbing-bg)" />
      <rect width="360" height="240" fill="url(#evidenceArt-name_rubbing-glow)" />
      {/* 木桌的纹路与光 */}
      <g fill="none" stroke="#c29a62" strokeLinecap="round" opacity="0.16">
        <path d="M-8 48 C52 38 88 58 152 46 C196 38 234 48 280 42" strokeWidth="2" />
        <path d="M-8 56 C50 46 92 66 146 55" strokeWidth="1" />
        <path d="M184 228 C238 212 296 220 366 198" strokeWidth="2.2" />
        <path d="M210 236 C262 222 310 228 364 212" strokeWidth="1" />
        <path d="M282 14 C308 18 332 14 360 22" strokeWidth="1.2" />
      </g>
      <path d="M0 0 L132 0 L0 122 Z" fill="#f2c176" opacity="0.06" />

      <g transform="rotate(-3.4 180 120)">
        {/* 薄纸投影 */}
        <path d="M32 24 C96 19 222 26 306 20 L328 42 C327 96 331 150 332 196 C280 203 218 200 156 213 C112 221 74 220 42 224 C34 180 38 140 28 96 C25 70 35 44 32 24 Z" transform="translate(5 7)" fill="#02090a" opacity="0.55" />
        {/* 拓印薄纸 */}
        <path d="M32 24 C96 19 222 26 306 20 L328 42 C327 96 331 150 332 196 C280 203 218 200 156 213 C112 221 74 220 42 224 C34 180 38 140 28 96 C25 70 35 44 32 24 Z" fill="url(#evidenceArt-name_rubbing-paper)" stroke="#252a26" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M32 24 C96 19 222 26 306 20 L328 42 C327 96 331 150 332 196 C280 203 218 200 156 213 C112 221 74 220 42 224 C34 180 38 140 28 96 C25 70 35 44 32 24 Z" fill="url(#paper-fibers)" opacity="0.6" />
        <path d="M33 25 C96 20 220 27 305 21" fill="none" stroke="#fbf6e4" strokeWidth="1" opacity="0.55" />
        {/* 折起的右上角 */}
        <path d="M305 20 L328 42 L305 45 Z" fill="#e6e2cf" stroke="#363b34" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M305 45 L328 42 L323 33 Z" fill="#7f8b83" opacity="0.35" />
        <path d="M306 21 L326 41 L306 43 Z" fill="none" stroke="#fbf5e2" strokeWidth="0.8" opacity="0.6" />
        {/* 纸面折痕、皱纹与卷边 */}
        <g fill="none" strokeLinecap="round">
          <path d="M58 30 C74 88 88 156 112 218" stroke="#f5f1df" strokeWidth="1.1" opacity="0.45" />
          <path d="M60 30 C76 88 90 156 114 218" stroke="#6e7972" strokeWidth="0.9" opacity="0.28" />
          <path d="M282 45 C286 88 280 140 284 198" stroke="#f1eee0" strokeWidth="1" opacity="0.4" />
          <path d="M284 45 C288 88 282 140 286 198" stroke="#6a7772" strokeWidth="0.8" opacity="0.25" />
          <path d="M44 186 C112 176 198 180 318 172" stroke="#f7f3e4" strokeWidth="1" opacity="0.34" />
          <path d="M44 188 C112 178 198 182 318 174" stroke="#5e6d69" strokeWidth="0.8" opacity="0.22" />
          <path d="M46 208 C70 200 94 204 124 200 M248 208 C272 202 298 205 318 198" stroke="#f4f0e1" strokeWidth="1.1" opacity="0.45" />
          <path d="M50 216 C76 210 108 214 136 208" stroke="#576862" strokeWidth="0.9" opacity="0.28" />
        </g>
        {/* 石墨晕染的外缘：三层淡影叠出柔边，不依赖滤镜 */}
        <rect x="37" y="60" width="286" height="124" rx="25" fill="#3f4a48" opacity="0.06" />
        <rect x="40" y="63" width="280" height="118" rx="22" fill="#3f4a48" opacity="0.1" />
        <rect x="43" y="66" width="274" height="112" rx="19" fill="#3f4a48" opacity="0.13" />
        {/* 铅笔侧锋擦出的灰底 */}
        <path d="M50 76 C88 66 134 71 184 68 C236 65 278 71 310 64 C315 90 309 121 314 149 C316 160 309 170 304 178 C264 181 220 176 174 180 C126 182 86 176 49 181 C42 157 49 127 45 103 C44 93 48 83 50 76 Z" fill="url(#evidenceArt-name_rubbing-graphite)" opacity="0.93" />
        <path d="M50 76 C88 66 134 71 184 68 C236 65 278 71 310 64 C315 90 309 121 314 149 C316 160 309 170 304 178 C264 181 220 176 174 180 C126 182 86 176 49 181 C42 157 49 127 45 103 C44 93 48 83 50 76 Z" fill="url(#evidenceArt-name_rubbing-strokes)" opacity="0.7" />
        <path d="M50 76 C88 66 134 71 184 68 C236 65 278 71 310 64 C315 90 309 121 314 149 C316 160 309 170 304 178 C264 181 220 176 174 180 C126 182 86 176 49 181 C42 157 49 127 45 103 C44 93 48 83 50 76 Z" fill="url(#hatch-dark)" opacity="0.36" />
        {/* 边缘处轻重不匀的排线 */}
        <g fill="none" strokeLinecap="round">
          {[
            "M54 79 C104 72 168 73 226 70 C258 68 284 70 307 67",
            "M52 85 C92 79 130 81 178 77 C222 74 260 79 304 74",
            "M53 172 C92 170 132 173 182 170 C228 167 268 171 302 169",
            "M51 165 C96 163 146 165 194 162 C234 160 270 164 308 160",
          ].map((d, i) => (
            <path key={d} d={d} stroke={i % 2 === 0 ? "#c3c8b9" : "#262f2f"} strokeWidth={i % 2 === 0 ? 1.5 : 1.1} opacity={i % 2 === 0 ? 0.38 : 0.35} />
          ))}
          <path d="M58 71 C60 101 55 134 62 176 M299 70 C304 100 300 138 305 172" stroke="#2e3837" strokeWidth="1.4" opacity="0.3" />
          <path d="M64 72 C68 104 62 138 68 174" stroke="#c3c9bb" strokeWidth="1" opacity="0.28" />
        </g>
        {/* 从凹痕里浮出的三个字 */}
        <g fontFamily="KaiTi, STKaiti, serif" textAnchor="middle" fontWeight="700">
          <text fontFamily="KaiTi, STKaiti, serif" x="102.4" y="145" fontSize="51" letterSpacing="0" fill="#202a29" opacity="0.7">周</text>
          <text fontFamily="KaiTi, STKaiti, serif" x="181.4" y="145" fontSize="51" fill="#202a29" opacity="0.7">有</text>
          <text fontFamily="KaiTi, STKaiti, serif" x="260.4" y="145" fontSize="51" fill="#202a29" opacity="0.7">德</text>
          <text fontFamily="KaiTi, STKaiti, serif" x="100.6" y="142.6" fontSize="51" fill="#f5ecd4">周</text>
          <text fontFamily="KaiTi, STKaiti, serif" x="179.6" y="142.6" fontSize="51" fill="#f5ecd4">有</text>
          <text fontFamily="KaiTi, STKaiti, serif" x="258.6" y="142.6" fontSize="51" fill="#f5ecd4">德</text>
        </g>
        {/* 石墨颗粒与指腹蹭痕 */}
        <rect x="52" y="72" width="254" height="104" fill="url(#evidenceArt-name_rubbing-grain)" opacity="0.42" />
        <g transform="rotate(18 299 112)" opacity="0.34">
          <ellipse cx="299" cy="112" rx="9" ry="15" fill="#242e2e" />
          <path d="M291 106 C296 101 303 102 306 107 M290 111 C296 106 304 107 307 112 M290 116 C296 112 304 113 307 118 M293 122 C298 118 303 119 305 123" fill="none" stroke="#9aa69f" strokeWidth="1" opacity="0.6" />
        </g>
        <ellipse cx="70" cy="186" rx="21" ry="5" fill="#3e4a48" opacity="0.28" transform="rotate(-4 70 186)" />
        <g fill="#1e2828" opacity="0.45">
          <circle cx="290" cy="97" r="0.8" /><circle cx="300" cy="94" r="0.6" /><circle cx="307" cy="125" r="0.7" /><circle cx="87" cy="161" r="0.7" />
        </g>
        <g fill="#f1ecda" opacity="0.45">
          <circle cx="274" cy="160" r="0.7" /><circle cx="93" cy="73" r="0.6" /><circle cx="226" cy="166" r="0.6" /><circle cx="122" cy="175" r="0.5" />
        </g>
        {/* 卷起的左下角 */}
        <path d="M42 224 C44 212 52 203 64 198 C58 207 54 216 52 223 Z" fill="#e6e1cf" stroke="#3e463f" strokeWidth="1.1" />
        <path d="M42 224 C44 214 50 206 60 201 C55 209 51 216 49 223 Z" fill="#8a9690" opacity="0.4" />

        {/* 搁在纸边的半截铅笔 */}
        <g transform="translate(0 0)">
          <path d="M272 192 L337 216 L339 222 L334 226 L268 197 Z" fill="#020a0b" opacity="0.4" />
          <g transform="translate(270 190) rotate(20)">
            <path d="M0 0 L16 -5.2 L16 5.2 Z" fill="#d9b887" stroke="#1a1d1a" strokeWidth="1.7" strokeLinejoin="round" />
            <path d="M0 0 L7.5 -2.3 L7.5 2.3 Z" fill="#20292a" />
            <path d="M0 0 L6.4 -1.8" fill="none" stroke="#8fa09b" strokeWidth="0.9" />
            <path d="M15 -5.3 L72 -5 L76 -2.8 L75 3.2 L71 5.3 L15 5.3 Z" fill="url(#evidenceArt-name_rubbing-pencil)" stroke="#1c1b18" strokeWidth="1.7" strokeLinejoin="round" />
            <path d="M17 -2.2 L71 -2" fill="none" stroke="#e2a281" strokeWidth="1.3" opacity="0.6" />
            <path d="M17 2.4 L68 2.4" fill="none" stroke="#321b1b" strokeWidth="1.1" opacity="0.55" />
            <path d="M58 -5 L61 -2 L59 1 L63 5" fill="none" stroke="#d2a172" strokeWidth="1.1" opacity="0.65" />
            <path d="M73 -2.8 L76 -1.4 L75 2.2" fill="none" stroke="#e3a987" strokeWidth="1" opacity="0.65" />
          </g>
        </g>
        <g fill="none" stroke="#394543" strokeLinecap="round" opacity="0.5">
          <path d="M246 189 q9 2 15 7" strokeWidth="1" /><path d="M253 194 q6 1 10 4" strokeWidth="0.8" />
        </g>
      </g>

      <Vignette />
    </g>
  );
}

/* ───────────────────────── 06 走廊划痕照片 ───────────────────────── */
function PhotoScratchArt() {
  return (
    <g>
      <defs>
        <linearGradient id="evidenceArt-photo_scratch-bg" x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#223c3d" />
          <stop offset="0.5" stopColor="#11272b" />
          <stop offset="1" stopColor="#061114" />
        </linearGradient>
        <radialGradient id="evidenceArt-photo_scratch-glow" cx="0.9" cy="0.06" r="0.8">
          <stop offset="0" stopColor="#8cb6b1" stopOpacity="0.25" />
          <stop offset="0.5" stopColor="#4c7a7a" stopOpacity="0.07" />
          <stop offset="1" stopColor="#4c7a7a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="evidenceArt-photo_scratch-paper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#dfd1b2" />
          <stop offset="0.55" stopColor="#c5b698" />
          <stop offset="1" stopColor="#9c9078" />
        </linearGradient>
        <linearGradient id="evidenceArt-photo_scratch-ceil" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3c5754" />
          <stop offset="1" stopColor="#1a3133" />
        </linearGradient>
        <linearGradient id="evidenceArt-photo_scratch-wallL" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7d9487" />
          <stop offset="0.55" stopColor="#55736d" />
          <stop offset="1" stopColor="#2e4b4c" />
        </linearGradient>
        <linearGradient id="evidenceArt-photo_scratch-wallR" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6c8780" />
          <stop offset="0.55" stopColor="#456460" />
          <stop offset="1" stopColor="#203b3e" />
        </linearGradient>
        <linearGradient id="evidenceArt-photo_scratch-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5d746b" />
          <stop offset="0.5" stopColor="#385250" />
          <stop offset="1" stopColor="#192e31" />
        </linearGradient>
        <linearGradient id="evidenceArt-photo_scratch-backwall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#385553" />
          <stop offset="1" stopColor="#1b3032" />
        </linearGradient>
        <linearGradient id="evidenceArt-photo_scratch-fade" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#d8b17a" stopOpacity="0.3" />
          <stop offset="0.45" stopColor="#d8b17a" stopOpacity="0.06" />
          <stop offset="1" stopColor="#0b1b1e" stopOpacity="0.3" />
        </linearGradient>
        <pattern id="evidenceArt-photo_scratch-grain" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(21)">
          <circle cx="1.2" cy="1.4" r="0.55" fill="#f2e4c9" opacity="0.4" />
          <circle cx="3.7" cy="3.2" r="0.5" fill="#0b191b" opacity="0.35" />
        </pattern>
        <clipPath id="evidenceArt-photo_scratch-window">
          <rect x="52" y="30" width="258" height="168" />
        </clipPath>
      </defs>

      <rect width="360" height="240" fill="url(#evidenceArt-photo_scratch-bg)" />
      <rect width="360" height="240" fill="url(#evidenceArt-photo_scratch-glow)" />
      <g fill="none" stroke="#8cb6b1" strokeLinecap="round" opacity="0.13">
        <path d="M0 212 C48 204 88 214 128 208 M256 16 C296 8 322 18 360 10" strokeWidth="1.6" />
        <path d="M14 36 C24 26 38 22 48 22" strokeWidth="1.2" />
      </g>
      {/* 桌面上的水痕与纸纤维屑 */}
      <g fill="none" stroke="#8cb6b1" opacity="0.2">
        <circle cx="35" cy="205" r="17" strokeWidth="1.6" /><circle cx="35" cy="205" r="21" strokeWidth="0.8" />
        <circle cx="323" cy="212" r="9" strokeWidth="1.3" />
      </g>
      <g fill="#8cb6b1" opacity="0.34">
        <ellipse cx="24" cy="127" rx="3.4" ry="2.2" /><ellipse cx="334" cy="66" rx="2.6" ry="1.8" /><ellipse cx="300" cy="228" rx="2" ry="1.4" /><ellipse cx="16" cy="172" rx="1.6" ry="1.1" />
      </g>
      <g fill="#c4b28e" opacity="0.35">
        <path d="M14 94 q5 -5 10 0 q-4 2 -10 0 Z" /><path d="M342 148 q5 -2 8 2 q-5 1 -8 -2 Z" /><path d="M42 229 q4 -2 8 1 q-4 1 -8 -1 Z" />
      </g>

      <g transform="rotate(-3 180 120)">
        {/* 旧相纸投影 */}
        <path d="M42 18 C92 15 152 20 208 16 C252 14 296 17 320 20 C324 54 320 96 323 134 C325 168 322 206 321 222 C282 225 240 220 196 223 C154 224 102 221 44 225 C39 190 43 152 39 118 C37 88 41 52 42 18 Z" transform="translate(5 7)" fill="#02090b" opacity="0.58" />
        <path d="M42 18 C92 15 152 20 208 16 C252 14 296 17 320 20 C324 54 320 96 323 134 C325 168 322 206 321 222 C282 225 240 220 196 223 C154 224 102 221 44 225 C39 190 43 152 39 118 C37 88 41 52 42 18 Z" fill="url(#evidenceArt-photo_scratch-paper)" stroke="#26251f" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M42 18 C92 15 152 20 208 16 C252 14 296 17 320 20 C324 54 320 96 323 134 C325 168 322 206 321 222 C282 225 240 220 196 223 C154 224 102 221 44 225 C39 190 43 152 39 118 C37 88 41 52 42 18 Z" fill="url(#paper-fibers)" opacity="0.55" />
        <path d="M43 19 C92 16 152 21 208 17 C252 15 296 18 319 21" fill="none" stroke="#fbf1d9" strokeWidth="1" opacity="0.5" />

        {/* 相纸里的走廊 */}
        <g clipPath="url(#evidenceArt-photo_scratch-window)">
          <rect x="52" y="30" width="258" height="168" fill="#223c3e" />
          <path d="M52 30 L310 30 L196 94 L156 94 Z" fill="url(#evidenceArt-photo_scratch-ceil)" />
          <path d="M52 30 L156 94 L156 136 L52 198 Z" fill="url(#evidenceArt-photo_scratch-wallL)" />
          <path d="M310 30 L196 94 L196 136 L310 198 Z" fill="url(#evidenceArt-photo_scratch-wallR)" />
          <path d="M52 198 L156 136 L196 136 L310 198 Z" fill="url(#evidenceArt-photo_scratch-floor)" />
          <rect x="156" y="94" width="40" height="42" fill="url(#evidenceArt-photo_scratch-backwall)" />
          {/* 天花板梁线、熄灭的吸顶灯 */}
          <g fill="none" stroke="#10282c" strokeLinecap="round" opacity="0.55">
            <path d="M100 30 L165 94 M148 30 L172 94 M206 30 L181 94 M258 30 L189 94" strokeWidth="1.3" />
            <path d="M52 30 L156 94 M310 30 L196 94" strokeWidth="2" />
          </g>
          <ellipse cx="118" cy="49" rx="17" ry="4.6" fill="#12272b" stroke="#0a1c20" strokeWidth="1.5" />
          <ellipse cx="118" cy="47.5" rx="12" ry="2" fill="#6e8a83" opacity="0.3" />
          <ellipse cx="158" cy="72" rx="9" ry="2.7" fill="#12272b" />
          <ellipse cx="158" cy="71.4" rx="6.5" ry="1.1" fill="#6e8a83" opacity="0.24" />
          {/* 左墙墙裙、护墙线与竖缝 */}
          <path d="M52 160 L156 126 L156 136 L52 198 Z" fill="#153033" opacity="0.5" />
          <path d="M52 160 L156 126" fill="none" stroke="#9bb1a4" strokeWidth="1.2" opacity="0.35" />
          <g fill="none" stroke="#162f32" strokeLinecap="round" opacity="0.45">
            <path d="M86 51 L86 178 M122 73 L122 158" strokeWidth="1.3" />
            <path d="M52 187 L156 132" strokeWidth="1.5" />
          </g>
          {/* 右墙墙裙、门框与踢脚线 */}
          <path d="M310 160 L196 126 L196 136 L310 198 Z" fill="#112a2e" opacity="0.52" />
          <path d="M310 160 L196 126" fill="none" stroke="#a1b5a8" strokeWidth="1.1" opacity="0.28" />
          <g fill="none" stroke="#122a2e" strokeLinecap="round" opacity="0.45">
            <path d="M278 50 L278 179 M242 72 L242 156" strokeWidth="1.3" />
            <path d="M310 187 L196 132" strokeWidth="1.5" />
          </g>
          <path d="M283 70 L304 66 L304 151 L283 142 Z" fill="#1a3236" opacity="0.7" />
          <path d="M286 74 L301 71 L301 145 L286 138 Z" fill="none" stroke="#8ba49c" strokeWidth="0.9" opacity="0.25" />
          {/* 走廊尽头的门 */}
          <rect x="164" y="100" width="24" height="32" fill="#14282c" stroke="#0e2124" strokeWidth="1.5" />
          <rect x="167" y="103" width="18" height="12" fill="#56736d" opacity="0.35" />
          <path d="M189 118 L190 118 L190 122 L189 122 Z" fill="#bda06a" opacity="0.65" />
          <path d="M156 136 L196 136" fill="none" stroke="#0f2326" strokeWidth="2" />
          {/* 地面：透视砖缝与冷光 */}
          <g fill="none" stroke="#142b2d" strokeLinecap="round" opacity="0.45">
            <path d="M174 136 L86 198 M181 136 L180 198 M187 136 L272 198" strokeWidth="1.2" />
            <path d="M128 152 L224 152 M98 170 L262 170 M68 187 L292 187" strokeWidth="1.1" />
            <path d="M160 143 L198 143 M144 161 L216 161" strokeWidth="0.8" />
          </g>
          <path d="M160 136 L194 136 L208 198 L144 198 Z" fill="#9db9ac" opacity="0.08" />
          <path d="M92 198 L140 166" fill="none" stroke="#bfd3c4" strokeWidth="3" opacity="0.12" />
          {/* 四道很直的划痕，最下面一道还是湿的 */}
          <g fill="none" strokeLinecap="round">
            {[
              { x: 98, y: 86 }, { x: 111, y: 91 }, { x: 124, y: 96 },
            ].map(({ x, y }) => (
              <g key={x}>
                <path d={`M${x + 1.1} ${y + 0.8} L${x - 17.8} ${y + 34.9}`} stroke="#11282b" strokeWidth="2.6" opacity="0.7" />
                <path d={`M${x + 2.4} ${y + 1.2} L${x - 16.4} ${y + 35.4}`} stroke="#93b1a8" strokeWidth="1.1" opacity="0.5" />
                <path d={`M${x} ${y} L${x - 19} ${y + 34}`} stroke="#c8d7c6" strokeWidth="2.1" opacity="0.92" />
                <path d={`M${x - 0.7} ${y + 1.4} L${x - 18.6} ${y + 31}`} stroke="#fcf7e2" strokeWidth="0.85" opacity="0.85" />
                <path d={`M${x + 1.4} ${y + 3.4} l2.6 -1.8 M${x - 18} ${y + 32.8} l2.4 2.8`} stroke="#e3e9d7" strokeWidth="0.9" opacity="0.7" />
              </g>
            ))}
            {/* 第四道：湿痕、水光与下坠的水珠 */}
            <path d="M138.4 102.4 L117.2 142" stroke="#0a2024" strokeWidth="3.4" opacity="0.75" />
            <path d="M137 101 L116 140" stroke="#d6e3d0" strokeWidth="2.4" opacity="0.95" />
            <path d="M136.4 102.4 L117.6 136" stroke="#fffbe2" strokeWidth="0.95" opacity="0.9" />
            <path d="M118 141 C116 147 112 153 111 160" stroke="#b9d6c8" strokeWidth="3.2" opacity="0.34" />
            <path d="M117.2 142 C115.8 147 114.2 150 113.2 153" stroke="#e3f1e3" strokeWidth="1.1" opacity="0.7" />
            <path d="M115.4 160 C111.5 160 110.6 164.8 113.6 166.4 C117.2 165.8 118.2 162 115.4 160 Z" fill="#dcebe0" stroke="#34585a" strokeWidth="0.8" />
            <circle cx="114.8" cy="163.2" r="1.1" fill="#fff8e4" opacity="0.85" />
            <path d="M101 91 l3.6 6 M122 99 l2.6 5 M113 113 l2 4" stroke="#e5ead7" strokeWidth="1.1" opacity="0.55" />
          </g>
          {/* 穿制服的人影：站在划痕后的暗处，辨不出面容 */}
          <ellipse cx="239" cy="189" rx="27" ry="5.2" fill="#071619" opacity="0.6" />
          <g>
            {/* 裤腿与鞋 */}
            <path d="M224 148 L221 186 L233 186 L236 154 L240 154 L243 186 L255 186 L252 148 Z" fill="#0b1b20" />
            <path d="M221 184 L233 184 L234 189 L219 189 Z M242 184 L255 184 L257 189 L241 189 Z" fill="#061216" />
            <path d="M228 153 L226 181 M246 153 L249 181" fill="none" stroke="#263d40" strokeWidth="0.9" opacity="0.6" />
            {/* 制服上衣 */}
            <path d="M226 99 L247 99 L258 103 C263 108 264 117 263 129 L261 152 L219 152 L216 130 C213 117 214 107 220 103 Z" fill="#0f242a" stroke="#071316" strokeWidth="1.5" strokeLinejoin="round" />
            {/* 双臂与手 */}
            <path d="M218 105 C210 110 208 122 208 135 L208 151 L218 152 L220 131 L223 112 Z" fill="#0c1e24" stroke="#071316" strokeWidth="1.2" />
            <path d="M259 104 C267 110 269 122 269 136 L268 151 L258 152 L257 131 L255 113 Z" fill="#0a1c21" stroke="#071316" strokeWidth="1.2" />
            <path d="M209 151 L218 151 L218 158 C213 160 209 157 209 151 Z M268 150 L260 151 L261 158 C265 159 268 155 268 150 Z" fill="#1d3235" stroke="#061115" strokeWidth="0.9" />
            {/* 领口、肩章与铜扣 */}
            <path d="M232 100 L237.5 117 L242 100 Z" fill="#2b4648" />
            <path d="M231 99 L228 112 L235 119 L238 108 Z M243 99 L251 110 L246 119 L240 108 Z" fill="none" stroke="#6e8982" strokeWidth="0.9" opacity="0.7" />
            <path d="M220 102 L230 99.6 L231 102.6 L221 105 Z M243 99.6 L255 103 L254 106 L243 102.6 Z" fill="#365657" stroke="#081619" strokeWidth="0.7" />
            <circle cx="222" cy="103.4" r="1.2" fill="#b99762" opacity="0.8" /><circle cx="252" cy="103.5" r="1.2" fill="#b99762" opacity="0.8" />
            <g fill="#b49364" opacity="0.85">
              <circle cx="236" cy="121" r="1.5" /><circle cx="236" cy="131" r="1.5" /><circle cx="236" cy="141" r="1.5" />
            </g>
            <path d="M237.6 117 L237.6 150" fill="none" stroke="#314a4e" strokeWidth="0.9" opacity="0.7" />
            <path d="M219 138.6 L260 138.6 L260 143.4 L219 143.4 Z" fill="#07171c" />
            <rect x="233" y="137.8" width="8.4" height="6.4" rx="1" fill="#8f805d" stroke="#09181b" strokeWidth="0.8" />
            <path d="M221 129 L230 129 M248 129 L258 129" fill="none" stroke="#3a5656" strokeWidth="0.8" opacity="0.8" />
            {/* 颈与藏在帽檐阴影里的脸 */}
            <rect x="232.5" y="92" width="11" height="9" fill="#0c1d22" />
            <ellipse cx="238" cy="88.4" rx="8.8" ry="10.2" fill="#071519" />
            <ellipse cx="229.6" cy="89.4" rx="1.6" ry="2.7" fill="#102329" /><ellipse cx="246.4" cy="89.4" rx="1.6" ry="2.7" fill="#102329" />
            <path d="M243.6 81.8 C246 84 246.6 88 245.8 92.4" fill="none" stroke="#2a4446" strokeWidth="1.3" opacity="0.5" />
            {/* 大檐制服帽 */}
            <path d="M223.5 83 C223.5 75.4 230 71.6 238 71.6 C247 71.6 253.5 75.6 253.5 83 Z" fill="#142c31" stroke="#071417" strokeWidth="1.2" />
            <path d="M224 82 L253 82 L253 88 C244 90.4 234 90.4 224 88 Z" fill="#0b1d22" />
            <path d="M222 86 C230 89.4 246 89.4 255 86 C253 91.2 247 93.4 238 93.4 C230 93.4 225 91 222 86 Z" fill="#061317" stroke="#041014" strokeWidth="0.8" />
            <path d="M226.4 82 C235 84.4 245 84.4 251.6 82" fill="none" stroke="#78958f" strokeWidth="1.1" opacity="0.5" />
            <path d="M238 77.4 L240.4 79.8 L238 82.2 L235.6 79.8 Z" fill="#c09a5d" opacity="0.85" />
            <path d="M227.6 77.4 C231 73.8 236 73 240 73.2" fill="none" stroke="#9cb7ae" strokeWidth="1" opacity="0.42" />
            {/* 左侧受窗缝微光，右侧浸在冷暗里 */}
            <path d="M220 103 C214 110 212.6 124 213 137" fill="none" stroke="#e0b477" strokeWidth="1.2" opacity="0.42" strokeLinecap="round" />
            <path d="M259.4 104 C264 112 265.6 123 266 136 L266 147" fill="none" stroke="#82a9a5" strokeWidth="1" opacity="0.35" strokeLinecap="round" />
            <path d="M225 122 L225 136 M254 122 L254 136" fill="none" stroke="#263e42" strokeWidth="0.9" opacity="0.6" />
          </g>
          {/* 褪色、漏光、水渍与印刷颗粒 */}
          <rect x="52" y="30" width="258" height="168" fill="url(#evidenceArt-photo_scratch-fade)" />
          <path d="M52 30 L104 30 C86 48 72 62 52 82 Z" fill="#f0b774" opacity="0.24" />
          <path d="M310 198 L310 154 C300 170 292 184 276 198 Z" fill="#0a1a1c" opacity="0.3" />
          <ellipse cx="74" cy="182" rx="30" ry="20" fill="#ddbd8e" opacity="0.12" />
          <rect x="52" y="30" width="258" height="168" fill="url(#evidenceArt-photo_scratch-grain)" opacity="0.35" />
          <g fill="none" stroke="#e8dcc3" strokeLinecap="round" opacity="0.34">
            <path d="M88 170 q7 -3 13 -1 M230 54 q5 3 11 1 M274 148 q8 -4 14 0 M196 184 q7 -3 12 0" strokeWidth="0.9" />
          </g>
          <g fill="#e7d9bd" opacity="0.3">
            <circle cx="150" cy="58" r="0.8" /><circle cx="204" cy="164" r="0.7" /><circle cx="96" cy="112" r="0.7" /><circle cx="286" cy="72" r="0.6" />
          </g>
          <path d="M52 30 L310 30 L310 36 L52 36 Z" fill="#071517" opacity="0.36" />
        </g>
        <rect x="52" y="30" width="258" height="168" fill="none" stroke="#1d2a2a" strokeWidth="1.9" />

        {/* 相纸白边上的旧渍、手写与卷角 */}
        <g fill="none" stroke="#877556" opacity="0.35">
          <ellipse cx="67" cy="212" rx="15" ry="7" strokeWidth="1.1" /><ellipse cx="67" cy="212" rx="11" ry="4.6" strokeWidth="0.8" />
          <path d="M300 22 C310 26 318 32 323 42" strokeWidth="1.2" />
        </g>
        <g fill="#7e6b4c" opacity="0.35"><circle cx="112" cy="216" r="1" /><circle cx="120" cy="211" r="0.6" /><circle cx="38" cy="166" r="0.8" /><circle cx="314" cy="208" r="0.8" /></g>
        <text x="301" y="217.4" textAnchor="end" fontFamily="KaiTi, STKaiti, serif" fontSize="10.4" letterSpacing="1.2" fill="#47453d" opacity="0.85" transform="rotate(-1.2 250 215)">走廊　11.07</text>
        <path d="M60 34 L112 34" fill="none" stroke="#fff2d4" strokeWidth="2.6" opacity="0.22" />
        <path d="M320 192 C318 201 316 209 313 217 C317 215 320 213 323 212 Z" fill="#e0d0ae" stroke="#514a3c" strokeWidth="1" strokeLinejoin="round" />
        <path d="M322 207 C324 199 323 187 322 176" fill="none" stroke="#695f4e" strokeWidth="0.9" opacity="0.3" />
        {/* 边角的水汽与擦痕 */}
        <g fill="#b3c9c3" opacity="0.45">
          <ellipse cx="248" cy="211" rx="4" ry="1.3" /><ellipse cx="232" cy="216" rx="2.2" ry="0.9" />
        </g>
        <path d="M40 26 L40 94 M323 64 L321 118" fill="none" stroke="#fff4da" strokeWidth="0.8" opacity="0.35" />
      </g>

      <Vignette />
    </g>
  );
}

/* ───────────────────────── 07 半张消防验收表 ───────────────────────── */
function ReportHalfArt() {
  return (
    <g>
      <defs>
        <linearGradient id="evidenceArt-report_half-bg" x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#293d36" />
          <stop offset="0.5" stopColor="#132729" />
          <stop offset="1" stopColor="#071315" />
        </linearGradient>
        <radialGradient id="evidenceArt-report_half-glow" cx="0.08" cy="0.03" r="0.8">
          <stop offset="0" stopColor="#e6ad5c" stopOpacity="0.32" />
          <stop offset="0.45" stopColor="#b58147" stopOpacity="0.08" />
          <stop offset="1" stopColor="#b58147" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="evidenceArt-report_half-paper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f0e0bc" />
          <stop offset="0.5" stopColor="#e0c9a0" />
          <stop offset="1" stopColor="#b99c71" />
        </linearGradient>
        <linearGradient id="evidenceArt-report_half-wet" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#756648" stopOpacity="0" />
          <stop offset="1" stopColor="#5b4d37" stopOpacity="0.55" />
        </linearGradient>
        <clipPath id="evidenceArt-report_half-paperClip">
          <path d="M24 16 L244 12 C248 26 242 42 246 58 C250 74 244 92 249 108 C253 124 245 138 249 156 C252 172 246 188 250 204 C251 214 244 220 238 225 L28 228 C23 210 26 190 22 172 C19 150 26 128 22 108 C19 86 24 64 22 44 C20 32 24 22 24 16 Z" />
        </clipPath>
      </defs>

      <rect width="360" height="240" fill="url(#evidenceArt-report_half-bg)" />
      <rect width="360" height="240" fill="url(#evidenceArt-report_half-glow)" />
      {/* 泡软的纸箱边与积水的暗光 */}
      <path d="M236 198 L360 168 L360 240 L220 240 Z" fill="#463a2b" opacity="0.42" />
      <g fill="none" stroke="#8f7656" strokeLinecap="round" opacity="0.22">
        <path d="M244 214 L360 182 M240 224 L360 192 M242 234 L360 203" strokeWidth="2.6" />
        <path d="M252 204 L306 190" strokeWidth="1.1" />
      </g>
      <g fill="none" stroke="#8cb6b1" strokeLinecap="round" opacity="0.16">
        <path d="M242 164 C268 158 302 160 334 150 M270 14 C298 10 326 14 358 6" strokeWidth="1.6" />
        <ellipse cx="322" cy="108" rx="25" ry="11" strokeWidth="1.1" />
        <ellipse cx="322" cy="108" rx="18" ry="7" strokeWidth="0.7" />
      </g>
      <g fill="#8cb6b1" opacity="0.36">
        <ellipse cx="268" cy="64" rx="3.4" ry="2.1" /><ellipse cx="306" cy="184" rx="2.4" ry="1.5" /><ellipse cx="338" cy="76" rx="2" ry="1.3" /><ellipse cx="280" cy="220" rx="2.8" ry="1.6" />
      </g>
      <g fill="#071214" opacity="0.45">
        <ellipse cx="262" cy="28" rx="2" ry="1.2" /><ellipse cx="322" cy="206" rx="3" ry="1.6" /><ellipse cx="340" cy="136" rx="2.2" ry="1.2" />
      </g>

      <g transform="rotate(-2 150 120)">
        {/* 纸影与半张纸 */}
        <path d="M24 16 L244 12 C248 26 242 42 246 58 C250 74 244 92 249 108 C253 124 245 138 249 156 C252 172 246 188 250 204 C251 214 244 220 238 225 L28 228 C23 210 26 190 22 172 C19 150 26 128 22 108 C19 86 24 64 22 44 C20 32 24 22 24 16 Z" transform="translate(6 7)" fill="#02090b" opacity="0.55" />
        <path d="M244 12 C248 26 242 42 246 58 C250 74 244 92 249 108 C253 124 245 138 249 156 C252 172 246 188 250 204 C251 214 244 220 238 225 L258 220 C264 196 256 168 262 142 C264 114 256 90 259 64 C260 42 254 24 244 12 Z" fill="#030b0d" opacity="0.2" />
        <path d="M24 16 L244 12 C248 26 242 42 246 58 C250 74 244 92 249 108 C253 124 245 138 249 156 C252 172 246 188 250 204 C251 214 244 220 238 225 L28 228 C23 210 26 190 22 172 C19 150 26 128 22 108 C19 86 24 64 22 44 C20 32 24 22 24 16 Z" fill="url(#evidenceArt-report_half-paper)" stroke="#241f18" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M24 16 L244 12 C248 26 242 42 246 58 C250 74 244 92 249 108 C253 124 245 138 249 156 C252 172 246 188 250 204 C251 214 244 220 238 225 L28 228 C23 210 26 190 22 172 C19 150 26 128 22 108 C19 86 24 64 22 44 C20 32 24 22 24 16 Z" fill="url(#paper-fibers)" opacity="0.55" />

        <g clipPath="url(#evidenceArt-report_half-paperClip)">
          {/* 受潮的水渍与起皱 */}
          <path d="M20 170 C72 158 116 180 172 172 C196 168 220 178 252 170 L252 232 L20 232 Z" fill="url(#evidenceArt-report_half-wet)" opacity="0.55" />
          <g fill="none" strokeLinecap="round">
            <path d="M24 186 C68 170 108 196 152 184 C186 174 212 190 249 180" stroke="#6e6046" strokeWidth="1.6" opacity="0.26" />
            <path d="M22 192 C68 176 110 202 154 190 C186 180 214 196 250 186" stroke="#fff1d1" strokeWidth="1" opacity="0.36" />
            <path d="M30 204 C62 196 92 204 118 199 C154 192 176 203 212 196" stroke="#6e6046" strokeWidth="1.3" opacity="0.25" />
            <path d="M36 212 C58 207 82 212 104 208" stroke="#fff1d1" strokeWidth="0.9" opacity="0.3" />
            <path d="M224 18 C220 56 226 92 222 128 C220 164 226 190 222 220" stroke="#fff2d4" strokeWidth="0.9" opacity="0.22" />
          </g>
          <ellipse cx="78" cy="210" rx="46" ry="19" fill="#6d6045" opacity="0.24" />
          <g fill="#6d5b3e" opacity="0.34">
            <circle cx="62" cy="196" r="1.3" /><circle cx="71" cy="188" r="0.8" /><circle cx="92" cy="204" r="1" /><circle cx="48" cy="208" r="0.8" /><circle cx="112" cy="214" r="0.9" />
            <circle cx="216" cy="182" r="1.1" /><circle cx="226" cy="48" r="0.8" /><circle cx="208" cy="206" r="1.2" /><circle cx="236" cy="196" r="0.7" />
          </g>
          <ellipse cx="212" cy="208" rx="20" ry="13" fill="#9b7e54" opacity="0.24" />
          <ellipse cx="212" cy="208" rx="14" ry="8" fill="none" stroke="#725b3b" strokeWidth="1" opacity="0.3" />

          {/* 抬头 */}
          <text x="58" y="29" fontFamily="KaiTi, STKaiti, serif" fontSize="8.6" letterSpacing="1.2" fill="#635540">旧馆档案　消防存根</text>
          <text x="228" y="29" textAnchor="end" fontFamily="KaiTi, STKaiti, serif" fontSize="9" letterSpacing="0.6" fill="#9b463c">No. 0711</text>
          <text x="43" y="51" fontFamily="KaiTi, STKaiti, serif" fontSize="23" fontWeight="700" letterSpacing="2.4" fill="#243331">消防验收表</text>
          <path d="M42 57 L244 56 M42 60.4 L244 59.4" fill="none" stroke="#9b4a3f" strokeWidth="0.9" opacity="0.8" />
          <path d="M42 61.6 L244 60.6" fill="none" stroke="#31433f" strokeWidth="0.8" opacity="0.65" />

          {/* 表单抬头信息 */}
          <text x="44" y="76.5" fontFamily="KaiTi, STKaiti, serif" fontSize="11.4" letterSpacing="0.2" fill="#2b3a37">验收日期：1999 年 10 月</text>
          <text x="44" y="92" fontFamily="KaiTi, STKaiti, serif" fontSize="11.4" letterSpacing="0.2" fill="#2b3a37">验收地点：旧馆</text>
          <path d="M150 85 L214 85 M150 98 L186 98" fill="none" stroke="#6c6f5c" strokeWidth="0.7" strokeDasharray="1.2 2.2" opacity="0.55" />

          {/* 检查项表格 */}
          <g fill="none" stroke="#3a4a46" strokeLinejoin="round">
            <path d="M42 101 L244 100.4 M42 118 L244 117.4 M42 136 L244 135.4 M42 154 L244 153.4 M42 172 L244 171.4 M42 190 L244 189.4" strokeWidth="1.1" />
            <path d="M42 101 L42 190" strokeWidth="1.5" />
            <path d="M146 101 L146 190" strokeWidth="1" />
            <path d="M42 101 L244 100.4 L244 118 L42 118.6 Z" fill="#203e52" fillOpacity="0.12" stroke="none" />
          </g>
          <text x="52" y="113.2" fontFamily="KaiTi, STKaiti, serif" fontSize="10.5" letterSpacing="0.8" fill="#3e4b45">检查项目</text>
          <text x="157" y="113.2" fontFamily="KaiTi, STKaiti, serif" fontSize="10.5" letterSpacing="0.8" fill="#3e4b45">验收情况</text>
          <g fontFamily="KaiTi, STKaiti, serif" fontSize="11.5" fill="#283835">
            <text fontFamily="KaiTi, STKaiti, serif" x="52" y="131">灭火器配置</text><text fontFamily="KaiTi, STKaiti, serif" x="52" y="149">疏散通道</text><text fontFamily="KaiTi, STKaiti, serif" x="52" y="167">应急照明</text><text fontFamily="KaiTi, STKaiti, serif" x="52" y="185">电气线路</text>
          </g>
          {[
            { y: 127, label: "已配", tick: "M157 127 l3.6 3.8 l6 -8.4" },
            { y: 145, label: "畅通", tick: "M157 145.2 l3.2 3.6 l6.6 -8.6" },
            { y: 163, label: "有效", tick: "M156.6 163 l4 3.8 l5.8 -8.2" },
            { y: 181, label: "已检", tick: "M157 181 l3.6 3.6 l6.2 -8.2" },
          ].map(({ y, label, tick }) => (
            <g key={label}>
              <rect x="156" y={y - 5.6} width="11.4" height="11.2" rx="1" fill="none" stroke="#435752" strokeWidth="0.95" />
              <path d={tick} fill="none" stroke="#234b54" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <text x="176" y={y + 4.2} fontFamily="KaiTi, STKaiti, serif" fontSize="11.4" letterSpacing="0.6" fill="#2c3d3b">{label}</text>
            </g>
          ))}
          <path d="M44 190.6 L244 189.8" fill="none" stroke="#2c3d39" strokeWidth="1.2" />

          {/* 结论栏：干干净净的空着 */}
          <text x="46" y="214" fontFamily="KaiTi, STKaiti, serif" fontSize="15.5" fontWeight="700" letterSpacing="1" fill="#263533">结论：</text>
          <rect x="100" y="198" width="124" height="22.4" rx="1.2" fill="#f3e6c7" opacity="0.72" />
          <rect x="100" y="198" width="124" height="22.4" rx="1.2" fill="none" stroke="#4a5b53" strokeWidth="1.15" />
          <path d="M102 200 L222 200" fill="none" stroke="#fff8e3" strokeWidth="0.8" opacity="0.7" />
          <path d="M105 216 C124 213 144 217 165 214 C182 212 200 216 219 213" fill="none" stroke="#b7a98a" strokeWidth="0.7" opacity="0.3" />
          <text x="48" y="224" fontFamily="KaiTi, STKaiti, serif" fontSize="7.6" letterSpacing="0.5" fill="#6b6049" opacity="0.8">（本表一式两联）</text>
        </g>

        {/* 齐口撕掉的右半边：断口纸芯与翘起的纤维 */}
        <g fill="none" strokeLinecap="round">
          <path d="M244 12 C248 26 242 42 246 58 C250 74 244 92 249 108 C253 124 245 138 249 156 C252 172 246 188 250 204 C251 214 244 220 238 225" stroke="#fbf0d6" strokeWidth="2.2" opacity="0.86" />
          <path d="M246.4 14 C250 28 244 44 248 60 C252 76 246 94 251 110 C255 126 247 140 251 158 C254 174 248 190 252 206" stroke="#7c6d54" strokeWidth="0.8" opacity="0.5" />
          {[
            [245, 20, 7, -3], [244, 34, 5, 2], [245, 47, 8, -2], [246, 63, 6, 3], [248, 78, 9, -1], [248, 91, 5, 4],
            [248, 106, 8, -4], [248, 119, 6, 2], [246, 131, 9, 1], [247, 146, 5, -3], [249, 160, 9, 2], [249, 173, 6, -2],
            [248, 186, 8, 3], [249, 199, 6, -3], [247, 210, 8, 2], [242, 220, 7, -2], [239, 224, 4, 4],
          ].map(([x, y, dx, dy], i) => (
            <path key={i} d={`M${x} ${y} q${dx * 0.5} ${dy - 1.4} ${dx} ${dy + 0.8}`} stroke={i % 3 === 0 ? "#fff5dd" : "#dccca9"} strokeWidth={i % 3 === 0 ? 1.2 : 0.9} opacity="0.85" />
          ))}
          <path d="M247 86 q9 -5 15 -1 M248 168 q7 2 9 6 M249 202 q8 -4 12 -1 M243 52 q6 1 8 -3" stroke="#d2bd94" strokeWidth="1.2" opacity="0.7" />
        </g>
        <path d="M287 205 l11 -4 l4 6 l-9 4 Z" fill="#decca6" stroke="#514838" strokeWidth="0.8" />
        <path d="M289 206 l9 -3" fill="none" stroke="#fff0d0" strokeWidth="0.8" opacity="0.7" />
        <path d="M232 120 l13 3 l-4 4 l-9 -3 Z" fill="#d9c69f" stroke="#5d5240" strokeWidth="0.6" opacity="0.8" />

        {/* 生锈的回形针 */}
        <g fill="none" strokeLinecap="round" transform="translate(-10 -5)">
          <path d="M35 43 L35 14 C35 5.4 46.4 5.4 46.4 14 L46.4 34 C46.4 40 38.6 40 38.6 34 L38.6 16" stroke="#1a1713" strokeWidth="4.2" opacity="0.45" transform="translate(1.2 1.6)" />
          <path d="M35 43 L35 14 C35 5.4 46.4 5.4 46.4 14 L46.4 34 C46.4 40 38.6 40 38.6 34 L38.6 16" stroke="#2a211b" strokeWidth="4" />
          <path d="M35 43 L35 14 C35 5.4 46.4 5.4 46.4 14 L46.4 34 C46.4 40 38.6 40 38.6 34 L38.6 16" stroke="#8d6a52" strokeWidth="2.2" />
          <path d="M35.6 37 L35.6 15 C35.6 9 42.3 8 44 12 M45 19 L45 32" stroke="#d3a582" strokeWidth="0.8" opacity="0.75" />
        </g>
        <g fill="#8a4e34" opacity="0.6"><circle cx="28" cy="17" r="1.2" /><circle cx="34" cy="26" r="0.9" /><circle cx="30" cy="33" r="0.8" /></g>
      </g>

      <Vignette />
    </g>
  );
}

/* ───────────────────────── 08 疏散门勒痕 ───────────────────────── */
function DoorMarksArt() {
  const chainLinks = [
    { x: 270, y: 14, r: 84, face: true },
    { x: 268.5, y: 27, r: 90, face: false },
    { x: 266.5, y: 40, r: 86, face: true },
    { x: 264.5, y: 53, r: 92, face: false },
    { x: 263.2, y: 66, r: 88, face: true },
    { x: 262.4, y: 79, r: 96, face: false },
    { x: 262.2, y: 92, r: 90, face: true },
    { x: 263.2, y: 105, r: 96, face: false },
    { x: 265, y: 118, r: 100, face: true },
    { x: 267.4, y: 130, r: 105, face: false },
  ];
  return (
    <g>
      <defs>
        <linearGradient id="evidenceArt-door_marks-door" x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#5c4937" />
          <stop offset="0.38" stopColor="#3d3d35" />
          <stop offset="0.72" stopColor="#1d3538" />
          <stop offset="1" stopColor="#0d2328" />
        </linearGradient>
        <radialGradient id="evidenceArt-door_marks-beam" cx="0.22" cy="0.04" r="0.82">
          <stop offset="0" stopColor="#ffe0a0" stopOpacity="0.5" />
          <stop offset="0.36" stopColor="#e6ad5c" stopOpacity="0.2" />
          <stop offset="0.72" stopColor="#a37243" stopOpacity="0.04" />
          <stop offset="1" stopColor="#a37243" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="evidenceArt-door_marks-plate" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ddd0ab" />
          <stop offset="0.55" stopColor="#b9ac88" />
          <stop offset="1" stopColor="#7f7d66" />
        </linearGradient>
        <linearGradient id="evidenceArt-door_marks-iron" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#879080" />
          <stop offset="0.4" stopColor="#52645f" />
          <stop offset="0.75" stopColor="#2b4142" />
          <stop offset="1" stopColor="#152b2e" />
        </linearGradient>
        <linearGradient id="evidenceArt-door_marks-lever" x1="0" y1="110" x2="0" y2="146" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#c9c1a0" />
          <stop offset="0.18" stopColor="#8e8e78" />
          <stop offset="0.5" stopColor="#55635c" />
          <stop offset="0.8" stopColor="#293d3e" />
          <stop offset="1" stopColor="#102327" />
        </linearGradient>
        <linearGradient id="evidenceArt-door_marks-chain" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#9aaba1" />
          <stop offset="0.4" stopColor="#566c69" />
          <stop offset="1" stopColor="#1d3235" />
        </linearGradient>
        <linearGradient id="evidenceArt-door_marks-hook" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#93a39a" />
          <stop offset="0.4" stopColor="#506767" />
          <stop offset="1" stopColor="#1b3134" />
        </linearGradient>
        <pattern id="evidenceArt-door_marks-rivets" width="22" height="18" patternUnits="userSpaceOnUse">
          <circle cx="11" cy="9" r="1.6" fill="#0d1c1f" />
        </pattern>
      </defs>

      {/* 旧铁门：暖灯从左上斜照下来 */}
      <rect width="360" height="240" fill="url(#evidenceArt-door_marks-door)" />
      <g opacity="0.6">
        <path d="M0 0 L62 0 L58 240 L0 240 Z" fill="#132c30" opacity="0.5" />
        <path d="M66 0 L304 0 L304 66 L66 62 Z" fill="#5c4938" opacity="0.3" />
        <path d="M66 66 L304 62 L304 240 L66 240 Z" fill="#263b39" opacity="0.28" />
        <path d="M306 0 L360 0 L360 240 L306 240 Z" fill="#0d2328" opacity="0.55" />
      </g>
      <rect width="360" height="240" fill="url(#hatch-lines)" opacity="0.3" />
      <rect width="360" height="240" fill="url(#hatch-dark)" opacity="0.22" />
      <rect width="360" height="240" fill="url(#evidenceArt-door_marks-beam)" />
      {/* 门板接缝、铆钉、剥落的旧漆与锈水 */}
      <g fill="none" strokeLinecap="round">
        <path d="M64 0 L60 240 M304 0 L306 240 M64 64 L304 61 M64 206 L306 203" stroke="#0a1a1e" strokeWidth="2.4" opacity="0.75" />
        <path d="M67 0 L63 240 M307 0 L309 240 M65 66.4 L305 63.4" stroke="#8da090" strokeWidth="0.9" opacity="0.22" />
      </g>
      <g fill="#0c1d20" opacity="0.65">
        {Array.from({ length: 11 }, (_, i) => 70 + i * 23).map((x) => (
          <g key={x}><circle cx={x} cy="70" r="2.6" /><circle cx={x + 0.5} cy="196" r="2.4" /></g>
        ))}
      </g>
      <g fill="#b6c0aa" opacity="0.3">
        {Array.from({ length: 11 }, (_, i) => 70 + i * 23).map((x) => (
          <g key={x}><circle cx={x - 0.7} cy="69.2" r="0.9" /><circle cx={x - 0.2} cy="195.2" r="0.8" /></g>
        ))}
      </g>
      <g fill="none" strokeLinecap="round">
        {[86, 118, 180, 224, 294].map((x) => (
          <path key={x} d={`M${x} ${x < 100 ? 76 : 76} C${x + 1} 92 ${x - 2} 106 ${x + 1} 120`} stroke="#a86745" strokeWidth="2.2" opacity="0.28" />
        ))}
        <path d="M196 73 C198 90 194 104 197 115 M82 201 C86 211 80 220 84 232" stroke="#b3754f" strokeWidth="1.6" opacity="0.26" />
      </g>
      {/* 掉漆的斑块 */}
      <g fill="#7e4e38" opacity="0.42">
        <path d="M80 126 q6 -8 13 -2 q5 5 -2 9 q-8 2 -11 -7 Z" /><path d="M286 122 q8 -6 13 2 q2 7 -6 8 q-8 -2 -7 -10 Z" />
        <path d="M196 26 q10 -5 18 2 q2 8 -8 8 q-9 -1 -10 -10 Z" /><path d="M220 208 q9 -5 16 1 q3 7 -6 9 q-9 0 -10 -10 Z" />
      </g>
      <g fill="none" stroke="#c9b48a" strokeLinecap="round" opacity="0.32">
        <path d="M84 120 q8 -3 14 1 M288 117 q6 -2 10 1 M200 23 q8 -2 13 1 M226 205 q6 -2 10 1" strokeWidth="0.9" />
        <path d="M12 112 q10 -4 17 2 M326 96 q8 -4 14 0 M110 188 q7 -3 12 -1" strokeWidth="1.1" />
      </g>
      {/* 墙根的横向磨痕 */}
      <g fill="none" strokeLinecap="round">
        <path d="M3 216 C60 211 104 218 162 214 C228 209 290 216 358 210" stroke="#d8ccb0" strokeWidth="2.8" opacity="0.22" />
        <path d="M0 221 C68 217 128 222 196 218 C258 214 304 219 360 214" stroke="#e4d7bb" strokeWidth="1.4" opacity="0.32" />
        <path d="M8 226 C72 222 136 228 206 223 C260 220 316 224 354 221" stroke="#08171b" strokeWidth="3" opacity="0.42" />
        <path d="M40 214 q20 -3 34 1 M146 212 q22 -3 44 0 M270 212 q16 -2 30 0 M96 221 q14 -2 22 0 M216 220 q18 -2 32 0" stroke="#e0d5b9" strokeWidth="1.1" opacity="0.3" />
      </g>
      <path d="M0 231 C80 227 250 229 360 225 L360 240 L0 240 Z" fill="#061317" opacity="0.6" />

      {/* 搪瓷牌：疏散门 */}
      <g transform="rotate(-1.6 84 32)">
        <rect x="35" y="18" width="104" height="34" rx="4" fill="#041013" opacity="0.5" />
        <rect x="32" y="14" width="104" height="34" rx="4" fill="url(#evidenceArt-door_marks-plate)" stroke="#152426" strokeWidth="2.2" />
        <rect x="36" y="18" width="96" height="26" rx="2" fill="none" stroke="#7f4038" strokeWidth="1.2" opacity="0.8" />
        <text x="84" y="40.2" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="21" fontWeight="700" letterSpacing="6" fill="#713a32">疏散门</text>
        <path d="M36 16.4 L132 16.4" fill="none" stroke="#fff3d6" strokeWidth="0.9" opacity="0.5" />
        <g fill="#7d4a35"><path d="M118 14 q10 0 12 8 q-8 2 -12 -4 Z" /><path d="M32 40 q5 5 8 8 l-8 0 Z" /></g>
        <g fill="none" stroke="#b5855e" strokeWidth="0.8" opacity="0.6"><path d="M124 24 q6 2 8 7 M50 38 q7 3 14 2" /></g>
        <circle cx="39.4" cy="21.6" r="1.6" fill="#3d3b2f" /><circle cx="128.2" cy="21.6" r="1.6" fill="#3d3b2f" />
        <circle cx="39" cy="21" r="0.6" fill="#e3d3a7" opacity="0.7" /><circle cx="127.8" cy="21" r="0.6" fill="#e3d3a7" opacity="0.7" />
      </g>

      {/* 把手：背板、执手、旧痕与新痕 */}
      <g>
        {/* 背板投影与背板 */}
        <rect x="86" y="90" width="52" height="102" rx="14" fill="#041215" opacity="0.5" />
        <rect x="82" y="84" width="52" height="102" rx="13" fill="url(#evidenceArt-door_marks-iron)" stroke="#071417" strokeWidth="3.2" />
        <rect x="87" y="89" width="42" height="92" rx="9" fill="none" stroke="#b4bca8" strokeWidth="1.3" opacity="0.28" />
        <path d="M86 171 C88 178 94 182 104 183 C120 183 128 176 131 166 L131 174 C128 181 118 185 106 186 C94 186 88 180 86 173 Z" fill="#0b1b1f" opacity="0.5" />
        <g fill="#8b8f7c" opacity="0.22"><path d="M92 170 l12 8 l-3 4 l-12 -7 Z" /><path d="M118 96 l8 5 l-2 3 l-8 -4 Z" /></g>
        {/* 背板上的锈斑与水痕 */}
        <g fill="#9a5d41" opacity="0.45"><circle cx="121" cy="168" r="3.2" /><circle cx="124" cy="173" r="1.6" /><circle cx="90" cy="102" r="2" /><circle cx="128" cy="106" r="1.4" /><circle cx="93" cy="154" r="1.2" /></g>
        <g fill="none" stroke="#b97953" strokeWidth="1.2" opacity="0.32" strokeLinecap="round"><path d="M119 170 C119 176 120 180 118 184 M128 104 C129 108 128 111 129 114" /></g>
        {/* 上下螺钉 */}
        {[96, 174].map((cy) => (
          <g key={cy}>
            <circle cx="108" cy={cy + 0.8} r="4.4" fill="#061215" opacity="0.6" />
            <circle cx="108" cy={cy} r="4.1" fill="#3d5150" stroke="#061215" strokeWidth="1.4" />
            <path d={`M105.4 ${cy + 1.4} L110.6 ${cy - 1.4}`} fill="none" stroke="#081518" strokeWidth="1.4" strokeLinecap="round" />
            <path d={`M105.6 ${cy - 1.8} A3.4 3.4 0 0 1 110 ${cy - 2.4}`} fill="none" stroke="#a5b3a5" strokeWidth="0.8" opacity="0.6" />
          </g>
        ))}
        {/* 执手投影 */}
        <path d="M114 128 L193 147" fill="none" stroke="#031014" strokeWidth="23" strokeLinecap="round" opacity="0.42" transform="translate(4 6)" />
        {/* 执手本体 */}
        <path d="M112 122 L191 137.4" fill="none" stroke="#071417" strokeWidth="19.4" strokeLinecap="round" />
        <path d="M112 122 L191 137.4" fill="none" stroke="url(#evidenceArt-door_marks-lever)" strokeWidth="15.2" strokeLinecap="round" />
        <ellipse cx="192.6" cy="137.6" rx="9.2" ry="8.9" fill="#324645" stroke="#071417" strokeWidth="2.6" />
        <path d="M186.6 133.6 C189 131.4 194 131 196.8 133.2" fill="none" stroke="#c1bea4" strokeWidth="1.6" opacity="0.55" strokeLinecap="round" />
        <path d="M185.8 143.4 C188.4 145.2 193 145 196 143" fill="none" stroke="#07171a" strokeWidth="2.2" opacity="0.55" strokeLinecap="round" />
        {/* 高光与下沿暗部 */}
        <path d="M123 118.8 C142 122 163 126 181 129.6" fill="none" stroke="#e4dbb6" strokeWidth="2.6" opacity="0.5" strokeLinecap="round" />
        <path d="M127 117.5 C144 120.4 158 123.2 173 126" fill="none" stroke="#fff5d0" strokeWidth="1" opacity="0.38" strokeLinecap="round" />
        <path d="M130 130.8 C148 134.2 166 137.2 181 140.2" fill="none" stroke="#061417" strokeWidth="3.2" opacity="0.56" strokeLinecap="round" />
        <g fill="none" stroke="#0a1a1d" strokeWidth="1.2" opacity="0.4" strokeLinecap="round">
          <path d="M180.4 130.6 C181.6 134 181.5 139.6 180 143.8 M184.4 131.6 C185.4 134.8 185.3 139.8 184 143.6" />
        </g>
        {/* 细小的使用划痕 */}
        <g fill="none" stroke="#c6c4aa" strokeWidth="0.8" opacity="0.3" strokeLinecap="round">
          <path d="M125 129 q6 2 12 2 M150 118 q8 2 13 5 M175 142 q5 0 8 -3 M150 140 q5 1 8 2" />
        </g>
        {/* 旧勒痕：发乌、氧化、边缘磨钝 */}
        <g transform="translate(139 126.8) rotate(10.6)">
          <ellipse cx="0" cy="0" rx="9.2" ry="10.8" fill="#0a191c" opacity="0.34" />
          <ellipse cx="0" cy="0" rx="5.8" ry="9.6" fill="none" stroke="#9b6044" strokeWidth="2.4" opacity="0.5" strokeDasharray="4.4 2.1" />
          <ellipse cx="0" cy="0" rx="4.3" ry="8.9" fill="#1b201e" stroke="#0a1618" strokeWidth="1.2" />
          <ellipse cx="0.2" cy="0" rx="2.5" ry="7.6" fill="#6a3f30" opacity="0.92" />
          <path d="M-1.6 -6.8 C0.2 -4 0.5 -1.4 0.1 0.8 C-0.7 3.6 -0.2 5.2 -0.5 6.8" fill="none" stroke="#171917" strokeWidth="1.3" opacity="0.85" strokeLinecap="round" />
          <path d="M-3.2 -5.8 l0.9 3.4 M3 1.8 l-0.8 3.4 M-0.4 -8.9 l2.2 -0.5 M-2.6 8.1 l1.8 1.4" fill="none" stroke="#c18b6c" strokeWidth="0.85" opacity="0.6" strokeLinecap="round" />
        </g>
        {/* 新勒痕：亮、利、生金属色 */}
        <g transform="translate(170 132.8) rotate(10.6)">
          <ellipse cx="0" cy="0" rx="7.2" ry="10.2" fill="none" stroke="#fff0ca" strokeWidth="1.2" opacity="0.2" />
          <ellipse cx="-1.6" cy="0.2" rx="4.4" ry="8.9" fill="#07181b" />
          <path d="M-3.4 -8.6 C-1.2 -9.2 1 -9 2.3 -8.3 L-1.6 -7.5 Z" fill="#ded5b4" />
          <path d="M2.8 8.2 C0.6 9.1 -1.8 9 -3.1 8.1 L1.2 7.6 Z" fill="#bfb496" />
          <ellipse cx="0.2" cy="0" rx="2.7" ry="8.1" fill="#e6dcbb" stroke="#f9f1d8" strokeWidth="0.7" />
          <ellipse cx="-0.2" cy="-0.3" rx="1.3" ry="6.9" fill="#fff7df" />
          <path d="M-0.4 -6.4 C0.6 -3 0.7 0.4 0.1 3.8" fill="none" stroke="#b6ac8d" strokeWidth="0.8" opacity="0.8" />
          <path d="M-2.5 -8.4 l-0.6 2.2 M2.5 3.4 l0.6 2.4 M2.6 -7.2 l0.7 1.4" fill="none" stroke="#fff1cf" strokeWidth="0.9" strokeLinecap="round" />
        </g>
        {/* 新鲜金属屑 */}
        <g fill="#fff1c9">
          <path d="M165.6 123.6 l1.4 -2 l0.6 1.8 Z" /><path d="M177.2 141.2 l2 -1.1 l-0.8 2 Z" /><path d="M163.2 139.8 l1.5 0.6 l-1.7 0.7 Z" />
        </g>
        {/* 转轴花盘（压在执手根部） */}
        <circle cx="109" cy="121" r="18.6" fill="#051215" opacity="0.6" transform="translate(2 4)" />
        <circle cx="109" cy="121" r="18.2" fill="url(#evidenceArt-door_marks-iron)" stroke="#071417" strokeWidth="3" />
        <circle cx="109" cy="121" r="13.2" fill="none" stroke="#b5bfae" strokeWidth="1.2" opacity="0.38" />
        <path d="M97 114 A13.6 13.6 0 0 1 116 109.4" fill="none" stroke="#e3d4ad" strokeWidth="1.8" opacity="0.55" strokeLinecap="round" />
        <circle cx="109" cy="121" r="6" fill="#16292c" stroke="#071316" strokeWidth="1.8" />
        <path d="M105.4 119.4 A4.2 4.2 0 0 1 110.6 117.4" fill="none" stroke="#bbbfa7" strokeWidth="1" opacity="0.55" strokeLinecap="round" />
        <g fill="#9f6144" opacity="0.5"><circle cx="99" cy="131" r="1.6" /><circle cx="121" cy="111" r="1.2" /></g>
      </g>

      {/* 悬着的铁链与张开的钩子 */}
      <g>
        {/* 顶板 */}
        <rect x="255" y="-2" width="30" height="13" rx="3" fill="url(#evidenceArt-door_marks-iron)" stroke="#061316" strokeWidth="2" />
        <circle cx="270" cy="4" r="2" fill="#071417" /><path d="M262 2.4 L278 2.4" fill="none" stroke="#b0b8a3" strokeWidth="0.8" opacity="0.4" />
        {/* 链环 */}
        {chainLinks.map(({ x, y, r, face }, i) => (
          <g key={i} transform={`translate(${x} ${y}) rotate(${r})`}>
            {face ? (
              <>
                <rect x="-7.4" y="-10.2" width="14.8" height="20.4" rx="7.4" fill="none" stroke="#071417" strokeWidth="4.2" />
                <rect x="-7" y="-9.8" width="14" height="19.6" rx="7" fill="none" stroke="url(#evidenceArt-door_marks-chain)" strokeWidth="2.7" />
                <path d="M-5.4 -6.4 C-5.4 -8.2 -4 -8.9 -2 -8.9" fill="none" stroke="#d0d6c1" strokeWidth="0.9" opacity="0.55" strokeLinecap="round" />
                {i % 3 === 0 && <circle cx="4.4" cy="4.6" r="1.5" fill="#9c6043" opacity="0.6" />}
              </>
            ) : (
              <>
                <rect x="-4.7" y="-10.6" width="9.4" height="21.2" rx="4.7" fill="#0a1a1e" />
                <rect x="-4.2" y="-10" width="8.4" height="20" rx="4.2" fill="url(#evidenceArt-door_marks-chain)" stroke="#071417" strokeWidth="1.8" />
                <path d="M-1.6 -7.4 L-1.6 6.6" fill="none" stroke="#c6d0bd" strokeWidth="0.9" opacity="0.5" strokeLinecap="round" />
                {i % 4 === 1 && <circle cx="1.6" cy="3.4" r="1.4" fill="#9c6043" opacity="0.6" />}
              </>
            )}
            <path d="M-6.4 10.2 L6.4 10.2" fill="none" stroke="#071417" strokeWidth="3.4" />
          </g>
        ))}
        {/* 链钩：眼环、钩身与开的钩口 */}
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="269" cy="143.6" r="6.8" fill="none" stroke="#071417" strokeWidth="6.2" />
          <circle cx="269" cy="143.6" r="6.8" fill="none" stroke="#526a67" strokeWidth="3.2" />
          <path d="M267.2 142.2 A5 5 0 0 1 271.6 140.2" stroke="#cbd3bf" strokeWidth="0.9" opacity="0.5" />
          <path d="M269 149 C269 155 268.6 159 269 163 C270.4 175 281 183 288.6 176 C295 169.8 293.4 160.6 286.6 153.6" stroke="#071417" strokeWidth="11.6" />
          <path d="M269 149 C269 155 268.6 159 269 163 C270.4 175 281 183 288.6 176 C295 169.8 293.4 160.6 286.6 153.6" stroke="url(#evidenceArt-door_marks-hook)" strokeWidth="7.4" />
          <path d="M266.4 152 C266.4 158 266.2 161 266.6 164 C267.8 173 275.6 179.2 282.4 178" stroke="#c7d0be" strokeWidth="1.6" opacity="0.55" />
          <path d="M286.6 153.6 L280.4 149.2 L288.4 147.4 Z" fill="#071417" stroke="#071417" strokeWidth="1.2" />
          <path d="M275.8 170 C280 175.6 285.6 177.4 290 173.6" stroke="#060f12" strokeWidth="2.2" opacity="0.5" />
          <path d="M289.8 158.2 C292 163 291.6 170 287.8 174" stroke="#d4b47e" strokeWidth="1.1" opacity="0.28" />
        </g>
        <g fill="#9e6347" opacity="0.55"><circle cx="274" cy="176.4" r="2.2" /><circle cx="282" cy="180.2" r="1.4" /><circle cx="265" cy="111" r="1.4" /><circle cx="264" cy="52" r="1.2" /></g>
        <g fill="none" stroke="#b07652" opacity="0.4" strokeWidth="1" strokeLinecap="round"><path d="M270 164 C270 166 271 168 272 169" /></g>
        {/* 钩尖将落未落的水珠 */}
        <path d="M288.6 146.4 C287.6 145 286.8 143 286.8 141.6 C288.8 142 290 143.8 289.8 145.4 C289.6 146.2 289.2 146.6 288.6 146.4 Z" fill="#c9e1d8" opacity="0.8" />
        <circle cx="288.6" cy="144.6" r="0.7" fill="#fff6da" opacity="0.9" />
        <path d="M291.8 186 C290.2 186.4 289.8 189.2 291.8 189.8 C294 189.2 294 186.4 291.8 186 Z" fill="#a8cbc5" opacity="0.7" />
      </g>

      <Vignette />
    </g>
  );
}

/* ───────────────────────── 09 匿名维修单 ───────────────────────── */
function RepairSlipArt() {
  return (
    <g>
      <defs>
        <linearGradient id="evidenceArt-repair_slip-bg" x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#254244" />
          <stop offset="0.5" stopColor="#132b2f" />
          <stop offset="1" stopColor="#071316" />
        </linearGradient>
        <radialGradient id="evidenceArt-repair_slip-glow" cx="0.34" cy="0.24" r="0.66">
          <stop offset="0" stopColor="#e6ad5c" stopOpacity="0.36" />
          <stop offset="0.48" stopColor="#b6874d" stopOpacity="0.1" />
          <stop offset="1" stopColor="#b6874d" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="evidenceArt-repair_slip-paper" x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#f1dfb9" />
          <stop offset="0.5" stopColor="#e4cea5" />
          <stop offset="1" stopColor="#c5a97c" />
        </linearGradient>
        <linearGradient id="evidenceArt-repair_slip-fold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff1d0" stopOpacity="0" />
          <stop offset="0.48" stopColor="#fff1d0" stopOpacity="0.4" />
          <stop offset="0.52" stopColor="#6d583c" stopOpacity="0.25" />
          <stop offset="1" stopColor="#6d583c" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="360" height="240" fill="url(#evidenceArt-repair_slip-bg)" />
      <rect width="360" height="240" fill="url(#evidenceArt-repair_slip-glow)" />
      {/* 地下室的湿砖墙与木门框 */}
      <g fill="none" stroke="#071417" strokeWidth="2" opacity="0.45">
        <path d="M0 62 C60 58 110 64 170 60 C230 56 300 62 360 58 M0 132 C70 128 120 136 186 130 C252 124 310 132 360 128 M0 198 C80 194 150 200 226 196 C280 192 322 198 360 194" />
        <path d="M44 0 L41 60 M132 62 L134 131 M262 60 L264 130 M330 132 L328 194 M96 134 L98 197" />
      </g>
      <g fill="none" stroke="#8cb6b1" strokeLinecap="round" opacity="0.14">
        <path d="M34 16 C38 38 30 54 36 74 M322 88 C318 106 326 124 320 146 M48 148 C52 164 46 178 52 192" strokeWidth="1.4" />
        <path d="M300 16 L360 8 M0 224 C26 216 50 224 82 214" strokeWidth="1.6" />
      </g>
      <path d="M326 0 L360 0 L360 240 L332 240 Z" fill="#122527" opacity="0.55" />
      <path d="M326 0 L340 0 L344 240 L332 240 Z" fill="#365355" opacity="0.24" />
      <g fill="#9bc0ba" opacity="0.35">
        <ellipse cx="26" cy="116" rx="3.2" ry="2" /><ellipse cx="322" cy="42" rx="2.2" ry="1.5" /><ellipse cx="342" cy="176" rx="3.4" ry="2.3" /><ellipse cx="78" cy="222" rx="2.6" ry="1.6" /><ellipse cx="292" cy="222" rx="2" ry="1.3" />
      </g>
      <g fill="#e0a967" opacity="0.22">
        <path d="M282 12 C286 30 280 44 284 58" fill="none" stroke="#b17a4c" strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="285" cy="76" rx="18" ry="7" /><ellipse cx="280" cy="94" rx="12" ry="4" />
      </g>

      <g transform="rotate(2.6 181 121)">
        {/* 小票的投影 */}
        <path d="M110 13 L178 13 Q180.5 18 183 13 L248 13 Q254 13 254 19 L255 122 L253 222 Q253 229 246 229 L111 228 Q105 228 105 221 L106 121 L107 19 Q107 13 110 13 Z" transform="translate(6 8)" fill="#02090b" opacity="0.58" />
        <path d="M110 13 L178 13 Q180.5 18 183 13 L248 13 Q254 13 254 19 L255 122 L253 222 Q253 229 246 229 L111 228 Q105 228 105 221 L106 121 L107 19 Q107 13 110 13 Z" fill="url(#evidenceArt-repair_slip-paper)" stroke="#241e17" strokeWidth="1.8" strokeLinejoin="round" />
        <path d="M110 13 L178 13 Q180.5 18 183 13 L248 13 Q254 13 254 19 L255 122 L253 222 Q253 229 246 229 L111 228 Q105 228 105 221 L106 121 L107 19 Q107 13 110 13 Z" fill="url(#paper-fibers)" opacity="0.55" />
        <path d="M111 14 L176 14 M185 14 L246 14" fill="none" stroke="#fff6dc" strokeWidth="1" opacity="0.55" />
        {/* 折痕、旧渍和边角磨毛 */}
        <path d="M105 121 C150 119 208 125 255 121 L255 129 C208 132 150 127 105 128 Z" fill="url(#evidenceArt-repair_slip-fold)" />
        <path d="M106 120 C152 118.4 207 124 254 120.4" fill="none" stroke="#fbf1d8" strokeWidth="0.9" opacity="0.65" />
        <path d="M120 13 C118 60 122 100 119 150 C118 188 122 211 120 228" fill="none" stroke="#725f43" strokeWidth="0.8" opacity="0.16" />
        <ellipse cx="232" cy="205" rx="24" ry="16" fill="#8c6e45" opacity="0.15" />
        <path d="M249 222 C248 212 250 204 254 198 L255 213 Z" fill="#9f8560" opacity="0.5" />
        <g fill="#7b6646" opacity="0.32">
          <circle cx="114" cy="64" r="0.9" /><circle cx="239" cy="84" r="0.8" /><circle cx="140" cy="207" r="0.9" /><circle cx="244" cy="134" r="0.8" /><circle cx="174" cy="30" r="0.8" />
        </g>

        {/* 抬头 */}
        <text x="118" y="26.4" fontFamily="KaiTi, STKaiti, serif" fontSize="8.2" letterSpacing="0.5" fill="#6d5946">No. 0117</text>
        <text x="243" y="26.4" textAnchor="end" fontFamily="KaiTi, STKaiti, serif" fontSize="8.2" letterSpacing="1" fill="#6d5946">旧馆后勤</text>
        <text x="180" y="50" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="23" fontWeight="700" letterSpacing="7" fill="#253332">维修单</text>
        <path d="M115 56.4 L245 55.8 M115 59.6 L245 59" fill="none" stroke="#9e463b" strokeWidth="1.1" opacity="0.85" />
        <text x="180" y="70.4" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="8.8" letterSpacing="1.5" fill="#6b5c48">旧馆 · 后勤维修存根</text>

        {/* 手写栏位 */}
        <g fontFamily="KaiTi, STKaiti, serif" fill="#594f40">
          <text fontFamily="KaiTi, STKaiti, serif" x="118" y="86" fontSize="10.4" letterSpacing="0.8">报修项目</text>
          <text fontFamily="KaiTi, STKaiti, serif" x="118" y="106" fontSize="10.4" letterSpacing="0.8">报修地点</text>
          <text fontFamily="KaiTi, STKaiti, serif" x="118" y="126" fontSize="10.4" letterSpacing="0.8">故障情况</text>
        </g>
        <g fill="none" stroke="#2f3b3b" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" opacity="0.86">
          <path d="M182 86 C186 80 190 82 189 87 C193 81 198 83 198 87 C202 82 207 83 209 87 C213 82 219 83 221 87 C226 82 232 83 235 87 C238 84 241 85 242 86" />
          <path d="M182 106 C185 101 189 103 189 107 C192 102 197 102 198 107 C203 102 208 103 211 107 C215 103 219 104 221 107 C223 104 226 104 228 106" />
          <path d="M180 126 C184 121 188 122 189 127 C193 121 198 123 198 127 C204 122 209 123 212 127 C216 122 222 124 224 127 C228 122 233 124 236 127 C239 124 242 125 243 126" />
          <path d="M122 139 C128 134 133 136 134 140 C139 135 144 137 145 140 C152 135 157 137 160 140 C166 135 173 136 177 140 C183 135 189 137 192 140 C198 136 204 137 208 140 C214 135 221 136 226 139 C230 136 235 137 238 139" opacity="0.72" />
        </g>
        <path d="M118 93.6 L244 93 M118 113.5 L244 113 M118 146 L244 145.4" fill="none" stroke="#6f6653" strokeWidth="0.8" strokeDasharray="1.4 3" opacity="0.75" />

        {/* 付款人：空白，只余一枚认不出的章 */}
        <text x="118" y="160.4" fontFamily="KaiTi, STKaiti, serif" fontSize="12.4" fontWeight="700" letterSpacing="1" fill="#2a3835">付款人</text>
        <path d="M118 164.4 L244 163.6" fill="none" stroke="#46534b" strokeWidth="1.15" />
        <path d="M176 146 L176 170" fill="none" stroke="#786d58" strokeWidth="0.8" opacity="0.55" />

        {/* 红色签名章：像字又不是字 */}
        <g transform="translate(207 173) rotate(-8)">
          <rect x="-22" y="-22" width="44" height="44" rx="2.5" fill="#b84a3c" opacity="0.07" />
          <g fill="none" stroke="#ae4437" strokeLinecap="round" strokeLinejoin="round" opacity="0.88">
            <rect x="-23" y="-23" width="46" height="46" rx="2.4" strokeWidth="2.9" />
            <rect x="-19.2" y="-19.2" width="38.4" height="38.4" rx="1" strokeWidth="0.95" />
            {/* 四枚无法辨认的篆形 */}
            <path d="M-13.6 -12.6 C-8.4 -16.2 -4.6 -10.8 -9.2 -7.2 C-4.2 -7.4 -3 -2.6 -8.4 -1.8 M-14.6 -5.2 L-8.2 -4.6" strokeWidth="2.5" />
            <path d="M3.4 -14.2 C8 -16.4 11.6 -12.6 7.6 -9.6 C12.6 -10.2 14.8 -5.2 9.8 -3.6 M11.4 -16.2 L11.8 -1.2 M4.2 -10.8 L4 -2.4" strokeWidth="2.5" />
            <path d="M-14 2.4 C-8.4 1 -6 5.4 -10 8 C-5.8 9 -5 13.6 -9 15.6 M-14.4 9.6 L-3.6 9.8 M-7.2 1.2 C-6.6 5 -6.8 10 -6 16.6" strokeWidth="2.5" />
            <path d="M4.6 3.8 C9 0.8 14 3.6 11.8 7.8 C10 10.8 5.4 9.4 4.8 6.6 C8 5.6 11 7 12.8 11.2 C8.8 13.2 7 14.2 4.6 16.4 M6.2 14.4 L12.6 15.6" strokeWidth="2.5" />
          </g>
          {/* 印泥缺墨的细孔与飞白 */}
          <g fill="#ecd7ae" opacity="0.85">
            <circle cx="-15.6" cy="-17.2" r="1.1" /><circle cx="10.6" cy="-17.8" r="0.8" /><circle cx="17.4" cy="4.2" r="1.2" />
            <circle cx="-17.4" cy="12.6" r="0.9" /><circle cx="1" cy="17.6" r="0.8" /><circle cx="-1.4" cy="-14.2" r="0.7" /><circle cx="-10.2" cy="17.8" r="0.7" />
            <path d="M-20.6 -11 L-20.2 -6 M-20.6 8 L-20.4 13 M5 -23.2 L10 -23.4 M-13 22.6 L-9 22.8" fill="none" stroke="#ecd7ae" strokeWidth="0.8" />
          </g>
          <path d="M-21.8 18.2 L21.6 16.4" fill="none" stroke="#ae4437" strokeWidth="0.8" opacity="0.3" />
        </g>
        <g fill="#aa4538" opacity="0.35">
          <circle cx="227" cy="154" r="1.6" /><circle cx="233" cy="187" r="1.1" /><circle cx="184" cy="190" r="0.9" />
        </g>

        {/* 纸角铅笔批注 */}
        <g transform="rotate(-5 224 210)">
          <text x="224" y="211" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="13.2" letterSpacing="1.2" fontWeight="700" fill="#4b504c" opacity="0.9">历年同章</text>
          <path d="M204.6 215.4 C216 213.2 232.6 216.2 244 213.8" fill="none" stroke="#4f5450" strokeWidth="1.15" strokeLinecap="round" opacity="0.72" />
          <ellipse cx="225" cy="216.6" rx="19" ry="2.6" fill="#4c5552" opacity="0.12" />
        </g>
        <g fill="#4e5854" opacity="0.4">
          <circle cx="205" cy="221" r="0.6" /><circle cx="247" cy="219" r="0.7" /><circle cx="240" cy="223" r="0.5" />
        </g>
      </g>

      <Vignette />
    </g>
  );
}

/* ───────────────────────── 10 1999 年借阅卡 ───────────────────────── */
function Card1999Art() {
  return (
    <g>
      <defs>
        <linearGradient id="evidenceArt-card_1999-bg" x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#203b40" />
          <stop offset="0.5" stopColor="#10262b" />
          <stop offset="1" stopColor="#071216" />
        </linearGradient>
        <radialGradient id="evidenceArt-card_1999-glow" cx="0.08" cy="0.04" r="0.8">
          <stop offset="0" stopColor="#e6ad5c" stopOpacity="0.34" />
          <stop offset="0.45" stopColor="#b6874d" stopOpacity="0.09" />
          <stop offset="1" stopColor="#b6874d" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="evidenceArt-card_1999-envelope" x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#376176" />
          <stop offset="0.55" stopColor="#254a5e" />
          <stop offset="1" stopColor="#152f40" />
        </linearGradient>
        <linearGradient id="evidenceArt-card_1999-card" x1="0" y1="0" x2="0.95" y2="1">
          <stop offset="0" stopColor="#f3e1ba" />
          <stop offset="0.48" stopColor="#e4cda2" />
          <stop offset="1" stopColor="#c2a576" />
        </linearGradient>
        <linearGradient id="evidenceArt-card_1999-portrait" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8ca6a0" />
          <stop offset="0.55" stopColor="#5c8181" />
          <stop offset="1" stopColor="#315258" />
        </linearGradient>
        <linearGradient id="evidenceArt-card_1999-cord" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c37360" />
          <stop offset="0.5" stopColor="#8e4036" />
          <stop offset="1" stopColor="#5b2826" />
        </linearGradient>
        <pattern id="evidenceArt-card_1999-dots" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(22)">
          <circle cx="1" cy="1" r="0.6" fill="#e8ddc1" opacity="0.4" />
        </pattern>
        <clipPath id="evidenceArt-card_1999-portraitClip">
          <rect x="56" y="71" width="64" height="80" />
        </clipPath>
      </defs>

      <rect width="360" height="240" fill="url(#evidenceArt-card_1999-bg)" />
      <rect width="360" height="240" fill="url(#evidenceArt-card_1999-glow)" />
      <g fill="none" stroke="#8cb6b1" strokeLinecap="round" opacity="0.12">
        <path d="M0 30 C60 22 108 34 166 24 M214 228 C270 218 310 226 360 216" strokeWidth="1.8" />
        <path d="M16 204 C28 190 24 174 34 160 M340 64 C332 80 342 94 336 110" strokeWidth="1.2" />
      </g>

      {/* 旧信封垫在卡片下面 */}
      <g transform="rotate(6.5 188 168)">
        <rect x="56" y="112" width="264" height="128" rx="3" fill="#030c0f" opacity="0.5" />
        <rect x="52" y="106" width="264" height="128" rx="3" fill="url(#evidenceArt-card_1999-envelope)" stroke="#091a23" strokeWidth="2.4" />
        <rect x="52" y="106" width="264" height="128" rx="3" fill="url(#paper-fibers)" opacity="0.34" />
        <path d="M58 110 L184 188 L310 107" fill="none" stroke="#7ba0a8" strokeWidth="1.3" opacity="0.38" />
        <path d="M58 112 L184 190 L310 109" fill="none" stroke="#071922" strokeWidth="1.1" opacity="0.5" />
        <path d="M58 232 L144 174 M310 232 L226 174" fill="none" stroke="#7ba0a8" strokeWidth="1.1" opacity="0.22" />
        <path d="M53 108 C112 105 192 106 244 106.4" fill="none" stroke="#b5d1d1" strokeWidth="1" opacity="0.35" />
        <g fill="#0a1d28" opacity="0.35"><ellipse cx="300" cy="216" rx="20" ry="9" /><ellipse cx="78" cy="220" rx="14" ry="6" /></g>
      </g>

      <g transform="rotate(-3.4 180 120)">
        {/* 卡片厚边与投影 */}
        <rect x="43" y="42" width="280" height="168" rx="9" fill="#02090b" opacity="0.58" />
        <rect x="40" y="39" width="280" height="168" rx="8.5" fill="#8e7958" />
        <rect x="40" y="36" width="280" height="168" rx="8.5" fill="url(#evidenceArt-card_1999-card)" stroke="#1d1b15" strokeWidth="2.4" />
        <rect x="40" y="36" width="280" height="168" rx="8.5" fill="url(#paper-fibers)" opacity="0.55" />

        {/* 装饰双线框与角花 */}
        <rect x="47" y="43" width="266" height="154" rx="5" fill="none" stroke="#8b6c48" strokeWidth="0.95" opacity="0.62" />
        <rect x="50.4" y="46.4" width="259.2" height="147.2" rx="3.4" fill="none" stroke="#9e4b3d" strokeWidth="0.65" opacity="0.5" />
        <g fill="none" stroke="#9b7a50" strokeWidth="0.9" opacity="0.55" strokeLinecap="round">
          <path d="M54 58 C54 52 58 50 62 51 C59 52 58 54 59 56 C60 58 62 57 61 55 M297 186 C302 185 304 188 303 191" />
          <path d="M180 46.5 l3 -2.6 l3 2.6 l-3 2.4 Z M306 45.5 l2 1.6 l-2 1.6 l-2 -1.6 Z" />
        </g>

        {/* 抬头 */}
        <text x="131" y="61" fontFamily="KaiTi, STKaiti, serif" fontSize="15.5" fontWeight="700" letterSpacing="2" fill="#253333">旧馆图书借阅卡</text>
        <text x="305" y="58.6" textAnchor="end" fontFamily="KaiTi, STKaiti, serif" fontSize="7.8" letterSpacing="0.5" fill="#6e5b45">No. 0271</text>
        <path d="M131 66 L306 65.4" fill="none" stroke="#5a5949" strokeWidth="0.9" opacity="0.7" />
        <path d="M131 68.4 L306 67.8" fill="none" stroke="#5a5949" strokeWidth="0.5" opacity="0.5" />

        {/* 小像：唯一留下的一张脸 */}
        <rect x="56" y="71" width="64" height="80" fill="url(#evidenceArt-card_1999-portrait)" />
        <g clipPath="url(#evidenceArt-card_1999-portraitClip)">
          <rect x="56" y="71" width="64" height="80" fill="url(#evidenceArt-card_1999-dots)" opacity="0.45" />
          <circle cx="102" cy="86" r="26" fill="#dbe3cf" opacity="0.16" />
          {/* 肩膀与衣领 */}
          <path d="M54 152 C55 138 64 130 79 127 L99 127 C113 130 121 138 122 152 Z" fill="#1b3038" stroke="#0d1b20" strokeWidth="1" />
          <path d="M75 130 C80 134 87 135 91 134 M100 130 C99 134 96 136 92 135" fill="none" stroke="#567272" strokeWidth="0.9" opacity="0.6" />
          <path d="M82 126 L90 135 L97 126 L94 123.6 L90 128.6 L86 123.6 Z" fill="#ded3b7" />
          <path d="M90 128.6 L91 135.6" fill="none" stroke="#82908a" strokeWidth="0.7" />
          {/* 颈与下颌阴影 */}
          <path d="M82 112 L82 127 Q89 132 96 127 L96 112 Z" fill="#c6a884" />
          <path d="M82 113 Q89 121 96 113 L96 120 Q89 125 82 120 Z" fill="#94795d" opacity="0.62" />
          {/* 后发与鬓角 */}
          <path d="M73 97 C70 82 78 72 90 72 C103 71 109 82 107 98 L105.6 112 C104 120 99 123 96 118 L82 118 C76 115 73.6 105 73 97 Z" fill="#14262b" />
          {/* 脸 */}
          <path d="M80 86 C77.4 93 78.2 102 82 108 C85.4 113 91.4 115 95.6 110.4 C100.6 105 102.4 96 100.4 88.4 C96.4 80 85 79.4 80 86 Z" fill="#d8be99" />
          <path d="M80.4 88 C78.4 95 79.6 103 84 108.4 C82.2 103 82.4 95 84.8 89.2 Z" fill="#a5896b" opacity="0.58" />
          <ellipse cx="93" cy="99" rx="4.2" ry="5.6" fill="#f0dab6" opacity="0.28" />
          {/* 刘海与两侧发梢 */}
          <path d="M74 95 C73 82 82 73 93 74 C102 75 106.6 82 105.6 93 C102.4 85.6 97.4 82.2 91 83.4 C85.4 84.2 82 88.4 80 95.6 C79 100.4 78.8 105 81.6 111.6 C76.6 107.4 74.4 101.4 74 95 Z" fill="#14262b" />
          <path d="M104 90 C108 99 107.4 110 102.8 118.4 C102.4 113 104.4 105 102 97.4 Z" fill="#14262b" />
          <path d="M80 82 C84 76 93 73.8 99.6 77.8" fill="none" stroke="#5e7d7c" strokeWidth="1.1" opacity="0.55" strokeLinecap="round" />
          <path d="M76.4 102 C76.4 107 79 112 82 115" fill="none" stroke="#3e5e62" strokeWidth="0.8" opacity="0.5" strokeLinecap="round" />
          {/* 五官：只用几笔 */}
          <g fill="none" strokeLinecap="round">
            <path d="M85.8 91.6 C88 90.4 91 90.4 93 91.4 M97.6 91 C99.2 90.2 101.2 90.4 102.6 91.4" stroke="#46372e" strokeWidth="0.9" opacity="0.72" />
            <path d="M86.4 96.2 C88 95.2 90.4 95.2 92 96.2" stroke="#252b2a" strokeWidth="1.15" />
            <path d="M97.8 96 C99.2 95.2 101.2 95.2 102.6 96" stroke="#252b2a" strokeWidth="1.05" />
            <path d="M95.2 97.6 C94.6 100 94 102.2 93.6 104 C94.2 104.8 95.2 105 96.2 104.6" stroke="#937556" strokeWidth="0.8" opacity="0.8" />
            <path d="M88.4 107.4 C90.4 108.4 92.8 108.6 95.2 107.4" stroke="#8b5146" strokeWidth="1.15" />
            <path d="M90.2 109.6 C91.4 110 92.8 110 94.2 109.4" stroke="#9a7a5b" strokeWidth="0.7" opacity="0.7" />
          </g>
          <ellipse cx="86" cy="102" rx="2.4" ry="1.6" fill="#bd8170" opacity="0.22" />
          <ellipse cx="100" cy="101.4" rx="2" ry="1.4" fill="#bd8170" opacity="0.2" />
          {/* 相片褪色的雾面与边角压暗 */}
          <rect x="56" y="71" width="64" height="80" fill="url(#hatch-lines)" opacity="0.3" />
          <path d="M56 71 L78 71 L56 96 Z" fill="#e1d9bd" opacity="0.12" />
          <path d="M56 71 H120 V77 H56 Z" fill="#0b1b20" opacity="0.25" />
          <path d="M56 145 H120 V151 H56 Z" fill="#07171c" opacity="0.28" />
        </g>
        <rect x="56" y="71" width="64" height="80" fill="none" stroke="#25241d" strokeWidth="1.8" />
        <path d="M57.4 72.4 L118.6 72.4" fill="none" stroke="#f4e9cf" strokeWidth="0.8" opacity="0.4" />
        {/* 相角 */}
        {[
          "M56 71 L69 71 L56 84 Z", "M120 71 L107 71 L120 84 Z", "M56 151 L69 151 L56 138 Z", "M120 151 L107 151 L120 138 Z",
        ].map((d) => (
          <path key={d} d={d} fill="#b49a70" stroke="#5c4a32" strokeWidth="0.7" opacity="0.95" />
        ))}
        {/* 骑缝小圆章 */}
        <g transform="translate(113 143) rotate(-14)" opacity="0.72">
          <circle r="10.4" fill="none" stroke="#a3463b" strokeWidth="1.5" />
          <circle r="7.4" fill="none" stroke="#a3463b" strokeWidth="0.6" />
          <path d="M0 -4.4 L1.3 -1.4 L4.4 -1.2 L2 1 L2.8 3.8 L0 2 L-2.8 3.8 L-2 1 L-4.4 -1.2 L-1.3 -1.4 Z" fill="#a3463b" />
        </g>

        {/* 信息栏 */}
        <g fontFamily="KaiTi, STKaiti, serif" fill="#735f48" fontSize="9.6" letterSpacing="1.5">
          <text fontFamily="KaiTi, STKaiti, serif" x="133" y="84">姓名</text>
          <text fontFamily="KaiTi, STKaiti, serif" x="133" y="108">院系</text>
          <text fontFamily="KaiTi, STKaiti, serif" x="133" y="132">学号</text>
          <text fontFamily="KaiTi, STKaiti, serif" x="133" y="154">有效期至</text>
        </g>
        <text x="178" y="88.6" fontFamily="KaiTi, STKaiti, serif" fontSize="20.5" fontWeight="700" letterSpacing="4" fill="#1e2d2e" transform="rotate(-1.6 178 88)">林晚</text>
        <text x="178" y="111" fontFamily="KaiTi, STKaiti, serif" fontSize="14.4" letterSpacing="1.4" fill="#253637">中文系</text>
        <text x="178" y="135" fontFamily="KaiTi, STKaiti, serif" fontSize="19" fontWeight="700" letterSpacing="2.2" fill="#192b2d">970114</text>
        <text x="180" y="155.4" fontFamily="KaiTi, STKaiti, serif" fontSize="13" letterSpacing="0.8" fill="#253637">2000 年 7 月</text>
        <g fill="none" stroke="#88765b" strokeWidth="0.8" strokeDasharray="1.2 2.8" opacity="0.62">
          <path d="M132 94.4 L304 93.4" /><path d="M132 117 L304 116" /><path d="M132 140.4 L304 139.4" /><path d="M132 162 L270 161.2" />
        </g>

        {/* 备注栏：干干净净 */}
        <text x="56" y="176" fontFamily="KaiTi, STKaiti, serif" fontSize="9.2" letterSpacing="1.4" fill="#735f48">备注</text>
        <g fill="none" stroke="#998765" strokeWidth="0.8" opacity="0.6">
          <path d="M89 178 L267 177.2" strokeDasharray="1.2 2.8" />
          <path d="M56.6 190.2 L267 189.4" strokeDasharray="1.2 2.8" />
        </g>

        {/* 右下角的馆藏红章 */}
        <g transform="translate(284 174) rotate(-10)" opacity="0.82">
          <circle r="19.2" fill="#a94c3e" opacity="0.06" />
          <circle r="19" fill="none" stroke="#a64a3d" strokeWidth="2.2" />
          <circle r="15.8" fill="none" stroke="#a64a3d" strokeWidth="0.8" />
          <path d="M0 -8.4 L2.5 -2.8 L8.6 -2.4 L3.8 1.4 L5.2 7.2 L0 3.8 L-5.2 7.2 L-3.8 1.4 L-8.6 -2.4 L-2.5 -2.8 Z" fill="#a64a3d" />
          <g fill="none" stroke="#a64a3d" strokeWidth="1.1" opacity="0.75" strokeLinecap="round">
            <path d="M-10.2 -9.4 C-6.4 -13.4 -2.4 -14.4 0.4 -14.6 M5.4 -14 C9 -12.4 11.8 -9 13 -6 M9.4 9.6 C6 12.8 2 14.4 -2 14.2 M-11.4 6.6 C-9.8 10 -7 12.4 -4 13.6" />
          </g>
          <g fill="#e9d5ae" opacity="0.8"><circle cx="-7.4" cy="-6.8" r="0.8" /><circle cx="7.6" cy="9.2" r="0.9" /><circle cx="12" cy="-9.6" r="0.6" /></g>
        </g>

        {/* 穿在左上角孔里的一截红线 */}
        <path d="M53 49 C44 39 35 42 29 33 C23 24 14 27 6 15" fill="none" stroke="#3a1c1b" strokeWidth="4.2" strokeLinecap="round" opacity="0.5" transform="translate(1.4 2.2)" />
        <path d="M53 49 C44 39 35 42 29 33 C23 24 14 27 6 15" fill="none" stroke="url(#evidenceArt-card_1999-cord)" strokeWidth="3.4" strokeLinecap="round" />
        <path d="M52 47.4 C44 38.8 35.8 41.8 30 33 C25 26 18 26.8 11 19.6" fill="none" stroke="#e1a08a" strokeWidth="0.9" strokeLinecap="round" opacity="0.55" />
        <path d="M56 50 C63 51 68 48 72 43" fill="none" stroke="#4b2220" strokeWidth="3.2" strokeLinecap="round" opacity="0.5" transform="translate(1.2 1.8)" />
        <path d="M56 50 C63 51 68 48 72 43" fill="none" stroke="#8b3f35" strokeWidth="2.8" strokeLinecap="round" />
        <ellipse cx="55.4" cy="50.8" rx="3.5" ry="3.1" fill="#8b3f35" stroke="#421d1c" strokeWidth="1" />
        <ellipse cx="54.8" cy="49.8" rx="1.2" ry="0.8" fill="#df9b86" opacity="0.6" />
        <circle cx="54.4" cy="50.6" r="1.8" fill="#111e20" />

        {/* 纸边的高光与磨角 */}
        <path d="M47 38.4 C84 35.4 150 36 206 35.8" fill="none" stroke="#fff5da" strokeWidth="1.1" opacity="0.5" />
        <path d="M318 162 C318 176 318 188 316 199" fill="none" stroke="#fff1cf" strokeWidth="0.9" opacity="0.28" />
        <path d="M44 197 C50 201 58 202 66 202" fill="none" stroke="#7a6649" strokeWidth="1.5" opacity="0.35" />
        <g fill="#7f6a4b" opacity="0.32">
          <circle cx="306" cy="188" r="1" /><circle cx="72" cy="42.6" r="0.7" /><circle cx="314" cy="62" r="0.8" /><circle cx="46" cy="142" r="0.7" />
        </g>
      </g>

      <Vignette />
    </g>
  );
}

/* ───────────────────────── 11 周有德值班日志 ───────────────────────── */
function DutyLogArt() {
  return (
    <g>
      <defs>
        <linearGradient id="evidenceArt-duty_log-bg" x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#56442d" />
          <stop offset="0.38" stopColor="#2d342d" />
          <stop offset="1" stopColor="#0b181b" />
        </linearGradient>
        <radialGradient id="evidenceArt-duty_log-glow" cx="0.06" cy="0.0" r="0.8">
          <stop offset="0" stopColor="#ffd58a" stopOpacity="0.5" />
          <stop offset="0.38" stopColor="#df9f54" stopOpacity="0.17" />
          <stop offset="0.75" stopColor="#a76e3e" stopOpacity="0.03" />
          <stop offset="1" stopColor="#a76e3e" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="evidenceArt-duty_log-leather" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5b3528" />
          <stop offset="0.5" stopColor="#38211c" />
          <stop offset="1" stopColor="#1b1111" />
        </linearGradient>
        <linearGradient id="evidenceArt-duty_log-pageL" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f1dfb7" />
          <stop offset="0.45" stopColor="#e7d2a8" />
          <stop offset="0.82" stopColor="#cfb58a" />
          <stop offset="1" stopColor="#a98d64" />
        </linearGradient>
        <linearGradient id="evidenceArt-duty_log-pageR" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#a38760" />
          <stop offset="0.14" stopColor="#c9ad81" />
          <stop offset="0.48" stopColor="#ead6ad" />
          <stop offset="0.86" stopColor="#f0dcb3" />
          <stop offset="1" stopColor="#d6bd92" />
        </linearGradient>
        <linearGradient id="evidenceArt-duty_log-topshade" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff2cd" stopOpacity="0.34" />
          <stop offset="0.25" stopColor="#fff2cd" stopOpacity="0" />
          <stop offset="0.84" stopColor="#4d3a25" stopOpacity="0" />
          <stop offset="1" stopColor="#4d3a25" stopOpacity="0.24" />
        </linearGradient>
        <linearGradient id="evidenceArt-duty_log-gutter" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#1e1711" stopOpacity="0" />
          <stop offset="0.45" stopColor="#1e1711" stopOpacity="0.36" />
          <stop offset="0.55" stopColor="#1e1711" stopOpacity="0.4" />
          <stop offset="1" stopColor="#1e1711" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="360" height="240" fill="url(#evidenceArt-duty_log-bg)" />
      <rect width="360" height="240" fill="url(#evidenceArt-duty_log-glow)" />
      {/* 值班室木桌：暖灯从左上方压下来 */}
      <g fill="none" strokeLinecap="round" opacity="0.18">
        <path d="M0 48 C58 40 96 56 164 44 C228 34 286 46 360 34" stroke="#f0c680" strokeWidth="2" />
        <path d="M0 58 C64 50 112 64 176 54" stroke="#f0c680" strokeWidth="1.1" />
        <path d="M0 214 C54 204 96 222 158 210 C230 196 294 208 360 198" stroke="#f0c680" strokeWidth="1.6" />
        <path d="M22 228 C80 218 124 234 184 222" stroke="#071315" strokeWidth="2.6" />
        <path d="M264 234 C298 224 330 230 360 222" stroke="#e2af70" strokeWidth="1.1" />
      </g>
      <g fill="none" opacity="0.3">
        <ellipse cx="34" cy="210" rx="21" ry="7.4" stroke="#1a1b16" strokeWidth="2.2" />
        <ellipse cx="34" cy="210" rx="16" ry="5.1" stroke="#8a6845" strokeWidth="1.1" />
        <path d="M334 28 C342 20 352 22 360 16" stroke="#8cb6b1" strokeWidth="1.1" opacity="0.5" />
      </g>
      <g fill="#e6b77a" opacity="0.2">
        <ellipse cx="44" cy="70" rx="3" ry="2" /><ellipse cx="18" cy="150" rx="2.2" ry="1.4" /><ellipse cx="330" cy="228" rx="2.5" ry="1.5" />
      </g>

      <g transform="rotate(-1.8 180 122)">
        {/* 硬皮封面与投影 */}
        <path d="M20 35 C86 24 272 26 338 34 C343 92 346 160 344 214 C344 221 339 225 332 226 L188 231 L24 225 C18 223 15 218 16 212 C14 154 16 92 20 35 Z" transform="translate(5 8)" fill="#02090b" opacity="0.58" />
        <path d="M20 35 C86 24 272 26 338 34 C343 92 346 160 344 214 C344 221 339 225 332 226 L188 231 L24 225 C18 223 15 218 16 212 C14 154 16 92 20 35 Z" fill="url(#evidenceArt-duty_log-leather)" stroke="#130c0b" strokeWidth="3" strokeLinejoin="round" />
        {/* 皮面的磨痕、压线和烫金细线 */}
        <path d="M25 40 C88 31 268 32 333 39" fill="none" stroke="#c18a5d" strokeWidth="1.2" opacity="0.4" />
        <path d="M22 214 C84 222 128 226 188 226 C250 224 294 219 340 214" fill="none" stroke="#8d5e42" strokeWidth="1.1" opacity="0.35" />
        <path d="M24 39 C86 29 272 31 333 38 M22 219 C84 225 128 228 188 228 C250 226 294 221 338 217" fill="none" stroke="#cfa265" strokeWidth="0.8" opacity="0.3" strokeDasharray="3.2 2.4" />
        <g fill="none" stroke="#b77f58" strokeLinecap="round" opacity="0.28">
          <path d="M24 44 C28 44 32 45 38 43 M326 205 C332 206 336 210 337 216 M190 228 C206 226 222 227 234 225" strokeWidth="1.2" />
          <path d="M19 160 C20 170 20 184 21 196 M339 60 C340 80 342 96 342 114" strokeWidth="0.9" />
        </g>
        <g fill="#c79a64" opacity="0.3"><ellipse cx="28" cy="40" rx="6" ry="3" /><ellipse cx="331" cy="213" rx="6" ry="3.4" /></g>
        <path d="M22 38 C80 28 264 29 332 37" fill="none" stroke="#e9b87d" strokeWidth="1" opacity="0.28" />

        {/* 书页侧面：页叠的厚度 */}
        <path d="M30 211 C84 207 130 210 179 213 C228 207 284 207 331 210 L334 218 C288 214 234 215 183 220 C130 218 78 218 26 222 Z" fill="#b89f76" stroke="#4b3928" strokeWidth="1.2" />
        <g fill="none" stroke="#6e5a40" strokeWidth="0.65" opacity="0.65">
          <path d="M31 214 C86 210 130 213 179 216 C228 210 282 210 331 213" /><path d="M29 217 C86 214 130 216 180 218.6 C228 214 282 213 333 215.6" />
        </g>
        <path d="M30 212.4 C86 208.4 130 211.4 179 214.4" fill="none" stroke="#fff0cb" strokeWidth="0.8" opacity="0.4" />

        {/* 摊开的左右两页 */}
        <path d="M35 35 C74 29 130 34 174 43 L178 212 C132 207 80 210 34 215 C38 154 36 94 35 35 Z" fill="url(#evidenceArt-duty_log-pageL)" stroke="#4b3c2c" strokeWidth="1.25" />
        <path d="M180 43 C224 33 280 27 329 33 C331 94 335 152 331 211 C284 207 230 209 182 213 Z" fill="url(#evidenceArt-duty_log-pageR)" stroke="#4b3c2c" strokeWidth="1.25" />
        <path d="M35 35 C74 29 130 34 174 43 L178 212 C132 207 80 210 34 215 Z" fill="url(#paper-fibers)" opacity="0.5" />
        <path d="M180 43 C224 33 280 27 329 33 C331 94 335 152 331 211 C284 207 230 209 182 213 Z" fill="url(#paper-fibers)" opacity="0.5" />
        <path d="M35 35 C74 29 130 34 174 43 L178 212 C132 207 80 210 34 215 Z" fill="url(#evidenceArt-duty_log-topshade)" />
        <path d="M180 43 C224 33 280 27 329 33 C331 94 335 152 331 211 C284 207 230 209 182 213 Z" fill="url(#evidenceArt-duty_log-topshade)" />
        {/* 书脊中缝的阴影 */}
        <path d="M171 41 L184 41 L190 214 L175 214 Z" fill="url(#evidenceArt-duty_log-gutter)" />
        <path d="M173.4 42 C176 90 176.6 156 178.6 212" fill="none" stroke="#3d2d1f" strokeWidth="2" opacity="0.78" />
        <path d="M180.4 43 C181.6 92 184.4 158 183.4 211" fill="none" stroke="#5c4630" strokeWidth="1.3" opacity="0.6" />
        <path d="M170.8 44 C174 94 173.6 156 176.2 210" fill="none" stroke="#fff0cb" strokeWidth="0.9" opacity="0.32" />
        <path d="M181.6 47 C184.8 96 186 156 185.8 207" fill="none" stroke="#fff1cc" strokeWidth="0.8" opacity="0.3" />

        {/* 左页：日期、值班人、雨 */}
        <text x="105" y="58" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="11.6" fontWeight="700" letterSpacing="3.2" fill="#65513c">值班日志</text>
        <path d="M51 64.4 C82 63.4 124 64.6 159 63.6" fill="none" stroke="#6f5a42" strokeWidth="0.85" opacity="0.8" />
        <path d="M51 67.4 C82 66.4 124 67.6 159 66.6" fill="none" stroke="#6f5a42" strokeWidth="0.5" opacity="0.55" />
        <text x="53.6" y="88.4" fontFamily="KaiTi, STKaiti, serif" fontSize="15.6" letterSpacing="0.8" fill="#253536" transform="rotate(-1.6 54 88)">1999.11.07</text>
        <path d="M53.4 92.6 C76 90.4 106 94 145 90.8" fill="none" stroke="#2e3c3a" strokeWidth="1" opacity="0.6" strokeLinecap="round" />
        <text x="53.6" y="108" fontFamily="KaiTi, STKaiti, serif" fontSize="10.2" letterSpacing="0.6" fill="#655440">值班人：</text>
        <text x="100" y="112.4" fontFamily="KaiTi, STKaiti, serif" fontSize="19.4" fontWeight="700" letterSpacing="1.8" fill="#1b2b2d" transform="rotate(-1.8 100 112)">周有德</text>
        <path d="M100 116.6 C117 114.2 138 118.4 163 114.8" fill="none" stroke="#263637" strokeWidth="1.05" opacity="0.62" strokeLinecap="round" />
        <g fill="none" stroke="#8a7253" strokeWidth="0.75" opacity="0.6" strokeLinecap="round">
          <path d="M48 127.4 C88 126.4 128 128.4 164 125.4" /><path d="M47 144 C86 143 124 145 164 142.4" />
          <path d="M46 161 C84 160 124 162 162 159.4" /><path d="M46 178 C88 177 128 179 163 176.4" />
          <path d="M46 195 C86 194 128 196 164 193.4" />
        </g>
        <text x="54.6" y="139.4" fontFamily="KaiTi, STKaiti, serif" fontSize="12.4" fill="#35403c" transform="rotate(-1.2 54 139)">天气　雨</text>
        <g fill="none" opacity="0.2">
          <ellipse cx="104" cy="179" rx="23" ry="8.4" stroke="#725333" strokeWidth="2.4" transform="rotate(-4 104 179)" />
          <ellipse cx="104" cy="179" rx="18" ry="6" stroke="#87653f" strokeWidth="0.9" transform="rotate(-4 104 179)" />
        </g>
        <text x="105" y="205" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="8.2" letterSpacing="1.2" fill="#715d45">— 17 —</text>
        <g fill="#8c6d48" opacity="0.3">
          <circle cx="43" cy="76" r="1" /><circle cx="158" cy="190" r="0.9" /><circle cx="72" cy="202" r="0.8" /><circle cx="154" cy="48" r="0.7" />
        </g>

        {/* 右页：只有 21:30 那一格写了字 */}
        <text x="195" y="59" fontFamily="KaiTi, STKaiti, serif" fontSize="9.4" letterSpacing="1.4" fill="#5e4e3b">时间</text>
        <text x="236" y="59" fontFamily="KaiTi, STKaiti, serif" fontSize="9.4" letterSpacing="1.4" fill="#5e4e3b">巡视情况</text>
        <g fill="none" stroke="#6d5941" strokeLinecap="round">
          <path d="M191 64.8 C234 64 280 65 321 63.4" strokeWidth="0.95" opacity="0.82" />
          <path d="M230 66 L231 187" strokeWidth="0.8" opacity="0.5" />
          <path d="M191 86.4 C232 85.6 276 87 320 84.8" strokeWidth="0.8" opacity="0.62" />
          <path d="M191 122.4 C234 121.6 278 123 322 120.6" strokeWidth="0.8" opacity="0.62" />
          <path d="M192 143.4 C236 142.4 278 144.2 322 142" strokeWidth="0.75" opacity="0.55" />
          <path d="M192 164.4 C236 163.4 278 165.2 322 163" strokeWidth="0.75" opacity="0.55" />
          <path d="M192 185.4 C238 184.4 282 186.2 322 184" strokeWidth="0.75" opacity="0.55" />
        </g>
        {/* 21:30 行的暖光 */}
        <path d="M191.6 87.4 C234 86.6 278 88 321 85.8 L321 120.2 C278 122.4 234 121 191.6 121.8 Z" fill="#ffe9b2" opacity="0.2" />
        <path d="M191.6 87.6 C220 87 250 87.6 274 87" fill="none" stroke="#fff6d7" strokeWidth="0.9" opacity="0.45" />
        <text x="194" y="80.6" fontFamily="KaiTi, STKaiti, serif" fontSize="12" fill="#3d4842">21:00</text>
        <text x="234.4" y="80.2" fontFamily="KaiTi, STKaiti, serif" fontSize="12" fill="#33403b" transform="rotate(-1 234 80)">巡视正常。</text>
        <text x="194" y="108.2" fontFamily="KaiTi, STKaiti, serif" fontSize="14.2" fontWeight="700" fill="#172729" letterSpacing="0.2" transform="rotate(-1.6 194 108)">21:30</text>
        <text x="234.4" y="101.6" fontFamily="KaiTi, STKaiti, serif" fontSize="12.9" fill="#1b2c2e" transform="rotate(-1.2 234 101)">胸口发闷，</text>
        <text x="234" y="117.2" fontFamily="KaiTi, STKaiti, serif" fontSize="12.1" fill="#1b2c2e" transform="rotate(-1.2 234 117)">先去躺一会儿。</text>
        <path d="M195 113.4 C202 112 211 113 219 112.2" fill="none" stroke="#263837" strokeWidth="0.9" opacity="0.5" strokeLinecap="round" />
        <g fontFamily="KaiTi, STKaiti, serif" fontSize="11.4" fill="#706552" opacity="0.86">
          <text fontFamily="KaiTi, STKaiti, serif" x="194" y="137.4">00:00</text><text fontFamily="KaiTi, STKaiti, serif" x="194" y="158.4">02:00</text><text fontFamily="KaiTi, STKaiti, serif" x="194" y="179.4">05:00</text>
        </g>
        <text x="257" y="199" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="8.2" letterSpacing="1.2" fill="#715d45">— 18 —</text>
        <g fill="#8a6c49" opacity="0.28">
          <circle cx="315" cy="70" r="0.9" /><circle cx="319" cy="194" r="1.1" /><circle cx="241" cy="178" r="0.7" /><circle cx="313" cy="150" r="0.7" />
        </g>

        {/* 垂出书脊的红褐布带 */}
        <path d="M177 208 C176 218 174 226 172 236 L180 232.6 L188 236 C188 226 186 217 184.6 209 Z" fill="#8d3a31" stroke="#3a1917" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M179.4 211 C179 220 178.4 225 178 229" fill="none" stroke="#d38870" strokeWidth="0.9" opacity="0.6" />
        <path d="M174.2 232.6 L172 236 L180 232.6 L184 234.4" fill="none" stroke="#5b2925" strokeWidth="0.8" />
      </g>

      <Vignette />
    </g>
  );
}

/* ───────────────────────── 12 林晚的录音 ───────────────────────── */
function MoldCluster({ x, y, s, rot = 0 }: { x: number; y: number; s: number; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <circle cx="0" cy="0" r="15" fill="#a9c4b3" opacity="0.16" />
      <circle cx="7" cy="5" r="10" fill="#8eb2a4" opacity="0.17" />
      <circle cx="-8" cy="4" r="7" fill="#bdd3c1" opacity="0.13" />
      <g fill="#6f9888" opacity="0.72">
        <circle cx="0" cy="0" r="2.9" /><circle cx="6.2" cy="-3.2" r="1.9" /><circle cx="-6.4" cy="2.4" r="2.2" />
        <circle cx="4.2" cy="6.6" r="1.4" /><circle cx="-3.4" cy="-6" r="1.2" />
      </g>
      <g fill="#b7cdb8" opacity="0.8">
        <circle cx="1.4" cy="-1.6" r="1.4" /><circle cx="7.2" cy="-4.6" r="0.9" /><circle cx="-5.4" cy="1" r="0.9" />
        <circle cx="-8.6" cy="5.4" r="0.7" /><circle cx="11" cy="3.4" r="0.8" /><circle cx="-1.8" cy="7.4" r="0.7" /><circle cx="-10.4" cy="-2.6" r="0.6" />
        <circle cx="12.4" cy="-5.6" r="0.6" /><circle cx="-3.4" cy="11.2" r="0.5" /><circle cx="2.6" cy="11.8" r="0.6" />
      </g>
      <g fill="#365f62" opacity="0.6">
        <circle cx="-1.6" cy="2" r="0.9" /><circle cx="5" cy="-2" r="0.7" /><circle cx="7.8" cy="6" r="0.6" /><circle cx="-7" cy="-3.2" r="0.6" />
      </g>
    </g>
  );
}

function LinTapeArt() {
  const drops: [number, number, number, number][] = [
    [31, 48, 5.2, 3.4], [24, 128, 3.6, 2.4], [49, 218, 4.6, 3], [104, 229, 2.8, 1.8],
    [333, 35, 5, 3.3], [341, 116, 4.4, 2.8], [322, 211, 5.4, 3.4], [272, 229, 3.2, 2],
    [183, 226, 3.8, 2.4], [17, 84, 2.6, 1.8], [349, 164, 2.8, 1.9], [134, 232, 2.4, 1.5],
    [72, 22, 2.6, 1.7], [228, 12, 2.2, 1.4], [303, 224, 2.1, 1.4],
  ];
  return (
    <g>
      <defs>
        <linearGradient id="evidenceArt-lin_tape-bg" x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#214248" />
          <stop offset="0.48" stopColor="#112a31" />
          <stop offset="1" stopColor="#07151a" />
        </linearGradient>
        <radialGradient id="evidenceArt-lin_tape-glow" cx="0.08" cy="0.02" r="0.8">
          <stop offset="0" stopColor="#f3c272" stopOpacity="0.38" />
          <stop offset="0.42" stopColor="#c99558" stopOpacity="0.11" />
          <stop offset="1" stopColor="#c99558" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="evidenceArt-lin_tape-shell" x1="0" y1="0" x2="0.85" y2="1">
          <stop offset="0" stopColor="#5c5143" />
          <stop offset="0.35" stopColor="#3e3a34" />
          <stop offset="0.75" stopColor="#202c2c" />
          <stop offset="1" stopColor="#0e1c20" />
        </linearGradient>
        <linearGradient id="evidenceArt-lin_tape-label" x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#eddaaf" />
          <stop offset="0.55" stopColor="#d7be90" />
          <stop offset="1" stopColor="#a8906b" />
        </linearGradient>
        <radialGradient id="evidenceArt-lin_tape-tapepack" cx="0.36" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#9b6a49" />
          <stop offset="0.42" stopColor="#5f3a29" />
          <stop offset="0.82" stopColor="#342018" />
          <stop offset="1" stopColor="#1c1211" />
        </radialGradient>
        <linearGradient id="evidenceArt-lin_tape-hub" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ede7cf" />
          <stop offset="0.55" stopColor="#bcc0aa" />
          <stop offset="1" stopColor="#7d8f88" />
        </linearGradient>
        <linearGradient id="evidenceArt-lin_tape-window" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#243638" />
          <stop offset="1" stopColor="#0a171a" />
        </linearGradient>
        <radialGradient id="evidenceArt-lin_tape-mold" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#bdd3c1" stopOpacity="0.34" />
          <stop offset="1" stopColor="#bdd3c1" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="360" height="240" fill="url(#evidenceArt-lin_tape-bg)" />
      <rect width="360" height="240" fill="url(#evidenceArt-lin_tape-glow)" />
      <g fill="none" stroke="#8cb6b1" strokeLinecap="round" opacity="0.13">
        <path d="M0 28 C50 20 88 32 132 24 M240 232 C284 222 322 228 360 220" strokeWidth="1.7" />
        <ellipse cx="48" cy="216" rx="34" ry="12" strokeWidth="1.1" />
        <ellipse cx="326" cy="207" rx="25" ry="9" strokeWidth="1" />
      </g>
      {/* 雨水打湿的桌面：水珠与反光 */}
      {drops.map(([x, y, rx, ry]) => (
        <g key={`${x}-${y}`}>
          <ellipse cx={x + 0.8} cy={y + 1.6} rx={rx} ry={ry} fill="#030c0f" opacity="0.5" />
          <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#1c3e46" opacity="0.82" />
          <path d={`M${x - rx * 0.62} ${y - ry * 0.1} C${x - rx * 0.56} ${y - ry * 0.72} ${x - rx * 0.02} ${y - ry * 0.9} ${x + rx * 0.3} ${y - ry * 0.62}`} fill="none" stroke="#b9d8d2" strokeWidth={Math.max(0.7, rx * 0.2)} strokeLinecap="round" opacity="0.62" />
          <circle cx={x - rx * 0.2} cy={y - ry * 0.3} r={Math.max(0.5, rx * 0.13)} fill="#f2f5df" opacity="0.72" />
        </g>
      ))}
      <g fill="none" stroke="#bfe0d9" strokeLinecap="round" opacity="0.3">
        <path d="M8 188 C36 180 66 190 92 180 M290 222 C310 214 336 220 358 212" strokeWidth="1.2" />
        <path d="M326 18 q10 8 22 4 M14 72 q8 -4 16 0" strokeWidth="1.4" />
      </g>

      <g transform="rotate(-6 180 120)">
        {/* 磁带壳的投影 */}
        <path d="M74 40 H286 Q308 40 308 62 V174 Q308 180 302 186 L294 198 H66 L58 186 Q52 180 52 174 V62 Q52 40 74 40 Z" transform="translate(6 9)" fill="#020a0d" opacity="0.65" />
        {/* 烟褐色旧塑料带壳 */}
        <path d="M74 40 H286 Q308 40 308 62 V174 Q308 180 302 186 L294 198 H66 L58 186 Q52 180 52 174 V62 Q52 40 74 40 Z" fill="url(#evidenceArt-lin_tape-shell)" stroke="#081216" strokeWidth="3.2" strokeLinejoin="round" />
        <path d="M59 60 Q59 46 75 46 H142" fill="none" stroke="#d8c7a8" strokeWidth="1.8" opacity="0.42" strokeLinecap="round" />
        <path d="M56 164 V68 M304 64 V168" fill="none" stroke="#8fb3ad" strokeWidth="1" opacity="0.16" />
        <path d="M63 65 Q64 46 84 46 H104" fill="none" stroke="#fff1d2" strokeWidth="1" opacity="0.28" strokeLinecap="round" />
        <rect x="56" y="42" width="248" height="157" rx="10" fill="url(#hatch-lines)" opacity="0.22" />
        {/* 塑料壳上的细划痕与磨旧处 */}
        <g fill="none" stroke="#b6aa94" strokeLinecap="round" opacity="0.25">
          <path d="M276 189 l20 -11 M286 193 l12 -6 M61 151 l5 12 M68 164 l3 7" strokeWidth="1" />
          <path d="M250 47 l17 1 M70 47 l12 0" strokeWidth="1.1" />
        </g>

        {/* 发黄起皱的纸标签 */}
        <rect x="68" y="52" width="224" height="79" rx="2.5" fill="url(#evidenceArt-lin_tape-label)" stroke="#22241f" strokeWidth="1.7" />
        <rect x="68" y="52" width="224" height="79" rx="2.5" fill="url(#paper-fibers)" opacity="0.5" />
        <rect x="73" y="57" width="214" height="69" rx="1.5" fill="none" stroke="#7e5c45" strokeWidth="0.8" opacity="0.55" />
        <path d="M80 98.4 C130 97.4 194 99.4 282 96.8" fill="none" stroke="#9a4a3d" strokeWidth="0.85" opacity="0.48" />
        <ellipse cx="267" cy="71" rx="24" ry="15" fill="url(#evidenceArt-lin_tape-mold)" />
        <ellipse cx="85" cy="117" rx="21" ry="9" fill="url(#evidenceArt-lin_tape-mold)" />
        <ellipse cx="280" cy="121" rx="14" ry="7" fill="#8f6d47" opacity="0.28" />
        <ellipse cx="82" cy="57" rx="13" ry="5" fill="#92754c" opacity="0.24" />

        {/* 标签上的手写字 */}
        <text x="86" y="89" fontFamily="KaiTi, STKaiti, serif" fontSize="31" fontWeight="700" letterSpacing="4" fill="#253233" transform="rotate(-2.4 86 89)">林晚</text>
        <path d="M85 95.4 C101 92.6 123 97.2 148 93.4" fill="none" stroke="#2f403f" strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
        <text x="228" y="119" fontFamily="KaiTi, STKaiti, serif" fontSize="12.4" letterSpacing="1" fill="#48483e" transform="rotate(-2.4 228 119)">11.07</text>
        <g transform="rotate(2.4 273 70)">
          <circle cx="273" cy="70" r="7.4" fill="none" stroke="#96463b" strokeWidth="1.1" opacity="0.7" />
          <text x="273" y="74.2" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="10.6" fill="#96463b" opacity="0.85">A</text>
        </g>
        {/* 标签右下角受潮翘起 */}
        <path d="M292 119.4 C291 125 287 130 280 131 L292 131 Z" fill="#f1dfb5" stroke="#2c2d25" strokeWidth="1" strokeLinejoin="round" />
        <path d="M292 119.4 C289 126 284 129.6 279 131 L285 131 Z" fill="#8f7c5e" opacity="0.4" />
        <path d="M69 53.2 L290 53.2" fill="none" stroke="#fff3d5" strokeWidth="0.9" opacity="0.5" />

        {/* 霉斑：灰绿带白霜的菌落 */}
        <MoldCluster x={252} y={77} s={1.02} rot={-12} />
        <MoldCluster x={272} y={103} s={0.86} rot={18} />
        <MoldCluster x={88} y={118} s={0.72} rot={8} />
        <MoldCluster x={114} y={123} s={0.42} rot={-20} />
        <MoldCluster x={283} y={91} s={0.36} rot={40} />
        <g fill="#a9c2b0" opacity="0.65">
          <circle cx="238" cy="65" r="1.1" /><circle cx="244" cy="58" r="0.7" /><circle cx="262" cy="115" r="1" /><circle cx="234" cy="108" r="0.7" />
          <circle cx="80" cy="109" r="0.8" /><circle cx="101" cy="111" r="0.6" /><circle cx="279" cy="117" r="0.8" /><circle cx="267" cy="121" r="0.6" />
        </g>

        {/* 两个带轴的圆窗 */}
        {[
          { cx: 123, cy: 157, pack: 22, hubR: 10.8 },
          { cx: 237, cy: 157, pack: 18.4, hubR: 10.4 },
        ].map(({ cx, cy, pack, hubR }) => (
          <g key={cx}>
            <circle cx={cx} cy={cy} r="26" fill="#071416" stroke="#243332" strokeWidth="2" />
            <circle cx={cx} cy={cy} r="24.2" fill="url(#evidenceArt-lin_tape-window)" stroke="#77837b" strokeWidth="1.1" opacity="0.95" />
            <circle cx={cx} cy={cy} r={pack} fill="url(#evidenceArt-lin_tape-tapepack)" stroke="#0a1416" strokeWidth="1.1" />
            {/* 卷紧的带芯层纹 */}
            <g fill="none" stroke="#d19a6e" strokeLinecap="round">
              <path d={`M${cx - pack + 4} ${cy + 2} A${pack - 4} ${pack - 4} 0 0 1 ${cx + 2} ${cy - pack + 4}`} strokeWidth="1.2" opacity="0.42" />
              <path d={`M${cx - pack + 8} ${cy + 6} A${pack - 8} ${pack - 8} 0 0 1 ${cx + 6} ${cy - pack + 8}`} strokeWidth="0.8" opacity="0.35" />
              <path d={`M${cx - pack + 12} ${cy + 10} A${pack - 12} ${pack - 12} 0 0 1 ${cx + 9} ${cy - pack + 12}`} strokeWidth="0.7" opacity="0.28" />
              <path d={`M${cx - pack + 3} ${cy + 4} A${pack - 3} ${pack - 3} 0 0 0 ${cx + 12} ${cy + pack - 3}`} strokeWidth="1.1" opacity="0.22" />
            </g>
            <circle cx={cx} cy={cy} r="14.6" fill="#251715" stroke="#0b1216" strokeWidth="1" />
            {/* 轴心齿轮 */}
            <circle cx={cx} cy={cy} r={hubR} fill="url(#evidenceArt-lin_tape-hub)" stroke="#102023" strokeWidth="1.5" />
            {[0, 60, 120, 180, 240, 300].map((a) => (
              <rect key={a} x="-1.4" y={-hubR + 0.6} width="2.8" height="4.6" rx="0.8" fill="#17292a" transform={`translate(${cx} ${cy}) rotate(${a})`} />
            ))}
            <circle cx={cx} cy={cy} r="4.4" fill="#091619" stroke="#72827b" strokeWidth="0.8" />
            <path d={`M${cx - 7.4} ${cy - 5.8} A9.4 9.4 0 0 1 ${cx + 2} ${cy - 9.2}`} fill="none" stroke="#fbf6df" strokeWidth="1.2" opacity="0.6" strokeLinecap="round" />
            <path d={`M${cx - 21} ${cy - 10} A23.4 23.4 0 0 1 ${cx - 5} ${cy - 22.6}`} fill="none" stroke="#d3e6dd" strokeWidth="1.1" opacity="0.32" strokeLinecap="round" />
          </g>
        ))}
        {/* 窗玻璃上的霉丝与反光 */}
        <g fill="none" stroke="#d6e7dc" strokeLinecap="round" opacity="0.23">
          <path d="M101 142 C117 135 141 134 160 138" strokeWidth="1.4" />
          <path d="M280 170 C269 175 252 176 240 173" strokeWidth="1" />
        </g>
        <MoldCluster x={104} y={172} s={0.38} rot={30} />
        <MoldCluster x={215} y={140} s={0.4} rot={-16} />
        <MoldCluster x={297} y={148} s={0.44} rot={20} />
        <MoldCluster x={71} y={165} s={0.34} rot={-28} />

        {/* 磁带壳下沿：走带窗、导带轮、磁头孔 */}
        <path d="M94 173 L99 193 H261 L266 173 Z" fill="#17282a" opacity="0.55" stroke="#6f7c74" strokeWidth="0.9" />
        <path d="M146 181.6 L163 195.2 M214 181.6 L197 195.2" fill="none" stroke="#0a171a" strokeWidth="1.5" opacity="0.7" />
        <rect x="148" y="184" width="64" height="8" rx="2" fill="#071214" stroke="#7a8378" strokeWidth="0.8" />
        <path d="M150 188.2 H210" fill="none" stroke="#5c3728" strokeWidth="3.6" strokeLinecap="round" />
        <path d="M151 187.2 H204" fill="none" stroke="#bd865b" strokeWidth="0.9" opacity="0.65" strokeLinecap="round" />
        <circle cx="101" cy="182" r="5.2" fill="#061113" stroke="#7e8274" strokeWidth="1" />
        <circle cx="259" cy="182" r="5.2" fill="#061113" stroke="#7e8274" strokeWidth="1" />
        <circle cx="101" cy="182" r="1.8" fill="#071416" /><circle cx="259" cy="182" r="1.8" fill="#071416" />
        <circle cx="112" cy="178.6" r="3.4" fill="#0d1b1d" stroke="#9e9f8a" strokeWidth="1" />
        <circle cx="248" cy="178.6" r="3.4" fill="#0d1b1d" stroke="#9e9f8a" strokeWidth="1" />
        <path d="M158 177 L174 177 M186 177 L202 177" fill="none" stroke="#a2977e" strokeWidth="1.6" strokeLinecap="round" opacity="0.35" />
        {/* 五颗十字螺丝 */}
        {[[65, 55], [295, 55], [62, 173], [298, 173], [180, 191]].map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <circle cx={x + 0.8} cy={y + 1.2} r="4.2" fill="#020b0d" opacity="0.55" />
            <circle cx={x} cy={y} r="4" fill="#314344" stroke="#081518" strokeWidth="1.2" />
            <path d={`M${x - 2.2} ${y + 1.2} L${x + 2.2} ${y - 1.2}`} fill="none" stroke="#081417" strokeWidth="1.3" strokeLinecap="round" />
            <path d={`M${x - 2.4} ${y - 1.6} A3.2 3.2 0 0 1 ${x + 1.2} ${y - 2.4}`} fill="none" stroke="#c1c6ae" strokeWidth="0.8" opacity="0.66" strokeLinecap="round" />
          </g>
        ))}

        {/* 从导带轮滑出来的一截棕色带芯 */}
        <g fill="none" strokeLinecap="round">
          <path d="M103 185 C92 208 68 220 46 214 C27 209 24 190 41 186 C55 183 64 197 52 204 C45 207 42 200 48 197" stroke="#020b0d" strokeWidth="7.4" opacity="0.45" transform="translate(2 3)" />
          <path d="M103 185 C92 208 68 220 46 214 C27 209 24 190 41 186 C55 183 64 197 52 204 C45 207 42 200 48 197" stroke="#0b1517" strokeWidth="6.6" />
          <path d="M103 185 C92 208 68 220 46 214 C27 209 24 190 41 186 C55 183 64 197 52 204 C45 207 42 200 48 197" stroke="#643e2b" strokeWidth="4.4" />
          <path d="M102 185 C91 206 68 217.6 47 212" stroke="#c38d60" strokeWidth="1.1" opacity="0.6" />
          <path d="M46 214 C27 209 24 190 41 186" stroke="#a46e4a" strokeWidth="1" opacity="0.5" />
        </g>
      </g>

      <Vignette />
    </g>
  );
}

/* ───────────────────────── 13 老周的讲述 ───────────────────────── */
function ZhouTestimonyArt() {
  const glows: [number, number, number, number][] = [
    [140, 78, 11, 0.9], [172, 68, 12, 0.92], [201, 91, 12, 0.88], [154, 111, 10, 0.8],
    [212, 64, 9, 0.8], [96, 57, 7.5, 0.72], [42, 82, 8.5, 0.65], [70, 105, 6, 0.55],
    [128, 60, 4.4, 0.9], [158, 88, 5.2, 0.88], [182, 106, 4.8, 0.82], [221, 114, 5.2, 0.78],
    [166, 57, 3.8, 0.9], [76, 58, 3.8, 0.8], [52, 114, 4.2, 0.6], [126, 120, 3.6, 0.7],
    [204, 133, 4.4, 0.68], [24, 62, 3.4, 0.5], [180, 131, 3, 0.65], [146, 126, 2.8, 0.62],
  ];
  const rainDashes: [number, number, number, number][] = [
    [12, 24, 5, 15], [48, 36, 4, 12], [72, 18, 4, 11], [92, 44, 3.4, 10], [16, 92, 4, 12],
    [64, 76, 3, 9], [44, 128, 4, 13], [90, 134, 3, 10], [10, 146, 3, 9], [122, 42, 3.6, 11],
    [140, 34, 3, 8], [174, 22, 3.4, 9], [210, 36, 3, 10], [228, 66, 3.2, 9], [134, 96, 3, 8],
    [170, 124, 3, 9], [218, 142, 3.4, 10], [252, 18, 3.4, 11], [280, 30, 3, 8], [312, 22, 3.4, 10],
    [340, 48, 3.4, 10], [256, 52, 3, 8], [324, 78, 3.2, 9], [348, 106, 3, 9], [266, 122, 3.4, 10],
    [346, 142, 3, 8], [296, 108, 3.6, 10], [116, 146, 3, 8], [32, 154, 3.2, 8], [188, 150, 3, 8],
  ];
  const beads: [number, number, number, number][] = [
    [36, 46, 2.4, 3.4], [78, 70, 1.8, 2.7], [92, 118, 2.6, 3.6], [144, 132, 1.9, 2.8],
    [186, 118, 2.2, 3.1], [224, 44, 1.7, 2.6], [254, 31, 2.3, 3.2], [316, 34, 1.8, 2.7],
    [342, 100, 2.1, 3], [268, 62, 1.6, 2.4], [20, 108, 1.8, 2.6], [120, 66, 1.5, 2.2],
  ];
  return (
    <g>
      <defs>
        <linearGradient id="evidenceArt-zhou_testimony-night" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0d232e" />
          <stop offset="0.45" stopColor="#173b44" />
          <stop offset="0.8" stopColor="#12313a" />
          <stop offset="1" stopColor="#0a1d26" />
        </linearGradient>
        <radialGradient id="evidenceArt-zhou_testimony-bokeh" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#fff4cd" stopOpacity="0.98" />
          <stop offset="0.28" stopColor="#f6cc7b" stopOpacity="0.86" />
          <stop offset="0.62" stopColor="#dd9d4e" stopOpacity="0.4" />
          <stop offset="1" stopColor="#c9863e" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="evidenceArt-zhou_testimony-warm" cx="0.06" cy="0.55" r="0.72">
          <stop offset="0" stopColor="#ffd18a" stopOpacity="0.46" />
          <stop offset="0.4" stopColor="#e3a358" stopOpacity="0.16" />
          <stop offset="0.82" stopColor="#c98748" stopOpacity="0.03" />
          <stop offset="1" stopColor="#c98748" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="evidenceArt-zhou_testimony-sill" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8d6d44" />
          <stop offset="0.3" stopColor="#6f5638" />
          <stop offset="0.65" stopColor="#3f3a2f" />
          <stop offset="1" stopColor="#1a3034" />
        </linearGradient>
        <linearGradient id="evidenceArt-zhou_testimony-front" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3c3327" />
          <stop offset="0.4" stopColor="#252c28" />
          <stop offset="1" stopColor="#0c1c21" />
        </linearGradient>
        <linearGradient id="evidenceArt-zhou_testimony-mug" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#f0e3c6" />
          <stop offset="0.36" stopColor="#d8ceb5" />
          <stop offset="0.7" stopColor="#aab2a3" />
          <stop offset="1" stopColor="#6e8580" />
        </linearGradient>
        <linearGradient id="evidenceArt-zhou_testimony-rim" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#416771" />
          <stop offset="0.45" stopColor="#244753" />
          <stop offset="1" stopColor="#112b37" />
        </linearGradient>
        <linearGradient id="evidenceArt-zhou_testimony-wool" x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#4d6c6b" />
          <stop offset="0.4" stopColor="#2b4a4f" />
          <stop offset="1" stopColor="#132c35" />
        </linearGradient>
        <linearGradient id="evidenceArt-zhou_testimony-visor" x1="0" y1="0" x2="0.5" y2="1">
          <stop offset="0" stopColor="#2f4e54" />
          <stop offset="0.5" stopColor="#152f37" />
          <stop offset="1" stopColor="#07171e" />
        </linearGradient>
        <linearGradient id="evidenceArt-zhou_testimony-coat" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#18343c" />
          <stop offset="0.45" stopColor="#0f252e" />
          <stop offset="1" stopColor="#081820" />
        </linearGradient>
        <linearGradient id="evidenceArt-zhou_testimony-rain" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bbd9d1" stopOpacity="0.5" />
          <stop offset="1" stopColor="#8cb6b1" stopOpacity="0.08" />
        </linearGradient>
        <linearGradient id="evidenceArt-zhou_testimony-mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9dc1bb" stopOpacity="0" />
          <stop offset="0.75" stopColor="#9dc1bb" stopOpacity="0.09" />
          <stop offset="1" stopColor="#9dc1bb" stopOpacity="0.2" />
        </linearGradient>
        <clipPath id="evidenceArt-zhou_testimony-glass">
          <rect x="0" y="0" width="360" height="166" />
        </clipPath>
      </defs>

      {/* 雨夜的窗与对面的新馆灯 */}
      <rect width="360" height="240" fill="#081820" />
      <g clipPath="url(#evidenceArt-zhou_testimony-glass)">
        <rect x="0" y="0" width="360" height="166" fill="url(#evidenceArt-zhou_testimony-night)" />
        <ellipse cx="150" cy="104" rx="130" ry="58" fill="#2a5f68" opacity="0.25" />
        {/* 远处新馆的暗色楼影 */}
        <path d="M114 162 V84 L129 77 H219 L228 86 V162 Z" fill="#0c2b34" opacity="0.8" />
        <path d="M114 84 L129 77 H219 L228 86" fill="none" stroke="#6b9b9c" strokeWidth="0.9" opacity="0.3" />
        <path d="M132 162 V91 H214 V162" fill="#0e313a" opacity="0.6" />
        <g fill="#f1c678" opacity="0.16">
          <rect x="136" y="96" width="10" height="30" /><rect x="154" y="98" width="8" height="25" />
          <rect x="172" y="94" width="10" height="32" /><rect x="194" y="98" width="8" height="26" />
        </g>
        <path d="M114 86 C150 94 190 92 228 86" fill="none" stroke="#baa77e" strokeWidth="0.7" opacity="0.26" />
        {/* 左窗外的暗树影 */}
        <path d="M0 166 L0 116 C14 112 24 122 33 130 C44 117 60 122 68 138 C82 129 97 138 108 148 L108 166 Z" fill="#082028" opacity="0.78" />
        <path d="M24 134 C30 124 42 122 50 126 M62 142 C74 132 86 136 92 144" fill="none" stroke="#1f4449" strokeWidth="1.4" opacity="0.5" strokeLinecap="round" />
        {/* 暖色虚光与成串的灯 */}
        {glows.map(([x, y, r, o], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r={r} fill="url(#evidenceArt-zhou_testimony-bokeh)" opacity={o} />
            <circle cx={x - r * 0.08} cy={y - r * 0.08} r={r * 0.2} fill="#fff4ce" opacity={o * 0.8} />
          </g>
        ))}
        <g fill="none" stroke="#d9b06e" strokeLinecap="round" opacity="0.38">
          <path d="M122 62 C150 72 190 70 230 60" strokeWidth="0.9" />
          <path d="M124 108 C152 114 190 114 230 106" strokeWidth="0.7" opacity="0.6" />
          <path d="M0 76 C22 72 46 72 70 80 C84 84 96 84 106 82" strokeWidth="0.7" opacity="0.45" />
        </g>
        {/* 玻璃上被灯光映亮的雨痕 */}
        <g fill="none" stroke="url(#evidenceArt-zhou_testimony-rain)" strokeLinecap="round">
          <path d="M22 6 C27 26 18 42 25 62 C31 80 22 98 28 118 C32 132 26 148 31 162" strokeWidth="2" />
          <path d="M56 0 C52 18 60 32 54 50 C50 62 58 78 52 96 C49 110 56 124 51 140 C49 152 52 158 50 164" strokeWidth="2.3" />
          <path d="M86 34 C83 50 90 66 85 82 C82 96 88 110 84 124 C82 134 87 146 84 160" strokeWidth="1.6" />
          <path d="M130 0 C134 14 129 28 134 44 C138 58 131 70 136 84" strokeWidth="1.5" />
          <path d="M148 92 C145 104 150 114 146 126 C143 138 149 148 147 160" strokeWidth="1.9" />
          <path d="M196 0 C201 16 193 30 199 46 C204 60 196 72 201 84" strokeWidth="1.6" />
          <path d="M214 94 C211 104 216 116 212 128 C210 138 215 150 212 162" strokeWidth="1.8" />
          <path d="M262 4 C266 20 258 34 264 48 C269 58 264 66 266 74" strokeWidth="1.8" />
          <path d="M300 0 C295 14 302 26 296 40 C293 48 298 58 295 66" strokeWidth="1.5" />
          <path d="M336 12 C332 26 338 40 333 54 C330 64 335 74 332 88" strokeWidth="1.7" />
          <path d="M322 94 C325 104 320 112 325 124" strokeWidth="1.5" />
          <path d="M66 72 C63 82 68 90 64 100" strokeWidth="1.2" />
          <path d="M170 92 C168 100 172 108 169 114" strokeWidth="1.2" />
          <path d="M282 24 C279 32 283 38 280 44" strokeWidth="1.2" />
        </g>
        <g fill="none" stroke="#c2ded6" strokeLinecap="round" opacity="0.28">
          {rainDashes.map(([x, y, dx, dy], i) => (
            <path key={i} d={`M${x} ${y} l${dx} ${dy}`} strokeWidth={i % 4 === 0 ? 1.5 : 1.05} />
          ))}
        </g>
        {/* 玻璃上凝聚的水珠 */}
        {beads.map(([x, y, rx, ry], i) => (
          <g key={i} opacity="0.72">
            <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#0b252e" opacity="0.6" />
            <ellipse cx={x - rx * 0.25} cy={y - ry * 0.25} rx={rx * 0.42} ry={ry * 0.45} fill="#e3f1e4" opacity="0.6" />
            <path d={`M${x - rx * 0.7} ${y + ry * 0.35} C${x - rx * 0.2} ${y + ry * 0.95} ${x + rx * 0.6} ${y + ry * 0.6} ${x + rx * 0.75} ${y + ry * 0.1}`} fill="none" stroke="#8ebfbd" strokeWidth="0.65" opacity="0.4" />
          </g>
        ))}
        <rect x="0" y="0" width="360" height="166" fill="url(#evidenceArt-zhou_testimony-mist)" />
        {/* 窗棂：竖梃与横档 */}
        <rect x="106" y="0" width="11" height="166" fill="#0a1a1f" />
        <rect x="236" y="0" width="11" height="166" fill="#0a1a1f" />
        <rect x="0" y="83" width="360" height="9" fill="#0a1a1f" />
        <rect x="0" y="0" width="360" height="7" fill="#0b1b20" />
        <g fill="none" opacity="0.35">
          <path d="M106.8 6 V164 M236.8 6 V164" stroke="#a8865d" strokeWidth="1.1" />
          <path d="M12 84.6 H354" stroke="#a8865d" strokeWidth="1.1" />
          <path d="M115 6 V164 M245 6 V164 M12 91 H354" stroke="#041014" strokeWidth="1.3" />
        </g>
        <path d="M117 7 H235" fill="none" stroke="#071519" strokeWidth="2.6" />
      </g>

      {/* 老周背影：面向新馆灯火，静立 */}
      <g>
        <path d="M265 104 C250 108 238 117 233 131 C229 143 228 157 226 178 L342 178 C340 156 338 142 333 130 C327 118 313 108 299 104 L294 110 Q282 117 270 110 Z" fill="url(#evidenceArt-zhou_testimony-coat)" />
        {/* 后颈、灰白短发与耳廓 */}
        <path d="M274 99 L273 110 Q282 116 291 110 L290 99 Z" fill="#10252c" />
        <path d="M268 94 C274 100 289 100 296 94 L293 101 C286 104 277 104 271 101 Z" fill="#3e5456" opacity="0.8" />
        <g fill="none" stroke="#93a49c" strokeWidth="0.8" opacity="0.45" strokeLinecap="round">
          <path d="M273 99 C276 102 280 102 282 102 M285 102 C288 102 291 101 293 99 M278 96 l2 2 M287 97 l-2 2" />
        </g>
        <path d="M267 80 C265 91 270 99 277 103 L288 103 C295 99 299 91 297 80 Z" fill="#0f2229" />
        <ellipse cx="266.4" cy="91.6" rx="2.1" ry="3.7" fill="#263a3e" /><ellipse cx="297.6" cy="91.6" rx="2.1" ry="3.7" fill="#23383d" />
        {/* 大檐帽的背影与右侧帽檐 */}
        <path d="M258 77 C258 65 268 56 282 55 C296 55 306 64 306 77 Q282 84 258 77 Z" fill="#0c1e25" />
        <path d="M260 76 Q282 83 305 76 L305 82 Q282 89 260 82 Z" fill="#07161c" />
        <path d="M302 78 C310 78 315 81 318 85 C310 86 303 84 300 82 Z" fill="#08171d" />
        <path d="M263 72 C267 62 274 57.4 282 56.6" fill="none" stroke="#e9b775" strokeWidth="1.8" opacity="0.44" strokeLinecap="round" />
        <path d="M291 56.8 C300 58.6 306 66 306.6 74.4" fill="none" stroke="#96bebb" strokeWidth="1.3" opacity="0.34" strokeLinecap="round" />
        <path d="M263 79.4 Q282 86 301 79.8" fill="none" stroke="#3e595c" strokeWidth="0.9" opacity="0.55" />
        {/* 背面的大衣结构：后过肩、背缝、袖窿 */}
        <g fill="none" strokeLinecap="round">
          <path d="M270 107 C275 117 283 118 292 109" stroke="#496568" strokeWidth="1.3" opacity="0.62" />
          <path d="M240 126 C263 135 303 135 329 126" stroke="#06151b" strokeWidth="2" opacity="0.7" />
          <path d="M241 128.4 C264 137.4 303 137.2 328 128.4" stroke="#3d5a5d" strokeWidth="0.9" opacity="0.38" />
          <path d="M250 124 C246 138 243 155 242 177 M318 124 C324 139 328 157 329 177" stroke="#06151b" strokeWidth="1.8" opacity="0.72" />
          <path d="M247.6 128 C244 141 241.6 157 240.6 175 M321 128 C326 141 329.6 157 330.8 175" stroke="#335257" strokeWidth="0.9" opacity="0.42" />
          <path d="M282 120 L282 177" stroke="#07171d" strokeWidth="1.5" opacity="0.7" />
          <path d="M234 131 C239 118 249 111 262 106" stroke="#eab976" strokeWidth="1.7" opacity="0.44" />
          <path d="M232 146 C230.4 156 229.6 165 228.6 174" stroke="#eab976" strokeWidth="1.4" opacity="0.3" />
          <path d="M325.4 120 C332 131 336 147 338 165" stroke="#8cb6b1" strokeWidth="1.2" opacity="0.3" />
          <path d="M302 76 C307 70.4 307 63 300 58.4" stroke="#8cb6b1" strokeWidth="1.2" opacity="0.25" />
        </g>
        {/* 旧制服的后腰带与铜扣 */}
        <path d="M255 153 Q282 158 310 152 L311 160.4 Q282 165.6 254 160.6 Z" fill="#18333b" stroke="#07161c" strokeWidth="1.1" />
        <path d="M257 154.4 Q282 159 308 153.6" fill="none" stroke="#466369" strokeWidth="0.8" opacity="0.5" />
        <circle cx="261.6" cy="157.8" r="2.5" fill="#c39655" stroke="#352915" strokeWidth="0.8" />
        <circle cx="304" cy="156.4" r="2.5" fill="#c39655" stroke="#352915" strokeWidth="0.8" />
        <circle cx="260.8" cy="157" r="0.8" fill="#ffe3a0" opacity="0.75" /><circle cx="303.2" cy="155.6" r="0.8" fill="#ffe3a0" opacity="0.75" />
        {/* 衣料上的褶皱与微光 */}
        <g fill="none" stroke="#36565c" strokeWidth="1" opacity="0.32" strokeLinecap="round">
          <path d="M252 140 C256 146 260 148 266 149 M311 138 C308 144 302 148 296 149 M243 166 C247 168 250 170 252 173 M321 165 C317 168 314 170 311 173" />
        </g>
      </g>

      {/* 窗台与桌面 */}
      <path d="M0 164 C110 160 250 166 360 162 L360 197 C250 192 112 198 0 195 Z" fill="url(#evidenceArt-zhou_testimony-sill)" />
      <path d="M0 195 C112 198 250 192 360 197 L360 240 L0 240 Z" fill="url(#evidenceArt-zhou_testimony-front)" />
      <path d="M0 195 C112 198 250 192 360 197" fill="none" stroke="#caa36d" strokeWidth="1.3" opacity="0.34" />
      <path d="M0 197.4 C112 200.4 250 194.4 360 199.4" fill="none" stroke="#081418" strokeWidth="2" opacity="0.55" />
      <g fill="none" strokeLinecap="round">
        <path d="M0 174 C88 171 180 175 264 172 C304 171 334 171 360 170" stroke="#b18a54" strokeWidth="1.2" opacity="0.22" />
        <path d="M30 187 C110 183 176 187 252 185 M286 183 C308 183 334 181 356 183" stroke="#0d1b1d" strokeWidth="1" opacity="0.35" />
        <path d="M0 211 C88 205 154 215 236 208 C284 204 322 210 360 206" stroke="#a27d51" strokeWidth="1.2" opacity="0.2" />
        <path d="M18 226 C98 218 168 229 254 221 C290 218 326 221 356 219" stroke="#081418" strokeWidth="2" opacity="0.5" />
        <path d="M232 198 C234 210 232 222 235 239 M229 198 C231 210 229 222 232 239" stroke="#061216" strokeWidth="1.6" opacity="0.5" />
      </g>
      <ellipse cx="74" cy="176" rx="130" ry="22" fill="#f0b866" opacity="0.12" />
      <g fill="url(#evidenceArt-zhou_testimony-warm)" opacity="0.8"><rect x="0" y="120" width="360" height="120" /></g>

      {/* 搪瓷杯：缺了口，还冒着热气 */}
      <g>
        <ellipse cx="73" cy="188.6" rx="33" ry="7.6" fill="#041014" opacity="0.6" />
        {/* 杯把 */}
        <path d="M88 155 C106 152 110 175 86 179" fill="none" stroke="#0c1c20" strokeWidth="9.6" strokeLinecap="round" />
        <path d="M88 155 C105 153 108 174 87 178" fill="none" stroke="#315360" strokeWidth="5.8" strokeLinecap="round" />
        <path d="M90 154.8 C103 153.6 105 169 93 175.8" fill="none" stroke="#95b6b0" strokeWidth="1.3" opacity="0.5" strokeLinecap="round" />
        {/* 杯身 */}
        <path d="M52 150 L88 150 L84.4 182 C83.4 187.4 77.4 190 70 190 C62.6 190 56.6 187.4 55.6 182 Z" fill="url(#evidenceArt-zhou_testimony-mug)" stroke="#102225" strokeWidth="2.3" strokeLinejoin="round" />
        <path d="M57.4 155 C56.6 165 57.4 176 60 185.4" fill="none" stroke="#fff5dd" strokeWidth="3" opacity="0.5" strokeLinecap="round" />
        <path d="M82.4 155 C81.4 166 80.2 178 77.6 187" fill="none" stroke="#355557" strokeWidth="3.4" opacity="0.34" strokeLinecap="round" />
        <path d="M59 186.8 C64 188.6 76 188.8 81 186.8" fill="none" stroke="#425d5d" strokeWidth="1.4" opacity="0.5" strokeLinecap="round" />
        {/* 磕掉的搪瓷与锈底 */}
        <path d="M77 148.6 C82 146.6 89.4 148 91 151.6 C88 154 82.8 153.6 79.4 152.4 Z" fill="#49342b" stroke="#a46c4c" strokeWidth="0.8" />
        <path d="M78.6 149.2 C82 148 86 148.4 88.6 149.8" fill="none" stroke="#cf9d76" strokeWidth="0.7" opacity="0.65" />
        <path d="M81.8 170.6 C85 170.6 87.6 173.4 87.2 177 C84.4 177.8 81.6 175.6 80.6 172.8 Z" fill="#5e3f30" />
        <path d="M83 172 C84.6 173 85.6 174.6 85.8 176.4" fill="none" stroke="#c49367" strokeWidth="0.7" opacity="0.6" />
        {/* 褪色的红星印花 */}
        <path d="M68 163.2 L70.2 168 L75.4 168.6 L71.4 172.2 L72.6 177.4 L68 174.6 L63.4 177.4 L64.6 172.2 L60.6 168.6 L65.8 168 Z" fill="#a84a3d" opacity="0.72" />
        <path d="M68 165.8 L69 169 L72 169.4 L69.8 171.4 L70.4 174.4 L68 172.8 L65.6 174.4 L66.2 171.4 L64 169.4 L67 169 Z" fill="#e9d5ae" opacity="0.3" />
        {/* 卷边口沿 */}
        <rect x="48" y="144" width="44" height="9.6" rx="4.5" fill="url(#evidenceArt-zhou_testimony-rim)" stroke="#0b1b20" strokeWidth="2" />
        <path d="M52 146.6 C62 145.4 78 145.4 88 146.4" fill="none" stroke="#a6c4c0" strokeWidth="1.3" opacity="0.6" strokeLinecap="round" />
        <path d="M51 151.6 C62 152.8 78 152.8 89 151.4" fill="none" stroke="#061216" strokeWidth="1.6" opacity="0.55" strokeLinecap="round" />
        <path d="M78.6 146.2 C82 144.6 88 145.4 90.4 148.2" fill="none" stroke="#e9dcc0" strokeWidth="1.4" opacity="0.7" />
        {/* 热气 */}
        <g fill="none" strokeLinecap="round" opacity="0.34">
          <path d="M59 142 C51 126 68 114 61 98 C55 84 68 74 65 60" stroke="#f7e7c4" strokeWidth="2.6" />
          <path d="M73 142 C82 126 69 114 78 99 C84 88 74 78 79 66" stroke="#f7e7c4" strokeWidth="2" opacity="0.78" />
          <path d="M67 142 C62 132 72 124 67 113 C64 106 68 100 67 94" stroke="#f7e7c4" strokeWidth="1.6" opacity="0.62" />
        </g>
      </g>

      {/* 搁在窗台上的旧制服帽 */}
      <g>
        <ellipse cx="173" cy="198.8" rx="54" ry="8.6" fill="#041014" opacity="0.6" />
        {/* 帽檐 */}
        <path d="M128 193 C152 201 195 201 218 190 C218 203 206 212 183 213.4 C157 214.6 139 208 130.6 202 C127 199 126 196 128 193 Z" fill="url(#evidenceArt-zhou_testimony-visor)" stroke="#061418" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M130.4 195.2 C153 202.4 192 201.4 215.6 192.2" fill="none" stroke="#9cb4ac" strokeWidth="1.6" opacity="0.45" strokeLinecap="round" />
        <ellipse cx="180" cy="204.8" rx="24" ry="3.2" fill="#5b797a" opacity="0.3" />
        <path d="M141 204.4 C158 209.4 190 210 207 203.4" fill="none" stroke="#051216" strokeWidth="1.2" opacity="0.6" strokeLinecap="round" />
        {/* 帽墙与帽箍 */}
        <path d="M129 184 C158 192 191 191 217 182 L216 196.6 C190 204.4 158 204.6 132 197.2 Z" fill="#112932" stroke="#07161b" strokeWidth="2.1" strokeLinejoin="round" />
        <path d="M131.6 186.2 C158 193.6 191 192.6 214.6 184.2" fill="none" stroke="#c39a5e" strokeWidth="2.3" opacity="0.82" strokeLinecap="round" />
        <path d="M132.4 187.2 C158 194.6 191 193.6 214.4 185.2" fill="none" stroke="#6c4e2d" strokeWidth="0.8" opacity="0.7" strokeLinecap="round" strokeDasharray="2.6 2" />
        <circle cx="135" cy="189.6" r="2.8" fill="#c69b59" stroke="#3b2b17" strokeWidth="0.8" />
        <circle cx="211" cy="187.4" r="2.8" fill="#c69b59" stroke="#3b2b17" strokeWidth="0.8" />
        <circle cx="134.2" cy="188.8" r="0.9" fill="#ffe6a8" opacity="0.7" /><circle cx="210.2" cy="186.6" r="0.9" fill="#ffe6a8" opacity="0.7" />
        {/* 帽顶 */}
        <path d="M128 184 C124 163 143 149 172 148 C201 148 221 164 218 183 C190 191.4 156 192 128 184 Z" fill="url(#evidenceArt-zhou_testimony-wool)" stroke="#08181d" strokeWidth="2.6" strokeLinejoin="round" />
        <path d="M131 183.4 C154 190 192 189.8 215.6 181.6" fill="none" stroke="#091a20" strokeWidth="2" opacity="0.65" />
        {/* 帽顶的拼缝与呢料高光 */}
        <g fill="none" strokeLinecap="round">
          <path d="M170 149.6 C158 160 154 176 158.6 189.6 M173.6 149.6 C187 160.6 191 176 186.6 188.8" stroke="#0a1d24" strokeWidth="1.3" opacity="0.55" />
          <path d="M172 149.8 C162 160 158.6 174 162 186" stroke="#779390" strokeWidth="1" opacity="0.35" />
          <path d="M176 150 C186 160 189.4 174 186 186" stroke="#779390" strokeWidth="0.9" opacity="0.26" />
          <path d="M137 171 C140 161 150 153 160 152" stroke="#b9c8b8" strokeWidth="1.8" opacity="0.36" />
          <path d="M190 153.6 C200 156 209 164 212 172" stroke="#93afa8" strokeWidth="1.2" opacity="0.26" />
        </g>
        <path d="M130 174 C133 161 142 154 151 152.6 C143 158 137 166 135 176 Z" fill="#a2b7ac" opacity="0.15" />
        <ellipse cx="161" cy="167" rx="13" ry="6" fill="#8ba29e" opacity="0.1" transform="rotate(-18 161 167)" />
        <g fill="none" stroke="#b3c2b3" strokeWidth="0.8" opacity="0.24" strokeLinecap="round">
          <path d="M146 178 l3 -2 M154 161 l2.4 -2.4 M166 182 l2.6 -1.6 M180 160 l2.4 -2 M201 171 l3 -1 M138 177 l2.8 -1 M192 180 l2.6 -1.4" />
        </g>
        {/* 铜质帽徽与枝叶纹 */}
        <g transform="translate(170 171)">
          <path d="M-9 -2 L-20 -6 M-9 0 L-20 1 M-9 2 L-18 6 M9 -2 L20 -6 M9 0 L20 1 M9 2 L18 6" fill="none" stroke="#bd9150" strokeWidth="1.7" opacity="0.78" strokeLinecap="round" />
          <path d="M-15 -3 l3 -3 l2 2 M13 -4 l3 2 l2 -3 M-15 4 l3 2 l2 -2 M14 5 l3 -1 l1 -3" fill="none" stroke="#d9b16f" strokeWidth="1.1" opacity="0.65" strokeLinecap="round" />
          <path d="M0 -10 L9 -6 L7.6 3 L0 9 L-7.6 3 L-9 -6 Z" fill="#c79a57" stroke="#3b2a16" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M0 -6.6 L1.8 -2.2 L6.4 -2 L2.8 0.8 L4 5.4 L0 2.8 L-4 5.4 L-2.8 0.8 L-6.4 -2 L-1.8 -2.2 Z" fill="#f0ce89" opacity="0.85" />
          <path d="M-6 -6.4 L-2.6 -8" fill="none" stroke="#ffe6a6" strokeWidth="1" opacity="0.7" strokeLinecap="round" />
          <circle cx="0" cy="0" r="1.1" fill="#8b612f" opacity="0.8" />
        </g>
        <path d="M165.6 185.6 C170 187.4 176 187.4 180 185.4" fill="none" stroke="#091b20" strokeWidth="1.6" opacity="0.4" strokeLinecap="round" />
      </g>

      {/* 冷暗边角与最后的暖光压罩 */}
      <rect x="0" y="0" width="360" height="240" fill="url(#evidenceArt-zhou_testimony-mist)" pointerEvents="none" />
      <path d="M0 240 L0 60 C24 96 26 152 0 240 Z" fill="#041014" opacity="0.22" />
      <Vignette />
    </g>
  );
}

/* ───────────────────────── 未登记证物的备用图 ───────────────────────── */
function FallbackEvidenceArt() {
  return (
    <g>
      <defs>
        <linearGradient id="evidenceArt-fallback-bg" x1="0" y1="0" x2="0.9" y2="1">
          <stop offset="0" stopColor="#24403f" />
          <stop offset="0.6" stopColor="#11282b" />
          <stop offset="1" stopColor="#071417" />
        </linearGradient>
        <linearGradient id="evidenceArt-fallback-paper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f0dfb8" />
          <stop offset="1" stopColor="#b79d73" />
        </linearGradient>
      </defs>
      <rect width="360" height="240" fill="url(#evidenceArt-fallback-bg)" />
      <rect width="360" height="240" fill="url(#paper-fibers)" opacity="0.4" />
      <g transform="rotate(-5 180 120)">
        <rect x="62" y="50" width="236" height="150" rx="6" fill="#02090b" opacity="0.5" transform="translate(5 7)" />
        <rect x="62" y="50" width="236" height="150" rx="6" fill="url(#evidenceArt-fallback-paper)" stroke="#241e17" strokeWidth="2" />
        <rect x="72" y="60" width="216" height="130" rx="3" fill="none" stroke="#8a6c46" strokeWidth="0.9" opacity="0.6" />
        <circle cx="180" cy="113" r="31" fill="none" stroke="#9d473b" strokeWidth="2.2" opacity="0.75" />
        <text x="180" y="126" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="38" fontWeight="700" fill="#9d473b" opacity="0.8">？</text>
        <text x="180" y="173" textAnchor="middle" fontFamily="KaiTi, STKaiti, serif" fontSize="13" letterSpacing="3" fill="#574d3c">待归档证物</text>
      </g>
      <Vignette />
    </g>
  );
}

// __MORE_EVIDENCE_SCENES__

export function EvidenceArt({ id, className }: { id: string; className?: string }) {
  const art =
    id === "memorial" ? <MemorialArt /> :
    id === "roster_gash" ? <RosterGashArt /> :
    id === "master_roster" ? <MasterRosterArt /> :
    id === "shift_copy" ? <ShiftCopyArt /> :
    id === "name_rubbing" ? <NameRubbingArt /> :
    id === "photo_scratch" ? <PhotoScratchArt /> :
    id === "report_half" ? <ReportHalfArt /> :
    id === "door_marks" ? <DoorMarksArt /> :
    id === "repair_slip" ? <RepairSlipArt /> :
    id === "card_1999" ? <Card1999Art /> :
    id === "duty_log" ? <DutyLogArt /> :
    id === "lin_tape" ? <LinTapeArt /> :
    id === "zhou_testimony" ? <ZhouTestimonyArt /> :
    <FallbackEvidenceArt />;

  return (
    <svg
      viewBox="0 0 360 240"
      className={`evidence-art ${className ?? ""}`}
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMid meet"
    >
      {art}
    </svg>
  );
}
