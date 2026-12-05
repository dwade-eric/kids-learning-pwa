import type { DollhouseItem } from '../catalog'

const INK = '#5c3c28'
const GOLD = '#eab949'
const GOLD_DARK = '#b8821c'
const LEAF_DARK = '#366e2c'

/** Dedicated high-craft renderer for all indoor/outdoor decor, skin swatches, and garden facilities */
export function renderDecorOrGardenGraphic(item: DollhouseItem, isNight: boolean) {
  const { familyId, template, primaryColor: c1, accentColor: c2, tier } = item
  const uid = `dhf-${item.id}`
  const wood = tier === 1 ? '#c68f60' : tier === 2 ? '#b87c4f' : tier === 3 ? '#dfbf9b' : GOLD

  // --- 0. WALL MIRROR (T1-T5 distinct materials, lace borders & luxury silhouettes) ---
  if (familyId === 'wall-mirror') {
    const mirrorStroke = '#7a5c4a'

    // T1: 原木圆镜 — Natural oak circular wood mirror with hanging cotton cord & wall peg
    if (tier === 1) {
      return (
        <g>
          <defs>
            <linearGradient id={`${uid}-wood`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e6c096" />
              <stop offset="55%" stopColor="#c79565" />
              <stop offset="100%" stopColor="#9e6d42" />
            </linearGradient>
            <linearGradient id={`${uid}-glass`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f2fbff" />
              <stop offset="52%" stopColor="#cde9f7" />
              <stop offset="100%" stopColor="#a7d4ec" />
            </linearGradient>
          </defs>
          {/* Soft wall shadow */}
          <circle cx="83" cy="94" r="46" fill="rgba(78,52,34,0.16)" />
          {/* Hanging cord & wooden wall peg */}
          <path d="M52,58 L80,22 L108,58" fill="none" stroke="#b9936c" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="80" cy="21" r="6" fill="#c79565" stroke={mirrorStroke} strokeWidth="1.5" />
          <circle cx="78.5" cy="19.5" r="2" fill="#f0d2b0" />
          {/* Outer wooden frame */}
          <circle cx="80" cy="90" r="46" fill={`url(#${uid}-wood)`} stroke={mirrorStroke} strokeWidth="1.8" />
          {/* Inner bevel ring */}
          <circle cx="80" cy="90" r="39" fill="none" stroke="#8a5c36" strokeWidth="1.4" opacity="0.65" />
          <path d="M46,72 A39,39 0 0 1 92,53" fill="none" stroke="#f7dfc2" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
          {/* Subtle wood grain marks */}
          <path d="M40,98 Q43,104 46,108 M116,74 Q118,80 119,86" fill="none" stroke="#8a5c36" strokeWidth="1.2" opacity="0.45" />
          {/* Mirror glass */}
          <circle cx="80" cy="90" r="36.5" fill={`url(#${uid}-glass)`} stroke={mirrorStroke} strokeWidth="1.3" />
          {/* Diagonal window reflection streaks */}
          <path d="M58,68 L74,114" stroke="#ffffff" strokeWidth="9" strokeLinecap="round" opacity="0.52" />
          <path d="M74,62 L85,96" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.45" />
          <circle cx="96" cy="74" r="3.5" fill="#ffffff" opacity="0.7" />
        </g>
      )
    }

    // T2: 奶油贝壳镜 — Cream glazed ceramic oval mirror with scalloped shell lace & pastel pearls
    if (tier === 2) {
      const scallops = Array.from({ length: 16 }, (_, i) => {
        const angle = (i * Math.PI * 2) / 16
        return {
          x: 80 + Math.cos(angle) * 44,
          y: 84 + Math.sin(angle) * 53
        }
      })
      return (
        <g>
          <defs>
            <linearGradient id={`${uid}-cream`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fffdf9" />
              <stop offset="55%" stopColor="#f9eee4" />
              <stop offset="100%" stopColor="#e7d1be" />
            </linearGradient>
            <linearGradient id={`${uid}-glass2`} x1="0" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stopColor="#fff8fc" />
              <stop offset="48%" stopColor="#dcf2fc" />
              <stop offset="100%" stopColor="#bfe2f5" />
            </linearGradient>
          </defs>
          {/* Soft shadow */}
          <ellipse cx="83" cy="88" rx="49" ry="59" fill="rgba(96,68,54,0.16)" />
          {/* Scalloped ceramic lace border */}
          {scallops.map((pt, i) => (
            <circle
              key={i}
              cx={pt.x}
              cy={pt.y}
              r="9.5"
              fill={i % 2 === 0 ? '#fffaf4' : '#fde8ef'}
              stroke={mirrorStroke}
              strokeWidth="1.35"
            />
          ))}
          {/* Main cream ceramic oval body */}
          <ellipse cx="80" cy="84" rx="44" ry="53" fill={`url(#${uid}-cream)`} stroke={mirrorStroke} strokeWidth="1.6" />
          {/* Inner pastel pearl bead ring */}
          {scallops.map((pt, i) => {
            const angle = (i * Math.PI * 2) / 16
            return (
              <circle
                key={`p-${i}`}
                cx={80 + Math.cos(angle) * 39}
                cy={84 + Math.sin(angle) * 48}
                r="2.6"
                fill={i % 2 === 0 ? '#f6b8cb' : '#bfe3d8'}
                stroke="#ffffff"
                strokeWidth="0.8"
              />
            )
          })}
          {/* Mirror glass */}
          <ellipse cx="80" cy="84" rx="34" ry="43" fill={`url(#${uid}-glass2)`} stroke="#c89e89" strokeWidth="1.4" />
          <path d="M58,56 L92,106" stroke="#ffffff" strokeWidth="10" strokeLinecap="round" opacity="0.54" />
          <path d="M74,48 L98,84" stroke="#ffffff" strokeWidth="4.2" strokeLinecap="round" opacity="0.46" />
          {/* Top & bottom scallop shell ornaments */}
          <path d="M68,26 Q80,14 92,26 Q86,34 80,34 Q74,34 68,26 Z" fill="#f7c1d2" stroke={mirrorStroke} strokeWidth="1.4" />
          <path d="M74,27 L80,19 L86,27" fill="none" stroke="#ffffff" strokeWidth="1.4" opacity="0.85" />
          <circle cx="80" cy="31" r="3" fill="#fffdf8" stroke="#d49aa9" strokeWidth="1" />
          <path d="M70,138 Q80,150 90,138 Q84,132 80,132 Q76,132 70,138 Z" fill="#f7c1d2" stroke={mirrorStroke} strokeWidth="1.3" />
        </g>
      )
    }

    // T3: 雕花蕾丝镜 — Rose-gold arched mirror with delicate filigree lace trim, floral bow & twin pearl sconces
    if (tier === 3) {
      const lacePts = [
        [36, 126], [34, 110], [34, 94], [34, 78], [36, 62], [44, 46], [58, 34],
        [102, 34], [116, 46], [124, 62], [126, 78], [126, 94], [126, 110], [124, 126]
      ]
      return (
        <g>
          <defs>
            <linearGradient id={`${uid}-rgold`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fde3d8" />
              <stop offset="48%" stopColor="#e4a99d" />
              <stop offset="100%" stopColor="#b9766b" />
            </linearGradient>
            <linearGradient id={`${uid}-glass3`} x1="0" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stopColor="#fff7fb" />
              <stop offset="45%" stopColor="#e4f3ff" />
              <stop offset="100%" stopColor="#d3dcf8" />
            </linearGradient>
          </defs>
          {/* Wall shadow */}
          <path d="M39,136 V74 A44,44 0 0 1 127,74 V136 Z" fill="rgba(92,52,64,0.18)" />
          {/* Delicate lace scallop loops around arch */}
          {lacePts.map(([lx, ly], idx) => (
            <circle key={idx} cx={lx} cy={ly} r="6.5" fill="#fff3f7" stroke="#c98882" strokeWidth="1.3" />
          ))}
          {/* Outer rose-gold arched frame */}
          <path
            d="M36,134 V72 A44,44 0 0 1 124,72 V134 Q80,142 36,134 Z"
            fill={`url(#${uid}-rgold)`}
            stroke={mirrorStroke}
            strokeWidth="1.7"
          />
          {/* Inner cream lace inlay */}
          <path
            d="M42,128 V73 A38,38 0 0 1 118,73 V128 Q80,134 42,128 Z"
            fill="none"
            stroke="#fff4f7"
            strokeWidth="2.4"
            strokeDasharray="4 3"
          />
          {/* Mirror glass */}
          <path
            d="M46,125 V73 A34,34 0 0 1 114,73 V125 Q80,130 46,125 Z"
            fill={`url(#${uid}-glass3)`}
            stroke="#a86d64"
            strokeWidth="1.4"
          />
          {/* Soft reflections */}
          <path d="M56,60 L92,112" stroke="#ffffff" strokeWidth="10" strokeLinecap="round" opacity="0.56" />
          <path d="M74,50 L102,90" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.48" />
          {/* Top ribbon bow & rosebud crest */}
          <path d="M80,27 C66,14 52,20 58,31 C64,37 74,34 80,29 C86,34 96,37 102,31 C108,20 94,14 80,27 Z" fill="#f497b2" stroke={mirrorStroke} strokeWidth="1.4" />
          <circle cx="80" cy="28" r="5" fill="#ffd9e6" stroke={mirrorStroke} strokeWidth="1.3" />
          <path d="M74,32 L68,42 M86,32 L92,42" stroke="#e07494" strokeWidth="2.2" strokeLinecap="round" />
          {/* Bottom carved shelf lip */}
          <rect x="30" y="132" width="100" height="8" rx="4" fill={`url(#${uid}-rgold)`} stroke={mirrorStroke} strokeWidth="1.5" />
          {/* Twin warm pearl sconce lights */}
          {[22, 138].map((sx, idx) => (
            <g key={idx}>
              {isNight && <circle cx={sx} cy="86" r="15" fill="#ffeaa3" opacity="0.48" />}
              <line x1={idx === 0 ? 34 : 126} y1="86" x2={sx} y2="86" stroke="#c98882" strokeWidth="2.2" />
              <circle cx={sx} cy="86" r="6.5" fill="#fff7d6" stroke="#b9766b" strokeWidth="1.4" />
            </g>
          ))}
        </g>
      )
    }

    // T4: 巴洛克金箔镜 — Royal gilded baroque gold frame with acanthus scroll filigree, jeweled crown & corner gems
    if (tier === 4) {
      return (
        <g>
          <defs>
            <linearGradient id={`${uid}-gold4`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fff4b8" />
              <stop offset="35%" stopColor="#f4c95d" />
              <stop offset="72%" stopColor="#d59929" />
              <stop offset="100%" stopColor="#9c6914" />
            </linearGradient>
            <linearGradient id={`${uid}-glass4`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fffdf4" />
              <stop offset="42%" stopColor="#dff1ff" />
              <stop offset="100%" stopColor="#c7daf8" />
            </linearGradient>
          </defs>
          {/* Wall shadow */}
          <path d="M36,136 C24,104 24,68 38,44 Q80,22 122,44 C136,68 136,104 124,136 Q80,152 36,136 Z" fill="rgba(96,62,16,0.22)" />
          {/* Outer baroque acanthus scroll wings */}
          <path
            d="M32,130 C18,116 18,96 28,86 C16,74 20,50 36,42 C46,32 62,28 80,28 C98,28 114,32 124,42 C140,50 144,74 132,86 C142,96 142,116 128,130 C114,144 96,148 80,148 C64,148 46,144 32,130 Z"
            fill={`url(#${uid}-gold4)`}
            stroke="#7d5210"
            strokeWidth="1.7"
          />
          {/* Carved baroque inner filigree scroll lines */}
          <path
            d="M34,62 Q24,72 34,82 M126,62 Q136,72 126,82 M36,112 Q26,120 38,128 M124,112 Q134,120 122,128"
            fill="none"
            stroke="#fff4c4"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Inner beveled royal gold frame */}
          <path
            d="M42,126 C36,104 36,72 44,52 Q80,38 116,52 C124,72 124,104 118,126 Q80,138 42,126 Z"
            fill="#b67e1c"
            stroke="#7d5210"
            strokeWidth="1.4"
          />
          {/* Mirror glass */}
          <path
            d="M47,122 C42,102 42,74 49,56 Q80,44 111,56 C118,74 118,102 113,122 Q80,132 47,122 Z"
            fill={`url(#${uid}-glass4)`}
            stroke="#fff1b0"
            strokeWidth="1.6"
          />
          {/* Luminous mirror gleam */}
          <path d="M56,64 L96,116" stroke="#ffffff" strokeWidth="11" strokeLinecap="round" opacity="0.58" />
          <path d="M74,54 L104,94" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" opacity="0.52" />
          {/* Royal jeweled crown at top */}
          <path
            d="M58,34 L62,16 L72,25 L80,12 L88,25 L98,16 L102,34 Z"
            fill={`url(#${uid}-gold4)`}
            stroke="#7d5210"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <circle cx="80" cy="25" r="4" fill="#e54877" stroke="#fff3c4" strokeWidth="1.2" />
          <circle cx="67" cy="27" r="2.6" fill="#5da8f0" stroke="#fff3c4" strokeWidth="1" />
          <circle cx="93" cy="27" r="2.6" fill="#5da8f0" stroke="#fff3c4" strokeWidth="1" />
          {/* Corner ruby gems & bottom floral medallion */}
          {[[38, 48], [122, 48], [38, 126], [122, 126]].map(([gx, gy], i) => (
            <circle key={i} cx={gx} cy={gy} r="3.6" fill="#e54877" stroke="#fff4c4" strokeWidth="1.2" />
          ))}
          <ellipse cx="80" cy="142" rx="10" ry="6" fill="#e54877" stroke="#fff4c4" strokeWidth="1.4" />
        </g>
      )
    }

    // T5: 星月水晶魔镜 — Enchanted celestial crystal & silver-gold mirror with stained-glass lace wings, crescent moon & aurora glass
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-crystal5`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="28%" stopColor="#d8f0ff" />
            <stop offset="62%" stopColor="#e9d2ff" />
            <stop offset="100%" stopColor="#ffd7eb" />
          </linearGradient>
          <linearGradient id={`${uid}-aurora5`} x1="0" y1="0" x2="0.6" y2="1">
            <stop offset="0%" stopColor="#e5f7ff" />
            <stop offset="38%" stopColor="#d6d8ff" />
            <stop offset="72%" stopColor="#f7d4f4" />
            <stop offset="100%" stopColor="#fff2cf" />
          </linearGradient>
          <linearGradient id={`${uid}-gold5`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fff8cc" />
            <stop offset="50%" stopColor="#f5c95e" />
            <stop offset="100%" stopColor="#c98c24" />
          </linearGradient>
        </defs>
        {/* Enchanted celestial halo glow */}
        <ellipse cx="80" cy="86" rx="64" ry="66" fill="#e8d6ff" opacity={isNight ? 0.34 : 0.2} />
        {/* Translucent stained-glass crystal lace wings on left & right */}
        <path
          d="M38,66 C14,54 8,74 22,86 C10,98 18,118 38,112 Z"
          fill={`url(#${uid}-crystal5)`}
          stroke="#9c7cc4"
          strokeWidth="1.5"
          opacity="0.92"
        />
        <path
          d="M122,66 C146,54 152,74 138,86 C150,98 142,118 122,112 Z"
          fill={`url(#${uid}-crystal5)`}
          stroke="#9c7cc4"
          strokeWidth="1.5"
          opacity="0.92"
        />
        {/* Wing crystal facet lines */}
        <path d="M22,86 L36,86 M124,86 L138,86 M24,70 L36,78 M136,70 L124,78" stroke="#ffffff" strokeWidth="1.4" opacity="0.85" />
        {/* Outer faceted diamond-cut crystal frame */}
        <polygon
          points="80,26 116,44 128,86 114,130 80,148 46,130 32,86 44,44"
          fill={`url(#${uid}-crystal5)`}
          stroke="#7f62b0"
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        {/* Golden celestial trim ring */}
        <polygon
          points="80,33 110,49 120,86 108,124 80,140 52,124 40,86 50,49"
          fill="none"
          stroke={`url(#${uid}-gold5)`}
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        {/* Aurora magic mirror glass */}
        <polygon
          points="80,38 106,52 115,86 104,120 80,134 56,120 45,86 54,52"
          fill={`url(#${uid}-aurora5)`}
          stroke="#987bc7"
          strokeWidth="1.3"
        />
        {/* Shimmering starlight reflection inside mirror */}
        <path d="M56,64 L96,114" stroke="#ffffff" strokeWidth="10" strokeLinecap="round" opacity="0.56" />
        <path d="M74,52 L104,90" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.52" />
        <path d="M90,74 L92,80 L98,82 L92,84 L90,90 L88,84 L82,82 L88,80 Z" fill="#ffffff" opacity="0.92" />
        <circle cx="64" cy="104" r="2.6" fill="#ffffff" opacity="0.88" />
        <circle cx="72" cy="112" r="1.8" fill="#fff4b8" opacity="0.9" />
        {/* Top floating golden crescent moon & star crest */}
        <path
          d="M84,8 A14,14 0 1 0 84,32 A10.5,10.5 0 1 1 84,8 Z"
          fill={`url(#${uid}-gold5)`}
          stroke="#8a5e18"
          strokeWidth="1.4"
        />
        <path d="M88,14 L90,19 L95,21 L90,23 L88,28 L86,23 L81,21 L86,19 Z" fill="#fff8cc" stroke="#b8821c" strokeWidth="1" />
        {/* Bottom dangling teardrop crystal pendant */}
        <polygon points="80,142 86,151 80,157 74,151" fill="#a8e4ff" stroke="#6f5aa8" strokeWidth="1.3" />
        {/* Vertex diamond gems */}
        {[[44, 44], [116, 44], [46, 130], [114, 130]].map(([vx, vy], i) => (
          <polygon
            key={i}
            points={`${vx},${vy - 5} ${vx + 4},${vy} ${vx},${vy + 5} ${vx - 4},${vy}`}
            fill={i % 2 === 0 ? '#7fd6ff' : '#ff9fd0'}
            stroke="#ffffff"
            strokeWidth="1"
          />
        ))}
      </g>
    )
  }

  // --- 1. HANGING DECOR (mobile, wind-chime, garland) ---
  if (familyId === 'hanging-mobile') {
    return (
      <g>
        <line x1="80" y1="6" x2="80" y2="38" stroke={INK} strokeWidth="2.8" />
        <path d="M26,46 Q80,32 134,46" fill="none" stroke={GOLD_DARK} strokeWidth="4" strokeLinecap="round" />
        <line x1="36" y1="44" x2="36" y2="88" stroke={INK} strokeWidth="1.6" />
        <line x1="80" y1="38" x2="80" y2="108" stroke={INK} strokeWidth="1.6" />
        <line x1="124" y1="44" x2="124" y2="82" stroke={INK} strokeWidth="1.6" />
        {/* Hanging Saturn planet, crescent & star */}
        <circle cx="80" cy="112" r="16" fill={c1} stroke={INK} strokeWidth="2.2" />
        <ellipse cx="80" cy="112" rx="28" ry="7" fill="none" stroke={c2} strokeWidth="3.2" transform="rotate(-18 80 112)" />
        <polygon points="36,78 40,86 49,87 42,93 44,102 36,97 28,102 30,93 23,87 32,86" fill={c2} stroke={INK} strokeWidth="1.6" />
        <circle cx="124" cy="86" r="10" fill="#f7a8c4" stroke={INK} strokeWidth="1.8" />
      </g>
    )
  }

  if (familyId === 'wind-chime') {
    return (
      <g>
        <line x1="80" y1="6" x2="80" y2="30" stroke={INK} strokeWidth="2.6" />
        <ellipse cx="80" cy="36" rx="34" ry="9" fill={wood} stroke={INK} strokeWidth="2.4" />
        {[54, 68, 80, 92, 106].map((cx, i) => (
          <g key={i}>
            <line x1={cx} y1="44" x2={cx} y2={88 + (i % 3) * 14} stroke={INK} strokeWidth="1.4" />
            <rect x={cx - 4} y={56} width="8" height={34 + (i % 3) * 14} rx="4" fill={i % 2 === 0 ? c1 : c2} stroke={INK} strokeWidth="1.6" />
          </g>
        ))}
        <path d="M70,126 Q80,114 90,126 L80,148 Z" fill={c1} stroke={INK} strokeWidth="2" />
      </g>
    )
  }

  if (familyId === 'garland') {
    return (
      <g>
        <path d="M12,48 Q80,96 148,48" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        {[30, 55, 80, 105, 130].map((gx, i) => {
          const gy = 58 + (2 - Math.abs(i - 2)) * 9
          return tier >= 2 ? (
            <g key={i} transform={`translate(${gx}, ${gy})`}>
              {isNight && <circle cx="0" cy="10" r="16" fill="#ffe98f" opacity="0.45" />}
              <circle cx="0" cy="10" r="8" fill={i % 2 === 0 ? '#fff2a6' : c1} stroke={INK} strokeWidth="1.8" />
            </g>
          ) : (
            <polygon
              key={i}
              points={`${gx - 10},${gy} ${gx + 10},${gy} ${gx},${gy + 22}`}
              fill={i % 2 === 0 ? c1 : c2}
              stroke={INK}
              strokeWidth="1.8"
            />
          )
        })}
      </g>
    )
  }

  // --- 2. TABLETOP DECOR (vase, pillow, candle, globe, ornament, stationery, cake-stand, bath-toy) ---
  if (familyId === 'vase') {
    return (
      <g>
        <ellipse cx="80" cy="144" rx="30" ry="7" fill="rgba(72,44,24,0.22)" />
        {/* Bouquet flowers */}
        <path d="M80,76 L58,42 M80,76 L80,32 M80,76 L102,44" stroke={LEAF_DARK} strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="58" cy="40" r="12" fill={c2} stroke={INK} strokeWidth="1.8" />
        <circle cx="102" cy="42" r="12" fill={c2} stroke={INK} strokeWidth="1.8" />
        <circle cx="80" cy="30" r="14" fill="#ef7a98" stroke={INK} strokeWidth="2" />
        <circle cx="80" cy="30" r="5" fill="#ffe169" />
        {/* Sculpted amphora ceramic/crystal vase */}
        <path
          d="M62,74 L98,74 L92,88 C110,100 108,136 90,142 L70,142 C52,136 50,100 68,88 Z"
          fill={`url(#${uid}-main)`}
          stroke={INK}
          strokeWidth="2.6"
        />
        <ellipse cx="70" cy="108" rx="5" ry="14" fill="#ffffff" opacity="0.45" transform="rotate(-12 70 108)" />
      </g>
    )
  }

  if (familyId === 'pillow') {
    return (
      <g>
        <ellipse cx="80" cy="134" rx="48" ry="10" fill="rgba(72,44,24,0.2)" />
        {tier >= 2 ? (
          /* Plump heart-shaped cushion */
          <path
            d="M80,126 C36,96 22,58 44,40 C60,28 74,40 80,52 C86,40 100,28 116,40 C138,58 124,96 80,126 Z"
            fill={`url(#${uid}-main)`}
            stroke={INK}
            strokeWidth="2.8"
          />
        ) : (
          <path
            d="M32,48 Q80,36 128,48 Q138,88 128,124 Q80,134 32,124 Q22,88 32,48 Z"
            fill={`url(#${uid}-main)`}
            stroke={INK}
            strokeWidth="2.6"
          />
        )}
        <path d="M50,62 Q64,52 74,60" fill="none" stroke="#ffffff" strokeWidth="3.5" opacity="0.55" strokeLinecap="round" />
      </g>
    )
  }

  if (familyId === 'candle') {
    return (
      <g>
        {(isNight || tier >= 2) && <circle cx="80" cy="48" r="44" fill="#ffe68c" opacity={isNight ? 0.45 : 0.25} />}
        <ellipse cx="80" cy="144" rx="34" ry="7" fill="rgba(72,44,24,0.22)" />
        <ellipse cx="80" cy="138" rx="30" ry="8" fill={GOLD} stroke={GOLD_DARK} strokeWidth="2.4" />
        <rect x="74" y="96" width="12" height="42" fill={GOLD} stroke={GOLD_DARK} strokeWidth="2.2" />
        {/* Three-branch candelabra for tier 3 */}
        {tier >= 3 && (
          <path d="M44,82 Q44,108 80,108 Q116,108 116,82" fill="none" stroke={GOLD} strokeWidth="5" strokeLinecap="round" />
        )}
        {(tier >= 3 ? [44, 80, 116] : [80]).map((cx) => (
          <g key={cx}>
            <rect x={cx - 8} y="56" width="16" height="40" rx="4" fill="#fffdf5" stroke={INK} strokeWidth="2" />
            <path d={`M${cx},32 C${cx + 8},42 ${cx + 7},52 ${cx},54 C${cx - 7},52 ${cx - 8},42 ${cx},32 Z`} fill="#ffab40" />
            <path d={`M${cx},40 C${cx + 4},45 ${cx + 3},51 ${cx},52 C${cx - 3},51 ${cx - 4},45 ${cx},40 Z`} fill="#fff59d" />
          </g>
        ))}
      </g>
    )
  }

  if (familyId === 'globe') {
    return (
      <g>
        <ellipse cx="80" cy="144" rx="34" ry="7" fill="rgba(72,44,24,0.22)" />
        <ellipse cx="80" cy="138" rx="28" ry="8" fill={wood} stroke={INK} strokeWidth="2.4" />
        <rect x="75" y="114" width="10" height="24" fill={GOLD} stroke={INK} strokeWidth="2" />
        {/* Meridian arc */}
        <path d="M80,22 A48,48 0 0 1 80,118" fill="none" stroke={GOLD_DARK} strokeWidth="5" strokeLinecap="round" />
        {/* Earth sphere */}
        <circle cx="80" cy="70" r="38" fill={c1} stroke={INK} strokeWidth="2.6" />
        {/* Continents */}
        <path d="M56,52 Q72,42 84,54 Q78,72 64,74 Q50,68 56,52 Z" fill="#77c96d" stroke="#3c7d36" strokeWidth="1.5" />
        <path d="M86,68 Q104,64 110,82 Q98,98 84,90 Q80,78 86,68 Z" fill="#88d47b" stroke="#3c7d36" strokeWidth="1.5" />
        <ellipse cx="66" cy="52" rx="10" ry="5" fill="#ffffff" opacity="0.4" transform="rotate(-28 66 52)" />
      </g>
    )
  }

  if (familyId === 'cake-stand') {
    return (
      <g>
        <ellipse cx="80" cy="144" rx="34" ry="7" fill="rgba(72,44,24,0.22)" />
        <ellipse cx="80" cy="138" rx="26" ry="7" fill="#fffdf9" stroke={INK} strokeWidth="2.2" />
        <rect x="74" y="106" width="12" height="32" fill="#fffdf9" stroke={INK} strokeWidth="2" />
        <ellipse cx="80" cy="106" rx="50" ry="10" fill="#fffdf9" stroke={INK} strokeWidth="2.4" />
        {/* Two-tier strawberry cream cake */}
        <rect x="44" y="76" width="72" height="28" rx="6" fill={c1} stroke={INK} strokeWidth="2.2" />
        <path d="M44,82 Q56,92 68,82 Q80,92 92,82 Q104,92 116,82 L116,74 L44,74 Z" fill="#fffaf2" stroke={INK} strokeWidth="1.6" />
        <rect x="58" y="50" width="44" height="24" rx="5" fill={c2} stroke={INK} strokeWidth="2.2" />
        {/* Strawberry topper */}
        <path d="M74,48 C74,38 86,38 86,48 C86,52 74,52 74,48 Z" fill="#e84c64" stroke={INK} strokeWidth="1.6" />
      </g>
    )
  }

  if (familyId === 'bath-toy') {
    return (
      <g>
        <ellipse cx="80" cy="136" rx="46" ry="10" fill="rgba(72,150,210,0.28)" />
        {/* Cute classic rubber ducky */}
        <ellipse cx="78" cy="108" rx="42" ry="26" fill="#ffd84d" stroke={INK} strokeWidth="2.6" />
        <circle cx="58" cy="68" r="24" fill="#ffe166" stroke={INK} strokeWidth="2.6" />
        {/* Orange beak */}
        <path d="M36,68 Q22,68 24,76 Q34,82 42,76 Z" fill="#ff8c38" stroke={INK} strokeWidth="2" />
        <circle cx="52" cy="64" r="3.8" fill={INK} />
        <circle cx="51" cy="62.5" r="1.3" fill="#ffffff" />
        {/* Wing */}
        <path d="M68,98 Q96,94 106,112 Q86,120 68,108 Z" fill="#f5c230" stroke={INK} strokeWidth="2" />
        {/* Floating soap bubbles */}
        <circle cx="116" cy="48" r="12" fill="#dff6ff" opacity="0.82" stroke="#7bc3e6" strokeWidth="1.8" />
        <circle cx="132" cy="70" r="8" fill="#dff6ff" opacity="0.82" stroke="#7bc3e6" strokeWidth="1.6" />
      </g>
    )
  }

  if (familyId === 'stationery') {
    return (
      <g>
        <ellipse cx="80" cy="142" rx="34" ry="7" fill="rgba(72,44,24,0.22)" />
        {/* Pencils & ruler sticking out */}
        <rect x="52" y="34" width="10" height="58" rx="2" fill="#ffd54f" stroke={INK} strokeWidth="2" transform="rotate(-12 57 64)" />
        <rect x="74" y="26" width="10" height="64" rx="2" fill="#70c4f0" stroke={INK} strokeWidth="2" />
        <rect x="96" y="36" width="10" height="56" rx="2" fill="#f27d9b" stroke={INK} strokeWidth="2" transform="rotate(14 101 64)" />
        {/* Ceramic cup */}
        <path d="M46,74 L114,74 L106,138 Q80,144 54,138 Z" fill={`url(#${uid}-main)`} stroke={INK} strokeWidth="2.6" />
        <circle cx="80" cy="106" r="12" fill={c2} stroke={INK} strokeWidth="1.8" />
      </g>
    )
  }

  if (familyId === 'ornament') {
    return (
      <g>
        <ellipse cx="80" cy="142" rx="40" ry="8" fill="rgba(72,44,24,0.22)" />
        {/* Crystal snowglobe / magic ball */}
        <path d="M44,116 L116,116 L122,138 L38,138 Z" fill={wood} stroke={INK} strokeWidth="2.6" />
        <circle cx="80" cy="74" r="46" fill="#e2f4ff" stroke={tier >= 3 ? GOLD_DARK : INK} strokeWidth="2.8" />
        {/* Tiny castle silhouette inside */}
        <rect x="64" y="76" width="32" height="32" fill={c1} stroke={INK} strokeWidth="1.8" />
        <polygon points="60,76 80,52 100,76" fill={c2} stroke={INK} strokeWidth="1.8" />
        <circle cx="56" cy="54" r="3" fill="#ffffff" />
        <circle cx="102" cy="50" r="3.5" fill="#ffffff" />
        <circle cx="96" cy="72" r="2.5" fill="#ffffff" />
      </g>
    )
  }

  // --- 3. WALL DECOR (photo-wall, tapestry, wall-sticker, trophy-shelf, kitchen-rack) ---
  if (familyId === 'photo-wall') {
    return (
      <g>
        <path d="M16,42 Q80,62 144,42" fill="none" stroke={INK} strokeWidth="2.4" />
        {[
          { x: 42, y: 74, r: -10, col: '#f7b2c4' },
          { x: 80, y: 82, r: 4, col: '#a8ddf5' },
          { x: 118, y: 72, r: 9, col: '#ffe28a' }
        ].map((p, i) => (
          <g key={i} transform={`translate(${p.x}, ${p.y}) rotate(${p.r})`}>
            <rect x="-20" y="-24" width="40" height="48" rx="3" fill="#ffffff" stroke={INK} strokeWidth="2" />
            <rect x="-15" y="-18" width="30" height="28" fill={p.col} />
            <circle cx="0" cy="-6" r="6" fill="#fffdf5" opacity="0.8" />
          </g>
        ))}
      </g>
    )
  }

  if (familyId === 'trophy-shelf') {
    return (
      <g>
        <rect x="18" y="106" width="124" height="14" rx="4" fill={wood} stroke={INK} strokeWidth="2.4" />
        {/* Golden trophy cup */}
        <path d="M58,42 L102,42 L96,76 Q80,90 64,76 Z" fill={GOLD} stroke={GOLD_DARK} strokeWidth="2.4" />
        <path d="M58,48 Q42,48 44,64 Q48,74 62,70" fill="none" stroke={GOLD_DARK} strokeWidth="3.5" />
        <path d="M102,48 Q118,48 116,64 Q112,74 98,70" fill="none" stroke={GOLD_DARK} strokeWidth="3.5" />
        <rect x="74" y="84" width="12" height="14" fill={GOLD} stroke={GOLD_DARK} strokeWidth="2" />
        <rect x="64" y="96" width="32" height="10" rx="2" fill="#8c5835" stroke={INK} strokeWidth="2" />
        <polygon points="80,50 83,57 90,58 85,63 86,70 80,66 74,70 75,63 70,58 77,57" fill="#fff8c4" />
      </g>
    )
  }

  // --- 4. OUTDOOR PORCH DECOR (mailbox, door-sign, weathervane) ---
  if (familyId === 'mailbox') {
    return (
      <g>
        <ellipse cx="80" cy="144" rx="30" ry="7" fill="rgba(42,84,26,0.24)" />
        <rect x="74" y="76" width="12" height="66" rx="3" fill={wood} stroke={INK} strokeWidth="2.4" />
        <path d="M36,78 L36,48 A24,24 0 0 1 60,24 L112,24 A16,16 0 0 1 128,40 L128,78 Z" fill={`url(#${uid}-main)`} stroke={INK} strokeWidth="2.6" />
        <path d="M36,78 L36,48 A24,24 0 0 1 60,24 A24,24 0 0 1 84,48 L84,78 Z" fill={c2} stroke={INK} strokeWidth="2.4" />
        {/* Red postal flag */}
        <line x1="106" y1="62" x2="106" y2="34" stroke="#d9485b" strokeWidth="4" strokeLinecap="round" />
        <polygon points="106,34 124,38 106,44" fill="#d9485b" stroke={INK} strokeWidth="1.4" />
      </g>
    )
  }

  if (familyId === 'door-sign') {
    return (
      <g>
        {/* Festive floral door wreath */}
        <circle cx="80" cy="80" r="46" fill="none" stroke="#5aa84d" strokeWidth="20" />
        <circle cx="80" cy="80" r="55" fill="none" stroke={LEAF_DARK} strokeWidth="2.2" />
        <circle cx="80" cy="80" r="36" fill="none" stroke={LEAF_DARK} strokeWidth="2.2" />
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <circle
            key={deg}
            cx={80 + Math.cos((deg * Math.PI) / 180) * 46}
            cy={80 + Math.sin((deg * Math.PI) / 180) * 46}
            r="9"
            fill={deg % 120 === 0 ? '#f07898' : c2}
            stroke={INK}
            strokeWidth="1.6"
          />
        ))}
        {/* Top ribbon bow */}
        <path d="M80,34 L62,22 L66,40 Z M80,34 L98,22 L94,40 Z" fill="#e65378" stroke={INK} strokeWidth="1.8" />
        <circle cx="80" cy="34" r="6" fill="#ff94b0" stroke={INK} strokeWidth="1.6" />
      </g>
    )
  }

  if (familyId === 'weathervane') {
    return (
      <g>
        <line x1="80" y1="24" x2="80" y2="144" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        <line x1="26" y1="66" x2="134" y2="66" stroke={INK} strokeWidth="4.5" strokeLinecap="round" />
        <polygon points="134,66 118,56 122,66 118,76" fill={GOLD} stroke={INK} strokeWidth="2" />
        {/* Pinwheel / Rooster crest */}
        <circle cx="80" cy="48" r="18" fill={c1} stroke={INK} strokeWidth="2.4" />
        <polygon points="80,22 90,42 70,42" fill={c2} stroke={INK} strokeWidth="1.8" />
      </g>
    )
  }

  // --- 5. ARCHITECTURAL SKIN SWATCHES (realistic textured preview tiles!) ---
  if (template === 'skin-swatch') {
    return (
      <g>
        <rect x="16" y="16" width="128" height="128" rx="18" fill={`url(#${uid}-main)`} stroke={INK} strokeWidth="3" />
        {familyId === 'roof-skin' && (
          <g fill={c2} stroke={INK} strokeWidth="1.8" opacity="0.85">
            {[42, 72, 102].map((ry) => (
              <path key={ry} d={`M24,${ry} Q40,${ry + 18} 56,${ry} Q72,${ry + 18} 88,${ry} Q104,${ry + 18} 120,${ry} Q128,${ry + 14} 136,${ry}`} fill="none" strokeWidth="3.5" />
            ))}
          </g>
        )}
        {familyId === 'door-skin' && (
          <g>
            <path d="M48,140 L48,54 A32,32 0 0 1 112,54 L112,140 Z" fill={c1} stroke={INK} strokeWidth="2.8" />
            <circle cx="80" cy="64" r="16" fill="#dff4ff" stroke={INK} strokeWidth="2.2" />
            <circle cx="98" cy="102" r="5" fill={GOLD} stroke={INK} strokeWidth="1.6" />
          </g>
        )}
        {familyId === 'window-skin' && (
          <g>
            <rect x="38" y="34" width="84" height="92" rx="10" fill="#d9f2ff" stroke="#ffffff" strokeWidth="6" />
            <line x1="80" y1="34" x2="80" y2="126" stroke="#ffffff" strokeWidth="5" />
            <line x1="38" y1="80" x2="122" y2="80" stroke="#ffffff" strokeWidth="5" />
          </g>
        )}
        {(familyId === 'wallpaper' || familyId === 'exterior-skin' || familyId === 'flooring') && (
          <g stroke={c2} strokeWidth="2.4" opacity="0.72">
            <line x1="48" y1="20" x2="48" y2="140" />
            <line x1="80" y1="20" x2="80" y2="140" />
            <line x1="112" y1="20" x2="112" y2="140" />
            <line x1="20" y1="80" x2="140" y2="80" />
          </g>
        )}
      </g>
    )
  }

  // --- 6. GARDEN BUDDIES (T1 Snail -> T2 Rabbit -> T3 Deer -> T4 Unicorn) ---
  if (familyId === 'garden-buddy') {
    if (tier === 1) {
      // Spiral-shell cute snail
      return (
        <g>
          <ellipse cx="80" cy="136" rx="50" ry="10" fill="rgba(42,84,26,0.24)" />
          <path d="M30,126 Q80,118 128,126 Q134,114 120,104 L42,110 Z" fill="#f7d5b0" stroke={INK} strokeWidth="2.4" />
          <circle cx="72" cy="90" r="32" fill="#d98b54" stroke={INK} strokeWidth="2.6" />
          <path d="M72,90 m-16,0 a16,16 0 1,1 28,10 a10,10 0 1,1 -16,-12" fill="none" stroke="#fff0d9" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="118" y1="104" x2="126" y2="84" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="126" y1="106" x2="136" y2="88" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="126" cy="84" r="3.5" fill={INK} />
          <circle cx="136" cy="88" r="3.5" fill={INK} />
        </g>
      )
    }
    if (tier === 3) {
      // Spotted fawn / little deer
      return (
        <g>
          <ellipse cx="80" cy="142" rx="44" ry="9" fill="rgba(42,84,26,0.24)" />
          <rect x="52" y="106" width="8" height="34" rx="3" fill="#c98856" stroke={INK} strokeWidth="2" />
          <rect x="98" y="106" width="8" height="34" rx="3" fill="#c98856" stroke={INK} strokeWidth="2" />
          <ellipse cx="80" cy="96" rx="36" ry="22" fill="#d99a68" stroke={INK} strokeWidth="2.5" />
          <circle cx="70" cy="92" r="4" fill="#fff5e6" />
          <circle cx="86" cy="88" r="3.5" fill="#fff5e6" />
          <circle cx="96" cy="98" r="3.5" fill="#fff5e6" />
          <rect x="92" y="54" width="16" height="36" rx="7" fill="#d99a68" stroke={INK} strokeWidth="2.2" />
          <circle cx="104" cy="52" r="18" fill="#e6ab7c" stroke={INK} strokeWidth="2.4" />
          <ellipse cx="92" cy="36" rx="5" ry="11" fill="#d99a68" stroke={INK} strokeWidth="2" transform="rotate(-22 92 36)" />
          <circle cx="110" cy="50" r="3" fill={INK} />
        </g>
      )
    }
    if (tier >= 4) {
      // Magical Unicorn with golden horn & rainbow mane!
      return (
        <g>
          <ellipse cx="80" cy="142" rx="48" ry="10" fill="rgba(42,84,26,0.24)" />
          <rect x="50" y="106" width="9" height="34" rx="4" fill="#fff8fc" stroke={INK} strokeWidth="2.2" />
          <rect x="98" y="106" width="9" height="34" rx="4" fill="#fff8fc" stroke={INK} strokeWidth="2.2" />
          {/* Rainbow tail */}
          <path d="M44,96 Q20,90 22,118 Q36,116 46,106 Z" fill="#f79ac4" stroke={INK} strokeWidth="2" />
          <ellipse cx="78" cy="96" rx="36" ry="22" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
          <path d="M90,86 L96,46 L116,52 L110,90 Z" fill="#ffffff" stroke={INK} strokeWidth="2.2" />
          {/* Rainbow mane */}
          <path d="M90,50 Q74,56 80,82 Q92,76 94,54 Z" fill="#a8d8ff" stroke={INK} strokeWidth="1.8" />
          <ellipse cx="108" cy="48" rx="20" ry="16" fill="#ffffff" stroke={INK} strokeWidth="2.4" />
          {/* Golden spiral horn */}
          <polygon points="110,34 128,10 118,38" fill={GOLD} stroke={GOLD_DARK} strokeWidth="2" />
          <circle cx="114" cy="46" r="3" fill={INK} />
        </g>
      )
    }
    // T2 Cute long-eared white rabbit
    return (
      <g>
        <ellipse cx="80" cy="140" rx="40" ry="9" fill="rgba(42,84,26,0.24)" />
        <ellipse cx="80" cy="108" rx="32" ry="26" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
        <circle cx="80" cy="68" r="24" fill="#ffffff" stroke={INK} strokeWidth="2.5" />
        <ellipse cx="68" cy="34" rx="8" ry="22" fill="#ffffff" stroke={INK} strokeWidth="2.2" transform="rotate(-10 68 34)" />
        <ellipse cx="92" cy="34" rx="8" ry="22" fill="#ffffff" stroke={INK} strokeWidth="2.2" transform="rotate(10 92 34)" />
        <ellipse cx="68" cy="36" rx="4" ry="14" fill="#ffc4d4" transform="rotate(-10 68 36)" />
        <ellipse cx="92" cy="36" rx="4" ry="14" fill="#ffc4d4" transform="rotate(10 92 36)" />
        <circle cx="71" cy="66" r="3.4" fill={INK} />
        <circle cx="89" cy="66" r="3.4" fill={INK} />
        <ellipse cx="80" cy="73" rx="4" ry="2.8" fill="#f0829e" />
      </g>
    )
  }

  // --- 6.5 GARDEN PATH (T1 kept; T2 Winding Cobblestone -> T3 Colorful Flagstone Boulevard) ---
  if (familyId === 'garden-path' && tier >= 2) {
    if (tier === 2) {
      // T2: 鹅卵石小径 — winding 2.5D cobblestone footpath with grass tufts
      const stones = [
        [66, 46, 12, 6, '#d9cfc1'], [86, 48, 11, 5.5, '#c7bdb0'],
        [58, 64, 15, 7, '#e6ddd0'], [82, 66, 16, 7.5, '#cfc4b6'], [104, 68, 12, 6, '#dbd2c5'],
        [46, 86, 18, 9, '#d1c5b6'], [76, 88, 20, 9.5, '#ebe2d5'], [106, 90, 17, 8.5, '#c4b8a8'],
        [36, 112, 22, 11, '#e8dfd1'], [72, 116, 24, 11.5, '#d4c9ba'], [110, 114, 21, 10.5, '#ebe2d5'],
        [52, 138, 26, 12, '#cfc3b4'], [96, 138, 25, 11.5, '#e6dcd0']
      ] as const
      return (
        <g>
          <path d="M52,38 Q86,62 124,146 L16,146 Q32,76 52,38 Z" fill="#b8a894" opacity="0.55" />
          {stones.map(([sx, sy, rx, ry, col], i) => (
            <ellipse key={i} cx={sx} cy={sy} rx={rx} ry={ry} fill={col} stroke="#8c7d6b" strokeWidth="1.4" />
          ))}
          {/* Little border grass tufts */}
          <path d="M22,102 Q18,92 14,98 M24,104 Q24,90 28,96" fill="none" stroke={LEAF_DARK} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M134,126 Q138,116 144,122 M132,126 Q132,114 128,120" fill="none" stroke={LEAF_DARK} strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )
    }
    // T3: 彩色石板路 — fairytale pastel flagstone walkway with stone curb & tiny wildflowers
    return (
      <g>
        <polygon points="44,34 116,34 150,146 10,146" fill="#e6d6c3" stroke="#9e8a73" strokeWidth="1.8" />
        {/* Pastel mosaic flagstones in 2.5D perspective */}
        <polygon points="52,40 80,40 78,60 44,60" fill="#f7c8d6" stroke={INK} strokeWidth="1.3" />
        <polygon points="84,40 110,40 118,60 82,60" fill="#bce3f7" stroke={INK} strokeWidth="1.3" />
        <polygon points="40,66 74,66 70,92 30,92" fill="#ffe7a8" stroke={INK} strokeWidth="1.3" />
        <polygon points="78,66 122,66 132,92 76,92" fill="#f5d9ec" stroke={INK} strokeWidth="1.3" />
        <polygon points="24,98 66,98 60,138 14,138" fill="#c7edd0" stroke={INK} strokeWidth="1.3" />
        <polygon points="72,98 134,98 144,138 66,138" fill="#f7c8d6" stroke={INK} strokeWidth="1.3" />
        {/* Cute border daisies */}
        <circle cx="24" cy="72" r="5" fill="#ffffff" stroke="#d98aa4" strokeWidth="1.2" />
        <circle cx="24" cy="72" r="2" fill="#ffd44f" />
        <circle cx="136" cy="76" r="5" fill="#ffffff" stroke="#d98aa4" strokeWidth="1.2" />
        <circle cx="136" cy="76" r="2" fill="#ffd44f" />
      </g>
    )
  }

  // --- 6.6 GARDEN FENCE (T1 kept; T2 Ornate White Picket Fence -> T3 Lush Rose Flower Wall) ---
  if (familyId === 'garden-fence' && tier >= 2) {
    if (tier === 2) {
      // T2: 白色尖栅栏 — European sculpted white picket fence with finial posts & gentle arch
      return (
        <g>
          <ellipse cx="80" cy="140" rx="70" ry="8" fill="rgba(42,84,26,0.2)" />
          <rect x="14" y="72" width="132" height="10" rx="2" fill="#edf2f7" stroke="#9aa8b8" strokeWidth="1.5" />
          <rect x="14" y="110" width="132" height="10" rx="2" fill="#edf2f7" stroke="#9aa8b8" strokeWidth="1.5" />
          {/* Tall finial posts left & right */}
          {[18, 142].map((px) => (
            <g key={px}>
              <rect x={px - 7} y="44" width="14" height="94" rx="2" fill="#ffffff" stroke="#9aa8b8" strokeWidth="1.6" />
              <circle cx={px} cy="38" r="8" fill="#ffffff" stroke="#9aa8b8" strokeWidth="1.6" />
            </g>
          ))}
          {/* Scalloped white pickets */}
          {[40, 60, 80, 100, 120].map((fx, i) => {
            const topY = 58 - Math.abs(i - 2) * 5
            return (
              <polygon
                key={fx}
                points={`${fx - 7},138 ${fx - 7},${topY + 12} ${fx},${topY} ${fx + 7},${topY + 12} ${fx + 7},138`}
                fill="#ffffff"
                stroke="#9aa8b8"
                strokeWidth="1.5"
              />
            )
          })}
        </g>
      )
    }
    // T3: 玫瑰花墙 — white diamond lattice trellis draped in lush ivy & blooming red/pink roses!
    return (
      <g>
        <ellipse cx="80" cy="142" rx="70" ry="9" fill="rgba(42,84,26,0.24)" />
        {/* White arched lattice wall frame */}
        <path d="M16,138 L16,52 Q80,22 144,52 L144,138 Z" fill="#fffdf9" stroke="#a69a92" strokeWidth="2.4" />
        {/* Diamond trellis grid */}
        <g stroke="#d4c7bd" strokeWidth="1.6">
          <line x1="22" y1="68" x2="92" y2="138" />
          <line x1="56" y1="42" x2="142" y2="128" />
          <line x1="138" y1="68" x2="68" y2="138" />
          <line x1="104" y1="42" x2="18" y2="128" />
        </g>
        {/* Lush climbing ivy foliage */}
        <path d="M14,126 Q22,68 48,44 Q80,26 112,44 Q138,68 146,126 Q116,112 80,122 Q44,112 14,126 Z" fill="#52a346" stroke={LEAF_DARK} strokeWidth="2" />
        {/* Angular blooming red & pink roses across the wall */}
        {[
          [36, 72, '#e0486c'], [62, 50, '#ff8cb0'], [96, 48, '#e0486c'],
          [124, 70, '#ff8cb0'], [50, 96, '#e0486c'], [82, 82, '#ff6b8d'], [114, 98, '#e0486c']
        ].map(([rx, ry, col], i) => (
          <g key={i} transform={`translate(${rx}, ${ry})`}>
            <path d="M0,-12 L8,-8 L12,0 L8,10 L0,12 L-8,10 L-12,0 L-8,-8 Z" fill={col as string} stroke={INK} strokeWidth="1.4" />
            <path d="M-4,-2 C-4,-6 4,-6 5,-1 C6,3 1,6 -3,4" fill="none" stroke="#fff0f4" strokeWidth="1.3" strokeLinecap="round" />
          </g>
        ))}
      </g>
    )
  }

  // --- 7. GARDEN FACILITIES (birdhouse, scarecrow, sculpture, sandbox, garden-arch, garden-house, playground, water, etc.) ---
  if (familyId === 'birdhouse') {
    return (
      <g>
        <ellipse cx="80" cy="144" rx="28" ry="7" fill="rgba(42,84,26,0.24)" />
        <rect x="75" y="88" width="10" height="54" rx="3" fill={wood} stroke={INK} strokeWidth="2.2" />
        <rect x="46" y="48" width="68" height="44" rx="5" fill={c1} stroke={INK} strokeWidth="2.5" />
        <polygon points="36,52 80,18 124,52" fill={c2} stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
        <circle cx="80" cy="68" r="11" fill="#463024" stroke={INK} strokeWidth="2" />
        <rect x="70" y="82" width="20" height="5" rx="2" fill={wood} stroke={INK} strokeWidth="1.6" />
      </g>
    )
  }

  if (familyId === 'scarecrow') {
    return (
      <g>
        <ellipse cx="80" cy="144" rx="34" ry="8" fill="rgba(42,84,26,0.24)" />
        <line x1="80" y1="68" x2="80" y2="142" stroke={wood} strokeWidth="8" strokeLinecap="round" />
        <line x1="30" y1="84" x2="130" y2="84" stroke={wood} strokeWidth="7" strokeLinecap="round" />
        {/* Straw shirt */}
        <polygon points="56,74 104,74 112,118 48,118" fill={c2} stroke={INK} strokeWidth="2.4" />
        {/* Round smiling head & straw hat */}
        <circle cx="80" cy="54" r="18" fill="#fae2b8" stroke={INK} strokeWidth="2.4" />
        <circle cx="74" cy="52" r="2.5" fill={INK} />
        <circle cx="86" cy="52" r="2.5" fill={INK} />
        <path d="M74,60 Q80,66 86,60" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        <ellipse cx="80" cy="40" rx="32" ry="7" fill={c1} stroke={INK} strokeWidth="2.2" />
        <polygon points="62,38 80,14 98,38" fill={c1} stroke={INK} strokeWidth="2.2" />
      </g>
    )
  }

  if (familyId === 'garden-arch') {
    return (
      <g>
        <ellipse cx="80" cy="142" rx="64" ry="9" fill="rgba(42,84,26,0.24)" />
        <path d="M26,140 L26,76 A54,54 0 0 1 134,76 L134,140" fill="none" stroke={wood} strokeWidth="12" strokeLinecap="round" />
        <path d="M26,140 L26,76 A54,54 0 0 1 134,76 L134,140" fill="none" stroke={INK} strokeWidth="2" />
        {tier >= 2 && (
          <g>
            {[
              [30, 82], [44, 46], [80, 26], [116, 46], [130, 82]
            ].map(([rx, ry], i) => (
              <g key={i}>
                <circle cx={rx} cy={ry} r="12" fill="#5aa84d" stroke={LEAF_DARK} strokeWidth="1.8" />
                {tier >= 3 && <circle cx={rx} cy={ry} r="6.5" fill={c2} stroke={INK} strokeWidth="1.4" />}
              </g>
            ))}
          </g>
        )}
      </g>
    )
  }

  if (familyId === 'sculpture') {
    return (
      <g>
        <ellipse cx="80" cy="144" rx="40" ry="8" fill="rgba(42,84,26,0.24)" />
        {/* Marble pedestal */}
        <rect x="48" y="106" width="64" height="34" rx="4" fill="#e8e2d8" stroke={INK} strokeWidth="2.4" />
        <rect x="42" y="100" width="76" height="10" rx="3" fill="#f5f0e8" stroke={INK} strokeWidth="2" />
        {/* Sculpted angel/rabbit marble statue */}
        <ellipse cx="80" cy="80" rx="22" ry="20" fill={c2} stroke={INK} strokeWidth="2.4" />
        <circle cx="80" cy="52" r="14" fill={c2} stroke={INK} strokeWidth="2.4" />
        {tier >= 3 && (
          <>
            <path d="M60,72 Q34,54 44,86 Z" fill="#ffffff" stroke={INK} strokeWidth="2" />
            <path d="M100,72 Q126,54 116,86 Z" fill="#ffffff" stroke={INK} strokeWidth="2" />
          </>
        )}
      </g>
    )
  }

  if (familyId === 'garden-house' && tier >= 5) {
    // T5 Starlight Glasshouse conservatory
    return (
      <g>
        <ellipse cx="80" cy="144" rx="68" ry="10" fill="rgba(42,84,26,0.25)" />
        <path d="M22,138 L22,68 Q80,14 138,68 L138,138 Z" fill="#d9f4ff" opacity="0.88" stroke={GOLD_DARK} strokeWidth="3" />
        <line x1="52" y1="42" x2="52" y2="138" stroke={GOLD} strokeWidth="2.5" />
        <line x1="80" y1="28" x2="80" y2="138" stroke={GOLD} strokeWidth="2.5" />
        <line x1="108" y1="42" x2="108" y2="138" stroke={GOLD} strokeWidth="2.5" />
        <line x1="22" y1="84" x2="138" y2="84" stroke={GOLD} strokeWidth="2.5" />
        <path d="M66,138 L66,94 A14,14 0 0 1 94,94 L94,138 Z" fill="#fff9ed" stroke={GOLD_DARK} strokeWidth="2.4" />
      </g>
    )
  }

  if (familyId === 'lotus') {
    return (
      <g>
        <ellipse cx="80" cy="122" rx="64" ry="22" fill="#82d2f2" stroke="#4f99bd" strokeWidth="2.2" />
        {/* Lily pads */}
        <path d="M46,120 m-24,0 a24,11 0 1,0 44,-4 l-20,4 Z" fill="#5db552" stroke={LEAF_DARK} strokeWidth="2" />
        <path d="M114,126 m-22,0 a22,10 0 1,0 40,-4 l-18,4 Z" fill="#6ac45e" stroke={LEAF_DARK} strokeWidth="2" />
        {/* Layered pointed pink lotus petals */}
        <g transform="translate(80, 96)">
          {[-42, -20, 0, 20, 42].map((deg) => (
            <path
              key={deg}
              d="M0,14 C-10,0 -10,-22 0,-32 C10,-22 10,0 0,14 Z"
              fill={c1}
              stroke={INK}
              strokeWidth="1.8"
              transform={`rotate(${deg} 0 14)`}
            />
          ))}
          <circle cx="0" cy="8" r="7" fill="#ffe169" stroke={INK} strokeWidth="1.4" />
        </g>
      </g>
    )
  }

  if (familyId === 'playground') {
    // T1: 秋千 (2.5D A-frame wooden garden swing)
    if (tier === 1) {
      return (
        <g>
          <ellipse cx="80" cy="142" rx="58" ry="9" fill="rgba(42,84,26,0.22)" />
          {/* Rear A-frame legs (shaded) */}
          <line x1="36" y1="30" x2="48" y2="136" stroke="#99643a" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="124" y1="30" x2="112" y2="136" stroke="#99643a" strokeWidth="5.5" strokeLinecap="round" />
          {/* Top beam */}
          <line x1="26" y1="30" x2="134" y2="30" stroke="#c98e5d" strokeWidth="7.5" strokeLinecap="round" />
          {/* Front A-frame legs */}
          <line x1="36" y1="30" x2="20" y2="142" stroke="#c98e5d" strokeWidth="6.5" strokeLinecap="round" />
          <line x1="124" y1="30" x2="140" y2="142" stroke="#c98e5d" strokeWidth="6.5" strokeLinecap="round" />
          {/* Chains & 3D swing seat */}
          <line x1="62" y1="34" x2="58" y2="104" stroke="#7d7268" strokeWidth="2.2" strokeDasharray="3 2" />
          <line x1="98" y1="34" x2="102" y2="104" stroke="#7d7268" strokeWidth="2.2" strokeDasharray="3 2" />
          <polygon points="50,104 110,104 114,113 46,113" fill="#f29db6" stroke={INK} strokeWidth="1.6" />
          <rect x="46" y="113" width="68" height="5" rx="2" fill="#d97592" stroke={INK} strokeWidth="1.4" />
        </g>
      )
    }

    // T2: 滑梯 (2.5D garden slide with ladder & curved chute)
    if (tier === 2) {
      return (
        <g>
          <ellipse cx="80" cy="142" rx="64" ry="10" fill="rgba(42,84,26,0.22)" />
          {/* Ladder & platform */}
          <line x1="38" y1="44" x2="22" y2="140" stroke="#b87e4f" strokeWidth="6" strokeLinecap="round" />
          <line x1="60" y1="44" x2="48" y2="140" stroke="#9c663b" strokeWidth="5.5" strokeLinecap="round" />
          {[66, 86, 106, 126].map((ry, i) => (
            <line key={ry} x1={35 - i * 3} y1={ry} x2={57 - i * 2} y2={ry} stroke="#d9a574" strokeWidth="4.5" strokeLinecap="round" />
          ))}
          {/* Top platform & safety rails */}
          <polygon points="34,46 68,40 76,48 42,54" fill="#e6be94" stroke={INK} strokeWidth="1.4" />
          <path d="M36,46 L36,28 L66,24 L66,42" fill="none" stroke="#c98e5d" strokeWidth="4" strokeLinejoin="round" />
          {/* Curved 3D pastel slide chute */}
          <path d="M62,48 Q98,54 142,132 L120,140 Q82,70 50,58 Z" fill="#f59ab4" stroke={INK} strokeWidth="1.8" />
          <path d="M60,52 Q92,58 134,132 L124,136 Q84,68 54,58 Z" fill="#ffd9e4" opacity="0.72" />
          <line x1="126" y1="124" x2="126" y2="142" stroke="#b87e4f" strokeWidth="5" />
        </g>
      )
    }

    // T3: 大型滑梯+秋千 (Combined playhouse tower + curved slide + dual swing bay)
    if (tier === 3) {
      return (
        <g>
          <ellipse cx="80" cy="144" rx="70" ry="10" fill="rgba(42,84,26,0.24)" />
          {/* Left Wooden Play-Tower with pitched roof */}
          <rect x="44" y="60" width="40" height="80" fill="#d9a677" stroke={INK} strokeWidth="1.6" />
          <rect x="52" y="96" width="24" height="44" fill="#9c6b43" opacity="0.35" />
          <polygon points="36,64 64,34 92,64" fill="#e87a98" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
          {/* Upper deck railing */}
          <rect x="44" y="64" width="40" height="24" fill="#fff2e2" stroke={INK} strokeWidth="1.4" />
          <line x1="56" y1="64" x2="56" y2="88" stroke={INK} strokeWidth="1.4" />
          <line x1="72" y1="64" x2="72" y2="88" stroke={INK} strokeWidth="1.4" />
          {/* Left curved slide */}
          <path d="M46,84 Q24,96 10,136 L26,142 Q38,108 54,96 Z" fill="#7dcbf0" stroke={INK} strokeWidth="1.8" />
          <path d="M46,88 Q28,100 16,136 L22,138 Q34,106 50,94 Z" fill="#d9f3ff" opacity="0.7" />
          {/* Right extended beam + dual swings */}
          <line x1="84" y1="68" x2="144" y2="68" stroke="#b87e4f" strokeWidth="6" strokeLinecap="round" />
          <line x1="140" y1="68" x2="150" y2="140" stroke="#b87e4f" strokeWidth="5.5" strokeLinecap="round" />
          <line x1="140" y1="68" x2="128" y2="136" stroke="#99643a" strokeWidth="4.5" strokeLinecap="round" />
          {[100, 124].map((sx) => (
            <g key={sx}>
              <line x1={sx - 6} y1="71" x2={sx - 7} y2="116" stroke="#7d7268" strokeWidth="1.6" />
              <line x1={sx + 6} y1="71" x2={sx + 7} y2="116" stroke="#7d7268" strokeWidth="1.6" />
              <rect x={sx - 10} y="114" width="20" height="6" rx="2" fill="#f7be4f" stroke={INK} strokeWidth="1.4" />
            </g>
          ))}
        </g>
      )
    }

    // T4: 大型游乐场 (Grand twin-tower fairytale playground with bridge, twin slides, swings & bunting flags!)
    return (
      <g>
        <ellipse cx="80" cy="146" rx="74" ry="11" fill="rgba(42,84,26,0.25)" />
        {/* Connecting wooden rope bridge */}
        <path d="M58,76 Q80,86 102,76 L102,90 Q80,100 58,90 Z" fill="#e6be8a" stroke={INK} strokeWidth="1.5" />
        <path d="M58,66 Q80,76 102,66" fill="none" stroke={INK} strokeWidth="1.6" />
        {/* Left Tower */}
        <rect x="30" y="54" width="32" height="86" fill="#f7e2c8" stroke={INK} strokeWidth="1.6" />
        <polygon points="24,58 46,28 68,58" fill="#f0789c" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
        <line x1="46" y1="28" x2="46" y2="14" stroke={GOLD_DARK} strokeWidth="2.2" />
        <polygon points="46,14 60,19 46,24" fill="#ffd95a" stroke={GOLD_DARK} strokeWidth="1.2" />
        {/* Right Tower */}
        <rect x="98" y="48" width="34" height="92" fill="#f7e2c8" stroke={INK} strokeWidth="1.6" />
        <polygon points="92,52 115,20 138,52" fill="#73b8f0" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
        <line x1="115" y1="20" x2="115" y2="8" stroke={GOLD_DARK} strokeWidth="2.2" />
        <polygon points="115,8 129,13 115,18" fill="#f79ac4" stroke={INK} strokeWidth="1.2" />
        {/* Festive bunting between towers */}
        <path d="M46,34 Q80,48 115,28" fill="none" stroke={INK} strokeWidth="1.4" />
        <polygon points="62,39 70,41 65,49" fill="#ffd95a" />
        <polygon points="78,42 86,42 82,50" fill="#f0789c" />
        <polygon points="94,38 102,35 99,45" fill="#73b8f0" />
        {/* Left pink curved slide */}
        <path d="M32,82 Q16,96 6,138 L22,144 Q30,108 42,92 Z" fill="#f59ab4" stroke={INK} strokeWidth="1.8" />
        {/* Right sky-blue curved slide */}
        <path d="M130,80 Q144,94 154,138 L138,144 Q130,108 120,90 Z" fill="#7dcbf0" stroke={INK} strokeWidth="1.8" />
        {/* Center-bottom dual swing frame under bridge */}
        <line x1="68" y1="92" x2="66" y2="128" stroke="#7d7268" strokeWidth="1.5" />
        <line x1="92" y1="92" x2="94" y2="128" stroke="#7d7268" strokeWidth="1.5" />
        <rect x="62" y="126" width="36" height="7" rx="3" fill="#ffd45a" stroke={INK} strokeWidth="1.5" />
      </g>
    )
  }

  if (familyId === 'sandbox') {
    return (
      <g>
        <ellipse cx="80" cy="136" rx="66" ry="14" fill="rgba(42,84,26,0.22)" />
        <polygon points="18,108 142,108 130,136 30,136" fill={c2} stroke={INK} strokeWidth="2.6" />
        <ellipse cx="80" cy="108" rx="58" ry="16" fill={c1} stroke={INK} strokeWidth="2.2" />
        {/* Little sandcastle in the center */}
        <rect x="64" y="84" width="32" height="22" fill="#e8c37c" stroke={INK} strokeWidth="2" />
        <polygon points="62,84 72,70 82,84" fill="#d9ad5f" stroke={INK} strokeWidth="1.8" />
        <polygon points="78,84 88,70 98,84" fill="#d9ad5f" stroke={INK} strokeWidth="1.8" />
      </g>
    )
  }

  if (familyId === 'garden-table') {
    return (
      <g>
        <ellipse cx="80" cy="142" rx="60" ry="9" fill="rgba(42,84,26,0.24)" />
        {tier >= 3 && (
          <g>
            <line x1="80" y1="24" x2="80" y2="96" stroke={wood} strokeWidth="5" />
            <path d="M22,56 Q80,14 138,56 Z" fill="#f7a8be" stroke={INK} strokeWidth="2.4" />
          </g>
        )}
        <rect x="44" y="98" width="8" height="40" fill={wood} stroke={INK} strokeWidth="2.2" />
        <rect x="108" y="98" width="8" height="40" fill={wood} stroke={INK} strokeWidth="2.2" />
        <rect x="28" y="88" width="104" height="12" rx="5" fill={c1} stroke={INK} strokeWidth="2.5" />
        <rect x="14" y="116" width="30" height="8" rx="3" fill={c2} stroke={INK} strokeWidth="2" />
        <rect x="116" y="116" width="30" height="8" rx="3" fill={c2} stroke={INK} strokeWidth="2" />
      </g>
    )
  }

  return null
}
