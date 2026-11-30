import { useId, type CSSProperties, type ReactNode } from 'react'

type HatDesign =
  | 'aqua-plume'
  | 'boater'
  | 'cloche-bow'
  | 'cloche-band'
  | 'garden'
  | 'garden-bow'
  | 'woven'

export type HatReferenceFamily = 'woven' | 'cloche' | 'aqua-plume' | 'garden' | 'boater'

type HatConfig = {
  family: HatReferenceFamily
  design: HatDesign
  luxury: number
  base: string
  light: string
  deep: string
  band: string
  accent: string
}

export const HAT_ARTWORK: Record<string, HatConfig> = {
  'hat-sun':      { family: 'woven',      design: 'woven',        luxury: 1,  base: '#b68142', light: '#d6af72', deep: '#704a28', band: '#263d82', accent: '#62a9f2' },
  'hat-berry':    { family: 'cloche',     design: 'cloche-bow',   luxury: 2,  base: '#d10b3d', light: '#ef345b', deep: '#9c082e', band: '#293a92', accent: '#3f4db0' },
  'hat-sky':      { family: 'aqua-plume', design: 'aqua-plume',   luxury: 3,  base: '#74d5e2', light: '#c5f2f1', deep: '#36a5b8', band: '#54c6d4', accent: '#258da2' },
  'hat-mint':     { family: 'garden',     design: 'garden',       luxury: 4,  base: '#f1e4aa', light: '#fff5c9', deep: '#cdb36b', band: '#2c6397', accent: '#e87da6' },
  'hat-lavender': { family: 'boater',     design: 'boater',       luxury: 5,  base: '#eff1e9', light: '#ffffff', deep: '#c8cfcb', band: '#ef504d', accent: '#f2675d' },
  'hat-rose':     { family: 'boater',     design: 'boater',       luxury: 6,  base: '#eceee8', light: '#ffffff', deep: '#c4cbc7', band: '#e84243', accent: '#f26058' },
  'hat-navy':     { family: 'garden',     design: 'garden-bow',   luxury: 7,  base: '#f0dfa4', light: '#fff3c1', deep: '#c5aa61', band: '#285e94', accent: '#e678a5' },
  'hat-ice':      { family: 'aqua-plume', design: 'aqua-plume',   luxury: 8,  base: '#86dce5', light: '#d8f7f4', deep: '#4aacbb', band: '#46b9c8', accent: '#2b91a5' },
  'hat-rainbow':  { family: 'cloche',     design: 'cloche-band',  luxury: 9,  base: '#cf0b3b', light: '#eb2e57', deep: '#98072d', band: '#293a91', accent: '#3748a8' },
  'hat-dragon':   { family: 'woven',      design: 'woven',        luxury: 10, base: '#aa763b', light: '#d2aa6d', deep: '#684528', band: '#273c7e', accent: '#7bb5f3' }
}

export const HAT_ARTWORK_IDS = Object.freeze(Object.keys(HAT_ARTWORK))

export const HAT_SCENE_PLACEMENTS: Record<string, { top: string; left: string; width: string; rotate?: string }> = {
  'hat-sun':      { top: '5.5%', left: '50%', width: '36%' },
  'hat-berry':    { top: '7%', left: '50%', width: '32%' },
  'hat-sky':      { top: '6%', left: '50%', width: '35%' },
  'hat-mint':     { top: '6%', left: '50%', width: '36%' },
  'hat-lavender': { top: '6%', left: '50%', width: '35%' },
  'hat-rose':     { top: '6%', left: '50%', width: '35%' },
  'hat-navy':     { top: '6%', left: '50%', width: '36%' },
  'hat-ice':      { top: '6%', left: '50%', width: '35%' },
  'hat-rainbow':  { top: '7%', left: '50%', width: '32%' },
  'hat-dragon':   { top: '5.5%', left: '50%', width: '36%' }
}

function Feather({ x, rotate = 0, pale = '#fff9e9' }: { x: number; rotate?: number; pale?: string }) {
  return (
    <g transform={`translate(${x} 8) rotate(${rotate} 18 43)`}>
      <path d="M18 86C2 66 0 26 21 1c13 28 12 60-3 85Z" fill={pale} stroke="#c9bcae" strokeWidth="2" />
      <path d="M18 82C17 59 18 33 21 7" fill="none" stroke="#bdaea0" strokeWidth="1.8" strokeLinecap="round" />
      <path d="m18 60-10-9m11-2 11-12M18 38 9 31m11-3 9-10M18 70l10-9" fill="none" stroke="#d6cbc0" strokeWidth="1.5" strokeLinecap="round" />
    </g>
  )
}

function Jewel({ x, y, color, scale = 1 }: { x: number; y: number; color: string; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M0-9 8-3 6 7 0 12-7 7-9-3Z" fill={color} stroke="#28407d" strokeWidth="1.4" />
      <path d="M-5-3 0-7 4-3 0 5Z" fill="#fff" opacity=".72" />
      <path d="M-7 7 0 12 6 7" fill="none" stroke="#183b70" strokeWidth="1.2" opacity=".75" />
    </g>
  )
}

function LuxuryFeather({ x, y, rotate, color }: { x: number; y: number; rotate: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <path d="M0 55C-12 38-11 14 7 0c8 22 6 42-7 55Z" fill={color} stroke="#42658c" strokeWidth="1.5" />
      <path d="M0 53C1 34 3 17 7 3M1 35l-8-7m9-3 9-9M1 44l8-7" fill="none" stroke="#fff" strokeWidth="1.2" opacity=".72" />
    </g>
  )
}

function HatLuxuryDecor({ config }: { config: HatConfig }) {
  if (config.luxury < 5) return null

  const gemCount = Math.min(4, config.luxury - 4)
  const gemColor = config.luxury >= 9 ? '#8de8ff' : config.luxury >= 7 ? '#7ea8ff' : config.accent
  const gemXs = Array.from({ length: gemCount }, (_, index) => 146 + index * 15)

  return (
    <g className={`hat-luxury-decor luxury-level-${config.luxury}`}>
      {config.luxury >= 7 && <LuxuryFeather x={174} y={26} rotate={16} color="#eefaff" />}
      {config.luxury >= 9 && <LuxuryFeather x={192} y={31} rotate={29} color="#9fe8f2" />}
      {config.luxury >= 10 && <LuxuryFeather x={156} y={24} rotate={-8} color="#f9f1d8" />}
      <path d="M137 94c20 8 45 9 66 3" fill="none" stroke="#fff4c8" strokeWidth="1.8" opacity=".82" />
      {gemXs.map((x, index) => <Jewel key={x} x={x} y={95 + (index % 2) * 2} color={gemColor} scale={index === gemCount - 1 ? 0.72 : 0.58} />)}
      {config.luxury >= 6 && (
        <g fill="#fff9df" stroke="#c7b98f" strokeWidth=".8">
          <circle cx="132" cy="94" r="3" /><circle cx="139" cy="96" r="2.6" />
        </g>
      )}
      {config.luxury >= 8 && <Jewel x={205} y={111} color="#f4ca55" scale={0.5} />}
    </g>
  )
}

function Bow({ x, y, color, large = false }: { x: number; y: number; color: string; large?: boolean }) {
  const scale = large ? 1.18 : 1
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M0 4C-18-9-32-4-31 8c1 12 18 14 32 6Z" fill={color} stroke="#24347d" strokeWidth="1.5" />
      <path d="M8 4C25-9 40-4 38 9 36 20 21 19 7 14Z" fill={color} stroke="#24347d" strokeWidth="1.5" />
      <path d="m2 14-13 30 18-9 7 15 7-35Z" fill={color} stroke="#24347d" strokeWidth="1.5" />
      <path d="M-3 4C1 0 9 1 12 7c2 6-2 12-8 12-7 0-11-8-7-15Z" fill="#34449f" stroke="#24347d" strokeWidth="1.5" />
      <path d="M-25 4c8 2 15 5 22 10m37-9C24 7 18 11 11 15" fill="none" stroke="#5262bb" strokeWidth="2" strokeLinecap="round" />
    </g>
  )
}

function Daisy({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <ellipse key={angle} cx="0" cy="-10" rx="7" ry="11" fill="#fff5dc" stroke="#eddcc5" strokeWidth="1" transform={`rotate(${angle})`} />
      ))}
      <circle r="6" fill="#f3b25d" stroke="#d89446" strokeWidth="1" />
    </g>
  )
}

function Rose({ x, y, color, scale = 1 }: { x: number; y: number; color: string; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <circle r="13" fill={color} stroke="#a84875" strokeWidth="1.2" />
      <path d="M-9 1C-6-10 8-11 9-2 10 7-3 10-7 4 0 5 5 2 4-2 3-6-4-5-5 0" fill="none" stroke="#ffd2df" strokeWidth="2.2" strokeLinecap="round" />
    </g>
  )
}

function FlowerCluster({ accent }: { accent: string }) {
  return (
    <g>
      <path d="M139 89c10-23 28-26 39-13-16 0-27 5-39 13Zm18 6c17-18 37-14 40 1-14-6-27-5-40-1Zm-4-8c-1-22 12-33 25-29-10 8-17 17-25 29Z" fill="#4f9a74" stroke="#34745a" strokeWidth="1.4" />
      <Rose x={143} y={90} color="#e34e86" scale={0.9} />
      <Rose x={163} y={84} color="#f08cb3" scale={0.78} />
      <Rose x={181} y={94} color={accent} scale={0.72} />
      <Daisy x={193} y={78} scale={0.62} />
    </g>
  )
}

function WideBrim({ fill, stroke }: { fill: string; stroke: string }) {
  return <path d="M13 111C28 89 62 84 111 87c54 3 92 10 116 30-24 21-65 25-113 21-48-4-84-10-101-27Z" fill={fill} stroke={stroke} strokeWidth="2.5" />
}

function AquaPlume({ config, ids, pearl = false }: { config: HatConfig; ids: Record<string, string>; pearl?: boolean }) {
  return (
    <g>
      <Feather x={74} rotate={-16} pale={pearl ? '#fffdf5' : '#fff8e9'} />
      <Feather x={102} rotate={17} pale={pearl ? '#f7f0e8' : '#fffdf3'} />
      <WideBrim fill={`url(#${ids.base})`} stroke={config.deep} />
      <path d="M54 101C55 65 74 43 113 42 153 42 177 64 180 105c-39 12-84 12-126-4Z" fill={`url(#${ids.base})`} stroke={config.deep} strokeWidth="2.5" />
      <path d="M57 93c37 11 82 10 121-1l2 17c-39 12-86 13-127 0Z" fill={`url(#${ids.band})`} stroke={config.deep} strokeWidth="1.5" />
      <path d="M25 108c40 14 133 18 189 4" fill="none" stroke="#efffef" strokeWidth="3" opacity=".88" />
      <Bow x={112} y={91} color={config.band} large />
      {pearl && <path d="M31 111c34 13 130 20 181 3" fill="none" stroke="#fff8d4" strokeWidth="2.5" strokeDasharray="1 7" strokeLinecap="round" />}
    </g>
  )
}

function Boater({ config, ids }: { config: HatConfig; ids: Record<string, string> }) {
  return (
    <g>
      <path d="M21 112c29-17 62-22 100-20 45 1 78 9 99 27-26 17-61 21-104 18-44-3-78-11-95-25Z" fill={`url(#${ids.base})`} stroke={config.deep} strokeWidth="2.5" />
      <path d="M57 99 63 42c31-11 73-10 106 2l10 59c-35 14-87 13-122-4Z" fill={`url(#${ids.base})`} stroke={config.deep} strokeWidth="2.5" />
      <ellipse cx="116" cy="43" rx="53" ry="14" fill={config.light} stroke={config.deep} strokeWidth="2" />
      <path d="M58 83c36 12 84 12 117 0l4 20c-34 12-88 13-123-3Z" fill={`url(#${ids.band})`} stroke="#b73538" strokeWidth="1.5" />
      <path d="M70 49c27-7 66-7 91 1" fill="none" stroke="#fff" strokeWidth="3" opacity=".6" />
      <path d="M30 111c46 15 135 17 181 5" fill="none" stroke="#fff" strokeWidth="2.5" opacity=".65" />
    </g>
  )
}

function Cloche({ config, ids, decoration }: { config: HatConfig; ids: Record<string, string>; decoration: 'bow' | 'band' }) {
  return (
    <g>
      <path d="M49 113c9-9 14-23 15-42 2-39 23-59 57-59 37 0 60 21 62 60 1 18 5 31 13 42-35 23-112 23-147-1Z" fill={`url(#${ids.base})`} stroke={config.deep} strokeWidth="2.8" />
      <path d="M53 103c38 15 101 15 138-1l6 13c-39 24-112 24-149-1Z" fill="#d80d38" opacity=".34" />
      <path d="M62 78c37 13 86 13 122 0l5 17c-39 14-92 14-132 0Z" fill={`url(#${ids.band})`} stroke="#25357e" strokeWidth="1.5" />
      <path d="M80 27c17-12 49-14 71 0" fill="none" stroke="#ff8890" strokeWidth="5" strokeLinecap="round" opacity=".45" />
      {decoration === 'bow' && <Bow x={69} y={80} color={config.band} />}
      {decoration === 'band' && <path d="M70 86c33 8 74 8 107-1" fill="none" stroke="#5260b8" strokeWidth="2.2" opacity=".8" />}
    </g>
  )
}

function Garden({ config, ids, rearBow = false }: { config: HatConfig; ids: Record<string, string>; rearBow?: boolean }) {
  return (
    <g>
      {rearBow && <Bow x={176} y={68} color="#4ab8c2" />}
      <WideBrim fill={`url(#${ids.straw})`} stroke={config.deep} />
      <path d="M54 101C58 62 82 42 119 43 157 44 178 65 183 105c-40 11-88 10-129-4Z" fill={`url(#${ids.straw})`} stroke={config.deep} strokeWidth="2.5" />
      <path d="M57 89c36 12 86 13 122 1l3 17c-38 12-88 12-128-3Z" fill={`url(#${ids.band})`} stroke="#244e7b" strokeWidth="1.5" />
      <path d="M28 111c43 14 137 17 187 4" fill="none" stroke="#fff7c7" strokeWidth="3" opacity=".72" />
      <FlowerCluster accent={config.accent} />
    </g>
  )
}

function Woven({ config, ids, secondFlower = false }: { config: HatConfig; ids: Record<string, string>; secondFlower?: boolean }) {
  return (
    <g>
      <path d="M5 112c25-30 68-37 116-31 55 7 91 21 114 47-35 21-91 21-145 11-44-8-72-16-85-27Z" fill={`url(#${ids.straw})`} stroke={config.deep} strokeWidth="2.7" />
      <path d="M53 98c1-36 22-58 59-58 38 0 62 24 66 69-39 7-86 4-125-11Z" fill={`url(#${ids.straw})`} stroke={config.deep} strokeWidth="2.5" />
      <path d="M54 84c37 12 83 16 121 11l4 18c-41 7-88 2-128-13Z" fill={`url(#${ids.band})`} stroke="#1f2f6c" strokeWidth="1.7" />
      <path d="M18 111c48 17 139 30 202 17" fill="none" stroke="#e6c590" strokeWidth="2.5" opacity=".7" />
      <g transform="translate(55 93)">
        <path d="M-2 9c-14-13-11-26 1-27 11-1 16 9 11 22 10-10 24-6 23 6-1 12-16 16-29 7-8 12-23 11-27 0-4-11 7-19 21-13Z" fill={config.accent} stroke="#315caa" strokeWidth="1.5" />
        <circle cx="4" cy="8" r="5" fill="#f5d676" />
      </g>
      {secondFlower && <Daisy x={83} y={105} scale={0.52} />}
    </g>
  )
}

function renderHat(config: HatConfig, ids: Record<string, string>): ReactNode {
  switch (config.design) {
    case 'aqua-plume': return <AquaPlume config={config} ids={ids} pearl={config.light === '#d8f7f4'} />
    case 'boater': return <Boater config={config} ids={ids} />
    case 'cloche-bow': return <Cloche config={config} ids={ids} decoration="bow" />
    case 'cloche-band': return <Cloche config={config} ids={ids} decoration="band" />
    case 'garden': return <Garden config={config} ids={ids} />
    case 'garden-bow': return <Garden config={config} ids={ids} rearBow />
    case 'woven': return <Woven config={config} ids={ids} secondFlower={config.base === '#aa763b'} />
  }
}

export default function HatGraphic({ itemId, className = '', style }: { itemId: string; className?: string; style?: CSSProperties }) {
  const prefix = `hat-${useId().replace(/:/g, '')}`
  const config = HAT_ARTWORK[itemId] ?? HAT_ARTWORK['hat-sun']
  const bandDeep = config.family === 'boater'
    ? '#b93238'
    : config.family === 'aqua-plume' ? config.deep : '#1f2e70'
  const ids = {
    base: `${prefix}-base`,
    band: `${prefix}-band`,
    straw: `${prefix}-straw`
  }

  return (
    <svg
      className={`equipment-graphic equipment-graphic-hat graphic-item-${itemId} ${className}`}
      style={style}
      viewBox="0 0 240 150"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={ids.base} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={config.light} />
          <stop offset=".48" stopColor={config.base} />
          <stop offset="1" stopColor={config.deep} />
        </linearGradient>
        <linearGradient id={ids.band} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={config.band} />
          <stop offset="1" stopColor={bandDeep} />
        </linearGradient>
        <pattern id={ids.straw} width="12" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(8)">
          <rect width="12" height="8" fill={config.light} />
          <path d="M0 2h12M0 6h12" stroke={config.base} strokeWidth="2" opacity=".65" />
          <path d="M3 0v8M9 0v8" stroke={config.deep} strokeWidth=".8" opacity=".32" />
        </pattern>
      </defs>
      <g className="hat-artwork" strokeLinejoin="round" strokeLinecap="round">
        {renderHat(config, ids)}
        <HatLuxuryDecor config={config} />
      </g>
    </svg>
  )
}
