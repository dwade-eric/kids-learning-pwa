import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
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
        aria-label="点击二层阳台进入屋内二层"
        onClick={() => onNavigate('indoor-2f')}
        onKeyDown={(event) => handleHotspotKey(event, () => onNavigate('indoor-2f'))}
      >
        <rect className="dollhouse-hotspot-zone" x="596" y="176" width="186" height="152" rx="10" />
        <HotspotLabel x={689} y={162} text="进二层" />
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
        aria-label="点击左侧阳台门回到室外全景"
        onClick={() => onNavigate('exterior')}
        onKeyDown={(event) => handleHotspotKey(event, () => onNavigate('exterior'))}
      >
        <polygon className="dollhouse-hotspot-zone" points="86,128 260,202 260,510 86,588" />
        <HotspotLabel x={174} y={178} text="去室外" />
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
  const [dragState, setDragState] = useState<{
    slotId: string
    x: number
    y: number
    offsetX: number
    offsetY: number
    moved: boolean
  }>()

  // Strict per-scene isolation: ONLY render items belonging to this exact sceneId!
  const scenePlacements = placements.filter((p) => p.sceneId === sceneId)
  const sceneSlots = getSceneSlots(sceneId)
  const isNight = weatherMode === 'starry'

  const clientToSvg = (clientX: number, clientY: number) => {
    const svg = svgRef.current
    if (!svg) return { x: 500, y: 450 }
    const ctm = svg.getScreenCTM()
    if (!ctm) return { x: 500, y: 450 }
    const pt = svg.createSVGPoint()
    pt.x = clientX
    pt.y = clientY
    const res = pt.matrixTransform(ctm.inverse())
    return {
      x: Math.min(940, Math.max(60, res.x)),
      y: Math.min(620, Math.max(70, res.y))
    }
  }

  const startDrag = (event: PointerEvent<SVGGElement>, placement: DollhousePlacement, curX: number, curY: number) => {
    event.stopPropagation()
    event.currentTarget.setPointerCapture(event.pointerId)
    const pt = clientToSvg(event.clientX, event.clientY)
    onSelectPlacement(placement)
    setDragState({
      slotId: placement.slotId,
      x: curX,
      y: curY,
      offsetX: curX - pt.x,
      offsetY: curY - pt.y,
      moved: false
    })
  }

  const onDragMove = (event: PointerEvent<SVGGElement>) => {
    if (!dragState) return
    event.stopPropagation()
    const pt = clientToSvg(event.clientX, event.clientY)
    const nx = Math.min(940, Math.max(60, pt.x + dragState.offsetX))
    const ny = Math.min(620, Math.max(70, pt.y + dragState.offsetY))
    const moved = dragState.moved || Math.hypot(nx - dragState.x, ny - dragState.y) > 3
    setDragState({ ...dragState, x: nx, y: ny, moved })
  }

  const endDrag = (event: PointerEvent<SVGGElement>) => {
    if (!dragState) return
    event.stopPropagation()
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    const finalState = dragState
    setDragState(undefined)
    if (finalState.moved) {
      onMovePlacement(finalState.slotId, Math.round(finalState.x), Math.round(finalState.y))
    }
  }

  // Sort placed items by Y so foreground items naturally overlap background items
  const sortedPlacements = [...scenePlacements]
    .map((placement) => {
      const slot = dollhouseSlotById(placement.slotId)
      const item = dollhouseItemById(placement.itemId)
      const x = dragState?.slotId === placement.slotId ? dragState.x : (placement.x ?? slot?.x ?? 500)
      const y = dragState?.slotId === placement.slotId ? dragState.y : (placement.y ?? slot?.y ?? 460)
      const scale = placement.scale ?? 1
      return { placement, slot, item, x, y, scale }
    })
    .filter((entry): entry is NonNullable<typeof entry> & { item: DollhouseItem } => Boolean(entry.item))
    .sort((a, b) => {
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
        ) : (
          <GardenScene hasAnyPlacement={scenePlacements.length > 0} onNavigate={onNavigate} />
        )}

        {/* Placed items on THIS scene only — long-press/drag to move, click to resize */}
        <g className="dollhouse-placed-layer">
          {sortedPlacements.map(({ placement, slot, item, x, y, scale }) => {
            const size = defaultBaseSize(item, slot) * scale
            const selected = placement.slotId === selectedPlacementId
            const dragging = dragState?.slotId === placement.slotId
            return (
              <g
                key={placement.slotId}
                className={`dollhouse-placed-item ${selected ? 'selected' : ''} ${dragging ? 'dragging' : ''}`}
                role="button"
                tabIndex={0}
                aria-label={`${item.name}，按住可拖动移动位置`}
                onPointerDown={(event) => startDrag(event, placement, x, y)}
                onPointerMove={onDragMove}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
                onKeyDown={(event) => handleHotspotKey(event, () => onSelectPlacement(placement))}
              >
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
                  />
                )}
                <svg x={x - size / 2} y={y - size / 2} width={size} height={size} viewBox="0 0 160 160" overflow="visible">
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
