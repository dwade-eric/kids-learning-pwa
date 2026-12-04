import { useId, type CSSProperties } from 'react'

export type CapeStyleFamily = 'gradient' | 'royal' | 'plush'

export interface CapeConfig {
  family: CapeStyleFamily
  base: string
  mid: string
  deep: string
  lining: string
  trim: string
  trimLight: string
  cord: string
  clasp: string
  gem: string
  hemY: number
  flare: number
}

export const CAPE_ARTWORK: Record<string, CapeConfig> = {
  'cape-gradient-aurora': {
    family: 'gradient',
    base: '#7cf0e4',
    mid: '#5ea4ee',
    deep: '#5b3ea8',
    lining: '#d8fcf8',
    trim: '#c9f3ff',
    trimLight: '#ffffff',
    cord: '#dceeff',
    clasp: '#e8f6ff',
    gem: '#6ceeff',
    hemY: 1260,
    flare: 1.12
  },
  'cape-gradient-sakura': {
    family: 'gradient',
    base: '#ffc1dc',
    mid: '#c98be8',
    deep: '#6348b0',
    lining: '#fff0f7',
    trim: '#f7d8ff',
    trimLight: '#ffffff',
    cord: '#ffe6f2',
    clasp: '#f8d778',
    gem: '#e08cff',
    hemY: 1250,
    flare: 1.1
  },
  'cape-royal-navy': {
    family: 'royal',
    base: '#2b478b',
    mid: '#1b2d63',
    deep: '#0e183b',
    lining: '#4868b0',
    trim: '#f5cf64',
    trimLight: '#fff4c4',
    cord: '#f5cf64',
    clasp: '#f6d269',
    gem: '#6edbff',
    hemY: 1295,
    flare: 1.15
  },
  'cape-royal-violet': {
    family: 'royal',
    base: '#7a45a8',
    mid: '#52287d',
    deep: '#2f144f',
    lining: '#b388d9',
    trim: '#f7d678',
    trimLight: '#fff5cc',
    cord: '#f7d678',
    clasp: '#f5cc60',
    gem: '#f484c4',
    hemY: 1290,
    flare: 1.14
  },
  'cape-plush-crimson': {
    family: 'plush',
    base: '#dc2442',
    mid: '#b0122e',
    deep: '#6f081b',
    lining: '#8e1026',
    trim: '#fff9f5',
    trimLight: '#ffffff',
    cord: '#f5d276',
    clasp: '#f6d16a',
    gem: '#ff4f6e',
    hemY: 1265,
    flare: 1.13
  }
}

export const CAPE_ARTWORK_IDS = Object.freeze(Object.keys(CAPE_ARTWORK))

function sampleSideEdge(side: -1 | 1, hemY: number, flare: number, steps: number) {
  const spread = Math.round(258 * flare)
  const startX = 512 + side * 124
  const startY = 336
  const endX = 512 + side * spread
  const endY = hemY - 10
  const c1x = 512 + side * 176
  const c1y = 580
  const c2x = 512 + side * (spread + 18)
  const c2y = hemY - 190

  return Array.from({ length: steps }, (_, idx) => {
    const t = idx / (steps - 1)
    const u = 1 - t
    const x = u ** 3 * startX + 3 * u * u * t * c1x + 3 * u * t * t * c2x + t ** 3 * endX
    const y = u ** 3 * startY + 3 * u * u * t * c1y + 3 * u * t * t * c2y + t ** 3 * endY
    return { x, y, t }
  })
}

function sampleHemEdge(hemY: number, flare: number, steps: number) {
  const spread = Math.round(258 * flare)
  const leftX = 512 - spread
  const rightX = 512 + spread
  return Array.from({ length: steps }, (_, idx) => {
    const t = idx / (steps - 1)
    const x = leftX + (rightX - leftX) * t
    const arch = Math.sin(t * Math.PI) * 40
    const y = hemY - 10 + arch
    return { x, y, t }
  })
}

function FourPointStar({ x, y, r, fill, opacity = 0.9 }: { x: number; y: number; r: number; fill: string; opacity?: number }) {
  return (
    <path
      d={`M${x} ${y - r} Q${x + r * 0.18} ${y - r * 0.18} ${x + r} ${y} Q${x + r * 0.18} ${y + r * 0.18} ${x} ${y + r} Q${x - r * 0.18} ${y + r * 0.18} ${x - r} ${y} Q${x - r * 0.18} ${y - r * 0.18} ${x} ${y - r} Z`}
      fill={fill}
      opacity={opacity}
    />
  )
}

function GradientEdgeDetails({ config }: { config: CapeConfig }) {
  const leftPts = sampleSideEdge(-1, config.hemY, config.flare, 19)
  const rightPts = sampleSideEdge(1, config.hemY, config.flare, 19)
  const hemPts = sampleHemEdge(config.hemY, config.flare, 21)
  const spread = Math.round(258 * config.flare)
  const leftX = 512 - spread
  const rightX = 512 + spread
  const hemY = config.hemY

  return (
    <g>
      {/* Translucent scalloped organza lace along both sides and bottom hem */}
      {leftPts.slice(1).map((p, i) => (
        <circle key={`ls-${i}`} cx={p.x - 4} cy={p.y} r={11} fill={config.trimLight} opacity="0.46" stroke={config.trim} strokeWidth="1.8" />
      ))}
      {rightPts.slice(1).map((p, i) => (
        <circle key={`rs-${i}`} cx={p.x + 4} cy={p.y} r={11} fill={config.trimLight} opacity="0.46" stroke={config.trim} strokeWidth="1.8" />
      ))}
      {hemPts.map((p, i) => (
        <g key={`hs-${i}`}>
          <circle cx={p.x} cy={p.y + 8} r={16} fill={config.trimLight} opacity="0.44" stroke={config.trim} strokeWidth="2.2" />
          <circle cx={p.x} cy={p.y + 1} r={3.6} fill="#ffffff" opacity="0.92" />
        </g>
      ))}

      {/* Double iridescent satin & pearl trim lines along the hem */}
      <path
        d={`M${leftX + 6} ${hemY - 18} Q512 ${hemY + 62} ${rightX - 6} ${hemY - 18}`}
        fill="none"
        stroke={config.trimLight}
        strokeWidth="4.2"
        opacity="0.88"
      />
      <path
        d={`M${leftX + 18} ${hemY - 38} Q512 ${hemY + 40} ${rightX - 18} ${hemY - 38}`}
        fill="none"
        stroke={config.trim}
        strokeWidth="2.6"
        strokeDasharray="6 9"
        opacity="0.85"
      />

      {/* Constellation star accents near the flared sides */}
      <FourPointStar x={leftX + 64} y={hemY - 120} r={14} fill="#ffffff" opacity={0.92} />
      <FourPointStar x={leftX + 112} y={hemY - 210} r={9} fill={config.trimLight} opacity={0.85} />
      <FourPointStar x={rightX - 66} y={hemY - 132} r={15} fill="#ffffff" opacity={0.92} />
      <FourPointStar x={rightX - 108} y={hemY - 230} r={9} fill={config.trimLight} opacity={0.85} />
      <FourPointStar x={leftX + 54} y={hemY - 42} r={10} fill={config.trim} opacity={0.9} />
      <FourPointStar x={rightX - 54} y={hemY - 46} r={10} fill={config.trim} opacity={0.9} />
    </g>
  )
}

function RoyalEdgeDetails({ config }: { config: CapeConfig }) {
  const leftPts = sampleSideEdge(-1, config.hemY, config.flare, 17)
  const rightPts = sampleSideEdge(1, config.hemY, config.flare, 17)
  const hemPts = sampleHemEdge(config.hemY, config.flare, 15)
  const spread = Math.round(258 * config.flare)
  const leftX = 512 - spread
  const rightX = 512 + spread
  const hemY = config.hemY

  const leftPath = `M388 336 C336 580 ${leftX - 18} ${hemY - 190} ${leftX} ${hemY - 10}`
  const rightPath = `M636 336 C688 580 ${rightX + 18} ${hemY - 190} ${rightX} ${hemY - 10}`

  return (
    <g>
      {/* Continuous baroque gold braid running down both sides */}
      <path d={leftPath} fill="none" stroke={config.trim} strokeWidth="11" opacity="0.95" />
      <path d={rightPath} fill="none" stroke={config.trim} strokeWidth="11" opacity="0.95" />
      <path d={leftPath} fill="none" stroke={config.trimLight} strokeWidth="3.2" strokeDasharray="8 7" opacity="0.92" />
      <path d={rightPath} fill="none" stroke={config.trimLight} strokeWidth="3.2" strokeDasharray="8 7" opacity="0.92" />

      {/* Outer lace scallops along side edges */}
      {leftPts.slice(2).map((p, i) => (
        <circle key={`rl-${i}`} cx={p.x - 8} cy={p.y} r={8.5} fill="none" stroke={config.trimLight} strokeWidth="2.2" opacity="0.82" />
      ))}
      {rightPts.slice(2).map((p, i) => (
        <circle key={`rr-${i}`} cx={p.x + 8} cy={p.y} r={8.5} fill="none" stroke={config.trimLight} strokeWidth="2.2" opacity="0.82" />
      ))}

      {/* Ornate royal gold hem band + filigree diamonds + outer lace */}
      <path
        d={`M${leftX} ${hemY - 10} Q512 ${hemY + 70} ${rightX} ${hemY - 10}`}
        fill="none"
        stroke={config.trim}
        strokeWidth="15"
        opacity="0.96"
      />
      <path
        d={`M${leftX + 12} ${hemY - 32} Q512 ${hemY + 46} ${rightX - 12} ${hemY - 32}`}
        fill="none"
        stroke={config.trimLight}
        strokeWidth="3.5"
        opacity="0.9"
      />
      <path
        d={`M${leftX + 20} ${hemY - 52} Q512 ${hemY + 26} ${rightX - 20} ${hemY - 52}`}
        fill="none"
        stroke={config.trim}
        strokeWidth="2.5"
        strokeDasharray="10 7"
        opacity="0.82"
      />

      {/* Repeating royal diamond medallions & lace scallops along bottom hem */}
      {hemPts.map((p, i) => (
        <g key={`rh-${i}`}>
          <path
            d={`M${p.x - 16} ${p.y + 8} Q${p.x} ${p.y + 26} ${p.x + 16} ${p.y + 8}`}
            fill="none"
            stroke={config.trimLight}
            strokeWidth="2.6"
            opacity="0.88"
          />
          {i % 2 === 1 && (
            <g transform={`translate(${p.x} ${p.y - 12})`}>
              <path d="M0 -9 L7 0 L0 9 L-7 0 Z" fill={config.trimLight} stroke={config.deep} strokeWidth="1.2" />
              <circle r="3" fill={config.gem} />
            </g>
          )}
        </g>
      ))}
    </g>
  )
}

function PlushEdgeDetails({ config, furGradId }: { config: CapeConfig; furGradId: string }) {
  const leftPts = sampleSideEdge(-1, config.hemY, config.flare, 18)
  const rightPts = sampleSideEdge(1, config.hemY, config.flare, 18)
  const hemPts = sampleHemEdge(config.hemY, config.flare, 19)
  const spread = Math.round(258 * config.flare)
  const leftX = 512 - spread
  const rightX = 512 + spread
  const hemY = config.hemY

  return (
    <g>
      {/* Delicate inner gold piping tucked beside the plush fur */}
      <path
        d={`M396 344 C346 584 ${leftX + 8} ${hemY - 186} ${leftX + 22} ${hemY - 26} Q512 ${hemY + 42} ${rightX - 22} ${hemY - 26} C${rightX - 8} ${hemY - 186} 678 584 628 344`}
        fill="none"
        stroke={config.clasp}
        strokeWidth="4"
        opacity="0.86"
      />

      {/* Continuous fluffy snowy-white fur trim up both sides */}
      {leftPts.map((p, idx) => {
        const r = 16 + (idx % 3) * 3.5
        return (
          <g key={`pl-${idx}`}>
            <circle cx={p.x - 3} cy={p.y + 3} r={r + 1.5} fill="#e3d2ce" opacity="0.58" />
            <circle cx={p.x - 4} cy={p.y} r={r} fill={`url(#${furGradId})`} />
            <circle cx={p.x - 8} cy={p.y - 4} r={r * 0.4} fill="#ffffff" opacity="0.78" />
          </g>
        )
      })}
      {rightPts.map((p, idx) => {
        const r = 16 + (idx % 3) * 3.5
        return (
          <g key={`pr-${idx}`}>
            <circle cx={p.x + 3} cy={p.y + 3} r={r + 1.5} fill="#e3d2ce" opacity="0.58" />
            <circle cx={p.x + 4} cy={p.y} r={r} fill={`url(#${furGradId})`} />
            <circle cx={p.x} cy={p.y - 4} r={r * 0.4} fill="#ffffff" opacity="0.78" />
          </g>
        )
      })}

      {/* Thick plush snowy-white fur border along the curved bottom hem */}
      <path
        d={`M${leftX - 8} ${hemY - 8} Q512 ${hemY + 72} ${rightX + 8} ${hemY - 8} L${rightX - 10} ${hemY - 38} Q512 ${hemY + 32} ${leftX + 10} ${hemY - 38} Z`}
        fill={`url(#${furGradId})`}
        opacity="0.96"
      />
      {hemPts.map((p, idx) => {
        const r = 24 + (idx % 3) * 4
        return (
          <g key={`ph-${idx}`}>
            <circle cx={p.x} cy={p.y + 7} r={r + 1.5} fill="#e1cfcb" opacity="0.58" />
            <circle cx={p.x} cy={p.y + 2} r={r} fill={`url(#${furGradId})`} />
            <circle cx={p.x - r * 0.22} cy={p.y - r * 0.24} r={r * 0.42} fill="#ffffff" opacity="0.8" />
          </g>
        )
      })}
    </g>
  )
}

/**
 * Delicate front fastener: twin shoulder clasps connected by a fine braided
 * cord (细绳) across the collarbone — never covers the dress or blouse!
 */
function FrontCordFastener({ config, furGradId }: { config: CapeConfig; furGradId: string }) {
  const isPlush = config.family === 'plush'
  const isRoyal = config.family === 'royal'

  return (
    <g className="cape-front-cord">
      {/* Subtle cord shadow on neckline */}
      <path
        d="M446 346 Q512 374 578 346"
        fill="none"
        stroke="#4a2b38"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.22"
      />
      {/* Main fine cord (细绳) */}
      <path
        d="M446 343 Q512 370 578 343"
        fill="none"
        stroke={config.cord}
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <path
        d="M448 342 Q512 368 576 342"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.2"
        strokeDasharray="3 4"
        strokeLinecap="round"
        opacity="0.72"
      />

      {/* Second delicate draped chain for royal capes */}
      {isRoyal && (
        <path
          d="M452 346 Q512 388 572 346"
          fill="none"
          stroke={config.trimLight}
          strokeWidth="2"
          strokeDasharray="3 5"
          strokeLinecap="round"
          opacity="0.88"
        />
      )}

      {/* Dainty center cord tie & hanging thin tails */}
      <g transform="translate(512 356)">
        <path d="M-2 2 Q-12 24 -16 42" fill="none" stroke={config.cord} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M2 2 Q12 24 16 42" fill="none" stroke={config.cord} strokeWidth="2.4" strokeLinecap="round" />
        <path d="M-3 0 C-15 -7 -22 -1 -19 7 C-16 13 -6 10 -2 4 Z" fill="none" stroke={config.cord} strokeWidth="2.6" />
        <path d="M3 0 C15 -7 22 -1 19 7 C16 13 6 10 2 4 Z" fill="none" stroke={config.cord} strokeWidth="2.6" />

        {isPlush ? (
          <>
            <circle cx="-16" cy="45" r="7.5" fill={`url(#${furGradId})`} stroke="#e2d2ce" strokeWidth="1.2" />
            <circle cx="16" cy="45" r="7.5" fill={`url(#${furGradId})`} stroke="#e2d2ce" strokeWidth="1.2" />
            <circle cx="0" cy="2" r="5" fill={config.clasp} stroke="#b28222" strokeWidth="1.4" />
          </>
        ) : (
          <>
            <circle cx="-16" cy="43" r="3.4" fill={config.trimLight} stroke={config.clasp} strokeWidth="1.2" />
            <circle cx="16" cy="43" r="3.4" fill={config.trimLight} stroke={config.clasp} strokeWidth="1.2" />
            <path d="M0 -5 L5 2 L0 10 L-5 2 Z" fill={config.gem} stroke={config.clasp} strokeWidth="1.6" />
          </>
        )}
      </g>

      {/* Tiny shoulder cord anchor pins */}
      {[446, 578].map((cx) => (
        <g key={cx} transform={`translate(${cx} 343)`}>
          <circle r="7.5" fill={config.clasp} stroke={config.deep} strokeWidth="1.5" />
          <circle r="4" fill={config.gem} />
          <circle cx="-1.5" cy="-1.5" r="1.6" fill="#ffffff" opacity="0.88" />
        </g>
      ))}
    </g>
  )
}

export default function CapeGraphic({
  itemId,
  layer = 'thumbnail',
  className = '',
  style
}: {
  itemId: string
  layer?: 'back' | 'front' | 'thumbnail'
  className?: string
  style?: CSSProperties
}) {
  const prefix = `cape-${useId().replace(/:/g, '')}`
  const config = CAPE_ARTWORK[itemId] ?? CAPE_ARTWORK['cape-gradient-aurora']

  const ids = {
    main: `${prefix}-main`,
    sheen: `${prefix}-sheen`,
    lining: `${prefix}-lining`,
    fur: `${prefix}-fur`
  }

  const spread = Math.round(258 * config.flare)
  const leftHemX = 512 - spread
  const rightHemX = 512 + spread
  const hemY = config.hemY

  const backDrape = (
    <g className="cape-back-layer">
      {/* Inner lining peek along curved bottom */}
      <path
        d={`M394 338 C344 584 ${leftHemX + 14} ${hemY - 140} ${leftHemX + 20} ${hemY + 18} Q512 ${hemY + 78} ${rightHemX - 20} ${hemY + 18} C${rightHemX - 14} ${hemY - 140} 680 584 630 338 Z`}
        fill={`url(#${ids.lining})`}
        opacity="0.92"
      />
      {/* Main billowing cape silhouette */}
      <path
        d={`M388 336 C336 580 ${leftHemX - 18} ${hemY - 190} ${leftHemX} ${hemY - 10} Q512 ${hemY + 70} ${rightHemX} ${hemY - 10} C${rightHemX + 18} ${hemY - 190} 688 580 636 336 Q512 324 388 336 Z`}
        fill={`url(#${ids.main})`}
        stroke={config.deep}
        strokeWidth="2.8"
      />
      {/* Painterly vertical drapery folds & specular silk sheen */}
      <path
        d={`M424 352 C388 620 ${leftHemX + 64} ${hemY - 120} ${leftHemX + 74} ${hemY + 16} L${leftHemX + 132} ${hemY + 30} C${leftHemX + 114} ${hemY - 130} 448 610 460 356 Z`}
        fill={config.deep}
        opacity="0.24"
      />
      <path
        d={`M600 352 C636 620 ${rightHemX - 64} ${hemY - 120} ${rightHemX - 74} ${hemY + 16} L${rightHemX - 132} ${hemY + 30} C${rightHemX - 114} ${hemY - 130} 576 610 564 356 Z`}
        fill={config.deep}
        opacity="0.24"
      />
      <path
        d={`M400 354 C362 615 ${leftHemX + 26} ${hemY - 110} ${leftHemX + 28} ${hemY + 6} L${leftHemX + 58} ${hemY + 14} C${leftHemX + 56} ${hemY - 120} 388 610 420 356 Z`}
        fill={`url(#${ids.sheen})`}
        opacity="0.48"
      />
      <path
        d={`M624 354 C662 615 ${rightHemX - 26} ${hemY - 110} ${rightHemX - 28} ${hemY + 6} L${rightHemX - 58} ${hemY + 14} C${rightHemX - 56} ${hemY - 120} 636 610 604 356 Z`}
        fill={`url(#${ids.sheen})`}
        opacity="0.45"
      />

      {/* Rich edge & border craftsmanship */}
      {config.family === 'gradient' && <GradientEdgeDetails config={config} />}
      {config.family === 'royal' && <RoyalEdgeDetails config={config} />}
      {config.family === 'plush' && <PlushEdgeDetails config={config} furGradId={ids.fur} />}
    </g>
  )

  const frontCord = <FrontCordFastener config={config} furGradId={ids.fur} />

  const viewBox = layer === 'thumbnail' ? '185 295 654 1065' : '0 0 1024 1536'

  return (
    <svg
      className={`equipment-graphic equipment-graphic-cape cape-layer-${layer} graphic-item-${itemId} ${className}`}
      style={style}
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={ids.main} x1="0" y1="0" x2="0.12" y2="1">
          <stop offset="0" stopColor={config.base} />
          <stop offset="0.52" stopColor={config.mid} />
          <stop offset="1" stopColor={config.deep} />
        </linearGradient>
        <linearGradient id={ids.sheen} x1="0" y1="0" x2="1" y2="0.2">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.68" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.2" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={ids.lining} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={config.deep} />
          <stop offset="1" stopColor={config.lining} />
        </linearGradient>
        <radialGradient id={ids.fur} cx="38%" cy="32%" r="68%">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.62" stopColor="#fff7f3" />
          <stop offset="1" stopColor="#eadad6" />
        </radialGradient>
      </defs>
      <g strokeLinejoin="round" strokeLinecap="round">
        {(layer === 'back' || layer === 'thumbnail') && backDrape}
        {(layer === 'front' || layer === 'thumbnail') && frontCord}
      </g>
    </svg>
  )
}
