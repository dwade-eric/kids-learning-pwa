import { useEffect, useRef, useState } from 'react'
import { Gift, Sparkles, Volume2, VolumeX, X } from 'lucide-react'
import type { DollhouseItem } from './catalog'
import DollhouseItemGraphic from './DollhouseItemGraphic'

interface ChristmasFestivalViewProps {
  santaItem: DollhouseItem
  onClaimGift: () => Promise<DollhouseItem | undefined>
  onOpenStorage: () => void
  onClose: () => void
}

type FestivalPhase = 'approaching' | 'circling' | 'gift-ready' | 'opened'

// Jingle Bells cheerful music-box melody: [frequencyHz, durationBeats]
const JINGLE_BELLS_NOTES: ReadonlyArray<[number, number]> = [
  [659.25, 1], [659.25, 1], [659.25, 2],
  [659.25, 1], [659.25, 1], [659.25, 2],
  [659.25, 1], [783.99, 1], [523.25, 1.5], [587.33, 0.5], [659.25, 4],
  [698.46, 1], [698.46, 1], [698.46, 1.5], [698.46, 0.5],
  [698.46, 1], [659.25, 1], [659.25, 1], [659.25, 0.5], [659.25, 0.5],
  [659.25, 1], [587.33, 1], [587.33, 1], [659.25, 1], [587.33, 2], [783.99, 2],
  [659.25, 1], [659.25, 1], [659.25, 2],
  [659.25, 1], [659.25, 1], [659.25, 2],
  [659.25, 1], [783.99, 1], [523.25, 1.5], [587.33, 0.5], [659.25, 4],
  [698.46, 1], [698.46, 1], [698.46, 1.5], [698.46, 0.5],
  [698.46, 1], [659.25, 1], [659.25, 1], [659.25, 0.5], [659.25, 0.5],
  [783.99, 1], [783.99, 1], [698.46, 1], [587.33, 1], [523.25, 4]
]

const SNOWFLAKES = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  x: (i * 37 + 19) % 980 + 10,
  y0: (i * 53 + 11) % 560,
  r: 2.2 + (i % 4) * 1.1,
  speed: 26 + (i % 5) * 9,
  drift: 14 + (i % 3) * 8,
  phase: i * 0.7
}))

const STARS = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  x: (i * 43 + 27) % 960 + 20,
  y: 22 + ((i * 29) % 175),
  r: 1.5 + (i % 3) * 0.9,
  delay: (i % 6) * 0.4
}))

function playCelebrationChime(ctx: AudioContext) {
  const now = ctx.currentTime
  const chord = [523.25, 659.25, 783.99, 1046.5, 1318.5]
  chord.forEach((freq, idx) => {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(freq, now + idx * 0.08)
    gain.gain.setValueAtTime(0.001, now + idx * 0.08)
    gain.gain.exponentialRampToValueAtTime(0.14, now + idx * 0.08 + 0.03)
    gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.65)
    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now + idx * 0.08)
    osc.stop(now + idx * 0.08 + 0.7)
  })
}

/**
 * Full-screen interactive Christmas Festival stage for Santa Claus (【过节】):
 * 1. Santa & glowing red-nosed reindeer approach from deep snowy forest (0-4s)
 * 2. Cheerfully circle around the clearing 2.5 laps with sparkles & Jingle Bells music (4-10s)
 * 3. Present a glowing Christmas gift box for the child to tap and unwrap
 * 4. Award an exclusive Christmas decoration directly into the storage box
 */
export default function ChristmasFestivalView({
  santaItem,
  onClaimGift,
  onOpenStorage,
  onClose
}: ChristmasFestivalViewProps) {
  const [elapsed, setElapsed] = useState(0)
  const [phase, setPhase] = useState<FestivalPhase>('approaching')
  const [muted, setMuted] = useState(false)
  const [claiming, setClaiming] = useState(false)
  const [rewardItem, setRewardItem] = useState<DollhouseItem | undefined>(undefined)

  const audioCtxRef = useRef<AudioContext | null>(null)
  const mutedRef = useRef(false)
  mutedRef.current = muted

  // Smooth 60fps animation clock
  useEffect(() => {
    const startMs = performance.now()
    let rafId = 0
    const tick = (now: number) => {
      const sec = (now - startMs) / 1000
      setElapsed(sec)
      setPhase((prev) => {
        if (prev === 'opened') return prev
        if (sec < 4.0) return 'approaching'
        if (sec < 10.0) return 'circling'
        return 'gift-ready'
      })
      rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [])

  // Web Audio Jingle Bells music-box + sleigh-bell loop
  useEffect(() => {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AudioCtx) return
    let ctx: AudioContext | null = null
    try {
      ctx = new AudioCtx()
      audioCtxRef.current = ctx
    } catch {
      return
    }

    let noteIndex = 0
    let timerId = 0
    const beatMs = 240

    const scheduleNext = () => {
      if (!ctx || ctx.state === 'closed') return
      const [freq, beats] = JINGLE_BELLS_NOTES[noteIndex % JINGLE_BELLS_NOTES.length]
      noteIndex += 1

      if (!mutedRef.current) {
        if (ctx.state === 'suspended') {
          void ctx.resume()
        }
        const now = ctx.currentTime
        const dur = (beats * beatMs) / 1000

        // Music-box primary chime
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()
        osc.type = 'triangle'
        osc.frequency.setValueAtTime(freq, now)
        gain.gain.setValueAtTime(0.001, now)
        gain.gain.exponentialRampToValueAtTime(0.11, now + 0.02)
        gain.gain.exponentialRampToValueAtTime(0.001, now + Math.max(0.18, dur * 0.95))
        osc.connect(gain)
        gain.connect(ctx.destination)
        osc.start(now)
        osc.stop(now + Math.max(0.2, dur))

        // Soft octave harmonic sparkle
        const harmonic = ctx.createOscillator()
        const hGain = ctx.createGain()
        harmonic.type = 'sine'
        harmonic.frequency.setValueAtTime(freq * 2, now)
        hGain.gain.setValueAtTime(0.001, now)
        hGain.gain.exponentialRampToValueAtTime(0.032, now + 0.015)
        hGain.gain.exponentialRampToValueAtTime(0.001, now + Math.min(0.22, dur * 0.6))
        harmonic.connect(hGain)
        hGain.connect(ctx.destination)
        harmonic.start(now)
        harmonic.stop(now + Math.min(0.24, dur))
      }

      timerId = window.setTimeout(scheduleNext, beats * beatMs)
    }

    scheduleNext()
    return () => {
      window.clearTimeout(timerId)
      if (ctx && ctx.state !== 'closed') {
        void ctx.close()
      }
      audioCtxRef.current = null
    }
  }, [])

  const handleUnwrapGift = async () => {
    if (claiming || phase !== 'gift-ready') return
    setClaiming(true)
    try {
      const reward = await onClaimGift()
      if (reward) {
        setRewardItem(reward)
        setPhase('opened')
        if (!mutedRef.current && audioCtxRef.current && audioCtxRef.current.state !== 'closed') {
          if (audioCtxRef.current.state === 'suspended') {
            await audioCtxRef.current.resume()
          }
          playCelebrationChime(audioCtxRef.current)
        }
      }
    } finally {
      setClaiming(false)
    }
  }

  // Compute Santa & Reindeer sleigh position, scale, facing direction, and bounce
  let sleighX = 500
  let sleighY = 390
  let sleighScale = 1
  let facing = 1 // 1 = facing right, -1 = facing left
  const trotBounce = Math.sin(elapsed * 8.5) * 6

  if (elapsed < 4.0) {
    // Stage 1: Approach from deep snowy forest path
    const p = elapsed / 4.0
    const ease = 1 - Math.pow(1 - p, 2.2)
    sleighX = 500 + Math.sin(p * Math.PI * 2) * (58 * (1 - p * 0.45))
    sleighY = 278 + ease * 145
    sleighScale = 0.24 + ease * 0.72
    facing = Math.cos(p * Math.PI * 2) >= 0 ? 1 : -1
  } else if (elapsed < 10.0) {
    // Stage 2: Circle around the snowy clearing for 2.5 joyful laps
    const p = (elapsed - 4.0) / 6.0
    const angle = -Math.PI / 2 + p * Math.PI * 5 // 2.5 full revolutions
    sleighX = 500 + Math.cos(angle) * 295
    sleighY = 400 + Math.sin(angle) * 86
    // Perspective depth: larger when closer (sin > 0), smaller when farther (sin < 0)
    const depthFactor = (Math.sin(angle) + 1) / 2 // 0 (far) .. 1 (near)
    sleighScale = 0.62 + depthFactor * 0.46
    // Velocity in X is -sin(angle)
    facing = -Math.sin(angle) >= 0 ? 1 : -1
  } else {
    // Stage 3 & 4: Parked cheerfully at center stage
    const settle = Math.min(1, (elapsed - 10.0) / 0.8)
    const startX = 500
    const startY = 486
    sleighX = startX
    sleighY = startY + (370 - startY) * settle
    sleighScale = 1.05
    facing = 1
  }

  const subtitle =
    phase === 'approaching'
      ? `🔔 叮叮当！「${santaItem.name}」和红鼻子驯鹿正从雪夜森林深处走来...`
      : phase === 'circling'
        ? '✨ 圣诞老人和驯鹿绕着森林欢快转圈，撒下漫天星光与雪花！'
        : phase === 'gift-ready'
          ? '🎁 圣诞老人送上了一件神秘圣诞礼物，快点击礼盒拆开吧！'
          : `🎉 恭喜获得「${rewardItem?.name ?? '圣诞装饰'}」！已放入储物箱，可挂在室内或摆放在户外哦~`

  return (
    <div className="christmas-festival-overlay" role="dialog" aria-modal="true" aria-label="圣诞老人过节互动">
      <div className="christmas-festival-stage">
        {/* Top HUD */}
        <div className="christmas-festival-hud">
          <div className="christmas-festival-badge">
            <Sparkles size={16} />
            <span>圣诞奇妙夜 · {santaItem.name}</span>
          </div>
          <div className="christmas-festival-actions">
            <button
              type="button"
              className="christmas-hud-btn"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? '开启圣诞音乐' : '静音'}
            >
              {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
              <span>{muted ? '已静音' : '圣诞音乐'}</span>
            </button>
            <button
              type="button"
              className="christmas-hud-btn close-btn"
              onClick={onClose}
              aria-label="退出过节画面"
            >
              <X size={18} />
              <span>返回</span>
            </button>
          </div>
        </div>

        {/* Full-bleed Snowy Night Forest SVG Stage */}
        <svg className="christmas-festival-svg" viewBox="0 0 1000 620" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="xf-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0d1b3e" />
              <stop offset="48%" stopColor="#1c356b" />
              <stop offset="100%" stopColor="#35589a" />
            </linearGradient>
            <radialGradient id="xf-moon" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff9d6" />
              <stop offset="65%" stopColor="#ffe899" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#ffe899" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="xf-snow-hill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#eef7ff" />
              <stop offset="55%" stopColor="#d7ecff" />
              <stop offset="100%" stopColor="#b9d8f5" />
            </linearGradient>
            <linearGradient id="xf-path" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#cfe5fa" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.95" />
            </linearGradient>
            <radialGradient id="xf-gift-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff2a6" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#ff9bd2" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#ff9bd2" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Starry midnight sky */}
          <rect x="0" y="0" width="1000" height="620" fill="url(#xf-sky)" />

          {/* Twinkling sky stars */}
          {STARS.map((s) => (
            <circle
              key={s.id}
              cx={s.x}
              cy={s.y}
              r={s.r}
              fill="#fff8d6"
              opacity={0.45 + 0.55 * Math.abs(Math.sin(elapsed * 2 + s.delay))}
            />
          ))}

          {/* Glowing crescent moon */}
          <circle cx="835" cy="96" r="68" fill="url(#xf-moon)" />
          <circle cx="835" cy="96" r="32" fill="#fff7cc" />
          <circle cx="850" cy="88" r="27" fill="#172d5e" />

          {/* Distant snowy mountain hills */}
          <path d="M0,315 Q220,210 460,285 T1000,265 L1000,620 L0,620 Z" fill="#23417a" opacity="0.72" />
          <path d="M0,335 Q300,255 540,315 T1000,305 L1000,620 L0,620 Z" fill="#2e528f" opacity="0.78" />

          {/* Back snow-covered pine forest silhouettes */}
          {[70, 155, 240, 330, 670, 760, 845, 930].map((tx, idx) => {
            const h = 115 + (idx % 3) * 26
            const baseY = 338 + (idx % 2) * 14
            return (
              <g key={tx} transform={`translate(${tx}, ${baseY})`}>
                <rect x="-7" y="-12" width="14" height="24" fill="#4f3324" />
                <polygon points={`0,${-h} -38,${-h * 0.35} 38,${-h * 0.35}`} fill="#245746" />
                <polygon points={`0,${-h * 0.72} -48,${-6} 48,${-6}`} fill="#1e4a3b" />
                {/* Snow caps on pine branches */}
                <polygon points={`0,${-h} -18,${-h * 0.68} 18,${-h * 0.68}`} fill="#e8f5ff" />
                <path d={`M-24,${-h * 0.35} Q0,${-h * 0.25} 24,${-h * 0.35}`} fill="none" stroke="#e8f5ff" strokeWidth="6" strokeLinecap="round" />
              </g>
            )
          })}

          {/* Snowy clearing ground */}
          <path d="M0,330 Q260,295 500,320 T1000,330 L1000,620 L0,620 Z" fill="url(#xf-snow-hill)" />

          {/* Winding snowy forest trail leading from far woods to center clearing */}
          <path
            d="M476,308 Q528,342 468,386 T500,520 Q560,565 620,620 L380,620 Q435,555 462,485 T486,308 Z"
            fill="url(#xf-path)"
          />

          {/* Subtle golden fairy circle on the snow during circling phase */}
          {phase === 'circling' && (
            <ellipse
              cx="500"
              cy="435"
              rx="300"
              ry="84"
              fill="none"
              stroke="#ffe580"
              strokeWidth="3"
              strokeDasharray="10 12"
              opacity={0.4 + 0.3 * Math.sin(elapsed * 4)}
            />
          )}

          {/* Foreground framing pine trees with warm fairy lights */}
          {[
            { x: 55, y: 540, s: 1.15 },
            { x: 945, y: 545, s: 1.15 }
          ].map((tree, idx) => (
            <g key={idx} transform={`translate(${tree.x}, ${tree.y}) scale(${tree.s})`}>
              <rect x="-10" y="-15" width="20" height="36" fill="#523322" />
              <polygon points="0,-185 -56,-75 56,-75" fill="#2b6b4c" />
              <polygon points="0,-130 -68,-10 68,-10" fill="#235c40" />
              <polygon points="0,-185 -26,-132 26,-132" fill="#f0f8ff" />
              {/* Warm twinkling tree lights */}
              <circle cx="-18" cy="-98" r="4.5" fill="#ffe166" className="xmas-light-a" />
              <circle cx="20" cy="-84" r="4.5" fill="#ff7aa2" className="xmas-light-b" />
              <circle cx="-28" cy="-42" r="4.5" fill="#70e4ff" className="xmas-light-b" />
              <circle cx="22" cy="-35" r="4.5" fill="#ffe166" className="xmas-light-a" />
            </g>
          ))}

          {/* Santa Claus & Reindeer Sleigh Parade Actor */}
          <g
            transform={`translate(${sleighX.toFixed(1)}, ${(sleighY + (phase === 'approaching' || phase === 'circling' ? trotBounce : Math.sin(elapsed * 2.5) * 3)).toFixed(1)}) scale(${(sleighScale * facing).toFixed(3)}, ${sleighScale.toFixed(3)})`}
          >
            {/* Ground shadow */}
            <ellipse cx="10" cy="48" rx="92" ry="18" fill="rgba(26, 56, 98, 0.24)" />

            {/* Sparkling stardust trail behind sleigh while moving */}
            {(phase === 'approaching' || phase === 'circling') && (
              <g opacity="0.88">
                <path d="M-125,20 Q-95,28 -68,14" fill="none" stroke="#ffe47a" strokeWidth="5" strokeLinecap="round" opacity="0.65" />
                <circle cx="-105" cy="14" r="4.5" fill="#fff4a3" />
                <circle cx="-128" cy="24" r="3.2" fill="#ff9bd2" />
                <circle cx="-88" cy="28" r="3.5" fill="#8ce6ff" />
              </g>
            )}

            {/* Golden harnesses */}
            <path d="M16,8 Q46,16 74,14" fill="none" stroke="#ffd866" strokeWidth="2.8" strokeDasharray="5 4" />

            {/* Glowing Red-Nosed Reindeer */}
            <g transform={`translate(90, 12) rotate(${(Math.sin(elapsed * 8.5) * 5).toFixed(1)})`}>
              {/* Running legs */}
              <path d="M-16,14 L-26,34 M-4,16 L-2,36 M10,14 L18,34 M20,12 L32,28" stroke="#8f5b38" strokeWidth="5.5" strokeLinecap="round" />
              <ellipse cx="-22" cy="2" rx="6" ry="3.8" fill="#f7e4cc" />
              <ellipse cx="2" cy="8" rx="24" ry="14" fill="#b87b4b" stroke="#7d4d2a" strokeWidth="2" />
              <ellipse cx="4" cy="12" rx="15" ry="7" fill="#f2d5b3" opacity="0.85" />
              {/* Festive collar & jingle bell */}
              <path d="M14,-3 Q22,7 27,-1" fill="none" stroke="#e32434" strokeWidth="5.2" strokeLinecap="round" />
              <circle cx="25" cy="6" r="4.2" fill="#ffd447" stroke="#a66f0e" strokeWidth="1.2" />
              {/* Head & glowing antlers */}
              <ellipse cx="26" cy="-14" rx="15" ry="12" fill="#c48654" stroke="#7d4d2a" strokeWidth="2" />
              <g stroke="#ffe066" strokeWidth="3.2" strokeLinecap="round" fill="none">
                <path d="M20,-24 L15,-42 M17,-34 L9,-37 M17,-37 L22,-44" />
                <path d="M28,-24 L33,-42 M31,-34 L39,-37 M31,-37 L26,-44" />
              </g>
              <circle cx="30" cy="-16" r="2.4" fill="#2e1d14" />
              <circle cx="31" cy="-17" r="0.8" fill="#ffffff" />
              {/* Rudolph bright glowing red nose */}
              <circle cx="41" cy="-12" r="10" fill="#ff4757" opacity="0.42" />
              <circle cx="41" cy="-12" r="4.4" fill="#ff2438" stroke="#a61422" strokeWidth="1.2" />
            </g>

            {/* Ornate Red-and-Gold Christmas Sleigh */}
            <g transform="translate(-32, 8)">
              {/* Gifts piled behind Santa */}
              <rect x="-54" y="-32" width="24" height="22" rx="3" fill="#52c4a8" stroke="#2d7a66" strokeWidth="1.6" />
              <rect x="-44" y="-32" width="4.5" height="22" fill="#ffe066" />
              <rect x="-54" y="-23" width="24" height="4.5" fill="#ffe066" />
              <rect x="-36" y="-44" width="22" height="20" rx="3" fill="#ff6ea8" stroke="#a8285b" strokeWidth="1.6" />
              <rect x="-27" y="-44" width="4" height="20" fill="#fff0a6" />

              {/* Santa seated & waving happily */}
              <g transform="translate(-2, -16)">
                <path d="M-24,20 C-26,0 -16,-10 0,-10 C16,-10 26,0 24,20 Z" fill="#e32434" stroke="#8f121e" strokeWidth="2" />
                <rect x="-4" y="-6" width="8" height="24" rx="3" fill="#ffffff" />
                {/* Waving arm */}
                <g transform={`rotate(${(Math.sin(elapsed * 6) * 14).toFixed(1)} 18 0)`}>
                  <path d="M18,-2 C30,-10 36,-22 32,-30" fill="none" stroke="#e32434" strokeWidth="11" strokeLinecap="round" />
                  <circle cx="32" cy="-29" r="5.5" fill="#ffffff" />
                  <circle cx="34" cy="-32" r="5" fill="#2e7d32" />
                </g>
                {/* Head & beard */}
                <circle cx="0" cy="-24" r="18" fill="#ffe0c8" stroke="#c99374" strokeWidth="1.5" />
                <ellipse cx="-9.5" cy="-21" rx="4" ry="2.5" fill="#ff8f9c" opacity="0.65" />
                <ellipse cx="9.5" cy="-21" rx="4" ry="2.5" fill="#ff8f9c" opacity="0.65" />
                <path d="M-9,-26 Q-6,-30 -3,-26 M3,-26 Q6,-30 9,-26" fill="none" stroke="#3b261d" strokeWidth="2.2" strokeLinecap="round" />
                <path d="M-18,-18 C-21,-2 -12,10 0,13 C12,10 21,-2 18,-18 C13,-12 6,-11 0,-12 C-6,-11 -13,-12 -18,-18 Z" fill="#ffffff" stroke="#cfdce8" strokeWidth="1.4" />
                <circle cx="0" cy="-20" r="3.2" fill="#f56e78" />
                {/* Santa Hat */}
                <path d="M-19,-34 C-16,-56 6,-62 20,-46 C26,-40 28,-32 30,-28 C22,-30 16,-36 12,-37 C6,-34 -10,-34 -19,-34 Z" fill="#e32434" stroke="#8f121e" strokeWidth="1.8" />
                <rect x="-20" y="-38" width="40" height="9" rx="4.5" fill="#ffffff" stroke="#cfdce8" strokeWidth="1.4" />
                <circle cx="31" cy="-28" r="5.8" fill="#ffffff" stroke="#cfdce8" strokeWidth="1.4" />
              </g>

              {/* Golden runners */}
              <path d="M-64,34 L42,34 C56,34 62,22 54,14" fill="none" stroke="#ffd866" strokeWidth="5.2" strokeLinecap="round" />
              <line x1="-38" y1="22" x2="-42" y2="34" stroke="#d99a1e" strokeWidth="3.6" />
              <line x1="20" y1="22" x2="24" y2="34" stroke="#d99a1e" strokeWidth="3.6" />

              {/* Sleigh body */}
              <path
                d="M-60,-10 C-56,18 -40,26 -10,26 L36,26 C52,26 56,8 49,-2 C41,-8 32,2 20,2 L-32,2 C-42,2 -48,-12 -60,-10 Z"
                fill="#d91e2e"
                stroke="#7d101b"
                strokeWidth="2.2"
              />
              <path
                d="M-57,-8 C-46,-9 -41,4 -30,4 L20,4 C32,4 40,-6 47,-1"
                fill="none"
                stroke="#ffe066"
                strokeWidth="3.6"
                strokeLinecap="round"
              />
              {/* Glowing fairy lights on sleigh */}
              {[-42, -20, 4, 28, 42].map((lx, i) => (
                <circle
                  key={lx}
                  cx={lx}
                  cy={i === 4 ? 8 : 16}
                  r="4"
                  fill={i % 3 === 0 ? '#ffe052' : i % 3 === 1 ? '#ff7ab3' : '#6be4ff'}
                  stroke="#ffffff"
                  strokeWidth="1"
                />
              ))}
            </g>
          </g>

          {/* Falling Snowflakes across foreground */}
          {SNOWFLAKES.map((f) => {
            const y = (f.y0 + elapsed * f.speed) % 640 - 10
            const x = f.x + Math.sin(elapsed * 1.4 + f.phase) * f.drift
            return <circle key={f.id} cx={x.toFixed(1)} cy={y.toFixed(1)} r={f.r} fill="#ffffff" opacity="0.82" />
          })}

          {/* Celebration starburst when gift is opened */}
          {phase === 'opened' && (
            <g transform="translate(500, 310)">
              <circle cx="0" cy="0" r="190" fill="url(#xf-gift-glow)" className="xmas-halo-pulse" />
              {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, idx) => (
                <line
                  key={deg}
                  x1="0"
                  y1="-75"
                  x2="0"
                  y2="-155"
                  transform={`rotate(${deg + elapsed * 18})`}
                  stroke={idx % 2 === 0 ? '#ffe266' : '#ff8ec7'}
                  strokeWidth="4"
                  strokeLinecap="round"
                  opacity="0.72"
                />
              ))}
            </g>
          )}
        </svg>

        {/* Interactive Gift Box Overlay (Stage 3: tap to unwrap!) */}
        {phase === 'gift-ready' && (
          <div className="christmas-gift-prompt">
            <button
              type="button"
              className="christmas-gift-box-btn"
              disabled={claiming}
              onClick={handleUnwrapGift}
              aria-label="点击拆开圣诞礼物"
            >
              <div className="christmas-gift-box-icon">
                <Gift size={54} strokeWidth={2.2} />
              </div>
              <strong>{claiming ? '正在拆开礼物...' : '点击拆开圣诞礼物！'}</strong>
              <small>内含专属圣诞装饰 · 直接放入储物箱</small>
            </button>
          </div>
        )}

        {/* Reward Reveal Card (Stage 4: decoration awarded into storage box!) */}
        {phase === 'opened' && rewardItem && (
          <div className="christmas-reward-card">
            <div className="christmas-reward-ribbon">🎄 圣诞老人送你的节日礼物 🎄</div>
            <div className="christmas-reward-art">
              <DollhouseItemGraphic item={rewardItem} isNight={true} />
            </div>
            <h3>{rewardItem.name}</h3>
            <p>已直接放入储物箱！可以挂到室内房间或放到户外花园进行装饰哦~</p>
            <div className="christmas-reward-btns">
              <button type="button" className="button primary" onClick={onOpenStorage}>
                去储物箱布置
              </button>
              <button type="button" className="button secondary" onClick={onClose}>
                返回玩具屋
              </button>
            </div>
          </div>
        )}

        {/* Bottom Subtitle Bar */}
        <div className="christmas-festival-subtitle">
          <span>{subtitle}</span>
        </div>
      </div>
    </div>
  )
}
