import type { DollhouseItem } from '../catalog'

const INK = '#5c3c28'
const LEAF_DARK = '#366e2c'
const LEAF_MID = '#57a846'
const LEAF_LIGHT = '#84cf65'

/** Faceted rose blossom with angular pointed outer petals and spiral inner core */
function RoseBlossom({
  x,
  y,
  scale,
  c1,
  c2
}: {
  x: number
  y: number
  scale: number
  c1: string
  c2: string
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Outer angular pointed rose petals (5 faceted lobes) */}
      <path
        d="M0,-22 L10,-16 L21,-12 L17,2 L20,14 L6,18 L0,23 L-6,18 L-20,14 L-17,2 L-21,-12 L-10,-16 Z"
        fill={c1}
        stroke={INK}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Mid layered rose petals with crisp angular folds */}
      <path
        d="M-13,-8 L0,-17 L13,-8 L14,7 L0,15 L-14,7 Z"
        fill={c2}
        opacity="0.55"
      />
      <path
        d="M-11,-5 Q-14,-13 -3,-14 L4,-9 L12,-11 Q15,-2 8,6 L11,11 Q1,15 -7,10 L-13,4 Z"
        fill={c1}
        stroke={INK}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Inner spiral cup */}
      <path
        d="M-6,-2 C-7,-9 5,-11 8,-4 C10,2 3,8 -3,6 C-7,4 -6,-3 0,-4 C4,-4 5,1 1,2"
        fill="none"
        stroke={INK}
        strokeWidth="1.7"
        strokeLinecap="round"
      />
      {/* Specular petal edge highlights */}
      <path d="M-8,-12 L0,-16 L7,-11" fill="none" stroke="#ffffff" strokeWidth="1.6" opacity="0.7" strokeLinecap="round" />
      <path d="M-14,2 L-10,9" fill="none" stroke="#ffffff" strokeWidth="1.4" opacity="0.55" strokeLinecap="round" />
    </g>
  )
}

/** Cupped 3-petal pointed tulip blossom */
function TulipBlossom({ x, y, scale, c1, c2 }: { x: number; y: number; scale: number; c1: string; c2: string }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <path d="M-12,2 C-16,-10 -10,-20 -4,-22 L0,-12 L4,-22 C10,-20 16,-10 12,2 C9,11 -9,11 -12,2 Z" fill={c1} stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M-5,6 C-9,-6 -5,-19 0,-23 C5,-19 9,-6 5,6 Z" fill={c2} opacity="0.65" stroke={INK} strokeWidth="1.4" />
      <path d="M-2,-17 C-1,-11 0,-5 0,2" fill="none" stroke="#ffffff" strokeWidth="1.5" opacity="0.65" strokeLinecap="round" />
    </g>
  )
}

/** Pointed-petal sunflower with textured dark seed center */
function SunflowerBlossom({ x, y, scale, c1, c2 }: { x: number; y: number; scale: number; c1: string; c2: string }) {
  const petals = Array.from({ length: 14 }, (_, i) => i * (360 / 14))
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {petals.map((deg) => (
        <path
          key={deg}
          d="M0,-10 L4,-22 L0,-28 L-4,-22 Z"
          fill={c1}
          stroke={INK}
          strokeWidth="1.3"
          strokeLinejoin="round"
          transform={`rotate(${deg})`}
        />
      ))}
      <circle cx="0" cy="0" r="12" fill={c2} stroke={INK} strokeWidth="2" />
      <circle cx="0" cy="0" r="9" fill="none" stroke="#d49b4a" strokeWidth="1.4" strokeDasharray="2 2.5" />
      <circle cx="-3" cy="-3" r="2.2" fill="#ffe184" opacity="0.45" />
    </g>
  )
}

/** Delicate elongated-petal daisy */
function DaisyBlossom({ x, y, scale, c1, c2 }: { x: number; y: number; scale: number; c1: string; c2: string }) {
  const petals = Array.from({ length: 10 }, (_, i) => i * 36)
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {petals.map((deg) => (
        <ellipse
          key={deg}
          cx="0"
          cy="-14"
          rx="4.2"
          ry="9.5"
          fill={c1}
          stroke={INK}
          strokeWidth="1.3"
          transform={`rotate(${deg})`}
        />
      ))}
      <circle cx="0" cy="0" r="6.8" fill={c2} stroke={INK} strokeWidth="1.6" />
      <circle cx="-2" cy="-2" r="2" fill="#fff7c4" opacity="0.85" />
    </g>
  )
}

/** Star-pointed 6-petal trumpet lily */
function LilyBlossom({ x, y, scale, c1, c2 }: { x: number; y: number; scale: number; c1: string; c2: string }) {
  const petals = [0, 60, 120, 180, 240, 300]
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {petals.map((deg) => (
        <path
          key={deg}
          d="M0,0 C5,-6 7,-16 0,-24 C-7,-16 -5,-6 0,0 Z"
          fill={c1}
          stroke={INK}
          strokeWidth="1.5"
          transform={`rotate(${deg})`}
        />
      ))}
      <circle cx="0" cy="0" r="4.5" fill={c2} />
      {[30, 150, 270].map((deg) => (
        <g key={deg} transform={`rotate(${deg})`}>
          <line x1="0" y1="0" x2="0" y2="-11" stroke="#c28e2c" strokeWidth="1.3" />
          <circle cx="0" cy="-12" r="2" fill="#e69d24" />
        </g>
      ))}
    </g>
  )
}

export function renderFlowerGraphic(item: DollhouseItem) {
  const { familyId, primaryColor: c1, accentColor: c2, tier } = item
  const lush = tier >= 3
  const radiant = tier >= 4

  // Lavender tall flower spikes
  if (familyId === 'lavender' || familyId === 'hyacinth') {
    const stalks = tier === 1 ? [62, 80, 98] : tier === 2 ? [48, 66, 80, 96, 112] : [36, 52, 66, 80, 94, 108, 124]
    return (
      <g>
        <ellipse cx="80" cy="140" rx="54" ry="11" fill="rgba(42,84,26,0.24)" />
        {/* Narrow upright foliage */}
        {stalks.map((sx, idx) => (
          <g key={idx}>
            <path d={`M80,138 Q${sx - 6},108 ${sx},76`} fill="none" stroke={LEAF_DARK} strokeWidth="3.2" strokeLinecap="round" />
            <path d={`M${sx},134 Q${sx - 12},114 ${sx - 16},96`} fill="none" stroke={LEAF_MID} strokeWidth="2.8" strokeLinecap="round" />
            {/* Pointed floret clusters */}
            {[0, 1, 2, 3, 4].map((k) => (
              <g key={k} transform={`translate(${sx}, ${44 + k * 10})`}>
                <ellipse cx="-4.5" cy="0" rx="4.2" ry="6" fill={c1} stroke={INK} strokeWidth="1.2" transform="rotate(-18)" />
                <ellipse cx="4.5" cy="0" rx="4.2" ry="6" fill={c2} stroke={INK} strokeWidth="1.2" transform="rotate(18)" />
                <ellipse cx="0" cy="-3" rx="3.8" ry="5.5" fill={c1} stroke={INK} strokeWidth="1.1" />
              </g>
            ))}
          </g>
        ))}
      </g>
    )
  }

  // Hydrangea pom-pom blossom clusters
  if (familyId === 'hydrangea') {
    const clusters = tier >= 3 ? [[50, 72, 24], [110, 74, 24], [80, 56, 28]] : [[58, 76, 22], [100, 70, 24]]
    return (
      <g>
        <ellipse cx="80" cy="140" rx="54" ry="11" fill="rgba(42,84,26,0.24)" />
        {/* Broad serrated hydrangea leaves */}
        <path d="M26,126 Q54,96 80,124 Q106,96 134,126 Q80,144 26,126 Z" fill={LEAF_MID} stroke={LEAF_DARK} strokeWidth="2.4" />
        {clusters.map(([cx, cy, r], ci) => (
          <g key={ci}>
            <circle cx={cx} cy={cy} r={r} fill={ci % 2 === 0 ? c1 : c2} stroke={INK} strokeWidth="2" />
            {[-10, 0, 10, -6, 6].map((dx, bi) => {
              const dy = bi < 3 ? -6 : 7
              return (
                <g key={bi} transform={`translate(${cx + dx}, ${cy + dy})`}>
                  <circle cx="0" cy="-4" r="4" fill={bi % 2 === 0 ? c1 : c2} stroke={INK} strokeWidth="1" />
                  <circle cx="4" cy="0" r="4" fill={c2} stroke={INK} strokeWidth="1" />
                  <circle cx="0" cy="4" r="4" fill={c1} stroke={INK} strokeWidth="1" />
                  <circle cx="-4" cy="0" r="4" fill={c2} stroke={INK} strokeWidth="1" />
                  <circle cx="0" cy="0" r="2" fill="#fff7c2" />
                </g>
              )
            })}
          </g>
        ))}
      </g>
    )
  }

  // Lily of the valley arching hanging bells
  if (familyId === 'lily-valley') {
    return (
      <g>
        <ellipse cx="80" cy="140" rx="48" ry="10" fill="rgba(42,84,26,0.24)" />
        <path d="M56,136 C34,104 38,68 62,48 C56,82 64,112 76,136 Z" fill={LEAF_MID} stroke={LEAF_DARK} strokeWidth="2.2" />
        <path d="M104,136 C126,104 122,68 98,48 C104,82 96,112 84,136 Z" fill={LEAF_LIGHT} stroke={LEAF_DARK} strokeWidth="2.2" />
        <path d="M74,136 C68,94 64,54 104,40" fill="none" stroke={LEAF_DARK} strokeWidth="3.2" strokeLinecap="round" />
        {[[76, 62], [88, 52], [102, 46], [64, 78]].map(([bx, by], i) => (
          <g key={i} transform={`translate(${bx}, ${by})`}>
            <path d="M0,0 C-8,4 -10,14 -6,18 L-2,15 L0,19 L2,15 L6,18 C10,14 8,4 0,0 Z" fill="#ffffff" stroke={INK} strokeWidth="1.6" />
          </g>
        ))}
      </g>
    )
  }

  // Dandelion fluffy white seed globes
  if (familyId === 'dandelion') {
    const heads = tier >= 2 ? [[52, 74, 18], [108, 76, 17], [80, 52, 22]] : [[66, 76, 19], [96, 62, 20]]
    return (
      <g>
        <ellipse cx="80" cy="140" rx="50" ry="10" fill="rgba(42,84,26,0.24)" />
        <path d="M38,134 Q80,104 122,134 Z" fill={LEAF_MID} stroke={LEAF_DARK} strokeWidth="2" />
        {heads.map(([hx, hy, r], idx) => (
          <g key={idx}>
            <path d={`M80,134 Q${hx},104 ${hx},${hy + r}`} fill="none" stroke={LEAF_DARK} strokeWidth="3" />
            <circle cx={hx} cy={hy} r={r} fill="rgba(255,255,255,0.78)" stroke="#d9e4d2" strokeWidth="2" strokeDasharray="3 3" />
            <circle cx={hx} cy={hy} r={r * 0.65} fill="rgba(255,255,255,0.9)" />
            <circle cx={hx} cy={hy} r="5" fill={c1} stroke={INK} strokeWidth="1.4" />
          </g>
        ))}
      </g>
    )
  }

  // --- Tier-distinct upgraded scenery for Daisy, Tulip, Rose, and Sunflower (T1 stays unchanged!) ---
  if (familyId === 'daisy' && tier >= 2) {
    if (tier === 2) {
      // T2: 彩色雏菊 — colorful pink/yellow/lavender/white daisy bouquet in a ribboned terracotta pot
      const blooms = [
        [80, 42, 1.05, '#ff9ec2', '#ffd84d'],
        [48, 60, 0.92, '#ffe478', '#e68c2e'],
        [112, 60, 0.92, '#c8a6f7', '#ffd84d'],
        [66, 76, 0.88, '#ffffff', '#ffd84d'],
        [96, 76, 0.88, '#9be0ff', '#ffd84d']
      ] as const
      return (
        <g>
          <ellipse cx="80" cy="144" rx="38" ry="8" fill="rgba(42,84,26,0.24)" />
          <polygon points="48,96 112,96 102,140 58,140" fill="#d98c62" stroke={INK} strokeWidth="2.2" />
          <rect x="42" y="88" width="76" height="11" rx="4" fill="#e69e74" stroke={INK} strokeWidth="2" />
          <path d="M58,108 L102,108" stroke="#f7b8cc" strokeWidth="4" />
          <path d="M40,90 Q80,68 120,90 Z" fill={LEAF_MID} stroke={LEAF_DARK} strokeWidth="2" />
          {blooms.map(([bx, by, bs, bc1, bc2], i) => (
            <DaisyBlossom key={i} x={bx} y={by} scale={bs} c1={bc1} c2={bc2} />
          ))}
        </g>
      )
    }
    // T3: 雏菊花圃 — raised 2.5D wooden flowerbed overflowing with colorful daisies + butterfly
    return (
      <g>
        <polygon points="16,136 144,136 150,124 22,124" fill="rgba(42,84,26,0.22)" />
        <polygon points="14,104 30,90 130,90 146,104" fill="#8f613c" stroke={INK} strokeWidth="1.6" />
        <rect x="14" y="104" width="132" height="30" rx="4" fill="#cfa072" stroke={INK} strokeWidth="2" />
        <line x1="16" y1="119" x2="144" y2="119" stroke="#a6764c" strokeWidth="1.8" />
        <path d="M18,104 Q50,74 80,86 Q110,74 142,104 Z" fill={LEAF_MID} stroke={LEAF_DARK} strokeWidth="2" />
        {[
          [38, 86, 0.85, '#ffffff', '#ffd44f'],
          [64, 72, 0.95, '#ff9ec2', '#ffd44f'],
          [96, 70, 0.95, '#ffe680', '#e68c2e'],
          [122, 86, 0.85, '#c8a6f7', '#ffd44f'],
          [80, 92, 0.9, '#ffffff', '#ffd44f']
        ].map(([bx, by, bs, bc1, bc2], i) => (
          <DaisyBlossom key={i} x={bx as number} y={by as number} scale={bs as number} c1={bc1 as string} c2={bc2 as string} />
        ))}
        {/* Cute fluttering butterfly */}
        <g transform="translate(114, 40) rotate(14)">
          <ellipse cx="-6" cy="-4" rx="7" ry="5" fill="#ffd859" stroke={INK} strokeWidth="1.2" />
          <ellipse cx="6" cy="-4" rx="7" ry="5" fill="#ffd859" stroke={INK} strokeWidth="1.2" />
          <ellipse cx="-4" cy="4" rx="5" ry="4" fill="#ff9ec2" stroke={INK} strokeWidth="1.1" />
          <ellipse cx="4" cy="4" rx="5" ry="4" fill="#ff9ec2" stroke={INK} strokeWidth="1.1" />
        </g>
      </g>
    )
  }

  if (familyId === 'tulip' && tier >= 2) {
    if (tier === 2) {
      // T2: 彩色郁金香 — 4-color tulips in a sculpted white European urn planter
      return (
        <g>
          <ellipse cx="80" cy="144" rx="36" ry="8" fill="rgba(42,84,26,0.24)" />
          <path d="M52,96 L108,96 L100,132 L106,142 L54,142 L60,132 Z" fill="#fffdf9" stroke="#a69a92" strokeWidth="2.2" />
          <rect x="46" y="90" width="68" height="9" rx="4" fill="#f5ede4" stroke="#a69a92" strokeWidth="1.8" />
          {[
            [48, 66, 0.9, '#ef6e87', '#ffd6e0'],
            [70, 50, 1.0, '#ffd44f', '#fff4b8'],
            [92, 52, 1.0, '#b983f0', '#ead9ff'],
            [114, 68, 0.9, '#ff8c52', '#ffe0cc']
          ].map(([bx, by, bs, bc1, bc2], i) => (
            <g key={i}>
              <path d={`M80,92 Q${bx},${(by as number) + 22} ${bx},${(by as number) + 8}`} fill="none" stroke={LEAF_DARK} strokeWidth="3" />
              <TulipBlossom x={bx as number} y={by as number} scale={bs as number} c1={bc1 as string} c2={bc2 as string} />
            </g>
          ))}
        </g>
      )
    }
    if (tier === 3) {
      // T3: 郁金香花海 — sweeping multi-row rainbow tulip wave field with stone border
      return (
        <g>
          <ellipse cx="80" cy="136" rx="68" ry="16" fill="#dfd5c7" stroke={INK} strokeWidth="2" />
          <ellipse cx="80" cy="128" rx="60" ry="18" fill={LEAF_MID} stroke={LEAF_DARK} strokeWidth="2" />
          {[
            [36, 98, 0.85, '#ef6e87', '#ffd6e0'], [60, 88, 0.9, '#ffd44f', '#fff4b8'],
            [86, 86, 0.92, '#b983f0', '#ead9ff'], [114, 94, 0.88, '#ff8c52', '#ffe0cc'],
            [48, 114, 0.95, '#ff85b3', '#ffe0ee'], [80, 112, 1.0, '#ef6e87', '#ffd6e0'],
            [112, 114, 0.95, '#ffd44f', '#fff4b8']
          ].map(([bx, by, bs, bc1, bc2], i) => (
            <TulipBlossom key={i} x={bx as number} y={by as number} scale={bs as number} c1={bc1 as string} c2={bc2 as string} />
          ))}
        </g>
      )
    }
    // T4: 发光郁金香 — luminous crystal moonlit tulips with radiant halo & floating stars
    return (
      <g>
        <ellipse cx="80" cy="86" rx="66" ry="56" fill="#9be8ff" opacity="0.28" />
        <ellipse cx="80" cy="140" rx="52" ry="11" fill="rgba(42,84,126,0.24)" />
        <path d="M30,130 Q80,104 130,130 Z" fill="#4aa88c" stroke="#2c6e5c" strokeWidth="2" />
        {[
          [48, 78, 0.95, '#8ee6ff', '#ffffff'],
          [80, 56, 1.18, '#d2a6ff', '#ffffff'],
          [112, 78, 0.95, '#ff9ee0', '#ffffff']
        ].map(([bx, by, bs, bc1, bc2], i) => (
          <g key={i}>
            <path d={`M80,126 Q${bx},${(by as number) + 28} ${bx},${(by as number) + 10}`} fill="none" stroke="#368772" strokeWidth="3.2" />
            <TulipBlossom x={bx as number} y={by as number} scale={bs as number} c1={bc1 as string} c2={bc2 as string} />
          </g>
        ))}
        <circle cx="44" cy="40" r="3" fill="#fff7b8" />
        <circle cx="118" cy="44" r="3.5" fill="#fff7b8" />
        <circle cx="80" cy="24" r="4" fill="#ffffff" />
      </g>
    )
  }

  if (familyId === 'rose' && tier >= 2) {
    if (tier === 2) {
      // T2: 玫瑰花丛 — lush rounded crimson & pink twin-tone rose bush
      return (
        <g>
          <ellipse cx="80" cy="142" rx="58" ry="11" fill="rgba(42,84,26,0.26)" />
          <circle cx="50" cy="100" r="32" fill={LEAF_MID} stroke={LEAF_DARK} strokeWidth="2.2" />
          <circle cx="110" cy="100" r="32" fill={LEAF_MID} stroke={LEAF_DARK} strokeWidth="2.2" />
          <circle cx="80" cy="82" r="38" fill="#63b852" stroke={LEAF_DARK} strokeWidth="2.4" />
          <RoseBlossom x={80} y={62} scale={1.08} c1="#d9385e" c2="#ffb8cb" />
          <RoseBlossom x={46} y={92} scale={0.95} c1="#f26d94" c2="#ffdbe6" />
          <RoseBlossom x={114} y={92} scale={0.95} c1="#d9385e" c2="#ffb8cb" />
          <RoseBlossom x={80} y={108} scale={0.9} c1="#ff8cb0" c2="#fff0f5" />
        </g>
      )
    }
    if (tier === 3) {
      // T3: 玫瑰花篱 — climbing rose lattice trellis hedge
      return (
        <g>
          <ellipse cx="80" cy="142" rx="62" ry="10" fill="rgba(42,84,26,0.24)" />
          <rect x="24" y="34" width="112" height="104" rx="8" fill="#fffdf9" stroke="#b0a298" strokeWidth="2.4" />
          <g stroke="#d9ccc2" strokeWidth="1.8">
            <line x1="28" y1="54" x2="112" y2="136" />
            <line x1="66" y1="36" x2="134" y2="104" />
            <line x1="132" y1="54" x2="48" y2="136" />
            <line x1="94" y1="36" x2="26" y2="104" />
          </g>
          <path d="M22,126 Q42,60 80,46 Q118,60 138,126 Z" fill={LEAF_MID} opacity="0.88" stroke={LEAF_DARK} strokeWidth="2" />
          <RoseBlossom x={80} y={52} scale={0.95} c1="#d9385e" c2="#ffb8cb" />
          <RoseBlossom x={48} y={84} scale={0.9} c1="#f26d94" c2="#ffdbe6" />
          <RoseBlossom x={112} y={84} scale={0.9} c1="#d9385e" c2="#ffb8cb" />
          <RoseBlossom x={80} y={110} scale={0.92} c1="#f26d94" c2="#ffdbe6" />
        </g>
      )
    }
    if (tier === 4) {
      // T4: 彩虹玫瑰 — vibrant multi-colored rainbow faceted rose bouquet with golden aura
      return (
        <g>
          <circle cx="80" cy="80" r="64" fill="#ffe699" opacity="0.24" />
          <ellipse cx="80" cy="142" rx="56" ry="11" fill="rgba(42,84,26,0.26)" />
          <path d="M26,130 Q80,84 134,130 Z" fill={LEAF_MID} stroke={LEAF_DARK} strokeWidth="2.2" />
          <RoseBlossom x={80} y={48} scale={1.12} c1="#ff5983" c2="#ffe28a" />
          <RoseBlossom x={44} y={76} scale={0.96} c1="#ffa64d" c2="#fff0b8" />
          <RoseBlossom x={116} y={76} scale={0.96} c1="#69c2ff" c2="#e0f5ff" />
          <RoseBlossom x={62} y={108} scale={0.92} c1="#b87eff" c2="#f0e0ff" />
          <RoseBlossom x={100} y={108} scale={0.92} c1="#63d494" c2="#e0fff0" />
        </g>
      )
    }
    // T5: 水晶玫瑰 — enchanted glowing crystal rose under a glass bell dome on gilded pedestal!
    return (
      <g>
        <circle cx="80" cy="78" r="66" fill="#c7e8ff" opacity="0.3" />
        <ellipse cx="80" cy="144" rx="46" ry="9" fill="rgba(60,40,80,0.22)" />
        {/* Gilded base */}
        <path d="M36,128 L124,128 L130,142 L30,142 Z" fill="#eab949" stroke="#b8821c" strokeWidth="2.2" />
        {/* Enchanted glass bell dome */}
        <path d="M38,128 L38,66 A42,42 0 0 1 122,66 L122,128 Z" fill="rgba(224,246,255,0.58)" stroke="#92c8e8" strokeWidth="2.5" />
        <path d="M80,126 L80,82" stroke="#3c9472" strokeWidth="3.5" />
        <RoseBlossom x={80} y={68} scale={1.25} c1="#ff7eb8" c2="#c2f0ff" />
        {/* Glass specular arc */}
        <path d="M50,64 A32,32 0 0 1 78,34" fill="none" stroke="#ffffff" strokeWidth="4.5" opacity="0.82" strokeLinecap="round" />
      </g>
    )
  }

  if (familyId === 'sunflower' && tier >= 2) {
    if (tier === 2) {
      // T2: 向日葵花丛 — cluster of tall sunflowers against rustic wooden stakes
      return (
        <g>
          <ellipse cx="80" cy="142" rx="58" ry="11" fill="rgba(42,84,26,0.25)" />
          <rect x="30" y="92" width="10" height="46" rx="2" fill="#b87e4f" stroke={INK} strokeWidth="1.8" />
          <rect x="120" y="92" width="10" height="46" rx="2" fill="#b87e4f" stroke={INK} strokeWidth="1.8" />
          <rect x="24" y="108" width="112" height="8" rx="2" fill="#cf9868" stroke={INK} strokeWidth="1.6" />
          <path d="M56,136 L52,82 M80,136 L80,54 M104,136 L108,82" stroke={LEAF_DARK} strokeWidth="4.5" strokeLinecap="round" />
          <SunflowerBlossom x={80} y={48} scale={1.08} c1="#f7be38" c2="#7a4c22" />
          <SunflowerBlossom x={48} y={80} scale={0.88} c1="#ffcf4d" c2="#7a4c22" />
          <SunflowerBlossom x={112} y={80} scale={0.88} c1="#ffcf4d" c2="#7a4c22" />
        </g>
      )
    }
    if (tier === 3) {
      // T3: 巨型向日葵 — towering giant sunflower king with huge heart leaves
      return (
        <g>
          <ellipse cx="80" cy="144" rx="48" ry="10" fill="rgba(42,84,26,0.26)" />
          <path d="M80,142 L80,62" stroke={LEAF_DARK} strokeWidth="8" strokeLinecap="round" />
          <path d="M80,118 C48,116 30,96 42,84 C58,82 74,98 80,118 Z" fill={LEAF_MID} stroke={LEAF_DARK} strokeWidth="2.2" />
          <path d="M80,112 C112,110 130,90 118,78 C102,76 86,92 80,112 Z" fill={LEAF_LIGHT} stroke={LEAF_DARK} strokeWidth="2.2" />
          <SunflowerBlossom x={80} y={54} scale={1.55} c1="#ffc42e" c2="#6b3e18" />
        </g>
      )
    }
    // T4: 金色太阳葵 — radiant golden sun-emblem sunflower with warm solar halo!
    return (
      <g>
        <circle cx="80" cy="60" r="64" fill="#ffe270" opacity="0.34" />
        <ellipse cx="80" cy="144" rx="50" ry="10" fill="rgba(160,110,20,0.24)" />
        <path d="M80,142 L80,68" stroke="#c28e2c" strokeWidth="7" strokeLinecap="round" />
        <path d="M80,118 C50,114 34,94 46,84 C62,84 74,100 80,118 Z" fill="#82c968" stroke="#427d32" strokeWidth="2" />
        <path d="M80,114 C110,110 126,90 114,80 C98,80 86,96 80,114 Z" fill="#a2de7c" stroke="#427d32" strokeWidth="2" />
        <SunflowerBlossom x={80} y={58} scale={1.6} c1="#ffd94d" c2="#d98718" />
        <circle cx="80" cy="58" r="12" fill="#fff8c4" opacity="0.7" />
      </g>
    )
  }

  // Rose, Tulip, Sunflower, Daisy, Lily, Morning-Glory, Carnation, Cosmos, Pansy, Magic Flower (T1 baseline)
  const positions =
    tier === 1
      ? [[80, 62, 1.15], [50, 86, 0.85], [110, 86, 0.85]]
      : tier === 2
        ? [[80, 54, 1.18], [46, 78, 0.96], [114, 78, 0.96], [64, 102, 0.85], [98, 102, 0.85]]
        : [[80, 48, 1.22], [44, 68, 1.0], [116, 68, 1.0], [36, 98, 0.88], [80, 92, 0.98], [124, 98, 0.88]]

  const renderBloom = (x: number, y: number, s: number, idx: number) => {
    if (familyId === 'rose' || familyId === 'carnation') {
      return <RoseBlossom key={idx} x={x} y={y} scale={s} c1={c1} c2={c2} />
    }
    if (familyId === 'tulip') {
      return <TulipBlossom key={idx} x={x} y={y} scale={s} c1={c1} c2={c2} />
    }
    if (familyId === 'sunflower') {
      return <SunflowerBlossom key={idx} x={x} y={y} scale={s} c1={c1} c2={c2} />
    }
    if (familyId === 'lily' || familyId === 'magic-flower') {
      return <LilyBlossom key={idx} x={x} y={y} scale={s} c1={c1} c2={c2} />
    }
    if (familyId === 'morning-glory') {
      return (
        <g key={idx} transform={`translate(${x}, ${y}) scale(${s})`}>
          <circle cx="0" cy="0" r="15" fill={c1} stroke={INK} strokeWidth="1.8" />
          <polygon points="0,-13 4,-3 13,-4 5,3 8,12 0,6 -8,12 -5,3 -13,-4 -4,-3" fill={c2} opacity="0.88" />
          <circle cx="0" cy="0" r="3.5" fill="#fff7b8" />
        </g>
      )
    }
    if (familyId === 'pansy') {
      return (
        <g key={idx} transform={`translate(${x}, ${y}) scale(${s})`}>
          <circle cx="-7" cy="-6" r="8.5" fill={c1} stroke={INK} strokeWidth="1.6" />
          <circle cx="7" cy="-6" r="8.5" fill={c1} stroke={INK} strokeWidth="1.6" />
          <circle cx="-9" cy="4" r="7.5" fill={c2} stroke={INK} strokeWidth="1.5" />
          <circle cx="9" cy="4" r="7.5" fill={c2} stroke={INK} strokeWidth="1.5" />
          <ellipse cx="0" cy="9" rx="9" ry="7.5" fill={c2} stroke={INK} strokeWidth="1.6" />
          <circle cx="0" cy="1" r="4" fill="#59356b" />
          <circle cx="0" cy="1" r="1.8" fill="#ffe169" />
        </g>
      )
    }
    if (familyId === 'cosmos') {
      return (
        <g key={idx} transform={`translate(${x}, ${y}) scale(${s})`}>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <path
              key={deg}
              d="M0,-4 L5,-18 L2,-20 L0,-18 L-2,-20 L-5,-18 Z"
              fill={c1}
              stroke={INK}
              strokeWidth="1.2"
              transform={`rotate(${deg})`}
            />
          ))}
          <circle cx="0" cy="0" r="5.5" fill={c2} stroke={INK} strokeWidth="1.5" />
        </g>
      )
    }
    return <DaisyBlossom key={idx} x={x} y={y} scale={s} c1={c1} c2={c2} />
  }

  return (
    <g>
      <ellipse cx="80" cy="142" rx="58" ry="12" fill="rgba(42,84,26,0.26)" />
      {radiant && <ellipse cx="80" cy="84" rx="64" ry="52" fill={c2} opacity="0.22" />}
      {/* Rich serrated foliage bush & curved stems */}
      <path
        d="M24,132 C16,104 38,88 56,96 C66,80 94,80 104,96 C122,88 144,104 136,132 C112,146 48,146 24,132 Z"
        fill={LEAF_MID}
        stroke={LEAF_DARK}
        strokeWidth="2.4"
      />
      {/* Highlighted pointed leaves */}
      <path d="M26,118 Q12,96 34,92 Q42,108 26,118 Z" fill={LEAF_LIGHT} stroke={LEAF_DARK} strokeWidth="2" />
      <path d="M134,118 Q148,96 126,92 Q118,108 134,118 Z" fill={LEAF_LIGHT} stroke={LEAF_DARK} strokeWidth="2" />
      {lush && <path d="M62,126 Q80,104 98,126 Q80,138 62,126 Z" fill={LEAF_LIGHT} stroke={LEAF_DARK} strokeWidth="1.8" />}
      {/* Stems connecting blooms */}
      {positions.map(([bx, by], idx) => (
        <path
          key={`stem-${idx}`}
          d={`M80,132 Q${(80 + bx) / 2},${by + 30} ${bx},${by + 12}`}
          fill="none"
          stroke={LEAF_DARK}
          strokeWidth="3"
          strokeLinecap="round"
        />
      ))}
      {/* Blossoms */}
      {positions.map(([bx, by, bs], idx) => renderBloom(bx, by, bs, idx))}
    </g>
  )
}
