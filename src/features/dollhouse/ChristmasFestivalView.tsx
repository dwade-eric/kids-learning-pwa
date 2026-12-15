import { useEffect, useRef, useState } from 'react'
import { Gift, Sparkles, Volume2, VolumeX, X } from 'lucide-react'
import festivalBgUrl from '../../assets/christmas-festival-bg.jpg'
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

const SNOWFLAKES = Array.from({ length: 36 }, (_, i) => ({
  id: i,
  x: (i * 41 + 23) % 1260 + 10,
  y0: (i * 59 + 17) % 700,
  r: 2 + (i % 4) * 1.25,
  speed: 28 + (i % 5) * 10,
  drift: 16 + (i % 3) * 9,
  phase: i * 0.65
}))

// Warm pulsing glow overlays aligned to the lanterns & fairy lights in the painted background
const LANTERN_GLOWS = [
  { x: 175, y: 215, r: 46, phase: 0 },
  { x: 251, y: 236, r: 26, phase: 1.1 },
  { x: 374, y: 234, r: 24, phase: 2.2 },
  { x: 1144, y: 224, r: 46, phase: 0.7 }
]

const FAIRY_TWINKLES = [
  { x: 96, y: 66, p: 0.2 },
  { x: 158, y: 42, p: 1.3 },
  { x: 454, y: 122, p: 0.7 },
  { x: 472, y: 196, p: 1.9 },
  { x: 424, y: 238, p: 2.5 },
  { x: 514, y: 256, p: 0.4 },
  { x: 448, y: 292, p: 1.5 },
  { x: 1185, y: 54, p: 2.1 },
  { x: 1220, y: 145, p: 0.9 },
  { x: 1218, y: 274, p: 1.7 }
]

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
 * Storybook running reindeer with red-and-gold jingle-bell harness, antlers,
 * animated galloping legs, snow spray, and visible frosty winter breath.
 */
function StorybookReindeer({
  x,
  y,
  scale = 1,
  elapsed,
  phaseOffset = 0,
  isMoving,
  uid
}: {
  x: number
  y: number
  scale?: number
  elapsed: number
  phaseOffset?: number
  isMoving: boolean
  uid: string
}) {
  const stride = isMoving ? Math.sin(elapsed * 10 + phaseOffset) : Math.sin(elapsed * 2.4 + phaseOffset) * 0.2
  const frontLegDeg = stride * 26
  const backLegDeg = -stride * 24
  const breathCycle = (elapsed * 0.9 + phaseOffset) % 1

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Soft snow shadow */}
      <ellipse cx="4" cy="60" rx="44" ry="11" fill="rgba(22, 48, 88, 0.24)" />

      {/* Back legs (far side) */}
      <g transform={`rotate(${(backLegDeg * 0.8).toFixed(1)} -18 20)`}>
        <path d="M-18,18 L-28,44 L-38,54" fill="none" stroke="#6d4327" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="-39" cy="55" rx="4.5" ry="3.2" fill="#2d1a0f" />
      </g>
      <g transform={`rotate(${(frontLegDeg * 0.85).toFixed(1)} 18 18)`}>
        <path d="M18,16 L26,42 L18,55" fill="none" stroke="#6d4327" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="17" cy="56" rx="4.5" ry="3.2" fill="#2d1a0f" />
      </g>

      {/* Fluffy cream tail */}
      <ellipse cx="-37" cy="2" rx="9" ry="5.5" transform="rotate(-18 -37 2)" fill="#f2dfc7" stroke="#8a5a36" strokeWidth="1.4" />

      {/* Muscular warm chestnut body */}
      <ellipse cx="-2" cy="10" rx="36" ry="19" fill={`url(#${uid}-deer-body)`} stroke="#5e371d" strokeWidth="1.8" />
      {/* Soft cream belly & chest fur */}
      <path d="M-22,22 Q2,30 28,16 Q20,25 -2,26 Q-18,26 -22,22 Z" fill="#f2dec4" opacity="0.9" />
      <ellipse cx="22" cy="6" rx="14" ry="12" fill="#e6cba8" opacity="0.82" />

      {/* Front legs (near side) */}
      <g transform={`rotate(${backLegDeg.toFixed(1)} -22 18)`}>
        <path d="M-22,18 L-31,42 L-22,56" fill="none" stroke="#8c5834" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="-22" cy="57" rx="4.8" ry="3.4" fill="#2d1a0f" />
      </g>
      <g transform={`rotate(${frontLegDeg.toFixed(1)} 20 16)`}>
        <path d="M20,16 L32,39 L26,56" fill="none" stroke="#8c5834" strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="26" cy="57" rx="4.8" ry="3.4" fill="#2d1a0f" />
      </g>

      {/* Red leather & gleaming gold jingle-bell harness */}
      <path d="M-22,12 Q4,22 28,2" fill="none" stroke="#b81725" strokeWidth="7" strokeLinecap="round" />
      <path d="M-22,12 Q4,22 28,2" fill="none" stroke="#ffd866" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="3 5" />
      {/* Chest collar */}
      <path d="M12,-8 Q24,10 34,2" fill="none" stroke="#c91a29" strokeWidth="8.5" strokeLinecap="round" />
      {/* Gleaming gold jingle bells on collar & flank */}
      {[
        { bx: 16, by: 2 },
        { bx: 23, by: 8 },
        { bx: 31, by: 7 },
        { bx: 0, by: 16 },
        { bx: -13, by: 15 }
      ].map((b, idx) => (
        <g key={idx}>
          <circle cx={b.bx} cy={b.by} r="4.4" fill="#ffd952" stroke="#8f5d08" strokeWidth="1.1" />
          <circle cx={b.bx - 1.2} cy={b.by - 1.2} r="1.2" fill="#fffbe0" />
        </g>
      ))}

      {/* Graceful neck & expressive storybook head */}
      <path d="M14,2 C18,-14 26,-26 36,-28 C44,-26 42,-8 32,6 Z" fill={`url(#${uid}-deer-body)`} stroke="#5e371d" strokeWidth="1.6" />
      <ellipse cx="42" cy="-24" rx="18" ry="13" transform="rotate(8 42 -24)" fill={`url(#${uid}-deer-head)`} stroke="#5e371d" strokeWidth="1.6" />
      {/* Cream snout */}
      <ellipse cx="55" cy="-21" rx="8.5" ry="6.2" fill="#f2dec4" stroke="#7d4f2c" strokeWidth="1.2" />
      {/* Dark glossy nose & joyful smiling mouth */}
      <ellipse cx="62" cy="-23" rx="4" ry="3.2" fill="#2e1b12" />
      <circle cx="61" cy="-24.2" r="1.1" fill="#ffffff" opacity="0.65" />
      <path d="M52,-16 Q57,-13 61,-17" fill="none" stroke="#5e371d" strokeWidth="1.6" strokeLinecap="round" />

      {/* Ears */}
      <ellipse cx="26" cy="-34" rx="8" ry="3.8" transform="rotate(-32 26 -34)" fill="#9c643c" stroke="#5e371d" strokeWidth="1.3" />
      <ellipse cx="26" cy="-34" rx="4.5" ry="1.8" transform="rotate(-32 26 -34)" fill="#edd0b2" />

      {/* Tall branching antlers */}
      <g stroke="#5e3a20" strokeWidth="3.6" strokeLinecap="round" fill="none">
        <path d="M31,-34 C25,-48 18,-62 12,-74 M24,-52 L11,-54 M20,-62 L27,-70" />
        <path d="M38,-35 C42,-50 48,-64 56,-76 M44,-52 L58,-56 M48,-62 L40,-72" />
      </g>

      {/* Large warm storybook eyes */}
      <ellipse cx="44" cy="-28" rx="4.2" ry="4.8" fill="#2b180e" />
      <circle cx="45.5" cy="-29.5" r="1.5" fill="#ffffff" />
      <circle cx="42.5" cy="-26.5" r="0.7" fill="#ffffff" opacity="0.7" />
      {/* Bridle strap */}
      <path d="M36,-30 Q47,-22 57,-24" fill="none" stroke="#8f1722" strokeWidth="2.4" />
      <circle cx="49" cy="-24" r="2.6" fill="#ffd952" stroke="#8f5d08" strokeWidth="0.9" />

      {/* Frosty white breath puff in the cold winter air */}
      <g opacity={Math.max(0, 0.72 - breathCycle * 0.72)}>
        <ellipse
          cx={(68 + breathCycle * 26).toFixed(1)}
          cy={(-19 - breathCycle * 8).toFixed(1)}
          rx={(5 + breathCycle * 10).toFixed(1)}
          ry={(3.2 + breathCycle * 5).toFixed(1)}
          fill="#eef8ff"
        />
      </g>

      {/* Kicked-up snow dust under hooves when moving */}
      {isMoving && (
        <g fill="#ffffff" opacity="0.75">
          <circle cx="-30" cy="56" r="3.2" />
          <circle cx="-40" cy="52" r="2.2" />
          <circle cx="14" cy="58" r="2.8" />
        </g>
      )}
    </g>
  )
}

/**
 * Full-screen Storybook Christmas Festival Stage (【过节】) matching the user's reference artwork:
 * - Painted aurora-borealis snowy forest with owls, lanterns, cottages, fawns, squirrels, hedgehog, bunnies & fox
 * - Animated ornate red-and-gold filigree sleigh overflowing with teddy bears, toy train & gifts
 * - Two running reindeer with golden jingle-bell harnesses & frosty winter breath
 * - Swirling golden magic stardust ribbon, Jingle Bells music-box melody & interactive gift unwrap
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
        if (sec < 6.0) return 'approaching'
        if (sec < 12.0) return 'circling'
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

  // Compute Santa & Twin Reindeer Sleigh 0–12s cinematic approach from very far down the snowy S-curve road
  let sleighX = 640
  let sleighY = 398
  let sleighScale = 1.02
  let sleighOpacity = 1
  const facing = 1
  const isMoving = phase === 'approaching' || phase === 'circling'
  const trotBounce = isMoving ? Math.sin(elapsed * 6.2) * (1.5 + sleighScale * 3.2) : Math.sin(elapsed * 2.2) * 2.2

  if (elapsed < 12.0) {
    // 0–12s: Slow, silky-smooth cubic Bézier approach along the painted snowy forest trail
    const rawT = elapsed / 12.0
    // Smooth ease-in-out so it starts gently in the far mist and decelerates softly to a stop at center
    const t = rawT < 0.5 ? 2 * rawT * rawT : 1 - Math.pow(-2 * rawT + 2, 2) / 2
    const u = 1 - t
    // Cubic Bézier from far forest entrance (290, 264) -> S-curve clearing -> heroic foreground center (640, 398)
    sleighX = u * u * u * 290 + 3 * u * u * t * 395 + 3 * u * t * t * 475 + t * t * t * 640
    sleighY = u * u * u * 264 + 3 * u * u * t * 315 + 3 * u * t * t * 452 + t * t * t * 398
    // True perspective growth from tiny distant sleigh (0.10) to full foreground hero (1.02)
    sleighScale = 0.1 + Math.pow(t, 1.32) * 0.92
    sleighOpacity = Math.min(1, elapsed / 0.9)
  } else {
    sleighX = 640
    sleighY = 398
    sleighScale = 1.02
    sleighOpacity = 1
  }

  const subtitle =
    phase === 'approaching'
      ? `🔔 叮叮当！远处的极光森林里，「${santaItem.name}」和双驯鹿正踏雪缓缓驶来...`
      : phase === 'circling'
        ? '✨ 铃声越来越近啦！圣诞老人带着满车礼物沿雪路慢慢来到你面前...'
        : phase === 'gift-ready'
          ? '🎁 圣诞老人停下雪橇送上一份神秘礼物，快点击拆开吧！'
          : `🎉 恭喜获得「${rewardItem?.name ?? '圣诞装饰'}」！已直接放入储物箱，室内户外都能挂哦~`

  return (
    <div className="christmas-festival-overlay" role="dialog" aria-modal="true" aria-label="圣诞老人过节互动">
      <div className="christmas-festival-stage">
        {/* Top HUD */}
        <div className="christmas-festival-hud">
          <div className="christmas-festival-badge">
            <Sparkles size={16} />
            <span>极光圣诞夜 · {santaItem.name}</span>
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

        {/* 16:9 Storybook Illustrated Forest + Live Animated Sleigh & Effects */}
        <svg className="christmas-festival-svg" viewBox="0 0 1280 720" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="xf-lantern" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff3b0" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#ffb84d" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#ffb84d" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="xf-aurora-glow" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#42f5b9" stopOpacity="0.22" />
              <stop offset="50%" stopColor="#b066ff" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#5ce6ff" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="xf-stardust" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#fff4a8" stopOpacity="0" />
              <stop offset="45%" stopColor="#ffe47a" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.92" />
            </linearGradient>
            <linearGradient id="xf-sleigh-red" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e82a3a" />
              <stop offset="55%" stopColor="#be1424" />
              <stop offset="100%" stopColor="#7a0a14" />
            </linearGradient>
            <linearGradient id="xf-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fff3a8" />
              <stop offset="50%" stopColor="#f2bf38" />
              <stop offset="100%" stopColor="#a86d10" />
            </linearGradient>
            <linearGradient id="xf-santa-coat" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#eb2838" />
              <stop offset="70%" stopColor="#c41424" />
              <stop offset="100%" stopColor="#8c0c18" />
            </linearGradient>
            <linearGradient id="xf-deer-body" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#b87e50" />
              <stop offset="65%" stopColor="#8f5932" />
              <stop offset="100%" stopColor="#693e20" />
            </linearGradient>
            <linearGradient id="xf-deer-head" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#c99062" />
              <stop offset="100%" stopColor="#945e36" />
            </linearGradient>
            <radialGradient id="xf-gift-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#fff2a6" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#ff9bd2" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#ff9bd2" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Painted Storybook Aurora Snowy Forest Background */}
          <image href={festivalBgUrl} x="0" y="0" width="1280" height="720" preserveAspectRatio="xMidYMid slice" />

          {/* Subtle breathing Aurora Borealis shimmer overlay */}
          <path
            d="M440,35 Q585,120 690,85 T825,155 Q700,195 570,135 T420,95 Z"
            fill="url(#xf-aurora-glow)"
            opacity={0.35 + 0.35 * Math.sin(elapsed * 1.1)}
          />

          {/* Pulsing warm glows over the hanging forest lanterns */}
          {LANTERN_GLOWS.map((l, idx) => (
            <circle
              key={idx}
              cx={l.x}
              cy={l.y}
              r={l.r}
              fill="url(#xf-lantern)"
              opacity={0.55 + 0.35 * Math.sin(elapsed * 2.4 + l.phase)}
            />
          ))}

          {/* Twinkling fairy-light stars on the snowy pine trees */}
          {FAIRY_TWINKLES.map((t, idx) => {
            const op = 0.25 + 0.75 * Math.abs(Math.sin(elapsed * 2.6 + t.p))
            return (
              <g key={idx} transform={`translate(${t.x}, ${t.y})`} opacity={op}>
                <circle cx="0" cy="0" r="6" fill="#ffe47a" opacity="0.4" />
                <path d="M0,-6 L1.5,-1.5 L6,0 L1.5,1.5 L0,6 L-1.5,1.5 L-6,0 L-1.5,-1.5 Z" fill="#fff9d6" />
              </g>
            )
          })}

          {/* Glowing golden magic stardust ribbon along the snowy S-curve path */}
          <g opacity={phase === 'approaching' ? 0.92 : phase === 'circling' ? 0.7 : 0.86}>
            <path
              d="M275,268 Q390,260 325,355 T560,485"
              fill="none"
              stroke="url(#xf-stardust)"
              strokeWidth="26"
              strokeLinecap="round"
              opacity={0.35 + 0.2 * Math.sin(elapsed * 3)}
            />
            <path
              d="M275,268 Q390,260 325,355 T560,485"
              fill="none"
              stroke="#fff8cc"
              strokeWidth="6"
              strokeDasharray="6 14"
              strokeDashoffset={(-elapsed * 55).toFixed(1)}
              strokeLinecap="round"
              opacity="0.82"
            />
          </g>

          {/* Hero Ornate Red & Gold Filigree Sleigh + Santa + Twin Reindeer */}
          <g
            opacity={sleighOpacity.toFixed(3)}
            transform={`translate(${sleighX.toFixed(1)}, ${(sleighY + trotBounce).toFixed(1)}) scale(${(sleighScale * facing).toFixed(3)}, ${sleighScale.toFixed(3)})`}
          >
            {/* Dynamic golden stardust ribbon trailing immediately behind the sleigh */}
            <g opacity="0.9">
              <path
                d="M-245,-34 Q-190,12 -128,16"
                fill="none"
                stroke="url(#xf-stardust)"
                strokeWidth="22"
                strokeLinecap="round"
                opacity="0.52"
              />
              {[-215, -185, -155, -132].map((sx, idx) => (
                <circle
                  key={sx}
                  cx={sx}
                  cy={-10 + Math.sin(elapsed * 5 + idx) * 14}
                  r={2.5 + (idx % 3)}
                  fill="#fff7bf"
                  opacity={0.55 + 0.45 * Math.sin(elapsed * 6 + idx)}
                />
              ))}
            </g>

            {/* Far Reindeer (running in tandem slightly behind & higher) */}
            <StorybookReindeer
              x={205}
              y={14}
              scale={0.94}
              elapsed={elapsed}
              phaseOffset={1.6}
              isMoving={isMoving}
              uid="xf"
            />

            {/* Leather & Gold Reins connecting Santa's hands to both reindeer */}
            <path d="M22,-18 Q105,6 196,-10" fill="none" stroke="#c99332" strokeWidth="2.4" />
            <path d="M20,-14 Q95,18 148,14" fill="none" stroke="#e6b84c" strokeWidth="2.6" />

            {/* Near Reindeer (foreground hero reindeer) */}
            <StorybookReindeer
              x={116}
              y={38}
              scale={1.04}
              elapsed={elapsed}
              phaseOffset={0}
              isMoving={isMoving}
              uid="xf"
            />

            {/* Sleigh Ground Shadow */}
            <ellipse cx="-52" cy="78" rx="115" ry="20" fill="rgba(22, 46, 86, 0.28)" />

            {/* Ornate Crimson-and-Gold Filigree Sleigh + Toys + Jolly Santa */}
            <g transform="translate(-58, 12)">
              {/* Overflowing Toys & Gift Boxes piled in back of sleigh (matching reference!) */}
              <g transform="translate(-52, -48)">
                {/* Red-and-white striped candy cane */}
                <path d="M-38,24 L-50,-14 C-54,-26 -38,-32 -32,-20" fill="none" stroke="#ffffff" strokeWidth="9" strokeLinecap="round" />
                <path d="M-38,24 L-50,-14 C-54,-26 -38,-32 -32,-20" fill="none" stroke="#de2232" strokeWidth="7.5" strokeLinecap="round" strokeDasharray="5 5" />

                {/* Tall colorful wrapped gift boxes */}
                <g transform="rotate(-10 -8 -24)">
                  <rect x="-20" y="-56" width="38" height="44" rx="4" fill="#e63344" stroke="#8c121e" strokeWidth="1.6" />
                  <rect x="-4" y="-56" width="7" height="44" fill="#ffd952" />
                  <rect x="-20" y="-38" width="38" height="7" fill="#ffd952" />
                </g>
                <g transform="rotate(-16 -30 -16)">
                  <rect x="-42" y="-36" width="30" height="34" rx="3" fill="#2d9e6b" stroke="#186140" strokeWidth="1.5" />
                  <rect x="-30" y="-36" width="6" height="34" fill="#ff6685" />
                </g>
                <g transform="rotate(8 18 -20)">
                  <rect x="6" y="-44" width="28" height="32" rx="3" fill="#ffbe3b" stroke="#a66f0e" strokeWidth="1.5" />
                  <rect x="17" y="-44" width="6" height="32" fill="#e62434" />
                </g>

                {/* Two adorable plush brown Teddy Bears */}
                <g transform="translate(-28, -2) rotate(-14)">
                  <circle cx="-8" cy="-12" r="5" fill="#a86d3e" stroke="#61391b" strokeWidth="1.2" />
                  <circle cx="8" cy="-12" r="5" fill="#a86d3e" stroke="#61391b" strokeWidth="1.2" />
                  <ellipse cx="0" cy="10" rx="13" ry="14" fill="#b87a48" stroke="#61391b" strokeWidth="1.4" />
                  <circle cx="0" cy="-4" r="11" fill="#c48652" stroke="#61391b" strokeWidth="1.4" />
                  <ellipse cx="0" cy="-1" rx="5" ry="3.8" fill="#ebd0b0" />
                  <circle cx="0" cy="-2.2" r="1.8" fill="#3a2010" />
                  <circle cx="-3.6" cy="-6" r="1.4" fill="#2e190c" />
                  <circle cx="3.6" cy="-6" r="1.4" fill="#2e190c" />
                </g>
                <g transform="translate(2, -10) rotate(6)">
                  <circle cx="-8" cy="-12" r="5" fill="#a86d3e" stroke="#61391b" strokeWidth="1.2" />
                  <circle cx="8" cy="-12" r="5" fill="#a86d3e" stroke="#61391b" strokeWidth="1.2" />
                  <ellipse cx="0" cy="10" rx="13" ry="14" fill="#b87a48" stroke="#61391b" strokeWidth="1.4" />
                  <circle cx="0" cy="-4" r="11" fill="#c48652" stroke="#61391b" strokeWidth="1.4" />
                  <ellipse cx="0" cy="-1" rx="5" ry="3.8" fill="#ebd0b0" />
                  <circle cx="0" cy="-2.2" r="1.8" fill="#3a2010" />
                  <circle cx="-3.6" cy="-6" r="1.4" fill="#2e190c" />
                  <circle cx="3.6" cy="-6" r="1.4" fill="#2e190c" />
                  <path d="M-5,6 L5,6" stroke="#d92232" strokeWidth="3.2" strokeLinecap="round" />
                </g>

                {/* Cute wooden toy train */}
                <g transform="translate(-8, 16) rotate(-10)">
                  <rect x="-18" y="-12" width="32" height="16" rx="3" fill="#c98e48" stroke="#6b4218" strokeWidth="1.4" />
                  <rect x="-16" y="-22" width="14" height="12" rx="2" fill="#d92938" stroke="#7d101b" strokeWidth="1.2" />
                  <rect x="6" y="-20" width="6" height="9" rx="1.5" fill="#ffd447" stroke="#8f5d08" strokeWidth="1.1" />
                  <circle cx="-11" cy="6" r="5" fill="#ffd447" stroke="#6b4218" strokeWidth="1.4" />
                  <circle cx="7" cy="6" r="5" fill="#ffd447" stroke="#6b4218" strokeWidth="1.4" />
                </g>
              </g>

              {/* Jolly Storybook Santa Claus */}
              <g transform="translate(8, -28)">
                {/* Velvet red coat */}
                <path
                  d="M-36,36 C-40,4 -24,-14 0,-14 C24,-14 40,4 36,36 Z"
                  fill="url(#xf-santa-coat)"
                  stroke="#730a14"
                  strokeWidth="2"
                />
                {/* Fluffy white fur center trim & bottom cuff */}
                <rect x="-6.5" y="-8" width="13" height="40" rx="5" fill="#fffaf5" />
                <path d="M-38,30 Q0,38 38,30 L36,39 Q0,47 -36,39 Z" fill="#ffffff" stroke="#d2deea" strokeWidth="1.2" />
                {/* Black leather belt & golden buckle */}
                <path d="M-34,12 Q0,18 34,12 L34,20 Q0,26 -34,20 Z" fill="#332624" />
                <rect x="-9" y="10.5" width="18" height="12.5" rx="2.5" fill="url(#xf-gold)" stroke="#8a580e" strokeWidth="1.4" />
                <rect x="-4.5" y="13.8" width="9" height="6" rx="1" fill="#332624" />

                {/* Left arm & green mitten holding reins */}
                <path d="M-28,0 C-40,12 -32,24 -12,18" fill="none" stroke="#c91828" strokeWidth="15" strokeLinecap="round" />
                <circle cx="-16" cy="18" r="7.5" fill="#ffffff" />
                <circle cx="-9" cy="18" r="8" fill="#2d7a36" stroke="#184a1e" strokeWidth="1.5" />

                {/* Right arm & green mitten (holding reins while moving, waving warmly when gift is ready!) */}
                <g transform={phase === 'gift-ready' || phase === 'opened' ? `rotate(${(Math.sin(elapsed * 6) * 14 - 38).toFixed(1)} 28 -2)` : undefined}>
                  <path d="M26,-2 C40,2 48,6 54,10" fill="none" stroke="#c91828" strokeWidth="15" strokeLinecap="round" />
                  <circle cx="48" cy="8" r="7.2" fill="#ffffff" />
                  <circle cx="56" cy="10" r="8" fill="#2d7a36" stroke="#184a1e" strokeWidth="1.5" />
                </g>

                {/* Warm smiling face */}
                <circle cx="2" cy="-32" r="22" fill="#ffe0c6" stroke="#c78e6d" strokeWidth="1.5" />
                <ellipse cx="-9" cy="-27" rx="5.5" ry="3.6" fill="#ff8f9c" opacity="0.62" />
                <ellipse cx="14" cy="-27" rx="5.5" ry="3.6" fill="#ff8f9c" opacity="0.62" />
                {/* Twinkling happy eyes & fluffy brows */}
                <path d="M-8,-35 Q-4,-39 0,-35 M8,-35 Q12,-39 16,-35" fill="none" stroke="#3b2419" strokeWidth="2.4" strokeLinecap="round" />
                <path d="M-10,-41 Q-4,-44 1,-40 M7,-40 Q12,-44 18,-41" fill="none" stroke="#ffffff" strokeWidth="3.4" strokeLinecap="round" />
                {/* Sculpted lush white beard */}
                <path
                  d="M-20,-24 C-26,-4 -14,14 2,18 C18,14 28,-4 23,-24 C16,-16 8,-15 2,-16 C-6,-15 -14,-16 -20,-24 Z"
                  fill="#ffffff"
                  stroke="#cfdbe8"
                  strokeWidth="1.5"
                />
                {/* Cheerful laughing mouth */}
                <path d="M-3,-16 Q3,-8 9,-16 Z" fill="#b82534" />
                {/* Fluffy mustache */}
                <path
                  d="M3,-22 C-5,-26 -14,-22 -14,-16 C-8,-14 -2,-16 3,-19 C8,-16 14,-14 19,-16 C19,-22 11,-26 3,-22 Z"
                  fill="#ffffff"
                  stroke="#d5e0eb"
                  strokeWidth="1.2"
                />
                {/* Rosy nose */}
                <circle cx="4" cy="-26" r="4.2" fill="#f27983" stroke="#c4525c" strokeWidth="1" />

                {/* Classic drooping velvet Santa hat */}
                <path
                  d="M-22,-44 C-22,-66 8,-74 22,-54 C28,-46 28,-38 24,-34 C16,-36 10,-42 4,-44 C-4,-42 -14,-42 -22,-44 Z"
                  fill="url(#xf-santa-coat)"
                  stroke="#730a14"
                  strokeWidth="1.8"
                />
                <rect x="-24" y="-49" width="48" height="11" rx="5.5" fill="#ffffff" stroke="#cfdbe8" strokeWidth="1.4" />
                <circle cx="-26" cy="-36" r="7" fill="#ffffff" stroke="#cfdbe8" strokeWidth="1.3" />
              </g>

              {/* Ornate Golden Curved Runners & Scrollwork Struts */}
              <path
                d="M-92,58 L78,58 C98,58 106,40 96,26 C88,18 76,22 76,30"
                fill="none"
                stroke="url(#xf-gold)"
                strokeWidth="7.5"
                strokeLinecap="round"
              />
              <path d="M-92,58 C-104,58 -110,48 -104,40" fill="none" stroke="url(#xf-gold)" strokeWidth="6" strokeLinecap="round" />
              {/* Scrollwork struts */}
              <path d="M-56,36 C-56,48 -68,54 -64,58 M-14,40 C-14,50 -22,54 -18,58 M34,36 C34,48 44,54 40,58" fill="none" stroke="#d99a1e" strokeWidth="4.6" strokeLinecap="round" />

              {/* Crimson Filigree Sleigh Body */}
              <path
                d="M-98,-20 C-92,26 -64,44 -14,44 L54,44 C78,44 86,18 76,2 C66,-8 50,8 30,8 L-34,8 C-56,8 -74,-22 -98,-20 Z"
                fill="url(#xf-sleigh-red)"
                stroke="#6b0912"
                strokeWidth="2.4"
              />
              {/* Gleaming Golden Rim Molding */}
              <path
                d="M-97,-19 C-74,-22 -56,8 -34,8 L30,8 C50,8 65,-7 75,2"
                fill="none"
                stroke="url(#xf-gold)"
                strokeWidth="6.2"
                strokeLinecap="round"
              />
              {/* Golden Filigree Scroll Decorations along sleigh flank */}
              <g fill="none" stroke="#ffe173" strokeWidth="2.4" strokeLinecap="round" opacity="0.9">
                <path d="M-74,6 C-62,18 -46,26 -30,22 C-20,19 -20,11 -28,12" />
                <path d="M-12,26 C6,18 24,18 42,26 C52,30 60,22 52,16" />
                <circle cx="-54" cy="24" r="2.8" fill="#fff2a6" stroke="none" />
                <circle cx="15" cy="28" r="3" fill="#fff2a6" stroke="none" />
                <circle cx="58" cy="24" r="2.6" fill="#fff2a6" stroke="none" />
              </g>
            </g>
          </g>

          {/* Foreground Gently Drifting Snowflakes */}
          {SNOWFLAKES.map((f) => {
            const y = (f.y0 + elapsed * f.speed) % 740 - 10
            const x = f.x + Math.sin(elapsed * 1.4 + f.phase) * f.drift
            return <circle key={f.id} cx={x.toFixed(1)} cy={y.toFixed(1)} r={f.r} fill="#ffffff" opacity="0.82" />
          })}

          {/* Celebration Starburst when Gift is Unwrapped */}
          {phase === 'opened' && (
            <g transform="translate(640, 360)">
              <circle cx="0" cy="0" r="220" fill="url(#xf-gift-glow)" className="xmas-halo-pulse" />
              {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg, idx) => (
                <line
                  key={deg}
                  x1="0"
                  y1="-88"
                  x2="0"
                  y2="-180"
                  transform={`rotate(${deg + elapsed * 18})`}
                  stroke={idx % 2 === 0 ? '#ffe266' : '#ff8ec7'}
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  opacity="0.78"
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
                <Gift size={28} strokeWidth={2.2} />
              </div>
              <div>
                <strong>{claiming ? '正在拆开礼物...' : '点击拆开圣诞礼物！'}</strong>
                <small>内含专属圣诞装饰 · 直接放入储物箱</small>
              </div>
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
            <p>已直接放入储物箱！可挂到室内或放到户外装饰（节日限定，不可出售，15 天后自动过期）。</p>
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
