import { useEffect, useState } from 'react'
import { Gem, Sparkles, X } from 'lucide-react'
import { GACHA_CONFIG, TIER_META } from './catalog'
import DollhouseItemGraphic from './DollhouseItemGraphic'
import type { GachaRollOutcome } from './gachaEngine'

interface GachaModalProps {
  diamonds: number
  busy: boolean
  onDrawSingle: () => Promise<GachaRollOutcome | undefined>
  onClose: () => void
}

const CAPSULE_COLORS = [
  { x: 102, y: 82, top: '#ff8db3', bot: '#fff7fa', cls: 'b1' },
  { x: 138, y: 74, top: '#7ecbff', bot: '#f2faff', cls: 'b2' },
  { x: 170, y: 88, top: '#ffd859', bot: '#fffdf0', cls: 'b3' },
  { x: 118, y: 112, top: '#c498ff', bot: '#faf5ff', cls: 'b4' },
  { x: 154, y: 116, top: '#78d99a', bot: '#f2fff6', cls: 'b5' },
  { x: 134, y: 98, top: '#ffa673', bot: '#fff7f2', cls: 'b2' }
]

export default function GachaModal({
  diamonds,
  busy,
  onDrawSingle,
  onClose
}: GachaModalProps) {
  const [phase, setPhase] = useState<'idle' | 'rolling' | 'revealed'>('idle')
  const [outcome, setOutcome] = useState<GachaRollOutcome>()

  useEffect(() => {
    if (phase !== 'rolling' || !outcome) return
    const reduced = document.documentElement.classList.contains('reduce-motion')
    const timer = window.setTimeout(() => setPhase('revealed'), reduced ? 280 : 1_650)
    return () => window.clearTimeout(timer)
  }, [phase, outcome])

  const handleSpin = async () => {
    if (busy || phase === 'rolling') return
    const drawn = await onDrawSingle()
    if (!drawn) return
    setOutcome(drawn)
    setPhase('rolling')
  }

  const bestColor = outcome ? TIER_META[outcome.tier].color : '#ff8db3'
  const isRolling = phase === 'rolling'

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="gacha-machine-title">
      <div className="modal dollhouse-gacha-modal gacha-direct-modal">
        <div className="gacha-direct-topbar">
          <span className="gacha-direct-diamonds" aria-label={`当前钻石 ${diamonds}`}>
            <Gem size={16} fill="currentColor" />
            <strong>{diamonds}</strong>
          </span>
          <button
            className="dollhouse-drawer-close"
            aria-label="关闭扭蛋机"
            disabled={isRolling}
            onClick={onClose}
          >
            <X size={20} />
          </button>
        </div>

        {phase !== 'revealed' ? (
          <div className="gacha-machine-stage">
            <h2 id="gacha-machine-title">
              {isRolling ? '扭蛋机转动中...' : '惊喜扭蛋机'}
            </h2>
            <svg className="gacha-machine-svg" viewBox="0 0 280 300" role="img" aria-label="惊喜扭蛋机">
              <defs>
                <radialGradient id="gm-glass" cx="35%" cy="28%" r="70%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
                  <stop offset="55%" stopColor="#e8f6ff" stopOpacity="0.55" />
                  <stop offset="100%" stopColor="#c5e4fa" stopOpacity="0.72" />
                </radialGradient>
                <linearGradient id="gm-body" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f48fb1" />
                  <stop offset="100%" stopColor="#c94f7c" />
                </linearGradient>
              </defs>

              {/* Soft shadow */}
              <ellipse cx="140" cy="276" rx="82" ry="12" fill="rgba(72,30,52,0.18)" />

              <g className={isRolling ? 'gacha-machine-shake' : ''}>
                {/* Top crown lid */}
                <path d="M98,38 Q140,14 182,38 L174,52 L106,52 Z" fill="#f7c84d" stroke="#8a5a18" strokeWidth="3" />
                <circle cx="140" cy="24" r="8" fill="#fff4b8" stroke="#8a5a18" strokeWidth="2.4" />

                {/* Glass globe */}
                <circle cx="140" cy="108" r="64" fill="url(#gm-glass)" stroke="#b8768f" strokeWidth="3.5" />

                {/* Colorful capsules inside dome */}
                {CAPSULE_COLORS.map((cap, idx) => (
                  <g key={idx} className={isRolling ? `gacha-ball ${cap.cls}` : ''}>
                    <circle cx={cap.x} cy={cap.y} r="15" fill={cap.bot} stroke="#784d62" strokeWidth="2" />
                    <path d={`M${cap.x - 15},${cap.y} A15,15 0 0 1 ${cap.x + 15},${cap.y} Z`} fill={cap.top} stroke="#784d62" strokeWidth="1.8" />
                    <circle cx={cap.x - 5} cy={cap.y - 5} r="3" fill="#ffffff" opacity="0.75" />
                  </g>
                ))}

                {/* Glass highlight arc */}
                <path d="M96,76 A52,52 0 0 1 136,52" fill="none" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" opacity="0.82" />

                {/* Machine base cabinet */}
                <path d="M74,160 L206,160 L216,264 Q216,274 202,274 L78,274 Q64,274 64,264 Z" fill="url(#gm-body)" stroke="#7a2c4b" strokeWidth="3.5" />
                <rect x="70" y="154" width="140" height="16" rx="8" fill="#ffd966" stroke="#8a5a18" strokeWidth="2.5" />

                {/* Rotating brass crank knob */}
                <g className={isRolling ? 'gacha-knob-spin' : ''} transform="translate(140, 198)">
                  <circle cx="0" cy="0" r="22" fill="#fff3d1" stroke="#8a5a18" strokeWidth="3" />
                  <rect x="-18" y="-5" width="36" height="10" rx="5" fill="#f2b838" stroke="#8a5a18" strokeWidth="2.2" />
                  <circle cx="0" cy="0" r="6" fill="#fffdf5" stroke="#8a5a18" strokeWidth="2" />
                </g>

                {/* Dispenser chute */}
                <rect x="108" y="232" width="64" height="34" rx="10" fill="#5e243c" stroke="#f7c84d" strokeWidth="2.5" />
              </g>

              {/* Dropping glowing prize capsule while rolling */}
              {isRolling && (
                <g className="gacha-drop-capsule">
                  <circle cx="140" cy="252" r="20" fill={bestColor} opacity="0.28" />
                  <circle cx="140" cy="252" r="14" fill="#ffffff" stroke="#5e243c" strokeWidth="2.2" />
                  <path d="M126,252 A14,14 0 0 1 154,252 Z" fill={bestColor} stroke="#5e243c" strokeWidth="2" />
                  <circle cx="135" cy="247" r="3" fill="#ffffff" opacity="0.8" />
                </g>
              )}
            </svg>

            <button
              className="button primary gacha-single-btn"
              disabled={busy || isRolling}
              onClick={() => void handleSpin()}
            >
              <Gem size={18} fill="currentColor" />
              <span>{isRolling ? '扭蛋中...' : `扭蛋一次（${GACHA_CONFIG.singleDiamondCost} 钻石）`}</span>
            </button>
          </div>
        ) : outcome ? (
          <div className="gacha-reveal-stage">
            <div className="gacha-modal-head">
              <Sparkles size={26} />
              <h2 id="gacha-machine-title">惊喜扭蛋开箱！</h2>
            </div>

            <div className="gacha-result-grid count-1">
              <div className={`gacha-result-card tier-${outcome.tier}`}>
                <div className="gacha-result-badges">
                  <span className="tier-pill" style={{ background: TIER_META[outcome.tier].color }}>
                    {TIER_META[outcome.tier].stars}
                  </span>
                  {outcome.isNew && <span className="new-pill">新图鉴</span>}
                  {outcome.item.gachaOnly && <span className="limited-pill">限定</span>}
                </div>
                <div className="gacha-result-art">
                  <DollhouseItemGraphic item={outcome.item} />
                </div>
                <strong>{outcome.item.name}</strong>
                <small>{outcome.item.familyName}</small>
                {outcome.isDuplicateRefund ? (
                  <span className="gacha-refund-tag">
                    <Gem size={12} fill="currentColor" /> 重复返还 +{outcome.convertedCandy} 糖果
                  </span>
                ) : (
                  <span className="gacha-kept-tag">已收入储物箱</span>
                )}
              </div>
            </div>

            <button
              className="button primary gacha-single-btn"
              onClick={() => {
                setOutcome(undefined)
                setPhase('idle')
              }}
            >
              太棒了，收下礼物
            </button>
          </div>
        ) : null}
      </div>
    </div>
  )
}
