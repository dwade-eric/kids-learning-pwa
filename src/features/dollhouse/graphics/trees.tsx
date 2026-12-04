import type { DollhouseItem } from '../catalog'

const INK = '#5c3c28'
const TRUNK_DARK = '#7c4c2a'
const TRUNK_MID = '#a3683e'
const LEAF_DARK = '#356a2c'

export function renderTreeOrPlantGraphic(item: DollhouseItem) {
  const { familyId, template, primaryColor: c1, accentColor: c2, tier } = item
  const uid = `dhp-${item.id}`

  // Pine tree: crisp tiered conical evergreen boughs (+ snow on T3, lights + star on T4)
  if (familyId === 'pine-tree') {
    return (
      <g>
        <ellipse cx="80" cy="146" rx="44" ry="10" fill="rgba(35,72,22,0.28)" />
        <rect x="70" y="118" width="20" height="28" rx="4" fill={TRUNK_MID} stroke={INK} strokeWidth="2.4" />
        {/* 3 sculpted jagged evergreen tiers */}
        <polygon points="80,58 24,124 136,124" fill="#3b7a4c" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <polygon points="80,36 34,94 126,94" fill="#468c58" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        <polygon points="80,16 46,66 114,66" fill="#55a368" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
        {tier >= 3 && (
          <g fill="#f2fbff" opacity="0.9">
            <path d="M80,18 L60,44 Q72,48 80,42 Q88,48 100,44 Z" />
            <path d="M46,78 Q62,84 80,76 Q98,84 114,78 L104,66 L56,66 Z" />
          </g>
        )}
        {tier >= 4 && (
          <g>
            <polygon points="80,6 84,15 94,16 86,22 89,31 80,26 71,31 74,22 66,16 76,15" fill="#ffd95a" stroke="#b57d14" strokeWidth="1.5" />
            {[[64, 52, '#ff6b8a'], [96, 56, '#ffd95a'], [52, 82, '#69d2ff'], [80, 86, '#ff6b8a'], [106, 84, '#ffd95a'], [44, 112, '#ffd95a'], [76, 114, '#69d2ff'], [112, 110, '#ff6b8a']].map(([lx, ly, col], idx) => (
              <circle key={idx} cx={lx as number} cy={ly as number} r="4.5" fill={col as string} stroke={INK} strokeWidth="1.1" />
            ))}
          </g>
        )}
      </g>
    )
  }

  // Coconut palm: curved ringed trunk + radiating feathery palm fronds
  if (familyId === 'coconut-tree') {
    return (
      <g>
        <ellipse cx="80" cy="146" rx="42" ry="9" fill="rgba(35,72,22,0.25)" />
        <path d="M74,144 Q64,104 78,56 L92,58 Q80,104 92,144 Z" fill={TRUNK_MID} stroke={INK} strokeWidth="2.4" />
        {[128, 112, 96, 80].map((ry) => (
          <path key={ry} d={`M70,${ry} Q80,${ry - 4} 90,${ry}`} fill="none" stroke={TRUNK_DARK} strokeWidth="2" />
        ))}
        {/* Feathery fronds */}
        {[-125, -70, -25, 25, 70, 125].map((deg) => (
          <path
            key={deg}
            d="M84,56 Q106,32 138,44 Q112,50 84,56 Z"
            fill={c1}
            stroke={LEAF_DARK}
            strokeWidth="2"
            transform={`rotate(${deg} 84 56)`}
          />
        ))}
        <circle cx="78" cy="64" r="6.5" fill={c2} stroke={INK} strokeWidth="1.8" />
        <circle cx="90" cy="64" r="6.5" fill={c2} stroke={INK} strokeWidth="1.8" />
      </g>
    )
  }

  // Weeping willow: arching cascading curtain of slender leafy vines
  if (familyId === 'willow-tree') {
    return (
      <g>
        <ellipse cx="80" cy="146" rx="48" ry="10" fill="rgba(35,72,22,0.26)" />
        <path d="M68,144 Q74,102 72,62 L88,62 Q86,102 94,144 Z" fill={TRUNK_MID} stroke={INK} strokeWidth="2.4" />
        <ellipse cx="80" cy="48" rx="52" ry="26" fill={c1} stroke={LEAF_DARK} strokeWidth="2.4" />
        {[34, 48, 62, 76, 90, 104, 118, 128].map((vx, i) => (
          <path
            key={i}
            d={`M${vx},46 Q${vx + (i % 2 === 0 ? -6 : 6)},86 ${vx},${122 - (i % 3) * 10}`}
            fill="none"
            stroke={i % 2 === 0 ? c1 : c2}
            strokeWidth="5.5"
            strokeLinecap="round"
          />
        ))}
      </g>
    )
  }

  // Broadleaf / Sakura / Apple / Orange / Maple / Ginkgo / Cotton-Candy Tree
  if (template === 'tree') {
    const isSakura = familyId === 'sakura-tree'
    const isCotton = familyId === 'cotton-tree'
    return (
      <g>
        <defs>
          <radialGradient id={`${uid}-canopy`} cx="38%" cy="32%" r="65%">
            <stop offset="0%" stopColor={c2} />
            <stop offset="55%" stopColor={c1} />
            <stop offset="100%" stopColor={c1} />
          </radialGradient>
        </defs>
        <ellipse cx="80" cy="146" rx="48" ry="10" fill="rgba(35,72,22,0.28)" />
        {/* Sculpted trunk with root flare & forked branches */}
        <path
          d="M62,146 Q70,126 70,84 L54,64 L62,58 L75,74 L85,74 L98,58 L106,64 L90,84 Q90,126 98,146 Z"
          fill={TRUNK_MID}
          stroke={INK}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M76,94 L76,136" stroke={TRUNK_DARK} strokeWidth="2" opacity="0.5" />
        {/* Layered painterly canopy clouds */}
        <circle cx="44" cy="70" r="28" fill={c1} stroke={INK} strokeWidth="2.2" />
        <circle cx="116" cy="70" r="28" fill={c1} stroke={INK} strokeWidth="2.2" />
        <circle cx="80" cy="48" r="36" fill={`url(#${uid}-canopy)`} stroke={INK} strokeWidth="2.4" />
        <circle cx="58" cy="54" r="24" fill={`url(#${uid}-canopy)`} opacity="0.88" />
        <circle cx="102" cy="56" r="24" fill={`url(#${uid}-canopy)`} opacity="0.88" />
        {/* Sunlit highlight puff */}
        <ellipse cx="66" cy="34" rx="18" ry="10" fill="#ffffff" opacity="0.28" />

        {/* T5 Rainbow Treehouse on cotton-tree */}
        {isCotton && tier >= 5 && (
          <g transform="translate(56, 44)">
            <rect x="6" y="18" width="36" height="24" rx="4" fill="#fff5e4" stroke={INK} strokeWidth="2" />
            <polygon points="0,20 24,2 48,20" fill="#e67e9c" stroke={INK} strokeWidth="2" />
            <circle cx="24" cy="29" r="5" fill="#bce7ff" stroke={INK} strokeWidth="1.6" />
          </g>
        )}

        {/* Fruits or falling sakura petals */}
        {isSakura ? (
          <g fill="#ffeaf2" stroke="#d98aa4" strokeWidth="1">
            <ellipse cx="42" cy="112" rx="4" ry="2.2" transform="rotate(28 42 112)" />
            <ellipse cx="118" cy="104" rx="4.5" ry="2.4" transform="rotate(-24 118 104)" />
            <ellipse cx="60" cy="126" rx="3.5" ry="2" transform="rotate(15 60 126)" />
            <ellipse cx="104" cy="122" rx="4" ry="2.2" transform="rotate(-35 104 122)" />
          </g>
        ) : (
          tier >= 2 && (
            <g>
              {[[54, 58], [82, 42], [104, 64], [68, 76], [94, 48]].map(([fx, fy], idx) => (
                <g key={idx} transform={`translate(${fx}, ${fy})`}>
                  <circle cx="0" cy="0" r="6" fill={c2} stroke={INK} strokeWidth="1.5" />
                  <circle cx="-2" cy="-2" r="1.8" fill="#ffffff" opacity="0.7" />
                </g>
              ))}
            </g>
          )
        )}
      </g>
    )
  }

  // Bamboo stalks
  if (familyId === 'bamboo') {
    return (
      <g>
        <ellipse cx="80" cy="144" rx="46" ry="9" fill="rgba(35,72,22,0.24)" />
        {[46, 74, 102].map((bx, idx) => (
          <g key={idx}>
            <rect x={bx} y={24 + idx * 8} width="12" height={118 - idx * 8} rx="4" fill={c1} stroke={LEAF_DARK} strokeWidth="2.2" />
            {[48, 74, 100, 124].map((ny) => (
              <line key={ny} x1={bx - 1} y1={ny} x2={bx + 13} y2={ny} stroke="#d5f2b6" strokeWidth="2.5" />
            ))}
            <path d={`M${bx + 12},${44 + idx * 8} Q${bx + 30},${34 + idx * 8} ${bx + 36},${48 + idx * 8} Q${bx + 20},${52 + idx * 8} ${bx + 12},${44 + idx * 8} Z`} fill={c2} stroke={LEAF_DARK} strokeWidth="1.6" />
          </g>
        ))}
      </g>
    )
  }

  // Cactus
  if (familyId === 'cactus') {
    return (
      <g>
        <ellipse cx="80" cy="144" rx="40" ry="9" fill="rgba(35,72,22,0.24)" />
        <path d="M66,142 L66,40 A14,14 0 0 1 94,40 L94,142 Z" fill={c1} stroke={LEAF_DARK} strokeWidth="2.6" />
        <path d="M66,94 L46,94 Q38,94 38,84 L38,62 A8,8 0 0 1 54,62 L54,80 L66,80 Z" fill={c1} stroke={LEAF_DARK} strokeWidth="2.4" />
        <path d="M94,82 L114,82 Q122,82 122,72 L122,52 A8,8 0 0 0 106,52 L106,68 L94,68 Z" fill={c1} stroke={LEAF_DARK} strokeWidth="2.4" />
        <line x1="74" y1="36" x2="74" y2="136" stroke="#85cf8a" strokeWidth="2" opacity="0.6" />
        <line x1="86" y1="36" x2="86" y2="136" stroke="#428048" strokeWidth="2" opacity="0.5" />
        {tier >= 2 && <circle cx="80" cy="24" r="9" fill={c2} stroke={INK} strokeWidth="1.8" />}
      </g>
    )
  }

  // Mushroom
  if (familyId === 'mushroom') {
    return (
      <g>
        <ellipse cx="80" cy="142" rx="46" ry="10" fill="rgba(35,72,22,0.24)" />
        <path d="M64,140 L68,84 L92,84 L96,140 Z" fill="#fff5e2" stroke={INK} strokeWidth="2.4" />
        <path d="M26,90 C26,40 134,40 134,90 C112,98 48,98 26,90 Z" fill={c1} stroke={INK} strokeWidth="2.6" />
        <circle cx="58" cy="66" r="8" fill="#ffffff" opacity="0.92" />
        <circle cx="94" cy="58" r="9.5" fill="#ffffff" opacity="0.92" />
        <circle cx="112" cy="78" r="6" fill="#ffffff" opacity="0.9" />
        {tier >= 3 && (
          <path d="M72,140 L72,112 A8,8 0 0 1 88,112 L88,140 Z" fill="#c98e5d" stroke={INK} strokeWidth="2" />
        )}
      </g>
    )
  }

  // Indoor potted plant & hanging ivy
  if (template === 'potted-plant') {
    return (
      <g>
        <ellipse cx="80" cy="144" rx="34" ry="8" fill="rgba(72,44,24,0.22)" />
        <polygon points="52,92 108,92 98,140 62,140" fill={c2} stroke={INK} strokeWidth="2.6" />
        <rect x="46" y="82" width="68" height="12" rx="4" fill={c2} stroke={INK} strokeWidth="2.4" />
        {/* Sculpted botanical leaves */}
        <path d="M80,84 C54,72 34,54 44,34 C62,38 74,60 80,84 Z" fill={c1} stroke={LEAF_DARK} strokeWidth="2.2" />
        <path d="M80,84 C106,72 126,54 116,34 C98,38 86,60 80,84 Z" fill={c1} stroke={LEAF_DARK} strokeWidth="2.2" />
        <path d="M80,84 C68,56 70,28 80,18 C90,28 92,56 80,84 Z" fill="#77c96d" stroke={LEAF_DARK} strokeWidth="2.2" />
        <path d="M80,82 L54,48" stroke="#d5f2c2" strokeWidth="1.5" opacity="0.7" />
        <path d="M80,82 L106,48" stroke="#d5f2c2" strokeWidth="1.5" opacity="0.7" />
      </g>
    )
  }

  // Veggie / Strawberry / Pumpkin / Grape trellis
  if (template === 'veg') {
    if (familyId === 'grape-trellis') {
      return (
        <g>
          <ellipse cx="80" cy="144" rx="58" ry="10" fill="rgba(35,72,22,0.24)" />
          <rect x="26" y="40" width="9" height="102" rx="3" fill={TRUNK_MID} stroke={INK} strokeWidth="2.2" />
          <rect x="125" y="40" width="9" height="102" rx="3" fill={TRUNK_MID} stroke={INK} strokeWidth="2.2" />
          <rect x="16" y="34" width="128" height="11" rx="4" fill="#b87e4f" stroke={INK} strokeWidth="2.2" />
          <path d="M22,40 Q52,22 80,36 Q108,22 138,40 Q108,56 80,46 Q52,56 22,40 Z" fill={c2} stroke={LEAF_DARK} strokeWidth="2.2" />
          {/* Hanging purple grape clusters */}
          {[50, 80, 110].map((gx) => (
            <g key={gx} transform={`translate(${gx}, 52)`}>
              <circle cx="-6" cy="4" r="6" fill={c1} stroke={INK} strokeWidth="1.4" />
              <circle cx="6" cy="4" r="6" fill={c1} stroke={INK} strokeWidth="1.4" />
              <circle cx="0" cy="12" r="6" fill={c1} stroke={INK} strokeWidth="1.4" />
              <circle cx="-4" cy="20" r="5.5" fill={c1} stroke={INK} strokeWidth="1.4" />
              <circle cx="4" cy="20" r="5.5" fill={c1} stroke={INK} strokeWidth="1.4" />
              <circle cx="0" cy="28" r="5" fill={c1} stroke={INK} strokeWidth="1.4" />
            </g>
          ))}
        </g>
      )
    }
    if (familyId === 'pumpkin-vine') {
      return (
        <g>
          <ellipse cx="80" cy="140" rx="58" ry="11" fill="rgba(35,72,22,0.25)" />
          <path d="M24,132 Q60,116 80,128 Q112,114 138,132" fill="none" stroke={LEAF_DARK} strokeWidth="3.2" strokeLinecap="round" />
          {/* Ribbed plump orange pumpkin */}
          <ellipse cx="64" cy="108" rx="22" ry="26" fill={c1} stroke={INK} strokeWidth="2.2" />
          <ellipse cx="96" cy="108" rx="22" ry="26" fill={c1} stroke={INK} strokeWidth="2.2" />
          <ellipse cx="80" cy="108" rx="20" ry="28" fill="#fa9d48" stroke={INK} strokeWidth="2.4" />
          <path d="M76,82 Q80,62 90,66 Q84,74 84,82 Z" fill={LEAF_DARK} stroke={INK} strokeWidth="2" />
          {tier >= 4 && <circle cx="80" cy="108" r="10" fill="#dff6ff" stroke="#eab949" strokeWidth="2.4" />}
        </g>
      )
    }
    if (familyId === 'strawberry-patch') {
      return (
        <g>
          <ellipse cx="80" cy="138" rx="58" ry="13" fill="#9a6940" stroke={INK} strokeWidth="2.2" />
          <path d="M24,126 Q54,92 80,112 Q106,92 136,126 Z" fill={c1} stroke={LEAF_DARK} strokeWidth="2.2" />
          {[[48, 118], [80, 106], [112, 118]].map(([sx, sy], i) => (
            <g key={i} transform={`translate(${sx}, ${sy})`}>
              <path d="M-9,-4 C-10,8 0,16 0,16 C0,16 10,8 9,-4 C6,-10 -6,-10 -9,-4 Z" fill={c2} stroke={INK} strokeWidth="1.8" />
              <circle cx="-3" cy="2" r="1.2" fill="#ffe98c" />
              <circle cx="3" cy="3" r="1.2" fill="#ffe98c" />
              <circle cx="0" cy="8" r="1.2" fill="#ffe98c" />
              <polygon points="-7,-7 0,-3 7,-7 0,-11" fill={LEAF_DARK} />
            </g>
          ))}
        </g>
      )
    }
    return (
      <g>
        <ellipse cx="80" cy="136" rx="60" ry="16" fill="#9a6940" stroke={INK} strokeWidth="2.4" />
        {/* Carrots & tomatoes */}
        {[46, 80, 114].map((vx, i) => (
          <g key={i} transform={`translate(${vx}, 118)`}>
            <path d="M-8,0 L0,20 L8,0 Z" fill="#f28738" stroke={INK} strokeWidth="1.8" />
            <path d="M0,0 Q-10,-16 -14,-12 M0,0 Q0,-20 0,-18 M0,0 Q10,-16 14,-12" fill="none" stroke={LEAF_DARK} strokeWidth="3" strokeLinecap="round" />
          </g>
        ))}
      </g>
    )
  }

  // Succulent rosette
  if (familyId === 'succulent') {
    return (
      <g>
        <ellipse cx="80" cy="142" rx="42" ry="9" fill="rgba(42,84,26,0.24)" />
        <polygon points="48,108 112,108 104,138 56,138" fill="#d99b72" stroke={INK} strokeWidth="2.4" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <path
            key={deg}
            d="M80,96 C68,78 72,56 80,48 C88,56 92,78 80,96 Z"
            fill={c1}
            stroke={LEAF_DARK}
            strokeWidth="2"
            transform={`rotate(${deg} 80 96)`}
          />
        ))}
        {[22, 82, 142, 202, 262, 322].map((deg) => (
          <path
            key={deg}
            d="M80,96 C73,84 75,70 80,64 C85,70 87,84 80,96 Z"
            fill={c2}
            stroke={LEAF_DARK}
            strokeWidth="1.6"
            transform={`rotate(${deg} 80 96)`}
          />
        ))}
      </g>
    )
  }

  // Topiary sculpted tiered garden shrub
  if (familyId === 'topiary') {
    return (
      <g>
        <ellipse cx="80" cy="144" rx="40" ry="9" fill="rgba(35,72,22,0.25)" />
        <polygon points="56,112 104,112 96,142 64,142" fill="#e6d8c5" stroke={INK} strokeWidth="2.4" />
        <rect x="75" y="64" width="10" height="50" fill={TRUNK_MID} stroke={INK} strokeWidth="2" />
        <circle cx="80" cy="90" r="24" fill={c1} stroke={LEAF_DARK} strokeWidth="2.4" />
        <circle cx="80" cy="48" r="18" fill={c2} stroke={LEAF_DARK} strokeWidth="2.4" />
        <ellipse cx="72" cy="40" rx="7" ry="4" fill="#ffffff" opacity="0.3" />
      </g>
    )
  }

  // Default lush fern / bush
  return (
    <g>
      <ellipse cx="80" cy="140" rx="54" ry="11" fill="rgba(35,72,22,0.26)" />
      {[-52, -26, 0, 26, 52].map((deg, i) => (
        <path
          key={i}
          d="M80,132 Q66,86 80,44 Q94,86 80,132 Z"
          fill={i % 2 === 0 ? c1 : c2}
          stroke={LEAF_DARK}
          strokeWidth="2.2"
          transform={`rotate(${deg} 80 132)`}
        />
      ))}
    </g>
  )
}
