import { useEffect, useState } from 'react'
import { ArrowLeft, Sparkles, Timer } from 'lucide-react'
import type { AvatarAppearance } from '../../types'
import PrincessScene from '../dressup/PrincessScene'
import type { DollhouseItem } from './catalog'
import { PLAYGROUND_PLAY_DURATION_SECONDS } from './service'

interface PlaygroundPlayViewProps {
  item: DollhouseItem
  appearance: AvatarAppearance
  durationSeconds?: number
  onFinish: () => void
}

function getActivityLabel(tier: number, elapsed: number): string {
  if (tier === 1) return '正在开心地荡秋千！'
  if (tier === 2) return '正在顺着粉色滑梯滑下来！'
  if (tier === 3) return elapsed < 15 ? '正在右侧秋千架荡秋千！' : '正在爬上木屋滑蓝色滑梯！'
  if (elapsed < 10) return '正在城堡吊桥下荡秋千！'
  if (elapsed < 20) return '正在双塔空中吊桥上开心漫步！'
  return '正在童话游乐场畅玩滑梯！'
}

function PlaygroundBackdrop({ tier }: { tier: number }) {
  return (
    <svg className="pg-backdrop-svg" viewBox="0 0 1000 620" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="pg-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#62bdf7" />
          <stop offset="56%" stopColor="#bce7ff" />
          <stop offset="100%" stopColor="#fff4de" />
        </linearGradient>
        <linearGradient id="pg-lawn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#93db5c" />
          <stop offset="55%" stopColor="#77c344" />
          <stop offset="100%" stopColor="#5aa630" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="1000" height="390" fill="url(#pg-sky)" />
      {/* Sun & warm rays */}
      <circle cx="860" cy="88" r="46" fill="#fff2a6" opacity="0.92" />
      <circle cx="860" cy="88" r="76" fill="#fff2a6" opacity="0.25" />
      {/* Drifting fluffy clouds */}
      <g className="dollhouse-cloud" fill="#ffffff" opacity="0.92">
        <ellipse cx="180" cy="96" rx="76" ry="26" />
        <ellipse cx="232" cy="84" rx="52" ry="24" />
        <ellipse cx="136" cy="94" rx="44" ry="18" />
      </g>
      <g className="dollhouse-cloud slow" fill="#ffffff" opacity="0.86">
        <ellipse cx="560" cy="78" rx="68" ry="22" />
        <ellipse cx="608" cy="68" rx="44" ry="20" />
      </g>
      {/* Distant rolling hills & park trees */}
      <path d="M0 370 Q220 296 470 356 Q720 302 1000 364 L1000 420 L0 420 Z" fill="#9fe070" opacity="0.72" />
      <g fill="#61b144" opacity="0.8">
        <circle cx="82" cy="348" r="56" />
        <circle cx="152" cy="360" r="42" />
        <circle cx="878" cy="350" r="58" />
        <circle cx="944" cy="364" r="44" />
      </g>
      {/* Sunlit park lawn */}
      <rect x="0" y="382" width="1000" height="238" fill="url(#pg-lawn)" />
      <ellipse cx="500" cy="526" rx="340" ry="68" fill="#bce87c" opacity="0.38" />
      {/* Festive overhead bunting for T3 & T4 */}
      {tier >= 3 && (
        <g>
          <path d="M40 30 Q500 112 960 30" fill="none" stroke="#b9865c" strokeWidth="3" />
          {[140, 230, 320, 410, 500, 590, 680, 770, 860].map((bx, i) => {
            const colors = ['#ff85b3', '#ffd95a', '#75ccff', '#c996ff', '#7ce3a1']
            const by = 32 + Math.sin((i + 1) / 10 * Math.PI) * 52
            return (
              <polygon
                key={bx}
                points={`${bx - 16},${by} ${bx + 16},${by + 2} ${bx},${by + 26}`}
                fill={colors[i % colors.length]}
                opacity="0.92"
              />
            )
          })}
        </g>
      )}
    </svg>
  )
}

function SwingPlayStage({ appearance, waveKey }: { appearance: AvatarAppearance; waveKey: number }) {
  return (
    <div className="pg-facility-stage pg-stage-swing">
      {/* Back wooden A-frame & top beam */}
      <svg className="pg-facility-svg pg-layer-back" viewBox="0 0 800 560" aria-hidden="true">
        <ellipse cx="400" cy="500" rx="235" ry="30" fill="rgba(42, 84, 26, 0.24)" />
        <line x1="220" y1="88" x2="275" y2="480" stroke="#99643a" strokeWidth="18" strokeLinecap="round" />
        <line x1="580" y1="88" x2="525" y2="480" stroke="#99643a" strokeWidth="18" strokeLinecap="round" />
        <line x1="172" y1="88" x2="628" y2="88" stroke="#c98e5d" strokeWidth="24" strokeLinecap="round" />
      </svg>

      {/* Swinging pendulum with chains, pink seat & dressed-up princess */}
      <div className="pg-swing-pendulum">
        <svg className="pg-swing-chains" viewBox="0 0 800 560" aria-hidden="true">
          <line x1="336" y1="92" x2="324" y2="392" stroke="#7d7268" strokeWidth="7" strokeDasharray="10 6" />
          <line x1="464" y1="92" x2="476" y2="392" stroke="#7d7268" strokeWidth="7" strokeDasharray="10 6" />
          <polygon points="300,388 500,388 514,414 286,414" fill="#f29db6" stroke="#6a4b3d" strokeWidth="4" />
          <rect x="286" y="414" width="228" height="16" rx="6" fill="#d97592" stroke="#6a4b3d" strokeWidth="3.5" />
        </svg>
        <div className="pg-avatar-slot pg-avatar-on-swing">
          <PrincessScene appearance={appearance} waveKey={waveKey} embedMode legBend="sit" />
        </div>
      </div>

      {/* Front A-frame wooden legs for 2.5D depth */}
      <svg className="pg-facility-svg pg-layer-front" viewBox="0 0 800 560" aria-hidden="true">
        <line x1="220" y1="88" x2="148" y2="500" stroke="#c98e5d" strokeWidth="20" strokeLinecap="round" />
        <line x1="580" y1="88" x2="652" y2="500" stroke="#c98e5d" strokeWidth="20" strokeLinecap="round" />
        <circle cx="220" cy="88" r="12" fill="#e6be94" stroke="#8a562d" strokeWidth="3" />
        <circle cx="580" cy="88" r="12" fill="#e6be94" stroke="#8a562d" strokeWidth="3" />
      </svg>
    </div>
  )
}

function SlidePlayStage({ appearance, waveKey }: { appearance: AvatarAppearance; waveKey: number }) {
  return (
    <div className="pg-facility-stage pg-stage-slide">
      <svg className="pg-facility-svg pg-layer-back" viewBox="0 0 800 560" aria-hidden="true">
        <ellipse cx="400" cy="505" rx="280" ry="32" fill="rgba(42, 84, 26, 0.24)" />
        {/* Wooden ladder & top deck */}
        <line x1="230" y1="145" x2="165" y2="498" stroke="#b87e4f" strokeWidth="18" strokeLinecap="round" />
        <line x1="305" y1="145" x2="262" y2="498" stroke="#9c663b" strokeWidth="16" strokeLinecap="round" />
        {[218, 286, 354, 422].map((ry, i) => (
          <line key={ry} x1={216 - i * 13} y1={ry} x2={296 - i * 9} y2={ry} stroke="#d9a574" strokeWidth="14" strokeLinecap="round" />
        ))}
        <polygon points="212,150 335,134 360,160 238,176" fill="#e6be94" stroke="#6a4b3d" strokeWidth="4" />
        <path d="M220,152 L220,88 L328,74 L328,138" fill="none" stroke="#c98e5d" strokeWidth="13" strokeLinejoin="round" />
        {/* Curved pastel pink slide chute */}
        <path d="M312,162 Q465,180 645,468 L560,498 Q405,244 275,196 Z" fill="#f59ab4" stroke="#6a4b3d" strokeWidth="5" />
        <path d="M306,174 Q444,194 615,468 L576,482 Q415,236 286,196 Z" fill="#ffd9e4" opacity="0.74" />
        <line x1="585" y1="436" x2="585" y2="504" stroke="#b87e4f" strokeWidth="16" strokeLinecap="round" />
      </svg>

      {/* Princess climbing ladder -> cheering at top -> sliding down pink chute with bent legs */}
      <div className="pg-avatar-slot pg-avatar-slide-loop">
        <PrincessScene appearance={appearance} waveKey={waveKey} embedMode legBend="right" />
      </div>
    </div>
  )
}

function ComboPlayStage({
  appearance,
  waveKey,
  elapsed
}: {
  appearance: AvatarAppearance
  waveKey: number
  elapsed: number
}) {
  const isSwinging = elapsed < 15
  return (
    <div className="pg-facility-stage pg-stage-combo">
      <svg className="pg-facility-svg pg-layer-back" viewBox="0 0 800 560" aria-hidden="true">
        <ellipse cx="400" cy="508" rx="330" ry="34" fill="rgba(42, 84, 26, 0.25)" />
        {/* Left Wooden Play-Tower with pink roof */}
        <rect x="220" y="198" width="168" height="304" fill="#d9a677" stroke="#6a4b3d" strokeWidth="5" />
        <rect x="252" y="340" width="102" height="162" fill="#9c6b43" opacity="0.35" />
        <polygon points="186,210 304,92 422,210" fill="#e87a98" stroke="#6a4b3d" strokeWidth="5.5" strokeLinejoin="round" />
        <rect x="220" y="210" width="168" height="86" fill="#fff2e2" stroke="#6a4b3d" strokeWidth="4.5" />
        <line x1="270" y1="210" x2="270" y2="296" stroke="#6a4b3d" strokeWidth="4.5" />
        <line x1="336" y1="210" x2="336" y2="296" stroke="#6a4b3d" strokeWidth="4.5" />
        {/* Left sky-blue curved slide */}
        <path d="M226,282 Q132,324 68,482 L134,506 Q188,368 258,320 Z" fill="#7dcbf0" stroke="#6a4b3d" strokeWidth="5" />
        <path d="M226,294 Q146,336 90,482 L118,492 Q172,362 246,314 Z" fill="#d9f3ff" opacity="0.72" />
        {/* Right extended swing beam & A-frame */}
        <line x1="388" y1="224" x2="720" y2="224" stroke="#b87e4f" strokeWidth="20" strokeLinecap="round" />
        <line x1="696" y1="224" x2="742" y2="500" stroke="#b87e4f" strokeWidth="18" strokeLinecap="round" />
        <line x1="696" y1="224" x2="646" y2="486" stroke="#99643a" strokeWidth="15" strokeLinecap="round" />
        {/* Empty second swing on far right */}
        <line x1="612" y1="234" x2="606" y2="412" stroke="#7d7268" strokeWidth="5" />
        <line x1="654" y1="234" x2="660" y2="412" stroke="#7d7268" strokeWidth="5" />
        <rect x="596" y="408" width="74" height="18" rx="6" fill="#f7be4f" stroke="#6a4b3d" strokeWidth="4" />
      </svg>

      {isSwinging ? (
        <div className="pg-combo-swing-pendulum">
          <svg className="pg-swing-chains" viewBox="0 0 800 560" aria-hidden="true">
            <line x1="478" y1="234" x2="472" y2="412" stroke="#7d7268" strokeWidth="5.5" />
            <line x1="538" y1="234" x2="544" y2="412" stroke="#7d7268" strokeWidth="5.5" />
            <rect x="458" y="408" width="100" height="20" rx="6" fill="#f7be4f" stroke="#6a4b3d" strokeWidth="4" />
          </svg>
          <div className="pg-avatar-slot pg-avatar-combo-swing">
            <PrincessScene appearance={appearance} waveKey={waveKey} embedMode legBend="sit" />
          </div>
        </div>
      ) : (
        <div className="pg-avatar-slot pg-avatar-combo-slide">
          <PrincessScene appearance={appearance} waveKey={waveKey} embedMode legBend="left" />
        </div>
      )}
    </div>
  )
}

function GrandPlaygroundStage({
  appearance,
  waveKey,
  elapsed
}: {
  appearance: AvatarAppearance
  waveKey: number
  elapsed: number
}) {
  const phase = elapsed < 10 ? 'swing' : elapsed < 20 ? 'bridge' : 'slide'
  return (
    <div className="pg-facility-stage pg-stage-grand">
      <svg className="pg-facility-svg pg-layer-back" viewBox="0 0 800 560" aria-hidden="true">
        <ellipse cx="400" cy="512" rx="355" ry="36" fill="rgba(42, 84, 26, 0.25)" />
        {/* Connecting wooden rope bridge */}
        <path d="M294,254 Q400,294 506,254 L506,308 Q400,348 294,308 Z" fill="#e6be8a" stroke="#6a4b3d" strokeWidth="4.5" />
        <path d="M294,218 Q400,256 506,218" fill="none" stroke="#6a4b3d" strokeWidth="4.5" />
        {/* Left Pink Castle Tower */}
        <rect x="164" y="176" width="136" height="328" fill="#f7e2c8" stroke="#6a4b3d" strokeWidth="5" />
        <polygon points="140,188 232,76 324,188" fill="#f0789c" stroke="#6a4b3d" strokeWidth="5.5" strokeLinejoin="round" />
        <line x1="232" y1="76" x2="232" y2="30" stroke="#c89020" strokeWidth="6" />
        <polygon points="232,30 282,46 232,62" fill="#ffd95a" stroke="#c89020" strokeWidth="3" />
        {/* Right Sky-Blue Castle Tower */}
        <rect x="500" y="156" width="142" height="348" fill="#f7e2c8" stroke="#6a4b3d" strokeWidth="5" />
        <polygon points="476,168 571,52 666,168" fill="#73b8f0" stroke="#6a4b3d" strokeWidth="5.5" strokeLinejoin="round" />
        <line x1="571" y1="52" x2="571" y2="12" stroke="#c89020" strokeWidth="6" />
        <polygon points="571,12 622,28 571,44" fill="#f79ac4" stroke="#6a4b3d" strokeWidth="3" />
        {/* Left pink curved slide */}
        <path d="M170,278 Q104,332 58,488 L122,510 Q158,376 208,314 Z" fill="#f59ab4" stroke="#6a4b3d" strokeWidth="5" />
        {/* Right sky-blue curved slide */}
        <path d="M636,272 Q700,328 746,488 L682,510 Q646,374 596,310 Z" fill="#7dcbf0" stroke="#6a4b3d" strokeWidth="5" />
      </svg>

      {phase === 'swing' && (
        <div className="pg-grand-swing-pendulum">
          <svg className="pg-swing-chains" viewBox="0 0 800 560" aria-hidden="true">
            <line x1="358" y1="312" x2="352" y2="444" stroke="#7d7268" strokeWidth="5" />
            <line x1="442" y1="312" x2="448" y2="444" stroke="#7d7268" strokeWidth="5" />
            <rect x="336" y="440" width="128" height="22" rx="7" fill="#ffd45a" stroke="#6a4b3d" strokeWidth="4" />
          </svg>
          <div className="pg-avatar-slot pg-avatar-grand-swing">
            <PrincessScene appearance={appearance} waveKey={waveKey} embedMode legBend="sit" />
          </div>
        </div>
      )}

      {phase === 'bridge' && (
        <div className="pg-avatar-slot pg-avatar-grand-bridge">
          <PrincessScene appearance={appearance} waveKey={waveKey} embedMode />
        </div>
      )}

      {phase === 'slide' && (
        <div className="pg-avatar-slot pg-avatar-grand-slide">
          <PrincessScene appearance={appearance} waveKey={waveKey} embedMode legBend="left" />
        </div>
      )}
    </div>
  )
}

export default function PlaygroundPlayView({
  item,
  appearance,
  durationSeconds = PLAYGROUND_PLAY_DURATION_SECONDS,
  onFinish
}: PlaygroundPlayViewProps) {
  const [remaining, setRemaining] = useState(durationSeconds)
  const [waveKey, setWaveKey] = useState(1)

  useEffect(() => {
    setRemaining(durationSeconds)
    const timer = window.setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 1_000)

    const waveTimer = window.setInterval(() => {
      setWaveKey((k) => k + 1)
    }, 4_000)

    return () => {
      window.clearInterval(timer)
      window.clearInterval(waveTimer)
    }
  }, [durationSeconds, item.id])

  useEffect(() => {
    if (remaining <= 0) {
      onFinish()
    }
  }, [onFinish, remaining])

  const elapsed = durationSeconds - remaining
  const progressPct = Math.max(0, Math.min(100, (remaining / durationSeconds) * 100))

  return (
    <div className="playground-play-overlay" role="dialog" aria-modal="true" aria-label={`正在玩耍：${item.name}`}>
      <PlaygroundBackdrop tier={item.tier} />

      <header className="playground-play-hud">
        <button className="playground-exit-btn" onClick={onFinish}>
          <ArrowLeft size={18} />
          <span>提前返回</span>
        </button>

        <div className="playground-title-pill">
          <Sparkles size={17} />
          <strong>{item.name}</strong>
          <span>· {getActivityLabel(item.tier, elapsed)}</span>
        </div>

        <div className="playground-timer-pill" aria-live="polite">
          <Timer size={17} />
          <strong>剩余 {remaining} 秒</strong>
        </div>
      </header>

      <div className="playground-progress-track" aria-hidden="true">
        <div className="playground-progress-fill" style={{ width: `${progressPct}%` }} />
      </div>

      <main className="playground-play-main">
        {item.tier === 1 ? (
          <SwingPlayStage appearance={appearance} waveKey={waveKey} />
        ) : item.tier === 2 ? (
          <SlidePlayStage appearance={appearance} waveKey={waveKey} />
        ) : item.tier === 3 ? (
          <ComboPlayStage appearance={appearance} waveKey={waveKey} elapsed={elapsed} />
        ) : (
          <GrandPlaygroundStage appearance={appearance} waveKey={waveKey} elapsed={elapsed} />
        )}

        {/* Cheerful floating sparkles */}
        <span className="pg-sparkle pg-sp-1" aria-hidden="true">✦</span>
        <span className="pg-sparkle pg-sp-2" aria-hidden="true">✿</span>
        <span className="pg-sparkle pg-sp-3" aria-hidden="true">✦</span>
        <span className="pg-sparkle pg-sp-4" aria-hidden="true">♪</span>
      </main>
    </div>
  )
}
