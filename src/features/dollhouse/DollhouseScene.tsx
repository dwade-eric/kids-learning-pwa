import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import type { DollhousePlacement, DollhouseWeatherMode } from '../../types'
import { dollhouseItemById, dollhouseSlotById, type DollhouseItem } from './catalog'
import { DollhouseItemSvgContent } from './DollhouseItemGraphic'
import { getSceneSlots, type DollhouseSceneId, type SceneSlot } from './scenes'

interface DollhouseSceneProps {
  sceneId: DollhouseSceneId
  weatherMode: DollhouseWeatherMode
  unlockedSlotIds: Set<string>
  placements: DollhousePlacement[]
  previewItem?: DollhouseItem
  showSlots: boolean
  selectedSlotId?: string
  selectedPlacementId?: string
  onNavigate: (target: DollhouseSceneId) => void
  onSelectSlot: (slot: SceneSlot, placedItem?: DollhouseItem) => void
  onSelectPlacement: (placement: DollhousePlacement) => void
  onMovePlacement: (slotId: string, x: number, y: number) => void
}

interface ActiveDrag {
  slotId: string
  pointerId: number
  inverseCtm: DOMMatrix | null
  offsetX: number
  offsetY: number
  startX: number
  startY: number
  x: number
  y: number
  moved: boolean
}

function handleHotspotKey(event: KeyboardEvent<SVGGElement>, action: () => void) {
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    action()
  }
}

function HotspotLabel({ x, y, text }: { x: number; y: number; text: string }) {
  const width = Math.max(92, text.length * 15 + 28)
  return (
    <g className="dollhouse-hotspot-pill" transform={`translate(${x}, ${y})`}>
      <rect
        x={-width / 2}
        y={-18}
        width={width}
        height={36}
        rx={18}
        fill="rgba(255, 252, 248, 0.94)"
        stroke="#b83271"
        strokeWidth={2.2}
      />
      <text x={0} y={5} textAnchor="middle" fontSize={14} fontWeight={800} fill="#7f204d">
        {text}
      </text>
    </g>
  )
}

function defaultBaseSize(item: DollhouseItem, slot?: SceneSlot): number {
  if (slot) {
    return Math.max(slot.w, slot.h) * (slot.mountType === 'L' || slot.mountType === 'tree' ? 1.18 : 1.06)
  }
  if (item.mountType === 'L' || item.mountType === 'facL' || item.mountType === 'tree') return 175
  if (item.mountType === 'M' || item.mountType === 'facM' || item.mountType === 'path' || item.mountType === 'fence') return 135
  if (item.mountType === 'ceil') return 120
  return 108
}

function WeatherOverlay({ weatherMode }: { weatherMode: DollhouseWeatherMode }) {
  if (weatherMode === 'sunny') return null
  if (weatherMode === 'sunset') {
    return <rect x="0" y="0" width="1000" height="667" fill="url(#dh-sunset-tint)" pointerEvents="none" />
  }
  return (
    <g pointerEvents="none">
      <rect x="0" y="0" width="1000" height="667" fill="#18234d" opacity="0.34" />
      {[
        [140, 88, 2.5], [260, 62, 2], [410, 92, 3], [590, 56, 2.2], [780, 82, 2.8], [890, 60, 2]
      ].map(([sx, sy, sr], idx) => (
        <circle key={idx} cx={sx} cy={sy} r={sr} fill="#fff7c2" opacity="0.85" />
      ))}
    </g>
  )
}

function ExteriorScene({ onNavigate }: { onNavigate: (target: DollhouseSceneId) => void }) {
  return (
    <g>
      <image href="/dollhouse-exterior-v1.png" x="0" y="0" width="1000" height="667" preserveAspectRatio="xMidYMid slice" />
      <g
        className="dollhouse-hotspot"
        role="button"
        tabIndex={0}
        aria-label="点击花园拱门进入花园庭院"
        onClick={() => onNavigate('garden')}
        onKeyDown={(event) => handleHotspotKey(event, () => onNavigate('garden'))}
      >
        <path className="dollhouse-hotspot-zone" d="M78 532 L78 415 A96 96 0 0 1 270 415 L270 532 Z" />
        <HotspotLabel x={174} y={292} text="去花园" />
      </g>
      <g
        className="dollhouse-hotspot"
        role="button"
        tabIndex={0}
        aria-label="点击二层阳台进入阳光阳台"
        onClick={() => onNavigate('balcony')}
        onKeyDown={(event) => handleHotspotKey(event, () => onNavigate('balcony'))}
      >
        <rect className="dollhouse-hotspot-zone" x="596" y="176" width="186" height="152" rx="10" />
        <HotspotLabel x={689} y={162} text="去阳台" />
      </g>
      <g
        className="dollhouse-hotspot"
        role="button"
        tabIndex={0}
        aria-label="点击大门进入屋内一层"
        onClick={() => onNavigate('indoor-1f')}
        onKeyDown={(event) => handleHotspotKey(event, () => onNavigate('indoor-1f'))}
      >
        <rect className="dollhouse-hotspot-zone" x="644" y="368" width="90" height="162" rx="8" />
        <HotspotLabel x={689} y={454} text="进屋（一层）" />
      </g>
    </g>
  )
}

function Indoor1FScene({ onNavigate }: { onNavigate: (target: DollhouseSceneId) => void }) {
  return (
    <g>
      <image href="/dollhouse-indoor-1f-v1.png" x="0" y="0" width="1000" height="667" preserveAspectRatio="xMidYMid slice" />
      <g
        className="dollhouse-hotspot"
        role="button"
        tabIndex={0}
        aria-label="点击左侧大门走出室外"
        onClick={() => onNavigate('exterior')}
        onKeyDown={(event) => handleHotspotKey(event, () => onNavigate('exterior'))}
      >
        <polygon className="dollhouse-hotspot-zone" points="56,118 168,158 168,482 56,558" />
        <HotspotLabel x={116} y={178} text="出室外" />
      </g>
      <g
        className="dollhouse-hotspot"
        role="button"
        tabIndex={0}
        aria-label="点击花园玻璃门进入花园"
        onClick={() => onNavigate('garden')}
        onKeyDown={(event) => handleHotspotKey(event, () => onNavigate('garden'))}
      >
        <rect className="dollhouse-hotspot-zone" x="316" y="180" width="118" height="278" rx="6" />
        <HotspotLabel x={375} y={162} text="去花园" />
      </g>
      <g
        className="dollhouse-hotspot"
        role="button"
        tabIndex={0}
        aria-label="点击洗手间入口进入温馨洗手间"
        onClick={() => onNavigate('bathroom')}
        onKeyDown={(event) => handleHotspotKey(event, () => onNavigate('bathroom'))}
      >
        <rect className="dollhouse-hotspot-zone" x="182" y="210" width="94" height="225" rx="8" />
        <HotspotLabel x={229} y={222} text="洗手间" />
      </g>
      <g
        className="dollhouse-hotspot"
        role="button"
        tabIndex={0}
        aria-label="点击右侧木楼梯上到二层"
        onClick={() => onNavigate('indoor-2f')}
        onKeyDown={(event) => handleHotspotKey(event, () => onNavigate('indoor-2f'))}
      >
        <polygon className="dollhouse-hotspot-zone" points="768,145 995,120 995,570 768,470" />
        <HotspotLabel x={882} y={168} text="上二层 ↑" />
      </g>
    </g>
  )
}

function Indoor2FScene({ onNavigate }: { onNavigate: (target: DollhouseSceneId) => void }) {
  return (
    <g>
      <image href="/dollhouse-indoor-2f-v1.png" x="0" y="0" width="1000" height="667" preserveAspectRatio="xMidYMid slice" />
      <g
        className="dollhouse-hotspot"
        role="button"
        tabIndex={0}
        aria-label="点击左侧玻璃门前往阳光阳台"
        onClick={() => onNavigate('balcony')}
        onKeyDown={(event) => handleHotspotKey(event, () => onNavigate('balcony'))}
      >
        <polygon className="dollhouse-hotspot-zone" points="86,128 260,202 260,510 86,588" />
        <HotspotLabel x={174} y={178} text="去阳台" />
      </g>
      <g
        className="dollhouse-hotspot"
        role="button"
        tabIndex={0}
        aria-label="点击右侧楼梯口回到屋内一层"
        onClick={() => onNavigate('indoor-1f')}
        onKeyDown={(event) => handleHotspotKey(event, () => onNavigate('indoor-1f'))}
      >
        <polygon className="dollhouse-hotspot-zone" points="652,352 742,370 956,396 956,588 712,588 652,475" />
        <HotspotLabel x={808} y={336} text="回一层 ↓" />
      </g>
    </g>
  )
}

function BathroomScene({
  hasAnyPlacement,
  onNavigate
}: {
  hasAnyPlacement: boolean
  onNavigate: (target: DollhouseSceneId) => void
}) {
  return (
    <g>
      <defs>
        <linearGradient id="bath-wall-top" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fdf8f2" />
          <stop offset="100%" stopColor="#f3e9dc" />
        </linearGradient>
        <linearGradient id="bath-tile-band" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e5f4f1" />
          <stop offset="100%" stopColor="#cfeae4" />
        </linearGradient>
        <linearGradient id="bath-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f3ede4" />
          <stop offset="100%" stopColor="#ddd2c2" />
        </linearGradient>
        <linearGradient id="bath-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8ed3ff" />
          <stop offset="100%" stopColor="#e7f7ff" />
        </linearGradient>
        <linearGradient id="bath-sun" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#fff9db" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#fff9db" stopOpacity="0" />
        </linearGradient>
        <pattern id="bath-subway" width="52" height="28" patternUnits="userSpaceOnUse">
          <rect width="52" height="28" fill="none" stroke="#ffffff" strokeWidth="1.6" opacity="0.72" />
          <line x1="26" y1="14" x2="26" y2="28" stroke="#ffffff" strokeWidth="1.6" opacity="0.72" />
          <line x1="0" y1="14" x2="52" y2="14" stroke="#ffffff" strokeWidth="1.6" opacity="0.72" />
        </pattern>
      </defs>

      {/* Ceiling & crown molding */}
      <rect x="0" y="0" width="1000" height="76" fill="#fffaf4" />
      <rect x="0" y="72" width="1000" height="12" fill="#e9dccb" />

      {/* Back wall & soft mint ceramic tile wainscot */}
      <rect x="0" y="84" width="1000" height="388" fill="url(#bath-wall-top)" />
      <rect x="0" y="252" width="1000" height="220" fill="url(#bath-tile-band)" />
      <rect x="0" y="252" width="1000" height="220" fill="url(#bath-subway)" />
      <rect x="0" y="246" width="1000" height="10" fill="#ffffff" stroke="#d5c6b3" strokeWidth="1.5" />

      {/* Side perspective walls */}
      <polygon points="0,76 156,120 156,472 0,564" fill="#efe4d7" stroke="#d5c4b0" strokeWidth="2" />
      <polygon points="1000,76 864,120 864,472 1000,564" fill="#e8ded2" stroke="#d0bfb0" strokeWidth="2" />

      {/* Ceramic tiled floor with perspective grout lines */}
      <polygon points="0,564 156,472 864,472 1000,564 1000,667 0,667" fill="url(#bath-floor)" />
      <line x1="156" y1="472" x2="864" y2="472" stroke="#cbbba6" strokeWidth="3" />
      {[504, 542, 586, 634].map((y) => (
        <line key={y} x1="0" y1={y} x2="1000" y2={y} stroke="#ffffff" strokeWidth="2" opacity="0.65" />
      ))}
      {[-320, -210, -105, 0, 105, 210, 320].map((dx) => (
        <line key={dx} x1={500 + dx * 0.65} y1="472" x2={500 + dx * 1.48} y2="667" stroke="#ffffff" strokeWidth="2" opacity="0.6" />
      ))}

      {/* Sunlit arched frosted bathroom window */}
      <g>
        <path d="M595 322 V206 A74 74 0 0 1 743 206 V322 Z" fill="url(#bath-sky)" stroke="#ffffff" strokeWidth="10" />
        <path d="M595 322 V206 A74 74 0 0 1 743 206 V322 Z" fill="none" stroke="#ccbba6" strokeWidth="2" />
        <ellipse cx="645" cy="212" rx="34" ry="12" fill="#ffffff" opacity="0.82" />
        <ellipse cx="696" cy="240" rx="28" ry="10" fill="#ffffff" opacity="0.76" />
        <line x1="669" y1="132" x2="669" y2="322" stroke="#ffffff" strokeWidth="6" />
        <line x1="595" y1="246" x2="743" y2="246" stroke="#ffffff" strokeWidth="6" />
        <rect x="582" y="320" width="174" height="14" rx="5" fill="#fffaf4" stroke="#cdbba7" strokeWidth="2" />
        {/* Soft sunlight beam */}
        <polygon points="598,324 740,324 845,620 475,620" fill="url(#bath-sun)" pointerEvents="none" />
      </g>

      {/* Oval illuminated vanity mirror & warm wall sconces */}
      <g transform="translate(375 232)">
        <ellipse cx="0" cy="0" rx="58" ry="74" fill="#dff4fb" stroke="#e4c27a" strokeWidth="7" />
        <path d="M-28 -36 L14 20" stroke="#ffffff" strokeWidth="10" strokeLinecap="round" opacity="0.58" />
        <path d="M-8 -44 L22 -4" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" opacity="0.45" />
        <circle cx="-82" cy="-14" r="10" fill="#fff6cf" stroke="#d8b468" strokeWidth="2" />
        <circle cx="82" cy="-14" r="10" fill="#fff6cf" stroke="#d8b468" strokeWidth="2" />
        <circle cx="-82" cy="-14" r="22" fill="#ffeaa3" opacity="0.26" />
        <circle cx="82" cy="-14" r="22" fill="#ffeaa3" opacity="0.26" />
      </g>

      {/* Delicate floating soap bubbles */}
      <g fill="#ffffff" stroke="#a8dce8" strokeWidth="1.5" opacity="0.6" pointerEvents="none">
        <circle cx="520" cy="182" r="9" />
        <circle cx="542" cy="162" r="5" />
        <circle cx="792" cy="274" r="8" />
        <circle cx="810" cy="252" r="4.5" />
      </g>

      {/* Left wooden door back to Indoor 1F */}
      <g
        className="dollhouse-hotspot"
        role="button"
        tabIndex={0}
        aria-label="点击木门返回屋内一层"
        onClick={() => onNavigate('indoor-1f')}
        onKeyDown={(event) => handleHotspotKey(event, () => onNavigate('indoor-1f'))}
      >
        <polygon points="28,158 134,192 134,486 28,546" fill="#fff8f0" stroke="#b9936c" strokeWidth="5" />
        <polygon points="44,186 118,210 118,334 44,334" fill="#f7ebdc" stroke="#cfb292" strokeWidth="2" />
        <polygon points="44,354 118,354 118,468 44,512" fill="#f7ebdc" stroke="#cfb292" strokeWidth="2" />
        <circle cx="112" cy="364" r="6" fill="#dca84e" stroke="#996f24" strokeWidth="1.5" />
        <HotspotLabel x={88} y={168} text="回一层" />
      </g>

      {!hasAnyPlacement && (
        <text x="520" y="545" textAnchor="middle" fontSize="16" fontWeight="700" fill="#5e7f78" opacity="0.65">
          明亮温馨的奶油洗手间，快从储物箱摆放喜欢的家居与装饰吧
        </text>
      )}
    </g>
  )
}

function BalconyScene({
  hasAnyPlacement,
  onNavigate
}: {
  hasAnyPlacement: boolean
  onNavigate: (target: DollhouseSceneId) => void
}) {
  return (
    <g>
      <defs>
        <linearGradient id="bal-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#63bcf7" />
          <stop offset="56%" stopColor="#b6e4ff" />
          <stop offset="100%" stopColor="#fff4dd" />
        </linearGradient>
        <linearGradient id="bal-hills" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#94d878" />
          <stop offset="100%" stopColor="#6bb456" />
        </linearGradient>
        <linearGradient id="bal-deck" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e8bf8e" />
          <stop offset="100%" stopColor="#c89662" />
        </linearGradient>
        <linearGradient id="bal-wall" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fff4e6" />
          <stop offset="100%" stopColor="#f2dcc2" />
        </linearGradient>
      </defs>

      {/* Panoramic sunlit sky */}
      <rect x="0" y="0" width="1000" height="430" fill="url(#bal-sky)" />
      <g className="dollhouse-cloud" fill="#ffffff" opacity="0.92">
        <ellipse cx="170" cy="112" rx="76" ry="26" />
        <ellipse cx="222" cy="98" rx="52" ry="26" />
        <ellipse cx="126" cy="108" rx="44" ry="18" />
      </g>
      <g className="dollhouse-cloud slow" fill="#ffffff" opacity="0.86">
        <ellipse cx="525" cy="134" rx="68" ry="22" />
        <ellipse cx="574" cy="122" rx="46" ry="22" />
      </g>

      {/* Distant hills & treetops below the 2F balcony */}
      <path d="M0 326 Q180 264 380 318 Q560 272 790 324 L790 440 L0 440 Z" fill="url(#bal-hills)" opacity="0.72" />
      <g fill="#5fa849" opacity="0.82">
        <circle cx="95" cy="368" r="56" />
        <circle cx="235" cy="374" r="48" />
        <circle cx="430" cy="366" r="54" />
        <circle cx="615" cy="378" r="46" />
      </g>

      {/* Warm striped balcony awning overhead */}
      <g>
        <polygon points="0,0 795,0 742,74 0,74" fill="#fff8f0" stroke="#e4c2a6" strokeWidth="2" />
        {[0, 120, 240, 360, 480, 600].map((sx) => (
          <polygon key={sx} points={`${sx},0 ${sx + 62},0 ${sx + 54},74 ${sx},74`} fill="#f598b4" opacity="0.82" />
        ))}
        <path d="M0 74 Q32 94 64 74 Q96 94 128 74 Q160 94 192 74 Q224 94 256 74 Q288 94 320 74 Q352 94 384 74 Q416 94 448 74 Q480 94 512 74 Q544 94 576 74 Q608 94 640 74 Q672 94 704 74 Q730 90 746 74" fill="#fff8f0" stroke="#e0b2a0" strokeWidth="2" />
      </g>

      {/* Ornate white wrought-iron railing */}
      <g
        className="dollhouse-hotspot"
        role="button"
        tabIndex={0}
        aria-label="点击栏杆俯瞰室外全景"
        onClick={() => onNavigate('exterior')}
        onKeyDown={(event) => handleHotspotKey(event, () => onNavigate('exterior'))}
      >
        <rect x="0" y="330" width="765" height="14" rx="5" fill="#fffdf9" stroke="#c8b9a9" strokeWidth="2.5" />
        <rect x="0" y="438" width="765" height="12" fill="#fffdf9" stroke="#c8b9a9" strokeWidth="2" />
        {Array.from({ length: 16 }, (_, idx) => {
          const rx = 28 + idx * 48
          return (
            <g key={rx}>
              <line x1={rx} y1="344" x2={rx} y2="438" stroke="#fffdf9" strokeWidth="5.5" />
              <line x1={rx} y1="344" x2={rx} y2="438" stroke="#c8b9a9" strokeWidth="1.5" />
              {idx < 15 && (
                <path d={`M${rx + 6} 392 Q${rx + 24} 366 ${rx + 42} 392 Q${rx + 24} 418 ${rx + 6} 392 Z`} fill="none" stroke="#fffdf9" strokeWidth="2.6" opacity="0.88" />
              )}
            </g>
          )
        })}
        <HotspotLabel x={118} y={292} text="看室外" />
      </g>

      {/* Warm wooden balcony deck floor */}
      <polygon points="0,450 765,450 1000,564 1000,667 0,667" fill="url(#bal-deck)" />
      {[484, 522, 566, 616].map((y) => (
        <line key={y} x1="0" y1={y} x2="1000" y2={y} stroke="#9e6d3d" strokeWidth="2" opacity="0.45" />
      ))}
      {[120, 280, 440, 600, 760].map((x) => (
        <line key={x} x1={x} y1="450" x2={x + (x - 420) * 0.35} y2="667" stroke="#9e6d3d" strokeWidth="1.8" opacity="0.35" />
      ))}
      <ellipse cx="430" cy="545" rx="280" ry="62" fill="#fff6d4" opacity="0.22" pointerEvents="none" />

      {/* Right house exterior wall + French glass door back to Indoor 2F */}
      <polygon points="755,64 1000,0 1000,566 755,452" fill="url(#bal-wall)" stroke="#cfb69c" strokeWidth="2.5" />
      <g
        className="dollhouse-hotspot"
        role="button"
        tabIndex={0}
        aria-label="点击右侧玻璃门返回屋内二层"
        onClick={() => onNavigate('indoor-2f')}
        onKeyDown={(event) => handleHotspotKey(event, () => onNavigate('indoor-2f'))}
      >
        <polygon points="792,162 960,118 960,520 792,456" fill="#fffdf9" stroke="#b99776" strokeWidth="5" />
        <polygon points="808,180 870,164 870,456 808,434" fill="#d9f1ff" stroke="#c3a486" strokeWidth="2.5" />
        <polygon points="882,161 944,144 944,486 882,462" fill="#d9f1ff" stroke="#c3a486" strokeWidth="2.5" />
        <line x1="808" y1="308" x2="870" y2="304" stroke="#ffffff" strokeWidth="4" />
        <line x1="882" y1="302" x2="944" y2="298" stroke="#ffffff" strokeWidth="4" />
        <circle cx="876" cy="342" r="5" fill="#dfa948" />
        <HotspotLabel x={872} y={148} text="回二层" />
      </g>

      {!hasAnyPlacement && (
        <text x="440" y="558" textAnchor="middle" fontSize="16" fontWeight="700" fill="#7c4e24" opacity="0.65">
          阳光满满的二层小阳台，快放上花盆、躺椅和小茶几吧
        </text>
      )}
    </g>
  )
}

function GardenScene({
  hasAnyPlacement,
  onNavigate
}: {
  hasAnyPlacement: boolean
  onNavigate: (target: DollhouseSceneId) => void
}) {
  return (
    <g>
      <defs>
        <linearGradient id="gdn-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#69c1f6" />
          <stop offset="58%" stopColor="#bce7ff" />
          <stop offset="100%" stopColor="#eaf8ff" />
        </linearGradient>
        <linearGradient id="gdn-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff5e6" />
          <stop offset="100%" stopColor="#e8d6bf" />
        </linearGradient>
        <linearGradient id="gdn-house-wall" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fddcc6" />
          <stop offset="100%" stopColor="#f3c6a8" />
        </linearGradient>
        <linearGradient id="gdn-roof" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e38d53" />
          <stop offset="100%" stopColor="#bd6534" />
        </linearGradient>
        <linearGradient id="gdn-lawn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8ed354" />
          <stop offset="48%" stopColor="#77be43" />
          <stop offset="100%" stopColor="#5ea732" />
        </linearGradient>
        <linearGradient id="gdn-lawn-sun" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#b5ea75" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#77be43" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="1000" height="275" fill="url(#gdn-sky)" />
      <g className="dollhouse-cloud" fill="#ffffff" opacity="0.92">
        <ellipse cx="190" cy="82" rx="68" ry="24" />
        <ellipse cx="235" cy="70" rx="48" ry="26" />
        <ellipse cx="145" cy="78" rx="42" ry="18" />
      </g>
      <g className="dollhouse-cloud slow" fill="#ffffff" opacity="0.85">
        <ellipse cx="560" cy="64" rx="58" ry="20" />
        <ellipse cx="600" cy="54" rx="42" ry="22" />
      </g>

      <rect x="0" y="218" width="840" height="118" fill="url(#gdn-wall)" stroke="#c7b095" strokeWidth="2.5" />
      <rect x="0" y="210" width="842" height="14" fill="#f7ebd8" stroke="#c3ab8e" strokeWidth="2" />
      <rect x="0" y="224" width="840" height="12" fill="#d4be9f" opacity="0.45" />
      <g fill="#cfc2b0" stroke="#998b79" strokeWidth="1.8">
        {[0, 62, 124, 186, 248, 310, 372, 434, 496, 558, 620, 682, 744, 800].map((sx) => (
          <rect key={sx} x={sx} y="308" width="60" height="28" rx="4" />
        ))}
      </g>

      <rect x="0" y="334" width="1000" height="333" fill="url(#gdn-lawn)" />
      <ellipse cx="420" cy="485" rx="370" ry="110" fill="url(#gdn-lawn-sun)" />
      <rect x="0" y="334" width="840" height="22" fill="#3f7c1f" opacity="0.22" />
      <polygon points="818,334 1000,334 1000,455 770,400" fill="#3b731d" opacity="0.22" />

      <g
        className="dollhouse-hotspot"
        role="button"
        tabIndex={0}
        aria-label="点击拱门返回室外全景"
        onClick={() => onNavigate('exterior')}
        onKeyDown={(event) => handleHotspotKey(event, () => onNavigate('exterior'))}
      >
        <path d="M36 336 L36 248 A68 68 0 0 1 172 248 L172 336 Z" fill="#bce7ff" stroke="#9d8d78" strokeWidth="16" />
        <path d="M44 336 L44 252 A60 60 0 0 1 164 252 L164 336 Z" fill="#9fd966" opacity="0.35" />
        <path d="M52 336 L52 260 Q72 238 92 252 L92 332 Z" fill="#b87643" stroke="#7b4923" strokeWidth="2.5" />
        <circle cx="84" cy="296" r="3.5" fill="#4f331c" />
        <HotspotLabel x={112} y={174} text="回室外" />
      </g>

      <g
        className="dollhouse-hotspot"
        role="button"
        tabIndex={0}
        aria-label="点击花园门进入屋内一层"
        onClick={() => onNavigate('indoor-1f')}
        onKeyDown={(event) => handleHotspotKey(event, () => onNavigate('indoor-1f'))}
      >
        <polygon points="815,126 945,58 1000,88 1000,132 815,132" fill="url(#gdn-roof)" stroke="#8e4a23" strokeWidth="2.5" />
        <rect x="832" y="132" width="168" height="236" fill="url(#gdn-house-wall)" stroke="#c7a58b" strokeWidth="2.5" />
        <rect x="826" y="352" width="174" height="18" fill="#e5d5c1" stroke="#bfa992" strokeWidth="2" />
        <rect x="874" y="182" width="84" height="170" rx="5" fill="#fffaf3" stroke="#9e7453" strokeWidth="4" />
        <rect x="884" y="192" width="64" height="122" fill="#d9f0ff" stroke="#b5947a" strokeWidth="2" />
        <line x1="916" y1="192" x2="916" y2="314" stroke="#b5947a" strokeWidth="2.5" />
        <line x1="884" y1="252" x2="948" y2="252" stroke="#b5947a" strokeWidth="2.5" />
        <circle cx="944" cy="272" r="4.5" fill="#d9a844" />
        <polygon points="852,368 978,368 994,386 838,386" fill="#dfd2c0" stroke="#a69580" strokeWidth="2" />
        <HotspotLabel x={895} y={168} text="进一层" />
      </g>

      {!hasAnyPlacement && (
        <text x="485" y="505" textAnchor="middle" fontSize="16" fontWeight="700" fill="#275c15" opacity="0.52">
          空旷的阳光庭院，正等待你种满花草树木和游乐设施
        </text>
      )}
    </g>
  )
}

export default function DollhouseScene({
  sceneId,
  weatherMode,
  unlockedSlotIds,
  placements,
  previewItem,
  showSlots,
  selectedSlotId,
  selectedPlacementId,
  onNavigate,
  onSelectSlot,
  onSelectPlacement,
  onMovePlacement
}: DollhouseSceneProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const dragRef = useRef<ActiveDrag | null>(null)
  const rafRef = useRef<number | null>(null)
  const onMoveRef = useRef(onMovePlacement)
  onMoveRef.current = onMovePlacement

  const [dragPos, setDragPos] = useState<{ slotId: string; x: number; y: number }>()

  // Strict per-scene isolation: ONLY render items belonging to this exact sceneId!
  const scenePlacements = placements.filter((p) => p.sceneId === sceneId)
  const sceneSlots = getSceneSlots(sceneId)
  const isNight = weatherMode === 'starry'

  const transformPoint = (clientX: number, clientY: number, inverseCtm: DOMMatrix | null) => {
    const svg = svgRef.current
    if (!svg) return { x: 500, y: 450 }
    const inv = inverseCtm ?? svg.getScreenCTM()?.inverse()
    if (!inv) return { x: 500, y: 450 }
    const pt = svg.createSVGPoint()
    pt.x = clientX
    pt.y = clientY
    const res = pt.matrixTransform(inv)
    return {
      x: Math.min(940, Math.max(60, res.x)),
      y: Math.min(620, Math.max(70, res.y))
    }
  }

  // iPadOS Safari fix: block native scroll/rubber-band on active touch drag
  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return
    const preventScrollWhileDragging = (event: TouchEvent) => {
      if (dragRef.current) {
        event.preventDefault()
      }
    }
    svg.addEventListener('touchmove', preventScrollWhileDragging, { passive: false })
    return () => {
      svg.removeEventListener('touchmove', preventScrollWhileDragging)
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current)
    }
  }, [])

  // Reset active drag cleanly if user switches scene mid-drag
  useEffect(() => {
    dragRef.current = null
    setDragPos(undefined)
  }, [sceneId])

  const finishDrag = (pointerId?: number) => {
    const active = dragRef.current
    if (!active) return
    if (pointerId !== undefined && active.pointerId !== pointerId) return

    dragRef.current = null
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current)
      rafRef.current = null
    }
    const svg = svgRef.current
    if (svg && svg.hasPointerCapture(active.pointerId)) {
      try {
        svg.releasePointerCapture(active.pointerId)
      } catch {
        // Ignore if pointer already released by Safari
      }
    }
    setDragPos(undefined)
    if (active.moved) {
      onMoveRef.current(active.slotId, Math.round(active.x), Math.round(active.y))
    }
  }

  const startDrag = (event: PointerEvent<SVGGElement>, placement: DollhousePlacement, curX: number, curY: number) => {
    event.stopPropagation()
    event.preventDefault()
    const svg = svgRef.current
    const inverseCtm = svg?.getScreenCTM()?.inverse() ?? null
    if (svg) {
      try {
        svg.setPointerCapture(event.pointerId)
      } catch {
        // Fallback still works via SVG + window listeners
      }
    }
    const pt = transformPoint(event.clientX, event.clientY, inverseCtm)
    onSelectPlacement(placement)
    dragRef.current = {
      slotId: placement.slotId,
      pointerId: event.pointerId,
      inverseCtm,
      offsetX: curX - pt.x,
      offsetY: curY - pt.y,
      startX: curX,
      startY: curY,
      x: curX,
      y: curY,
      moved: false
    }
    setDragPos({ slotId: placement.slotId, x: curX, y: curY })
  }

  const handleSvgPointerMove = (event: PointerEvent<SVGSVGElement>) => {
    const active = dragRef.current
    if (!active || active.pointerId !== event.pointerId) return
    event.stopPropagation()
    event.preventDefault()

    const pt = transformPoint(event.clientX, event.clientY, active.inverseCtm)
    const nx = Math.min(940, Math.max(60, pt.x + active.offsetX))
    const ny = Math.min(620, Math.max(70, pt.y + active.offsetY))
    active.x = nx
    active.y = ny
    if (!active.moved && Math.hypot(nx - active.startX, ny - active.startY) > 3) {
      active.moved = true
    }

    if (rafRef.current === null) {
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null
        const latest = dragRef.current
        if (latest) {
          setDragPos({ slotId: latest.slotId, x: latest.x, y: latest.y })
        }
      })
    }
  }

  const handleSvgPointerUp = (event: PointerEvent<SVGSVGElement>) => {
    if (!dragRef.current || dragRef.current.pointerId !== event.pointerId) return
    event.stopPropagation()
    finishDrag(event.pointerId)
  }

  // Sort placed items by Y so foreground overlaps background, keeping actively
  // dragged item stably on top so iPad Safari never loses touch tracking mid-drag.
  const activeDragSlotId = dragPos?.slotId
  const sortedPlacements = [...scenePlacements]
    .map((placement) => {
      const slot = dollhouseSlotById(placement.slotId)
      const item = dollhouseItemById(placement.itemId)
      const isDragging = activeDragSlotId === placement.slotId
      const x = isDragging && dragPos ? dragPos.x : (placement.x ?? slot?.x ?? 500)
      const y = isDragging && dragPos ? dragPos.y : (placement.y ?? slot?.y ?? 460)
      const scale = placement.scale ?? 1
      return { placement, slot, item, x, y, scale, isDragging }
    })
    .filter((entry): entry is NonNullable<typeof entry> & { item: DollhouseItem } => Boolean(entry.item))
    .sort((a, b) => {
      if (a.isDragging) return 1
      if (b.isDragging) return -1
      const aFlat = a.item.mountType === 'rug' || a.item.mountType === 'path' ? -1000 : a.y
      const bFlat = b.item.mountType === 'rug' || b.item.mountType === 'path' ? -1000 : b.y
      return aFlat - bFlat
    })

  return (
    <div className="dollhouse-stage" data-scene={sceneId} data-weather={weatherMode}>
      <svg
        ref={svgRef}
        className="dollhouse-svg"
        viewBox="0 0 1000 667"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label={`玩具屋场景：${sceneId}`}
        onPointerMove={handleSvgPointerMove}
        onPointerUp={handleSvgPointerUp}
        onPointerCancel={handleSvgPointerUp}
        onLostPointerCapture={() => finishDrag()}
      >
        <defs>
          <linearGradient id="dh-sunset-tint" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff8c5a" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#ffba6b" stopOpacity="0.16" />
          </linearGradient>
        </defs>

        {sceneId === 'exterior' ? (
          <ExteriorScene onNavigate={onNavigate} />
        ) : sceneId === 'indoor-1f' ? (
          <Indoor1FScene onNavigate={onNavigate} />
        ) : sceneId === 'indoor-2f' ? (
          <Indoor2FScene onNavigate={onNavigate} />
        ) : sceneId === 'bathroom' ? (
          <BathroomScene hasAnyPlacement={scenePlacements.length > 0} onNavigate={onNavigate} />
        ) : sceneId === 'balcony' ? (
          <BalconyScene hasAnyPlacement={scenePlacements.length > 0} onNavigate={onNavigate} />
        ) : (
          <GardenScene hasAnyPlacement={scenePlacements.length > 0} onNavigate={onNavigate} />
        )}

        {/* Placed items on THIS scene only — smooth touch drag to move, click to resize */}
        <g className="dollhouse-placed-layer">
          {sortedPlacements.map(({ placement, slot, item, x, y, scale, isDragging }) => {
            const size = defaultBaseSize(item, slot) * scale
            const selected = placement.slotId === selectedPlacementId
            return (
              <g
                key={placement.slotId}
                className={`dollhouse-placed-item ${selected ? 'selected' : ''} ${isDragging ? 'dragging' : ''}`}
                role="button"
                tabIndex={0}
                aria-label={`${item.name}，按住可拖动移动位置`}
                onPointerDown={(event) => startDrag(event, placement, x, y)}
                onKeyDown={(event) => handleHotspotKey(event, () => onSelectPlacement(placement))}
              >
                {/* Generous invisible finger hit-box so thin furniture grabs easily on iPad */}
                <rect
                  x={x - size / 2}
                  y={y - size / 2}
                  width={size}
                  height={size}
                  rx={14}
                  fill="transparent"
                  pointerEvents="all"
                />
                {selected && (
                  <rect
                    x={x - size / 2 - 4}
                    y={y - size / 2 - 4}
                    width={size + 8}
                    height={size + 8}
                    rx={14}
                    fill="rgba(255, 255, 255, 0.14)"
                    stroke="#b83271"
                    strokeWidth={2.5}
                    strokeDasharray="6 4"
                    pointerEvents="none"
                  />
                )}
                <svg
                  x={x - size / 2}
                  y={y - size / 2}
                  width={size}
                  height={size}
                  viewBox="0 0 160 160"
                  overflow="visible"
                  pointerEvents="none"
                >
                  <DollhouseItemSvgContent item={item} isNight={isNight} inScene />
                </svg>
                {selected && (
                  <g transform={`translate(${x}, ${y - size / 2 - 14})`} pointerEvents="none">
                    <rect x="-54" y="-12" width="108" height="24" rx="12" fill="#b83271" />
                    <text x="0" y="4" textAnchor="middle" fontSize="11" fontWeight="800" fill="#ffffff">
                      按住拖动 · {Math.round(scale * 100)}%
                    </text>
                  </g>
                )}
              </g>
            )
          })}

          {/* 5-second Preview Item (center of current scene) */}
          {previewItem && previewItem.released && (
            <g className="dollhouse-placed-item is-preview" pointerEvents="none">
              <svg
                x={500 - defaultBaseSize(previewItem) / 2}
                y={(previewItem.mountType === 'ceil' ? 170 : 470) - defaultBaseSize(previewItem) / 2}
                width={defaultBaseSize(previewItem)}
                height={defaultBaseSize(previewItem)}
                viewBox="0 0 160 160"
                overflow="visible"
              >
                <DollhouseItemSvgContent item={previewItem} isNight={isNight} inScene />
              </svg>
              <g transform={`translate(500, ${(previewItem.mountType === 'ceil' ? 170 : 470) - defaultBaseSize(previewItem) / 2 - 12})`}>
                <rect x="-44" y="-13" width="88" height="24" rx="12" fill="#b83271" />
                <text x="0" y="3" textAnchor="middle" fontSize="11" fontWeight="800" fill="#ffffff">预览中</text>
              </g>
            </g>
          )}
        </g>

        <WeatherOverlay weatherMode={weatherMode} />

        {showSlots && (
          <g className="dollhouse-slots-layer" aria-label="可解锁扩展槽位">
            {sceneSlots.map((slot) => {
              const unlocked = unlockedSlotIds.has(slot.id)
              const selected = slot.id === selectedSlotId
              const rx = Math.min(14, slot.h / 2)
              return (
                <g
                  key={slot.id}
                  className={`dollhouse-slot-marker ${unlocked ? 'unlocked' : 'locked'} ${selected ? 'selected' : ''}`}
                  role="button"
                  tabIndex={0}
                  aria-label={`${slot.label}（${unlocked ? '已解锁参考位' : '未解锁'}）`}
                  onClick={() => onSelectSlot(slot)}
                  onKeyDown={(event) => handleHotspotKey(event, () => onSelectSlot(slot))}
                >
                  <rect
                    x={slot.x - slot.w / 2}
                    y={slot.y - slot.h / 2}
                    width={slot.w}
                    height={slot.h}
                    rx={rx}
                    fill={unlocked ? 'rgba(255, 255, 255, 0.45)' : 'rgba(255, 248, 232, 0.72)'}
                    stroke={selected ? '#b83271' : unlocked ? '#2f8c5b' : '#b78a3a'}
                    strokeWidth={selected ? 3 : 2}
                    strokeDasharray="6 5"
                  />
                  <text x={slot.x} y={slot.y + 5} textAnchor="middle" fontSize={12} fontWeight={700} fill={unlocked ? '#1a5234' : '#745114'}>
                    {unlocked ? `+ ${slot.label}` : `🔒 ${slot.label}`}
                  </text>
                </g>
              )
            })}
          </g>
        )}
      </svg>
    </div>
  )
}
