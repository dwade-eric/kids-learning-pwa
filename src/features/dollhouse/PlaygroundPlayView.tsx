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

function getActivityLabel(item: DollhouseItem, elapsed: number): string {
  if (item.familyId === 'bed') {
    if (elapsed < 7) return '正在盖好小被子闭上眼睛准备入睡...'
    if (elapsed < 14) return '正在香甜地睡觉，吹着小泡泡 zZ...'
    return '正在做甜甜的美梦 zZ...'
  }
  if (item.familyId === 'bathtub') {
    if (elapsed < 7) return '正在坐进温暖的泡泡浴缸里！'
    if (elapsed < 14) return '正在满缸泡泡里开心地搓泡泡！'
    return '正在和小黄鸭一起享受香喷喷的泡泡浴！'
  }
  if (item.tier === 1) return '正在秋千板上稳稳坐着荡秋千！'
  if (item.tier === 2) return '正在顺着粉色滑梯滑下来！'
  if (item.tier === 3) return elapsed < 10 ? '正在右侧秋千架荡秋千！' : '正在爬上木屋滑蓝色滑梯！'
  if (elapsed < 7) return '正在城堡吊桥下荡秋千！'
  if (elapsed < 14) return '正在双塔空中吊桥上开心漫步！'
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

function BedBackdrop() {
  return (
    <svg className="pg-backdrop-svg" viewBox="0 0 1000 620" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="pg-bed-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#282b5c" />
          <stop offset="55%" stopColor="#3c3f7a" />
          <stop offset="100%" stopColor="#58528e" />
        </linearGradient>
        <linearGradient id="pg-bed-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6a5478" />
          <stop offset="100%" stopColor="#463656" />
        </linearGradient>
        <radialGradient id="pg-lamp-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffe8a3" stopOpacity="0.62" />
          <stop offset="65%" stopColor="#ffd27d" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#ffd27d" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="0" y="0" width="1000" height="430" fill="url(#pg-bed-wall)" />
      <rect x="0" y="430" width="1000" height="190" fill="url(#pg-bed-floor)" />
      {/* Starry night window */}
      <g>
        <rect x="640" y="64" width="240" height="186" rx="18" fill="#182046" stroke="#c8b7e8" strokeWidth="10" />
        <line x1="760" y1="64" x2="760" y2="250" stroke="#c8b7e8" strokeWidth="6" />
        <line x1="640" y1="157" x2="880" y2="157" stroke="#c8b7e8" strokeWidth="6" />
        {/* Crescent moon */}
        <circle cx="816" cy="116" r="24" fill="#fff1a8" />
        <circle cx="826" cy="110" r="21" fill="#182046" />
        {/* Twinkling stars */}
        <circle cx="688" cy="108" r="3.5" fill="#fff7cc" />
        <circle cx="722" cy="130" r="2.5" fill="#d9e8ff" />
        <circle cx="678" cy="196" r="3" fill="#fff7cc" />
        <circle cx="842" cy="202" r="3" fill="#d9e8ff" />
        <circle cx="798" cy="186" r="2.2" fill="#fff7cc" />
      </g>
      {/* Soft warm bedside lamp glow on the left */}
      <circle cx="150" cy="245" r="145" fill="url(#pg-lamp-glow)" />
      <rect x="116" y="310" width="68" height="125" rx="12" fill="#7a587e" stroke="#452f4c" strokeWidth="4" />
      <rect x="144" y="258" width="12" height="54" fill="#f0c878" />
      <polygon points="118,262 182,262 168,214 132,214" fill="#ffe6a3" stroke="#d49b4a" strokeWidth="3.5" />
      {/* Cozy bedroom rug */}
      <ellipse cx="500" cy="542" rx="340" ry="52" fill="#9a7eb8" opacity="0.45" />
    </svg>
  )
}

function BathBackdrop() {
  return (
    <svg className="pg-backdrop-svg" viewBox="0 0 1000 620" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="pg-bath-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d4f4fc" />
          <stop offset="65%" stopColor="#e8f9ff" />
          <stop offset="100%" stopColor="#cdeef8" />
        </linearGradient>
        <linearGradient id="pg-bath-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a9dfee" />
          <stop offset="100%" stopColor="#89cadf" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="1000" height="430" fill="url(#pg-bath-wall)" />
      {/* Subtle bathroom tiles */}
      <g stroke="#ffffff" strokeWidth="2" opacity="0.55">
        {[110, 190, 270, 350].map((y) => (
          <line key={y} x1="0" y1={y} x2="1000" y2={y} />
        ))}
        {[125, 250, 375, 500, 625, 750, 875].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="430" />
        ))}
      </g>
      {/* Frosted sunlit window */}
      <rect x="690" y="66" width="210" height="168" rx="18" fill="#f7fdff" stroke="#8ec8de" strokeWidth="8" />
      <line x1="795" y1="66" x2="795" y2="234" stroke="#8ec8de" strokeWidth="5" />
      <line x1="690" y1="150" x2="900" y2="150" stroke="#8ec8de" strokeWidth="5" />
      {/* Cute round vanity mirror */}
      <circle cx="195" cy="170" r="68" fill="#eefaff" stroke="#f0b6d0" strokeWidth="9" />
      <path d="M160 140 L185 118 M154 166 L208 120" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" opacity="0.8" />
      {/* Tiled floor & soft bath mat */}
      <rect x="0" y="430" width="1000" height="190" fill="url(#pg-bath-floor)" />
      <ellipse cx="500" cy="542" rx="280" ry="44" fill="#ffc4dc" opacity="0.72" />
    </svg>
  )
}

function BedSleepStage({
  item,
  appearance,
  waveKey
}: {
  item: DollhouseItem
  appearance: AvatarAppearance
  waveKey: number
}) {
  const palettes: Record<number, { frame: string; accent: string; quilt: string; quiltTrim: string }> = {
    1: { frame: '#b98153', accent: '#d8a679', quilt: '#f9d6df', quiltTrim: '#e89bb0' },
    2: { frame: '#c9a0b4', accent: '#f0dce6', quilt: '#d9ecff', quiltTrim: '#9cc5f2' },
    3: { frame: '#8a5a44', accent: '#c99778', quilt: '#f8e4c8', quiltTrim: '#d9a870' },
    4: { frame: '#e99eb1', accent: '#ffd7e4', quilt: '#ffd2e6', quiltTrim: '#f08bb8' },
    5: { frame: '#7d6cc8', accent: '#d8ccff', quilt: '#cbbcff', quiltTrim: '#ffd978' }
  }
  const pal = palettes[item.tier] ?? palettes[4]

  return (
    <div className="pg-facility-stage pg-stage-bed">
      {/* Back headboard, mattress & fluffy pillow */}
      <svg className="pg-facility-svg pg-layer-back" viewBox="0 0 800 560" aria-hidden="true">
        <ellipse cx="400" cy="498" rx="315" ry="34" fill="rgba(26, 16, 44, 0.34)" />
        {/* Headboard (left) */}
        <path
          d="M112,216 Q162,158 216,216 L216,448 L112,448 Z"
          fill={pal.frame}
          stroke="#4c3648"
          strokeWidth="5"
        />
        <path
          d="M126,232 Q162,190 202,232 L202,380 L126,380 Z"
          fill={pal.accent}
          opacity="0.82"
        />
        {/* Crown emblem for princess / starry beds */}
        {item.tier >= 4 && (
          <polygon
            points="146,192 156,174 164,186 172,174 182,192"
            fill="#ffd95a"
            stroke="#b5831d"
            strokeWidth="3"
          />
        )}
        {/* Footboard (right) */}
        <rect x="646" y="294" width="46" height="170" rx="12" fill={pal.frame} stroke="#4c3648" strokeWidth="5" />
        {/* Bed legs */}
        <rect x="122" y="446" width="24" height="44" rx="8" fill={pal.frame} stroke="#4c3648" strokeWidth="4" />
        <rect x="656" y="446" width="24" height="44" rx="8" fill={pal.frame} stroke="#4c3648" strokeWidth="4" />
        {/* Mattress & bed base */}
        <rect x="148" y="346" width="514" height="92" rx="22" fill="#fff9fc" stroke="#4c3648" strokeWidth="5" />
        <rect x="140" y="408" width="528" height="48" rx="14" fill={pal.frame} stroke="#4c3648" strokeWidth="5" />
        {/* Fluffy white pillow on the left */}
        <ellipse cx="232" cy="342" rx="74" ry="38" fill="#ffffff" stroke="#d5c6de" strokeWidth="4" />
        <ellipse cx="226" cy="336" rx="52" ry="22" fill="#fff5fa" />
      </svg>

      {/* Dressed-up princess lying horizontally with closed eyes & animated nose bubble */}
      <div className="pg-avatar-slot pg-avatar-on-bed">
        <PrincessScene appearance={appearance} waveKey={waveKey} embedMode sleeping />
      </div>

      {/* Cozy breathing quilt layered over the princess's body (leaving head & face clear) */}
      <svg className="pg-facility-svg pg-layer-front pg-bed-blanket" viewBox="0 0 800 560" aria-hidden="true">
        <path
          d="M292,318 Q470,290 644,334 L654,424 Q476,442 284,426 Z"
          fill={pal.quilt}
          stroke="#4c3648"
          strokeWidth="5"
          strokeLinejoin="round"
        />
        {/* Turned-down blanket fold near her shoulders */}
        <path
          d="M286,318 Q318,358 292,424 L334,424 Q354,362 326,316 Z"
          fill={pal.quiltTrim}
          stroke="#4c3648"
          strokeWidth="4"
        />
        {/* Cute stars & hearts pattern on quilt */}
        <text x="410" y="376" fontSize="26" fill="#ffffff" opacity="0.85">✦</text>
        <text x="505" y="362" fontSize="22" fill="#ffffff" opacity="0.8">♥</text>
        <text x="565" y="396" fontSize="24" fill="#ffffff" opacity="0.82">✦</text>
      </svg>

      {/* Continuous rising zZ animation from above the princess's head */}
      <div className="pg-zzz-emitter" aria-hidden="true">
        <span className="pg-zzz pg-zzz-1">z</span>
        <span className="pg-zzz pg-zzz-2">Z</span>
        <span className="pg-zzz pg-zzz-3">zZ</span>
        <span className="pg-zzz pg-zzz-4">z</span>
        <span className="pg-zzz pg-zzz-5">Z</span>
      </div>
    </div>
  )
}

function BathtubBathStage({
  item,
  appearance,
  waveKey
}: {
  item: DollhouseItem
  appearance: AvatarAppearance
  waveKey: number
}) {
  const tubStyles: Record<number, { outer: string; rim: string; trim: string }> = {
    1: { outer: '#c9935e', rim: '#e6b889', trim: '#8a5c34' },
    2: { outer: '#ffffff', rim: '#f0f8ff', trim: '#98c7de' },
    3: { outer: '#fff8fb', rim: '#ffe8f1', trim: '#e0b15e' },
    4: { outer: '#ffe2f0', rim: '#fff5fa', trim: '#e994bb' },
    5: { outer: '#d9ecff', rim: '#f2f9ff', trim: '#8a7de0' }
  }
  const tub = tubStyles[item.tier] ?? tubStyles[2]

  const floatingBubbles = [
    { left: '26%', delay: '0s', size: 28, dur: '3.4s' },
    { left: '34%', delay: '0.8s', size: 20, dur: '2.9s' },
    { left: '42%', delay: '1.5s', size: 34, dur: '3.8s' },
    { left: '51%', delay: '0.4s', size: 24, dur: '3.1s' },
    { left: '59%', delay: '1.9s', size: 32, dur: '3.6s' },
    { left: '66%', delay: '1.1s', size: 22, dur: '2.8s' },
    { left: '72%', delay: '2.3s', size: 28, dur: '3.5s' },
    { left: '38%', delay: '2.6s', size: 18, dur: '2.7s' },
    { left: '55%', delay: '2.1s', size: 26, dur: '3.3s' },
    { left: '46%', delay: '0.9s', size: 22, dur: '3.0s' }
  ]

  return (
    <div className="pg-facility-stage pg-stage-bath">
      {/* Back bathtub rim, faucet & water interior */}
      <svg className="pg-facility-svg pg-layer-back" viewBox="0 0 800 560" aria-hidden="true">
        <ellipse cx="400" cy="508" rx="280" ry="30" fill="rgba(56, 118, 148, 0.24)" />
        {/* Golden/chrome bath faucet on the right */}
        <path d="M625,332 L625,256 Q625,228 594,228 Q568,228 568,254" fill="none" stroke="#d8b25c" strokeWidth="16" strokeLinecap="round" />
        <ellipse cx="568" cy="260" rx="12" ry="6" fill="#f3d684" />
        {/* Sparkling water stream */}
        <path d="M568,266 L568,342" stroke="#8ee4ff" strokeWidth="10" strokeDasharray="12 10" strokeLinecap="round" className="pg-water-stream" />
        {/* Back inner shell of the tub */}
        <ellipse cx="400" cy="340" rx="242" ry="42" fill="#b8ecff" stroke="#5b7c92" strokeWidth="5" />
        {/* Back fluffy foam clouds behind the princess */}
        <g fill="#ffffff" opacity="0.96">
          <circle cx="240" cy="336" r="34" />
          <circle cx="288" cy="326" r="38" />
          <circle cx="510" cy="326" r="38" />
          <circle cx="562" cy="338" r="34" />
        </g>
      </svg>

      {/* Dressed-up princess sitting happily inside the bubble bathtub */}
      <div className="pg-avatar-slot pg-avatar-in-bath">
        <PrincessScene appearance={appearance} waveKey={waveKey} embedMode legBend="sit" />
      </div>

      {/* Front bathtub shell + lush animated pile of foam + rubber ducky */}
      <svg className="pg-facility-svg pg-layer-front" viewBox="0 0 800 560" aria-hidden="true">
        {/* Big pile of fluffy soap foam around her waist */}
        <g className="pg-foam-pile" fill="#ffffff" stroke="#d4effa" strokeWidth="3">
          <circle cx="215" cy="352" r="38" />
          <circle cx="268" cy="346" r="44" />
          <circle cx="326" cy="354" r="46" />
          <circle cx="388" cy="350" r="48" />
          <circle cx="448" cy="354" r="46" />
          <circle cx="508" cy="346" r="44" />
          <circle cx="566" cy="352" r="40" />
          <circle cx="300" cy="330" r="28" fill="#f7fdff" />
          <circle cx="422" cy="332" r="30" fill="#fff7fc" />
          <circle cx="536" cy="330" r="28" fill="#f7fdff" />
        </g>

        {/* Cute yellow rubber ducky bobbing on the foam */}
        <g className="pg-bath-duck">
          <ellipse cx="534" cy="332" rx="24" ry="16" fill="#ffd94a" stroke="#b9861e" strokeWidth="3" />
          <circle cx="520" cy="316" r="14" fill="#ffd94a" stroke="#b9861e" strokeWidth="3" />
          <polygon points="507,316 496,320 508,324" fill="#ff8f3a" />
          <circle cx="517" cy="313" r="2.6" fill="#3a281c" />
        </g>

        {/* Front bathtub body */}
        <path
          d="M158,348 C158,464 218,498 400,498 C582,498 642,464 642,348 Z"
          fill={tub.outer}
          stroke="#5b7c92"
          strokeWidth="5.5"
        />
        {/* Decorative glossy highlight & trim */}
        <path d="M196,396 Q400,424 604,396" fill="none" stroke={tub.trim} strokeWidth="6" strokeLinecap="round" opacity="0.65" />
        {/* Top front lip */}
        <rect x="144" y="336" width="512" height="24" rx="12" fill={tub.rim} stroke="#5b7c92" strokeWidth="4.5" />
        {/* Tub feet */}
        <path d="M226,488 Q210,510 232,512 L254,512 L252,490 Z" fill={tub.trim} stroke="#5b7c92" strokeWidth="3.5" />
        <path d="M574,488 Q590,510 568,512 L546,512 L548,490 Z" fill={tub.trim} stroke="#5b7c92" strokeWidth="3.5" />
      </svg>

      {/* Continuously rising translucent soap bubbles */}
      <div className="pg-bath-bubbles" aria-hidden="true">
        {floatingBubbles.map((b, idx) => (
          <span
            key={idx}
            className="pg-bath-bubble"
            style={{
              left: b.left,
              width: `${b.size}px`,
              height: `${b.size}px`,
              animationDelay: b.delay,
              animationDuration: b.dur
            }}
          />
        ))}
      </div>
    </div>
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
  const isSwinging = elapsed < 10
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
  const phase = elapsed < 7 ? 'swing' : elapsed < 14 ? 'bridge' : 'slide'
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

  const isBed = item.familyId === 'bed'
  const isBath = item.familyId === 'bathtub'

  return (
    <div
      className={`playground-play-overlay ${isBed ? 'is-bed-mode' : isBath ? 'is-bath-mode' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={`正在互动：${item.name}`}
    >
      {isBed ? <BedBackdrop /> : isBath ? <BathBackdrop /> : <PlaygroundBackdrop tier={item.tier} />}

      <header className="playground-play-hud">
        <button className="playground-exit-btn" onClick={onFinish}>
          <ArrowLeft size={18} />
          <span>提前返回</span>
        </button>

        <div className="playground-title-pill">
          <Sparkles size={17} />
          <strong>{item.name}</strong>
          <span>· {getActivityLabel(item, elapsed)}</span>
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
        {isBed ? (
          <BedSleepStage item={item} appearance={appearance} waveKey={waveKey} />
        ) : isBath ? (
          <BathtubBathStage item={item} appearance={appearance} waveKey={waveKey} />
        ) : item.tier === 1 ? (
          <SwingPlayStage appearance={appearance} waveKey={waveKey} />
        ) : item.tier === 2 ? (
          <SlidePlayStage appearance={appearance} waveKey={waveKey} />
        ) : item.tier === 3 ? (
          <ComboPlayStage appearance={appearance} waveKey={waveKey} elapsed={elapsed} />
        ) : (
          <GrandPlaygroundStage appearance={appearance} waveKey={waveKey} elapsed={elapsed} />
        )}

        {/* Cheerful floating sparkles */}
        <span className="pg-sparkle pg-sp-1" aria-hidden="true">{isBed ? '★' : isBath ? '◌' : '✦'}</span>
        <span className="pg-sparkle pg-sp-2" aria-hidden="true">{isBed ? '☾' : isBath ? '✦' : '✿'}</span>
        <span className="pg-sparkle pg-sp-3" aria-hidden="true">✦</span>
        <span className="pg-sparkle pg-sp-4" aria-hidden="true">{isBed ? '✧' : '♪'}</span>
      </main>
    </div>
  )
}
