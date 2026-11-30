import { useId, type CSSProperties, type ReactNode } from 'react'

export type GlassesReferenceFamily = 'round' | 'oval' | 'cat-eye' | 'browline' | 'butterfly'

type GlassesMotif = 'blue-flower' | 'coral-band' | 'feather' | 'pearl' | 'garden-flower' | 'blue-bow' | 'woven'

type GlassesConfig = {
  family: GlassesReferenceFamily
  motif: GlassesMotif
  luxury: number
  frame: string
  light: string
  deep: string
  accent: string
}

export const GLASSES_ARTWORK: Record<string, GlassesConfig> = {
  'glasses-round':    { family: 'round',     motif: 'blue-flower',   luxury: 1,  frame: '#303c8f', light: '#6471ba', deep: '#202968', accent: '#c19356' },
  'glasses-blue':     { family: 'oval',      motif: 'feather',       luxury: 2,  frame: '#36aeb9', light: '#8ddfe3', deep: '#247e91', accent: '#f7eecf' },
  'glasses-mint':     { family: 'oval',      motif: 'pearl',         luxury: 3,  frame: '#47b8c2', light: '#9ce4e5', deep: '#2b8495', accent: '#fff8df' },
  'glasses-lavender': { family: 'cat-eye',   motif: 'garden-flower', luxury: 4,  frame: '#303c8f', light: '#6873b7', deep: '#202867', accent: '#ef79a9' },
  'glasses-gold':     { family: 'browline',  motif: 'woven',         luxury: 5,  frame: '#9a6938', light: '#c19356', deep: '#654323', accent: '#303c8f' },
  'glasses-rose':     { family: 'cat-eye',   motif: 'blue-bow',      luxury: 6,  frame: '#353a9f', light: '#6570c1', deep: '#242873', accent: '#d80a38' },
  'glasses-silver':   { family: 'round',     motif: 'coral-band',    luxury: 7,  frame: '#ea413f', light: '#f47c70', deep: '#b82f35', accent: '#f3f0dc' },
  'glasses-navy':     { family: 'browline',  motif: 'garden-flower', luxury: 8,  frame: '#285e94', light: '#5788b5', deep: '#1b426c', accent: '#f5efcb' },
  'glasses-rainbow':  { family: 'butterfly', motif: 'garden-flower', luxury: 9,  frame: '#238ca4', light: '#62bdc8', deep: '#176577', accent: '#b53278' },
  'glasses-dragon':   { family: 'butterfly', motif: 'blue-bow',      luxury: 10, frame: '#353a9f', light: '#6770bd', deep: '#242873', accent: '#d80a38' }
}

export const GLASSES_ARTWORK_IDS = Object.freeze(Object.keys(GLASSES_ARTWORK))

export const GLASSES_SCENE_PLACEMENTS: Record<string, { top: string; left: string; width: string; rotate?: string }> = {
  'glasses-round':    { top: '13.2%', left: '50%', width: '17%' },
  'glasses-blue':     { top: '13.2%', left: '50%', width: '18%' },
  'glasses-mint':     { top: '13.2%', left: '50%', width: '18%' },
  'glasses-lavender': { top: '13.2%', left: '50%', width: '18.5%' },
  'glasses-gold':     { top: '13.2%', left: '50%', width: '18.5%' },
  'glasses-rose':     { top: '13.2%', left: '50%', width: '18.5%' },
  'glasses-silver':   { top: '13.2%', left: '50%', width: '17%' },
  'glasses-navy':     { top: '13.2%', left: '50%', width: '18.5%' },
  'glasses-rainbow':  { top: '13.2%', left: '50%', width: '19%' },
  'glasses-dragon':   { top: '13.2%', left: '50%', width: '19%' }
}

function LensHighlight({ left }: { left: boolean }) {
  return (
    <path
      d={left ? 'M52 38c8-8 19-11 29-8' : 'M148 30c10-3 21 0 29 8'}
      fill="none"
      stroke="#ffffff"
      strokeWidth="3"
      strokeLinecap="round"
      opacity=".58"
    />
  )
}

function CommonHardware({ frameFill, deep }: { frameFill: string; deep: string }) {
  return (
    <g>
      <path d="M9 44 45 50M231 44l-36 6" fill="none" stroke={frameFill} strokeWidth="7" strokeLinecap="round" />
      <path d="M9 44 45 50M231 44l-36 6" fill="none" stroke={deep} strokeWidth="1.5" strokeLinecap="round" opacity=".65" />
      <path d="M104 48c8-11 24-11 32 0" fill="none" stroke={frameFill} strokeWidth="6" strokeLinecap="round" />
      <path d="M108 70c4 6 9 7 12 1m12-1c-4 6-9 7-12 1" fill="none" stroke="#d7bea9" strokeWidth="2" opacity=".75" />
    </g>
  )
}

function RoundFrames({ ids, config }: { ids: Record<string, string>; config: GlassesConfig }) {
  return (
    <g>
      <CommonHardware frameFill={`url(#${ids.frame})`} deep={config.deep} />
      <circle cx="72" cy="51" r="33" fill={`url(#${ids.lens})`} stroke={`url(#${ids.frame})`} strokeWidth="7" />
      <circle cx="168" cy="51" r="33" fill={`url(#${ids.lens})`} stroke={`url(#${ids.frame})`} strokeWidth="7" />
      <LensHighlight left /><LensHighlight left={false} />
    </g>
  )
}

function OvalFrames({ ids, config }: { ids: Record<string, string>; config: GlassesConfig }) {
  return (
    <g>
      <CommonHardware frameFill={`url(#${ids.frame})`} deep={config.deep} />
      <ellipse cx="70" cy="52" rx="39" ry="28" fill={`url(#${ids.lens})`} stroke={`url(#${ids.frame})`} strokeWidth="7" />
      <ellipse cx="170" cy="52" rx="39" ry="28" fill={`url(#${ids.lens})`} stroke={`url(#${ids.frame})`} strokeWidth="7" />
      <LensHighlight left /><LensHighlight left={false} />
    </g>
  )
}

function CatEyeFrames({ ids, config }: { ids: Record<string, string>; config: GlassesConfig }) {
  return (
    <g>
      <CommonHardware frameFill={`url(#${ids.frame})`} deep={config.deep} />
      <path d="M31 29c27-4 55 1 80 17-2 25-16 39-39 39-24 0-39-20-41-56Z" fill={`url(#${ids.lens})`} stroke={`url(#${ids.frame})`} strokeWidth="7" />
      <path d="M209 29c-27-4-55 1-80 17 2 25 16 39 39 39 24 0 39-20 41-56Z" fill={`url(#${ids.lens})`} stroke={`url(#${ids.frame})`} strokeWidth="7" />
      <path d="M34 28 20 19m186 9 14-9" fill="none" stroke={config.light} strokeWidth="7" strokeLinecap="round" />
      <LensHighlight left /><LensHighlight left={false} />
    </g>
  )
}

function BrowlineFrames({ ids, config }: { ids: Record<string, string>; config: GlassesConfig }) {
  return (
    <g>
      <CommonHardware frameFill={`url(#${ids.frame})`} deep={config.deep} />
      <path d="M32 35c26-10 54-9 78 3l-4 39c-23 13-54 8-66-12Z" fill={`url(#${ids.lens})`} stroke={config.deep} strokeWidth="4" />
      <path d="M208 35c-26-10-54-9-78 3l4 39c23 13 54 8 66-12Z" fill={`url(#${ids.lens})`} stroke={config.deep} strokeWidth="4" />
      <path d="M31 35c27-11 55-10 80 3m98-3c-27-11-55-10-80 3" fill="none" stroke={`url(#${ids.frame})`} strokeWidth="10" strokeLinecap="round" />
      <LensHighlight left /><LensHighlight left={false} />
    </g>
  )
}

function ButterflyFrames({ ids, config }: { ids: Record<string, string>; config: GlassesConfig }) {
  return (
    <g>
      <CommonHardware frameFill={`url(#${ids.frame})`} deep={config.deep} />
      <path d="M27 25c33-8 65 2 84 25-6 24-23 39-45 35-24-4-36-26-39-60Z" fill={`url(#${ids.lens})`} stroke={`url(#${ids.frame})`} strokeWidth="7" />
      <path d="M213 25c-33-8-65 2-84 25 6 24 23 39 45 35 24-4 36-26 39-60Z" fill={`url(#${ids.lens})`} stroke={`url(#${ids.frame})`} strokeWidth="7" />
      <path d="M31 25 17 12m192 13 14-13" fill="none" stroke={config.light} strokeWidth="7" strokeLinecap="round" />
      <LensHighlight left /><LensHighlight left={false} />
    </g>
  )
}

function Flower({ color }: { color: string }) {
  return (
    <g transform="translate(30 26)">
      {[0, 72, 144, 216, 288].map((angle) => (
        <ellipse key={angle} cx="0" cy="-8" rx="5" ry="9" fill={color} stroke="#315caa" strokeWidth="1" transform={`rotate(${angle})`} />
      ))}
      <circle r="4" fill="#f4cf68" />
    </g>
  )
}

function Bow({ color }: { color: string }) {
  return (
    <g transform="translate(31 27)">
      <path d="M0 3C-13-7-24-4-23 5c1 9 13 10 23 5Zm7 0c13-10 24-7 23 3-1 8-13 9-23 4Z" fill={color} stroke="#293a92" strokeWidth="1.5" />
      <circle cx="4" cy="7" r="5" fill="#3f4db0" stroke="#293a92" strokeWidth="1.2" />
    </g>
  )
}

function GlassesJewel({ x, y, color, scale = 1 }: { x: number; y: number; color: string; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M0-7 7-2 5 6 0 10-6 6-7-2Z" fill={color} stroke="#254178" strokeWidth="1.2" />
      <path d="M-4-2 0-5 3-2 0 4Z" fill="#fff" opacity=".76" />
    </g>
  )
}

function GlassesFeather({ x, rotate, color }: { x: number; rotate: number; color: string }) {
  return (
    <g transform={`translate(${x} 10) rotate(${rotate})`}>
      <path d="M0 44C-9 29-7 9 7 0c6 18 4 34-7 44Z" fill={color} stroke="#547092" strokeWidth="1.2" />
      <path d="M0 42C1 27 3 13 7 2M1 27l-6-6m7-2 7-8M1 34l6-5" fill="none" stroke="#fff" strokeWidth="1" opacity=".75" />
    </g>
  )
}

function GlassesLuxuryDecor({ config }: { config: GlassesConfig }) {
  if (config.luxury < 5) return null

  const gemColor = config.luxury >= 9 ? '#8de8ff' : config.luxury >= 7 ? '#f6c85f' : config.accent
  const gemScale = config.luxury >= 9 ? 0.72 : 0.58

  return (
    <g className={`glasses-luxury-decor luxury-level-${config.luxury}`}>
      {config.luxury >= 8 && <GlassesFeather x={207} rotate={18} color="#edfaff" />}
      {config.luxury >= 10 && <GlassesFeather x={28} rotate={-18} color="#a9ebf2" />}
      <GlassesJewel x={39} y={31} color={gemColor} scale={gemScale} />
      <GlassesJewel x={201} y={31} color={gemColor} scale={gemScale} />
      {config.luxury >= 6 && <GlassesJewel x={52} y={26} color="#f6ca62" scale={0.42} />}
      {config.luxury >= 7 && (
        <g fill="#fff9df" stroke="#c9b98d" strokeWidth=".7">
          <circle cx="61" cy="25" r="2.6" /><circle cx="69" cy="24" r="2.3" />
          <circle cx="171" cy="24" r="2.3" /><circle cx="179" cy="25" r="2.6" />
        </g>
      )}
      {config.luxury >= 9 && <GlassesJewel x={120} y={42} color="#f7d65f" scale={0.48} />}
      {config.luxury >= 10 && <path d="M78 22c27-8 57-8 84 0" fill="none" stroke="#fff4c6" strokeWidth="2" strokeDasharray="2 7" strokeLinecap="round" />}
    </g>
  )
}

function Motif({ config }: { config: GlassesConfig }) {
  switch (config.motif) {
    case 'blue-flower': return <Flower color="#62a9f2" />
    case 'garden-flower': return <Flower color={config.accent} />
    case 'blue-bow': return <Bow color="#3f4db0" />
    case 'coral-band': return <path d="M18 36 38 42m184-6-20 6" fill="none" stroke="#f3f0dc" strokeWidth="4" strokeLinecap="round" />
    case 'feather': return <path d="M202 36c8-17 19-24 27-21-2 12-11 22-27 27m5-4 14-17" fill={config.accent} stroke="#bcae9d" strokeWidth="1.4" />
    case 'pearl': return <g fill={config.accent} stroke="#d8cba9" strokeWidth="1">{[36, 46, 56].map((x) => <circle key={x} cx={x} cy={24} r="4" />)}</g>
    case 'woven': return <path d="M26 31c28-8 58-7 84 4m104-4c-28-8-58-7-84 4" fill="none" stroke={config.accent} strokeWidth="3" strokeDasharray="5 4" />
  }
}

function renderFrames(config: GlassesConfig, ids: Record<string, string>): ReactNode {
  switch (config.family) {
    case 'round': return <RoundFrames ids={ids} config={config} />
    case 'oval': return <OvalFrames ids={ids} config={config} />
    case 'cat-eye': return <CatEyeFrames ids={ids} config={config} />
    case 'browline': return <BrowlineFrames ids={ids} config={config} />
    case 'butterfly': return <ButterflyFrames ids={ids} config={config} />
  }
}

export default function GlassesGraphic({ itemId, className = '', style }: { itemId: string; className?: string; style?: CSSProperties }) {
  const prefix = `glasses-${useId().replace(/:/g, '')}`
  const config = GLASSES_ARTWORK[itemId] ?? GLASSES_ARTWORK['glasses-round']
  const ids = { frame: `${prefix}-frame`, lens: `${prefix}-lens` }

  return (
    <svg
      className={`equipment-graphic equipment-graphic-glasses graphic-item-${itemId} ${className}`}
      style={style}
      viewBox="0 0 240 100"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={ids.frame} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={config.light} />
          <stop offset=".5" stopColor={config.frame} />
          <stop offset="1" stopColor={config.deep} />
        </linearGradient>
        <linearGradient id={ids.lens} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity=".64" />
          <stop offset=".55" stopColor="#dceef0" stopOpacity=".22" />
          <stop offset="1" stopColor={config.light} stopOpacity=".14" />
        </linearGradient>
      </defs>
      <g strokeLinejoin="round" strokeLinecap="round">
        {renderFrames(config, ids)}
        <Motif config={config} />
        <GlassesLuxuryDecor config={config} />
      </g>
    </svg>
  )
}
