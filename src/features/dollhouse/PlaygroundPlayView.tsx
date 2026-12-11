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

export interface SeaCreature {
  id: 'jellyfish' | 'shark' | 'whale' | 'crocodile' | 'crab' | 'shrimp' | 'goldfish' | 'octopus' | 'lobster'
  name: string
}

export const SEA_CREATURES: SeaCreature[] = [
  { id: 'jellyfish', name: '水母' },
  { id: 'shark', name: '鲨鱼' },
  { id: 'whale', name: '鲸鱼' },
  { id: 'crocodile', name: '鳄鱼' },
  { id: 'crab', name: '螃蟹' },
  { id: 'shrimp', name: '小虾' },
  { id: 'goldfish', name: '金鱼' },
  { id: 'octopus', name: '八爪鱼' },
  { id: 'lobster', name: '龙虾' }
]

export function pickRandomSeaCreatures(count = 2, random: () => number = Math.random): SeaCreature[] {
  const pool = [...SEA_CREATURES]
  for (let i = pool.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  return pool.slice(0, Math.min(count, pool.length))
}

function getActivityLabel(item: DollhouseItem, elapsed: number, seaPair?: SeaCreature[]): string {
  if (item.familyId === 'swimming-pool') {
    const first = seaPair?.[0]?.name ?? '海洋小伙伴'
    const second = seaPair?.[1]?.name ?? '海洋小伙伴'
    if (elapsed < 2) return '阳光和彩虹照耀着大海，正在海面上开心漂浮！'
    if (elapsed <= 10) return `快看水底！可爱的「${first}」正从你脚下游过～`
    if (elapsed <= 19) return `哇！一只「${second}」也游过清澈的海底啦！`
    return '在阳光彩虹大海上漂浮游泳真惬意呀！'
  }
  if (item.familyId === 'hammock-tent') {
    if (elapsed < 5) return '微风轻拂森林，躺在摇摇床上轻轻摇摆入睡 zZ...'
    if (elapsed < 9) return '小鸟飞过林间，小猴子正在树梢跳来跳去！'
    if (elapsed < 15) return '哇！一只小老虎悄悄路过森林草地，没有吵醒你哦～'
    return '森林恢复宁静，在摇摇床上做着香甜的美梦 zZ...'
  }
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

function ForestBackdrop({ showTiger }: { showTiger: boolean }) {
  return (
    <svg className="pg-backdrop-svg" viewBox="0 0 1000 620" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="pg-forest-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#69c2f5" />
          <stop offset="52%" stopColor="#bde8ff" />
          <stop offset="100%" stopColor="#e8f9d8" />
        </linearGradient>
        <linearGradient id="pg-forest-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6ec04c" />
          <stop offset="52%" stopColor="#4f9e36" />
          <stop offset="100%" stopColor="#357224" />
        </linearGradient>
        <linearGradient id="pg-forest-beam" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#fff8c9" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#fff8c9" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Sky & warm forest sun */}
      <rect x="0" y="0" width="1000" height="410" fill="url(#pg-forest-sky)" />
      <circle cx="820" cy="84" r="42" fill="#fff4b0" opacity="0.92" />
      <circle cx="820" cy="84" r="76" fill="#fff4b0" opacity="0.22" />

      {/* Sunbeams filtering through canopy */}
      <polygon points="180,0 320,0 470,450 280,450" fill="url(#pg-forest-beam)" />
      <polygon points="560,0 690,0 820,450 640,450" fill="url(#pg-forest-beam)" />

      {/* Distant misty forest hills & soft layered woodland silhouettes */}
      <path d="M0 368 Q190 292 410 340 Q670 282 1000 348 L1000 420 L0 420 Z" fill="#5da666" opacity="0.68" />
      <path
        d="M0 385 Q65 322 135 352 Q215 294 305 344 Q395 302 485 352 Q595 296 695 346 Q790 292 885 342 Q950 314 1000 346 L1000 425 L0 425 Z"
        fill="#499152"
        opacity="0.72"
      />

      {/* Midground storybook broadleaf trees with sculpted trunks, forked boughs & dappled crowns */}
      {[
        { x: 145, y: 372, s: 1.05, c1: '#2f7a38', c2: '#4ea34b', c3: '#80cc5e' },
        { x: 285, y: 382, s: 0.88, c1: '#37853e', c2: '#58ad52', c3: '#8ad466' },
        { x: 715, y: 380, s: 0.92, c1: '#33803c', c2: '#54a84e', c3: '#86d062' },
        { x: 858, y: 370, s: 1.08, c1: '#2b7334', c2: '#499c47', c3: '#7bc65a' }
      ].map((t, idx) => (
        <g key={idx} transform={`translate(${t.x}, ${t.y}) scale(${t.s})`}>
          {/* Ground shadow */}
          <ellipse cx="0" cy="24" rx="46" ry="10" fill="rgba(26, 62, 22, 0.25)" />
          {/* Tapered trunk with flared roots & forked boughs */}
          <path
            d="M-16,22 Q-10,0 -9,-76 L9,-76 Q10,0 18,22 Q4,18 -16,22 Z"
            fill="#6f492a"
            stroke="#4a2e18"
            strokeWidth="2"
          />
          <path d="M-4,-52 Q-22,-74 -36,-88 M4,-56 Q22,-76 34,-90" fill="none" stroke="#6f492a" strokeWidth="7" strokeLinecap="round" />
          {/* Deep shadow foliage base */}
          <path
            d="M-64,-78 C-78,-102 -64,-134 -38,-136 C-28,-164 26,-166 38,-138 C66,-136 78,-102 62,-78 C50,-62 -50,-62 -64,-78 Z"
            fill={t.c1}
          />
          {/* Mid lush leaf clusters */}
          <path
            d="M-54,-88 C-66,-110 -52,-136 -28,-136 C-18,-160 22,-160 32,-136 C56,-134 66,-108 52,-88 C38,-74 -40,-74 -54,-88 Z"
            fill={t.c2}
          />
          {/* Sunlit upper crown puffs */}
          <ellipse cx="-18" cy="-130" rx="28" ry="18" fill={t.c3} opacity="0.88" />
          <ellipse cx="20" cy="-124" rx="24" ry="16" fill={t.c3} opacity="0.82" />
          <ellipse cx="0" cy="-106" rx="34" ry="16" fill={t.c3} opacity="0.55" />
        </g>
      ))}

      {/* Forest floor meadow */}
      <rect x="0" y="388" width="1000" height="232" fill="url(#pg-forest-ground)" />
      <ellipse cx="500" cy="528" rx="370" ry="62" fill="#89d65c" opacity="0.34" />

      {/* Lush leafy forest fern bushes & wildflowers */}
      <g>
        <path d="M0,458 Q36,386 94,404 Q142,374 186,430 Q120,468 0,468 Z" fill="#2e7a34" />
        <path d="M0,458 Q46,412 104,424 Q146,406 174,444 L0,466 Z" fill="#4aa148" />
        <path d="M1000,458 Q964,386 906,404 Q858,374 814,430 Q880,468 1000,468 Z" fill="#2e7a34" />
        <path d="M1000,458 Q954,412 896,424 Q854,406 826,444 L1000,466 Z" fill="#4aa148" />
        {[[68, 434], [122, 442], [878, 438], [932, 430]].map(([fx, fy], idx) => (
          <g key={idx}>
            <circle cx={fx} cy={fy} r="5" fill={idx % 2 === 0 ? '#fff2a6' : '#ffd2e4'} />
            <circle cx={fx} cy={fy} r="2" fill="#f5a838" />
          </g>
        ))}
      </g>
      {/* Cute spotted forest mushrooms */}
      {[[164, 540], [835, 534]].map(([mx, my], idx) => (
        <g key={idx}>
          <rect x={mx - 6} y={my} width="12" height="18" rx="4" fill="#fff5e4" stroke="#8a6544" strokeWidth="1.5" />
          <path d={`M${mx - 18},${my + 2} Q${mx},${my - 20} ${mx + 18},${my + 2} Z`} fill="#ef6d7e" stroke="#8a3d48" strokeWidth="1.5" />
          <circle cx={mx - 6} cy={my - 5} r="2.6" fill="#ffffff" />
          <circle cx={mx + 6} cy={my - 4} r="2.2" fill="#ffffff" />
        </g>
      ))}

      {/* Flying forest birds crossing the upper sky */}
      <g className="pg-forest-bird pg-bird-1">
        <ellipse cx="0" cy="0" rx="15" ry="9" fill="#5ac2f5" stroke="#2c668a" strokeWidth="1.6" />
        <circle cx="13" cy="-4" r="6.5" fill="#5ac2f5" stroke="#2c668a" strokeWidth="1.5" />
        <polygon points="19,-4 26,-2 19,1" fill="#ffb842" />
        <circle cx="15" cy="-5.5" r="1.4" fill="#1e2a36" />
        <path className="pg-bird-wing" d="M-4,-3 Q-14,-22 6,-12 Z" fill="#9be0ff" stroke="#2c668a" strokeWidth="1.4" />
        <polygon points="-14,0 -24,-6 -22,4" fill="#3a9ad1" />
      </g>
      <g className="pg-forest-bird pg-bird-2">
        <ellipse cx="0" cy="0" rx="13" ry="8" fill="#ffd95a" stroke="#9e6d18" strokeWidth="1.5" />
        <circle cx="11" cy="-3.5" r="5.5" fill="#ffd95a" stroke="#9e6d18" strokeWidth="1.4" />
        <polygon points="16,-3.5 22,-1.5 16,1" fill="#f27a38" />
        <circle cx="12.5" cy="-4.5" r="1.2" fill="#2a2216" />
        <path className="pg-bird-wing" d="M-3,-2 Q-12,-19 5,-10 Z" fill="#fff2a6" stroke="#9e6d18" strokeWidth="1.3" />
        <polygon points="-12,0 -20,-5 -18,4" fill="#e5a82e" />
      </g>

      {/* Midway prowling storybook tiger strolling peacefully across the forest clearing */}
      {showTiger && (
        <g className="pg-forest-tiger" aria-label="森林小老虎出没">
          {/* Swishing striped tail */}
          <path className="pg-tiger-tail" d="M-54,-6 Q-78,-26 -68,-44" fill="none" stroke="#f59832" strokeWidth="9" strokeLinecap="round" />
          <path className="pg-tiger-tail" d="M-66,-22 L-58,-18 M-71,-34 L-63,-32" stroke="#3a2414" strokeWidth="3" strokeLinecap="round" />
          {/* Legs */}
          <rect x="-38" y="14" width="14" height="28" rx="6" fill="#f59832" stroke="#6b3e18" strokeWidth="2" />
          <rect x="-16" y="16" width="14" height="26" rx="6" fill="#e68222" stroke="#6b3e18" strokeWidth="2" />
          <rect x="14" y="16" width="14" height="26" rx="6" fill="#e68222" stroke="#6b3e18" strokeWidth="2" />
          <rect x="30" y="14" width="14" height="28" rx="6" fill="#f59832" stroke="#6b3e18" strokeWidth="2" />
          {/* Plump orange tiger body with cream belly & black stripes */}
          <ellipse cx="0" cy="2" rx="52" ry="25" fill="#f79c36" stroke="#6b3e18" strokeWidth="2.4" />
          <ellipse cx="2" cy="14" rx="34" ry="11" fill="#fff2d6" />
          <path d="M-26,-21 L-20,-6 L-14,-22 M-2,-23 L4,-7 L10,-22 M20,-20 L25,-6 L30,-18" fill="#3b2414" />
          {/* Cute tiger head */}
          <circle cx="48" cy="-12" r="24" fill="#f79c36" stroke="#6b3e18" strokeWidth="2.4" />
          <circle cx="33" cy="-32" r="8" fill="#f79c36" stroke="#6b3e18" strokeWidth="2" />
          <circle cx="33" cy="-32" r="4" fill="#ffd9b3" />
          <circle cx="62" cy="-32" r="8" fill="#f79c36" stroke="#6b3e18" strokeWidth="2" />
          <circle cx="62" cy="-32" r="4" fill="#ffd9b3" />
          {/* Forehead stripes */}
          <path d="M44,-35 L48,-24 L52,-35" fill="#3b2414" />
          {/* Cream muzzle, pink nose & cute eyes */}
          <ellipse cx="52" cy="-4" rx="14" ry="10" fill="#fff5e0" />
          <circle cx="42" cy="-16" r="3" fill="#2a1a10" />
          <circle cx="58" cy="-16" r="3" fill="#2a1a10" />
          <circle cx="43" cy="-17" r="1" fill="#ffffff" />
          <circle cx="59" cy="-17" r="1" fill="#ffffff" />
          <polygon points="48,-9 56,-9 52,-4" fill="#e86f7c" />
          <path d="M52,-4 Q48,1 44,-1 M52,-4 Q56,1 60,-1" fill="none" stroke="#6b3e18" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}

      {/* Left & right sculpted organic oak boughs & layered canopy leaves for monkeys */}
      <g>
        {/* Sculpted tapering left bough with smaller twig */}
        <path
          d="M-10,164 Q112,150 258,204 Q256,214 246,214 Q114,174 -10,192 Z"
          fill="#754c2c"
          stroke="#4a2e18"
          strokeWidth="2.5"
        />
        <path d="M126,166 Q164,132 198,124" fill="none" stroke="#754c2c" strokeWidth="8" strokeLinecap="round" />
        {/* Sculpted tapering right bough with smaller twig */}
        <path
          d="M1010,156 Q888,144 742,196 Q744,206 754,206 Q886,166 1010,184 Z"
          fill="#754c2c"
          stroke="#4a2e18"
          strokeWidth="2.5"
        />
        <path d="M874,158 Q836,124 802,118" fill="none" stroke="#754c2c" strokeWidth="8" strokeLinecap="round" />
        {/* Delicate hanging forest vines */}
        <path d="M188,126 Q180,178 192,226 M812,120 Q822,172 808,218" fill="none" stroke="#4ea34b" strokeWidth="3.5" strokeLinecap="round" opacity="0.85" />
        {/* Layered lush overhead forest canopy */}
        <g fill="#266b30">
          <path d="M-20,0 L340,0 C320,58 272,88 220,76 C192,112 128,118 92,94 C54,122 -4,116 -20,82 Z" />
          <path d="M1020,0 L660,0 C680,58 728,88 780,76 C808,112 872,118 908,94 C946,122 1004,116 1020,82 Z" />
        </g>
        <g fill="#3f9442">
          <path d="M-10,0 L306,0 C286,44 244,68 202,58 C176,90 122,94 90,74 C56,96 8,92 -10,64 Z" />
          <path d="M1010,0 L694,0 C714,44 756,68 798,58 C824,90 878,94 910,74 C944,96 992,92 1010,64 Z" />
        </g>
        <g fill="#76c954" opacity="0.82">
          <ellipse cx="96" cy="46" rx="54" ry="24" />
          <ellipse cx="212" cy="36" rx="44" ry="18" />
          <ellipse cx="792" cy="36" rx="46" ry="18" />
          <ellipse cx="904" cy="46" rx="56" ry="24" />
        </g>
      </g>

      {/* Playful Monkey #1 hopping on left tree branch */}
      <g className="pg-forest-monkey pg-monkey-left">
        {/* Curled tail */}
        <path d="M-16,12 Q-34,12 -32,-6 Q-30,-16 -20,-14" fill="none" stroke="#8a5632" strokeWidth="5" strokeLinecap="round" />
        {/* Body & limbs */}
        <ellipse cx="0" cy="8" rx="14" ry="17" fill="#9c623a" stroke="#5a361d" strokeWidth="2" />
        <ellipse cx="0" cy="10" rx="8" ry="11" fill="#f7d5b0" />
        <path d="M-10,2 L-22,-10 M10,2 L22,-8" stroke="#9c623a" strokeWidth="6" strokeLinecap="round" />
        <path d="M-7,22 L-11,34 M7,22 L12,34" stroke="#9c623a" strokeWidth="6" strokeLinecap="round" />
        {/* Cute monkey head & ears */}
        <circle cx="-15" cy="-14" r="6" fill="#9c623a" stroke="#5a361d" strokeWidth="1.6" />
        <circle cx="-15" cy="-14" r="3" fill="#f7d5b0" />
        <circle cx="15" cy="-14" r="6" fill="#9c623a" stroke="#5a361d" strokeWidth="1.6" />
        <circle cx="15" cy="-14" r="3" fill="#f7d5b0" />
        <circle cx="0" cy="-14" r="14" fill="#9c623a" stroke="#5a361d" strokeWidth="2" />
        <ellipse cx="0" cy="-10" rx="10" ry="8" fill="#f7d5b0" />
        <circle cx="-4.5" cy="-15" r="2.2" fill="#2a1a10" />
        <circle cx="4.5" cy="-15" r="2.2" fill="#2a1a10" />
        <path d="M-4,-8 Q0,-4 4,-8" fill="none" stroke="#5a361d" strokeWidth="1.8" strokeLinecap="round" />
      </g>

      {/* Playful Monkey #2 hopping on right tree branch */}
      <g className="pg-forest-monkey pg-monkey-right">
        <path d="M16,12 Q34,12 32,-6 Q30,-16 20,-14" fill="none" stroke="#8a5632" strokeWidth="5" strokeLinecap="round" />
        <ellipse cx="0" cy="8" rx="14" ry="17" fill="#9c623a" stroke="#5a361d" strokeWidth="2" />
        <ellipse cx="0" cy="10" rx="8" ry="11" fill="#f7d5b0" />
        <path d="M-10,2 L-22,-8 M10,2 L22,-10" stroke="#9c623a" strokeWidth="6" strokeLinecap="round" />
        <path d="M-7,22 L-12,34 M7,22 L11,34" stroke="#9c623a" strokeWidth="6" strokeLinecap="round" />
        <circle cx="-15" cy="-14" r="6" fill="#9c623a" stroke="#5a361d" strokeWidth="1.6" />
        <circle cx="-15" cy="-14" r="3" fill="#f7d5b0" />
        <circle cx="15" cy="-14" r="6" fill="#9c623a" stroke="#5a361d" strokeWidth="1.6" />
        <circle cx="15" cy="-14" r="3" fill="#f7d5b0" />
        <circle cx="0" cy="-14" r="14" fill="#9c623a" stroke="#5a361d" strokeWidth="2" />
        <ellipse cx="0" cy="-10" rx="10" ry="8" fill="#f7d5b0" />
        <circle cx="-4.5" cy="-15" r="2.2" fill="#2a1a10" />
        <circle cx="4.5" cy="-15" r="2.2" fill="#2a1a10" />
        <path d="M-4,-8 Q0,-4 4,-8" fill="none" stroke="#5a361d" strokeWidth="1.8" strokeLinecap="round" />
      </g>
    </svg>
  )
}

function HammockSleepStage({
  item,
  appearance,
  waveKey
}: {
  item: DollhouseItem
  appearance: AvatarAppearance
  waveKey: number
}) {
  const palettes: Record<number, { fabric: string; stripe: string; trim: string; blanket: string }> = {
    1: { fabric: '#fde3d8', stripe: '#f29cb5', trim: '#c8a882', blanket: '#bce6d8' },
    2: { fabric: '#fffaf2', stripe: '#f7bfd0', trim: '#e2c9a6', blanket: '#fde4ec' },
    3: { fabric: '#d7f3e8', stripe: '#8ecfb8', trim: '#c8a882', blanket: '#fff1c9' },
    4: { fabric: '#ffe2ee', stripe: '#f497b8', trim: '#eab949', blanket: '#ffd6e8' },
    5: { fabric: '#e4dcff', stripe: '#b89eff', trim: '#f4c752', blanket: '#d6eaff' }
  }
  const pal = palettes[item.tier] ?? palettes[1]

  return (
    <div className="pg-facility-stage pg-stage-hammock">
      {/* Sculpted storybook ancient oak trees anchoring the hammock */}
      <svg className="pg-facility-svg pg-layer-back" viewBox="0 0 800 560" aria-hidden="true">
        <defs>
          <linearGradient id="pg-oak-left" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#5c381c" />
            <stop offset="48%" stopColor="#8b5a34" />
            <stop offset="82%" stopColor="#a87346" />
            <stop offset="100%" stopColor="#6e4423" />
          </linearGradient>
          <linearGradient id="pg-oak-right" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#6e4423" />
            <stop offset="22%" stopColor="#a87346" />
            <stop offset="56%" stopColor="#8b5a34" />
            <stop offset="100%" stopColor="#5c381c" />
          </linearGradient>
        </defs>

        {/* Ground shadows */}
        <ellipse cx="400" cy="516" rx="315" ry="26" fill="rgba(26, 62, 20, 0.28)" />
        <ellipse cx="96" cy="522" rx="74" ry="18" fill="rgba(26, 62, 20, 0.34)" />
        <ellipse cx="704" cy="522" rx="74" ry="18" fill="rgba(26, 62, 20, 0.34)" />

        {/* Left ancient oak tree: organic curved trunk, buttress roots, spreading boughs & tree hollow */}
        <g>
          <path
            d="M42,10 C54,88 64,146 66,220 C68,318 64,424 32,516 C56,528 74,522 86,506 C96,522 114,528 148,518 C118,454 114,344 116,230 C118,176 138,140 184,116 C172,102 152,102 126,118 C118,74 114,36 122,10 Z"
            fill="url(#pg-oak-left)"
            stroke="#4a2b14"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Organic bark grain ridges */}
          <path
            d="M78,94 Q74,174 82,256 M96,134 Q102,228 94,322 M76,348 Q72,422 58,488 M100,382 Q104,442 122,494"
            fill="none"
            stroke="#59351a"
            strokeWidth="2.8"
            strokeLinecap="round"
            opacity="0.6"
          />
          {/* Cute cozy tree hollow */}
          <ellipse cx="88" cy="306" rx="13" ry="18" fill="#3b2210" stroke="#59351a" strokeWidth="2.5" />
          <path d="M96,294 Q102,306 96,318" fill="none" stroke="#b98354" strokeWidth="2" opacity="0.65" />
          {/* Soft green moss tufts at roots */}
          <path d="M36,512 Q52,496 68,508 Q84,494 102,510 Q122,498 142,514 Z" fill="#5eb84c" stroke="#367a2d" strokeWidth="2" />
          {/* Lush layered upper foliage crown on left tree */}
          <path
            d="M-12,92 C-8,38 38,6 102,12 C142,4 198,26 218,70 C244,98 222,144 176,144 C144,166 84,164 52,140 C12,148 -18,124 -12,92 Z"
            fill="#2b7532"
            stroke="#1e5424"
            strokeWidth="2.5"
          />
          <path
            d="M4,86 C12,42 54,18 106,24 C144,18 188,38 202,74 C218,98 198,132 162,130 C134,148 84,144 58,124 C24,128 0,110 4,86 Z"
            fill="#47a148"
          />
          <ellipse cx="86" cy="54" rx="48" ry="22" fill="#7ed15c" opacity="0.85" />
          <ellipse cx="154" cy="76" rx="34" ry="18" fill="#7ed15c" opacity="0.72" />
          {/* Tiny blossom accents in crown */}
          <circle cx="56" cy="108" r="4.5" fill="#fff3b0" />
          <circle cx="174" cy="102" r="4.5" fill="#ffd2e4" />
        </g>

        {/* Right ancient oak tree: organic curved trunk, buttress roots, spreading boughs & foliage */}
        <g>
          <path
            d="M758,10 C746,88 736,146 734,220 C732,318 736,424 768,516 C744,528 726,522 714,506 C704,522 686,528 652,518 C682,454 686,344 684,230 C682,176 662,140 616,116 C628,102 648,102 674,118 C682,74 686,36 678,10 Z"
            fill="url(#pg-oak-right)"
            stroke="#4a2b14"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d="M722,94 Q726,174 718,256 M704,134 Q698,228 706,322 M724,348 Q728,422 742,488 M700,382 Q696,442 678,494"
            fill="none"
            stroke="#59351a"
            strokeWidth="2.8"
            strokeLinecap="round"
            opacity="0.6"
          />
          {/* Soft green moss tufts at right roots */}
          <path d="M658,514 Q678,498 698,510 Q716,494 732,508 Q748,496 764,512 Z" fill="#5eb84c" stroke="#367a2d" strokeWidth="2" />
          {/* Lush layered upper foliage crown on right tree */}
          <path
            d="M812,92 C808,38 762,6 698,12 C658,4 602,26 582,70 C556,98 578,144 624,144 C656,166 716,164 748,140 C788,148 818,124 812,92 Z"
            fill="#2b7532"
            stroke="#1e5424"
            strokeWidth="2.5"
          />
          <path
            d="M796,86 C788,42 746,18 694,24 C656,18 612,38 598,74 C582,98 602,132 638,130 C666,148 716,144 742,124 C776,128 800,110 796,86 Z"
            fill="#47a148"
          />
          <ellipse cx="714" cy="54" rx="48" ry="22" fill="#7ed15c" opacity="0.85" />
          <ellipse cx="646" cy="76" rx="34" ry="18" fill="#7ed15c" opacity="0.72" />
          <circle cx="744" cy="108" r="4.5" fill="#fff3b0" />
          <circle cx="626" cy="102" r="4.5" fill="#ffd2e4" />
        </g>

        {/* Thick coiled hemp rope wraps around both sculpted trunks */}
        <g fill="#e0bd86" stroke="#6f4c26" strokeWidth="2.4">
          <rect x="64" y="204" width="54" height="10" rx="5" />
          <rect x="65" y="213" width="52" height="9" rx="4.5" />
          <rect x="682" y="204" width="54" height="10" rx="5" />
          <rect x="683" y="213" width="52" height="9" rx="4.5" />
        </g>
      </svg>

      {/* Unified gently swaying hammock + sleeping princess + blanket */}
      <div className="pg-hammock-rocker">
        {/* Back hammock ropes, canvas sling & soft pillow */}
        <svg className="pg-facility-svg pg-layer-back" viewBox="0 0 800 560" aria-hidden="true">
          {/* Braided suspension ropes */}
          <line x1="114" y1="212" x2="200" y2="302" stroke={pal.trim} strokeWidth="7" strokeLinecap="round" />
          <line x1="686" y1="212" x2="600" y2="302" stroke={pal.trim} strokeWidth="7" strokeLinecap="round" />
          {/* Curved hammock back canvas */}
          <path
            d="M188,294 Q400,398 612,294 Q572,416 400,424 Q228,416 188,294 Z"
            fill={pal.fabric}
            stroke="#5d4232"
            strokeWidth="4.5"
          />
          {/* Cozy pillow on left side of hammock */}
          <ellipse cx="256" cy="340" rx="58" ry="30" transform="rotate(14 256 340)" fill="#ffffff" stroke="#d4c2d0" strokeWidth="3.5" />
        </svg>

        {/* Dressed-up princess lying peacefully inside the swaying hammock */}
        <div className="pg-avatar-slot pg-avatar-on-hammock">
          <PrincessScene appearance={appearance} waveKey={waveKey} embedMode sleeping />
        </div>

        {/* Front curved hammock wrap, decorative stripe & lace fringe over her body */}
        <svg className="pg-facility-svg pg-layer-front" viewBox="0 0 800 560" aria-hidden="true">
          {/* Soft blanket draped across her */}
          <path
            d="M312,334 Q454,320 572,338 Q528,410 400,416 Q330,414 294,386 Z"
            fill={pal.blanket}
            stroke="#5d4232"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          {/* Front curved hammock rim */}
          <path
            d="M192,302 Q400,432 608,302 Q566,434 400,440 Q234,434 192,302 Z"
            fill={pal.fabric}
            stroke="#5d4232"
            strokeWidth="4.5"
            opacity="0.96"
          />
          {/* Decorative woven stripe */}
          <path d="M232,356 Q400,432 568,356" fill="none" stroke={pal.stripe} strokeWidth="10" strokeLinecap="round" opacity="0.82" />
          {/* Boho lace tassel fringe hanging below hammock */}
          <path
            d="M250,410 Q280,446 310,424 Q340,456 370,434 Q400,462 430,434 Q460,456 490,424 Q520,446 550,410"
            fill="none"
            stroke="#fff7ea"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M250,410 Q280,446 310,424 Q340,456 370,434 Q400,462 430,434 Q460,456 490,424 Q520,446 550,410"
            fill="none"
            stroke="#c9ae8c"
            strokeWidth="2"
          />
        </svg>

        {/* Rising zZ sleep bubbles */}
        <div className="pg-zzz-emitter pg-zzz-hammock" aria-hidden="true">
          <span className="pg-zzz pg-zzz-1">z</span>
          <span className="pg-zzz pg-zzz-2">Z</span>
          <span className="pg-zzz pg-zzz-3">zZ</span>
          <span className="pg-zzz pg-zzz-4">z</span>
          <span className="pg-zzz pg-zzz-5">Z</span>
        </div>
      </div>
    </div>
  )
}

function SeaCreatureArt({ id }: { id: SeaCreature['id'] }) {
  switch (id) {
    case 'jellyfish':
      return (
        <g>
          <path d="M-28,0 C-30,-34 30,-34 28,0 Q0,10 -28,0 Z" fill="#ffb8e6" stroke="#c95aa6" strokeWidth="2.4" opacity="0.92" />
          <path d="M-16,-6 C-14,-22 14,-22 16,-6" fill="#ffe6f7" opacity="0.7" />
          <circle cx="-8" cy="-10" r="2.6" fill="#4f2244" />
          <circle cx="8" cy="-10" r="2.6" fill="#4f2244" />
          <path d="M-4,-4 Q0,0 4,-4" fill="none" stroke="#4f2244" strokeWidth="1.8" strokeLinecap="round" />
          {[-18, -8, 2, 12, 20].map((tx, i) => (
            <path
              key={i}
              d={`M${tx},4 Q${tx - 8},20 ${tx + 4},34 Q${tx - 4},46 ${tx + 2},54`}
              fill="none"
              stroke="#ff9ad8"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          ))}
        </g>
      )
    case 'shark':
      return (
        <g>
          <polygon points="-52,0 -78,-22 -68,0 -78,20" fill="#5e87ad" stroke="#2d4c68" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M-6,-20 Q4,-48 20,-18 Z" fill="#5e87ad" stroke="#2d4c68" strokeWidth="2.2" />
          <path d="M-56,0 C-34,-28 24,-28 58,0 C24,26 -34,24 -56,0 Z" fill="#739ec4" stroke="#2d4c68" strokeWidth="2.4" />
          <path d="M-38,6 C-12,20 26,18 52,2 C26,10 -12,12 -38,6 Z" fill="#eef6fc" />
          <path d="M8,-6 L6,6 M14,-6 L12,6 M20,-5 L18,5" stroke="#2d4c68" strokeWidth="2" strokeLinecap="round" />
          <circle cx="34" cy="-6" r="3.4" fill="#182430" />
          <circle cx="35" cy="-7" r="1.1" fill="#ffffff" />
          <path d="M32,6 Q42,10 50,4" fill="none" stroke="#2d4c68" strokeWidth="2" strokeLinecap="round" />
        </g>
      )
    case 'whale':
      return (
        <g>
          <path d="M-58,4 Q-84,-16 -78,6 Q-84,24 -58,12 Z" fill="#4f95d9" stroke="#235488" strokeWidth="2.2" />
          <path d="M-62,6 C-56,-34 18,-42 64,-8 C74,6 64,26 24,26 C-20,26 -54,22 -62,6 Z" fill="#5ca8f0" stroke="#235488" strokeWidth="2.6" />
          <path d="M-24,14 C8,26 52,26 62,8 C42,14 4,14 -24,14 Z" fill="#e8f5ff" />
          <path d="M4,12 Q-6,32 18,28 Q22,18 14,12 Z" fill="#458bd1" stroke="#235488" strokeWidth="2" />
          <circle cx="42" cy="-2" r="3.6" fill="#182a40" />
          <circle cx="43.2" cy="-3.2" r="1.2" fill="#ffffff" />
          <path d="M40,8 Q50,12 58,6" fill="none" stroke="#235488" strokeWidth="2" strokeLinecap="round" />
        </g>
      )
    case 'crocodile':
      return (
        <g>
          <path d="M-74,4 Q-44,-10 -18,-10 L28,-10 C48,-10 66,-4 70,6 C66,16 42,18 18,16 L-34,16 Q-58,14 -74,4 Z" fill="#5bb856" stroke="#2b6e28" strokeWidth="2.4" />
          <path d="M-46,-6 L-40,-15 L-34,-8 L-26,-16 L-18,-10 L-10,-17 L-2,-10" fill="#3f963a" stroke="#2b6e28" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M-26,12 Q10,19 52,12" fill="none" stroke="#d9f2b8" strokeWidth="5" strokeLinecap="round" />
          <ellipse cx="-16" cy="18" rx="9" ry="5" fill="#4ea348" stroke="#2b6e28" strokeWidth="1.8" />
          <ellipse cx="18" cy="18" rx="9" ry="5" fill="#4ea348" stroke="#2b6e28" strokeWidth="1.8" />
          <circle cx="32" cy="-12" r="7" fill="#5bb856" stroke="#2b6e28" strokeWidth="2" />
          <circle cx="33" cy="-12" r="3.2" fill="#ffffff" />
          <circle cx="34" cy="-12" r="1.8" fill="#182418" />
          <path d="M38,6 L66,6" stroke="#2b6e28" strokeWidth="2" />
          <polygon points="44,6 47,12 50,6" fill="#ffffff" />
          <polygon points="54,6 57,12 60,6" fill="#ffffff" />
        </g>
      )
    case 'crab':
      return (
        <g>
          {[-26, -16, -6].map((lx, i) => (
            <g key={i} stroke="#d44a3a" strokeWidth="4" strokeLinecap="round">
              <line x1={lx} y1="12" x2={lx - 14} y2={24 + i * 2} />
              <line x1={-lx} y1="12" x2={-lx + 14} y2={24 + i * 2} />
            </g>
          ))}
          <path d="M-24,-6 Q-40,-20 -34,-34 Q-22,-28 -26,-16" fill="#f25c4b" stroke="#8f291e" strokeWidth="2.2" />
          <path d="M24,-6 Q40,-20 34,-34 Q22,-28 26,-16" fill="#f25c4b" stroke="#8f291e" strokeWidth="2.2" />
          <ellipse cx="0" cy="4" rx="30" ry="20" fill="#ff6b57" stroke="#8f291e" strokeWidth="2.4" />
          <line x1="-10" y1="-14" x2="-13" y2="-25" stroke="#d44a3a" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="10" y1="-14" x2="13" y2="-25" stroke="#d44a3a" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="-13" cy="-26" r="5" fill="#ffffff" stroke="#8f291e" strokeWidth="1.6" />
          <circle cx="13" cy="-26" r="5" fill="#ffffff" stroke="#8f291e" strokeWidth="1.6" />
          <circle cx="-13" cy="-26" r="2.2" fill="#221818" />
          <circle cx="13" cy="-26" r="2.2" fill="#221818" />
          <path d="M-8,8 Q0,14 8,8" fill="none" stroke="#8f291e" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )
    case 'shrimp':
      return (
        <g>
          <path d="M36,-6 Q58,-24 72,-14 M36,-2 Q62,-6 74,8" fill="none" stroke="#f79b6b" strokeWidth="2" strokeLinecap="round" />
          <polygon points="-38,6 -56,-4 -52,12 -44,20" fill="#ff8f66" stroke="#a64628" strokeWidth="1.8" />
          <path d="M-38,6 C-28,-16 14,-20 38,-4 C28,12 -4,14 -38,6 Z" fill="#ffa378" stroke="#a64628" strokeWidth="2.2" />
          <path d="M-16,-9 Q-14,4 -18,10 M0,-12 Q2,2 -2,10 M16,-11 Q18,2 14,8" fill="none" stroke="#d96742" strokeWidth="2" />
          <circle cx="28" cy="-6" r="2.8" fill="#1e1410" />
          <circle cx="29" cy="-7" r="1" fill="#ffffff" />
        </g>
      )
    case 'goldfish':
      return (
        <g>
          <path d="M-26,0 Q-52,-24 -46,0 Q-54,24 -26,4 Z" fill="#ffb84d" stroke="#b85a14" strokeWidth="2" />
          <path d="M-8,-18 Q6,-34 16,-16 Z" fill="#ffb84d" stroke="#b85a14" strokeWidth="1.8" />
          <ellipse cx="4" cy="0" rx="30" ry="20" fill="#ff9436" stroke="#b85a14" strokeWidth="2.4" />
          <ellipse cx="8" cy="6" rx="18" ry="9" fill="#ffd98a" opacity="0.72" />
          <circle cx="20" cy="-4" r="4.8" fill="#ffffff" stroke="#b85a14" strokeWidth="1.4" />
          <circle cx="21.5" cy="-4" r="2.4" fill="#1e1814" />
          <circle cx="22.3" cy="-5" r="0.9" fill="#ffffff" />
          <circle cx="33" cy="3" r="3" fill="#ff6b57" />
        </g>
      )
    case 'octopus':
      return (
        <g>
          {[-26, -14, -2, 10, 22].map((tx, i) => (
            <path
              key={i}
              d={`M${tx},10 Q${tx + (i % 2 === 0 ? -12 : 12)},30 ${tx + (i % 2 === 0 ? -4 : 6)},42`}
              fill="none"
              stroke="#a874e0"
              strokeWidth="7"
              strokeLinecap="round"
            />
          ))}
          <ellipse cx="0" cy="-6" rx="28" ry="24" fill="#b986ed" stroke="#663d99" strokeWidth="2.4" />
          <circle cx="-10" cy="-4" r="5" fill="#ffffff" stroke="#663d99" strokeWidth="1.4" />
          <circle cx="10" cy="-4" r="5" fill="#ffffff" stroke="#663d99" strokeWidth="1.4" />
          <circle cx="-9" cy="-4" r="2.5" fill="#221630" />
          <circle cx="11" cy="-4" r="2.5" fill="#221630" />
          <path d="M-5,6 Q0,11 5,6" fill="none" stroke="#663d99" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )
    case 'lobster':
      return (
        <g>
          <path d="M40,-8 Q64,-28 80,-18 M40,-2 Q66,-10 78,6" fill="none" stroke="#d93b3b" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M32,-12 Q46,-28 60,-20 Q52,-10 38,-8 Z" fill="#e84646" stroke="#7d1c1c" strokeWidth="2" />
          <path d="M32,12 Q46,28 60,20 Q52,10 38,8 Z" fill="#e84646" stroke="#7d1c1c" strokeWidth="2" />
          <polygon points="-46,0 -66,-14 -62,0 -66,14" fill="#d93b3b" stroke="#7d1c1c" strokeWidth="2" />
          <ellipse cx="-20" cy="0" rx="26" ry="13" fill="#e84646" stroke="#7d1c1c" strokeWidth="2.2" />
          <ellipse cx="14" cy="0" rx="24" ry="15" fill="#f25252" stroke="#7d1c1c" strokeWidth="2.2" />
          <circle cx="30" cy="-6" r="3" fill="#1e1414" />
          <circle cx="30" cy="6" r="3" fill="#1e1414" />
        </g>
      )
  }
}

function OceanBackdrop({
  seaPair,
  elapsed
}: {
  seaPair: SeaCreature[]
  elapsed: number
}) {
  const showFirst = elapsed >= 2 && elapsed <= 10
  const showSecond = elapsed >= 11 && elapsed <= 19
  const firstCreature = seaPair[0]
  const secondCreature = seaPair[1]

  return (
    <svg className="pg-backdrop-svg" viewBox="0 0 1000 620" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="pg-ocean-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3fa8f5" />
          <stop offset="45%" stopColor="#8ed4ff" />
          <stop offset="84%" stopColor="#d9f3ff" />
          <stop offset="100%" stopColor="#fff7e3" />
        </linearGradient>
        <radialGradient id="pg-sun-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fffce0" stopOpacity="1" />
          <stop offset="32%" stopColor="#ffe878" stopOpacity="0.88" />
          <stop offset="68%" stopColor="#ffd466" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#ffd466" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pg-ocean-surface-band" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4ad2f5" />
          <stop offset="100%" stopColor="#26a9e0" />
        </linearGradient>
        <linearGradient id="pg-ocean-deep" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#35c4eb" />
          <stop offset="28%" stopColor="#1e98cf" />
          <stop offset="70%" stopColor="#126da6" />
          <stop offset="100%" stopColor="#0b4d7d" />
        </linearGradient>
        <linearGradient id="pg-ocean-ray" x1="0" y1="0" x2="0.18" y2="1">
          <stop offset="0%" stopColor="#dffbff" stopOpacity="0.4" />
          <stop offset="55%" stopColor="#9beeff" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#9beeff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="pg-seabed-sand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f5de9e" />
          <stop offset="55%" stopColor="#e2c07a" />
          <stop offset="100%" stopColor="#c79e58" />
        </linearGradient>
        <filter id="pg-rainbow-blur" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>

      {/* Radiant summer sky */}
      <rect x="0" y="0" width="1000" height="278" fill="url(#pg-ocean-sky)" />

      {/* Soft atmospheric 7-color rainbow with luminous glow halo */}
      <g filter="url(#pg-rainbow-blur)" fill="none" strokeLinecap="round" opacity="0.45">
        <path d="M 110 278 A 375 268 0 0 1 860 278" stroke="#ffffff" strokeWidth="76" />
      </g>
      <g fill="none" strokeLinecap="round" opacity="0.72">
        {[
          { r: 392, c: '#ff7b98' },
          { r: 381, c: '#ffa95c' },
          { r: 370, c: '#ffe366' },
          { r: 359, c: '#76e08c' },
          { r: 348, c: '#5cc8ff' },
          { r: 337, c: '#7896f7' },
          { r: 326, c: '#c084f7' }
        ].map((band) => (
          <path
            key={band.r}
            d={`M ${485 - band.r} 278 A ${band.r} ${band.r * 0.66} 0 0 1 ${485 + band.r} 278`}
            stroke={band.c}
            strokeWidth="11"
          />
        ))}
      </g>

      {/* Radiant sun with warm rotating sunbeams */}
      <g transform="translate(848, 86)">
        <circle cx="0" cy="0" r="118" fill="url(#pg-sun-glow)" />
        <g className="pg-sun-rays" stroke="#fff3a8" strokeWidth="5" strokeLinecap="round" opacity="0.65">
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <line
              key={deg}
              x1="0"
              y1="-54"
              x2="0"
              y2="-72"
              transform={`rotate(${deg})`}
            />
          ))}
        </g>
        <circle cx="0" cy="0" r="40" fill="#fff6b8" />
        <circle cx="-10" cy="-10" r="14" fill="#ffffff" opacity="0.65" />
      </g>

      {/* Sunlit multi-puff drifting clouds framing the rainbow */}
      <g className="dollhouse-cloud" fill="#ffffff" opacity="0.94">
        <ellipse cx="148" cy="112" rx="68" ry="24" />
        <circle cx="118" cy="100" r="26" />
        <circle cx="158" cy="92" r="32" />
        <circle cx="194" cy="104" r="24" />
      </g>
      <g className="dollhouse-cloud slow" fill="#ffffff" opacity="0.9">
        <ellipse cx="628" cy="78" rx="62" ry="20" />
        <circle cx="604" cy="68" r="22" />
        <circle cx="640" cy="64" r="26" />
        <circle cx="672" cy="72" r="19" />
      </g>
      {/* Distant horizon seagulls */}
      <g fill="none" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" opacity="0.88">
        <path d="M292,136 Q302,124 312,136 Q322,124 332,136" />
        <path d="M352,118 Q359,110 366,118 Q373,110 380,118" />
        <path d="M708,142 Q716,133 724,142 Q732,133 740,142" />
      </g>

      {/* Distant sunlit ocean horizon band & golden water shimmer */}
      <rect x="0" y="256" width="1000" height="32" fill="url(#pg-ocean-surface-band)" />
      <g fill="#fff8c8" opacity="0.58">
        <ellipse cx="848" cy="264" rx="74" ry="3.5" />
        <ellipse cx="842" cy="272" rx="52" ry="2.8" />
        <ellipse cx="854" cy="280" rx="34" ry="2.2" />
      </g>

      {/* Deep translucent underwater ocean */}
      <rect x="0" y="284" width="1000" height="336" fill="url(#pg-ocean-deep)" />

      {/* Seamless full-bleed rolling surface wave crests */}
      <g className="pg-ocean-wave-back">
        <path
          d="M-120,282 Q-20,264 80,282 T280,282 T480,282 T680,282 T880,282 T1080,282 L1080,322 L-120,322 Z"
          fill="#5cd4f7"
          opacity="0.58"
        />
        <path
          d="M-120,282 Q-20,264 80,282 T280,282 T480,282 T680,282 T880,282 T1080,282"
          fill="none"
          stroke="#e8fbff"
          strokeWidth="4"
          opacity="0.78"
        />
      </g>
      <g className="pg-ocean-wave-front">
        <path
          d="M-120,308 Q-10,292 100,308 T320,308 T540,308 T760,308 T980,308 T1120,308 L1120,338 Q760,326 420,338 T-120,334 Z"
          fill="#7be4ff"
          opacity="0.34"
        />
        <path
          d="M-120,308 Q-10,292 100,308 T320,308 T540,308 T760,308 T980,308 T1120,308"
          fill="none"
          stroke="#ffffff"
          strokeWidth="3"
          opacity="0.65"
        />
      </g>

      {/* Volumetric underwater sunlight shafts */}
      <polygon points="110,284 215,284 310,620 140,620" fill="url(#pg-ocean-ray)" />
      <polygon points="360,284 480,284 575,620 395,620" fill="url(#pg-ocean-ray)" />
      <polygon points="640,284 755,284 855,620 680,620" fill="url(#pg-ocean-ray)" />
      <polygon points="835,284 915,284 990,620 875,620" fill="url(#pg-ocean-ray)" />

      {/* Distant shimmering tiny school of fish */}
      <g fill="#bceeff" opacity="0.34">
        {[[260, 360], [282, 352], [296, 368], [316, 358], [712, 378], [734, 370], [752, 384]].map(([fx, fy], i) => (
          <g key={i} transform={`translate(${fx}, ${fy})`}>
            <ellipse cx="0" cy="0" rx="8" ry="3.8" />
            <polygon points="-7,0 -13,-4 -13,4" />
          </g>
        ))}
      </g>

      {/* Undulating sandy seabed with distant reef dunes & caustic light ripples */}
      <path d="M0 546 Q180 518 390 544 Q640 572 840 532 Q930 518 1000 534 L1000 620 L0 620 Z" fill="#d9b46e" opacity="0.72" />
      <path d="M0 562 Q220 534 480 564 Q740 588 1000 550 L1000 620 L0 620 Z" fill="url(#pg-seabed-sand)" />
      {/* Sunlit caustic ripples on the sand */}
      <g fill="none" stroke="#fff6cf" strokeWidth="2.5" strokeLinecap="round" opacity="0.42">
        <path d="M180,578 Q220,570 260,578" />
        <path d="M440,586 Q490,576 540,586" />
        <path d="M720,576 Q765,568 810,576" />
      </g>

      {/* Underwater reef rocks on left & right */}
      <g>
        <path d="M-10,602 Q24,522 104,540 Q158,546 184,598 Z" fill="#6b8299" stroke="#455a70" strokeWidth="2" />
        <path d="M22,592 Q52,542 106,554 Q138,560 154,594 Z" fill="#829bb3" opacity="0.65" />
        <path d="M812,600 Q848,536 916,534 Q978,530 1010,598 Z" fill="#6b8299" stroke="#455a70" strokeWidth="2" />
        <path d="M838,592 Q868,548 920,548 Q962,550 982,594 Z" fill="#829bb3" opacity="0.65" />
      </g>

      {/* Lush swaying underwater kelp & ribbon seaweed forests */}
      <g className="pg-seaweed-sway">
        {/* Left tall kelp forest */}
        <path d="M46,574 Q26,512 50,456 Q68,408 42,362" fill="none" stroke="#1e8c5a" strokeWidth="11" strokeLinecap="round" />
        <path d="M46,520 Q24,504 20,486 M48,476 Q72,462 76,444 M50,428 Q26,412 24,394" fill="none" stroke="#2fb06e" strokeWidth="6" strokeLinecap="round" />
        <path d="M88,576 Q108,522 86,472 Q68,430 92,390" fill="none" stroke="#2ea86a" strokeWidth="9" strokeLinecap="round" />
        <path d="M126,578 Q112,534 130,492" fill="none" stroke="#52cc84" strokeWidth="7" strokeLinecap="round" />
        {/* Mid-left seagrass tuft */}
        <path d="M286,568 Q274,530 290,496 M300,568 Q312,534 298,504 M314,570 Q328,542 320,516" fill="none" stroke="#39b872" strokeWidth="6.5" strokeLinecap="round" />
        {/* Mid-right seagrass tuft */}
        <path d="M684,572 Q672,534 686,502 M698,572 Q710,536 696,506" fill="none" stroke="#39b872" strokeWidth="6.5" strokeLinecap="round" />
        {/* Right tall kelp forest */}
        <path d="M950,572 Q972,510 946,454 Q926,408 954,360" fill="none" stroke="#1e8c5a" strokeWidth="11" strokeLinecap="round" />
        <path d="M950,518 Q974,502 978,484 M948,474 Q924,460 920,442" fill="none" stroke="#2fb06e" strokeWidth="6" strokeLinecap="round" />
        <path d="M908,574 Q888,522 912,472 Q930,432 906,392" fill="none" stroke="#2ea86a" strokeWidth="9" strokeLinecap="round" />
        <path d="M866,576 Q880,532 862,492" fill="none" stroke="#52cc84" strokeWidth="7" strokeLinecap="round" />
      </g>

      {/* Vibrant multi-species coral reef (staghorn coral, sea-fan, tube coral & sea anemones) */}
      <g>
        {/* Left branching pink staghorn coral */}
        <path
          d="M162,576 L162,526 M162,554 Q142,540 138,518 M162,544 Q182,530 186,508 M162,534 Q152,512 156,496"
          fill="none"
          stroke="#ff7da3"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M162,576 L162,526 M162,554 Q142,540 138,518 M162,544 Q182,530 186,508"
          fill="none"
          stroke="#ffc2d6"
          strokeWidth="3.2"
          strokeLinecap="round"
          opacity="0.7"
        />
        {/* Left sunny yellow tube coral */}
        <rect x="206" y="544" width="12" height="32" rx="6" fill="#ffd95a" stroke="#c98e20" strokeWidth="1.6" />
        <rect x="220" y="534" width="13" height="42" rx="6.5" fill="#ffe47a" stroke="#c98e20" strokeWidth="1.6" />
        <rect x="235" y="548" width="11" height="28" rx="5.5" fill="#ffd95a" stroke="#c98e20" strokeWidth="1.6" />

        {/* Right violet sea-fan coral */}
        <path
          d="M806,574 L806,518 M806,556 Q784,540 778,514 M806,548 Q828,532 834,508 M806,534 Q792,512 794,492 M806,534 Q820,512 818,494"
          fill="none"
          stroke="#b986f2"
          strokeWidth="9"
          strokeLinecap="round"
        />
        {/* Right coral-orange brain/cluster coral */}
        <path
          d="M736,576 C726,544 748,528 762,546 C774,522 800,536 792,576 Z"
          fill="#ff946b"
          stroke="#c75634"
          strokeWidth="2"
        />
        <path d="M746,562 Q762,548 778,562" fill="none" stroke="#ffd4be" strokeWidth="2.4" strokeLinecap="round" />
      </g>

      {/* Seabed treasures: Open Pearl Oyster Shell, Pink Scallop Shells, Spiral Conch & Starfish */}
      <g>
        {/* Open Pearl Oyster Shell with glowing white pearl (center-left) */}
        <g transform="translate(382, 578)">
          <path d="M-24,2 C-28,-18 -8,-28 0,-18 C8,-28 28,-18 24,2 Z" fill="#ffd6e8" stroke="#b86b8e" strokeWidth="1.8" />
          <path d="M-22,2 Q0,14 22,2 Q0,-4 -22,2 Z" fill="#ffb8d6" stroke="#b86b8e" strokeWidth="1.8" />
          <circle cx="0" cy="-3" r="7.5" fill="#fffdf8" stroke="#d9c8d8" strokeWidth="1.4" />
          <circle cx="-2.5" cy="-5.5" r="2.2" fill="#ffffff" />
        </g>

        {/* Spiral Conch Shell (center-right) */}
        <g transform="translate(612, 586)">
          <path d="M-22,4 C-18,-10 4,-14 22,-2 C12,10 -8,12 -22,4 Z" fill="#ffe5c4" stroke="#b88454" strokeWidth="1.8" />
          <path d="M-8,-4 Q2,-2 6,4 M4,-6 Q12,-2 14,2" fill="none" stroke="#d49e6a" strokeWidth="1.6" />
        </g>

        {/* Fluted pink scallop shell */}
        <g transform="translate(502, 594)">
          <path d="M-16,4 C-18,-10 18,-10 16,4 L6,10 L-6,10 Z" fill="#ffc4d9" stroke="#b86c88" strokeWidth="1.5" />
          <path d="M0,-6 L0,8 M-8,-3 L-3,8 M8,-3 L3,8" stroke="#ffffff" strokeWidth="1.2" opacity="0.7" />
        </g>

        {/* Cute 5-armed Starfish on left reef & right sand */}
        <polygon
          points="108,566 113,577 125,578 116,586 119,598 108,591 97,598 100,586 91,578 103,577"
          fill="#ff8a5b"
          stroke="#b84a24"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <polygon
          points="856,574 860,582 869,583 862,589 864,598 856,593 848,598 850,589 843,583 852,582"
          fill="#ff78a8"
          stroke="#a83b64"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </g>

      {/* Streams of rising translucent underwater air bubbles */}
      <g fill="rgba(255,255,255,0.45)" stroke="#ffffff" strokeWidth="1.2" opacity="0.75">
        <circle cx="176" cy="492" r="5" />
        <circle cx="188" cy="448" r="3.5" />
        <circle cx="172" cy="404" r="6" />
        <circle cx="384" cy="524" r="4" />
        <circle cx="392" cy="474" r="5.5" />
        <circle cx="792" cy="486" r="5" />
        <circle cx="780" cy="434" r="3.5" />
        <circle cx="802" cy="390" r="6" />
      </g>

      {/* Random Sea Creature #1 (left -> right during 2..10s) */}
      {showFirst && firstCreature && (
        <g className="pg-sea-creature pg-sea-ltr" aria-label={`海底${firstCreature.name}`}>
          <g className="pg-sea-bob">
            <SeaCreatureArt id={firstCreature.id} />
          </g>
        </g>
      )}

      {/* Random Sea Creature #2 (right -> left during 11..19s) */}
      {showSecond && secondCreature && (
        <g className="pg-sea-creature pg-sea-rtl" aria-label={`海底${secondCreature.name}`}>
          <g transform="scale(-1, 1)">
            <g className="pg-sea-bob">
              <SeaCreatureArt id={secondCreature.id} />
            </g>
          </g>
        </g>
      )}
    </svg>
  )
}

function OceanSwimStage({
  item,
  appearance,
  waveKey
}: {
  item: DollhouseItem
  appearance: AvatarAppearance
  waveKey: number
}) {
  const ringColors: Record<number, { main: string; hi: string; shade: string; stripe: string }> = {
    1: { main: '#ff8ab5', hi: '#ffcce0', shade: '#d45a88', stripe: '#ffffff' },
    2: { main: '#ffda47', hi: '#fff4a8', shade: '#d69d18', stripe: '#ff85b3' },
    3: { main: '#6cd9b0', hi: '#c2f7e2', shade: '#3aa37c', stripe: '#fff3a8' },
    4: { main: '#ff8cb5', hi: '#ffd1e3', shade: '#cc5884', stripe: '#ffe066' },
    5: { main: '#f4eeff', hi: '#ffffff', shade: '#bfa6eb', stripe: '#f5c752' }
  }
  const ring = ringColors[item.tier] ?? ringColors[1]
  const uid = `pg-ring-${item.tier}`

  return (
    <div className="pg-facility-stage pg-stage-ocean">
      {/* Princess floating naturally on the ocean surface with the 3D swim ring snugly under her arms */}
      <div className="pg-ocean-floater">
        {/* Back arc of the 3D glossy swim ring (behind shoulders/back) */}
        <svg className="pg-facility-svg pg-layer-back" viewBox="0 0 800 560" aria-hidden="true">
          <defs>
            <linearGradient id={`${uid}-tube`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={ring.hi} />
              <stop offset="45%" stopColor={ring.main} />
              <stop offset="100%" stopColor={ring.shade} />
            </linearGradient>
          </defs>
          {/* Soft underwater buoy shadow */}
          <ellipse cx="400" cy="306" rx="106" ry="22" fill="rgba(12, 72, 118, 0.28)" />
          {/* Back half of swim ring tube */}
          <ellipse cx="400" cy="264" rx="96" ry="28" fill={`url(#${uid}-tube)`} stroke="#6b4658" strokeWidth="3.8" />
          {/* Inner water hole */}
          <ellipse cx="400" cy="264" rx="58" ry="15" fill="#46c2ed" stroke="#2c8eb8" strokeWidth="2" />
        </svg>

        {/* Dressed-up princess positioned so swim ring sits right under her armpits */}
        <div className="pg-avatar-slot pg-avatar-in-ocean">
          <PrincessScene appearance={appearance} waveKey={waveKey} embedMode />
        </div>

        {/* Front 3D plump half of swim ring wrapping right under her arms + water splash ripples */}
        <svg className="pg-facility-svg pg-layer-front" viewBox="0 0 800 560" aria-hidden="true">
          {/* Front inflated tube crescent */}
          <path
            d="M304,264 C308,308 492,308 496,264 C470,284 330,284 304,264 Z"
            fill={`url(#${uid}-tube)`}
            stroke="#6b4658"
            strokeWidth="3.8"
            strokeLinejoin="round"
          />
          {/* Playful resort stripes around the front of the swim ring */}
          <path
            d="M342,277 Q348,290 356,295 M400,281 L400,298 M458,277 Q452,290 444,295"
            fill="none"
            stroke={ring.stripe}
            strokeWidth="10"
            strokeLinecap="round"
          />
          {/* Glossy inflatable vinyl highlight */}
          <path
            d="M324,274 Q362,286 408,284"
            fill="none"
            stroke="#ffffff"
            strokeWidth="4.5"
            strokeLinecap="round"
            opacity="0.72"
          />
          {/* Frothy water ripples & sparkle droplets around the floating ring */}
          <path d="M276,294 Q400,318 524,294" fill="none" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" opacity="0.82" />
          <path d="M308,306 Q400,324 492,306" fill="none" stroke="#d8f7ff" strokeWidth="3" strokeLinecap="round" opacity="0.65" />
          <circle cx="288" cy="284" r="3.5" fill="#ffffff" opacity="0.85" />
          <circle cx="512" cy="282" r="4" fill="#ffffff" opacity="0.85" />
        </svg>
      </div>
    </div>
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
  const [seaPair] = useState<SeaCreature[]>(() => pickRandomSeaCreatures(2))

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
  const isHammock = item.familyId === 'hammock-tent'
  const isSwim = item.familyId === 'swimming-pool'
  const showTiger = isHammock && elapsed >= 6 && elapsed <= 16

  return (
    <div
      className={`playground-play-overlay ${isBed ? 'is-bed-mode' : isBath ? 'is-bath-mode' : isHammock ? 'is-forest-mode' : isSwim ? 'is-ocean-mode' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label={`正在互动：${item.name}`}
    >
      {isBed ? (
        <BedBackdrop />
      ) : isBath ? (
        <BathBackdrop />
      ) : isHammock ? (
        <ForestBackdrop showTiger={showTiger} />
      ) : isSwim ? (
        <OceanBackdrop seaPair={seaPair} elapsed={elapsed} />
      ) : (
        <PlaygroundBackdrop tier={item.tier} />
      )}

      <header className="playground-play-hud">
        <button className="playground-exit-btn" onClick={onFinish}>
          <ArrowLeft size={18} />
          <span>提前返回</span>
        </button>

        <div className="playground-title-pill">
          <Sparkles size={17} />
          <strong>{item.name}</strong>
          <span>· {getActivityLabel(item, elapsed, seaPair)}</span>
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
        ) : isHammock ? (
          <HammockSleepStage item={item} appearance={appearance} waveKey={waveKey} />
        ) : isSwim ? (
          <OceanSwimStage item={item} appearance={appearance} waveKey={waveKey} />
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
