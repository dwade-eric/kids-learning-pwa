import type { DollhouseItem } from '../catalog'

const STROKE = '#7a5c4a'

/**
 * Dedicated high-craft 2.5D renderer for garden facilities:
 * - sandbox (沙池 T1–T5)
 * - hammock-tent (吊床帐篷 T1–T5)
 * - water-feature (水景 T1–T5)
 */
export function renderGardenFacilityGraphic(item: DollhouseItem, isNight: boolean) {
  const { familyId, tier } = item
  const uid = `dhg-${item.id}`

  if (familyId === 'sandbox') return renderSandbox(tier, uid, isNight)
  if (familyId === 'hammock-tent') return renderHammockTent(tier, uid, isNight)
  if (familyId === 'water-feature') return renderWaterFeature(tier, uid, isNight)
  if (familyId === 'swimming-pool') return renderSwimmingPool(tier, uid, isNight)
  return null
}

function renderSwimmingPool(tier: number, uid: string, isNight: boolean) {
  // T1: 椭圆游泳池 — Clean 2.5D oval swimming pool with sky-blue tiled rim, sparkling water & chrome ladder
  if (tier === 1) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-w1`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9be4ff" />
            <stop offset="100%" stopColor="#4bb6ea" />
          </linearGradient>
        </defs>
        <ellipse cx="80" cy="112" rx="66" ry="30" fill="rgba(54, 96, 128, 0.2)" />
        {/* Outer stone/tile rim */}
        <ellipse cx="80" cy="104" rx="66" ry="30" fill="#f7f4ee" stroke={STROKE} strokeWidth="1.7" />
        {/* Pool water */}
        <ellipse cx="80" cy="104" rx="56" ry="23" fill={`url(#${uid}-w1)`} stroke="#4499c4" strokeWidth="1.5" />
        {/* Gentle water shimmer ripples */}
        <path d="M44,102 Q62,96 78,102 T112,102" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" opacity="0.72" />
        <path d="M56,114 Q74,109 92,114" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
        {/* Stainless steel pool ladder on right */}
        <path d="M116,86 L116,66 Q116,58 124,62 L124,84" fill="none" stroke="#c8d6e2" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M126,90 L126,70 Q126,62 134,66 L134,88" fill="none" stroke="#c8d6e2" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="116" y1="76" x2="126" y2="79" stroke="#eef5fa" strokeWidth="2.2" />
      </g>
    )
  }

  // T2: 双泳圈游泳池 — Oval pool with two cute colorful swim rings (pink flamingo/donut & yellow duck/striped ring)
  if (tier === 2) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-w2`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a3e8ff" />
            <stop offset="100%" stopColor="#4bb8ed" />
          </linearGradient>
        </defs>
        <ellipse cx="80" cy="112" rx="66" ry="30" fill="rgba(54, 96, 128, 0.2)" />
        <ellipse cx="80" cy="104" rx="66" ry="30" fill="#fffaf2" stroke={STROKE} strokeWidth="1.7" />
        <ellipse cx="80" cy="104" rx="56" ry="23" fill={`url(#${uid}-w2)`} stroke="#4499c4" strokeWidth="1.5" />
        <path d="M40,114 Q68,108 98,116" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" opacity="0.68" />
        {/* Swim ring #1 (pink & white striped floatie on left) */}
        <g transform="translate(56, 98)">
          <ellipse cx="0" cy="3" rx="16" ry="9" fill="rgba(34, 88, 122, 0.2)" />
          <ellipse cx="0" cy="0" rx="16" ry="9" fill="#ff8db5" stroke={STROKE} strokeWidth="1.4" />
          <path d="M-12,-4 L-5,-8 M6,-8 L13,-3 M-10,6 L-4,8" stroke="#ffffff" strokeWidth="2.6" strokeLinecap="round" />
          <ellipse cx="0" cy="0" rx="7" ry="3.8" fill="#63c8f2" stroke={STROKE} strokeWidth="1.1" />
        </g>
        {/* Swim ring #2 (sunny yellow duck swim ring on right) */}
        <g transform="translate(102, 108)">
          <ellipse cx="0" cy="3" rx="15" ry="8.5" fill="rgba(34, 88, 122, 0.2)" />
          <ellipse cx="0" cy="0" rx="15" ry="8.5" fill="#ffe059" stroke={STROKE} strokeWidth="1.4" />
          <ellipse cx="0" cy="0" rx="6.5" ry="3.5" fill="#52bce8" stroke={STROKE} strokeWidth="1.1" />
          {/* Little duck head on front of ring */}
          <circle cx="12" cy="-7" r="5" fill="#ffe059" stroke={STROKE} strokeWidth="1.2" />
          <polygon points="16,-7 21,-5.5 16,-4" fill="#f58a38" />
          <circle cx="13.5" cy="-8" r="1" fill="#3a2a1e" />
        </g>
      </g>
    )
  }

  // T3: 椰林泳圈泳池 — Tropical pool with swim rings + curving palm tree & coconuts
  if (tier === 3) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-w3`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9ceaff" />
            <stop offset="100%" stopColor="#3cb2eb" />
          </linearGradient>
        </defs>
        {/* Sandy tropical deck pad */}
        <ellipse cx="80" cy="116" rx="70" ry="30" fill="#f7dfad" stroke="#cba76e" strokeWidth="1.4" />
        {/* Pool */}
        <ellipse cx="84" cy="110" rx="58" ry="25" fill="#fffaf2" stroke={STROKE} strokeWidth="1.6" />
        <ellipse cx="84" cy="110" rx="49" ry="19" fill={`url(#${uid}-w3)`} stroke="#3c98c4" strokeWidth="1.4" />
        {/* Two swim rings */}
        <g transform="translate(68, 108)">
          <ellipse cx="0" cy="0" rx="13" ry="7.2" fill="#ff8db5" stroke={STROKE} strokeWidth="1.3" />
          <ellipse cx="0" cy="0" rx="5.5" ry="3" fill="#5bc5f2" />
        </g>
        <g transform="translate(106, 114)">
          <ellipse cx="0" cy="0" rx="12" ry="6.6" fill="#7be0b8" stroke={STROKE} strokeWidth="1.3" />
          <ellipse cx="0" cy="0" rx="5" ry="2.7" fill="#5bc5f2" />
        </g>
        {/* Curving coconut palm tree on left */}
        <path d="M26,116 Q18,74 42,38" fill="none" stroke="#a67244" strokeWidth="9" strokeLinecap="round" />
        <path d="M26,116 Q18,74 42,38" fill="none" stroke="#6e4726" strokeWidth="1.5" strokeDasharray="4 5" />
        {/* Lush tropical palm fronds */}
        <path d="M42,38 Q16,24 6,42 Q22,40 42,38 Z" fill="#4fa848" stroke="#2d6e28" strokeWidth="1.2" />
        <path d="M42,38 Q26,12 46,10 Q48,24 42,38 Z" fill="#63bd56" stroke="#2d6e28" strokeWidth="1.2" />
        <path d="M42,38 Q68,16 84,30 Q64,34 42,38 Z" fill="#52ae4a" stroke="#2d6e28" strokeWidth="1.2" />
        <path d="M42,38 Q66,38 74,56 Q56,48 42,38 Z" fill="#3f943c" stroke="#2d6e28" strokeWidth="1.2" />
        {/* Coconuts */}
        <circle cx="38" cy="43" r="4.2" fill="#7d4f2a" stroke="#4a2c14" strokeWidth="1" />
        <circle cx="45" cy="44" r="4.2" fill="#8f5c34" stroke="#4a2c14" strokeWidth="1" />
      </g>
    )
  }

  // T4: 海岛度假泳池 — Swim rings + beach lounger chair & sun umbrella + coconut palm tree
  if (tier === 4) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-w4`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9ceeff" />
            <stop offset="100%" stopColor="#35aee8" />
          </linearGradient>
        </defs>
        {/* Warm wooden resort deck */}
        <ellipse cx="80" cy="118" rx="72" ry="30" fill="#f3d7a4" stroke="#c29a5e" strokeWidth="1.5" />
        {/* Pool shifted slightly left-center */}
        <ellipse cx="68" cy="114" rx="52" ry="23" fill="#ffffff" stroke={STROKE} strokeWidth="1.5" />
        <ellipse cx="68" cy="114" rx="44" ry="17.5" fill={`url(#${uid}-w4)`} stroke="#3692c2" strokeWidth="1.3" />
        {/* Flamingo pink floatie & yellow ring */}
        <g transform="translate(56, 112)">
          <ellipse cx="0" cy="0" rx="12" ry="6.5" fill="#ff8ab5" stroke={STROKE} strokeWidth="1.2" />
          <ellipse cx="0" cy="0" rx="5" ry="2.6" fill="#52c2f0" />
        </g>
        <g transform="translate(86, 118)">
          <ellipse cx="0" cy="0" rx="10" ry="5.6" fill="#ffe066" stroke={STROKE} strokeWidth="1.2" />
          <ellipse cx="0" cy="0" rx="4" ry="2.2" fill="#52c2f0" />
        </g>
        {/* Left curving coconut palm tree */}
        <path d="M22,114 Q14,74 36,36" fill="none" stroke="#a67244" strokeWidth="8.5" strokeLinecap="round" />
        <path d="M36,36 Q12,24 4,40 Q20,38 36,36 Z" fill="#4fa848" stroke="#2d6e28" strokeWidth="1.1" />
        <path d="M36,36 Q24,10 44,10 Q44,24 36,36 Z" fill="#68c25a" stroke="#2d6e28" strokeWidth="1.1" />
        <path d="M36,36 Q62,18 76,32 Q58,34 36,36 Z" fill="#52ae4a" stroke="#2d6e28" strokeWidth="1.1" />
        <circle cx="34" cy="41" r="3.8" fill="#7d4f2a" />
        <circle cx="40" cy="42" r="3.8" fill="#8f5c34" />
        {/* Striped beach sun umbrella & lounge chair on right */}
        <line x1="126" y1="108" x2="122" y2="54" stroke="#b88454" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M96,60 Q122,32 148,60 Z" fill="#fffaf4" stroke={STROKE} strokeWidth="1.4" />
        <path d="M108,58 Q122,34 136,58 Z" fill="#ff8db5" />
        {/* Beach lounge chair */}
        <path d="M106,104 L118,90 L144,96 L134,112 Z" fill="#8bd6f7" stroke={STROKE} strokeWidth="1.3" strokeLinejoin="round" />
        <line x1="112" y1="106" x2="110" y2="116" stroke="#b88454" strokeWidth="2.4" />
        <line x1="136" y1="108" x2="138" y2="118" stroke="#b88454" strokeWidth="2.4" />
      </g>
    )
  }

  // T5: 超级豪华泳池 — Grand royal resort infinity pool with waterslide, twin palms, golden lounger, unicorn float & fountain jets
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-w5`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#a8f2ff" />
          <stop offset="55%" stopColor="#4cc4f5" />
          <stop offset="100%" stopColor="#6a9cf7" />
        </linearGradient>
        <linearGradient id={`${uid}-gld5`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff8cc" />
          <stop offset="50%" stopColor="#f4c752" />
          <stop offset="100%" stopColor="#b87e18" />
        </linearGradient>
      </defs>
      {/* Glowing resort aura */}
      <ellipse cx="80" cy="118" rx="74" ry="32" fill="#a8e8ff" opacity={isNight ? 0.42 : 0.22} />
      {/* Marble & gold resort deck */}
      <ellipse cx="80" cy="116" rx="72" ry="30" fill="#fff9f0" stroke={`url(#${uid}-gld5)`} strokeWidth="2.6" />
      {/* Grand turquoise lagoon pool */}
      <ellipse cx="80" cy="114" rx="60" ry="23" fill={`url(#${uid}-w5)`} stroke={`url(#${uid}-gld5)`} strokeWidth="2.2" />
      {/* Curved rainbow resort waterslide on left */}
      <path d="M22,74 Q42,66 56,104" fill="none" stroke="#ff85b3" strokeWidth="10" strokeLinecap="round" />
      <path d="M22,74 Q42,66 56,104" fill="none" stroke="#ffd95a" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="22" y1="74" x2="18" y2="108" stroke={`url(#${uid}-gld5)`} strokeWidth="3.2" />
      {/* Twin tropical palms framing the luxury pool */}
      <path d="M18,108 Q12,68 32,34" fill="none" stroke="#a67244" strokeWidth="7.5" strokeLinecap="round" />
      <path d="M32,34 Q10,22 4,38 Q18,36 32,34 Z M32,34 Q22,10 42,10 Q40,22 32,34 Z M32,34 Q56,18 68,30 Q52,32 32,34 Z" fill="#52b84c" stroke="#2d6e28" strokeWidth="1" />
      <path d="M142,108 Q148,68 128,34" fill="none" stroke="#a67244" strokeWidth="7.5" strokeLinecap="round" />
      <path d="M128,34 Q150,22 156,38 Q142,36 128,34 Z M128,34 Q138,10 118,10 Q120,22 128,34 Z M128,34 Q104,18 92,30 Q108,32 128,34 Z" fill="#52b84c" stroke="#2d6e28" strokeWidth="1" />
      {/* Luxury striped cabana umbrella & golden lounger */}
      <line x1="124" y1="100" x2="122" y2="62" stroke={`url(#${uid}-gld5)`} strokeWidth="3" />
      <path d="M100,66 Q122,42 144,66 Z" fill="#fff4fb" stroke={`url(#${uid}-gld5)`} strokeWidth="1.6" />
      <path d="M110,65 Q122,44 134,65 Z" fill="#c996ff" />
      {/* Unicorn white-and-rainbow floatie in pool */}
      <g transform="translate(86, 114)">
        <ellipse cx="0" cy="0" rx="15" ry="8.5" fill="#ffffff" stroke="#b094e0" strokeWidth="1.4" />
        <ellipse cx="0" cy="0" rx="6.5" ry="3.4" fill="#63ccf7" />
        <circle cx="11" cy="-7" r="4.5" fill="#ffffff" stroke="#b094e0" strokeWidth="1.1" />
        <polygon points="12,-11 16,-17 15,-10" fill="#ffd859" />
      </g>
      {/* Sparkling fountain water jets arching into the pool */}
      <path d="M38,108 Q54,84 68,108" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" opacity="0.88" />
      <path d="M122,108 Q108,84 96,108" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" opacity="0.88" />
    </g>
  )
}

function renderSandbox(tier: number, uid: string, isNight: boolean) {
  // T1: 小沙堆 — Golden sand mound with round pebbles, red toy bucket & yellow shovel
  if (tier === 1) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-snd1`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffebb5" />
            <stop offset="100%" stopColor="#e5be75" />
          </linearGradient>
        </defs>
        <ellipse cx="80" cy="128" rx="60" ry="18" fill="rgba(78,56,36,0.16)" />
        {/* Pebble border */}
        {[28, 46, 66, 94, 114, 132].map((px, i) => (
          <ellipse key={i} cx={px} cy={126 + (i % 2) * 4} rx="9" ry="5.5" fill={i % 2 === 0 ? '#d8cfc4' : '#c6bcb0'} stroke={STROKE} strokeWidth="1.2" />
        ))}
        {/* Soft golden sand mound */}
        <path d="M26,124 Q52,80 80,82 Q108,80 134,124 Q80,136 26,124 Z" fill={`url(#${uid}-snd1)`} stroke={STROKE} strokeWidth="1.5" />
        {/* Red toy bucket */}
        <path d="M46,84 L66,84 L62,106 L50,106 Z" fill="#f2798f" stroke={STROKE} strokeWidth="1.4" />
        <path d="M47,84 Q56,72 65,84" fill="none" stroke="#ffd859" strokeWidth="2.2" />
        {/* Yellow toy shovel */}
        <line x1="94" y1="74" x2="106" y2="104" stroke="#6dbbe8" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M100,100 L114,100 L110,114 Q106,118 102,114 Z" fill="#ffd859" stroke={STROKE} strokeWidth="1.2" />
      </g>
    )
  }

  // T2: 木框沙池 — Classic 2.5D natural-oak square wooden sandbox with corner seats & sandcastle
  if (tier === 2) {
    return (
      <g>
        <ellipse cx="80" cy="134" rx="66" ry="14" fill="rgba(78,54,36,0.16)" />
        {/* 2.5D Wooden box outer frame */}
        <polygon points="18,112 40,74 120,74 142,112 142,126 18,126" fill="#c9915d" stroke={STROKE} strokeWidth="1.6" strokeLinejoin="round" />
        <polygon points="18,112 40,74 120,74 142,112" fill="#e5b884" stroke={STROKE} strokeWidth="1.5" strokeLinejoin="round" />
        {/* Golden sand interior */}
        <polygon points="30,108 46,80 114,80 130,108" fill="#ffe6a8" stroke="#c89e5a" strokeWidth="1.3" />
        {/* Corner seat triangles */}
        <polygon points="18,112 34,112 26,98" fill="#d9a470" stroke={STROKE} strokeWidth="1.2" />
        <polygon points="142,112 126,112 134,98" fill="#d9a470" stroke={STROKE} strokeWidth="1.2" />
        {/* Mini sandcastle */}
        <rect x="64" y="78" width="32" height="22" rx="2" fill="#f5cf84" stroke={STROKE} strokeWidth="1.3" />
        <rect x="70" y="64" width="20" height="16" rx="2" fill="#f7d894" stroke={STROKE} strokeWidth="1.3" />
        <line x1="80" y1="54" x2="80" y2="64" stroke={STROKE} strokeWidth="1.5" />
        <polygon points="80,54 90,58 80,62" fill="#f2798f" />
        {/* Cute pink starfish & bucket */}
        <circle cx="48" cy="100" r="5" fill="#f79ab6" stroke={STROKE} strokeWidth="1" />
        <rect x="104" y="92" width="12" height="12" rx="2" fill="#7fc8f2" stroke={STROKE} strokeWidth="1.1" />
      </g>
    )
  }

  // T3: 遮阳城堡沙池 — Pastel sandbox with pink-and-cream striped scalloped sun canopy & twin-tower sandcastle
  if (tier === 3) {
    return (
      <g>
        <ellipse cx="80" cy="142" rx="66" ry="10" fill="rgba(78,56,42,0.16)" />
        {/* Four painted wooden canopy posts */}
        <rect x="26" y="48" width="6" height="72" fill="#f5e6d8" stroke={STROKE} strokeWidth="1.2" />
        <rect x="128" y="48" width="6" height="72" fill="#f5e6d8" stroke={STROKE} strokeWidth="1.2" />
        {/* Sandbox base */}
        <polygon points="16,122 36,92 124,92 144,122 144,136 16,136" fill="#f4d5df" stroke={STROKE} strokeWidth="1.5" strokeLinejoin="round" />
        <polygon points="28,118 42,96 118,96 132,118" fill="#ffe8b0" stroke="#d4aa62" strokeWidth="1.2" />
        {/* Multi-tower sandcastle inside */}
        <rect x="54" y="96" width="52" height="18" rx="2" fill="#f5cf84" stroke={STROKE} strokeWidth="1.2" />
        <rect x="58" y="82" width="14" height="16" fill="#f7d894" stroke={STROKE} strokeWidth="1.2" />
        <rect x="88" y="82" width="14" height="16" fill="#f7d894" stroke={STROKE} strokeWidth="1.2" />
        <polygon points="56,82 65,70 74,82" fill="#f29cb5" stroke={STROKE} strokeWidth="1.1" />
        <polygon points="86,82 95,70 104,82" fill="#9fd8f5" stroke={STROKE} strokeWidth="1.1" />
        {/* Striped scalloped sun canopy roof */}
        <path d="M16,50 L36,24 L124,24 L144,50 Z" fill="#fffaf4" stroke={STROKE} strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M36,24 L54,24 L46,50 L16,50 Z" fill="#f7a8c2" />
        <path d="M72,24 L90,24 L92,50 L68,50 Z" fill="#f7a8c2" />
        <path d="M108,24 L124,24 L144,50 L114,50 Z" fill="#f7a8c2" />
        {/* Scalloped canopy valance */}
        <path d="M16,50 Q26,58 36,50 Q48,58 60,50 Q72,58 80,50 Q92,58 104,50 Q116,58 128,50 Q136,58 144,50" fill="none" stroke={STROKE} strokeWidth="1.5" />
      </g>
    )
  }

  // T4: 海盗船沙池 — Playful 2.5D wooden pirate-ship sandbox with mast, billowing sail, steering wheel & treasure chest
  if (tier === 4) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-shp4`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d99a62" />
            <stop offset="100%" stopColor="#94582e" />
          </linearGradient>
        </defs>
        <ellipse cx="80" cy="142" rx="68" ry="10" fill="rgba(78,48,26,0.2)" />
        {/* Tall wooden mast & billowing cream sail */}
        <rect x="77" y="18" width="6" height="78" fill="#8f582e" stroke={STROKE} strokeWidth="1.2" />
        <path d="M83,24 Q122,36 116,74 Q94,68 83,74 Z" fill="#fff8ec" stroke={STROKE} strokeWidth="1.4" />
        <path d="M83,46 Q102,48 115,44 M83,60 Q100,62 114,58" stroke="#f28ca8" strokeWidth="2.4" opacity="0.65" />
        {/* Top star flag */}
        <polygon points="83,16 102,21 83,26" fill="#e55a78" stroke={STROKE} strokeWidth="1.1" />
        {/* Pirate ship hull filled with golden sand */}
        <path d="M12,92 L148,88 L134,132 Q80,144 26,132 Z" fill={`url(#${uid}-shp4)`} stroke={STROKE} strokeWidth="1.6" strokeLinejoin="round" />
        <ellipse cx="80" cy="92" rx="60" ry="12" fill="#ffe6a8" stroke="#c89e5a" strokeWidth="1.3" />
        {/* Porthole brass rings on ship side */}
        {[46, 80, 114].map((px) => (
          <circle key={px} cx={px} cy="116" r="6" fill="#8cd2f5" stroke="#eab949" strokeWidth="2.2" />
        ))}
        {/* Wooden steering wheel at stern & mini treasure chest */}
        <circle cx="30" cy="84" r="9" fill="none" stroke="#8f582e" strokeWidth="2.4" />
        <line x1="21" y1="84" x2="39" y2="84" stroke="#8f582e" strokeWidth="1.8" />
        <line x1="30" y1="75" x2="30" y2="93" stroke="#8f582e" strokeWidth="1.8" />
        <rect x="104" y="80" width="18" height="12" rx="2" fill="#d99a38" stroke={STROKE} strokeWidth="1.2" />
        <line x1="104" y1="86" x2="122" y2="86" stroke="#fff3b5" strokeWidth="2" />
      </g>
    )
  }

  // T5: 人鱼水晶沙池 — Iridescent pearl clamshell sandbox with stardust sand, crystal palace spires & pearls
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-shl5`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="35%" stopColor="#ffdbf0" />
          <stop offset="72%" stopColor="#e2d4ff" />
          <stop offset="100%" stopColor="#c9ecff" />
        </linearGradient>
        <linearGradient id={`${uid}-gld5`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff8cc" />
          <stop offset="50%" stopColor="#f4c752" />
          <stop offset="100%" stopColor="#b87e18" />
        </linearGradient>
      </defs>
      <ellipse cx="80" cy="140" rx="68" ry="12" fill="#dfc4ff" opacity={isNight ? 0.45 : 0.25} />
      {/* Giant open pearl clamshell top backdrop */}
      <path
        d="M22,94 C14,48 48,22 80,24 C112,22 146,48 138,94 Z"
        fill={`url(#${uid}-shl5)`}
        stroke={`url(#${uid}-gld5)`}
        strokeWidth="2.6"
      />
      <path d="M54,28 L62,92 M80,25 L80,92 M106,28 L98,92" stroke="#ffffff" strokeWidth="2" opacity="0.72" />
      {/* Lower clamshell sandbox basin */}
      <path
        d="M14,94 C18,130 44,142 80,142 C116,142 142,130 146,94 Q80,108 14,94 Z"
        fill={`url(#${uid}-shl5)`}
        stroke={`url(#${uid}-gld5)`}
        strokeWidth="2.6"
      />
      {/* Sparkling pastel stardust sand */}
      <ellipse cx="80" cy="94" rx="58" ry="13" fill="#fff0cc" stroke="#e5c070" strokeWidth="1.2" />
      {/* Crystal sand-palace spires */}
      <polygon points="62,96 68,54 74,96" fill="#d8f0ff" stroke="#8d72c4" strokeWidth="1.3" />
      <polygon points="74,98 80,44 86,98" fill="#ffe0f4" stroke="#8d72c4" strokeWidth="1.4" />
      <polygon points="86,96 92,58 98,96" fill="#e6d6ff" stroke="#8d72c4" strokeWidth="1.3" />
      {/* Glowing golden pearls & bubbles */}
      <circle cx="44" cy="94" r="6" fill="#fffdf8" stroke={`url(#${uid}-gld5)`} strokeWidth="1.6" />
      <circle cx="116" cy="94" r="5" fill="#fffdf8" stroke={`url(#${uid}-gld5)`} strokeWidth="1.6" />
      <circle cx="46" cy="54" r="4.5" fill="#ffffff" stroke="#a6dbff" strokeWidth="1.1" opacity="0.85" />
      <circle cx="114" cy="50" r="5" fill="#fff7ff" stroke="#dfabff" strokeWidth="1.1" opacity="0.85" />
    </g>
  )
}

function renderHammockTent(tier: number, uid: string, isNight: boolean) {
  // T1: 树间吊床 — Cozy peach-striped canvas hammock strung between two wooden posts
  if (tier === 1) {
    return (
      <g>
        <ellipse cx="80" cy="138" rx="64" ry="8" fill="rgba(78,54,36,0.16)" />
        {/* Wooden posts */}
        <rect x="16" y="42" width="10" height="96" rx="4" fill="#b88454" stroke={STROKE} strokeWidth="1.5" />
        <rect x="134" y="42" width="10" height="96" rx="4" fill="#b88454" stroke={STROKE} strokeWidth="1.5" />
        {/* Ropes */}
        <line x1="26" y1="60" x2="40" y2="74" stroke="#c8a882" strokeWidth="2.4" />
        <line x1="134" y1="60" x2="120" y2="74" stroke="#c8a882" strokeWidth="2.4" />
        {/* Curved hammock canvas */}
        <path
          d="M34,70 Q80,104 126,70 Q114,116 80,118 Q46,116 34,70 Z"
          fill="#fde3d8"
          stroke={STROKE}
          strokeWidth="1.5"
        />
        <path d="M44,86 Q80,110 116,86" fill="none" stroke="#f29cb5" strokeWidth="4" opacity="0.75" />
        <path d="M50,98 Q80,118 110,98" fill="none" stroke="#9ed9be" strokeWidth="3.5" opacity="0.75" />
        {/* Cozy pillow */}
        <ellipse cx="52" cy="78" rx="12" ry="7" transform="rotate(14 52 78)" fill="#fffdf8" stroke={STROKE} strokeWidth="1.2" />
      </g>
    )
  }

  // T2: 蕾丝秋千吊床 — Boho macramé cream woven hammock on curved wooden arch stand with lace fringe & flowers
  if (tier === 2) {
    return (
      <g>
        <ellipse cx="80" cy="142" rx="66" ry="8" fill="rgba(78,56,42,0.16)" />
        {/* Curved wooden hammock stand */}
        <path d="M16,138 Q80,126 144,138" fill="none" stroke="#c8915d" strokeWidth="7" strokeLinecap="round" />
        <path d="M20,136 C12,92 22,58 34,54 M140,136 C148,92 138,58 126,54" fill="none" stroke="#c8915d" strokeWidth="6" strokeLinecap="round" />
        {/* Boho cream macramé hammock body */}
        <path
          d="M32,58 Q80,102 128,58 Q116,108 80,110 Q44,108 32,58 Z"
          fill="#fffaf2"
          stroke={STROKE}
          strokeWidth="1.5"
        />
        {/* Delicate lace fringe hanging underneath */}
        <path
          d="M44,96 Q54,112 64,104 Q74,118 80,108 Q86,118 96,104 Q106,112 116,96"
          fill="none"
          stroke="#f5e6d8"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M44,96 Q54,112 64,104 Q74,118 80,108 Q86,118 96,104 Q106,112 116,96"
          fill="none"
          stroke="#d4b89e"
          strokeWidth="1.3"
        />
        {/* Plush pastel cushions */}
        <circle cx="54" cy="76" r="10" fill="#f7bfd0" stroke={STROKE} strokeWidth="1.2" />
        <circle cx="106" cy="76" r="10" fill="#bce6d8" stroke={STROKE} strokeWidth="1.2" />
        {/* Flower garland on posts */}
        <circle cx="32" cy="54" r="5" fill="#f79ab6" />
        <circle cx="128" cy="54" r="5" fill="#f79ab6" />
      </g>
    )
  }

  // T3: 露营帐篷 — Charming A-frame pastel-mint & cream glamping tent with bunting flags & warm lantern
  if (tier === 3) {
    return (
      <g>
        <ellipse cx="80" cy="142" rx="68" ry="10" fill="rgba(78,56,42,0.16)" />
        {/* Wooden crossing poles at top */}
        <line x1="74" y1="22" x2="86" y2="38" stroke="#b88454" strokeWidth="4" strokeLinecap="round" />
        <line x1="86" y1="22" x2="74" y2="38" stroke="#b88454" strokeWidth="4" strokeLinecap="round" />
        {/* Main tent body */}
        <polygon points="80,28 18,136 142,136" fill="#bce6d8" stroke={STROKE} strokeWidth="1.6" strokeLinejoin="round" />
        {/* Cream outer trim & open tent door */}
        <polygon points="80,54 52,136 108,136" fill="#5e5266" stroke={STROKE} strokeWidth="1.3" />
        {/* Cozy quilt & cushion inside */}
        <ellipse cx="80" cy="130" rx="22" ry="7" fill="#fde3ec" />
        <circle cx="80" cy="122" r="7" fill="#ffe08a" stroke={STROKE} strokeWidth="1.1" />
        {/* Rolled-back cream door flaps */}
        <path d="M80,52 Q64,90 42,136 L54,136 Q70,94 80,58 Z" fill="#fffaf2" stroke={STROKE} strokeWidth="1.3" />
        <path d="M80,52 Q96,90 118,136 L106,136 Q90,94 80,58 Z" fill="#fffaf2" stroke={STROKE} strokeWidth="1.3" />
        {/* Festive bunting flags */}
        <polygon points="56,70 66,66 64,78" fill="#f7a0bc" />
        <polygon points="74,64 86,64 80,75" fill="#ffe082" />
        <polygon points="94,66 104,70 96,78" fill="#9fd8f5" />
        {/* Warm hanging lantern */}
        {isNight && <circle cx="80" cy="86" r="14" fill="#ffe98f" opacity="0.48" />}
        <circle cx="80" cy="86" r="5" fill="#fff6c2" stroke="#c99220" strokeWidth="1.2" />
      </g>
    )
  }

  // T4: 童话花环帐篷 — Princess blush-pink & cream lace pavilion teepee crowned with rose wreath & fairy lights
  if (tier === 4) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-tnt4`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff4f8" />
            <stop offset="100%" stopColor="#f7bfd4" />
          </linearGradient>
        </defs>
        <ellipse cx="80" cy="144" rx="68" ry="10" fill="rgba(110,60,82,0.18)" />
        {/* Bell pavilion tent body */}
        <path
          d="M80,26 Q114,68 142,136 Q80,146 18,136 Q46,68 80,26 Z"
          fill={`url(#${uid}-tnt4)`}
          stroke={STROKE}
          strokeWidth="1.6"
        />
        {/* Scalloped lace upper valance */}
        <path d="M46,72 Q62,84 80,74 Q98,84 114,72" fill="none" stroke="#ffffff" strokeWidth="3.5" strokeDasharray="3 3" strokeLinecap="round" />
        {/* Sheer parted curtain doorway */}
        <path d="M80,68 Q62,102 48,138 L112,138 Q98,102 80,68 Z" fill="#fff9f4" stroke="#d89eb0" strokeWidth="1.3" />
        {/* Plush floor pillows inside */}
        <ellipse cx="70" cy="130" rx="12" ry="6" fill="#ffd98a" stroke={STROKE} strokeWidth="1.1" />
        <ellipse cx="90" cy="130" rx="12" ry="6" fill="#c7e8ff" stroke={STROKE} strokeWidth="1.1" />
        {/* Lush rose flower wreath crown at apex */}
        <ellipse cx="80" cy="36" rx="18" ry="8" fill="#82c97a" stroke={STROKE} strokeWidth="1.2" />
        {[66, 76, 86, 94].map((fx, i) => (
          <circle key={i} cx={fx} cy={35 + (i % 2) * 3} r="5" fill={i % 2 === 0 ? '#f26d95' : '#ffbfd4'} stroke={STROKE} strokeWidth="1" />
        ))}
        {/* Golden crown spire */}
        <polygon points="76,26 80,14 84,26" fill="#eab949" stroke="#8a5e18" strokeWidth="1.1" />
      </g>
    )
  }

  // T5: 星空观景帐篷 — Magical glass & gilded-gold geodesic star-gazing bubble dome tent with starry glow
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-dom5`} cx="38%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
          <stop offset="52%" stopColor="#dceeff" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#d8c2ff" stopOpacity="0.86" />
        </radialGradient>
        <linearGradient id={`${uid}-gld5`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff8cc" />
          <stop offset="50%" stopColor="#f4c752" />
          <stop offset="100%" stopColor="#b87e18" />
        </linearGradient>
      </defs>
      {/* Celestial floor glow */}
      <ellipse cx="80" cy="138" rx="68" ry="12" fill="#d9bfff" opacity={isNight ? 0.48 : 0.25} />
      {/* Round wooden-gold deck base */}
      <ellipse cx="80" cy="134" rx="64" ry="14" fill={`url(#${uid}-gld5)`} stroke="#7d5210" strokeWidth="1.5" />
      {/* Cozy moon bed inside the transparent dome */}
      <ellipse cx="80" cy="126" rx="40" ry="11" fill="#f7c8e0" stroke="#c882a6" strokeWidth="1.3" />
      <circle cx="62" cy="118" r="7" fill="#fff4b8" />
      <circle cx="96" cy="118" r="7" fill="#c2e4ff" />
      {/* Transparent geodesic glass dome */}
      <path
        d="M20,130 A60,64 0 0 1 140,130 Z"
        fill={`url(#${uid}-dom5)`}
        stroke={`url(#${uid}-gld5)`}
        strokeWidth="2.8"
      />
      {/* Geodesic golden frame ribs */}
      <path d="M80,66 L80,134 M50,74 Q64,104 54,132 M110,74 Q96,104 106,132 M28,104 Q80,96 132,104" fill="none" stroke={`url(#${uid}-gld5)`} strokeWidth="1.8" opacity="0.85" />
      {/* Twinkling fairy lights along dome arch */}
      {[42, 62, 80, 98, 118].map((lx, i) => (
        <g key={i}>
          {isNight && <circle cx={lx} cy={80 + Math.abs(i - 2) * 10} r="8" fill="#ffe98f" opacity="0.45" />}
          <circle cx={lx} cy={80 + Math.abs(i - 2) * 10} r="3" fill="#fff9cc" stroke="#d99a1e" strokeWidth="0.9" />
        </g>
      ))}
      {/* Glass sheen highlight */}
      <path d="M40,94 A46,46 0 0 1 74,72" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" opacity="0.72" />
    </g>
  )
}

function renderWaterFeature(tier: number, uid: string, isNight: boolean) {
  // T1: 小鸟浴盆 — Carved cream-stone pedestal birdbath with sky-blue ripples & cute blue songbird
  if (tier === 1) {
    return (
      <g>
        <ellipse cx="80" cy="144" rx="40" ry="8" fill="rgba(78,56,42,0.16)" />
        {/* Stone pedestal column & base */}
        <ellipse cx="80" cy="140" rx="30" ry="7" fill="#e5ddd2" stroke={STROKE} strokeWidth="1.5" />
        <path d="M68,86 Q72,114 62,138 L98,138 Q88,114 92,86 Z" fill="#f0eae0" stroke={STROKE} strokeWidth="1.5" />
        {/* Carved stone bowl */}
        <path d="M36,68 Q80,104 124,68 Z" fill="#e8e0d5" stroke={STROKE} strokeWidth="1.6" />
        <ellipse cx="80" cy="68" rx="44" ry="12" fill="#f7f2eb" stroke={STROKE} strokeWidth="1.5" />
        <ellipse cx="80" cy="68" rx="36" ry="8" fill="#a8e0fa" stroke="#6eb5d9" strokeWidth="1.2" />
        {/* Water ripple */}
        <ellipse cx="76" cy="68" rx="14" ry="3" fill="none" stroke="#ffffff" strokeWidth="1.4" opacity="0.8" />
        {/* Cute little bluebird perched on right rim */}
        <ellipse cx="114" cy="56" rx="9" ry="7" fill="#7bc8f5" stroke={STROKE} strokeWidth="1.3" />
        <circle cx="108" cy="50" r="5" fill="#7bc8f5" stroke={STROKE} strokeWidth="1.3" />
        <polygon points="103,50 98,52 103,53.5" fill="#f5a638" />
        <circle cx="107" cy="49" r="1.1" fill="#3a2c22" />
      </g>
    )
  }

  // T2: 小石水池 — Natural stone-rimmed garden pond with lily pads & two orange koi fish
  if (tier === 2) {
    return (
      <g>
        <ellipse cx="80" cy="108" rx="68" ry="30" fill="rgba(68,54,42,0.15)" />
        {/* Turquoise pond water */}
        <ellipse cx="80" cy="104" rx="58" ry="24" fill="#8ad8f5" stroke="#5da8cc" strokeWidth="1.6" />
        <ellipse cx="80" cy="104" rx="44" ry="16" fill="#a8e6fc" opacity="0.65" />
        {/* Natural smooth river stones around rim */}
        {[
          [24, 102, 13, 8], [38, 86, 12, 7], [64, 78, 14, 7], [96, 78, 13, 7],
          [122, 86, 12, 7], [136, 102, 13, 8], [120, 120, 13, 7], [84, 126, 15, 8], [46, 120, 13, 7]
        ].map(([sx, sy, rx, ry], i) => (
          <ellipse key={i} cx={sx} cy={sy} rx={rx} ry={ry} fill={i % 2 === 0 ? '#cfc7bc' : '#e2dbd2'} stroke={STROKE} strokeWidth="1.3" />
        ))}
        {/* Green lily pads */}
        <ellipse cx="56" cy="98" rx="11" ry="6" fill="#78c468" stroke="#3f7a34" strokeWidth="1.2" />
        <ellipse cx="106" cy="108" rx="10" ry="5.5" fill="#78c468" stroke="#3f7a34" strokeWidth="1.2" />
        {/* Tiny orange koi fish */}
        <ellipse cx="82" cy="102" rx="8" ry="3.5" fill="#ff944d" />
        <polygon points="74,102 68,99 68,105" fill="#ff944d" />
      </g>
    )
  }

  // T3: 花园小喷泉 — Classic European two-tier carved white-marble fountain with arching water streams
  if (tier === 3) {
    return (
      <g>
        <ellipse cx="80" cy="140" rx="64" ry="14" fill="rgba(78,56,42,0.16)" />
        {/* Lower stone pool basin */}
        <path d="M22,114 L26,136 Q80,150 134,136 L138,114 Z" fill="#e6dfd6" stroke={STROKE} strokeWidth="1.5" />
        <ellipse cx="80" cy="114" rx="58" ry="14" fill="#f7f2eb" stroke={STROKE} strokeWidth="1.5" />
        <ellipse cx="80" cy="114" rx="50" ry="10" fill="#9cdcf8" stroke="#6eb5d9" strokeWidth="1.2" />
        {/* Center sculpted pedestal & middle tier basin */}
        <rect x="72" y="54" width="16" height="62" fill="#efe9e0" stroke={STROKE} strokeWidth="1.4" />
        <path d="M48,74 Q80,94 112,74 Z" fill="#e8e0d5" stroke={STROKE} strokeWidth="1.5" />
        <ellipse cx="80" cy="74" rx="32" ry="7.5" fill="#a8e2fc" stroke={STROKE} strokeWidth="1.3" />
        {/* Top finial */}
        <circle cx="80" cy="48" r="8" fill="#f7f2eb" stroke={STROKE} strokeWidth="1.4" />
        {/* Graceful arching water streams */}
        <g fill="none" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" opacity="0.88">
          <path d="M80,40 Q62,34 54,72" />
          <path d="M80,40 Q98,34 106,72" />
          <path d="M54,78 Q42,88 40,112" />
          <path d="M106,78 Q118,88 120,112" />
        </g>
      </g>
    )
  }

  // T4: 莲花池塘 — Storybook lotus pond with arched red-wood footbridge, pink lotus blooms & stone lantern
  if (tier === 4) {
    return (
      <g>
        <ellipse cx="80" cy="114" rx="70" ry="28" fill="#7ecdf0" stroke="#5da8cc" strokeWidth="1.8" />
        <ellipse cx="80" cy="114" rx="56" ry="20" fill="#a3e2fc" opacity="0.65" />
        {/* Arched miniature wooden footbridge */}
        <path d="M22,100 Q80,62 138,100 L132,112 Q80,78 28,112 Z" fill="#d99a62" stroke={STROKE} strokeWidth="1.5" />
        <path d="M24,88 Q80,50 136,88" fill="none" stroke="#c7685c" strokeWidth="3.2" strokeLinecap="round" />
        {[40, 60, 80, 100, 120].map((bx, i) => (
          <line key={i} x1={bx} y1={76 + Math.abs(i - 2) * 5} x2={bx} y2={92 + Math.abs(i - 2) * 5} stroke="#c7685c" strokeWidth="2.2" />
        ))}
        {/* Blooming pink lotus flowers on pads */}
        {[[46, 122], [112, 120]].map(([lx, ly], i) => (
          <g key={i}>
            <ellipse cx={lx} cy={ly + 4} rx="14" ry="6" fill="#72bf62" stroke="#3f7a34" strokeWidth="1.2" />
            <path d={`M${lx - 8},${ly + 2} Q${lx},${ly - 12} ${lx + 8},${ly + 2} Z`} fill="#ff9cc0" stroke={STROKE} strokeWidth="1.1" />
            <path d={`M${lx - 4},${ly + 2} Q${lx},${ly - 15} ${lx + 4},${ly + 2} Z`} fill="#ffd6e6" />
          </g>
        ))}
        {/* Glowing stone garden lantern on left bank */}
        <rect x="18" y="48" width="16" height="26" rx="2" fill="#e5ddd2" stroke={STROKE} strokeWidth="1.2" />
        <polygon points="12,50 26,38 40,50" fill="#cfc7bc" stroke={STROKE} strokeWidth="1.2" />
        <rect x="22" y="54" width="8" height="10" rx="1" fill="#fff4b8" />
        {isNight && <circle cx="26" cy="59" r="14" fill="#ffe699" opacity="0.45" />}
      </g>
    )
  }

  // T5: 魔法音乐喷泉 — Gilded-gold & crystal three-tier musical fountain with rainbow illuminated jets & floating star
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-crys5`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="40%" stopColor="#d8f0ff" />
          <stop offset="100%" stopColor="#f2d6ff" />
        </linearGradient>
        <linearGradient id={`${uid}-gld5`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff8cc" />
          <stop offset="50%" stopColor="#f4c752" />
          <stop offset="100%" stopColor="#b87e18" />
        </linearGradient>
      </defs>
      {/* Celestial mist glow */}
      <ellipse cx="80" cy="108" rx="70" ry="44" fill="#d9c2ff" opacity={isNight ? 0.42 : 0.22} />
      {/* Crystal & gold lower grand pool */}
      <path d="M16,114 L22,138 Q80,152 138,138 L144,114 Z" fill={`url(#${uid}-crys5)`} stroke={`url(#${uid}-gld5)`} strokeWidth="2.6" />
      <ellipse cx="80" cy="114" rx="64" ry="15" fill={`url(#${uid}-crys5)`} stroke={`url(#${uid}-gld5)`} strokeWidth="2.4" />
      <ellipse cx="80" cy="114" rx="54" ry="10.5" fill="#9ce0ff" />
      {/* Gilded central spire & tiered crystal bowls */}
      <rect x="74" y="48" width="12" height="66" fill={`url(#${uid}-gld5)`} stroke="#7d5210" strokeWidth="1.2" />
      <path d="M44,82 Q80,100 116,82 Z" fill={`url(#${uid}-crys5)`} stroke={`url(#${uid}-gld5)`} strokeWidth="2.2" />
      <path d="M58,56 Q80,68 102,56 Z" fill={`url(#${uid}-crys5)`} stroke={`url(#${uid}-gld5)`} strokeWidth="2" />
      {/* Rainbow illuminated arching water jets */}
      <path d="M80,44 Q52,22 36,110" fill="none" stroke="#7fd6ff" strokeWidth="3.2" strokeLinecap="round" opacity="0.88" />
      <path d="M80,44 Q108,22 124,110" fill="none" stroke="#ff9fd0" strokeWidth="3.2" strokeLinecap="round" opacity="0.88" />
      <path d="M80,46 Q60,44 50,82" fill="none" stroke="#ffe484" strokeWidth="2.6" strokeLinecap="round" opacity="0.9" />
      <path d="M80,46 Q100,44 110,82" fill="none" stroke="#c8a8ff" strokeWidth="2.6" strokeLinecap="round" opacity="0.9" />
      {/* Floating golden crystal star at crown */}
      <path d="M80,14 L84,24 L94,28 L84,32 L80,42 L76,32 L66,28 L76,24 Z" fill="#fff8cc" stroke={`url(#${uid}-gld5)`} strokeWidth="1.6" />
    </g>
  )
}
