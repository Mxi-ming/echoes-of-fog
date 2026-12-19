/**
 * 对话头像的 8 枚小画，全部沿用 ArtDefs 里的雨夜墨线滤镜与配色。
 * 与场景画同一原则：人物不画清正脸，认人靠造型记号（大檐帽／圆眼镜／相机／马尾磁带）。
 * 必须与 <ArtDefs /> 同层挂载一次（App 根部），各处 <use> 引用才生效。
 */
export function AvatarArtDefs() {
  return (
    <svg className="art-defs" width="0" height="0" aria-hidden="true" focusable="false">
      <defs>
        <g id="av-laozhou">
          <rect width="100" height="100" fill="#0b1518" />
          <circle cx="80" cy="20" r="32" fill="url(#lamp-glow)" opacity="0.3" />
          <g filter="url(#ink-rough)">
            <path d="M16 92 Q18 74 34 67 L66 67 Q82 74 84 92 L16 92 Z" fill="#334b59" stroke="#051115" strokeWidth="3.2" />
            <path d="M33 67 L67 67 L64 77 L36 77 Z" fill="#3b5664" stroke="#051115" strokeWidth="2.4" />
          </g>
          <path d="M50 67 L50 91" stroke="#0a1b26" strokeWidth="2" opacity="0.7" />
          <circle cx="50" cy="73.5" r="2.2" fill="#b1975f" stroke="#151912" strokeWidth="1.4" />
          <path d="M41 53 L59 53 L59 68 L41 68 Z" fill="#8e7f69" stroke="#051115" strokeWidth="2.6" />
          <path d="M44 56 Q50 61 56 56" stroke="#5d5345" strokeWidth="1.5" fill="none" opacity="0.6" />
          <g filter="url(#ink-soft)">
            <path d="M29 42 Q31 21 50 19 Q69 21 71 42 L71 49 Q50 42 29 49 Z" fill="#263d4a" stroke="#051115" strokeWidth="3" />
            <path d="M25 48 Q50 58 75 48 L75 53 Q50 63 25 53 Z" fill="#172b37" stroke="#051115" strokeWidth="2.6" />
          </g>
          <path d="M31 41 Q50 33 69 41" stroke="#d7ae6e" strokeWidth="1.8" fill="none" opacity="0.6" />
          <path d="M61 23 Q70 29 71 42" stroke="#e8be79" strokeWidth="2.2" fill="none" opacity="0.72" />
          <rect width="100" height="100" fill="url(#vignette)" />
        </g>
        <g id="av-chen">
          <rect width="100" height="100" fill="#0b1518" />
          <circle cx="22" cy="18" r="34" fill="url(#lamp-glow)" opacity="0.34" />
          <g filter="url(#ink-rough)">
            <path d="M18 92 Q20 74 37 68 L63 68 Q80 74 82 92 Z" fill="#142a2e" stroke="#051115" strokeWidth="3.2" />
          </g>
          <path d="M37 68 L50 79 L63 68 L58 66 L50 73 L42 66 Z" fill="#b7b399" stroke="#051115" strokeWidth="2" />
          <path d="M46 77 L54 77 L52.5 90 L48 91 Z" fill="#1a282a" stroke="#081416" strokeWidth="1.5" />
          <path d="M43 56 L57 56 L57 68 L43 68 Z" fill="#8c7c64" stroke="#0a1617" strokeWidth="2.2" />
          <g filter="url(#ink-soft)">
            <path d="M31 41 Q33 19 50 17 Q67 19 69 41 Q69 56 61 64 Q50 70 39 64 Q31 56 31 41 Z" fill="#a99375" stroke="#081416" strokeWidth="3" />
            <path d="M31 39 Q33 17 50 15 Q67 17 69 39 Q61 27 50 27 Q39 27 31 39 Z" fill="#243133" stroke="#091517" strokeWidth="2" />
          </g>
          <path d="M31 42 Q33 20 50 18 Q67 20 69 42 L69 45 Q50 39 31 45 Z" fill="#3c3a32" opacity="0.4" />
          <path d="M34 34 Q39 31 44 34 M56 34 Q61 31 66 34" stroke="#30332e" strokeWidth="1.8" fill="none" opacity="0.75" />
          <g stroke="#c9a260" strokeWidth="2.2" fill="#e6ad5c" fillOpacity="0.15">
            <circle cx="40" cy="45" r="8" />
            <circle cx="60" cy="45" r="8" />
          </g>
          <path d="M48 44 Q50 42.5 52 44 M32 43 L30 48 M68 43 L70 48" stroke="#c9a260" strokeWidth="2" fill="none" />
          <path d="M36 41 L42 39 M57 38 L63 36" stroke="#ffe0a0" strokeWidth="1.8" opacity="0.85" />
          <path d="M50 46 L51 56 L47 58" stroke="#5b5142" strokeWidth="1.7" fill="none" opacity="0.85" />
          <path d="M44 63 Q50 61 56 63" stroke="#754a3e" strokeWidth="1.6" fill="none" opacity="0.7" />
          <rect width="100" height="100" fill="url(#vignette)" />
        </g>
        <g id="av-zhang">
          <rect width="100" height="100" fill="#0b1518" />
          <circle cx="78" cy="24" r="30" fill="url(#lamp-glow)" opacity="0.28" />
          <g filter="url(#ink-rough)">
            <path d="M20 92 Q22 75 37 69 L63 69 Q78 75 80 92 Z" fill="#2e3d46" stroke="#051115" strokeWidth="3.2" />
          </g>
          <path d="M37 69 L50 79 L63 69 L59 66 L50 74 L41 66 Z" fill="#8c9e94" stroke="#051115" strokeWidth="2" />
          <path d="M36 70 Q27 77 25 90 M64 69 Q73 76 75 90" stroke="#6b5b3f" strokeWidth="3.4" fill="none" opacity="0.85" />
          <g filter="url(#ink-soft)">
            <path d="M33 47 Q34 24 50 22 Q66 24 67 47 L67 55 Q59 61 50 61 Q41 61 33 55 Z" fill="#968366" stroke="#081416" strokeWidth="3" />
            <path d="M32 44 Q34 20 50 18 Q66 20 68 44 Q60 30 50 30 Q40 30 32 44 Z" fill="#1d2a2e" stroke="#0a1617" strokeWidth="2.4" />
          </g>
          <path d="M36 34 Q40 27 46 26 M50 25 Q56 26 61 30" stroke="#0a1617" strokeWidth="1.6" fill="none" opacity="0.7" />
          <path d="M33 48 Q40 41 50 41 Q60 41 67 48 L67 53 Q58 46 50 46 Q42 46 33 53 Z" fill="#3c3a32" opacity="0.5" />
          <g filter="url(#ink-soft)">
            <path d="M38 58 L64 58 L64 76 L38 76 Z" fill="#2b3a3e" stroke="#06171b" strokeWidth="2.6" />
            <path d="M38 54 L64 54 L64 58 L38 58 Z" fill="#35464a" stroke="#06171b" strokeWidth="2" />
            <path d="M43 50 L50 50 L50 54 L43 54 Z" fill="#35464a" stroke="#06171b" strokeWidth="1.6" />
            <circle cx="53" cy="66" r="8" fill="#101d20" stroke="#b1975f" strokeWidth="2.4" />
            <circle cx="53" cy="66" r="4.4" fill="#1a2629" stroke="#0a1214" strokeWidth="1.4" />
          </g>
          <path d="M57 59 L62 59" stroke="#d9decb" strokeWidth="1.6" opacity="0.5" />
          <path d="M62 60 Q69 60 70 66 Q70 72 64 72 L62 70 Z" fill="#a28d70" stroke="#15201f" strokeWidth="2" />
          <path d="M64 63 Q68 64 68 67 M63 67 Q67 68 67 70" stroke="#5a5042" strokeWidth="1.4" fill="none" opacity="0.7" />
          <rect width="100" height="100" fill="url(#vignette)" />
        </g>
        <g id="av-linwan">
          <rect width="100" height="100" fill="#0b1518" />
          <circle cx="50" cy="24" r="36" fill="url(#cold-glow)" opacity="0.3" />
          <g filter="url(#ink-rough)">
            <path d="M22 92 Q24 76 39 70 L61 70 Q76 76 78 92 Z" fill="#23343a" stroke="#051115" strokeWidth="3.2" />
          </g>
          <path d="M39 70 L50 79 L61 70 L57 68 L50 74 L43 68 Z" fill="#c9c2ab" stroke="#051115" strokeWidth="2" />
          <path d="M47 73 Q50 76 53 73" stroke="#7d5a5a" strokeWidth="2" fill="none" />
          <path d="M44 60 L56 60 L56 70 L44 70 Z" fill="#9c8a72" stroke="#081416" strokeWidth="2.2" />
          <g filter="url(#ink-soft)">
            <path d="M35 46 Q37 27 50 25 Q63 27 65 46 Q65 56 58 62 Q50 66 42 62 Q35 56 35 46 Z" fill="#968366" stroke="#081416" strokeWidth="2.8" />
          </g>
          <path d="M35 44 Q37 27 50 25 L50 34 Q41 34 36 46 Z" fill="#4a4438" opacity="0.4" />
          <path d="M41 48 Q44 46.5 47 48 M53 48 Q56 46.5 59 48" stroke="#2c2a24" strokeWidth="1.7" fill="none" opacity="0.85" />
          <path d="M47 57 Q50 58.5 53 57" stroke="#6b4a3e" strokeWidth="1.5" fill="none" opacity="0.8" />
          <g filter="url(#ink-soft)">
            <path d="M31 44 Q33 20 50 18 Q67 20 69 44 Q67 32 50 32 Q33 32 31 44 Z" fill="#1a2226" stroke="#081416" strokeWidth="2.6" />
            <path d="M31 44 Q29 57 33 71 L41 71 Q38 57 39 46 Z" fill="#1a2226" stroke="#081416" strokeWidth="2.2" />
            <path d="M69 44 Q71 57 67 71 L59 71 Q62 57 61 46 Z" fill="#1a2226" stroke="#081416" strokeWidth="2.2" />
            <path d="M66 40 Q76 45 73 60 Q71 69 63 70 Q69 58 63 46 Z" fill="#1a2226" stroke="#081416" strokeWidth="2.2" />
          </g>
          <path d="M70 44 Q75 51 71 62" stroke="#8cb6b1" strokeWidth="1.6" fill="none" opacity="0.5" />
          <g filter="url(#ink-soft)">
            <path d="M40 77 L60 77 L60 88 L40 88 Z" fill="#1d2b2f" stroke="#061114" strokeWidth="2.2" />
            <path d="M43 80 L57 80 L57 84 L43 84 Z" fill="#0d171a" />
            <circle cx="47" cy="82" r="2.6" fill="none" stroke="#8cb6b1" strokeWidth="1.4" />
            <circle cx="53" cy="82" r="2.6" fill="none" stroke="#8cb6b1" strokeWidth="1.4" />
          </g>
          <path d="M38 81 Q42 78 45 82 Q45 86 41 87 L38 85 Z" fill="#9c8a72" stroke="#15201f" strokeWidth="1.8" />
          <rect width="100" height="100" fill="url(#vignette)" />
        </g>
        <g id="av-you">
          <rect width="100" height="100" fill="#0b1518" />
          <g filter="url(#ink-rough)">
            <path d="M24 92 Q26 74 41 68 L59 68 Q74 74 76 92 Z" fill="#2c3336" stroke="#051115" strokeWidth="3.2" />
            <path d="M41 68 L59 68 L56 75 L44 75 Z" fill="#1e272b" stroke="#051115" strokeWidth="2" />
          </g>
          <g filter="url(#ink-soft)">
            <path d="M34 50 Q34 27 50 25 Q66 27 66 50 Q66 60 60 64 L40 64 Q34 60 34 50 Z" fill="#171f22" stroke="#051115" strokeWidth="3" />
          </g>
          <path d="M62 30 Q66 36 66 46" stroke="#e8be79" strokeWidth="1.8" fill="none" opacity="0.55" />
          <path d="M63 50 Q67 50 65.5 55" stroke="#8e7f69" strokeWidth="1.8" fill="none" opacity="0.7" />
          <path d="M58 72 Q66 74 70 78 L66 84 Q60 80 54 80 Z" fill="#2c3336" stroke="#051115" strokeWidth="2.4" />
          <path d="M66 78 Q72 74 76 78 Q78 82 74 85 Q68 86 65 82 Z" fill="#a28d70" stroke="#15201f" strokeWidth="2" />
          <g filter="url(#ink-soft)">
            <path d="M68 82 L78 68 L84 73 L74 87 Z" fill="#3a4a4d" stroke="#06171b" strokeWidth="2.2" />
            <path d="M77 67 L84 61 L89 66 L83 72 Z" fill="#4a5a5e" stroke="#06171b" strokeWidth="2" />
          </g>
          <circle cx="84" cy="64" r="3" fill="#ffe1a0" opacity="0.9" />
          <path d="M86 62 L99 44 L99 74 Z" fill="url(#lamp-beam)" opacity="0.9" />
          <rect width="100" height="100" fill="url(#vignette)" />
        </g>
        <g id="av-narration">
          <rect width="100" height="100" fill="#0b1518" />
          <circle cx="76" cy="26" r="26" fill="url(#lamp-glow)" opacity="0.2" />
          <g filter="url(#ink-rough)">
            <path d="M10 92 L10 62 Q28 55 50 55 Q72 55 90 62 L90 92 Z" fill="#0d181c" stroke="#051115" strokeWidth="2.6" />
            <path d="M42 55 L42 44 L58 44 L58 55 Z" fill="#0d181c" stroke="#051115" strokeWidth="2.4" />
            <path d="M36 45 L64 45 L50 35 Z" fill="#0a1417" stroke="#051115" strokeWidth="2.2" />
          </g>
          <circle cx="50" cy="50" r="4.6" fill="#101c1e" stroke="#3c4a45" strokeWidth="1.4" />
          <path d="M50 50 L50 46.8 M50 50 L52.6 51.6" stroke="#c9a260" strokeWidth="1.2" />
          <rect x="46" y="76" width="8" height="11" fill="#e6ad5c" opacity="0.75" />
          <rect x="46" y="76" width="8" height="11" fill="none" stroke="#051115" strokeWidth="1.6" />
          <circle cx="50" cy="81" r="13" fill="url(#lamp-glow)" opacity="0.3" />
          <ellipse cx="50" cy="70" rx="55" ry="14" fill="#8cb6b1" opacity="0.12" filter="url(#mid-blur)" />
          <g stroke="#6e8e85" strokeWidth="1.1" opacity="0.42">
            <path d="M14 12 L11 26 M31 8 L28 22 M47 14 L44 28 M63 10 L60 24 M79 14 L76 28 M91 8 L88 20" />
          </g>
          <rect width="100" height="100" fill="url(#vignette)" />
        </g>
        <g id="av-note">
          <rect width="100" height="100" fill="#0b1518" />
          <ellipse cx="52" cy="82" rx="32" ry="7" fill="#020809" opacity="0.6" />
          <g transform="rotate(-3 50 50)">
            <path d="M24 20 L76 20 L76 76 L24 76 Z" fill="#e3d3b3" stroke="#8a7a5e" strokeWidth="2" />
            <path d="M24 30 L76 30" stroke="#a89676" strokeWidth="1.2" opacity="0.7" />
            <path d="M31 40 L69 40 M31 49 L69 49 M31 58 L61 58" stroke="#b3a483" strokeWidth="1.1" opacity="0.85" />
            <path d="M32 37 L48 37 M32 46 L56 46 M32 55 L50 55" stroke="#3a3328" strokeWidth="1.8" opacity="0.9" />
          </g>
          <g filter="url(#ink-soft)">
            <path d="M47 79 L70 56 L76 62 L53 85 Z" fill="#b1975f" stroke="#241c12" strokeWidth="2.2" />
            <path d="M70 56 L76 62 L83 55 L77 49 Z" fill="#d9b98a" stroke="#241c12" strokeWidth="2" />
            <path d="M81 53 L86 48 L83 45 L79 49 Z" fill="#2a2118" stroke="#241c12" strokeWidth="1.6" />
          </g>
          <path d="M50 80 L71 59" stroke="#241c12" strokeWidth="1.2" opacity="0.45" />
          <rect width="100" height="100" fill="url(#vignette)" />
        </g>
        <g id="av-radio">
          <rect width="100" height="100" fill="#0b1518" />
          <circle cx="50" cy="44" r="34" fill="url(#cold-glow)" opacity="0.16" />
          <path d="M68 30 L83 14" stroke="#4a5a55" strokeWidth="2.2" />
          <circle cx="83" cy="13" r="1.7" fill="#8cb6b1" opacity="0.85" />
          <path d="M40 30 Q50 21 60 30" stroke="#06171b" strokeWidth="3" fill="none" />
          <ellipse cx="50" cy="84" rx="30" ry="6" fill="#020809" opacity="0.6" />
          <g filter="url(#ink-rough)">
            <path d="M27 32 L73 32 L76 78 L24 78 Z" fill="#3c4a46" stroke="#051115" strokeWidth="3" />
          </g>
          <path d="M33 42 L49 42 L49 66 L33 66 Z" fill="#16211f" stroke="#06171b" strokeWidth="1.6" />
          <g stroke="#4a5a55" strokeWidth="1.1" opacity="0.8">
            <path d="M35 46 L47 46 M35 50 L47 50 M35 54 L47 54 M35 58 L47 58 M35 62 L47 62" />
          </g>
          <circle cx="61" cy="50" r="8" fill="#101c1e" stroke="#b1975f" strokeWidth="2" />
          <circle cx="61" cy="50" r="8" fill="url(#cold-glow)" opacity="0.25" />
          <path d="M61 50 L66 45" stroke="#d6e7de" strokeWidth="1.6" />
          <circle cx="61" cy="66" r="4" fill="#2a3538" stroke="#b1975f" strokeWidth="1.6" />
          <path d="M61 66 L61 62.8" stroke="#8cb6b1" strokeWidth="1.4" />
          <circle cx="36" cy="72" r="2.2" fill="#d6e7de" opacity="0.9" />
          <rect width="100" height="100" fill="url(#vignette)" />
        </g>
      </defs>
    </svg>
  );
}
