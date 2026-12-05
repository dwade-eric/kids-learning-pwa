import type { DollhouseItem } from '../catalog'

const STROKE = '#7a5c4a'

/**
 * Dedicated high-craft 2.5D renderer for bathroom fixtures:
 * - bathtub (浴缸 T1–T5)
 * - bath-cabinet (浴室柜 T1–T5)
 * - toilet (马桶 T1–T5)
 * - sink (洗手台 T1–T5)
 * - shower (花洒 T1–T5)
 */
export function renderBathroomGraphic(item: DollhouseItem, isNight: boolean) {
  const { familyId, tier } = item
  const uid = `dhb-${item.id}`

  if (familyId === 'bathtub') {
    return renderBathtub(tier, uid, isNight)
  }
  if (familyId === 'bath-cabinet') {
    return renderBathCabinet(tier, uid, isNight)
  }
  if (familyId === 'toilet') {
    return renderToilet(tier, uid, isNight)
  }
  if (familyId === 'sink') {
    return renderSink(tier, uid, isNight)
  }
  if (familyId === 'shower') {
    return renderShower(tier, uid, isNight)
  }
  return null
}

function renderBathtub(tier: number, uid: string, isNight: boolean) {
  // T1: 木桶浴盆 — Warm cedar wooden soaking tub with brass hoops, vertical staves & steam wisps
  if (tier === 1) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-wd`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#b98150" />
            <stop offset="35%" stopColor="#dfa974" />
            <stop offset="75%" stopColor="#c8905c" />
            <stop offset="100%" stopColor="#9c683c" />
          </linearGradient>
        </defs>
        <ellipse cx="80" cy="140" rx="58" ry="10" fill="rgba(78,54,36,0.18)" />
        {/* Wooden tub body */}
        <path d="M26,72 L34,132 Q80,144 126,132 L134,72 Z" fill={`url(#${uid}-wd)`} stroke={STROKE} strokeWidth="1.6" />
        {/* Vertical cedar wood stave lines */}
        {[44, 62, 80, 98, 116].map((x) => (
          <line key={x} x1={x} y1="76" x2={x + (x < 80 ? 3 : x > 80 ? -3 : 0)} y2="134" stroke="#8a5a32" strokeWidth="1.2" opacity="0.55" />
        ))}
        {/* Two brass/iron binding hoops */}
        <path d="M29,92 Q80,102 131,92" fill="none" stroke="#b9893e" strokeWidth="4.2" />
        <path d="M32,118 Q80,128 128,118" fill="none" stroke="#b9893e" strokeWidth="4.2" />
        {/* Top wooden rim & warm sky-blue bathwater */}
        <ellipse cx="80" cy="72" rx="54" ry="15" fill="#e8ba8a" stroke={STROKE} strokeWidth="1.6" />
        <ellipse cx="80" cy="72" rx="46" ry="10.5" fill="#bce6fa" stroke="#7fb7d4" strokeWidth="1.2" />
        {/* Gentle steam wisps */}
        <path d="M62,54 Q58,44 64,36 M84,52 Q88,42 82,34 M102,55 Q98,46 104,38" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" opacity="0.72" />
      </g>
    )
  }

  // T2: 白瓷浴缸 — Glossy white 2.5D ceramic bathtub + silver faucet + wooden caddy tray & rubber duck
  if (tier === 2) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-cer2`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="65%" stopColor="#edf4f9" />
            <stop offset="100%" stopColor="#cfdeea" />
          </linearGradient>
        </defs>
        <ellipse cx="80" cy="140" rx="64" ry="10" fill="rgba(78,56,42,0.16)" />
        {/* Standing chrome faucet at right */}
        <path d="M132,82 L132,54 Q132,44 120,50" fill="none" stroke="#9eb0be" strokeWidth="4.2" strokeLinecap="round" />
        {/* Smooth oval white ceramic tub */}
        <path
          d="M16,74 C16,120 34,138 80,138 C126,138 144,120 144,74 Z"
          fill={`url(#${uid}-cer2)`}
          stroke={STROKE}
          strokeWidth="1.6"
        />
        {/* Subtle side contour highlight */}
        <path d="M28,92 C32,116 48,128 80,128" fill="none" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" opacity="0.8" />
        {/* Tub rim & clear water */}
        <ellipse cx="80" cy="74" rx="64" ry="15" fill="#ffffff" stroke={STROKE} strokeWidth="1.6" />
        <ellipse cx="80" cy="74" rx="54" ry="10" fill="#cdecfb" stroke="#8ec1db" strokeWidth="1.2" />
        {/* Wooden bath caddy tray across center */}
        <rect x="64" y="60" width="32" height="24" rx="3" fill="#dfb07e" stroke={STROKE} strokeWidth="1.3" />
        {/* Cute little yellow rubber duck on tray */}
        <circle cx="76" cy="68" r="5" fill="#ffd94a" stroke={STROKE} strokeWidth="1.1" />
        <circle cx="78" cy="62" r="3.6" fill="#ffd94a" stroke={STROKE} strokeWidth="1.1" />
        <polygon points="81,62 85,63.5 81,64.5" fill="#f28c38" />
        {/* Pink soap bottle on tray */}
        <rect x="86" y="62" width="6" height="10" rx="2" fill="#f7a8c2" stroke={STROKE} strokeWidth="1" />
      </g>
    )
  }

  // T3: 猫脚浴缸 — Vintage French roll-top cream clawfoot bathtub with rose-gold lion paws & rose petals
  if (tier === 3) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-crm3`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fffdf9" />
            <stop offset="60%" stopColor="#f7ebe0" />
            <stop offset="100%" stopColor="#e2cebc" />
          </linearGradient>
          <linearGradient id={`${uid}-rg3`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fde3d8" />
            <stop offset="55%" stopColor="#dfa293" />
            <stop offset="100%" stopColor="#a86a5d" />
          </linearGradient>
        </defs>
        <ellipse cx="80" cy="144" rx="62" ry="9" fill="rgba(88,56,44,0.18)" />
        {/* Ornate rose-gold clawfoot lion paws */}
        <path d="M36,126 Q28,136 24,142 L34,143 Q38,136 44,128 Z" fill={`url(#${uid}-rg3)`} stroke={STROKE} strokeWidth="1.3" />
        <path d="M124,126 Q132,136 136,142 L126,143 Q122,136 116,128 Z" fill={`url(#${uid}-rg3)`} stroke={STROKE} strokeWidth="1.3" />
        {/* Tall floor-standing rose-gold swan faucet */}
        <path d="M138,138 L138,54 Q138,40 124,48" fill="none" stroke={`url(#${uid}-rg3)`} strokeWidth="4.2" strokeLinecap="round" />
        {/* Roll-top slipper tub silhouette (higher backrest on left) */}
        <path
          d="M16,60 C16,118 36,134 80,134 C124,134 142,118 142,76 C126,76 110,72 80,72 C52,72 34,64 16,60 Z"
          fill={`url(#${uid}-crm3)`}
          stroke={STROKE}
          strokeWidth="1.6"
        />
        {/* Decorative floral molding band */}
        <path d="M24,96 Q80,108 134,96" fill="none" stroke={`url(#${uid}-rg3)`} strokeWidth="2.4" />
        {/* Roll-top rim & rosy warm bathwater */}
        <ellipse cx="80" cy="72" rx="61" ry="14" fill="#fffaf4" stroke={`url(#${uid}-rg3)`} strokeWidth="2.4" />
        <ellipse cx="80" cy="72" rx="51" ry="9.5" fill="#fde3ee" stroke="#e4a8be" strokeWidth="1.2" />
        {/* Floating rose petals & soap bubbles */}
        <ellipse cx="56" cy="72" rx="5" ry="2.5" fill="#e86f95" />
        <ellipse cx="88" cy="75" rx="4.5" ry="2.2" fill="#f087a7" />
        <ellipse cx="104" cy="70" rx="5" ry="2.4" fill="#e86f95" />
        <circle cx="46" cy="54" r="5" fill="#ffffff" stroke="#e4b0c4" strokeWidth="1.1" opacity="0.85" />
        <circle cx="58" cy="44" r="3.5" fill="#ffffff" stroke="#e4b0c4" strokeWidth="1" opacity="0.8" />
      </g>
    )
  }

  // T4: 贝壳泡泡浴缸 — Giant sculpted pearl-pink seashell tub + gilded rim + overflowing fluffy bubbles
  if (tier === 4) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-shl4`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff4f8" />
            <stop offset="55%" stopColor="#f9cfe0" />
            <stop offset="100%" stopColor="#e29db8" />
          </linearGradient>
          <linearGradient id={`${uid}-gld4`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fff5bd" />
            <stop offset="50%" stopColor="#eab949" />
            <stop offset="100%" stopColor="#b07b18" />
          </linearGradient>
        </defs>
        {/* Warm under-tub ambient glow */}
        <ellipse cx="80" cy="140" rx="64" ry="12" fill="#ffd6e8" opacity={isNight ? 0.5 : 0.28} />
        {/* Sculpted fan seashell backrest behind tub */}
        <path
          d="M28,74 C22,38 52,22 80,24 C108,22 138,38 132,74 Z"
          fill={`url(#${uid}-shl4)`}
          stroke={`url(#${uid}-gld4)`}
          strokeWidth="2.6"
        />
        <path d="M56,28 L62,72 M80,25 L80,72 M104,28 L98,72" stroke="#ffffff" strokeWidth="2" opacity="0.7" />
        {/* Overflowing fluffy iridescent bubble mountain */}
        {[
          [42, 66, 12], [58, 58, 15], [76, 54, 16], [96, 58, 14], [114, 66, 12],
          [66, 68, 11], [88, 68, 12], [36, 46, 5], [122, 48, 4.5]
        ].map(([bx, by, br], i) => (
          <circle
            key={i}
            cx={bx}
            cy={by}
            r={br}
            fill={i % 2 === 0 ? '#ffffff' : '#f4f8ff'}
            stroke="#c8dcf2"
            strokeWidth="1.2"
          />
        ))}
        {/* Fluted seashell tub basin */}
        <path
          d="M16,74 C16,120 36,138 80,138 C124,138 144,120 144,74 Q80,86 16,74 Z"
          fill={`url(#${uid}-shl4)`}
          stroke={`url(#${uid}-gld4)`}
          strokeWidth="2.6"
        />
        <path d="M44,82 L50,130 M80,84 L80,136 M116,82 L110,130" stroke="#ffffff" strokeWidth="1.8" opacity="0.6" />
        {/* Golden pearl centerpiece on front */}
        <circle cx="80" cy="108" r="7" fill="#fffdf8" stroke={`url(#${uid}-gld4)`} strokeWidth="2" />
      </g>
    )
  }

  // T5: 星河水晶浴缸 — Faceted iridescent crystal royal tub on golden crescent wings + galaxy water + crown tap
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-crys5`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="30%" stopColor="#d8f0ff" />
          <stop offset="68%" stopColor="#ebd4ff" />
          <stop offset="100%" stopColor="#ffd6ec" />
        </linearGradient>
        <linearGradient id={`${uid}-gal5`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#6c8ef2" />
          <stop offset="50%" stopColor="#b07ef0" />
          <stop offset="100%" stopColor="#f08ac2" />
        </linearGradient>
        <linearGradient id={`${uid}-gld5`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff8cc" />
          <stop offset="50%" stopColor="#f4c752" />
          <stop offset="100%" stopColor="#b87e18" />
        </linearGradient>
      </defs>
      {/* Celestial floor halo */}
      <ellipse cx="80" cy="142" rx="68" ry="12" fill="#d9bfff" opacity={isNight ? 0.45 : 0.25} />
      {/* Golden winged cradle feet */}
      <path d="M36,124 C18,128 16,144 38,144 L54,134 Z" fill={`url(#${uid}-gld5)`} stroke="#7d5210" strokeWidth="1.3" />
      <path d="M124,124 C142,128 144,144 122,144 L106,134 Z" fill={`url(#${uid}-gld5)`} stroke="#7d5210" strokeWidth="1.3" />
      {/* Golden crescent & crown faucet at right */}
      <path d="M138,136 L138,52 C138,36 122,36 122,48" fill="none" stroke={`url(#${uid}-gld5)`} strokeWidth="4.4" strokeLinecap="round" />
      <path d="M130,36 L133,24 L138,30 L143,24 L146,36 Z" fill={`url(#${uid}-gld5)`} stroke="#7d5210" strokeWidth="1.1" />
      {/* Faceted diamond-cut crystal tub body */}
      <polygon
        points="16,72 34,126 80,138 126,126 144,72 80,82"
        fill={`url(#${uid}-crys5)`}
        stroke={`url(#${uid}-gld5)`}
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      {/* Crystal facet lines */}
      <path d="M46,78 L54,130 M80,82 L80,137 M114,78 L106,130" stroke="#ffffff" strokeWidth="1.6" opacity="0.82" />
      {/* Rim & starry galaxy bathwater */}
      <ellipse cx="80" cy="72" rx="64" ry="15" fill={`url(#${uid}-crys5)`} stroke={`url(#${uid}-gld5)`} strokeWidth="2.6" />
      <ellipse cx="80" cy="72" rx="54" ry="10" fill={`url(#${uid}-gal5)`} opacity="0.82" />
      {/* Shimmering stars & fairy bubbles rising from galaxy water */}
      <path d="M56,69 L58,73 L62,74 L58,75 L56,79 L54,75 L50,74 L54,73 Z" fill="#fff9cc" />
      <path d="M98,66 L100,70 L104,71 L100,72 L98,76 L96,72 L92,71 L96,70 Z" fill="#ffffff" />
      <circle cx="44" cy="48" r="6" fill="#ffffff" stroke="#a6dbff" strokeWidth="1.2" opacity="0.85" />
      <circle cx="74" cy="40" r="4.5" fill="#fff7ff" stroke="#dfabff" strokeWidth="1.2" opacity="0.85" />
      <circle cx="106" cy="46" r="5" fill="#ffffff" stroke="#ffc2e0" strokeWidth="1.2" opacity="0.85" />
    </g>
  )
}

function renderBathCabinet(tier: number, uid: string, isNight: boolean) {
  // T1: 原木毛巾架 — Natural oak A-frame wooden ladder towel rack with folded mint & cream towels
  if (tier === 1) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-wd1`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#e5be92" />
            <stop offset="100%" stopColor="#b88454" />
          </linearGradient>
        </defs>
        <ellipse cx="80" cy="146" rx="40" ry="7" fill="rgba(78,54,36,0.16)" />
        {/* Wooden A-frame ladder side rails */}
        <path d="M52,24 L42,144" stroke={`url(#${uid}-wd1)`} strokeWidth="7" strokeLinecap="round" />
        <path d="M108,24 L118,144" stroke={`url(#${uid}-wd1)`} strokeWidth="7" strokeLinecap="round" />
        <path d="M52,24 L42,144 M108,24 L118,144" stroke={STROKE} strokeWidth="1.4" strokeLinecap="round" />
        {/* Horizontal rungs */}
        {[46, 82, 118].map((y) => (
          <line key={y} x1="48" y1={y} x2="112" y2={y} stroke="#c89362" strokeWidth="5" strokeLinecap="round" />
        ))}
        {/* Draped mint-green towel on top rung */}
        <rect x="56" y="42" width="48" height="30" rx="5" fill="#bce6d8" stroke={STROKE} strokeWidth="1.4" />
        <line x1="58" y1="64" x2="102" y2="64" stroke="#ffffff" strokeWidth="2" opacity="0.8" />
        {/* Draped pastel-peach striped towel on middle rung */}
        <rect x="54" y="78" width="52" height="32" rx="5" fill="#fde3d8" stroke={STROKE} strokeWidth="1.4" />
        <line x1="56" y1="90" x2="104" y2="90" stroke="#f5b8a8" strokeWidth="2.4" />
        <line x1="56" y1="100" x2="104" y2="100" stroke="#f5b8a8" strokeWidth="2.4" />
      </g>
    )
  }

  // T2: 奶油浴室吊柜 — Cream wall-mounted double-door cabinet with frosted glass panes & bottom towel bar
  if (tier === 2) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-crm2`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fffdf9" />
            <stop offset="100%" stopColor="#efe2d2" />
          </linearGradient>
        </defs>
        {/* Soft wall shadow */}
        <rect x="34" y="28" width="98" height="94" rx="10" fill="rgba(78,56,42,0.14)" />
        {/* Main cream cabinet body */}
        <rect x="30" y="24" width="100" height="92" rx="10" fill={`url(#${uid}-crm2)`} stroke={STROKE} strokeWidth="1.6" />
        {/* Crown top molding */}
        <rect x="26" y="18" width="108" height="10" rx="5" fill="#fffaf2" stroke={STROKE} strokeWidth="1.5" />
        {/* Twin frosted mint-glass doors */}
        <rect x="38" y="34" width="38" height="68" rx="6" fill="#e5f5fa" stroke="#b9d0dc" strokeWidth="1.4" />
        <rect x="84" y="34" width="38" height="68" rx="6" fill="#e5f5fa" stroke="#b9d0dc" strokeWidth="1.4" />
        {/* Neat bottles & folded towels visible through glass */}
        <rect x="44" y="48" width="10" height="18" rx="3" fill="#f7b7cb" opacity="0.85" />
        <rect x="58" y="52" width="10" height="14" rx="3" fill="#b7e4d4" opacity="0.85" />
        <rect x="44" y="78" width="26" height="16" rx="4" fill="#fff5e6" stroke="#dfc8ae" strokeWidth="1" />
        <rect x="90" y="48" width="26" height="16" rx="4" fill="#fde3ec" stroke="#e2b4c4" strokeWidth="1" />
        <rect x="92" y="76" width="10" height="18" rx="3" fill="#a8d8f5" opacity="0.85" />
        {/* Brass knobs */}
        <circle cx="72" cy="70" r="3.2" fill="#e5b95c" stroke={STROKE} strokeWidth="1.1" />
        <circle cx="88" cy="70" r="3.2" fill="#e5b95c" stroke={STROKE} strokeWidth="1.1" />
        {/* Bottom wooden towel bar with hanging white towel */}
        <line x1="42" y1="128" x2="118" y2="128" stroke="#c89362" strokeWidth="4" strokeLinecap="round" />
        <line x1="48" y1="116" x2="48" y2="128" stroke="#c89362" strokeWidth="2.6" />
        <line x1="112" y1="116" x2="112" y2="128" stroke="#c89362" strokeWidth="2.6" />
        <rect x="62" y="126" width="36" height="22" rx="4" fill="#ffffff" stroke={STROKE} strokeWidth="1.3" />
      </g>
    )
  }

  // T3: 法式雕花立柜 — Tall French blush standing linen cabinet with arched lattice glass & carved drawer
  if (tier === 3) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-bl3`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff2f6" />
            <stop offset="100%" stopColor="#ecc4d0" />
          </linearGradient>
          <linearGradient id={`${uid}-rg3`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fde3d8" />
            <stop offset="100%" stopColor="#c47e72" />
          </linearGradient>
        </defs>
        <ellipse cx="80" cy="148" rx="44" ry="7" fill="rgba(96,60,72,0.17)" />
        {/* Cabriole legs */}
        <path d="M44,132 Q40,142 46,148 L52,148 Q50,140 52,132 Z" fill={`url(#${uid}-bl3)`} stroke={STROKE} strokeWidth="1.3" />
        <path d="M116,132 Q120,142 114,148 L108,148 Q110,140 108,132 Z" fill={`url(#${uid}-bl3)`} stroke={STROKE} strokeWidth="1.3" />
        {/* Tall French cabinet frame with arched pediment */}
        <path
          d="M40,134 L40,34 Q80,14 120,34 L120,134 Z"
          fill={`url(#${uid}-bl3)`}
          stroke={STROKE}
          strokeWidth="1.6"
        />
        {/* Arched lattice glass upper door */}
        <path d="M48,96 L48,42 Q80,26 112,42 L112,96 Z" fill="#eaf6fc" stroke="#d49eb0" strokeWidth="1.5" />
        {/* Rolled towels & bottles inside */}
        <ellipse cx="64" cy="60" rx="8" ry="5" fill="#ffffff" stroke="#d8c0c8" strokeWidth="1" />
        <ellipse cx="80" cy="60" rx="8" ry="5" fill="#fde3ec" stroke="#d8b0be" strokeWidth="1" />
        <ellipse cx="96" cy="60" rx="8" ry="5" fill="#bce6d8" stroke="#9ac8b8" strokeWidth="1" />
        <rect x="58" y="74" width="12" height="18" rx="3" fill="#f7a0bc" />
        <rect x="86" y="76" width="14" height="16" rx="3" fill="#ffd98a" />
        {/* Diamond lattice muntin overlay */}
        <path d="M48,68 L112,68 M80,34 L80,96" stroke="#fff7fa" strokeWidth="2.2" opacity="0.85" />
        {/* Lower carved drawer */}
        <rect x="48" y="102" width="64" height="24" rx="5" fill="#fff7fa" stroke="#d49eb0" strokeWidth="1.3" />
        <circle cx="80" cy="114" r="3.4" fill={`url(#${uid}-rg3)`} stroke={STROKE} strokeWidth="1.1" />
        {/* Top rose crest */}
        <circle cx="80" cy="24" r="5" fill="#f497b2" stroke={STROKE} strokeWidth="1.2" />
      </g>
    )
  }

  // T4: 贝壳珍珠收纳柜 — Ivory gold-veined marble cabinet with gilded seashell crest & pearl bead trim
  if (tier === 4) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-mb4`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="55%" stopColor="#f8f2ea" />
            <stop offset="100%" stopColor="#e5d9c8" />
          </linearGradient>
          <linearGradient id={`${uid}-gld4`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fff4bd" />
            <stop offset="55%" stopColor="#e6b64c" />
            <stop offset="100%" stopColor="#a8761c" />
          </linearGradient>
        </defs>
        <ellipse cx="80" cy="148" rx="46" ry="7" fill="rgba(110,76,24,0.18)" />
        {/* Golden hairpin legs */}
        <path d="M44,132 L40,148 M116,132 L120,148" stroke={`url(#${uid}-gld4)`} strokeWidth="3.2" strokeLinecap="round" />
        {/* Sculpted golden seashell crown at top */}
        <path d="M58,28 Q80,8 102,28 Z" fill="#fff2f6" stroke={`url(#${uid}-gld4)`} strokeWidth="2.4" />
        <circle cx="80" cy="24" r="4" fill="#fffdf8" stroke="#d49aa9" strokeWidth="1" />
        {/* Tall marble cabinet with gold border */}
        <rect x="38" y="28" width="84" height="106" rx="10" fill={`url(#${uid}-mb4)`} stroke={`url(#${uid}-gld4)`} strokeWidth="2.6" />
        {/* Illuminated display niche */}
        <rect x="46" y="38" width="68" height="44" rx="6" fill={isNight ? '#fff5d1' : '#eef7fc'} stroke={`url(#${uid}-gld4)`} strokeWidth="1.6" />
        {/* Luxury perfume & bath elixir bottles */}
        <rect x="54" y="54" width="12" height="22" rx="4" fill="#ffb8d4" stroke="#c88e32" strokeWidth="1.1" />
        <circle cx="60" cy="50" r="3" fill="#fff4b8" />
        <polygon points="80,48 88,62 84,76 76,76 72,62" fill="#a8e4ff" stroke="#c88e32" strokeWidth="1.1" />
        <rect x="96" y="58" width="12" height="18" rx="3" fill="#dfbeff" stroke="#c88e32" strokeWidth="1.1" />
        {/* Pearl-beaded lower doors */}
        <rect x="46" y="88" width="32" height="38" rx="5" fill="#fffaf4" stroke={`url(#${uid}-gld4)`} strokeWidth="1.5" />
        <rect x="82" y="88" width="32" height="38" rx="5" fill="#fffaf4" stroke={`url(#${uid}-gld4)`} strokeWidth="1.5" />
        <circle cx="73" cy="107" r="3.4" fill="#fffdf8" stroke={`url(#${uid}-gld4)`} strokeWidth="1.4" />
        <circle cx="87" cy="107" r="3.4" fill="#fffdf8" stroke={`url(#${uid}-gld4)`} strokeWidth="1.4" />
      </g>
    )
  }

  // T5: 星月水晶宝阁 — Enchanted iridescent crystal & gilded-gold arched display cabinet with crescent moon
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-crys5`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="35%" stopColor="#d9f0ff" />
          <stop offset="70%" stopColor="#ecd4ff" />
          <stop offset="100%" stopColor="#ffd8ee" />
        </linearGradient>
        <linearGradient id={`${uid}-gld5`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff8cc" />
          <stop offset="50%" stopColor="#f4c752" />
          <stop offset="100%" stopColor="#b87e18" />
        </linearGradient>
      </defs>
      {/* Celestial aura */}
      <ellipse cx="80" cy="88" rx="58" ry="62" fill="#e5d0ff" opacity={isNight ? 0.36 : 0.2} />
      {/* Floating golden crescent moon & star crest */}
      <path d="M84,6 A11,11 0 1 0 84,26 A8.2,8.2 0 1 1 84,6 Z" fill={`url(#${uid}-gld5)`} stroke="#8a5e18" strokeWidth="1.2" />
      <path d="M88,12 L90,16 L94,17 L90,18 L88,22 L86,18 L82,17 L86,16 Z" fill="#fff9cc" />
      {/* Gilded arched crystal cabinet */}
      <path
        d="M36,136 L36,46 Q80,18 124,46 L124,136 Z"
        fill={`url(#${uid}-crys5)`}
        stroke={`url(#${uid}-gld5)`}
        strokeWidth="2.8"
      />
      {/* Sculpted golden pedestal feet */}
      <path d="M38,136 L34,148 L48,148 L50,136 Z M122,136 L126,148 L112,148 L110,136 Z" fill={`url(#${uid}-gld5)`} stroke="#7d5210" strokeWidth="1.2" />
      {/* Glowing stained-glass showcase shelves */}
      <path d="M44,104 L44,50 Q80,28 116,50 L116,104 Z" fill="#f3f8ff" stroke={`url(#${uid}-gld5)`} strokeWidth="1.6" />
      <line x1="46" y1="76" x2="114" y2="76" stroke={`url(#${uid}-gld5)`} strokeWidth="2.2" />
      {/* Glowing celestial bath potion & star jars */}
      <circle cx="62" cy="64" r="8" fill="#a8e4ff" stroke="#7d62b8" strokeWidth="1.2" />
      <circle cx="96" cy="64" r="8" fill="#ffb0dc" stroke="#7d62b8" strokeWidth="1.2" />
      <polygon points="80,82 88,92 80,102 72,92" fill="#ffe484" stroke="#b8821c" strokeWidth="1.2" />
      <circle cx="58" cy="94" r="6" fill="#d9b8ff" stroke="#7d62b8" strokeWidth="1.1" />
      <circle cx="102" cy="94" r="6" fill="#9be8ff" stroke="#7d62b8" strokeWidth="1.1" />
      {/* Lower crystal drawer with ruby jewel handle */}
      <rect x="44" y="110" width="72" height="20" rx="5" fill="#fff7ff" stroke={`url(#${uid}-gld5)`} strokeWidth="1.5" />
      <polygon points="80,115 85,120 80,125 75,120" fill="#e54877" stroke="#fff7c8" strokeWidth="1.1" />
    </g>
  )
}

function renderToilet(tier: number, uid: string, isNight: boolean) {
  // T1: 简约白瓷马桶 — Clean 2.5D white ceramic two-piece toilet
  if (tier === 1) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-cer`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="65%" stopColor="#edf4f8" />
            <stop offset="100%" stopColor="#d2e0ea" />
          </linearGradient>
        </defs>
        <ellipse cx="82" cy="140" rx="40" ry="9" fill="rgba(78,56,42,0.16)" />
        {/* Water tank */}
        <rect x="44" y="34" width="54" height="50" rx="8" fill={`url(#${uid}-cer)`} stroke={STROKE} strokeWidth="1.6" />
        <rect x="40" y="30" width="62" height="10" rx="5" fill="#ffffff" stroke={STROKE} strokeWidth="1.5" />
        {/* Chrome flush lever */}
        <line x1="98" y1="48" x2="109" y2="45" stroke="#9aa9b5" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="98" cy="48" r="3" fill="#cfd9e0" stroke={STROKE} strokeWidth="1" />
        {/* Pedestal base */}
        <path d="M56,112 L52,136 Q80,144 106,136 L102,110 Z" fill="#dce8f0" stroke={STROKE} strokeWidth="1.5" />
        {/* Bowl body */}
        <path d="M46,84 Q44,120 80,122 Q118,120 116,84 Z" fill={`url(#${uid}-cer)`} stroke={STROKE} strokeWidth="1.6" />
        {/* Seat rim & lid */}
        <ellipse cx="81" cy="84" rx="36" ry="12" fill="#ffffff" stroke={STROKE} strokeWidth="1.6" />
        <ellipse cx="81" cy="84" rx="26" ry="7.5" fill="#d9edf7" stroke="#9bb7c9" strokeWidth="1.2" />
        {/* Specular highlight */}
        <path d="M52,44 L52,72" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
      </g>
    )
  }

  // T2: 奶油萌熊马桶 — Cream rounded egg toilet with cute pastel bear-ear lid & bath mat
  if (tier === 2) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-crm`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fffdf9" />
            <stop offset="60%" stopColor="#f9efe3" />
            <stop offset="100%" stopColor="#e6d3be" />
          </linearGradient>
        </defs>
        {/* Cozy pastel U-shaped mat */}
        <ellipse cx="82" cy="140" rx="52" ry="12" fill="#fde4ec" stroke="#d89eb0" strokeWidth="1.4" />
        {/* Cute bear ears behind open-style rounded lid */}
        <circle cx="56" cy="40" r="10" fill="#f7bfd0" stroke={STROKE} strokeWidth="1.5" />
        <circle cx="56" cy="40" r="5" fill="#fff2f6" />
        <circle cx="104" cy="40" r="10" fill="#f7bfd0" stroke={STROKE} strokeWidth="1.5" />
        <circle cx="104" cy="40" r="5" fill="#fff2f6" />
        {/* Rounded one-piece tank & seat back */}
        <rect x="46" y="38" width="68" height="50" rx="22" fill={`url(#${uid}-crm)`} stroke={STROKE} strokeWidth="1.6" />
        {/* Dual chrome top flush button */}
        <ellipse cx="80" cy="44" rx="10" ry="3.5" fill="#dbe6ee" stroke={STROKE} strokeWidth="1.2" />
        {/* Cute bear face embossed on lid */}
        <circle cx="72" cy="62" r="2.2" fill="#8b6654" />
        <circle cx="88" cy="62" r="2.2" fill="#8b6654" />
        <ellipse cx="80" cy="67" rx="5.5" ry="4" fill="#ffe6ee" />
        <circle cx="80" cy="65.5" r="1.8" fill="#d47892" />
        {/* Egg-shaped one-piece bowl */}
        <path d="M44,86 C42,124 58,138 80,138 C102,138 118,124 116,86 Z" fill={`url(#${uid}-crm)`} stroke={STROKE} strokeWidth="1.6" />
        {/* Soft pink seat cushion rim */}
        <ellipse cx="80" cy="86" rx="37" ry="12" fill="#f9c8d8" stroke={STROKE} strokeWidth="1.5" />
        <ellipse cx="80" cy="86" rx="26" ry="7.5" fill="#e5f4fc" stroke="#b6d0df" strokeWidth="1.2" />
      </g>
    )
  }

  // T3: 复古花边马桶 — Vintage high-tank porcelain toilet with rose-gold pull-chain & floral decal
  if (tier === 3) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-rg`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fde3d8" />
            <stop offset="50%" stopColor="#dfa496" />
            <stop offset="100%" stopColor="#b07063" />
          </linearGradient>
          <linearGradient id={`${uid}-porc`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fffdf9" />
            <stop offset="70%" stopColor="#f3eae0" />
            <stop offset="100%" stopColor="#dfd0c0" />
          </linearGradient>
        </defs>
        <ellipse cx="80" cy="142" rx="44" ry="9" fill="rgba(86,58,44,0.18)" />
        {/* High-mounted vintage cistern */}
        <rect x="44" y="16" width="72" height="32" rx="6" fill={`url(#${uid}-porc)`} stroke={STROKE} strokeWidth="1.6" />
        <rect x="40" y="12" width="80" height="8" rx="4" fill={`url(#${uid}-rg)`} stroke={STROKE} strokeWidth="1.4" />
        {/* Floral decal on high tank */}
        <circle cx="80" cy="32" r="5" fill="#f29cb5" />
        <circle cx="72" cy="33" r="3.5" fill="#9bc98c" />
        <circle cx="88" cy="33" r="3.5" fill="#9bc98c" />
        {/* Exposed rose-gold downpipe & pull chain */}
        <rect x="76" y="48" width="8" height="36" fill={`url(#${uid}-rg)`} stroke={STROKE} strokeWidth="1.3" />
        <line x1="110" y1="48" x2="110" y2="76" stroke="#c8897b" strokeWidth="1.8" strokeDasharray="3 2" />
        <ellipse cx="110" cy="82" rx="4.5" ry="7" fill="#fffaf4" stroke={STROKE} strokeWidth="1.3" />
        {/* Fluted Victorian pedestal & bowl */}
        <path d="M54,114 L46,138 Q80,146 114,138 L106,114 Z" fill={`url(#${uid}-porc)`} stroke={STROKE} strokeWidth="1.5" />
        <path d="M44,86 C42,118 60,124 80,124 C100,124 118,118 116,86 Z" fill={`url(#${uid}-porc)`} stroke={STROKE} strokeWidth="1.6" />
        {/* Carved wood/rose-gold toilet seat */}
        <ellipse cx="80" cy="86" rx="38" ry="12.5" fill={`url(#${uid}-rg)`} stroke={STROKE} strokeWidth="1.5" />
        <ellipse cx="80" cy="86" rx="26" ry="7.5" fill="#e6f4fb" stroke="#a6c0cf" strokeWidth="1.2" />
        {/* Scalloped lace trim around bowl */}
        <path d="M52,102 Q62,108 72,102 Q80,108 88,102 Q98,108 108,102" fill="none" stroke="#d89d91" strokeWidth="1.6" />
      </g>
    )
  }

  // T4: 智能恒温马桶 — Sleek pearl-white & champagne-gold smart bidet toilet with glowing LED display
  if (tier === 4) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-smart`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="55%" stopColor="#eef4fa" />
            <stop offset="100%" stopColor="#cfdce8" />
          </linearGradient>
          <linearGradient id={`${uid}-champ`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#f9e4ad" />
            <stop offset="50%" stopColor="#dfb256" />
            <stop offset="100%" stopColor="#b58328" />
          </linearGradient>
        </defs>
        {/* Ambient cyan floor nightlight glow */}
        <ellipse cx="80" cy="138" rx="48" ry="12" fill="#7be3ff" opacity={isNight ? 0.45 : 0.22} />
        {/* Sleek low-profile streamlined smart body */}
        <path
          d="M40,80 C38,124 54,138 80,138 C106,138 122,124 120,80 L114,54 C112,44 98,38 80,38 C62,38 48,44 46,54 Z"
          fill={`url(#${uid}-smart)`}
          stroke={STROKE}
          strokeWidth="1.6"
        />
        {/* Champagne gold accent band */}
        <path d="M44,74 Q80,82 116,74" fill="none" stroke={`url(#${uid}-champ)`} strokeWidth="4.2" strokeLinecap="round" />
        {/* Glowing smart LED temperature display */}
        <rect x="64" y="48" width="32" height="15" rx="6" fill="#23374d" stroke="#85b2d4" strokeWidth="1.2" />
        <text x="80" y="59" textAnchor="middle" fontSize="9" fontWeight="800" fill="#7cf2ff">37°C</text>
        {/* Streamlined seat & glowing control arm */}
        <ellipse cx="80" cy="88" rx="39" ry="13" fill="#ffffff" stroke={`url(#${uid}-champ)`} strokeWidth="2.2" />
        <ellipse cx="80" cy="88" rx="27" ry="8" fill="#d9f2ff" stroke="#9ac2d9" strokeWidth="1.2" />
        {/* Side smart remote panel */}
        <rect x="114" y="80" width="18" height="14" rx="5" fill="#ffffff" stroke={`url(#${uid}-champ)`} strokeWidth="1.5" />
        <circle cx="120" cy="87" r="2.2" fill="#5fd6ff" />
        <circle cx="127" cy="87" r="2.2" fill="#ff9bc0" />
      </g>
    )
  }

  // T5: 皇冠水晶马桶 — Royal gilded gold & iridescent pearl throne toilet with crown & crystal aura
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-gold5`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff7c2" />
          <stop offset="45%" stopColor="#f4c752" />
          <stop offset="100%" stopColor="#b87e18" />
        </linearGradient>
        <linearGradient id={`${uid}-pearl5`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="45%" stopColor="#f3e8ff" />
          <stop offset="100%" stopColor="#d8e8ff" />
        </linearGradient>
      </defs>
      {/* Royal velvet & gold floor glow */}
      <ellipse cx="80" cy="142" rx="54" ry="11" fill="#f0c8ff" opacity={isNight ? 0.36 : 0.22} />
      {/* Scalloped pearl seashell backrest */}
      <path
        d="M42,84 C36,52 54,32 80,32 C106,32 124,52 118,84 Z"
        fill={`url(#${uid}-pearl5)`}
        stroke={`url(#${uid}-gold5)`}
        strokeWidth="3.2"
      />
      <path d="M80,34 L80,76 M62,40 L72,76 M98,40 L88,76" stroke="#d9c2f0" strokeWidth="1.4" opacity="0.8" />
      {/* Golden crown crest at top */}
      <path
        d="M62,34 L65,16 L73,24 L80,12 L87,24 L95,16 L98,34 Z"
        fill={`url(#${uid}-gold5)`}
        stroke="#7d5210"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="80" cy="24" r="3.6" fill="#e54877" stroke="#fff7c8" strokeWidth="1" />
      <circle cx="69" cy="26" r="2.2" fill="#63c2ff" />
      <circle cx="91" cy="26" r="2.2" fill="#63c2ff" />
      {/* Ornate pedestal & gilded bowl */}
      <path d="M54,116 L46,140 Q80,148 114,140 L106,116 Z" fill={`url(#${uid}-gold5)`} stroke="#7d5210" strokeWidth="1.5" />
      <path d="M42,86 C40,120 56,128 80,128 C104,128 120,120 118,86 Z" fill={`url(#${uid}-pearl5)`} stroke={`url(#${uid}-gold5)`} strokeWidth="2.8" />
      {/* Golden rim seat */}
      <ellipse cx="80" cy="86" rx="40" ry="13" fill={`url(#${uid}-gold5)`} stroke="#7d5210" strokeWidth="1.4" />
      <ellipse cx="80" cy="86" rx="28" ry="8" fill="#e4f3ff" stroke="#a7c4e8" strokeWidth="1.2" />
      {/* Front ruby medallion */}
      <polygon points="80,104 86,112 80,120 74,112" fill="#e54877" stroke="#fff4bd" strokeWidth="1.2" />
    </g>
  )
}

function renderSink(tier: number, uid: string, isNight: boolean) {
  // T1: 原木台盆 — Simple natural wood shelf stand + white ceramic basin + silver faucet + towel
  if (tier === 1) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-wd1`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e5be92" />
            <stop offset="100%" stopColor="#b88454" />
          </linearGradient>
        </defs>
        <ellipse cx="80" cy="146" rx="52" ry="8" fill="rgba(78,54,36,0.16)" />
        {/* Wooden legs & lower open shelf */}
        <rect x="34" y="76" width="8" height="68" rx="3" fill={`url(#${uid}-wd1)`} stroke={STROKE} strokeWidth="1.4" />
        <rect x="118" y="76" width="8" height="68" rx="3" fill={`url(#${uid}-wd1)`} stroke={STROKE} strokeWidth="1.4" />
        <rect x="36" y="116" width="88" height="9" rx="3" fill="#d7a878" stroke={STROKE} strokeWidth="1.4" />
        {/* Folded mint towel on lower shelf */}
        <rect x="52" y="103" width="32" height="13" rx="4" fill="#b7e4d4" stroke={STROKE} strokeWidth="1.3" />
        <line x1="54" y1="110" x2="82" y2="110" stroke="#ffffff" strokeWidth="1.2" opacity="0.8" />
        {/* Countertop */}
        <rect x="26" y="68" width="108" height="12" rx="4" fill={`url(#${uid}-wd1)`} stroke={STROKE} strokeWidth="1.6" />
        {/* Ceramic basin */}
        <path d="M50,68 C50,52 110,52 110,68 Z" fill="#ffffff" stroke={STROKE} strokeWidth="1.5" />
        <ellipse cx="80" cy="68" rx="30" ry="6" fill="#e1f2fa" stroke={STROKE} strokeWidth="1.2" />
        {/* Simple chrome faucet */}
        <path d="M80,58 L80,38 Q80,28 90,34" fill="none" stroke="#9fb0bd" strokeWidth="4" strokeLinecap="round" />
        <circle cx="80" cy="57" r="4" fill="#c7d5df" stroke={STROKE} strokeWidth="1.1" />
        {/* Small soap bar */}
        <rect x="108" y="61" width="14" height="7" rx="3.5" fill="#f7b7c8" stroke={STROKE} strokeWidth="1.1" />
      </g>
    )
  }

  // T2: 奶油瓷砖洗手台 — Cream fluted two-door vanity + brass knobs + soap dispenser & toothbrush cup
  if (tier === 2) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-van2`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fffdf9" />
            <stop offset="100%" stopColor="#efe2d2" />
          </linearGradient>
        </defs>
        <ellipse cx="80" cy="146" rx="56" ry="8" fill="rgba(78,56,42,0.16)" />
        {/* Vanity cabinet body */}
        <rect x="28" y="74" width="104" height="66" rx="6" fill={`url(#${uid}-van2)`} stroke={STROKE} strokeWidth="1.6" />
        {/* Twin fluted doors */}
        <rect x="34" y="82" width="43" height="50" rx="4" fill="#fffaf2" stroke="#cbb59d" strokeWidth="1.3" />
        <rect x="83" y="82" width="43" height="50" rx="4" fill="#fffaf2" stroke="#cbb59d" strokeWidth="1.3" />
        {[44, 54, 64, 94, 104, 114].map((x) => (
          <line key={x} x1={x} y1="86" x2={x} y2="128" stroke="#e4d4c2" strokeWidth="1.3" />
        ))}
        {/* Brass knobs */}
        <circle cx="71" cy="107" r="3.4" fill="#e5b95c" stroke={STROKE} strokeWidth="1.1" />
        <circle cx="89" cy="107" r="3.4" fill="#e5b95c" stroke={STROKE} strokeWidth="1.1" />
        {/* Short tapered legs */}
        <rect x="34" y="140" width="8" height="7" rx="2" fill="#cfa67c" stroke={STROKE} strokeWidth="1.2" />
        <rect x="118" y="140" width="8" height="7" rx="2" fill="#cfa67c" stroke={STROKE} strokeWidth="1.2" />
        {/* Thick ceramic countertop */}
        <rect x="24" y="64" width="112" height="12" rx="5" fill="#ffffff" stroke={STROKE} strokeWidth="1.6" />
        {/* Recessed oval basin */}
        <ellipse cx="80" cy="68" rx="26" ry="6" fill="#d9f0fa" stroke="#9dbbd0" strokeWidth="1.3" />
        {/* Brass curved faucet */}
        <path d="M80,62 L80,38 Q80,26 92,34" fill="none" stroke="#dfb256" strokeWidth="4.2" strokeLinecap="round" />
        {/* Pink soap dispenser & mint toothbrush cup */}
        <rect x="34" y="47" width="13" height="17" rx="4" fill="#f7b7cb" stroke={STROKE} strokeWidth="1.2" />
        <path d="M40,47 L40,41 L46,41" fill="none" stroke="#b58d3b" strokeWidth="2" strokeLinecap="round" />
        <rect x="112" y="50" width="12" height="14" rx="3" fill="#bce6d8" stroke={STROKE} strokeWidth="1.2" />
        <line x1="116" y1="50" x2="114" y2="41" stroke="#f28ca8" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="120" y1="50" x2="122" y2="42" stroke="#6dbbe8" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    )
  }

  // T3: 复古雕花洗手台 — French pastel-blush curved vanity with cabriole legs, rose-gold faucet & wicker basket
  if (tier === 3) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-blush3`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fdebf0" />
            <stop offset="100%" stopColor="#ecc4d0" />
          </linearGradient>
          <linearGradient id={`${uid}-rg3`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fde3d8" />
            <stop offset="100%" stopColor="#c47e72" />
          </linearGradient>
        </defs>
        <ellipse cx="80" cy="147" rx="58" ry="8" fill="rgba(96,60,72,0.17)" />
        {/* Curved cabriole legs */}
        <path d="M32,110 Q28,132 34,146 L42,146 Q38,130 42,110 Z" fill={`url(#${uid}-blush3)`} stroke={STROKE} strokeWidth="1.4" />
        <path d="M128,110 Q132,132 126,146 L118,146 Q122,130 118,110 Z" fill={`url(#${uid}-blush3)`} stroke={STROKE} strokeWidth="1.4" />
        {/* Wicker basket underneath */}
        <rect x="52" y="118" width="56" height="22" rx="6" fill="#dfb382" stroke={STROKE} strokeWidth="1.4" />
        <line x1="54" y1="125" x2="106" y2="125" stroke="#b88450" strokeWidth="1.3" />
        <line x1="54" y1="133" x2="106" y2="133" stroke="#b88450" strokeWidth="1.3" />
        {/* Scalloped apron cabinet */}
        <path
          d="M26,72 L134,72 L130,110 Q105,118 80,108 Q55,118 30,110 Z"
          fill={`url(#${uid}-blush3)`}
          stroke={STROKE}
          strokeWidth="1.6"
        />
        {/* Decorative carved drawer panels & rose-gold pulls */}
        <rect x="36" y="79" width="38" height="22" rx="6" fill="#fff7fa" stroke="#d49eb0" strokeWidth="1.3" />
        <rect x="86" y="79" width="38" height="22" rx="6" fill="#fff7fa" stroke="#d49eb0" strokeWidth="1.3" />
        <circle cx="55" cy="90" r="3.2" fill={`url(#${uid}-rg3)`} stroke={STROKE} strokeWidth="1" />
        <circle cx="105" cy="90" r="3.2" fill={`url(#${uid}-rg3)`} stroke={STROKE} strokeWidth="1" />
        {/* Veined cream marble top */}
        <rect x="22" y="62" width="116" height="12" rx="6" fill="#fffcf9" stroke={STROKE} strokeWidth="1.6" />
        {/* Porcelain vessel bowl */}
        <path d="M52,62 C50,44 110,44 108,62 Z" fill="#ffffff" stroke="#d49eb0" strokeWidth="1.5" />
        {/* Rose-gold vintage cross-handle faucet */}
        <path d="M80,50 L80,30 Q80,20 92,28" fill="none" stroke={`url(#${uid}-rg3)`} strokeWidth="4" strokeLinecap="round" />
        <line x1="64" y1="54" x2="72" y2="54" stroke={`url(#${uid}-rg3)`} strokeWidth="3" strokeLinecap="round" />
        <line x1="88" y1="54" x2="96" y2="54" stroke={`url(#${uid}-rg3)`} strokeWidth="3" strokeLinecap="round" />
        {/* Small floral vase on left */}
        <rect x="30" y="47" width="12" height="15" rx="4" fill="#d9ecff" stroke={STROKE} strokeWidth="1.1" />
        <circle cx="36" cy="43" r="5" fill="#f7a0bc" />
      </g>
    )
  }

  // T4: 贝壳大理石洗手台 — Floating gold-veined marble vanity + fluted seashell basin + under-glow LED
  if (tier === 4) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-marb4`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="55%" stopColor="#f7f2eb" />
            <stop offset="100%" stopColor="#e5dacb" />
          </linearGradient>
          <linearGradient id={`${uid}-gld4`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fff3b5" />
            <stop offset="55%" stopColor="#e5b64c" />
            <stop offset="100%" stopColor="#a8761c" />
          </linearGradient>
        </defs>
        {/* Warm under-cabinet LED light strip glow */}
        <ellipse cx="80" cy="134" rx="54" ry="12" fill="#ffe49e" opacity={isNight ? 0.52 : 0.28} />
        {/* Gold metal slim frame legs */}
        <path d="M28,118 L28,144 M132,118 L132,144 M28,136 L132,136" stroke={`url(#${uid}-gld4)`} strokeWidth="3.2" strokeLinecap="round" />
        {/* Floating marble cabinet with gold trim */}
        <rect x="22" y="70" width="116" height="48" rx="8" fill={`url(#${uid}-marb4)`} stroke={`url(#${uid}-gld4)`} strokeWidth="2.6" />
        {/* Subtle gold marble veins */}
        <path d="M32,82 Q52,92 68,84 M96,104 Q112,92 128,100" fill="none" stroke="#dfc184" strokeWidth="1.4" opacity="0.7" />
        {/* Gold bar drawer pulls */}
        <line x1="64" y1="88" x2="96" y2="88" stroke={`url(#${uid}-gld4)`} strokeWidth="3.5" strokeLinecap="round" />
        <line x1="64" y1="106" x2="96" y2="106" stroke={`url(#${uid}-gld4)`} strokeWidth="3.5" strokeLinecap="round" />
        {/* Sculpted fluted seashell vessel basin */}
        <path
          d="M46,70 C40,46 60,38 80,40 C100,38 120,46 114,70 Z"
          fill="#fff6f9"
          stroke={`url(#${uid}-gld4)`}
          strokeWidth="2.2"
        />
        <path d="M62,43 L66,68 M80,41 L80,68 M98,43 L94,68" stroke="#f0c8d6" strokeWidth="1.5" />
        {/* Gold waterfall faucet */}
        <path d="M80,46 L80,26 Q80,18 92,24" fill="none" stroke={`url(#${uid}-gld4)`} strokeWidth="4.4" strokeLinecap="round" />
        {/* Perfume bottle on right */}
        <rect x="118" y="54" width="12" height="15" rx="3" fill="#ffd9ec" stroke="#c89232" strokeWidth="1.2" />
        <circle cx="124" cy="50" r="3" fill="#fff2b2" stroke="#c89232" strokeWidth="1" />
      </g>
    )
  }

  // T5: 水晶星梦洗手台 — Enchanted crystal lotus basin + gilded swan faucet + iridescent vanity + pearl garland
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-crys5`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="35%" stopColor="#dbf2ff" />
          <stop offset="70%" stopColor="#edd6ff" />
          <stop offset="100%" stopColor="#ffd9ee" />
        </linearGradient>
        <linearGradient id={`${uid}-gld5`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff7c2" />
          <stop offset="50%" stopColor="#f5c956" />
          <stop offset="100%" stopColor="#b87e18" />
        </linearGradient>
      </defs>
      {/* Celestial floor glow */}
      <ellipse cx="80" cy="144" rx="60" ry="11" fill="#dfbfff" opacity={isNight ? 0.42 : 0.24} />
      {/* Sculpted gilded royal pedestal legs */}
      <path d="M32,114 Q26,132 36,144 L48,144 Q42,130 46,114 Z" fill={`url(#${uid}-gld5)`} stroke="#7d5210" strokeWidth="1.3" />
      <path d="M128,114 Q134,132 124,144 L112,144 Q118,130 114,114 Z" fill={`url(#${uid}-gld5)`} stroke="#7d5210" strokeWidth="1.3" />
      {/* Iridescent crystal cabinet */}
      <path
        d="M22,70 L138,70 L130,118 Q80,128 30,118 Z"
        fill={`url(#${uid}-crys5)`}
        stroke={`url(#${uid}-gld5)`}
        strokeWidth="2.8"
      />
      {/* Hanging pearl garland across front */}
      <path d="M32,86 Q80,110 128,86" fill="none" stroke="#fff7d1" strokeWidth="3.2" strokeDasharray="1 7" strokeLinecap="round" />
      <polygon points="80,96 86,104 80,112 74,104" fill="#ff7db5" stroke="#fff7c8" strokeWidth="1.2" />
      {/* Faceted crystal lotus basin */}
      <path
        d="M42,70 L52,44 L66,52 L80,38 L94,52 L108,44 L118,70 Z"
        fill={`url(#${uid}-crys5)`}
        stroke="#8d6ec4"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Golden swan-neck faucet with shimmering water stream */}
      <path d="M80,48 C80,30 68,16 82,16 C92,16 94,26 90,32" fill="none" stroke={`url(#${uid}-gld5)`} strokeWidth="4.2" strokeLinecap="round" />
      <path d="M90,34 L86,58" stroke="#9be4ff" strokeWidth="3.2" strokeLinecap="round" opacity="0.82" />
      {/* Floating starlight bubbles */}
      <circle cx="38" cy="34" r="4" fill="#ffffff" stroke="#a6d8ff" strokeWidth="1.2" opacity="0.85" />
      <circle cx="122" cy="36" r="5" fill="#fff7ff" stroke="#d9a6ff" strokeWidth="1.2" opacity="0.85" />
    </g>
  )
}

function renderShower(tier: number, uid: string, isNight: boolean) {
  // T1: 简约手持花洒 — Classic chrome handheld showerhead on flexible hose + gentle water drops
  if (tier === 1) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-chr1`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="50%" stopColor="#cfdce6" />
            <stop offset="100%" stopColor="#8fa3b3" />
          </linearGradient>
        </defs>
        {/* Wall mixer dial */}
        <circle cx="50" cy="112" r="11" fill={`url(#${uid}-chr1)`} stroke={STROKE} strokeWidth="1.5" />
        <line x1="50" y1="112" x2="58" y2="106" stroke="#64798a" strokeWidth="2.8" strokeLinecap="round" />
        {/* Flexible metal hose */}
        <path
          d="M50,123 C50,148 92,148 92,110 C92,90 88,82 86,74"
          fill="none"
          stroke="#9eb0be"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M50,123 C50,148 92,148 92,110 C92,90 88,82 86,74"
          fill="none"
          stroke="#eef5fa"
          strokeWidth="1.5"
          strokeDasharray="3 4"
        />
        {/* Wall mount bracket */}
        <rect x="78" y="64" width="16" height="10" rx="3" fill={`url(#${uid}-chr1)`} stroke={STROKE} strokeWidth="1.3" />
        {/* Handheld showerhead */}
        <path d="M84,74 L76,46" stroke={`url(#${uid}-chr1)`} strokeWidth="6" strokeLinecap="round" />
        <ellipse cx="72" cy="40" rx="16" ry="10" transform="rotate(-24 72 40)" fill={`url(#${uid}-chr1)`} stroke={STROKE} strokeWidth="1.5" />
        {/* Gentle sky-blue water spray */}
        <g stroke="#7bc8f2" strokeWidth="2.2" strokeLinecap="round" opacity="0.82">
          <line x1="88" y1="48" x2="106" y2="68" />
          <line x1="82" y1="54" x2="96" y2="78" />
          <line x1="94" y1="42" x2="116" y2="58" />
        </g>
      </g>
    )
  }

  // T2: 奶油雨淋花洒 — Matte cream & pastel mint tall shower column with round rain head + soap shelf
  if (tier === 2) {
    return (
      <g>
        {/* Vertical matte cream shower pipe */}
        <path d="M52,136 L52,32 Q52,18 68,18 L92,18 L92,30" fill="none" stroke="#f5eee6" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M52,136 L52,32 Q52,18 68,18 L92,18 L92,30" fill="none" stroke={STROKE} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        {/* Mint mixer bar & soap shelf */}
        <rect x="34" y="106" width="38" height="12" rx="6" fill="#bce6d8" stroke={STROKE} strokeWidth="1.5" />
        <circle cx="42" cy="112" r="4" fill="#ffffff" stroke={STROKE} strokeWidth="1.1" />
        <circle cx="64" cy="112" r="4" fill="#ffffff" stroke={STROKE} strokeWidth="1.1" />
        <rect x="44" y="80" width="24" height="7" rx="3" fill="#ffffff" stroke={STROKE} strokeWidth="1.2" />
        <rect x="49" y="72" width="12" height="8" rx="3" fill="#f7b7cb" stroke={STROKE} strokeWidth="1" />
        {/* Round overhead rain showerhead */}
        <path d="M70,34 Q92,22 114,34 L110,40 L74,40 Z" fill="#bce6d8" stroke={STROKE} strokeWidth="1.5" />
        <ellipse cx="92" cy="40" rx="22" ry="5" fill="#ffffff" stroke={STROKE} strokeWidth="1.3" />
        {/* Soft rain shower lines */}
        <g stroke="#7bcdf5" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="5 5" opacity="0.85">
          <line x1="78" y1="48" x2="74" y2="112" />
          <line x1="87" y1="49" x2="86" y2="120" />
          <line x1="97" y1="49" x2="98" y2="120" />
          <line x1="106" y1="48" x2="110" y2="112" />
        </g>
      </g>
    )
  }

  // T3: 复古黄铜花洒 — Vintage brushed rose-gold/brass swan-neck pipe + bell rain head + porcelain cross taps
  if (tier === 3) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-brs3`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fde4c8" />
            <stop offset="50%" stopColor="#d99d6a" />
            <stop offset="100%" stopColor="#9c6334" />
          </linearGradient>
        </defs>
        {/* Swan-neck exposed vintage brass pipe */}
        <path d="M48,136 L48,38 C48,16 96,12 96,34" fill="none" stroke={`url(#${uid}-brs3)`} strokeWidth="6.5" strokeLinecap="round" />
        <path d="M48,136 L48,38 C48,16 96,12 96,34" fill="none" stroke="#7d4c24" strokeWidth="1.2" opacity="0.55" />
        {/* Vintage brass wall mixer with porcelain cross handles */}
        <rect x="30" y="106" width="38" height="12" rx="5" fill={`url(#${uid}-brs3)`} stroke={STROKE} strokeWidth="1.4" />
        {[36, 62].map((hx, i) => (
          <g key={i}>
            <line x1={hx - 6} y1="112" x2={hx + 6} y2="112" stroke="#fffaf4" strokeWidth="3.2" strokeLinecap="round" />
            <line x1={hx} y1="106" x2={hx} y2="118" stroke="#fffaf4" strokeWidth="3.2" strokeLinecap="round" />
            <circle cx={hx} cy="112" r="2.6" fill={i === 0 ? '#eb738b' : '#6cbbe8'} />
          </g>
        ))}
        {/* Handheld brass phone-style wand */}
        <path d="M48,118 C48,144 24,140 24,104 L24,84" fill="none" stroke="#c98e5b" strokeWidth="2.6" />
        <ellipse cx="24" cy="76" rx="8" ry="11" fill={`url(#${uid}-brs3)`} stroke={STROKE} strokeWidth="1.3" />
        {/* Fluted Victorian bell rain showerhead */}
        <path d="M88,30 L104,30 L118,48 L74,48 Z" fill={`url(#${uid}-brs3)`} stroke={STROKE} strokeWidth="1.5" strokeLinejoin="round" />
        <ellipse cx="96" cy="48" rx="22" ry="5.5" fill="#fff3dc" stroke={STROKE} strokeWidth="1.3" />
        {/* Sparkling water mist */}
        <g stroke="#7bcdf5" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="4 6" opacity="0.88">
          <line x1="80" y1="56" x2="74" y2="122" />
          <line x1="90" y1="57" x2="88" y2="130" />
          <line x1="102" y1="57" x2="104" y2="130" />
          <line x1="112" y1="56" x2="118" y2="122" />
        </g>
      </g>
    )
  }

  // T4: 恒温瀑布花洒 — Champagne-gold & glass thermostatic panel with wide rainfall canopy + LED temp + body jets
  if (tier === 4) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-pan4`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fffdf9" />
            <stop offset="50%" stopColor="#e8f2fa" />
            <stop offset="100%" stopColor="#c8d9e8" />
          </linearGradient>
          <linearGradient id={`${uid}-gld4`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fff4be" />
            <stop offset="55%" stopColor="#e3b24c" />
            <stop offset="100%" stopColor="#a8761c" />
          </linearGradient>
        </defs>
        {/* Sleek glass & gold shower column panel */}
        <rect x="34" y="24" width="32" height="118" rx="10" fill={`url(#${uid}-pan4)`} stroke={`url(#${uid}-gld4)`} strokeWidth="2.6" />
        {/* Glowing LED digital temp display */}
        <rect x="40" y="98" width="20" height="12" rx="4" fill="#203448" />
        <text x="50" y="107" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#7cf2ff">40°</text>
        {/* Side spa body-jet nozzles */}
        {[58, 76].map((jy) => (
          <g key={jy}>
            <circle cx="50" cy={jy} r="4.5" fill={`url(#${uid}-gld4)`} stroke="#7d5210" strokeWidth="1" />
            <line x1="56" y1={jy} x2="72" y2={jy + 3} stroke="#82d6ff" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 3" />
          </g>
        ))}
        {/* Wide luxury square waterfall canopy */}
        <path d="M50,24 L50,16 L124,16 L124,30 L64,30 Z" fill={`url(#${uid}-gld4)`} stroke="#7d5210" strokeWidth="1.5" strokeLinejoin="round" />
        {/* LED rim light under canopy */}
        <line x1="68" y1="31" x2="122" y2="31" stroke="#8ff2ff" strokeWidth="3" opacity={isNight ? 0.95 : 0.65} />
        {/* Cascading waterfall sheet */}
        <rect x="70" y="34" width="50" height="98" rx="8" fill="#8ad8ff" opacity="0.22" />
        <g stroke="#70caf8" strokeWidth="2.4" strokeLinecap="round" strokeDasharray="7 5" opacity="0.9">
          <line x1="76" y1="36" x2="74" y2="132" />
          <line x1="88" y1="36" x2="88" y2="136" />
          <line x1="100" y1="36" x2="100" y2="136" />
          <line x1="112" y1="36" x2="114" y2="132" />
        </g>
      </g>
    )
  }

  // T5: 星辉云朵花洒 — Magical gilded-gold & crystal cloud rain canopy + star nozzles + rainbow shimmer droplets
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-cld5`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="45%" stopColor="#e2f3ff" />
          <stop offset="100%" stopColor="#f2d9ff" />
        </linearGradient>
        <linearGradient id={`${uid}-gld5`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff8cc" />
          <stop offset="50%" stopColor="#f4c752" />
          <stop offset="100%" stopColor="#b87e18" />
        </linearGradient>
      </defs>
      {/* Celestial mist halo */}
      <ellipse cx="94" cy="84" rx="46" ry="56" fill="#e8d8ff" opacity={isNight ? 0.34 : 0.18} />
      {/* Gilded arched pipe with star medallion */}
      <path d="M40,138 L40,36 Q40,16 62,16 L84,16" fill="none" stroke={`url(#${uid}-gld5)`} strokeWidth="6" strokeLinecap="round" />
      <circle cx="40" cy="108" r="10" fill={`url(#${uid}-gld5)`} stroke="#7d5210" strokeWidth="1.4" />
      <path d="M40,101 L42,106 L47,108 L42,110 L40,115 L38,110 L33,108 L38,106 Z" fill="#fff9d6" />
      {/* Crescent moon handheld wand */}
      <path d="M40,118 C40,144 18,140 18,106 L18,86" fill="none" stroke="#e5b84c" strokeWidth="2.5" />
      <path d="M22,68 A10,10 0 1 0 22,86 A7.5,7.5 0 1 1 22,68 Z" fill={`url(#${uid}-gld5)`} stroke="#7d5210" strokeWidth="1.2" />
      {/* Sculpted crystal cloud rain canopy */}
      <path
        d="M62,42 C54,42 52,30 62,28 C64,16 82,12 92,20 C102,12 120,18 120,29 C130,30 130,42 120,42 Z"
        fill={`url(#${uid}-cld5)`}
        stroke={`url(#${uid}-gld5)`}
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Rainbow shimmering water droplets & starlight */}
      {[
        { x: 70, c: '#7fd6ff' },
        { x: 82, c: '#b8a8ff' },
        { x: 94, c: '#ff9fd0' },
        { x: 106, c: '#ffe078' },
        { x: 116, c: '#7fd6ff' }
      ].map((drop, i) => (
        <line
          key={i}
          x1={drop.x}
          y1="47"
          x2={drop.x + (i - 2) * 2}
          y2={122 + (i % 2) * 12}
          stroke={drop.c}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeDasharray="5 6"
          opacity="0.9"
        />
      ))}
      {/* Floating iridescent soap bubbles */}
      <circle cx="76" cy="96" r="5" fill="#ffffff" stroke="#a6dbff" strokeWidth="1.2" opacity="0.82" />
      <circle cx="112" cy="82" r="4" fill="#fff6ff" stroke="#e0a8ff" strokeWidth="1.2" opacity="0.82" />
    </g>
  )
}
