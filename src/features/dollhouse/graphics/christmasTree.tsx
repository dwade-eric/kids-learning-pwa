import type { DollhouseItem } from '../catalog'

const STROKE = '#6e4f3d'

interface PetalLayerConfig {
  cy: number
  halfWidth: number
  petalCount: number
  petalLen: number
  petalWidth: number
  colorMain: string
  colorLight: string
  colorDark: string
}

/**
 * Renders one plump, fuzzy pipe-cleaner (扭扭棒) petal tier with scalloped loops,
 * soft velvet highlights, and subtle shadow depth between overlapping petals.
 */
function FuzzyPetalRing({
  layer,
  uid,
  layerIdx
}: {
  layer: PetalLayerConfig
  uid: string
  layerIdx: number
}) {
  const { cy, halfWidth, petalCount, petalLen, petalWidth, colorMain, colorLight, colorDark } = layer
  const gradId = `${uid}-pl-${layerIdx}`
  const petals = Array.from({ length: petalCount }, (_, idx) => {
    const t = petalCount === 1 ? 0.5 : idx / (petalCount - 1)
    const centered = t * 2 - 1 // -1 .. 1
    const x = 80 + centered * halfWidth
    // Gentle curved arch so center petals hang slightly lower for 3D cone volume
    const y = cy + (1 - centered * centered) * 5.2
    const angle = centered * -26
    return { x, y, angle, key: idx }
  })

  return (
    <g>
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={colorDark} />
          <stop offset="28%" stopColor={colorMain} />
          <stop offset="76%" stopColor={colorLight} />
          <stop offset="100%" stopColor={colorMain} />
        </linearGradient>
      </defs>
      {/* Subtle underside shadow ellipse for tier separation */}
      <ellipse
        cx="80"
        cy={cy + petalLen * 0.62}
        rx={halfWidth + petalWidth * 0.52}
        ry={petalLen * 0.42}
        fill="rgba(54, 30, 18, 0.14)"
      />
      {petals.map((p) => (
        <g key={p.key} transform={`translate(${p.x.toFixed(1)}, ${p.y.toFixed(1)}) rotate(${p.angle.toFixed(1)})`}>
          {/* Fuzzy outer halo */}
          <rect
            x={-petalWidth * 0.56}
            y={-2}
            width={petalWidth * 1.12}
            height={petalLen + 3}
            rx={petalWidth * 0.56}
            fill={colorDark}
            opacity="0.34"
          />
          {/* Plump chenille loop */}
          <rect
            x={-petalWidth * 0.5}
            y={-1}
            width={petalWidth}
            height={petalLen}
            rx={petalWidth * 0.5}
            fill={`url(#${gradId})`}
            stroke={colorDark}
            strokeWidth="0.95"
          />
          {/* Plush highlight along the loop */}
          <ellipse
            cx={-petalWidth * 0.12}
            cy={petalLen * 0.48}
            rx={petalWidth * 0.2}
            ry={petalLen * 0.3}
            fill="#ffffff"
            opacity="0.32"
          />
          {/* Fluffy tip sheen */}
          <circle
            cx="0"
            cy={petalLen - petalWidth * 0.42}
            r={petalWidth * 0.18}
            fill="#ffffff"
            opacity="0.28"
          />
        </g>
      ))}
    </g>
  )
}

/**
 * Natural wooden log slice base (原木年轮底座) with bark rim & concentric wood rings.
 */
function LogSliceBase({ scale = 1, uid }: { scale?: number; uid: string }) {
  return (
    <g transform={`translate(80, 142) scale(${scale}) translate(-80, -142)`}>
      <defs>
        <linearGradient id={`${uid}-bark`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#65412a" />
          <stop offset="50%" stopColor="#855a3b" />
          <stop offset="100%" stopColor="#583621" />
        </linearGradient>
        <radialGradient id={`${uid}-wood`} cx="48%" cy="42%" r="55%">
          <stop offset="0%" stopColor="#fbf0da" />
          <stop offset="62%" stopColor="#ebd3ad" />
          <stop offset="100%" stopColor="#d3b282" />
        </radialGradient>
      </defs>
      {/* Ground drop shadow */}
      <ellipse cx="80" cy="148" rx="33" ry="9" fill="rgba(54, 34, 20, 0.2)" />
      {/* Bark cylinder side */}
      <path
        d="M52,139 L52,144 A28,9.5 0 0,0 108,144 L108,139 Z"
        fill={`url(#${uid}-bark)`}
        stroke="#4f311e"
        strokeWidth="1.3"
      />
      {/* Bark vertical texture lines */}
      <line x1="60" y1="142" x2="60" y2="148" stroke="#472b1a" strokeWidth="1" opacity="0.6" />
      <line x1="72" y1="145" x2="72" y2="151" stroke="#472b1a" strokeWidth="1" opacity="0.6" />
      <line x1="90" y1="145" x2="90" y2="151" stroke="#472b1a" strokeWidth="1" opacity="0.6" />
      <line x1="101" y1="142" x2="101" y2="147" stroke="#472b1a" strokeWidth="1" opacity="0.6" />
      {/* Top wood face */}
      <ellipse cx="80" cy="139" rx="28" ry="9.5" fill={`url(#${uid}-wood)`} stroke="#734b30" strokeWidth="2.1" />
      {/* Concentric growth rings */}
      <ellipse cx="80" cy="139" rx="22" ry="7.2" fill="none" stroke="#c8a574" strokeWidth="0.9" opacity="0.72" />
      <ellipse cx="80" cy="139" rx="15" ry="4.8" fill="none" stroke="#c29c68" strokeWidth="0.85" opacity="0.7" />
      <ellipse cx="80" cy="139" rx="9" ry="2.8" fill="none" stroke="#b9905c" strokeWidth="0.8" opacity="0.65" />
    </g>
  )
}

/**
 * Fuzzy dark-brown wrapped pipe-cleaner trunk (深棕色绒毛缠绕树干).
 */
function FuzzyTrunk({ topY = 108, bottomY = 139, width = 15 }: { topY?: number; bottomY?: number; width?: number }) {
  const coils = Math.max(4, Math.round((bottomY - topY) / 4.2))
  const step = (bottomY - topY) / coils
  return (
    <g>
      <rect
        x={80 - width / 2}
        y={topY}
        width={width}
        height={bottomY - topY}
        rx="4"
        fill="#3b2216"
      />
      {Array.from({ length: coils }, (_, idx) => {
        const y = topY + idx * step
        return (
          <g key={idx}>
            <rect
              x={80 - width / 2 - 0.8}
              y={y}
              width={width + 1.6}
              height={step + 1.1}
              rx={step * 0.55}
              fill={idx % 2 === 0 ? '#4b2d1e' : '#3d2317'}
              stroke="#2a160d"
              strokeWidth="0.75"
            />
            <line
              x1={80 - width * 0.28}
              y1={y + step * 0.4}
              x2={80 + width * 0.16}
              y2={y + step * 0.4}
              stroke="#76513b"
              strokeWidth="1"
              strokeLinecap="round"
              opacity="0.45"
            />
          </g>
        )
      })}
    </g>
  )
}

/**
 * Bright yellow fuzzy 5-pointed pipe-cleaner star topper (黄色毛绒五角星).
 */
function FuzzyStarTopper({
  cy = 24,
  scale = 1,
  glow = false,
  strongGlow = false,
  uid
}: {
  cy?: number
  scale?: number
  glow?: boolean
  strongGlow?: boolean
  uid: string
}) {
  return (
    <g transform={`translate(80, ${cy}) scale(${scale})`}>
      <defs>
        <radialGradient id={`${uid}-star-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff7a8" stopOpacity="0.92" />
          <stop offset="55%" stopColor="#ffd84d" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#ffd84d" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${uid}-star-fill`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff15c" />
          <stop offset="55%" stopColor="#ffd517" />
          <stop offset="100%" stopColor="#f0ad00" />
        </linearGradient>
      </defs>
      {glow && (
        <circle
          cx="0"
          cy="0"
          r={strongGlow ? 27 : 21}
          fill={`url(#${uid}-star-glow)`}
          className={strongGlow ? 'xmas-halo-strong' : 'xmas-halo-pulse'}
        />
      )}
      {strongGlow && (
        <g className="xmas-halo-strong" stroke="#fff4a3" strokeWidth="1.6" strokeLinecap="round" opacity="0.85">
          <line x1="0" y1="-25" x2="0" y2="-19" />
          <line x1="22" y1="-8" x2="17" y2="-6" />
          <line x1="-22" y1="-8" x2="-17" y2="-6" />
          <line x1="15" y1="19" x2="11" y2="14" />
          <line x1="-15" y1="19" x2="-11" y2="14" />
        </g>
      )}
      <g className={glow ? 'xmas-star-breathe' : undefined}>
        {/* 5 plush rounded star arms mimicking bent yellow chenille stem */}
        {[0, 72, 144, 216, 288].map((deg) => (
          <g key={deg} transform={`rotate(${deg})`}>
            <rect
              x="-4.4"
              y="-17.5"
              width="8.8"
              height="16.5"
              rx="4.4"
              fill={`url(#${uid}-star-fill)`}
              stroke="#d49300"
              strokeWidth="1.15"
            />
            <line x1="-1.2" y1="-14.5" x2="-1.2" y2="-5.5" stroke="#fffbe0" strokeWidth="1.5" strokeLinecap="round" opacity="0.65" />
          </g>
        ))}
        {/* Hollow bright center like handmade twisted pipe-cleaner star */}
        <circle cx="0" cy="0" r="4.2" fill="#fffde6" stroke="#e3a600" strokeWidth="1.1" />
        {strongGlow && (
          <path d="M0,-3.2 L1.1,-0.9 L3.4,0 L1.1,0.9 L0,3.2 L-1.1,0.9 L-3.4,0 L-1.1,-0.9 Z" fill="#ffd438" />
        )}
      </g>
    </g>
  )
}

/**
 * Red-and-white gingham fabric ribbon bow (红白格子布艺蝴蝶结).
 */
function GinghamBow({
  x,
  y,
  scale = 1,
  sway = false,
  goldTrim = false,
  uid
}: {
  x: number
  y: number
  scale?: number
  sway?: boolean
  goldTrim?: boolean
  uid: string
}) {
  const patId = `${uid}-gingham`
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <defs>
        <pattern id={patId} width="4" height="4" patternUnits="userSpaceOnUse">
          <rect width="4" height="4" fill="#ffffff" />
          <rect width="2" height="4" fill="#df2636" opacity="0.86" />
          <rect width="4" height="2" fill="#df2636" opacity="0.58" />
        </pattern>
      </defs>
      <g className={sway ? 'xmas-ornament-sway' : undefined}>
        {/* Trailing ribbons */}
        <path
          d="M0,2 L-7,15 L-2,13 L2,16 L2,2 Z"
          fill={`url(#${patId})`}
          stroke={goldTrim ? '#f0b83a' : '#a81c28'}
          strokeWidth="1.15"
        />
        <path
          d="M2,2 L9,14 L5,12 L2,15 L0,2 Z"
          fill={`url(#${patId})`}
          stroke={goldTrim ? '#f0b83a' : '#a81c28'}
          strokeWidth="1.15"
        />
        {/* Left & right puffy loops */}
        <path
          d="M-1,0 C-9,-7 -15,-3 -13,3 C-11,8 -5,5 -1,2 Z"
          fill={`url(#${patId})`}
          stroke={goldTrim ? '#f0b83a' : '#a81c28'}
          strokeWidth="1.2"
        />
        <path
          d="M1,0 C9,-8 15,-4 13,2 C11,8 5,5 1,2 Z"
          fill={`url(#${patId})`}
          stroke={goldTrim ? '#f0b83a' : '#a81c28'}
          strokeWidth="1.2"
        />
        {/* Center knot */}
        <rect
          x="-3.2"
          y="-3"
          width="6.4"
          height="6.2"
          rx="2.4"
          fill="#d92232"
          stroke={goldTrim ? '#ffd452' : '#8f1520'}
          strokeWidth="1.1"
        />
      </g>
    </g>
  )
}

/**
 * Red-and-white twisted pipe-cleaner candy cane (红白扭扭棒拐杖糖).
 */
function CandyCane({ x, y, scale = 1, sway = false }: { x: number; y: number; scale?: number; sway?: boolean }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <g className={sway ? 'xmas-ornament-sway-alt' : undefined}>
        {/* White plush base curve */}
        <path
          d="M-7,11 L-3,-3 C-1,-10 9,-11 10,-3 C11,1 7,4 4,2"
          fill="none"
          stroke="#fff7f7"
          strokeWidth="6.2"
          strokeLinecap="round"
        />
        {/* Red twisted stripes */}
        <path
          d="M-7,11 L-3,-3 C-1,-10 9,-11 10,-3 C11,1 7,4 4,2"
          fill="none"
          stroke="#e5242e"
          strokeWidth="5.2"
          strokeLinecap="round"
          strokeDasharray="3.8 4.4"
        />
        {/* Soft outline highlight */}
        <path
          d="M-7,11 L-3,-3 C-1,-10 9,-11 10,-3"
          fill="none"
          stroke="#b31b24"
          strokeWidth="0.9"
          strokeLinecap="round"
          opacity="0.45"
        />
      </g>
    </g>
  )
}

/**
 * White pearlized 6-arm snowflake bead (白色珍珠雪花片).
 */
function PearlSnowflake({
  x,
  y,
  scale = 1,
  twinkle = false,
  delayClass = ''
}: {
  x: number
  y: number
  scale?: number
  twinkle?: boolean
  delayClass?: string
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <g className={twinkle ? `xmas-twinkle ${delayClass}`.trim() : undefined}>
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <g key={deg} transform={`rotate(${deg})`}>
            <line x1="0" y1="0" x2="0" y2="-6.5" stroke="#eef4fa" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="0" cy="-6.8" r="1.45" fill="#ffffff" stroke="#b9c8d8" strokeWidth="0.55" />
            <circle cx="0" cy="-3.6" r="1.1" fill="#f7fbff" stroke="#c3d0de" strokeWidth="0.45" />
          </g>
        ))}
        <circle cx="0" cy="0" r="2.1" fill="#ffffff" stroke="#b6c6d6" strokeWidth="0.6" />
        <circle cx="-0.6" cy="-0.6" r="0.7" fill="#ffffff" />
      </g>
    </g>
  )
}

/**
 * Small white pearl bow (白色珍珠小蝴蝶结).
 */
function PearlMiniBow({ x, y, twinkle = false }: { x: number; y: number; twinkle?: boolean }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <g className={twinkle ? 'xmas-twinkle xmas-delay-2' : undefined}>
        <ellipse cx="-4" cy="0" rx="3.4" ry="2.2" fill="none" stroke="#ffffff" strokeWidth="1.7" />
        <ellipse cx="4" cy="0" rx="3.4" ry="2.2" fill="none" stroke="#ffffff" strokeWidth="1.7" />
        <circle cx="0" cy="0" r="1.8" fill="#fff7fa" stroke="#c7d2df" strokeWidth="0.6" />
        <circle cx="-4" cy="0" r="1.2" fill="#e84a5f" opacity="0.55" />
        <circle cx="4" cy="0" r="1.2" fill="#e84a5f" opacity="0.55" />
      </g>
    </g>
  )
}

/**
 * Diagonal silver sparkly tinsel garland (银色亮丝拉花).
 */
function SilverTinselGarland({
  pathD = 'M50,80 Q82,84 118,62',
  shimmer = false,
  gold = false
}: {
  pathD?: string
  shimmer?: boolean
  gold?: boolean
}) {
  const baseColor = gold ? '#f2c94c' : '#bfc8d4'
  const brightColor = gold ? '#fff4b3' : '#f7fbff'
  return (
    <g className={shimmer ? 'xmas-tinsel-shimmer' : undefined}>
      <path d={pathD} fill="none" stroke={baseColor} strokeWidth="5.2" strokeLinecap="round" strokeDasharray="1.6 2.8" />
      <path d={pathD} fill="none" stroke={brightColor} strokeWidth="2.4" strokeLinecap="round" strokeDasharray="1 3.4" />
      <path d={pathD} fill="none" stroke={baseColor} strokeWidth="1.2" strokeLinecap="round" opacity="0.7" />
    </g>
  )
}

/**
 * Mini wrapped gift box for T4 & T5 bases.
 */
function MiniGiftBox({
  x,
  y,
  w,
  h,
  boxColor,
  ribbonColor
}: {
  x: number
  y: number
  w: number
  h: number
  boxColor: string
  ribbonColor: string
}) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x="0" y="0" width={w} height={h} rx="2" fill={boxColor} stroke={STROKE} strokeWidth="1" />
      <rect x={w / 2 - 1.4} y="0" width="2.8" height={h} fill={ribbonColor} />
      <rect x="0" y={h / 2 - 1.3} width={w} height="2.6" fill={ribbonColor} />
      <ellipse cx={w / 2 - 2.6} cy="-1.2" rx="2.4" ry="1.4" fill={ribbonColor} stroke={STROKE} strokeWidth="0.6" />
      <ellipse cx={w / 2 + 2.6} cy="-1.2" rx="2.4" ry="1.4" fill={ribbonColor} stroke={STROKE} strokeWidth="0.6" />
    </g>
  )
}

/**
 * Full 6-layer rainbow pipe-cleaner foliage matching the user's handmade prototype:
 * Lavender -> Amber Gold -> Leafy Green -> Bright Yellow -> Pastel Lilac -> Vivid Red.
 */
const RAINBOW_LAYERS: PetalLayerConfig[] = [
  { cy: 99, halfWidth: 31, petalCount: 9, petalLen: 18, petalWidth: 9.2, colorMain: '#c299e6', colorLight: '#dfc1f7', colorDark: '#8c62b5' },
  { cy: 86, halfWidth: 28, petalCount: 9, petalLen: 17, petalWidth: 8.8, colorMain: '#f8ae14', colorLight: '#ffd257', colorDark: '#c97b04' },
  { cy: 73, halfWidth: 24, petalCount: 8, petalLen: 15.5, petalWidth: 8.4, colorMain: '#4ea82a', colorLight: '#82d656', colorDark: '#2f7515' },
  { cy: 61, halfWidth: 20, petalCount: 7, petalLen: 14.5, petalWidth: 8.1, colorMain: '#ffe030', colorLight: '#fff38c', colorDark: '#d6a400' },
  { cy: 49, halfWidth: 15, petalCount: 6, petalLen: 13.5, petalWidth: 7.8, colorMain: '#d4b1ee', colorLight: '#ecd8fa', colorDark: '#9e74c2' },
  { cy: 38, halfWidth: 10, petalCount: 5, petalLen: 12, petalWidth: 7.4, colorMain: '#e52424', colorLight: '#ff6969', colorDark: '#a61212' }
]

/**
 * Dedicated high-craft renderer for the Garden Christmas Tree (T1–T5):
 * Prototype: handmade rainbow chenille/pipe-cleaner Christmas tree on a wooden log slice.
 * Animations run continuously in both shop previews and placed garden scenes.
 */
export function renderChristmasTreeGraphic(item: DollhouseItem, isNight: boolean) {
  if (item.familyId !== 'christmas-tree') return null

  const { tier } = item
  const uid = `dhx-${item.id}`

  // T1: 迷你萌芽圣诞树 — Cute 3-tier craft tree on log slice, yellow fuzzy star & 2 pearl snowflakes
  if (tier === 1) {
    const layers: PetalLayerConfig[] = [
      { cy: 94, halfWidth: 24, petalCount: 7, petalLen: 17, petalWidth: 9, colorMain: '#58b338', colorLight: '#88db65', colorDark: '#367d1e' },
      { cy: 77, halfWidth: 18, petalCount: 6, petalLen: 15.5, petalWidth: 8.4, colorMain: '#f7b924', colorLight: '#ffe073', colorDark: '#c48606' },
      { cy: 61, halfWidth: 12, petalCount: 5, petalLen: 14, petalWidth: 7.8, colorMain: '#63c442', colorLight: '#97e675', colorDark: '#3b8a22' }
    ]
    return (
      <g>
        <LogSliceBase scale={0.86} uid={uid} />
        <FuzzyTrunk topY={106} bottomY={138} width={13} />
        {layers.map((layer, idx) => (
          <FuzzyPetalRing key={idx} layer={layer} uid={uid} layerIdx={idx} />
        ))}
        <FuzzyStarTopper cy={48} scale={0.78} uid={uid} />
        <PearlSnowflake x={69} y={84} scale={0.78} />
        <PearlSnowflake x={91} y={97} scale={0.78} />
      </g>
    )
  }

  // T2: 暖心绒毛圣诞树 — 4-tier purple/gold/green/yellow fuzzy tree + gingham bow & candy cane
  if (tier === 2) {
    const layers: PetalLayerConfig[] = [
      { cy: 97, halfWidth: 27, petalCount: 8, petalLen: 17, petalWidth: 9, colorMain: '#c49ee6', colorLight: '#e1c5f7', colorDark: '#8c62b5' },
      { cy: 82, halfWidth: 22, petalCount: 7, petalLen: 16, petalWidth: 8.6, colorMain: '#f8b21c', colorLight: '#ffd666', colorDark: '#c78006' },
      { cy: 68, halfWidth: 17, petalCount: 6, petalLen: 14.5, petalWidth: 8.1, colorMain: '#53ad32', colorLight: '#84d960', colorDark: '#327818' },
      { cy: 54, halfWidth: 11, petalCount: 5, petalLen: 13, petalWidth: 7.6, colorMain: '#ffe036', colorLight: '#fff38c', colorDark: '#d6a400' }
    ]
    return (
      <g>
        <LogSliceBase scale={0.94} uid={uid} />
        <FuzzyTrunk topY={108} bottomY={139} width={14.5} />
        {layers.map((layer, idx) => (
          <FuzzyPetalRing key={idx} layer={layer} uid={uid} layerIdx={idx} />
        ))}
        <FuzzyStarTopper cy={40} scale={0.86} glow={true} uid={uid} />
        <CandyCane x={60} y={76} scale={0.82} />
        <GinghamBow x={96} y={65} scale={0.84} uid={uid} />
        <PearlSnowflake x={77} y={59} scale={0.82} />
        <PearlSnowflake x={92} y={92} scale={0.82} />
      </g>
    )
  }

  // T3: 彩虹手工圣诞树 — Faithful 6-layer handmade rainbow pipe-cleaner prototype + twinkling snowflakes & warm lights
  if (tier === 3) {
    const warmLights = [
      { x: 64, y: 92, cls: 'xmas-light-a' },
      { x: 80, y: 98, cls: 'xmas-light-b' },
      { x: 96, y: 92, cls: 'xmas-light-a' },
      { x: 70, y: 76, cls: 'xmas-light-b' },
      { x: 91, y: 74, cls: 'xmas-light-a' },
      { x: 79, y: 58, cls: 'xmas-light-b' }
    ]
    return (
      <g>
        <LogSliceBase scale={1} uid={uid} />
        <FuzzyTrunk topY={109} bottomY={139} width={15.5} />
        {RAINBOW_LAYERS.map((layer, idx) => (
          <FuzzyPetalRing key={idx} layer={layer} uid={uid} layerIdx={idx} />
        ))}
        {/* Silver tinsel garland sweeping diagonally across the middle */}
        <SilverTinselGarland pathD="M52,82 Q83,84 115,63" shimmer={true} />
        {/* Warm twinkling fairy bulbs */}
        {warmLights.map((b, i) => (
          <g key={i} className={b.cls}>
            <circle cx={b.x} cy={b.y} r={isNight ? 5.2 : 4} fill="#ffe47a" opacity={isNight ? 0.55 : 0.35} />
            <circle cx={b.x} cy={b.y} r="2.2" fill="#fff8c9" stroke="#e39f1e" strokeWidth="0.6" />
          </g>
        ))}
        <FuzzyStarTopper cy={24} scale={0.96} glow={true} uid={uid} />
        <CandyCane x={57} y={69} scale={0.92} />
        <GinghamBow x={99} y={53} scale={0.95} uid={uid} />
        <PearlMiniBow x={62} y={57} twinkle={true} />
        <PearlSnowflake x={76} y={42} scale={0.86} twinkle={true} delayClass="xmas-delay-1" />
        <PearlSnowflake x={67} y={71} scale={0.84} twinkle={true} delayClass="xmas-delay-2" />
        <PearlSnowflake x={95} y={83} scale={0.84} twinkle={true} delayClass="xmas-delay-3" />
      </g>
    )
  }

  // T4: 星光彩灯圣诞树 — Carved gift pedestal base + dual color-cycling fairy lights + swaying ornaments + pulsing star halo
  if (tier === 4) {
    const colorLights = [
      { x: 56, y: 103, cls: 'xmas-color-cycle-1' },
      { x: 72, y: 108, cls: 'xmas-color-cycle-2' },
      { x: 89, y: 108, cls: 'xmas-color-cycle-3' },
      { x: 104, y: 102, cls: 'xmas-color-cycle-1' },
      { x: 61, y: 86, cls: 'xmas-color-cycle-2' },
      { x: 79, y: 90, cls: 'xmas-color-cycle-3' },
      { x: 97, y: 85, cls: 'xmas-color-cycle-1' },
      { x: 67, y: 69, cls: 'xmas-color-cycle-3' },
      { x: 85, y: 71, cls: 'xmas-color-cycle-1' },
      { x: 96, y: 66, cls: 'xmas-color-cycle-2' },
      { x: 75, y: 52, cls: 'xmas-color-cycle-2' },
      { x: 88, y: 50, cls: 'xmas-color-cycle-3' }
    ]
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-ped4`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8c5432" />
            <stop offset="50%" stopColor="#c48653" />
            <stop offset="100%" stopColor="#7d4829" />
          </linearGradient>
        </defs>
        {/* Shadow */}
        <ellipse cx="80" cy="149" rx="40" ry="10" fill="rgba(54, 34, 20, 0.22)" />
        {/* Double-tier carved wooden pedestal */}
        <path d="M46,138 L46,146 A34,10 0 0,0 114,146 L114,138 Z" fill={`url(#${uid}-ped4)`} stroke="#5e361e" strokeWidth="1.4" />
        <ellipse cx="80" cy="138" rx="34" ry="10" fill="#f3dcb8" stroke="#8a5634" strokeWidth="1.8" />
        <ellipse cx="80" cy="138" rx="26" ry="7.2" fill="#e5c08d" stroke="#c89254" strokeWidth="1.1" />
        {/* Carved golden trim dots on pedestal */}
        {[56, 68, 80, 92, 104].map((dx) => (
          <circle key={dx} cx={dx} cy="145.5" r="1.5" fill="#ffe17d" />
        ))}
        <FuzzyTrunk topY={109} bottomY={137} width={16} />
        {/* Mini gift boxes nestled on pedestal */}
        <MiniGiftBox x={51} y={129} w={13} h={11} boxColor="#e84a5f" ribbonColor="#ffe066" />
        <MiniGiftBox x={96} y={130} w={12} h={10} boxColor="#52c4a8" ribbonColor="#ff85a2" />

        {/* Rainbow fuzzy foliage */}
        {RAINBOW_LAYERS.map((layer, idx) => (
          <FuzzyPetalRing key={idx} layer={layer} uid={uid} layerIdx={idx} />
        ))}

        {/* Dual spiral garlands (silver + gold) */}
        <SilverTinselGarland pathD="M50,94 Q80,101 111,83" shimmer={true} gold={true} />
        <SilverTinselGarland pathD="M54,75 Q84,78 113,59" shimmer={true} />

        {/* Spiral color-changing fairy lights */}
        <path d="M55,103 Q80,111 105,101 M60,86 Q80,93 98,84 M67,69 Q83,74 96,65" fill="none" stroke="#ffd873" strokeWidth="1" opacity="0.55" />
        {colorLights.map((b, i) => (
          <g key={i} className={b.cls}>
            <circle cx={b.x} cy={b.y} r={isNight ? 5.8 : 4.4} fill="currentColor" opacity={isNight ? 0.52 : 0.34} />
            <circle cx={b.x} cy={b.y} r="2.4" fill="currentColor" stroke="#ffffff" strokeWidth="0.65" />
          </g>
        ))}

        <FuzzyStarTopper cy={23} scale={1.02} glow={true} uid={uid} />
        <CandyCane x={56} y={68} scale={0.94} sway={true} />
        <GinghamBow x={100} y={53} scale={0.98} sway={true} goldTrim={true} uid={uid} />
        <PearlMiniBow x={62} y={55} twinkle={true} />
        <PearlSnowflake x={76} y={42} scale={0.86} twinkle={true} delayClass="xmas-delay-1" />
        <PearlSnowflake x={66} y={72} scale={0.84} twinkle={true} delayClass="xmas-delay-2" />
        <PearlSnowflake x={95} y={84} scale={0.86} twinkle={true} delayClass="xmas-delay-3" />
        <PearlSnowflake x={80} y={102} scale={0.82} twinkle={true} delayClass="xmas-delay-1" />
      </g>
    )
  }

  // T5: 梦幻旋转音乐圣诞树 — Golden rotating music-box turntable + 3D-feel spinning tree + chasing rainbow lights + floating sparkles
  const chasingLights = [
    { x: 52, y: 102, cls: 'xmas-chase-1' },
    { x: 66, y: 108, cls: 'xmas-chase-2' },
    { x: 80, y: 110, cls: 'xmas-chase-3' },
    { x: 94, y: 108, cls: 'xmas-chase-4' },
    { x: 108, y: 102, cls: 'xmas-chase-1' },
    { x: 57, y: 86, cls: 'xmas-chase-2' },
    { x: 72, y: 90, cls: 'xmas-chase-3' },
    { x: 88, y: 90, cls: 'xmas-chase-4' },
    { x: 103, y: 85, cls: 'xmas-chase-1' },
    { x: 63, y: 70, cls: 'xmas-chase-3' },
    { x: 79, y: 73, cls: 'xmas-chase-4' },
    { x: 96, y: 69, cls: 'xmas-chase-1' },
    { x: 69, y: 54, cls: 'xmas-chase-4' },
    { x: 84, y: 55, cls: 'xmas-chase-1' },
    { x: 93, y: 50, cls: 'xmas-chase-2' },
    { x: 78, y: 41, cls: 'xmas-chase-2' }
  ]

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-gold-base`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#b57a1c" />
          <stop offset="28%" stopColor="#ffe27a" />
          <stop offset="52%" stopColor="#f2b830" />
          <stop offset="78%" stopColor="#fff0a6" />
          <stop offset="100%" stopColor="#a66c14" />
        </linearGradient>
        <radialGradient id={`${uid}-gold-top`} cx="45%" cy="38%" r="58%">
          <stop offset="0%" stopColor="#fff7cc" />
          <stop offset="65%" stopColor="#f5c542" />
          <stop offset="100%" stopColor="#c4861e" />
        </radialGradient>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff3b0" stopOpacity="0.45" />
          <stop offset="60%" stopColor="#ff9bd2" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#9be7ff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Magical soft ambient aura behind T5 tree */}
      <ellipse cx="80" cy="76" rx="52" ry="58" fill={`url(#${uid}-aura)`} className="xmas-halo-pulse" />

      {/* Ground shadow */}
      <ellipse cx="80" cy="151" rx="44" ry="10.5" fill="rgba(76, 48, 18, 0.24)" />

      {/* Golden Music-Box Turntable Base (金色旋转音乐盒底座) */}
      <g>
        {/* Brass wind-up key on right side of music box */}
        <g transform="translate(120, 141)">
          <g className="xmas-key-turn">
            <line x1="-4" y1="0" x2="5" y2="0" stroke="#c98e22" strokeWidth="2.4" strokeLinecap="round" />
            <ellipse cx="7.5" cy="-3.2" rx="3.4" ry="2.4" fill="none" stroke="#f5c542" strokeWidth="2" />
            <ellipse cx="7.5" cy="3.2" rx="3.4" ry="2.4" fill="none" stroke="#f5c542" strokeWidth="2" />
          </g>
        </g>
        {/* Lower stepped rim */}
        <path
          d="M40,141 L40,147 A40,11 0 0,0 120,147 L120,141 Z"
          fill={`url(#${uid}-gold-base)`}
          stroke="#8a5812"
          strokeWidth="1.4"
        />
        {/* Upper turntable drum */}
        <path
          d="M45,134 L45,142 A35,9.5 0 0,0 115,142 L115,134 Z"
          fill={`url(#${uid}-gold-base)`}
          stroke="#8a5812"
          strokeWidth="1.35"
        />
        {/* Rotating embossed music-box diamonds along the drum */}
        <g className="xmas-orbit-base">
          {[54, 67, 80, 93, 106].map((dx, i) => (
            <polygon
              key={dx}
              points={`${dx},139 ${dx + 2.8},142 ${dx},145 ${dx - 2.8},142`}
              fill={i % 2 === 0 ? '#fff6cc' : '#ff7ab3'}
              stroke="#8f5b12"
              strokeWidth="0.6"
            />
          ))}
        </g>
        {/* Glossy turntable top plate */}
        <ellipse cx="80" cy="134" rx="35" ry="9.5" fill={`url(#${uid}-gold-top)`} stroke="#9c6716" strokeWidth="1.6" />
        <ellipse cx="80" cy="134" rx="28" ry="7.2" fill="none" stroke="#fff7cc" strokeWidth="1.2" opacity="0.78" />
      </g>

      {/* Rotating Tree Assembly (smooth 3D-feel turntable motion + orbiting gifts/ornaments) */}
      <g className="xmas-turntable-spin">
        <FuzzyTrunk topY={106} bottomY={134} width={16.5} />
        {/* Gifts riding on the turntable */}
        <g className="xmas-orbit-front">
          <MiniGiftBox x={49} y={124} w={13} h={11} boxColor="#e84a5f" ribbonColor="#ffe066" />
          <MiniGiftBox x={98} y={124} w={13} h={11} boxColor="#6bc4ff" ribbonColor="#fff0a6" />
          <MiniGiftBox x={73} y={128} w={11} h={9} boxColor="#b37ef5" ribbonColor="#ffd4e5" />
        </g>

        {/* Ultra-plush 6-layer rainbow foliage */}
        {RAINBOW_LAYERS.map((layer, idx) => (
          <FuzzyPetalRing key={idx} layer={layer} uid={uid} layerIdx={idx} />
        ))}

        {/* Orbiting front tinsel & ornaments for genuine 3D turntable parallax */}
        <g className="xmas-orbit-tinsel">
          <SilverTinselGarland pathD="M48,96 Q80,104 113,84" shimmer={true} gold={true} />
          <SilverTinselGarland pathD="M52,77 Q84,81 114,60" shimmer={true} />
          <SilverTinselGarland pathD="M60,57 Q82,60 104,45" shimmer={true} gold={true} />
        </g>

        {/* Multi-tier chasing rainbow lights */}
        <g className="xmas-orbit-front">
          {chasingLights.map((b, i) => (
            <g key={i} className={b.cls}>
              <circle cx={b.x} cy={b.y} r={isNight ? 6.2 : 4.8} fill="currentColor" opacity={isNight ? 0.56 : 0.36} />
              <circle cx={b.x} cy={b.y} r="2.5" fill="currentColor" stroke="#ffffff" strokeWidth="0.7" />
            </g>
          ))}
          <CandyCane x={55} y={67} scale={0.96} sway={true} />
          <GinghamBow x={101} y={52} scale={1.0} sway={true} goldTrim={true} uid={uid} />
          <PearlMiniBow x={62} y={54} twinkle={true} />
          <PearlSnowflake x={76} y={41} scale={0.88} twinkle={true} delayClass="xmas-delay-1" />
          <PearlSnowflake x={65} y={73} scale={0.86} twinkle={true} delayClass="xmas-delay-2" />
          <PearlSnowflake x={95} y={84} scale={0.88} twinkle={true} delayClass="xmas-delay-3" />
          <PearlSnowflake x={80} y={102} scale={0.84} twinkle={true} delayClass="xmas-delay-1" />
        </g>

        {/* Radiant glowing crystal star topper */}
        <FuzzyStarTopper cy={21} scale={1.08} glow={true} strongGlow={true} uid={uid} />
      </g>

      {/* Floating starlight & snowflake particles around the T5 tree */}
      <g className="xmas-float-particle-1" fill="#fff7be" stroke="#f0b83a" strokeWidth="0.7">
        <path d="M34,46 L36,51 L41,53 L36,55 L34,60 L32,55 L27,53 L32,51 Z" />
        <circle cx="126" cy="96" r="2.4" fill="#ffffff" stroke="#a6d8ff" strokeWidth="0.6" />
      </g>
      <g className="xmas-float-particle-2" fill="#ffd4f0" stroke="#e37ab8" strokeWidth="0.7">
        <path d="M126,38 L128,43 L133,45 L128,47 L126,52 L124,47 L119,45 L124,43 Z" />
        <circle cx="32" cy="94" r="2.6" fill="#fff8c9" stroke="#e6b02e" strokeWidth="0.6" />
      </g>
      <g className="xmas-float-particle-3" fill="#b8f0ff" stroke="#5bb8e6" strokeWidth="0.6">
        <circle cx="42" cy="116" r="2.1" />
        <circle cx="120" cy="70" r="2.2" fill="#ffffff" />
      </g>
    </g>
  )
}
