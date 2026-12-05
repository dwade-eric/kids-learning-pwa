import type { DollhouseItem } from '../catalog'

const INK = '#7a5c4a'
const LINE_THIN = 1.25
const GOLD = '#eab949'
const GOLD_DARK = '#b8821c'

/**
 * High-craft 2.5D Sofas (T1–T5) with unmistakably distinct silhouettes & materials:
 * T1 木长凳 -> T2 布艺沙发 -> T3 真皮沙发 -> T4 云朵懒人沙发 -> T5 天鹅绒公主沙发
 */
function renderSofa(item: DollhouseItem, uid: string) {
  const { tier } = item

  // T1: 木长凳 — Warm Nordic slatted oak bench with curved wooden armrests & tied cream seat pad
  if (tier === 1) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-oak`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e6bd90" />
            <stop offset="55%" stopColor="#cc9765" />
            <stop offset="100%" stopColor="#a66f40" />
          </linearGradient>
        </defs>
        <ellipse cx="80" cy="138" rx="62" ry="9" fill="rgba(78,54,36,0.16)" />
        {/* Back recessed legs */}
        <rect x="28" y="96" width="7" height="38" rx="2.5" fill="#9a6539" stroke={INK} strokeWidth={LINE_THIN} />
        <rect x="125" y="96" width="7" height="38" rx="2.5" fill="#9a6539" stroke={INK} strokeWidth={LINE_THIN} />
        {/* Wooden slatted backrest */}
        <rect x="26" y="48" width="108" height="10" rx="4" fill={`url(#${uid}-oak)`} stroke={INK} strokeWidth="1.4" />
        {[38, 54, 70, 86, 102, 118].map((sx) => (
          <rect key={sx} x={sx} y="56" width="6" height="38" rx="2" fill="#d9a878" stroke={INK} strokeWidth="1.15" />
        ))}
        {/* Side wooden armrests */}
        <path d="M22,74 Q22,68 30,68 L36,68 L36,102 L22,102 Z" fill={`url(#${uid}-oak)`} stroke={INK} strokeWidth="1.4" />
        <path d="M138,74 Q138,68 130,68 L124,68 L124,102 L138,102 Z" fill={`url(#${uid}-oak)`} stroke={INK} strokeWidth="1.4" />
        {/* Bench seat base */}
        <rect x="20" y="96" width="120" height="14" rx="4" fill={`url(#${uid}-oak)`} stroke={INK} strokeWidth="1.5" />
        {/* Soft tied linen seat pad */}
        <rect x="30" y="88" width="100" height="12" rx="6" fill="#fff8ee" stroke="#c5a484" strokeWidth="1.3" />
        <line x1="64" y1="89" x2="64" y2="99" stroke="#e4cfb8" strokeWidth="1.2" />
        <line x1="96" y1="89" x2="96" y2="99" stroke="#e4cfb8" strokeWidth="1.2" />
        {/* Front legs */}
        <rect x="24" y="110" width="8" height="28" rx="3" fill="#be8452" stroke={INK} strokeWidth="1.4" />
        <rect x="128" y="110" width="8" height="28" rx="3" fill="#be8452" stroke={INK} strokeWidth="1.4" />
      </g>
    )
  }

  // T2: 布艺沙发 — Cozy Scandinavian cream/oatmeal 2-seater fabric sofa with mint knit throw & blush pillows
  if (tier === 2) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-fab`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fffdf9" />
            <stop offset="60%" stopColor="#f5eae0" />
            <stop offset="100%" stopColor="#e2d0be" />
          </linearGradient>
        </defs>
        <ellipse cx="80" cy="140" rx="66" ry="9" fill="rgba(78,56,42,0.16)" />
        {/* Tapered oak legs */}
        <path d="M28,124 L24,139 L31,139 L35,124 Z" fill="#c68f5d" stroke={INK} strokeWidth="1.2" />
        <path d="M132,124 L136,139 L129,139 L125,124 Z" fill="#c68f5d" stroke={INK} strokeWidth="1.2" />
        {/* Two plump fabric backrest cushions */}
        <rect x="24" y="46" width="56" height="48" rx="14" fill={`url(#${uid}-fab)`} stroke={INK} strokeWidth="1.5" />
        <rect x="80" y="46" width="56" height="48" rx="14" fill={`url(#${uid}-fab)`} stroke={INK} strokeWidth="1.5" />
        {/* Subtle stitch dimples */}
        <circle cx="52" cy="68" r="2" fill="#ccb59e" />
        <circle cx="108" cy="68" r="2" fill="#ccb59e" />
        {/* Pastel blush & butter throw pillows */}
        <rect x="30" y="64" width="24" height="22" rx="7" transform="rotate(-10 42 75)" fill="#f8c8d6" stroke={INK} strokeWidth="1.3" />
        <rect x="106" y="64" width="24" height="22" rx="7" transform="rotate(10 118 75)" fill="#ffe5a8" stroke={INK} strokeWidth="1.3" />
        {/* Thick plush seat cushions */}
        <rect x="24" y="88" width="56" height="22" rx="9" fill="#fffaf3" stroke={INK} strokeWidth="1.5" />
        <rect x="80" y="88" width="56" height="22" rx="9" fill="#fffaf3" stroke={INK} strokeWidth="1.5" />
        {/* Lower fabric base frame */}
        <rect x="18" y="108" width="124" height="18" rx="6" fill="#eadbc9" stroke={INK} strokeWidth="1.5" />
        {/* Rounded fabric armrests */}
        <rect x="12" y="72" width="18" height="52" rx="9" fill={`url(#${uid}-fab)`} stroke={INK} strokeWidth="1.5" />
        <rect x="130" y="72" width="18" height="52" rx="9" fill={`url(#${uid}-fab)`} stroke={INK} strokeWidth="1.5" />
        {/* Draped pastel-mint knitted throw blanket on right armrest */}
        <path d="M126,72 Q142,72 146,84 L144,116 Q134,120 124,114 Z" fill="#bce6d8" stroke="#7aa898" strokeWidth="1.3" />
        <line x1="128" y1="92" x2="143" y2="92" stroke="#ffffff" strokeWidth="1.5" opacity="0.7" />
        <line x1="127" y1="104" x2="142" y2="104" stroke="#ffffff" strokeWidth="1.5" opacity="0.7" />
      </g>
    )
  }

  // T3: 真皮沙发 — Rich caramel Chesterfield diamond-tufted leather sofa with rolled arms & brass nailheads
  if (tier === 3) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-lth`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d98c57" />
            <stop offset="48%" stopColor="#b36234" />
            <stop offset="100%" stopColor="#7f3e1d" />
          </linearGradient>
          <linearGradient id={`${uid}-lth2`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e59e6a" />
            <stop offset="100%" stopColor="#9e5229" />
          </linearGradient>
        </defs>
        <ellipse cx="80" cy="142" rx="68" ry="9" fill="rgba(72,40,22,0.22)" />
        {/* Dark walnut turned bun feet */}
        <ellipse cx="30" cy="136" rx="7" ry="6" fill="#5e3219" stroke={INK} strokeWidth="1.3" />
        <ellipse cx="130" cy="136" rx="7" ry="6" fill="#5e3219" stroke={INK} strokeWidth="1.3" />
        {/* High Chesterfield tufted leather backrest */}
        <path
          d="M22,92 L22,58 Q22,42 42,42 L118,42 Q138,42 138,58 L138,92 Z"
          fill={`url(#${uid}-lth)`}
          stroke="#5c311a"
          strokeWidth="1.6"
        />
        {/* Leather top gloss highlight */}
        <path d="M34,48 L126,48" stroke="#f5c095" strokeWidth="3.2" strokeLinecap="round" opacity="0.55" />
        {/* Diamond button tufting lines & buttons */}
        <path
          d="M44,54 L58,68 L72,54 L86,68 L100,54 L114,68 M44,82 L58,68 L72,82 L86,68 L100,82 L114,68"
          fill="none"
          stroke="#753819"
          strokeWidth="1.2"
          opacity="0.65"
        />
        {[
          [58, 68], [86, 68], [44, 54], [72, 54], [100, 54], [114, 68]
        ].map(([bx, by], i) => (
          <circle key={i} cx={bx} cy={by} r="2.3" fill="#6b3216" stroke="#e5a474" strokeWidth="0.7" />
        ))}
        {/* Plump triple leather seat cushions */}
        <rect x="24" y="88" width="38" height="22" rx="8" fill={`url(#${uid}-lth2)`} stroke="#5c311a" strokeWidth="1.5" />
        <rect x="61" y="88" width="38" height="22" rx="8" fill={`url(#${uid}-lth2)`} stroke="#5c311a" strokeWidth="1.5" />
        <rect x="98" y="88" width="38" height="22" rx="8" fill={`url(#${uid}-lth2)`} stroke="#5c311a" strokeWidth="1.5" />
        {/* Warm cream accent pillow */}
        <rect x="68" y="66" width="24" height="20" rx="6" fill="#fff3de" stroke="#8a5634" strokeWidth="1.3" />
        {/* Base fascia with brass studs */}
        <rect x="18" y="108" width="124" height="24" rx="5" fill={`url(#${uid}-lth)`} stroke="#5c311a" strokeWidth="1.5" />
        {/* Rolled scroll armrests with brass nailhead trim */}
        <path d="M10,74 C10,58 32,58 32,74 L32,126 L12,126 Z" fill={`url(#${uid}-lth2)`} stroke="#5c311a" strokeWidth="1.5" />
        <path d="M150,74 C150,58 128,58 128,74 L128,126 L148,126 Z" fill={`url(#${uid}-lth2)`} stroke="#5c311a" strokeWidth="1.5" />
        {[74, 84, 94, 104, 114].map((ny) => (
          <g key={ny}>
            <circle cx="16" cy={ny} r="1.8" fill={GOLD} />
            <circle cx="144" cy={ny} r="1.8" fill={GOLD} />
          </g>
        ))}
      </g>
    )
  }

  // T4: 云朵懒人沙发 — Ultra-fluffy billowy marshmallow cloud sofa with dreamy pastel star/moon cushions
  if (tier === 4) {
    return (
      <g>
        <defs>
          <radialGradient id={`${uid}-cld`} cx="45%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="68%" stopColor="#f4f8ff" />
            <stop offset="100%" stopColor="#d9e5f7" />
          </radialGradient>
        </defs>
        {/* Dreamy pastel rug shadow */}
        <ellipse cx="80" cy="140" rx="70" ry="11" fill="#dcecff" opacity="0.55" />
        {/* Billowy cloud backrest puffs */}
        <circle cx="38" cy="70" r="24" fill={`url(#${uid}-cld)`} stroke="#9bb2d4" strokeWidth="1.5" />
        <circle cx="122" cy="70" r="24" fill={`url(#${uid}-cld)`} stroke="#9bb2d4" strokeWidth="1.5" />
        <circle cx="62" cy="58" r="26" fill={`url(#${uid}-cld)`} stroke="#9bb2d4" strokeWidth="1.5" />
        <circle cx="98" cy="58" r="26" fill={`url(#${uid}-cld)`} stroke="#9bb2d4" strokeWidth="1.5" />
        <circle cx="80" cy="52" r="25" fill={`url(#${uid}-cld)`} stroke="#9bb2d4" strokeWidth="1.4" />
        {/* Hide internal overlap strokes for fluffy unified cloud look */}
        <ellipse cx="80" cy="74" rx="54" ry="22" fill="#fbfdff" />
        {/* Pastel star & heart pillows */}
        <polygon
          points="48,66 51,73 59,74 53,79 55,87 48,83 41,87 43,79 37,74 45,73"
          fill="#ffe48a"
          stroke="#c99938"
          strokeWidth="1.2"
        />
        <circle cx="110" cy="76" r="11" fill="#ffc4dc" stroke="#c9809c" strokeWidth="1.2" />
        <circle cx="80" cy="78" r="10" fill="#c7e8ff" stroke="#7eaed4" strokeWidth="1.2" />
        {/* Marshmallow puff armrests & deep sink-in cloud seat */}
        <ellipse cx="22" cy="100" rx="16" ry="20" fill={`url(#${uid}-cld)`} stroke="#9bb2d4" strokeWidth="1.5" />
        <ellipse cx="138" cy="100" rx="16" ry="20" fill={`url(#${uid}-cld)`} stroke="#9bb2d4" strokeWidth="1.5" />
        <rect x="26" y="90" width="36" height="36" rx="16" fill={`url(#${uid}-cld)`} stroke="#9bb2d4" strokeWidth="1.5" />
        <rect x="62" y="90" width="36" height="36" rx="16" fill={`url(#${uid}-cld)`} stroke="#9bb2d4" strokeWidth="1.5" />
        <rect x="98" y="90" width="36" height="36" rx="16" fill={`url(#${uid}-cld)`} stroke="#9bb2d4" strokeWidth="1.5" />
        {/* Fluffy lower cloud scallops */}
        <path
          d="M16,120 Q36,136 58,128 Q80,138 102,128 Q124,136 144,120 Q138,136 80,136 Q22,136 16,120 Z"
          fill="#e7f0fc"
          stroke="#9bb2d4"
          strokeWidth="1.3"
        />
      </g>
    )
  }

  // T5: 天鹅绒公主沙发 — Royal rose-velvet & gilded Rococo princess settee with jeweled crown, shell tufting & silk tassels
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-vel`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ff9bc4" />
          <stop offset="48%" stopColor="#e25892" />
          <stop offset="100%" stopColor="#a82d62" />
        </linearGradient>
        <linearGradient id={`${uid}-gld5`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff7c2" />
          <stop offset="45%" stopColor="#f4c752" />
          <stop offset="100%" stopColor="#b87e18" />
        </linearGradient>
      </defs>
      {/* Royal glow */}
      <ellipse cx="80" cy="142" rx="68" ry="10" fill="#f7c4e0" opacity="0.34" />
      {/* Gilded Rococo cabriole legs */}
      <path d="M28,124 Q20,136 26,144 L34,144 Q32,134 38,124 Z" fill={`url(#${uid}-gld5)`} stroke="#7d5210" strokeWidth="1.3" />
      <path d="M132,124 Q140,136 134,144 L126,144 Q128,134 122,124 Z" fill={`url(#${uid}-gld5)`} stroke="#7d5210" strokeWidth="1.3" />
      {/* Sculpted gilded-gold shell-arched backrest frame */}
      <path
        d="M20,94 C18,62 34,44 54,48 C62,32 98,32 106,48 C126,44 142,62 140,94 Z"
        fill={`url(#${uid}-gld5)`}
        stroke="#7d5210"
        strokeWidth="1.6"
      />
      {/* Jeweled royal crown crest */}
      <path
        d="M64,34 L67,18 L74,25 L80,14 L86,25 L93,18 L96,34 Z"
        fill={`url(#${uid}-gld5)`}
        stroke="#7d5210"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="80" cy="25" r="3.4" fill="#e54877" stroke="#fff7c8" strokeWidth="1" />
      <circle cx="70" cy="27" r="2" fill="#70d0ff" />
      <circle cx="90" cy="27" r="2" fill="#70d0ff" />
      {/* Plush rose-velvet scalloped shell backrest */}
      <path
        d="M26,92 C25,66 38,52 56,55 C64,40 96,40 104,55 C122,52 135,66 134,92 Z"
        fill={`url(#${uid}-vel)`}
        stroke="#8a2450"
        strokeWidth="1.3"
      />
      {/* Shell vertical velvet fluting lines */}
      <path d="M56,56 L58,90 M80,43 L80,90 M104,56 L102,90" stroke="#ffb8d6" strokeWidth="1.6" opacity="0.6" />
      {/* Satin pearl bolster pillows */}
      <ellipse cx="38" cy="86" rx="11" ry="8" fill="#fff5fa" stroke={`url(#${uid}-gld5)`} strokeWidth="1.6" />
      <ellipse cx="122" cy="86" rx="11" ry="8" fill="#fff5fa" stroke={`url(#${uid}-gld5)`} strokeWidth="1.6" />
      <polygon points="80,68 88,78 80,88 72,78" fill="#fff4c4" stroke={`url(#${uid}-gld5)`} strokeWidth="1.5" />
      {/* Curved gilded scroll armrests */}
      <path d="M10,82 C10,68 28,68 28,84 L28,118 L14,118 Z" fill={`url(#${uid}-gld5)`} stroke="#7d5210" strokeWidth="1.4" />
      <path d="M150,82 C150,68 132,68 132,84 L132,118 L146,118 Z" fill={`url(#${uid}-gld5)`} stroke="#7d5210" strokeWidth="1.4" />
      {/* Lush velvet seat cushion */}
      <rect x="22" y="90" width="116" height="22" rx="10" fill={`url(#${uid}-vel)`} stroke={`url(#${uid}-gld5)`} strokeWidth="2.2" />
      {/* Gilded apron with pearl garland & ruby centerpiece */}
      <path d="M18,112 L142,112 L138,128 Q80,136 22,128 Z" fill={`url(#${uid}-gld5)`} stroke="#7d5210" strokeWidth="1.5" />
      <path d="M30,120 Q80,130 130,120" fill="none" stroke="#fff7d4" strokeWidth="2.4" strokeDasharray="1 6" strokeLinecap="round" />
      <circle cx="80" cy="122" r="4.5" fill="#e54877" stroke="#fff7c8" strokeWidth="1.2" />
    </g>
  )
}

/** T1–T5 Distinct Ceiling Light Illustrations: Edison Bulb -> Pendant -> Petal -> Crystal Chandelier -> Celestial Astrolabe */
function renderCeilingLight(item: DollhouseItem, uid: string, isNight: boolean) {
  const { tier, primaryColor: c1, accentColor: c2 } = item

  // T1: Simple vintage Edison bulb on braided cord
  if (tier === 1) {
    return (
      <g>
        {isNight && <circle cx="80" cy="94" r="52" fill="#ffe98f" opacity="0.45" />}
        <rect x="70" y="6" width="20" height="8" rx="3" fill="#b88456" stroke={INK} strokeWidth="2" />
        <line x1="80" y1="14" x2="80" y2="56" stroke={INK} strokeWidth="3.2" />
        <rect x="71" y="54" width="18" height="16" rx="3" fill="#c99b52" stroke={INK} strokeWidth="2.2" />
        <path d="M72,70 C58,78 58,108 80,114 C102,108 102,78 88,70 Z" fill="#fff9d6" stroke={INK} strokeWidth="2.4" />
        {/* Glowing filament */}
        <path d="M74,76 L76,94 Q80,86 84,94 L86,76" fill="none" stroke="#f29f24" strokeWidth="2.2" strokeLinecap="round" />
        <ellipse cx="72" cy="84" rx="4" ry="9" fill="#ffffff" opacity="0.8" transform="rotate(-15 72 84)" />
      </g>
    )
  }

  // T2: Warm pleated ceramic/fabric pendant shade
  if (tier === 2) {
    return (
      <g>
        {isNight && <polygon points="40,94 120,94 146,154 14,154" fill="#fff2b0" opacity="0.32" />}
        <line x1="80" y1="6" x2="80" y2="44" stroke={INK} strokeWidth="3.2" />
        <rect x="70" y="42" width="20" height="12" rx="4" fill={GOLD} stroke={INK} strokeWidth="2" />
        <path d="M58,52 L102,52 L128,96 L32,96 Z" fill={`url(#${uid}-main)`} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
        <ellipse cx="80" cy="96" rx="48" ry="8" fill="#fff3c2" stroke={INK} strokeWidth="2" />
        <circle cx="80" cy="96" r="10" fill="#fffbe0" stroke={GOLD_DARK} strokeWidth="1.8" />
      </g>
    )
  }

  // T3: Layered sculpted porcelain flower-petal chandelier
  if (tier === 3) {
    return (
      <g>
        <circle cx="80" cy="86" r="56" fill="#fff2b8" opacity={isNight ? 0.45 : 0.22} />
        <line x1="80" y1="6" x2="80" y2="42" stroke={GOLD_DARK} strokeWidth="3.5" />
        <circle cx="80" cy="44" r="7" fill={GOLD} stroke={INK} strokeWidth="2" />
        {/* 3 curved brass arms */}
        <path d="M80,50 Q48,54 36,80" fill="none" stroke={GOLD_DARK} strokeWidth="3" />
        <path d="M80,50 Q112,54 124,80" fill="none" stroke={GOLD_DARK} strokeWidth="3" />
        <line x1="80" y1="50" x2="80" y2="86" stroke={GOLD_DARK} strokeWidth="3" />
        {/* Sculpted flower petal cups */}
        {[[36, 80], [80, 92], [124, 80]].map(([px, py], i) => (
          <g key={i} transform={`translate(${px}, ${py})`}>
            <path d="M-16,4 Q-14,-14 0,-18 Q14,-14 16,4 Q0,10 -16,4 Z" fill={c2} stroke={INK} strokeWidth="2" />
            <circle cx="0" cy="6" r="6" fill="#fff7b8" stroke={GOLD_DARK} strokeWidth="1.5" />
          </g>
        ))}
      </g>
    )
  }

  // T4: Ornate multi-tiered European crystal chandelier with S-scroll gold arms & faceted teardrops
  if (tier === 4) {
    return (
      <g>
        <circle cx="80" cy="88" r="66" fill="#ffe794" opacity={isNight ? 0.52 : 0.28} />
        {/* Chain & central crystal column */}
        <line x1="80" y1="4" x2="80" y2="40" stroke={GOLD_DARK} strokeWidth="3.5" strokeDasharray="5 3" />
        <polygon points="80,34 90,54 80,74 70,54" fill="#dff6ff" stroke={GOLD_DARK} strokeWidth="2" />
        <circle cx="80" cy="84" r="10" fill={GOLD} stroke={GOLD_DARK} strokeWidth="2" />
        {/* 4 ornate S-scroll golden arms */}
        <path d="M72,82 C44,96 30,84 24,68" fill="none" stroke={GOLD} strokeWidth="4" strokeLinecap="round" />
        <path d="M88,82 C116,96 130,84 136,68" fill="none" stroke={GOLD} strokeWidth="4" strokeLinecap="round" />
        <path d="M74,84 C56,104 48,96 46,82" fill="none" stroke={GOLD} strokeWidth="3.5" strokeLinecap="round" />
        <path d="M86,84 C104,104 112,96 114,82" fill="none" stroke={GOLD} strokeWidth="3.5" strokeLinecap="round" />
        {/* Draped crystal bead garlands */}
        <path d="M24,74 Q52,110 80,96 Q108,110 136,74" fill="none" stroke="#c8f0ff" strokeWidth="2.8" strokeDasharray="3 4" />
        {/* Candle sleeves & warm flames */}
        {[[24, 68], [46, 82], [114, 82], [136, 68]].map(([cx, cy], idx) => (
          <g key={idx} transform={`translate(${cx}, ${cy})`}>
            <ellipse cx="0" cy="2" rx="8" ry="3" fill={GOLD} stroke={GOLD_DARK} strokeWidth="1.4" />
            <rect x="-3" y="-12" width="6" height="14" rx="2" fill="#fffdf5" stroke={INK} strokeWidth="1.2" />
            <path d="M0,-22 C4,-18 4,-12 0,-11 C-4,-12 -4,-18 0,-22 Z" fill="#ffe169" />
          </g>
        ))}
        {/* Faceted crystal teardrop prisms */}
        {[[24, 96], [52, 114], [80, 126], [108, 114], [136, 96]].map(([dx, dy], idx) => (
          <polygon
            key={idx}
            points={`${dx},${dy - 10} ${dx + 5},${dy} ${dx},${dy + 10} ${dx - 5},${dy}`}
            fill="#e6f9ff"
            stroke="#7cb8d4"
            strokeWidth="1.4"
          />
        ))}
      </g>
    )
  }

  // T5: Celestial orbiting astrolabe magical chandelier
  return (
    <g>
      <circle cx="80" cy="84" r="68" fill="#c7b8ff" opacity={isNight ? 0.45 : 0.26} />
      <line x1="80" y1="4" x2="80" y2="34" stroke={GOLD} strokeWidth="3.5" />
      <ellipse cx="80" cy="84" rx="56" ry="22" fill="none" stroke={GOLD} strokeWidth="3.5" transform="rotate(-18 80 84)" />
      <ellipse cx="80" cy="84" rx="56" ry="22" fill="none" stroke="#a6e3ff" strokeWidth="3" transform="rotate(18 80 84)" />
      <circle cx="80" cy="84" r="22" fill="#fff4c4" stroke={GOLD_DARK} strokeWidth="2.4" />
      {/* Crescent moon & hanging stars */}
      <path d="M74,72 A12,12 0 1 0 90,90 A9,9 0 1 1 74,72 Z" fill={GOLD} stroke={GOLD_DARK} strokeWidth="1.4" />
      {[[34, 112], [80, 134], [126, 112]].map(([sx, sy], idx) => (
        <g key={idx}>
          <line x1={sx} y1={sy - 26} x2={sx} y2={sy - 8} stroke={GOLD} strokeWidth="1.6" />
          <polygon
            points={`${sx},${sy - 9} ${sx + 3},${sy - 3} ${sx + 9},${sy} ${sx + 3},${sy + 3} ${sx},${sy + 9} ${sx - 3},${sy + 3} ${sx - 9},${sy} ${sx - 3},${sy - 3}`}
            fill="#fff7b8"
            stroke={GOLD_DARK}
            strokeWidth="1.2"
          />
        </g>
      ))}
    </g>
  )
}

/**
 * 2.5D Three-Quarter Perspective Bed:
 * T1 kept unchanged; T2–T5 each have a completely distinct silhouette & material!
 */
function renderBed(item: DollhouseItem, uid: string) {
  const { tier, primaryColor: c1, accentColor: c2 } = item

  // T1: 木板床 (kept unchanged!)
  if (tier === 1) {
    return (
      <g>
        <polygon points="14,112 72,144 150,136 150,126 76,134 18,104" fill="rgba(60,40,25,0.16)" />
        <path d="M22,82 L22,48 Q38,38 54,48 Q68,38 86,48 L86,82 Z" fill="#dfb990" stroke={INK} strokeWidth={LINE_THIN} />
        <polygon points="20,82 86,74 148,96 76,108" fill={c1} stroke={INK} strokeWidth={LINE_THIN} />
        <polygon points="34,84 88,77 132,94 78,103" fill={c2} opacity="0.28" />
        <polygon points="20,82 76,108 76,116 20,90" fill="#c95c7a" stroke={INK} strokeWidth={LINE_THIN} />
        <polygon points="76,108 148,96 148,104 76,116" fill={c1} stroke={INK} strokeWidth={LINE_THIN} />
        <polygon points="20,90 76,116 76,140 20,110" fill="#c79f74" stroke={INK} strokeWidth={LINE_THIN} />
        <polygon points="76,116 148,104 148,132 76,140" fill="#dfb990" stroke={INK} strokeWidth={LINE_THIN} />
        <line x1="24" y1="100" x2="72" y2="124" stroke={INK} strokeWidth="0.9" opacity="0.45" />
        <polygon points="32,78 58,74 72,82 48,88" fill="#b3928d" stroke={INK} strokeWidth={LINE_THIN} />
        <polygon points="62,74 86,70 100,78 76,83" fill="#c4a39e" stroke={INK} strokeWidth={LINE_THIN} />
      </g>
    )
  }

  // T2: 布艺软床 — soft rounded cream/sky-blue upholstered bed with cozy checkered quilt
  if (tier === 2) {
    return (
      <g>
        <polygon points="14,114 74,146 150,136 150,126 76,136 18,106" fill="rgba(60,40,25,0.16)" />
        {/* Wooden bun feet */}
        <rect x="22" y="112" width="7" height="10" rx="2" fill="#9e6d47" />
        <rect x="72" y="136" width="8" height="10" rx="2" fill="#9e6d47" />
        <rect x="138" y="128" width="8" height="10" rx="2" fill="#9e6d47" />
        {/* Rounded cloud-padded fabric headboard */}
        <path d="M18,86 L18,46 Q18,34 34,34 L76,34 Q90,34 90,46 L90,82 Z" fill="#f7ebd9" stroke={INK} strokeWidth={LINE_THIN} />
        <line x1="42" y1="36" x2="42" y2="78" stroke="#d9c6ad" strokeWidth="1.5" />
        <line x1="66" y1="36" x2="66" y2="76" stroke="#d9c6ad" strokeWidth="1.5" />
        {/* Upholstered bed base */}
        <polygon points="18,92 76,120 76,138 18,112" fill="#dfd0be" stroke={INK} strokeWidth={LINE_THIN} />
        <polygon points="76,120 148,106 148,128 76,138" fill="#f0e4d4" stroke={INK} strokeWidth={LINE_THIN} />
        {/* Soft pastel checkered duvet */}
        <polygon points="18,82 88,72 148,96 76,112" fill="#a8d8f0" stroke={INK} strokeWidth={LINE_THIN} />
        <polygon points="44,78 96,75 126,90 74,98" fill="#fff5e6" opacity="0.65" />
        <polygon points="18,82 76,112 76,122 18,92" fill="#7fb8d9" stroke={INK} strokeWidth={LINE_THIN} />
        <polygon points="76,112 148,96 148,108 76,122" fill="#96cce8" stroke={INK} strokeWidth={LINE_THIN} />
        {/* Fluffy cream pillows */}
        <ellipse cx="44" cy="76" rx="18" ry="8" fill="#ffffff" stroke={INK} strokeWidth={LINE_THIN} transform="rotate(-12 44 76)" />
        <ellipse cx="76" cy="71" rx="18" ry="8" fill="#fff3dc" stroke={INK} strokeWidth={LINE_THIN} transform="rotate(-10 76 71)" />
      </g>
    )
  }

  // T3: 皮质大床 — luxury tufted cognac leather sleigh bed with curved footboard & satin throw
  if (tier === 3) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-leather`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#b86b43" />
            <stop offset="100%" stopColor="#6e361b" />
          </linearGradient>
        </defs>
        <polygon points="12,116 74,148 152,136 152,126 76,136 16,106" fill="rgba(60,40,25,0.2)" />
        {/* Curved sleigh headboard */}
        <path d="M16,84 Q8,54 20,34 L84,28 Q94,48 90,78 Z" fill={`url(#${uid}-leather)`} stroke={INK} strokeWidth={LINE_THIN} />
        {/* Diamond leather tufting */}
        {[[34, 48], [52, 46], [70, 44], [38, 64], [56, 62], [74, 60]].map(([tx, ty], i) => (
          <circle key={i} cx={tx} cy={ty} r="2.2" fill="#471f0c" stroke="#d9966e" strokeWidth="0.7" />
        ))}
        {/* Satin cream mattress + burgundy throw */}
        <polygon points="20,82 88,72 146,94 76,110" fill="#fff7ed" stroke={INK} strokeWidth={LINE_THIN} />
        <polygon points="44,94 112,82 146,94 76,110" fill="#9c324a" stroke={INK} strokeWidth={LINE_THIN} />
        {/* Leather sleigh base & curved footboard */}
        <polygon points="18,90 76,118 76,140 18,112" fill="#7a3e20" stroke={INK} strokeWidth={LINE_THIN} />
        <path d="M76,112 Q112,102 150,92 L152,128 Q112,138 76,140 Z" fill="#96502c" stroke={INK} strokeWidth={LINE_THIN} />
        {/* Cylindrical leather bolster + satin pillows */}
        <ellipse cx="48" cy="76" rx="18" ry="8" fill="#f7e4d4" stroke={INK} strokeWidth={LINE_THIN} transform="rotate(-10 48 76)" />
        <ellipse cx="78" cy="70" rx="17" ry="8" fill="#f7e4d4" stroke={INK} strokeWidth={LINE_THIN} transform="rotate(-10 78 70)" />
        <ellipse cx="64" cy="84" rx="20" ry="6" fill="#c95b74" stroke={INK} strokeWidth={LINE_THIN} transform="rotate(-10 64 84)" />
      </g>
    )
  }

  // T4: 公主床 — ornate gilded crown four-poster canopy bed with draped pink tulle curtains & ruffle skirt
  if (tier === 4) {
    return (
      <g>
        <polygon points="14,116 74,148 152,138 152,128 76,138 18,108" fill="rgba(60,40,25,0.18)" />
        {/* Back gilded canopy posts */}
        <line x1="22" y1="18" x2="22" y2="112" stroke={GOLD} strokeWidth="4.5" />
        <line x1="88" y1="16" x2="88" y2="86" stroke={GOLD} strokeWidth="4" />
        {/* Crown canopy roof + sheer draped curtains */}
        <path d="M18,22 Q54,6 90,18 L148,28 Q110,16 74,30 Z" fill="#f7a8c4" stroke={GOLD_DARK} strokeWidth="1.8" />
        <polygon points="62,14 68,4 74,14 80,4 86,14" fill={GOLD} stroke={GOLD_DARK} strokeWidth="1.4" />
        <path d="M22,26 Q38,62 20,104 L14,104 Q24,62 18,26 Z" fill="#ffd9e8" opacity="0.86" stroke="#d98aa8" strokeWidth="1" />
        <path d="M146,32 Q132,74 148,120 L152,120 Q140,74 148,32 Z" fill="#ffd9e8" opacity="0.86" stroke="#d98aa8" strokeWidth="1" />
        {/* Heart-crest gilded headboard */}
        <path d="M24,84 L24,48 Q56,30 88,48 L88,82 Z" fill="#f79eb8" stroke={GOLD_DARK} strokeWidth="2" />
        <path d="M56,64 C48,56 46,48 52,46 C55,45 56,48 56,49 C56,48 57,45 60,46 C66,48 64,56 56,64 Z" fill={GOLD} />
        {/* Pink satin blanket + lacy bed skirt */}
        <polygon points="20,84 88,74 146,96 76,112" fill="#f58ab0" stroke={INK} strokeWidth={LINE_THIN} />
        <polygon points="20,84 76,112 76,138 20,112" fill="#ffd9e6" stroke={INK} strokeWidth={LINE_THIN} />
        <polygon points="76,112 146,96 146,128 76,138" fill="#ffe8f0" stroke={INK} strokeWidth={LINE_THIN} />
        {/* Front gilded canopy posts */}
        <line x1="74" y1="28" x2="74" y2="142" stroke={GOLD} strokeWidth="4.5" />
        <line x1="146" y1="28" x2="146" y2="132" stroke={GOLD} strokeWidth="4.5" />
        {/* Plush pink & white pillows */}
        <ellipse cx="46" cy="76" rx="17" ry="8" fill="#ffffff" stroke={INK} strokeWidth={LINE_THIN} transform="rotate(-10 46 76)" />
        <ellipse cx="76" cy="72" rx="17" ry="8" fill="#ffe3ee" stroke={INK} strokeWidth={LINE_THIN} transform="rotate(-10 76 72)" />
      </g>
    )
  }

  // T5: 星河梦幻床 — celestial glowing crescent-moon & galaxy cloud bed!
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-galaxy`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#463f9e" />
          <stop offset="52%" stopColor="#7c5bc4" />
          <stop offset="100%" stopColor="#d96eb4" />
        </linearGradient>
      </defs>
      <ellipse cx="82" cy="138" rx="68" ry="12" fill="rgba(72,56,140,0.24)" />
      {/* Glowing giant golden crescent moon headboard! */}
      <path
        d="M52,14 A42,42 0 1 0 94,76 A32,32 0 1 1 52,14 Z"
        fill={GOLD}
        stroke={GOLD_DARK}
        strokeWidth="2"
      />
      {/* Hanging golden stars from moon tip */}
      <line x1="52" y1="20" x2="52" y2="44" stroke={GOLD} strokeWidth="1.5" />
      <polygon points="52,40 55,46 61,47 56,51 58,57 52,54 46,57 48,51 43,47 49,46" fill="#fff7b8" stroke={GOLD_DARK} strokeWidth="1" />
      {/* Fluffy cloud base cradling the bed */}
      <circle cx="32" cy="116" r="18" fill="#fff7fc" stroke="#d2c4e8" strokeWidth="1.6" />
      <circle cx="62" cy="128" r="20" fill="#ffffff" stroke="#d2c4e8" strokeWidth="1.6" />
      <circle cx="96" cy="126" r="20" fill="#fff7fc" stroke="#d2c4e8" strokeWidth="1.6" />
      <circle cx="130" cy="116" r="18" fill="#ffffff" stroke="#d2c4e8" strokeWidth="1.6" />
      {/* Galaxy silk mattress & starry blanket */}
      <polygon points="22,86 88,74 148,96 78,114" fill={`url(#${uid}-galaxy)`} stroke={GOLD_DARK} strokeWidth="1.6" />
      {/* Twinkling stars across galaxy blanket */}
      {[[66, 92], [86, 86], [108, 94], [92, 102], [124, 96]].map(([sx, sy], i) => (
        <circle key={i} cx={sx} cy={sy} r={i % 2 === 0 ? 2.6 : 1.8} fill="#fff7b8" />
      ))}
      <ellipse cx="48" cy="78" rx="17" ry="8" fill="#e8e2ff" stroke={GOLD_DARK} strokeWidth="1.2" transform="rotate(-10 48 78)" />
      <ellipse cx="78" cy="72" rx="16" ry="8" fill="#ffdbf2" stroke={GOLD_DARK} strokeWidth="1.2" transform="rotate(-10 78 72)" />
    </g>
  )
}

export function renderFurnitureOrFacilityGraphic(item: DollhouseItem, isNight: boolean) {
  const { familyId, template, primaryColor: c1, accentColor: c2, tier } = item
  const uid = `dhf-${item.id}`
  const wood = tier === 1 ? '#c68f60' : tier === 2 ? '#b87c4f' : tier === 3 ? '#dfbf9b' : GOLD
  const trim = tier >= 4 ? GOLD : '#f5e4cf'

  if (template === 'sofa') return renderSofa(item, uid)
  if (template === 'ceiling-light') return renderCeilingLight(item, uid, isNight)
  if (template === 'bed') return renderBed(item, uid)

  // Family-specific high-craft indoor furniture
  if (familyId === 'rocking-chair') {
    return (
      <g>
        <ellipse cx="80" cy="144" rx="52" ry="8" fill="rgba(72,44,24,0.22)" />
        {/* Curved wooden rockers */}
        <path d="M24,132 Q80,152 136,132" fill="none" stroke="#996138" strokeWidth="7" strokeLinecap="round" />
        <line x1="50" y1="100" x2="48" y2="136" stroke={INK} strokeWidth="5" />
        <line x1="110" y1="100" x2="112" y2="136" stroke={INK} strokeWidth="5" />
        <rect x="40" y="34" width="80" height="58" rx="14" fill={`url(#${uid}-main)`} stroke={INK} strokeWidth="2.6" />
        <rect x="34" y="84" width="92" height="22" rx="10" fill={c1} stroke={INK} strokeWidth="2.6" />
        <path d="M44,72 Q80,58 116,72 L112,92 L48,92 Z" fill={c2} stroke={INK} strokeWidth="1.8" />
      </g>
    )
  }

  if (familyId === 'beanbag') {
    return (
      <g>
        <ellipse cx="80" cy="140" rx="54" ry="10" fill="rgba(72,44,24,0.22)" />
        <path
          d="M36,128 C22,110 30,68 58,48 C70,40 90,40 102,48 C130,68 138,110 124,128 C108,142 52,142 36,128 Z"
          fill={`url(#${uid}-main)`}
          stroke={INK}
          strokeWidth="2.6"
        />
        <ellipse cx="74" cy="94" rx="28" ry="16" fill={c2} opacity="0.55" />
      </g>
    )
  }

  if (familyId === 'hanging-chair') {
    return (
      <g>
        <ellipse cx="80" cy="144" rx="44" ry="8" fill="rgba(72,44,24,0.22)" />
        <path d="M80,142 L116,142 M104,142 Q132,80 108,22 Q92,12 80,20" fill="none" stroke={INK} strokeWidth="6" strokeLinecap="round" />
        <line x1="80" y1="20" x2="80" y2="42" stroke={INK} strokeWidth="3" />
        <ellipse cx="80" cy="84" rx="38" ry="44" fill={`url(#${uid}-main)`} stroke={INK} strokeWidth="2.8" />
        <ellipse cx="80" cy="96" rx="28" ry="22" fill={c2} stroke={INK} strokeWidth="2" />
      </g>
    )
  }

  if (familyId === 'record-player') {
    return (
      <g>
        <ellipse cx="80" cy="142" rx="48" ry="9" fill="rgba(72,44,24,0.22)" />
        <rect x="30" y="92" width="100" height="46" rx="7" fill={wood} stroke={INK} strokeWidth="2.6" />
        {/* Spinning black vinyl disc */}
        <ellipse cx="78" cy="90" rx="34" ry="10" fill="#2b2626" stroke={INK} strokeWidth="2" />
        <ellipse cx="78" cy="90" rx="10" ry="3.5" fill="#e65c78" />
        {/* Classic brass gramophone horn */}
        <path d="M98,88 C118,74 114,44 92,36" fill="none" stroke={GOLD_DARK} strokeWidth="6" strokeLinecap="round" />
        <path d="M92,36 L44,18 C32,36 38,62 56,68 L94,48 Z" fill={GOLD} stroke={GOLD_DARK} strokeWidth="2.4" />
      </g>
    )
  }

  if (familyId === 'tv-stand') {
    return (
      <g>
        <ellipse cx="80" cy="142" rx="64" ry="9" fill="rgba(72,44,24,0.22)" />
        <rect x="20" y="96" width="120" height="42" rx="6" fill={wood} stroke={INK} strokeWidth="2.6" />
        <rect x="30" y="106" width="44" height="22" rx="3" fill={c2} stroke={INK} strokeWidth="1.8" />
        <rect x="86" y="106" width="44" height="22" rx="3" fill={c2} stroke={INK} strokeWidth="1.8" />
        {/* TV screen */}
        <rect x="28" y="28" width="104" height="62" rx="7" fill="#323846" stroke={INK} strokeWidth="2.8" />
        <rect x="35" y="35" width="90" height="48" rx="4" fill={tier >= 4 ? '#3c3278' : '#7cc8f0'} />
        <circle cx="80" cy="58" r="14" fill="#fff5b8" opacity="0.7" />
        <rect x="70" y="90" width="20" height="8" fill="#525a69" />
      </g>
    )
  }

  if (familyId === 'dining-table') {
    return (
      <g>
        <polygon points="14,136 146,136 154,122 24,122" fill="rgba(60,40,25,0.14)" />
        {/* Left & Right 3/4 angled chairs */}
        <g transform="translate(-14, 16) scale(0.76)">
          <rect x="28" y="64" width="6" height="72" fill="#b8a098" stroke={INK} strokeWidth={LINE_THIN} />
          <rect x="48" y="64" width="6" height="64" fill="#9c867e" stroke={INK} strokeWidth={LINE_THIN} />
          <polygon points="28,104 66,98 76,108 36,114" fill="#f07e2b" stroke={INK} strokeWidth={LINE_THIN} />
          <rect x="36" y="114" width="6" height="28" fill="#c9b2aa" stroke={INK} strokeWidth={LINE_THIN} />
        </g>
        {/* 4 depth-offset perspective table legs */}
        <rect x="38" y="74" width="6" height="52" fill="#b0918a" stroke={INK} strokeWidth={LINE_THIN} />
        <rect x="128" y="84" width="6" height="44" fill="#b0918a" stroke={INK} strokeWidth={LINE_THIN} />
        {/* Perspective trapezoidal tabletop (top + front edge + side edge) */}
        <polygon points="18,74 42,60 144,72 118,88" fill="#ebd2d5" stroke={INK} strokeWidth={LINE_THIN} />
        <polygon points="18,74 118,88 118,95 18,81" fill="#d4b3b8" stroke={INK} strokeWidth={LINE_THIN} />
        <polygon points="118,88 144,72 144,79 118,95" fill="#bfa0a5" stroke={INK} strokeWidth={LINE_THIN} />
        {/* Front legs */}
        <rect x="24" y="82" width="7" height="54" fill="#cfaeb3" stroke={INK} strokeWidth={LINE_THIN} />
        <rect x="110" y="94" width="7" height="46" fill="#cfaeb3" stroke={INK} strokeWidth={LINE_THIN} />
        {/* Tableware */}
        <ellipse cx="64" cy="72" rx="12" ry="4" fill="#ffffff" stroke={INK} strokeWidth="0.9" />
        <ellipse cx="102" cy="77" rx="12" ry="4" fill="#ffffff" stroke={INK} strokeWidth="0.9" />
      </g>
    )
  }

  if (familyId === 'dessert-cart') {
    return (
      <g>
        <ellipse cx="80" cy="144" rx="52" ry="8" fill="rgba(72,44,24,0.22)" />
        <path d="M24,42 L34,42 L34,126 M126,56 L126,126" fill="none" stroke={GOLD_DARK} strokeWidth="5" strokeLinecap="round" />
        <rect x="30" y="56" width="100" height="10" rx="4" fill={c1} stroke={INK} strokeWidth="2.2" />
        <rect x="30" y="100" width="100" height="10" rx="4" fill={c1} stroke={INK} strokeWidth="2.2" />
        <circle cx="44" cy="132" r="10" fill={GOLD} stroke={INK} strokeWidth="2.4" />
        <circle cx="116" cy="132" r="10" fill={GOLD} stroke={INK} strokeWidth="2.4" />
        {/* Pastries on top */}
        <circle cx="62" cy="48" r="9" fill="#f7a8be" stroke={INK} strokeWidth="1.8" />
        <circle cx="96" cy="48" r="10" fill="#fff2b8" stroke={INK} strokeWidth="1.8" />
      </g>
    )
  }

  if (familyId === 'instrument' && tier === 5) {
    // T5 Starlight Golden Harp
    return (
      <g>
        <ellipse cx="80" cy="144" rx="42" ry="8" fill="rgba(72,44,24,0.24)" />
        <path d="M44,136 L44,24 Q96,12 124,52 L66,136 Z" fill="none" stroke={GOLD} strokeWidth="9" strokeLinejoin="round" />
        <path d="M44,136 L44,24 Q96,12 124,52 L66,136 Z" fill="none" stroke={GOLD_DARK} strokeWidth="2.2" />
        {[58, 70, 82, 94, 106].map((sx) => (
          <line key={sx} x1={sx} y1="30" x2={sx} y2={132 - (sx - 50) * 0.9} stroke="#fff7c4" strokeWidth="1.8" />
        ))}
        <rect x="36" y="132" width="44" height="10" rx="4" fill={GOLD} stroke={GOLD_DARK} strokeWidth="2" />
      </g>
    )
  }

  if (familyId === 'easel') {
    return (
      <g>
        <ellipse cx="80" cy="144" rx="44" ry="8" fill="rgba(72,44,24,0.22)" />
        <line x1="80" y1="20" x2="40" y2="142" stroke={wood} strokeWidth="6" strokeLinecap="round" />
        <line x1="80" y1="20" x2="120" y2="142" stroke={wood} strokeWidth="6" strokeLinecap="round" />
        <rect x="38" y="34" width="84" height="68" rx="4" fill="#fffdf7" stroke={INK} strokeWidth="2.6" />
        {/* Colorful rainbow painting on canvas */}
        <path d="M48,86 A32,32 0 0 1 112,86" fill="none" stroke="#f27490" strokeWidth="6" />
        <path d="M56,86 A24,24 0 0 1 104,86" fill="none" stroke="#ffd25a" strokeWidth="6" />
        <path d="M64,86 A16,16 0 0 1 96,86" fill="none" stroke="#75c7f0" strokeWidth="6" />
        <rect x="32" y="100" width="96" height="8" rx="3" fill={wood} stroke={INK} strokeWidth="2" />
      </g>
    )
  }

  if (familyId === 'telescope') {
    return (
      <g>
        <ellipse cx="80" cy="144" rx="44" ry="8" fill="rgba(72,44,24,0.22)" />
        <line x1="80" y1="74" x2="46" y2="142" stroke={wood} strokeWidth="6" strokeLinecap="round" />
        <line x1="80" y1="74" x2="80" y2="142" stroke={wood} strokeWidth="5" strokeLinecap="round" />
        <line x1="80" y1="74" x2="114" y2="142" stroke={wood} strokeWidth="6" strokeLinecap="round" />
        <g transform="rotate(-28 80 64)">
          <rect x="30" y="54" width="96" height="22" rx="6" fill={c1} stroke={INK} strokeWidth="2.6" />
          <rect x="114" y="50" width="16" height="30" rx="4" fill={c2} stroke={INK} strokeWidth="2.4" />
          <rect x="20" y="58" width="14" height="14" rx="3" fill={GOLD} stroke={INK} strokeWidth="2" />
        </g>
      </g>
    )
  }

  if (familyId === 'coat-rack') {
    return (
      <g>
        <ellipse cx="80" cy="144" rx="34" ry="7" fill="rgba(72,44,24,0.22)" />
        <line x1="80" y1="24" x2="80" y2="140" stroke={wood} strokeWidth="7" strokeLinecap="round" />
        <path d="M52,142 Q80,126 108,142" fill="none" stroke={wood} strokeWidth="6" strokeLinecap="round" />
        <path d="M80,50 L54,32 M80,58 L108,38 M80,74 L56,62" stroke={wood} strokeWidth="5" strokeLinecap="round" />
        {/* Cute hat hanging on hook */}
        <ellipse cx="108" cy="40" rx="16" ry="6" fill="#f29db6" stroke={INK} strokeWidth="1.8" />
        <path d="M98,40 Q108,22 118,40 Z" fill="#f7b8cc" stroke={INK} strokeWidth="1.8" />
      </g>
    )
  }

  if (familyId === 'screen') {
    return (
      <g>
        <ellipse cx="80" cy="144" rx="64" ry="8" fill="rgba(72,44,24,0.22)" />
        {[22, 60, 98].map((px, i) => (
          <g key={i}>
            <rect x={px} y="24" width="38" height="114" rx="5" fill={wood} stroke={INK} strokeWidth="2.4" />
            <rect x={px + 5} y="30" width="28" height="98" rx="3" fill={c2} stroke={INK} strokeWidth="1.5" />
            <circle cx={px + 19} cy={60 + i * 16} r="7" fill={c1} opacity="0.85" />
          </g>
        ))}
      </g>
    )
  }

  if (familyId === 'aquarium') {
    return (
      <g>
        <ellipse cx="80" cy="144" rx="56" ry="9" fill="rgba(72,44,24,0.22)" />
        <rect x="26" y="88" width="108" height="52" rx="6" fill={wood} stroke={INK} strokeWidth="2.5" />
        <rect x="20" y="26" width="120" height="64" rx="8" fill="#8ee0fa" stroke={INK} strokeWidth="2.8" />
        <path d="M22,74 Q54,68 84,76 T138,74 L138,88 L22,88 Z" fill="#f2d699" />
        {/* Coral & tropical fish */}
        <path d="M40,76 L34,54 M40,76 L46,56" stroke="#f07898" strokeWidth="4.5" strokeLinecap="round" />
        <ellipse cx="78" cy="54" rx="12" ry="7" fill="#ff8a5c" stroke={INK} strokeWidth="1.6" />
        <polygon points="65,54 55,47 55,61" fill="#ff8a5c" stroke={INK} strokeWidth="1.4" />
        <ellipse cx="110" cy="46" rx="9" ry="5" fill="#ffd54f" stroke={INK} strokeWidth="1.4" />
        <circle cx="96" cy="38" r="3" fill="#ffffff" opacity="0.85" />
      </g>
    )
  }

  if (familyId === 'pet-nest') {
    return (
      <g>
        <ellipse cx="80" cy="140" rx="54" ry="10" fill="rgba(72,44,24,0.22)" />
        {tier >= 3 && (
          <g>
            <rect x="70" y="42" width="20" height="72" rx="5" fill="#d9b48a" stroke={INK} strokeWidth="2.4" />
            <ellipse cx="80" cy="42" rx="34" ry="10" fill={c1} stroke={INK} strokeWidth="2.4" />
            <line x1="106" y1="48" x2="106" y2="74" stroke={INK} strokeWidth="1.8" />
            <circle cx="106" cy="78" r="7" fill="#f7a8be" stroke={INK} strokeWidth="1.8" />
          </g>
        )}
        <ellipse cx="80" cy="116" rx="52" ry="22" fill={`url(#${uid}-main)`} stroke={INK} strokeWidth="2.6" />
        <ellipse cx="80" cy="114" rx="36" ry="14" fill={c2} stroke={INK} strokeWidth="1.8" />
      </g>
    )
  }

  if (familyId === 'mini-dollhouse') {
    return (
      <g>
        <ellipse cx="80" cy="144" rx="54" ry="8" fill="rgba(72,44,24,0.22)" />
        <rect x="30" y="64" width="100" height="76" rx="4" fill="#fff7ec" stroke={INK} strokeWidth="2.6" />
        <polygon points="20,68 80,22 140,68" fill={c1} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
        <line x1="32" y1="102" x2="128" y2="102" stroke={INK} strokeWidth="2.4" />
        <line x1="80" y1="64" x2="80" y2="138" stroke={INK} strokeWidth="2.4" />
        <rect x="44" y="76" width="22" height="18" fill="#d4f0ff" stroke={INK} strokeWidth="1.6" />
        <rect x="94" y="112" width="20" height="26" rx="3" fill="#c98e5d" stroke={INK} strokeWidth="1.6" />
      </g>
    )
  }

  if (familyId === 'toy-box') {
    return (
      <g>
        <ellipse cx="80" cy="142" rx="54" ry="9" fill="rgba(72,44,24,0.22)" />
        <path d="M26,76 Q80,50 134,76 L134,134 L26,134 Z" fill={`url(#${uid}-main)`} stroke={INK} strokeWidth="2.6" />
        <line x1="26" y1="82" x2="134" y2="82" stroke={INK} strokeWidth="2.6" />
        <rect x="70" y="74" width="20" height="18" rx="4" fill={GOLD} stroke={GOLD_DARK} strokeWidth="2.2" />
      </g>
    )
  }

  if (familyId === 'washer' || familyId === 'oven' || familyId === 'fridge') {
    return (
      <g>
        <ellipse cx="80" cy="144" rx="46" ry="8" fill="rgba(72,44,24,0.22)" />
        <rect x="34" y="20" width="92" height="120" rx="12" fill={`url(#${uid}-main)`} stroke={INK} strokeWidth="2.8" />
        {familyId === 'washer' ? (
          <>
            <rect x="42" y="28" width="76" height="16" rx="4" fill="#ffffff" stroke={INK} strokeWidth="1.8" />
            <circle cx="80" cy="88" r="28" fill="#a8e2fc" stroke={INK} strokeWidth="4" />
            <path d="M56,92 Q80,82 104,92 A26,26 0 0 1 56,92 Z" fill="#63bdf0" opacity="0.7" />
          </>
        ) : familyId === 'oven' ? (
          <>
            <rect x="44" y="54" width="72" height="58" rx="6" fill="#4f372c" stroke={INK} strokeWidth="2.4" />
            <rect x="52" y="64" width="56" height="38" rx="4" fill="#ffcf7d" opacity="0.82" />
            <circle cx="56" cy="38" r="5" fill={c2} stroke={INK} strokeWidth="1.5" />
            <circle cx="80" cy="38" r="5" fill={c2} stroke={INK} strokeWidth="1.5" />
            <circle cx="104" cy="38" r="5" fill={c2} stroke={INK} strokeWidth="1.5" />
          </>
        ) : (
          <>
            <line x1="34" y1="68" x2="126" y2="68" stroke={INK} strokeWidth="2.6" />
            <rect x="110" y="36" width="6" height="22" rx="3" fill={GOLD} stroke={INK} strokeWidth="1.6" />
            <rect x="110" y="80" width="6" height="28" rx="3" fill={GOLD} stroke={INK} strokeWidth="1.6" />
          </>
        )}
      </g>
    )
  }

  switch (template) {
    case 'chair': {
      // Stool (bar-stool) vs 3/4 Perspective Chair (matching Image 3's angled wooden chair!)
      if (familyId === 'bar-stool') {
        return (
          <g>
            <ellipse cx="80" cy="142" rx="34" ry="8" fill="rgba(60,40,25,0.16)" />
            {/* 4 splayed 3D legs (rear darker, front lighter) */}
            <line x1="62" y1="74" x2="54" y2="134" stroke="#9e765c" strokeWidth="5" strokeLinecap="round" />
            <line x1="98" y1="74" x2="106" y2="134" stroke="#9e765c" strokeWidth="5" strokeLinecap="round" />
            {/* 3D elliptical footrest ring */}
            <ellipse cx="80" cy="112" rx="28" ry="7" fill="none" stroke="#8a634b" strokeWidth="3.5" />
            <line x1="56" y1="76" x2="46" y2="142" stroke="#c99c7c" strokeWidth="5.5" strokeLinecap="round" />
            <line x1="104" y1="76" x2="114" y2="142" stroke="#c99c7c" strokeWidth="5.5" strokeLinecap="round" />
            {/* Beveled 3D cushion seat */}
            <path d="M44,64 L44,76 A36,12 0 0 0 116,76 L116,64 Z" fill={c1} stroke={INK} strokeWidth={LINE_THIN} />
            <ellipse cx="80" cy="64" rx="36" ry="12" fill={c2} stroke={INK} strokeWidth={LINE_THIN} />
            <ellipse cx="74" cy="61" rx="20" ry="5" fill="#ffffff" opacity="0.35" />
          </g>
        )
      }
      // Armchair T2–T4: distinctly sculpted silhouettes per tier (T1 kept unchanged!)
      if (familyId === 'armchair' && tier === 2) {
        // T2: 布艺单人椅 — cozy 2.5D plush upholstered fabric club armchair with armrests & throw pillow
        return (
          <g>
            <defs>
              <linearGradient id={`${uid}-fab`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f7d5c4" />
                <stop offset="100%" stopColor="#dfa48a" />
              </linearGradient>
            </defs>
            <polygon points="28,144 126,144 140,130 42,130" fill="rgba(60,40,25,0.16)" />
            {/* 4 tapered oak legs (rear shaded, front lighter) */}
            <rect x="44" y="114" width="7" height="20" rx="2" fill="#8f5f3c" stroke={INK} strokeWidth={LINE_THIN} />
            <rect x="120" y="110" width="7" height="22" rx="2" fill="#8f5f3c" stroke={INK} strokeWidth={LINE_THIN} />
            <rect x="34" y="122" width="8" height="22" rx="2" fill="#b88156" stroke={INK} strokeWidth={LINE_THIN} />
            <rect x="108" y="124" width="8" height="20" rx="2" fill="#b88156" stroke={INK} strokeWidth={LINE_THIN} />
            {/* Thick rounded fabric backrest */}
            <path d="M36,92 L36,48 Q36,34 54,34 L112,34 Q128,34 128,48 L128,92 Z" fill={`url(#${uid}-fab)`} stroke={INK} strokeWidth={LINE_THIN} />
            {/* Right shaded armrest */}
            <path d="M112,70 Q134,68 134,84 L134,116 L112,124 Z" fill="#c98d73" stroke={INK} strokeWidth={LINE_THIN} />
            {/* 3D Perspective plush seat cushion */}
            <polygon points="36,96 54,84 124,86 112,102" fill="#fbe2d5" stroke={INK} strokeWidth={LINE_THIN} />
            <polygon points="36,96 112,102 112,126 36,122" fill="#e6ae95" stroke={INK} strokeWidth={LINE_THIN} />
            {/* Left padded armrest (foreground) */}
            <path d="M24,80 Q24,68 38,70 L46,74 L46,122 L24,118 Z" fill="#edb9a1" stroke={INK} strokeWidth={LINE_THIN} />
            <ellipse cx="35" cy="76" rx="11" ry="7" fill="#fce7dc" stroke={INK} strokeWidth={LINE_THIN} />
            {/* Cozy striped accent cushion */}
            <g transform="translate(80, 74) rotate(-8)">
              <rect x="-18" y="-14" width="36" height="26" rx="6" fill="#fff8f2" stroke={INK} strokeWidth={LINE_THIN} />
              <line x1="-16" y1="-4" x2="16" y2="-4" stroke="#e89480" strokeWidth="3.5" />
              <line x1="-16" y1="5" x2="16" y2="5" stroke="#e89480" strokeWidth="3.5" />
            </g>
          </g>
        )
      }

      if (familyId === 'armchair' && tier === 3) {
        // T3: 高背绒面椅 — regal high-back tufted velvet wingback armchair with rolled arms & gilded legs
        return (
          <g>
            <defs>
              <radialGradient id={`${uid}-velvet`} cx="45%" cy="32%" r="72%">
                <stop offset="0%" stopColor="#c45c8a" />
                <stop offset="100%" stopColor="#822c55" />
              </radialGradient>
            </defs>
            <polygon points="26,146 128,146 140,132 38,132" fill="rgba(60,40,25,0.18)" />
            {/* Carved walnut & gold-tipped legs */}
            <path d="M40,122 L35,144 L43,144 L48,122 Z" fill="#6b3e26" stroke={INK} strokeWidth={LINE_THIN} />
            <path d="M112,122 L117,144 L125,144 L120,122 Z" fill="#6b3e26" stroke={INK} strokeWidth={LINE_THIN} />
            <rect x="35" y="139" width="8" height="5" fill={GOLD} />
            <rect x="117" y="139" width="8" height="5" fill={GOLD} />
            {/* Tall curved wingback silhouette */}
            <path
              d="M36,92 L28,42 Q26,18 50,16 Q80,10 110,16 Q134,18 132,42 L124,92 Z"
              fill={`url(#${uid}-velvet)`}
              stroke={INK}
              strokeWidth={LINE_THIN}
            />
            {/* Wingback side cheeks (3D depth) */}
            <path d="M28,42 Q38,44 42,82 L32,84 Z" fill="#6d2246" stroke={INK} strokeWidth="0.9" />
            <path d="M132,42 Q122,44 118,82 L128,84 Z" fill="#6d2246" stroke={INK} strokeWidth="0.9" />
            {/* Diamond button tufting */}
            {[
              [62, 36], [80, 32], [98, 36],
              [62, 56], [80, 52], [98, 56],
              [68, 72], [92, 72]
            ].map(([tx, ty], i) => (
              <circle key={i} cx={tx} cy={ty} r="2.6" fill="#521632" stroke="#e6a8c4" strokeWidth="0.8" />
            ))}
            {/* Deep piped velvet seat */}
            <polygon points="34,94 52,82 124,84 114,100" fill="#d9729e" stroke={GOLD_DARK} strokeWidth="1.2" />
            <polygon points="34,94 114,100 114,124 34,120" fill="#9c3866" stroke={INK} strokeWidth={LINE_THIN} />
            {/* Rolled scroll armrests */}
            <path d="M20,86 C20,70 42,70 42,86 L42,120 L24,118 Z" fill="#b34978" stroke={INK} strokeWidth={LINE_THIN} />
            <circle cx="31" cy="84" r="8" fill="#e082ab" stroke={GOLD_DARK} strokeWidth="1.2" />
            <path d="M140,86 C140,70 118,70 118,86 L118,120 L136,118 Z" fill="#8e315b" stroke={INK} strokeWidth={LINE_THIN} />
            <circle cx="129" cy="84" r="8" fill="#c7648f" stroke={GOLD_DARK} strokeWidth="1.2" />
          </g>
        )
      }

      if (familyId === 'armchair' && tier >= 4) {
        // T4: 蛋壳转椅 — iconic sculpted ovoid Egg Swivel Chair on gleaming gold/chrome 4-star pedestal!
        return (
          <g>
            <defs>
              <radialGradient id={`${uid}-shell`} cx="35%" cy="28%" r="72%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="68%" stopColor="#f5ebf2" />
                <stop offset="100%" stopColor="#d9c6d4" />
              </radialGradient>
              <radialGradient id={`${uid}-inner`} cx="50%" cy="40%" r="65%">
                <stop offset="0%" stopColor="#ffdbe8" />
                <stop offset="100%" stopColor="#e889ad" />
              </radialGradient>
            </defs>
            <ellipse cx="80" cy="144" rx="44" ry="9" fill="rgba(60,40,25,0.18)" />
            {/* Sleek 4-star architectural swivel pedestal */}
            <line x1="80" y1="112" x2="80" y2="138" stroke={GOLD_DARK} strokeWidth="8" strokeLinecap="round" />
            <line x1="80" y1="112" x2="80" y2="136" stroke={GOLD} strokeWidth="4" strokeLinecap="round" />
            <path d="M44,142 Q64,132 80,136 Q96,132 116,142" fill="none" stroke={GOLD_DARK} strokeWidth="5.5" strokeLinecap="round" />
            <path d="M56,134 Q70,130 80,134 Q90,130 104,134" fill="none" stroke={GOLD} strokeWidth="3.5" strokeLinecap="round" />
            {/* Outer glossy sculpted Egg Shell */}
            <path
              d="M80,16 C40,16 24,52 28,88 C32,114 54,122 80,122 C106,122 128,114 132,88 C136,52 120,16 80,16 Z"
              fill={`url(#${uid}-shell)`}
              stroke={GOLD_DARK}
              strokeWidth="2"
            />
            {/* Inner plush recessed egg cradle */}
            <path
              d="M84,26 C54,26 42,56 46,84 C49,104 66,112 86,112 C108,112 122,102 124,82 C126,54 114,26 84,26 Z"
              fill={`url(#${uid}-inner)`}
              stroke={INK}
              strokeWidth={LINE_THIN}
            />
            {/* Sculpted seat cushion + curved headrest pillow */}
            <ellipse cx="84" cy="96" rx="34" ry="12" fill="#fff4f8" stroke={INK} strokeWidth={LINE_THIN} />
            <ellipse cx="84" cy="54" rx="20" ry="10" fill="#fff7fa" stroke={INK} strokeWidth="1" />
            {/* Glossy rim highlight on outer egg shell */}
            <path d="M40,44 Q32,68 38,94" fill="none" stroke="#ffffff" strokeWidth="4.5" opacity="0.85" strokeLinecap="round" />
          </g>
        )
      }

      const seatColor = tier === 1 ? '#f07e2b' : c1
      const frameFront = tier >= 4 ? GOLD : '#dbc7c1'
      const frameSide = tier >= 4 ? GOLD_DARK : '#b8a098'
      return (
        <g>
          {/* Perspective floor shadow */}
          <polygon points="36,144 106,144 126,130 56,130" fill="rgba(60,40,25,0.15)" />
          {/* Rear recessed legs (shorter & shaded) */}
          <rect x="66" y="88" width="6" height="44" fill={frameSide} stroke={INK} strokeWidth={LINE_THIN} />
          <rect x="114" y="96" width="6" height="36" fill={frameSide} stroke={INK} strokeWidth={LINE_THIN} />
          {/* Tilted 3/4 Backrest Frame & Slats (exact Image 3 silhouette!) */}
          <polygon points="34,30 43,30 56,96 46,96" fill={frameFront} stroke={INK} strokeWidth={LINE_THIN} />
          <polygon points="56,34 65,34 74,92 66,92" fill={frameSide} stroke={INK} strokeWidth={LINE_THIN} />
          <polygon points="34,30 65,34 66,42 36,38" fill={frameFront} stroke={INK} strokeWidth={LINE_THIN} />
          <polygon points="38,52 68,55 69,63 40,60" fill={frameFront} stroke={INK} strokeWidth={LINE_THIN} />
          <polygon points="42,72 71,74 72,82 44,80" fill={frameFront} stroke={INK} strokeWidth={LINE_THIN} />
          {/* 3D Perspective Seat Cushion (Trapezoid Top + Front Edge + Side Edge) */}
          <polygon points="46,96 76,88 122,98 92,108" fill={seatColor} stroke={INK} strokeWidth={LINE_THIN} />
          <polygon points="46,96 92,108 92,115 46,103" fill={frameFront} stroke={INK} strokeWidth={LINE_THIN} />
          <polygon points="92,108 122,98 122,105 92,115" fill={frameSide} stroke={INK} strokeWidth={LINE_THIN} />
          {/* Front legs (longer & brighter) */}
          <rect x="48" y="104" width="7" height="38" fill={frameFront} stroke={INK} strokeWidth={LINE_THIN} />
          <rect x="88" y="114" width="7" height="32" fill={frameFront} stroke={INK} strokeWidth={LINE_THIN} />
          {/* Side stretcher rail */}
          <polygon points="54,126 90,134 90,139 54,131" fill={frameSide} stroke={INK} strokeWidth="0.9" />
        </g>
      )
    }

    case 'table': {
      // 3/4 Perspective Table (matching Image 3's sleek angled pastel table with 4 depth-offset legs!)
      const topFill = tier === 1 ? '#e8c49b' : tier === 2 ? '#e3f3fa' : tier === 3 ? '#f4ecf0' : '#f7dce5'
      const edgeFront = tier === 1 ? '#c7996b' : tier === 4 ? GOLD : '#d9b8c2'
      const edgeSide = tier === 1 ? '#a87b4e' : tier === 4 ? GOLD_DARK : '#bf9ea8'
      return (
        <g>
          <polygon points="16,136 122,146 150,128 46,118" fill="rgba(60,40,25,0.14)" />
          {/* Rear depth-offset legs (higher & darker) */}
          <rect x="44" y="72" width="6" height="48" fill={edgeSide} stroke={INK} strokeWidth={LINE_THIN} />
          <rect x="136" y="84" width="6" height="44" fill={edgeSide} stroke={INK} strokeWidth={LINE_THIN} />
          {/* Perspective Trapezoidal Tabletop (Top + Front Fascia + Right Side Fascia) */}
          <polygon points="14,72 44,58 148,72 118,88" fill={topFill} stroke={INK} strokeWidth={LINE_THIN} />
          {/* Soft diagonal glass/lacquer reflection */}
          <polygon points="36,68 62,61 92,76 66,82" fill="#ffffff" opacity="0.45" />
          <polygon points="14,72 118,88 118,95 14,79" fill={edgeFront} stroke={INK} strokeWidth={LINE_THIN} />
          <polygon points="118,88 148,72 148,79 118,95" fill={edgeSide} stroke={INK} strokeWidth={LINE_THIN} />
          {/* Front legs (lower & brighter) */}
          <rect x="20" y="80" width="7" height="56" fill={edgeFront} stroke={INK} strokeWidth={LINE_THIN} />
          <rect x="112" y="94" width="7" height="50" fill={edgeFront} stroke={INK} strokeWidth={LINE_THIN} />
          {tier >= 3 && (
            <polygon points="48,66 106,74 96,82 38,74" fill={c2} opacity="0.7" stroke={edgeSide} strokeWidth="0.9" />
          )}
        </g>
      )
    }

    case 'desk': {
      // 3D Perspective Side-Cabinet Desk (directly echoing Image 1's architectural L-desk!)
      const topCol = tier >= 4 ? '#f7e6ee' : '#e8dcc8'
      const frontCol = tier >= 4 ? '#f2d2e0' : '#d6c8b2'
      const sideCol = tier >= 4 ? '#d9b0c2' : '#bfb099'
      return (
        <g>
          <polygon points="14,142 104,142 148,118 58,118" fill="rgba(60,40,25,0.15)" />
          {/* Rear leg */}
          <rect x="130" y="76" width="7" height="44" fill={sideCol} stroke={INK} strokeWidth={LINE_THIN} />
          {/* 3D Cabinet Pedestal on left (Front face + Shaded right side face + feet) */}
          <rect x="22" y="132" width="8" height="10" fill="#785c4a" />
          <rect x="78" y="132" width="8" height="10" fill="#785c4a" />
          <rect x="18" y="76" width="72" height="58" fill={frontCol} stroke={INK} strokeWidth={LINE_THIN} />
          <polygon points="90,76 112,64 112,118 90,134" fill={sideCol} stroke={INK} strokeWidth={LINE_THIN} />
          {/* Subtle drawer lines on pedestal */}
          <line x1="22" y1="96" x2="86" y2="96" stroke={INK} strokeWidth="0.9" opacity="0.55" />
          <line x1="22" y1="115" x2="86" y2="115" stroke={INK} strokeWidth="0.9" opacity="0.55" />
          <rect x="48" y="84" width="12" height="3.5" rx="1.5" fill={tier >= 3 ? GOLD : '#8f7b68'} />
          <rect x="48" y="103" width="12" height="3.5" rx="1.5" fill={tier >= 3 ? GOLD : '#8f7b68'} />
          <rect x="48" y="122" width="12" height="3.5" rx="1.5" fill={tier >= 3 ? GOLD : '#8f7b68'} />
          {/* 3D Perspective Desktop Surface (L-extension receding right) */}
          <polygon points="14,76 54,54 146,54 146,66 108,66 92,76" fill={topCol} stroke={INK} strokeWidth={LINE_THIN} />
          <polygon points="14,76 92,76 92,82 14,82" fill={sideCol} stroke={INK} strokeWidth={LINE_THIN} />
          <polygon points="92,76 108,66 146,66 146,72 108,72 92,82" fill={sideCol} stroke={INK} strokeWidth={LINE_THIN} />
          {/* Vanity Mirror Hutch if familyId === 'vanity' */}
          {familyId === 'vanity' && (
            <g>
              <ellipse cx="78" cy="36" rx="22" ry="20" fill="#dff4ff" stroke={tier >= 3 ? GOLD : INK} strokeWidth="2.8" />
              <line x1="68" y1="26" x2="88" y2="46" stroke="#ffffff" strokeWidth="3.5" opacity="0.7" strokeLinecap="round" />
            </g>
          )}
        </g>
      )
    }

    case 'wardrobe':
      return (
        <g>
          <ellipse cx="80" cy="144" rx="54" ry="9" fill="rgba(72,44,24,0.24)" />
          <rect x="28" y="22" width="104" height="118" rx="8" fill={`url(#${uid}-main)`} stroke={INK} strokeWidth="2.8" />
          <rect x="22" y="16" width="116" height="12" rx="4" fill={wood} stroke={INK} strokeWidth="2.4" />
          <line x1="80" y1="28" x2="80" y2="138" stroke={INK} strokeWidth="2.4" />
          <rect x="38" y="36" width="34" height="82" rx="5" fill={c2} opacity="0.72" stroke={INK} strokeWidth="1.8" />
          <rect x="88" y="36" width="34" height="82" rx="5" fill={c2} opacity="0.72" stroke={INK} strokeWidth="1.8" />
          <circle cx="72" cy="82" r="4" fill={GOLD} stroke={INK} strokeWidth="1.4" />
          <circle cx="88" cy="82" r="4" fill={GOLD} stroke={INK} strokeWidth="1.4" />
        </g>
      )

    case 'shelf':
      return (
        <g>
          <ellipse cx="80" cy="144" rx="54" ry="9" fill="rgba(72,44,24,0.22)" />
          <rect x="26" y="24" width="108" height="114" rx="7" fill={`url(#${uid}-main)`} stroke={INK} strokeWidth="2.6" />
          {[34, 68, 102].map((sy) => (
            <rect key={sy} x="34" y={sy} width="92" height="26" rx="3" fill={c2} opacity="0.86" stroke={INK} strokeWidth="1.5" />
          ))}
          <rect x="40" y="38" width="11" height="21" rx="2" fill="#e8748f" stroke={INK} strokeWidth="1.3" />
          <rect x="53" y="41" width="10" height="18" rx="2" fill="#6fb5e8" stroke={INK} strokeWidth="1.3" />
          <rect x="65" y="37" width="12" height="22" rx="2" fill="#f2c45a" stroke={INK} strokeWidth="1.3" />
          <circle cx="106" cy="82" r="8" fill="#7ec975" stroke={INK} strokeWidth="1.5" />
        </g>
      )

    case 'kitchen':
      return (
        <g>
          <ellipse cx="80" cy="144" rx="64" ry="9" fill="rgba(72,44,24,0.22)" />
          <rect x="18" y="70" width="124" height="68" rx="7" fill={`url(#${uid}-main)`} stroke={INK} strokeWidth="2.6" />
          <rect x="14" y="60" width="132" height="14" rx="4" fill="#fffdf9" stroke={INK} strokeWidth="2.4" />
          <rect x="30" y="84" width="40" height="42" rx="4" fill={c2} stroke={INK} strokeWidth="2" />
          <rect x="84" y="84" width="46" height="42" rx="4" fill={c2} stroke={INK} strokeWidth="2" />
          <path d="M100,60 L100,36 Q100,26 114,26 L118,34" fill="none" stroke="#8a96a3" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx="52" cy="48" r="12" fill="#f28aa0" stroke={INK} strokeWidth="2" />
        </g>
      )

    case 'fireplace':
      return (
        <g>
          <ellipse cx="80" cy="144" rx="62" ry="9" fill="rgba(72,44,24,0.24)" />
          <rect x="24" y="38" width="112" height="102" rx="6" fill={`url(#${uid}-main)`} stroke={INK} strokeWidth="2.8" />
          <rect x="16" y="28" width="128" height="15" rx="5" fill={c2} stroke={INK} strokeWidth="2.4" />
          <path d="M48,140 L48,84 A32,32 0 0 1 112,84 L112,140 Z" fill="#3c2a24" stroke={INK} strokeWidth="2.6" />
          <path d="M80,134 C60,126 60,100 80,82 C100,100 100,126 80,134 Z" fill={tier >= 5 ? '#66d6ff' : '#ff9838'} />
          <path d="M80,130 C70,124 71,108 80,98 C89,108 90,124 80,130 Z" fill={tier >= 5 ? '#e8fbff' : '#ffe67d'} />
        </g>
      )

    case 'piano':
      return (
        <g>
          <ellipse cx="80" cy="142" rx="60" ry="9" fill="rgba(72,44,24,0.24)" />
          <rect x="24" y="34" width="112" height="102" rx="10" fill={`url(#${uid}-main)`} stroke={INK} strokeWidth="2.8" />
          <rect x="30" y="80" width="100" height="22" rx="3" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
          {[38, 50, 68, 80, 92, 110].map((kx) => (
            <rect key={kx} x={kx} y="80" width="7" height="13" fill="#2e221d" />
          ))}
          <rect x="52" y="44" width="56" height="28" rx="3" fill={c2} stroke={INK} strokeWidth="1.8" />
        </g>
      )

    case 'bathtub':
      return (
        <g>
          <ellipse cx="80" cy="140" rx="64" ry="10" fill="rgba(72,44,24,0.22)" />
          <path d="M18,76 L142,76 L132,126 Q80,138 28,126 Z" fill={`url(#${uid}-main)`} stroke={INK} strokeWidth="2.8" />
          <rect x="14" y="68" width="132" height="12" rx="6" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
          <circle cx="50" cy="60" r="14" fill="#ffffff" stroke="#9ac9e0" strokeWidth="1.8" />
          <circle cx="74" cy="54" r="18" fill="#ffffff" stroke="#9ac9e0" strokeWidth="1.8" />
          <circle cx="98" cy="60" r="13" fill="#ffffff" stroke="#9ac9e0" strokeWidth="1.8" />
        </g>
      )

    case 'water':
      return (
        <g>
          <ellipse cx="80" cy="114" rx="68" ry="28" fill="#dfd5c7" stroke={INK} strokeWidth="2.8" />
          <ellipse cx="80" cy="114" rx="56" ry="20" fill={`url(#${uid}-main)`} stroke="#5a9ec2" strokeWidth="2" />
          {tier >= 3 && (
            <g>
              <path d="M68,110 L72,62 L88,62 L92,110 Z" fill="#f0e7da" stroke={INK} strokeWidth="2.2" />
              <ellipse cx="80" cy="62" rx="22" ry="7" fill="#e6dccd" stroke={INK} strokeWidth="2" />
              <path d="M80,58 Q50,28 42,104" fill="none" stroke="#d4f5ff" strokeWidth="4.5" strokeLinecap="round" />
              <path d="M80,58 Q110,28 118,104" fill="none" stroke="#d4f5ff" strokeWidth="4.5" strokeLinecap="round" />
            </g>
          )}
        </g>
      )

    case 'swing':
      return (
        <g>
          <ellipse cx="80" cy="142" rx="60" ry="9" fill="rgba(42,84,26,0.24)" />
          <line x1="28" y1="30" x2="132" y2="30" stroke={wood} strokeWidth="8" strokeLinecap="round" />
          <line x1="34" y1="30" x2="20" y2="140" stroke={wood} strokeWidth="7" strokeLinecap="round" />
          <line x1="126" y1="30" x2="140" y2="140" stroke={wood} strokeWidth="7" strokeLinecap="round" />
          <line x1="60" y1="34" x2="60" y2="106" stroke={INK} strokeWidth="2.6" />
          <line x1="100" y1="34" x2="100" y2="106" stroke={INK} strokeWidth="2.6" />
          <rect x="48" y="102" width="64" height="14" rx="6" fill={c2} stroke={INK} strokeWidth="2.6" />
        </g>
      )

    case 'gazebo':
      return (
        <g>
          <ellipse cx="80" cy="142" rx="66" ry="10" fill="rgba(42,84,26,0.24)" />
          <polygon points="14,66 80,20 146,66" fill={`url(#${uid}-main)`} stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
          <rect x="30" y="66" width="10" height="68" fill={c2} stroke={INK} strokeWidth="2.4" />
          <rect x="120" y="66" width="10" height="68" fill={c2} stroke={INK} strokeWidth="2.4" />
          <rect x="20" y="130" width="120" height="12" rx="4" fill={wood} stroke={INK} strokeWidth="2.4" />
        </g>
      )

    case 'lamp':
      return (
        <g>
          {(isNight || tier >= 4) && <circle cx="80" cy="56" r="46" fill="#ffe999" opacity={isNight ? 0.45 : 0.25} />}
          <ellipse cx="80" cy="142" rx="28" ry="7" fill="rgba(72,44,24,0.2)" />
          <rect x="74" y="70" width="12" height="64" rx="4" fill={wood} stroke={INK} strokeWidth="2.4" />
          <ellipse cx="80" cy="136" rx="26" ry="8" fill={wood} stroke={INK} strokeWidth="2.4" />
          <polygon points="50,30 110,30 124,74 36,74" fill={`url(#${uid}-main)`} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
        </g>
      )

    case 'rug':
      return (
        <g>
          <ellipse cx="80" cy="94" rx="70" ry="34" fill={`url(#${uid}-main)`} stroke={INK} strokeWidth="2.6" />
          <ellipse cx="80" cy="94" rx="54" ry="24" fill="none" stroke={c2} strokeWidth="4" strokeDasharray={tier >= 3 ? '8 5' : undefined} />
          {tier >= 4 && <ellipse cx="80" cy="94" rx="32" ry="14" fill={c2} opacity="0.72" />}
        </g>
      )

    case 'curtain':
      return (
        <g>
          <rect x="14" y="20" width="132" height="9" rx="4" fill={wood} stroke={INK} strokeWidth="2.4" />
          <path d="M20,29 L62,29 Q46,84 56,140 L20,140 Z" fill={`url(#${uid}-main)`} stroke={INK} strokeWidth="2.5" />
          <path d="M140,29 L98,29 Q114,84 104,140 L140,140 Z" fill={`url(#${uid}-main)`} stroke={INK} strokeWidth="2.5" />
        </g>
      )

    case 'wall-art':
      return (
        <g>
          <rect x="22" y="24" width="116" height="104" rx="7" fill={tier >= 4 ? GOLD : wood} stroke={INK} strokeWidth="2.8" />
          <rect x="33" y="35" width="94" height="82" rx="3" fill={c2} stroke={INK} strokeWidth="1.8" />
          <circle cx="62" cy="62" r="14" fill="#ffe17d" />
          <path d="M34,116 L66,76 L90,98 L106,82 L126,116 Z" fill={c1} />
        </g>
      )

    case 'clock':
      return (
        <g>
          <circle cx="80" cy="80" r="54" fill={`url(#${uid}-main)`} stroke={INK} strokeWidth="3" />
          <circle cx="80" cy="80" r="42" fill="#fffdf7" stroke={INK} strokeWidth="2" />
          <line x1="80" y1="80" x2="80" y2="52" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
          <line x1="80" y1="80" x2="104" y2="88" stroke="#b83271" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="80" cy="80" r="5" fill={INK} />
        </g>
      )

    case 'mirror':
      return (
        <g>
          <ellipse cx="80" cy="144" rx="34" ry="7" fill="rgba(72,44,24,0.22)" />
          <rect x="42" y="18" width="76" height="118" rx="36" fill={tier >= 4 ? GOLD : wood} stroke={INK} strokeWidth="2.8" />
          <rect x="52" y="28" width="56" height="98" rx="26" fill="#dff4ff" stroke={INK} strokeWidth="1.8" />
          <line x1="64" y1="48" x2="94" y2="78" stroke="#ffffff" strokeWidth="5" opacity="0.82" strokeLinecap="round" />
        </g>
      )

    case 'buddy':
      return (
        <g>
          <ellipse cx="80" cy="140" rx="38" ry="9" fill="rgba(42,84,26,0.22)" />
          <ellipse cx="80" cy="104" rx="34" ry="28" fill={`url(#${uid}-main)`} stroke={INK} strokeWidth="2.6" />
          <circle cx="80" cy="64" r="26" fill={c2} stroke={INK} strokeWidth="2.6" />
          <ellipse cx="64" cy="38" rx="8" ry="16" fill={c1} stroke={INK} strokeWidth="2.2" />
          <ellipse cx="96" cy="38" rx="8" ry="16" fill={c1} stroke={INK} strokeWidth="2.2" />
          <circle cx="70" cy="62" r="3.8" fill={INK} />
          <circle cx="90" cy="62" r="3.8" fill={INK} />
          <ellipse cx="80" cy="70" rx="4.5" ry="3" fill="#e87a90" />
        </g>
      )

    case 'garden-light':
      return (
        <g>
          {(isNight || tier >= 3) && <circle cx="80" cy="52" r="44" fill="#ffe996" opacity={isNight ? 0.55 : 0.25} />}
          <rect x="74" y="62" width="12" height="78" rx="4" fill={wood} stroke={INK} strokeWidth="2.4" />
          <path d="M50,62 Q80,22 110,62 Z" fill={`url(#${uid}-main)`} stroke={INK} strokeWidth="2.6" />
          <circle cx="80" cy="62" r="12" fill="#fff7b8" stroke={INK} strokeWidth="2" />
        </g>
      )

    case 'fence':
      return (
        <g>
          <rect x="12" y="68" width="136" height="10" rx="3" fill={c1} stroke={INK} strokeWidth="2.2" />
          <rect x="12" y="104" width="136" height="10" rx="3" fill={c1} stroke={INK} strokeWidth="2.2" />
          {[26, 54, 80, 106, 134].map((fx) => (
            <polygon key={fx} points={`${fx - 8},134 ${fx - 8},54 ${fx},38 ${fx + 8},54 ${fx + 8},134`} fill={c2} stroke={INK} strokeWidth="2.2" />
          ))}
        </g>
      )

    case 'path':
      return (
        <g>
          <ellipse cx="42" cy="92" rx="26" ry="14" fill={c1} stroke={INK} strokeWidth="2.4" />
          <ellipse cx="86" cy="106" rx="28" ry="15" fill={c2} stroke={INK} strokeWidth="2.4" />
          <ellipse cx="124" cy="84" rx="22" ry="12" fill={c1} stroke={INK} strokeWidth="2.4" />
        </g>
      )

    case 'skin-swatch':
      return (
        <g>
          <rect x="22" y="22" width="116" height="116" rx="20" fill={`url(#${uid}-main)`} stroke={INK} strokeWidth="2.8" />
          <path d="M22,86 Q80,62 138,86 L138,138 L22,138 Z" fill={c2} opacity="0.72" />
          <circle cx="54" cy="54" r="9" fill="#ffffff" opacity="0.82" />
        </g>
      )

    default:
      return (
        <g>
          <ellipse cx="80" cy="138" rx="46" ry="9" fill="rgba(72,44,24,0.22)" />
          <rect x="30" y="42" width="100" height="90" rx="14" fill={`url(#${uid}-main)`} stroke={INK} strokeWidth="2.6" />
          <rect x="44" y="56" width="72" height="44" rx="8" fill={c2} stroke={INK} strokeWidth="1.8" />
        </g>
      )
  }
}
