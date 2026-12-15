import type { DollhouseItem } from '../catalog'

const STROKE = '#6e4a3a'

/**
 * Reusable snowy circular base (薄雪/厚雪圆台) for T1–T3.
 */
function SnowPedestal({ scale = 1, thick = false, uid }: { scale?: number; thick?: boolean; uid: string }) {
  return (
    <g transform={`translate(80, 142) scale(${scale}) translate(-80, -142)`}>
      <defs>
        <radialGradient id={`${uid}-snow`} cx="46%" cy="38%" r="60%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="72%" stopColor="#e8f5ff" />
          <stop offset="100%" stopColor="#c9e3f7" />
        </radialGradient>
      </defs>
      <ellipse cx="80" cy="148" rx={thick ? 44 : 34} ry={thick ? 11 : 8.5} fill="rgba(48, 86, 122, 0.18)" />
      {thick && (
        <path
          d="M40,138 L40,144 A40,11 0 0,0 120,144 L120,138 Z"
          fill="#c4dff5"
          stroke="#7fa6c7"
          strokeWidth="1.2"
        />
      )}
      <ellipse
        cx="80"
        cy={thick ? 138 : 141}
        rx={thick ? 40 : 32}
        ry={thick ? 10.5 : 8}
        fill={`url(#${uid}-snow)`}
        stroke="#8eb3d1"
        strokeWidth="1.4"
      />
      {/* Crisp snow highlight arcs */}
      <path d="M58,139 Q74,134 94,138" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" opacity="0.85" />
    </g>
  )
}

/**
 * Cute golden Christmas hand bell (金色圣诞摇铃).
 */
function GoldenBell({ x, y, scale = 1, ring = false }: { x: number; y: number; scale?: number; ring?: boolean }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <g className={ring ? 'santa-bell-ring' : undefined}>
        {/* Wooden handle */}
        <rect x="-2" y="-11" width="4" height="6.5" rx="2" fill="#8c5432" stroke={STROKE} strokeWidth="0.9" />
        {/* Bell dome */}
        <path
          d="M-5,-5 C-5,-8 5,-8 5,-5 L8,4 Q0,6.5 -8,4 Z"
          fill="#ffd542"
          stroke="#b37a12"
          strokeWidth="1.15"
        />
        {/* Bell shine */}
        <path d="M-3,-4 L-4.5,2" stroke="#fff8cc" strokeWidth="1.5" strokeLinecap="round" opacity="0.85" />
        {/* Clapper */}
        <circle cx="0" cy="5.8" r="2.1" fill="#d99316" stroke="#8f5d08" strokeWidth="0.8" />
        {/* Sound sparkle lines when ringing */}
        {ring && (
          <g className="xmas-twinkle" stroke="#ffe166" strokeWidth="1.3" strokeLinecap="round">
            <line x1="-11" y1="-2" x2="-14" y2="-4" />
            <line x1="11" y1="-2" x2="14" y2="-4" />
          </g>
        )}
      </g>
    </g>
  )
}

/**
 * Red-and-white candy cane prop.
 */
function SantaCandyCane({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <path d="M0,14 L0,-6 C0,-12 9,-12 9,-6 C9,-3 6,-2 5,-4" fill="none" stroke="#ffffff" strokeWidth="5.2" strokeLinecap="round" />
      <path
        d="M0,14 L0,-6 C0,-12 9,-12 9,-6 C9,-3 6,-2 5,-4"
        fill="none"
        stroke="#e32434"
        strokeWidth="4.4"
        strokeLinecap="round"
        strokeDasharray="3.2 3.6"
      />
      <path d="M0,14 L0,-6 C0,-12 9,-12 9,-6" fill="none" stroke="#a61925" strokeWidth="0.85" strokeLinecap="round" opacity="0.4" />
    </g>
  )
}

/**
 * Mini wrapped gift box.
 */
function SantaGiftBox({
  x,
  y,
  w,
  h,
  boxColor,
  ribbonColor,
  sparkle = false
}: {
  x: number
  y: number
  w: number
  h: number
  boxColor: string
  ribbonColor: string
  sparkle?: boolean
}) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x="0" y="0" width={w} height={h} rx="2.2" fill={boxColor} stroke={STROKE} strokeWidth="1.1" />
      <rect x={w / 2 - 1.6} y="0" width="3.2" height={h} fill={ribbonColor} />
      <rect x="0" y={h / 2 - 1.4} width={w} height="2.8" fill={ribbonColor} />
      <ellipse cx={w / 2 - 2.8} cy="-1.2" rx="2.6" ry="1.5" fill={ribbonColor} stroke={STROKE} strokeWidth="0.7" />
      <ellipse cx={w / 2 + 2.8} cy="-1.2" rx="2.6" ry="1.5" fill={ribbonColor} stroke={STROKE} strokeWidth="0.7" />
      {sparkle && (
        <path
          d={`M${w - 1},-4 L${w}, -1.5 L${w + 2.5},-0.5 L${w},0.5 L${w - 1},3 L${w - 2},0.5 L${w - 4.5},-0.5 L${w - 2},-1.5 Z`}
          fill="#fff5a8"
          className="xmas-twinkle"
        />
      )}
    </g>
  )
}

/**
 * Cute mini snowman companion for T3.
 */
function MiniSnowman({ x, y, sway = false }: { x: number; y: number; sway?: boolean }) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <g className={sway ? 'santa-snowman-bob' : undefined}>
        <circle cx="0" cy="8" r="9.5" fill="#ffffff" stroke="#9ab8d4" strokeWidth="1.2" />
        <circle cx="0" cy="-4.5" r="7" fill="#ffffff" stroke="#9ab8d4" strokeWidth="1.2" />
        {/* Red scarf */}
        <path d="M-6,1 Q0,4 6,1" fill="none" stroke="#e32939" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M3,2 L6,8" stroke="#e32939" strokeWidth="2.6" strokeLinecap="round" />
        {/* Eyes & carrot nose */}
        <circle cx="-2.4" cy="-5.8" r="1" fill="#3a2a22" />
        <circle cx="2.4" cy="-5.8" r="1" fill="#3a2a22" />
        <polygon points="0,-4.5 5.2,-3.3 0,-2.3" fill="#f78b26" />
        {/* Mini top hat */}
        <rect x="-5.2" y="-14.5" width="10.4" height="5" rx="1.2" fill="#3d3540" stroke="#241e26" strokeWidth="0.9" />
        <line x1="-7.2" y1="-9.6" x2="7.2" y2="-9.6" stroke="#3d3540" strokeWidth="2" strokeLinecap="round" />
        <line x1="-5" y1="-10.8" x2="5" y2="-10.8" stroke="#e32939" strokeWidth="1.4" />
      </g>
    </g>
  )
}

/**
 * Core Q-version plush Santa Claus character (Q版毛绒圣诞老人).
 * Supports standing (T1–T3) or seated upper-body in sleigh (T4–T5), plus waving & pom-pom bounce.
 */
function SantaFigure({
  x = 80,
  y = 92,
  scale = 1,
  seated = false,
  holly = false,
  waveRight = false,
  pomBounce = false,
  uid
}: {
  x?: number
  y?: number
  scale?: number
  seated?: boolean
  holly?: boolean
  waveRight?: boolean
  pomBounce?: boolean
  uid: string
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <defs>
        <linearGradient id={`${uid}-coat`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f23545" />
          <stop offset="60%" stopColor="#d91e2e" />
          <stop offset="100%" stopColor="#b01321" />
        </linearGradient>
        <linearGradient id={`${uid}-face`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe5d1" />
          <stop offset="100%" stopColor="#f7c8a8" />
        </linearGradient>
      </defs>

      {/* Black snow boots (standing only) */}
      {!seated && (
        <g>
          <ellipse cx="-9.5" cy="43" rx="7.5" ry="4.8" fill="#362c2b" stroke="#1f1817" strokeWidth="1.2" />
          <ellipse cx="9.5" cy="43" rx="7.5" ry="4.8" fill="#362c2b" stroke="#1f1817" strokeWidth="1.2" />
          <ellipse cx="-11" cy="41.8" rx="2.5" ry="1.1" fill="#6b5c5a" opacity="0.55" />
          <ellipse cx="8" cy="41.8" rx="2.5" ry="1.1" fill="#6b5c5a" opacity="0.55" />
        </g>
      )}

      {/* Plump red Santa coat */}
      <path
        d={
          seated
            ? 'M-22,22 C-24,6 -16,-4 0,-4 C16,-4 24,6 22,22 Z'
            : 'M-24,36 C-26,12 -18,-4 0,-4 C18,-4 26,12 24,36 Q0,42 -24,36 Z'
        }
        fill={`url(#${uid}-coat)`}
        stroke="#8f121e"
        strokeWidth="1.5"
      />
      {/* White plush vertical trim */}
      <rect x="-3.4" y="0" width="6.8" height={seated ? 21 : 37} rx="3" fill="#fffaf5" opacity="0.95" />
      {/* Fluffy white bottom hem (standing only) */}
      {!seated && (
        <path
          d="M-25,33 Q-18,40 -10,36 Q0,42 10,36 Q18,40 25,33 Q24,40 16,41 Q0,44 -16,41 Q-24,40 -25,33 Z"
          fill="#ffffff"
          stroke="#cfdbe6"
          strokeWidth="1.1"
        />
      )}

      {/* Black leather belt + shiny gold buckle */}
      <path d="M-22,18 Q0,22 22,18 L22,23.5 Q0,27.5 -22,23.5 Z" fill="#382c2b" stroke="#1f1716" strokeWidth="1" />
      <rect x="-6.5" y="17.2" width="13" height="8.2" rx="2" fill="#ffd447" stroke="#a66f0e" strokeWidth="1.2" />
      <rect x="-3.2" y="19.3" width="6.4" height="4" rx="0.8" fill="#382c2b" />

      {/* Left arm */}
      <g>
        <path d="M-19,2 C-29,5 -30,14 -24,18" fill="none" stroke="#d91e2e" strokeWidth="9.5" strokeLinecap="round" />
        <circle cx="-24" cy="18" r="5" fill="#ffffff" stroke="#cfdbe6" strokeWidth="1" />
        <circle cx="-26" cy="20" r="4.2" fill="#2e7d32" stroke="#1b541f" strokeWidth="1" />
      </g>

      {/* Right arm (optionally waving!) */}
      <g className={waveRight ? 'santa-arm-wave' : undefined}>
        <path
          d={waveRight ? 'M19,2 C28,-3 32,-12 29,-18' : 'M19,2 C29,4 31,12 26,16'}
          fill="none"
          stroke="#d91e2e"
          strokeWidth="9.5"
          strokeLinecap="round"
        />
        <circle cx={waveRight ? 29 : 26} cy={waveRight ? -17 : 16} r="4.8" fill="#ffffff" stroke="#cfdbe6" strokeWidth="1" />
        <circle cx={waveRight ? 30 : 27.5} cy={waveRight ? -20 : 18} r="4.2" fill="#2e7d32" stroke="#1b541f" strokeWidth="1" />
      </g>

      {/* Santa Head */}
      <circle cx="0" cy="-16" r="15.5" fill={`url(#${uid}-face)`} stroke="#c99374" strokeWidth="1.2" />
      {/* Rosy cheeks */}
      <ellipse cx="-8.5" cy="-13.5" rx="3.4" ry="2.2" fill="#ff8f9c" opacity="0.65" />
      <ellipse cx="8.5" cy="-13.5" rx="3.4" ry="2.2" fill="#ff8f9c" opacity="0.65" />
      {/* Happy curved smiling eyes */}
      <path d="M-7.8,-17.5 Q-5.5,-20.5 -3.2,-17.5" fill="none" stroke="#3b261d" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M3.2,-17.5 Q5.5,-20.5 7.8,-17.5" fill="none" stroke="#3b261d" strokeWidth="1.9" strokeLinecap="round" />
      {/* Fluffy white eyebrows */}
      <path d="M-9.5,-21.8 Q-5.5,-24 -2.2,-21.8" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M2.2,-21.8 Q5.5,-24 9.5,-21.8" fill="none" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />

      {/* Plump fluffy white beard */}
      <path
        d="M-15,-12 C-18,0 -11,11 0,13 C11,11 18,0 15,-12 C12,-7 6,-6 0,-7 C-6,-6 -12,-7 -15,-12 Z"
        fill="#ffffff"
        stroke="#cfdce8"
        strokeWidth="1.2"
      />
      {/* Cute mustache */}
      <path
        d="M0,-11.5 C-5,-14 -11,-11 -11,-7.5 C-7,-6 -3,-7.5 0,-9 C3,-7.5 7,-6 11,-7.5 C11,-11 5,-14 0,-11.5 Z"
        fill="#ffffff"
        stroke="#d4e0eb"
        strokeWidth="1"
      />
      {/* Round rosy nose */}
      <circle cx="0" cy="-13.2" r="2.7" fill="#f56e78" stroke="#c94954" strokeWidth="0.8" />
      {/* Cheerful mouth */}
      <path d="M-2.6,-6.8 Q0,-4.2 2.6,-6.8" fill="#d94e5a" stroke="#a6323c" strokeWidth="0.8" />

      {/* Red plush Santa hat */}
      <path
        d="M-16,-25 C-14,-44 4,-49 17,-36 C21,-32 23,-25 25,-22 C18,-23 14,-28 11,-29 C6,-26 -8,-25 -16,-25 Z"
        fill={`url(#${uid}-coat)`}
        stroke="#8f121e"
        strokeWidth="1.35"
      />
      {/* Fluffy white hat brim */}
      <rect x="-17.5" y="-28.5" width="35" height="7.5" rx="3.8" fill="#ffffff" stroke="#cfdce8" strokeWidth="1.2" />
      {/* Hat pom-pom */}
      <circle
        cx="25.5"
        cy="-21.5"
        r="4.8"
        fill="#ffffff"
        stroke="#cfdce8"
        strokeWidth="1.15"
        className={pomBounce ? 'santa-pom-bounce' : undefined}
      />
      {/* Holly leaves & berries on hat brim (T3–T5) */}
      {holly && (
        <g transform="translate(-11, -26)">
          <ellipse cx="-3" cy="-1" rx="4" ry="2" transform="rotate(-25)" fill="#3b9e42" stroke="#226628" strokeWidth="0.7" />
          <ellipse cx="3" cy="-1" rx="4" ry="2" transform="rotate(25)" fill="#49b550" stroke="#226628" strokeWidth="0.7" />
          <circle cx="0" cy="0" r="1.7" fill="#e62232" />
          <circle cx="-1.6" cy="1.2" r="1.4" fill="#ff4757" />
          <circle cx="1.6" cy="1.2" r="1.4" fill="#ff4757" />
        </g>
      )}
    </g>
  )
}

/**
 * Cute red-nosed reindeer (红鼻子可爱小驯鹿) pulling the sleigh for T4–T5.
 */
function CuteReindeer({
  x,
  y,
  scale = 1,
  magical = false,
  uid
}: {
  x: number
  y: number
  scale?: number
  magical?: boolean
  uid: string
}) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <g className={magical ? 'santa-reindeer-fly' : 'santa-reindeer-prance'}>
        {/* Legs */}
        <path d="M-9,10 L-12,24 M-2,11 L-1,24 M6,10 L9,23 M12,9 L16,21" stroke="#8f5b38" strokeWidth="3.4" strokeLinecap="round" />
        <circle cx="-12" cy="24.5" r="2" fill="#4a2e1b" />
        <circle cx="-1" cy="24.5" r="2" fill="#4a2e1b" />
        <circle cx="9" cy="23.5" r="2" fill="#4a2e1b" />
        <circle cx="16" cy="21.5" r="2" fill="#4a2e1b" />

        {/* Fluffy tail */}
        <ellipse cx="-14" cy="2" rx="4" ry="2.6" fill="#f7e4cc" stroke="#a6744f" strokeWidth="0.9" />

        {/* Plump warm-brown reindeer body */}
        <ellipse cx="1" cy="5" rx="14.5" ry="9" fill="#b87b4b" stroke="#7d4d2a" strokeWidth="1.3" />
        <ellipse cx="2" cy="8" rx="9" ry="4.5" fill="#f2d5b3" opacity="0.85" />

        {/* Festive red collar with golden jingle bell */}
        <path d="M8,-2 Q13,4 16,-1" fill="none" stroke="#e32434" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="15" cy="4.2" r="2.7" fill="#ffd447" stroke="#a66f0e" strokeWidth="0.85" />

        {/* Reindeer head */}
        <ellipse cx="16" cy="-8" rx="9.5" ry="7.8" fill="#c48654" stroke="#7d4d2a" strokeWidth="1.3" />
        {/* Ears */}
        <ellipse cx="9" cy="-14" rx="4" ry="2.2" transform="rotate(-25 9 -14)" fill="#b87b4b" stroke="#7d4d2a" strokeWidth="1" />
        {/* Antlers (glowing gold on T5!) */}
        <g
          stroke={magical ? '#ffe066' : '#734424'}
          strokeWidth={magical ? '2.4' : '2.1'}
          strokeLinecap="round"
          fill="none"
          className={magical ? 'xmas-star-breathe' : undefined}
        >
          <path d="M12,-15 L9,-26 M10,-21 L5,-23 M10,-23 L13,-27" />
          <path d="M17,-15 L20,-26 M19,-21 L24,-23 M19,-23 L16,-27" />
        </g>
        {magical && (
          <circle cx="14.5" cy="-24" r="9" fill="#ffe87a" opacity="0.28" className="xmas-halo-pulse" />
        )}
        {/* Cute eye & cheek */}
        <circle cx="18.5" cy="-9.5" r="1.6" fill="#2e1d14" />
        <circle cx="19.1" cy="-10.1" r="0.55" fill="#ffffff" />
        <ellipse cx="17.5" cy="-5.8" rx="2.4" ry="1.4" fill="#ff9ca6" opacity="0.6" />

        {/* Glowing Rudolph red nose */}
        <g className="santa-nose-glow">
          <circle cx="25.5" cy="-7" r={magical ? 6.5 : 5.2} fill="#ff4757" opacity="0.38" />
          <circle cx="25.5" cy="-7" r="2.8" fill="#ff2e42" stroke="#a61422" strokeWidth="0.8" />
          <circle cx="24.8" cy="-7.8" r="0.8" fill="#ffffff" opacity="0.85" />
        </g>

        {/* Magical small wing on T5 */}
        {magical && (
          <path
            d="M-3,1 C-10,-10 3,-14 7,-2 C2,0 -1,2 -3,1 Z"
            fill={`url(#${uid}-wing)`}
            stroke="#d9a632"
            strokeWidth="1"
            opacity="0.92"
          />
        )}
      </g>
    </g>
  )
}

/**
 * Dedicated high-craft renderer for Garden Santa Claus (T1–T5).
 * Animations run continuously in both shop previews and placed garden scenes.
 */
export function renderSantaClausGraphic(item: DollhouseItem, isNight: boolean) {
  if (item.familyId !== 'santa-claus') return null

  const { tier } = item
  const uid = `dhs-${item.id}`

  // T1: 微笑迷你圣诞老人 — Cute plush Q-version Santa holding a candy cane on a snowy pedestal
  if (tier === 1) {
    return (
      <g>
        <SnowPedestal scale={0.92} uid={uid} />
        <g className="santa-gentle-breathe">
          <SantaFigure x={78} y={96} scale={0.95} uid={uid} />
          <SantaCandyCane x={108} y={102} scale={0.95} />
        </g>
      </g>
    )
  }

  // T2: 礼物袋圣诞老人 — Santa carrying a bulging red gift sack + ringing golden bell + bouncing hat pom-pom
  if (tier === 2) {
    return (
      <g>
        <SnowPedestal scale={0.98} uid={uid} />
        {/* Bulging red plush gift sack slung behind left shoulder */}
        <g transform="translate(50, 96)">
          <ellipse cx="0" cy="14" rx="19" ry="22" fill="#c92232" stroke="#85131e" strokeWidth="1.4" />
          <ellipse cx="-4" cy="10" rx="8" ry="11" fill="#e84352" opacity="0.4" />
          {/* Peek-out gift box & candy cane from sack top */}
          <SantaGiftBox x={-12} y={-14} w={13} h={11} boxColor="#52c4a8" ribbonColor="#ffe066" />
          <SantaCandyCane x={4} y={-9} scale={0.68} />
          {/* Gold rope tying sack neck */}
          <path d="M-11,-3 Q0,1 11,-3" fill="none" stroke="#ffd447" strokeWidth="3" strokeLinecap="round" />
        </g>
        <SantaFigure x={84} y={95} scale={0.98} pomBounce={true} uid={uid} />
        <GoldenBell x={115} y={110} scale={1.08} ring={true} />
      </g>
    )
  }

  // T3: 派礼欢呼圣诞老人 — Santa waving with golden bell & gift box, surrounded by gifts & mini snowman
  if (tier === 3) {
    return (
      <g>
        <SnowPedestal scale={1.02} thick={true} uid={uid} />
        {/* Mini snowman companion on right */}
        <MiniSnowman x={116} y={120} sway={true} />
        {/* Santa waving happily */}
        <SantaFigure x={76} y={92} scale={0.98} holly={true} waveRight={true} pomBounce={true} uid={uid} />
        {/* Ringing golden bell in waving right hand */}
        <GoldenBell x={106} y={64} scale={1.02} ring={true} />
        {/* Glowing gift held on left */}
        <SantaGiftBox x={40} y={102} w={15} h={13} boxColor="#ff7aa2" ribbonColor="#ffe066" sparkle={true} />
        {/* Gift pile around snow base */}
        <SantaGiftBox x={44} y={124} w={16} h={14} boxColor="#5cc4ff" ribbonColor="#ff5e7e" sparkle={true} />
        <SantaGiftBox x={58} y={128} w={14} h={12} boxColor="#ffd147" ribbonColor="#e32434" />
        <SantaGiftBox x={93} y={127} w={15} h={12} boxColor="#9d74f5" ribbonColor="#fff0a6" sparkle={true} />
      </g>
    )
  }

  // T4: 驯鹿雪橇圣诞老人 — Red-and-gold carved wooden sleigh + color-cycling lights + red-nosed reindeer
  if (tier === 4) {
    const sleighLights = [
      { x: 34, y: 108, cls: 'xmas-color-cycle-1' },
      { x: 48, y: 115, cls: 'xmas-color-cycle-2' },
      { x: 64, y: 117, cls: 'xmas-color-cycle-3' },
      { x: 80, y: 114, cls: 'xmas-color-cycle-1' },
      { x: 93, y: 106, cls: 'xmas-color-cycle-2' }
    ]
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-sleigh4`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#eb2f3f" />
            <stop offset="100%" stopColor="#a61422" />
          </linearGradient>
        </defs>
        {/* Snowy ground shadow */}
        <ellipse cx="82" cy="144" rx="60" ry="10" fill="rgba(54, 92, 128, 0.2)" />
        <ellipse cx="82" cy="142" rx="56" ry="8" fill="#eef7ff" opacity="0.85" />

        {/* Reindeer pulling sleigh on right */}
        <CuteReindeer x={118} y={114} scale={0.96} uid={uid} />

        {/* Golden harness reins */}
        <path d="M90,104 Q105,109 124,113" fill="none" stroke="#f0b83a" strokeWidth="1.7" strokeDasharray="3 2" />

        {/* Gently gliding sleigh & Santa assembly */}
        <g className="santa-sleigh-glide">
          {/* Gifts piled in rear of sleigh */}
          <SantaGiftBox x={28} y={84} w={15} h={13} boxColor="#52c4a8" ribbonColor="#ffe066" />
          <SantaGiftBox x={39} y={77} w={13} h={12} boxColor="#ffd447" ribbonColor="#e32434" />
          <SantaCandyCane x={30} y={81} scale={0.72} />

          {/* Seated Santa waving from sleigh */}
          <SantaFigure x={64} y={87} scale={0.82} seated={true} holly={true} waveRight={true} pomBounce={true} uid={uid} />

          {/* Golden runners */}
          <path
            d="M22,126 L88,126 C97,126 101,118 96,113"
            fill="none"
            stroke="#e0a224"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <line x1="38" y1="117" x2="36" y2="126" stroke="#c48616" strokeWidth="2.6" />
          <line x1="74" y1="117" x2="76" y2="126" stroke="#c48616" strokeWidth="2.6" />

          {/* Red-and-gold carved sleigh body */}
          <path
            d="M24,96 C26,115 36,120 58,120 L84,120 C94,120 97,108 93,101 C88,97 82,104 74,104 L42,104 C35,104 32,94 24,96 Z"
            fill={`url(#${uid}-sleigh4)`}
            stroke="#7d101b"
            strokeWidth="1.5"
          />
          {/* Gold carved top trim */}
          <path
            d="M25,97 C33,96 36,105 43,105 L74,105 C82,105 87,98 92,102"
            fill="none"
            stroke="#ffd866"
            strokeWidth="2.4"
            strokeLinecap="round"
          />

          {/* Color-cycling fairy lights along sleigh side */}
          {sleighLights.map((b, i) => (
            <g key={i} className={b.cls}>
              <circle cx={b.x} cy={b.y} r={isNight ? 5.2 : 4} fill="currentColor" opacity={isNight ? 0.55 : 0.35} />
              <circle cx={b.x} cy={b.y} r="2.2" fill="currentColor" stroke="#ffffff" strokeWidth="0.6" />
            </g>
          ))}
        </g>
      </g>
    )
  }

  // T5: 梦幻星空飞天圣诞老人 — Golden crystal flying sleigh + magical glowing reindeer + rainbow stardust + cloud star-ring
  const chaseLights = [
    { x: 30, y: 99, cls: 'xmas-chase-1' },
    { x: 43, y: 105, cls: 'xmas-chase-2' },
    { x: 57, y: 107, cls: 'xmas-chase-3' },
    { x: 72, y: 106, cls: 'xmas-chase-4' },
    { x: 85, y: 101, cls: 'xmas-chase-1' },
    { x: 94, y: 93, cls: 'xmas-chase-2' }
  ]

  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-gold-sleigh`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff0a6" />
          <stop offset="45%" stopColor="#f5c038" />
          <stop offset="100%" stopColor="#b87814" />
        </linearGradient>
        <linearGradient id={`${uid}-rainbow-trail`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#ff7ab3" stopOpacity="0" />
          <stop offset="35%" stopColor="#ffe066" stopOpacity="0.68" />
          <stop offset="70%" stopColor="#6be4ff" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#c594ff" stopOpacity="0.25" />
        </linearGradient>
        <linearGradient id={`${uid}-wing`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#ffe89e" />
        </linearGradient>
        <radialGradient id={`${uid}-sky-aura`} cx="50%" cy="46%" r="52%">
          <stop offset="0%" stopColor="#fff3b0" stopOpacity="0.45" />
          <stop offset="55%" stopColor="#ff9bd2" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#8ce6ff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Radiant sky aura */}
      <ellipse cx="80" cy="74" rx="64" ry="54" fill={`url(#${uid}-sky-aura)`} className="xmas-halo-pulse" />

      {/* Fluffy cloud & rotating golden star-ring base */}
      <g>
        <ellipse cx="80" cy="144" rx="56" ry="10" fill="none" stroke="#ffd866" strokeWidth="1.8" strokeDasharray="6 4" className="xmas-orbit-base" />
        <g fill="#ffffff" stroke="#b9d8f2" strokeWidth="1.2">
          <ellipse cx="46" cy="140" rx="18" ry="9" />
          <ellipse cx="76" cy="142" rx="24" ry="10.5" />
          <ellipse cx="108" cy="139" rx="19" ry="9" />
          <ellipse cx="62" cy="136" rx="15" ry="8" stroke="none" />
          <ellipse cx="94" cy="135" rx="15" ry="8" stroke="none" />
        </g>
      </g>

      {/* Flowing rainbow stardust ribbon behind sleigh */}
      <path
        d="M10,114 Q36,120 62,106 T116,96"
        fill="none"
        stroke={`url(#${uid}-rainbow-trail)`}
        strokeWidth="9"
        strokeLinecap="round"
        className="xmas-tinsel-shimmer"
      />

      {/* Soaring golden sleigh + magical reindeer assembly */}
      <g className="santa-sleigh-soar">
        {/* Magical winged glowing-antler reindeer leading the flight */}
        <CuteReindeer x={118} y={96} scale={0.96} magical={true} uid={uid} />

        {/* Glowing golden starlight reins */}
        <path d="M90,90 Q106,94 124,95" fill="none" stroke="#fff099" strokeWidth="2" strokeDasharray="3 2" />

        {/* Overflowing starlight gift pile */}
        <SantaGiftBox x={26} y={71} w={15} h={13} boxColor="#ff6ea8" ribbonColor="#fff0a6" sparkle={true} />
        <SantaGiftBox x={38} y={64} w={13} h={12} boxColor="#61d9ff" ribbonColor="#ffe066" sparkle={true} />
        <SantaGiftBox x={20} y={80} w={13} h={11} boxColor="#b382ff" ribbonColor="#ffd6e8" />
        <SantaCandyCane x={29} y={69} scale={0.72} />

        {/* Seated Santa joyfully waving & scattering starlight */}
        <SantaFigure x={64} y={75} scale={0.82} seated={true} holly={true} waveRight={true} pomBounce={true} uid={uid} />
        <GoldenBell x={90} y={53} scale={0.9} ring={true} />

        {/* Crystal-gold curved runners */}
        <path
          d="M18,114 L88,114 C98,114 103,105 97,99"
          fill="none"
          stroke="#ffe27a"
          strokeWidth="3.8"
          strokeLinecap="round"
        />
        <line x1="36" y1="106" x2="34" y2="114" stroke="#d99a1e" strokeWidth="2.6" />
        <line x1="74" y1="106" x2="76" y2="114" stroke="#d99a1e" strokeWidth="2.6" />

        {/* Ornate Golden Crystal Sleigh */}
        <path
          d="M21,85 C24,105 36,110 58,110 L84,110 C95,110 99,97 94,89 C88,85 82,92 73,92 L41,92 C34,92 30,82 21,85 Z"
          fill={`url(#${uid}-gold-sleigh)`}
          stroke="#9c6510"
          strokeWidth="1.5"
        />
        {/* Ruby velvet inner trim */}
        <path
          d="M25,87 C32,87 36,94 42,94 L74,94 C82,94 87,88 92,91"
          fill="none"
          stroke="#e6293c"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        {/* Crystal diamond emblem on sleigh side */}
        <polygon points="59,97 64,102 59,107 54,102" fill="#e6f9ff" stroke="#5ebce6" strokeWidth="0.9" />

        {/* Chasing rainbow lights */}
        {chaseLights.map((b, i) => (
          <g key={i} className={b.cls}>
            <circle cx={b.x} cy={b.y} r={isNight ? 5.6 : 4.4} fill="currentColor" opacity={isNight ? 0.56 : 0.36} />
            <circle cx={b.x} cy={b.y} r="2.3" fill="currentColor" stroke="#ffffff" strokeWidth="0.65" />
          </g>
        ))}
      </g>

      {/* Floating starlight & snowflake particles */}
      <g className="xmas-float-particle-1" fill="#fff7be" stroke="#f0b83a" strokeWidth="0.7">
        <path d="M28,36 L30,41 L35,43 L30,45 L28,50 L26,45 L21,43 L26,41 Z" />
        <circle cx="132" cy="54" r="2.4" fill="#ffffff" stroke="#a6d8ff" strokeWidth="0.6" />
      </g>
      <g className="xmas-float-particle-2" fill="#ffd4f0" stroke="#e37ab8" strokeWidth="0.7">
        <path d="M108,28 L110,33 L115,35 L110,37 L108,42 L106,37 L101,35 L106,33 Z" />
        <circle cx="24" cy="116" r="2.5" fill="#fff8c9" stroke="#e6b02e" strokeWidth="0.6" />
      </g>
      <g className="xmas-float-particle-3" fill="#b8f0ff" stroke="#5bb8e6" strokeWidth="0.6">
        <circle cx="76" cy="24" r="2.2" fill="#ffffff" />
        <circle cx="138" cy="116" r="2.2" />
      </g>
    </g>
  )
}
