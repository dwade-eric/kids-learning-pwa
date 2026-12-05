import type { DollhouseItem } from '../catalog'

const STROKE = '#7a5c4a'

/**
 * Dedicated high-craft 2.5D renderer for living room decor & media furniture:
 * - curtain (窗帘 T1–T5)
 * - rug (地毯 T1–T5)
 * - tv-stand (电视柜 T1–T5)
 */
export function renderLivingDecorGraphic(item: DollhouseItem, isNight: boolean) {
  const { familyId, tier } = item
  const uid = `dhl-${item.id}`

  if (familyId === 'curtain') return renderCurtain(tier, uid, isNight)
  if (familyId === 'rug') return renderRug(tier, uid, isNight)
  if (familyId === 'tv-stand') return renderTvStand(tier, uid, isNight)
  return null
}

function renderCurtain(tier: number, uid: string, isNight: boolean) {
  // T1: 白棉布窗帘 — Natural oak rod with wooden rings & airy cream-white cotton drapes
  if (tier === 1) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-ct1`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fffdf9" />
            <stop offset="50%" stopColor="#f5ede3" />
            <stop offset="100%" stopColor="#e6d9ca" />
          </linearGradient>
        </defs>
        {/* Wooden rod & finials */}
        <line x1="16" y1="24" x2="144" y2="24" stroke="#b88454" strokeWidth="5.5" strokeLinecap="round" />
        <circle cx="16" cy="24" r="5" fill="#d9a878" stroke={STROKE} strokeWidth="1.3" />
        <circle cx="144" cy="24" r="5" fill="#d9a878" stroke={STROKE} strokeWidth="1.3" />
        {/* Wooden curtain rings */}
        {[28, 42, 56, 104, 118, 132].map((rx) => (
          <circle key={rx} cx={rx} cy="24" r="3.4" fill="none" stroke={STROKE} strokeWidth="1.4" />
        ))}
        {/* Left & right simple cotton drapes */}
        <path
          d="M24,28 L66,28 Q62,78 52,138 Q36,142 22,136 Z"
          fill={`url(#${uid}-ct1)`}
          stroke={STROKE}
          strokeWidth="1.5"
        />
        <path
          d="M136,28 L94,28 Q98,78 108,138 Q124,142 138,136 Z"
          fill={`url(#${uid}-ct1)`}
          stroke={STROKE}
          strokeWidth="1.5"
        />
        {/* Soft vertical fabric fold lines */}
        <path d="M36,32 L33,134 M50,32 L45,134 M124,32 L127,134 M110,32 L115,134" stroke="#d9cbb9" strokeWidth="1.3" />
      </g>
    )
  }

  // T2: 碎花窗帘 — Pastel wood rod, scalloped valance, floral-print cream drapes & mint ribbon tiebacks
  if (tier === 2) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-ct2`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fff9f5" />
            <stop offset="100%" stopColor="#fde9ef" />
          </linearGradient>
        </defs>
        {/* Rod */}
        <line x1="14" y1="22" x2="146" y2="22" stroke="#cfa07a" strokeWidth="5.5" strokeLinecap="round" />
        <circle cx="14" cy="22" r="5.5" fill="#f7bfd0" stroke={STROKE} strokeWidth="1.3" />
        <circle cx="146" cy="22" r="5.5" fill="#f7bfd0" stroke={STROKE} strokeWidth="1.3" />
        {/* Left & right gathered floral drapes */}
        <path
          d="M22,26 L70,26 Q62,64 46,88 Q58,114 54,140 Q34,144 20,138 Z"
          fill={`url(#${uid}-ct2)`}
          stroke={STROKE}
          strokeWidth="1.5"
        />
        <path
          d="M138,26 L90,26 Q98,64 114,88 Q102,114 106,140 Q126,144 140,138 Z"
          fill={`url(#${uid}-ct2)`}
          stroke={STROKE}
          strokeWidth="1.5"
        />
        {/* Little floral print blossoms */}
        {[
          [34, 52], [48, 64], [32, 112], [44, 126],
          [126, 52], [112, 64], [128, 112], [116, 126]
        ].map(([fx, fy], i) => (
          <g key={i}>
            <circle cx={fx} cy={fy} r="3.6" fill={i % 2 === 0 ? '#f79ab6' : '#9ed9be'} />
            <circle cx={fx} cy={fy} r="1.4" fill="#fff4b8" />
          </g>
        ))}
        {/* Scalloped top valance */}
        <path
          d="M20,24 L140,24 L140,40 Q125,48 110,40 Q95,48 80,40 Q65,48 50,40 Q35,48 20,40 Z"
          fill="#fde3ec"
          stroke={STROKE}
          strokeWidth="1.4"
        />
        {/* Mint ribbon tiebacks */}
        <rect x="20" y="84" width="28" height="8" rx="4" fill="#9ed9be" stroke={STROKE} strokeWidth="1.2" />
        <rect x="112" y="84" width="28" height="8" rx="4" fill="#9ed9be" stroke={STROKE} strokeWidth="1.2" />
      </g>
    )
  }

  // T3: 蕾丝流苏窗帘 — Rose-gold rod, sheer inner voile + rose outer drapes with eyelet lace & pearl tassels
  if (tier === 3) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-rg3`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#fde3d8" />
            <stop offset="50%" stopColor="#dfa293" />
            <stop offset="100%" stopColor="#b07063" />
          </linearGradient>
          <linearGradient id={`${uid}-dr3`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fad0de" />
            <stop offset="100%" stopColor="#e59db4" />
          </linearGradient>
        </defs>
        {/* Sheer white inner voile */}
        <path d="M40,28 L120,28 L116,136 Q80,130 44,136 Z" fill="#ffffff" opacity="0.65" stroke="#e4d6dc" strokeWidth="1.2" />
        {/* Rose-gold rod */}
        <line x1="12" y1="22" x2="148" y2="22" stroke={`url(#${uid}-rg3)`} strokeWidth="5.5" strokeLinecap="round" />
        <polygon points="12,16 18,22 12,28 6,22" fill={`url(#${uid}-rg3)`} stroke={STROKE} strokeWidth="1.2" />
        <polygon points="148,16 154,22 148,28 142,22" fill={`url(#${uid}-rg3)`} stroke={STROKE} strokeWidth="1.2" />
        {/* Layered scalloped lace inner trim */}
        <path
          d="M22,26 L76,26 Q66,68 48,90 Q60,116 56,142 L20,140 Z"
          fill={`url(#${uid}-dr3)`}
          stroke={STROKE}
          strokeWidth="1.5"
        />
        <path
          d="M138,26 L84,26 Q94,68 112,90 Q100,116 104,142 L140,140 Z"
          fill={`url(#${uid}-dr3)`}
          stroke={STROKE}
          strokeWidth="1.5"
        />
        {/* Delicate white lace edging along inner curves */}
        <path d="M74,28 Q64,68 48,90 Q58,116 55,140" fill="none" stroke="#fff8fb" strokeWidth="3.5" strokeDasharray="3 3" strokeLinecap="round" />
        <path d="M86,28 Q96,68 112,90 Q102,116 105,140" fill="none" stroke="#fff8fb" strokeWidth="3.5" strokeDasharray="3 3" strokeLinecap="round" />
        {/* Pearl tassel tiebacks */}
        <path d="M20,88 Q34,94 49,88" fill="none" stroke="#fff6db" strokeWidth="3.2" strokeDasharray="1 4" strokeLinecap="round" />
        <path d="M140,88 Q126,94 111,88" fill="none" stroke="#fff6db" strokeWidth="3.2" strokeDasharray="1 4" strokeLinecap="round" />
        <path d="M47,90 L44,104 L51,104 Z M113,90 L109,104 L116,104 Z" fill="#f7d586" stroke={STROKE} strokeWidth="1" />
      </g>
    )
  }

  // T4: 丝绒宫廷窗帘 — Gilded-gold rod, royal burgundy-rose velvet swag valance with gold fringe & tassels
  if (tier === 4) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-vel4`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e85c8c" />
            <stop offset="55%" stopColor="#b83466" />
            <stop offset="100%" stopColor="#7d1e44" />
          </linearGradient>
          <linearGradient id={`${uid}-gld4`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fff4be" />
            <stop offset="50%" stopColor="#eab949" />
            <stop offset="100%" stopColor="#a8761c" />
          </linearGradient>
        </defs>
        {/* Sheer cream pleated backdrop */}
        <rect x="38" y="30" width="84" height="108" fill="#fffaf4" opacity="0.6" stroke="#ebd8c2" strokeWidth="1.2" />
        {/* Ornate gilded rod */}
        <line x1="12" y1="20" x2="148" y2="20" stroke={`url(#${uid}-gld4)`} strokeWidth="6" strokeLinecap="round" />
        <circle cx="12" cy="20" r="6" fill={`url(#${uid}-gld4)`} stroke="#7d5210" strokeWidth="1.3" />
        <circle cx="148" cy="20" r="6" fill={`url(#${uid}-gld4)`} stroke="#7d5210" strokeWidth="1.3" />
        {/* Heavy pleated velvet side drapes */}
        <path
          d="M18,24 L72,24 Q62,68 44,92 Q58,118 54,144 L16,142 Z"
          fill={`url(#${uid}-vel4)`}
          stroke="#691839"
          strokeWidth="1.5"
        />
        <path
          d="M142,24 L88,24 Q98,68 116,92 Q102,118 106,144 L144,142 Z"
          fill={`url(#${uid}-vel4)`}
          stroke="#691839"
          strokeWidth="1.5"
        />
        {/* Royal triple velvet swag valance with gold fringe */}
        <path
          d="M18,22 Q48,54 80,28 Q112,54 142,22 L142,38 Q112,64 80,42 Q48,64 18,38 Z"
          fill={`url(#${uid}-vel4)`}
          stroke={`url(#${uid}-gld4)`}
          strokeWidth="2.4"
        />
        {/* Center golden royal emblem */}
        <circle cx="80" cy="30" r="6.5" fill={`url(#${uid}-gld4)`} stroke="#7d5210" strokeWidth="1.3" />
        {/* Golden silk cord tiebacks & heavy tassels */}
        <path d="M18,90 Q32,96 46,90 M142,90 Q128,96 114,90" fill="none" stroke={`url(#${uid}-gld4)`} strokeWidth="3.6" strokeLinecap="round" />
        <path d="M45,92 L41,110 L49,110 Z M115,92 L111,110 L119,110 Z" fill={`url(#${uid}-gld4)`} stroke="#7d5210" strokeWidth="1.1" />
      </g>
    )
  }

  // T5: 星河轻纱窗帘 — Gilded crescent-moon rod, iridescent ombre fairy chiffon & glowing starlight strings
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-cel5`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#b5c6ff" />
          <stop offset="48%" stopColor="#dfc2ff" />
          <stop offset="100%" stopColor="#ffd6ee" />
        </linearGradient>
        <linearGradient id={`${uid}-gld5`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff8cc" />
          <stop offset="50%" stopColor="#f4c752" />
          <stop offset="100%" stopColor="#b87e18" />
        </linearGradient>
      </defs>
      {/* Celestial glow */}
      <ellipse cx="80" cy="84" rx="64" ry="58" fill="#e5d4ff" opacity={isNight ? 0.34 : 0.16} />
      {/* Gilded celestial rod with crescent finials */}
      <line x1="14" y1="22" x2="146" y2="22" stroke={`url(#${uid}-gld5)`} strokeWidth="5.5" strokeLinecap="round" />
      <path d="M84,8 A10,10 0 1 0 84,26 A7.5,7.5 0 1 1 84,8 Z" fill={`url(#${uid}-gld5)`} stroke="#8a5e18" strokeWidth="1.2" />
      {/* Sheer starlight center veil */}
      <path d="M42,26 L118,26 L114,136 Q80,126 46,136 Z" fill="#f2f6ff" opacity="0.58" />
      {/* Ombre fairy chiffon side drapes */}
      <path
        d="M18,24 L76,24 Q64,70 46,92 Q60,118 54,144 Q32,146 16,140 Z"
        fill={`url(#${uid}-cel5)`}
        stroke="#8d72c4"
        strokeWidth="1.5"
        opacity="0.92"
      />
      <path
        d="M142,24 L84,24 Q96,70 114,92 Q100,118 106,144 Q128,146 144,140 Z"
        fill={`url(#${uid}-cel5)`}
        stroke="#8d72c4"
        strokeWidth="1.5"
        opacity="0.92"
      />
      {/* Glowing fairy string lights draped across top & hanging down */}
      <path d="M22,28 Q80,58 138,28" fill="none" stroke={`url(#${uid}-gld5)`} strokeWidth="2" />
      {[
        [36, 36], [58, 44], [80, 48], [102, 44], [124, 36],
        [34, 72], [126, 72], [38, 118], [122, 118]
      ].map(([sx, sy], i) => (
        <g key={i}>
          {isNight && <circle cx={sx} cy={sy} r="8" fill="#ffe98f" opacity="0.48" />}
          <circle cx={sx} cy={sy} r="3.2" fill="#fff9cc" stroke="#d99a1e" strokeWidth="0.9" />
        </g>
      ))}
    </g>
  )
}

function renderRug(tier: number, uid: string, isNight: boolean) {
  // T1: 草编地垫 — Warm 2.5D round braided jute/rattan woven mat
  if (tier === 1) {
    return (
      <g>
        <ellipse cx="80" cy="96" rx="64" ry="30" fill="rgba(78,54,36,0.16)" />
        <ellipse cx="80" cy="92" rx="64" ry="30" fill="#e2be8a" stroke={STROKE} strokeWidth="1.6" />
        <ellipse cx="80" cy="92" rx="54" ry="25" fill="none" stroke="#c89a60" strokeWidth="2.4" strokeDasharray="6 4" />
        <ellipse cx="80" cy="92" rx="40" ry="18.5" fill="none" stroke="#fff6e6" strokeWidth="2.2" />
        <ellipse cx="80" cy="92" rx="26" ry="12" fill="none" stroke="#c89a60" strokeWidth="2" strokeDasharray="5 3" />
        <ellipse cx="80" cy="92" rx="12" ry="5.5" fill="#d4a66a" stroke={STROKE} strokeWidth="1.2" />
      </g>
    )
  }

  // T2: 圆点毛绒地毯 — Plush cream-blush rectangular shag rug with pastel polka dots & corner pom-poms
  if (tier === 2) {
    return (
      <g>
        <polygon points="18,120 34,66 126,66 142,120" fill="rgba(78,56,42,0.15)" />
        <polygon points="16,116 34,62 126,62 144,116" fill="#fff7f9" stroke="#d69eb0" strokeWidth="2" strokeLinejoin="round" />
        <polygon points="24,110 39,68 121,68 136,110" fill="#fdecf1" stroke="#f2bfd0" strokeWidth="1.3" />
        {/* Playful pastel polka dots */}
        {[
          [54, 78, '#f7a0bc'], [80, 76, '#ffe082'], [106, 78, '#9fd8f5'],
          [44, 96, '#9ed9be'], [70, 94, '#f7a0bc'], [96, 94, '#ffe082'], [118, 96, '#f7a0bc'],
          [60, 106, '#9fd8f5'], [88, 106, '#9ed9be']
        ].map(([dx, dy, col], i) => (
          <ellipse key={i} cx={dx as number} cy={dy as number} rx="6" ry="3.2" fill={col as string} />
        ))}
        {/* Corner fluffy pom-poms */}
        {[[16, 116], [34, 62], [126, 62], [144, 116]].map(([px, py], i) => (
          <circle key={i} cx={px} cy={py} r="5.5" fill="#f7b7cb" stroke={STROKE} strokeWidth="1.2" />
        ))}
      </g>
    )
  }

  // T3: 波斯花纹地毯 — Vintage terracotta-rose & navy woven Persian carpet with central medallion & fringe
  if (tier === 3) {
    return (
      <g>
        {/* Cream fringe on left & right edges */}
        {[72, 82, 92, 102, 112].map((fy, i) => (
          <g key={i} stroke="#e8dcc8" strokeWidth="2.4" strokeLinecap="round">
            <line x1={26 - i * 3} y1={fy} x2={16 - i * 3} y2={fy} />
            <line x1={134 + i * 3} y1={fy} x2={144 + i * 3} y2={fy} />
          </g>
        ))}
        {/* Carpet outer border */}
        <polygon points="18,118 34,64 126,64 142,118" fill="#c95b6c" stroke={STROKE} strokeWidth="1.6" strokeLinejoin="round" />
        {/* Cream & navy inner ornamental border */}
        <polygon points="27,111 40,70 120,70 133,111" fill="#fff4e6" stroke="#3c4c78" strokeWidth="2.2" />
        <polygon points="34,105 45,75 115,75 126,105" fill="#d9707e" stroke="#f0c869" strokeWidth="1.5" />
        {/* Central diamond Persian medallion */}
        <polygon points="80,77 104,90 80,103 56,90" fill="#3c4c78" stroke="#f5d47a" strokeWidth="1.8" />
        <polygon points="80,82 92,90 80,98 68,90" fill="#fff4e6" stroke="#c95b6c" strokeWidth="1.2" />
        <circle cx="80" cy="90" r="3.5" fill="#f0b842" />
      </g>
    )
  }

  // T4: 彩虹云朵地毯 — Sculpted fluffy cloud rug with pastel rainbow arc & golden star accents
  if (tier === 4) {
    return (
      <g>
        <ellipse cx="80" cy="100" rx="68" ry="28" fill="rgba(120,152,200,0.18)" />
        {/* Fluffy sculpted cloud base */}
        <path
          d="M24,106 C10,102 12,82 28,80 C30,62 56,56 72,66 C84,54 114,58 122,74 C142,74 148,96 134,108 C126,120 100,122 82,116 C64,124 34,120 24,106 Z"
          fill="#ffffff"
          stroke="#9eb8dc"
          strokeWidth="1.8"
        />
        {/* Pastel rainbow arc across the rug */}
        <path d="M36,104 A44,24 0 0 1 124,104" fill="none" stroke="#ff9cb8" strokeWidth="6" strokeLinecap="round" />
        <path d="M44,104 A36,19 0 0 1 116,104" fill="none" stroke="#ffd878" strokeWidth="6" strokeLinecap="round" />
        <path d="M52,104 A28,14 0 0 1 108,104" fill="none" stroke="#9be4c8" strokeWidth="6" strokeLinecap="round" />
        <path d="M60,104 A20,10 0 0 1 100,104" fill="none" stroke="#9fd8ff" strokeWidth="5.5" strokeLinecap="round" />
        {/* Mini cloud puffs at rainbow ends */}
        <circle cx="36" cy="104" r="9" fill="#ffffff" stroke="#b8cee8" strokeWidth="1.3" />
        <circle cx="124" cy="104" r="9" fill="#ffffff" stroke="#b8cee8" strokeWidth="1.3" />
        {/* Golden star accent */}
        <path d="M80,62 L82,67 L87,68 L82,69 L80,74 L78,69 L73,68 L78,67 Z" fill="#ffd859" stroke="#c99220" strokeWidth="0.9" />
      </g>
    )
  }

  // T5: 星辉魔法地毯 — Royal indigo-violet & gold celestial magic carpet with astrolabe moon crest & glowing aura
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-mag5`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4c4296" />
          <stop offset="50%" stopColor="#7c56b8" />
          <stop offset="100%" stopColor="#b062a8" />
        </linearGradient>
        <linearGradient id={`${uid}-gld5`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff8cc" />
          <stop offset="50%" stopColor="#f4c752" />
          <stop offset="100%" stopColor="#b87e18" />
        </linearGradient>
      </defs>
      {/* Floating celestial aura */}
      <ellipse cx="80" cy="102" rx="68" ry="26" fill="#c9a8ff" opacity={isNight ? 0.48 : 0.25} />
      {/* Curved floating magic carpet silhouette */}
      <path
        d="M14,114 Q34,88 32,62 Q80,68 128,62 Q126,88 146,114 Q80,124 14,114 Z"
        fill={`url(#${uid}-mag5)`}
        stroke={`url(#${uid}-gld5)`}
        strokeWidth="2.8"
      />
      {/* Inner embroidered gold border */}
      <path
        d="M26,108 Q40,86 39,69 Q80,74 121,69 Q120,86 134,108 Q80,116 26,108 Z"
        fill="none"
        stroke="#fff3b8"
        strokeWidth="1.6"
        strokeDasharray="4 3"
      />
      {/* Central golden astrolabe ring & crescent moon */}
      <ellipse cx="80" cy="91" rx="22" ry="12" fill="none" stroke={`url(#${uid}-gld5)`} strokeWidth="2.2" />
      <path d="M84,83 A9,9 0 1 0 84,99 A6.8,6.8 0 1 1 84,83 Z" fill="#fff6bd" />
      {/* Corner golden tassels */}
      {[[14, 114], [32, 62], [128, 62], [146, 114]].map(([tx, ty], i) => (
        <circle key={i} cx={tx} cy={ty} r="4.5" fill={`url(#${uid}-gld5)`} stroke="#7d5210" strokeWidth="1.1" />
      ))}
    </g>
  )
}

function renderTvStand(tier: number, uid: string, isNight: boolean) {
  // T1: 木箱电视柜 — Rustic natural-oak wooden crate stand + retro boxy mini TV with rabbit-ear antennas
  if (tier === 1) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-wd1`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e5be92" />
            <stop offset="100%" stopColor="#b88454" />
          </linearGradient>
        </defs>
        <ellipse cx="80" cy="144" rx="64" ry="8" fill="rgba(78,54,36,0.16)" />
        {/* Wooden crate stand */}
        <rect x="20" y="92" width="120" height="44" rx="4" fill={`url(#${uid}-wd1)`} stroke={STROKE} strokeWidth="1.6" />
        {/* Open cubbies with books & tiny plant */}
        <rect x="28" y="100" width="48" height="28" rx="3" fill="#a87246" stroke={STROKE} strokeWidth="1.2" />
        <rect x="84" y="100" width="48" height="28" rx="3" fill="#a87246" stroke={STROKE} strokeWidth="1.2" />
        <rect x="33" y="108" width="8" height="19" rx="1" fill="#f7b7cb" stroke={STROKE} strokeWidth="0.9" />
        <rect x="42" y="111" width="8" height="16" rx="1" fill="#9ed9be" stroke={STROKE} strokeWidth="0.9" />
        <rect x="51" y="106" width="8" height="21" rx="1" fill="#ffe08a" stroke={STROKE} strokeWidth="0.9" />
        {/* Short feet */}
        <rect x="26" y="136" width="8" height="8" rx="2" fill="#9a6539" stroke={STROKE} strokeWidth="1.2" />
        <rect x="126" y="136" width="8" height="8" rx="2" fill="#9a6539" stroke={STROKE} strokeWidth="1.2" />
        {/* Cute retro boxy mini TV with antennas */}
        <line x1="74" y1="42" x2="60" y2="24" stroke="#8a7c70" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="86" y1="42" x2="100" y2="24" stroke="#8a7c70" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="60" cy="24" r="2.6" fill="#d9a878" />
        <circle cx="100" cy="24" r="2.6" fill="#d9a878" />
        <rect x="46" y="42" width="68" height="50" rx="8" fill="#d49e6a" stroke={STROKE} strokeWidth="1.6" />
        <rect x="53" y="49" width="42" height="36" rx="5" fill={isNight ? '#a8e6ff' : '#d5eefc'} stroke={STROKE} strokeWidth="1.3" />
        <circle cx="104" cy="58" r="4" fill="#fff4e2" stroke={STROKE} strokeWidth="1.1" />
        <circle cx="104" cy="70" r="4" fill="#fff4e2" stroke={STROKE} strokeWidth="1.1" />
      </g>
    )
  }

  // T2: 白色电视柜 — Nordic cream-white slatted console, oak tapered legs & slim modern flat-screen TV
  if (tier === 2) {
    return (
      <g>
        <ellipse cx="80" cy="144" rx="68" ry="8" fill="rgba(78,56,42,0.16)" />
        {/* Oak tapered legs */}
        <path d="M26,130 L22,144 L29,144 L33,130 Z" fill="#c68f5d" stroke={STROKE} strokeWidth="1.2" />
        <path d="M134,130 L138,144 L131,144 L127,130 Z" fill="#c68f5d" stroke={STROKE} strokeWidth="1.2" />
        {/* Cream-white low media console */}
        <rect x="16" y="96" width="128" height="36" rx="6" fill="#fffdf9" stroke={STROKE} strokeWidth="1.6" />
        <rect x="16" y="94" width="128" height="7" rx="3" fill="#e5be92" stroke={STROKE} strokeWidth="1.3" />
        {/* Slatted side doors & center shelf */}
        <rect x="22" y="105" width="34" height="22" rx="3" fill="#f7efe4" stroke="#d4c0ab" strokeWidth="1.2" />
        <rect x="104" y="105" width="34" height="22" rx="3" fill="#f7efe4" stroke="#d4c0ab" strokeWidth="1.2" />
        <rect x="62" y="106" width="36" height="10" rx="2" fill="#e8dfd4" />
        <circle cx="51" cy="116" r="2.4" fill="#d9a85c" />
        <circle cx="109" cy="116" r="2.4" fill="#d9a85c" />
        {/* Slim flat-screen TV */}
        <rect x="74" y="84" width="12" height="10" fill="#5b6978" />
        <rect x="64" y="91" width="32" height="4" rx="2" fill="#5b6978" />
        <rect x="34" y="34" width="92" height="52" rx="5" fill="#3a4654" stroke={STROKE} strokeWidth="1.5" />
        <rect x="39" y="39" width="82" height="42" rx="2" fill="#b7e4fc" />
        {/* Cute meadow landscape on TV screen */}
        <path d="M39,70 Q66,58 92,70 T121,68 L121,81 L39,81 Z" fill="#8fd488" />
        <circle cx="106" cy="49" r="5" fill="#ffe27a" />
        {/* Little potted plant on right */}
        <rect x="128" y="82" width="10" height="12" rx="2" fill="#f7b7cb" stroke={STROKE} strokeWidth="1" />
        <circle cx="133" cy="78" r="6" fill="#7ec97a" stroke={STROKE} strokeWidth="1" />
      </g>
    )
  }

  // T3: 复古电视墙 — French walnut & cream entertainment wall with arched side shelves & framed TV
  if (tier === 3) {
    return (
      <g>
        <ellipse cx="80" cy="146" rx="70" ry="8" fill="rgba(86,58,44,0.18)" />
        {/* Full entertainment wall backing */}
        <rect x="14" y="22" width="132" height="118" rx="8" fill="#fff8f0" stroke={STROKE} strokeWidth="1.6" />
        <rect x="10" y="18" width="140" height="8" rx="4" fill="#cfa078" stroke={STROKE} strokeWidth="1.4" />
        {/* Left & right arched display shelves */}
        <path d="M20,94 L20,38 Q31,28 42,38 L42,94 Z" fill="#f5e6d8" stroke="#c8a88e" strokeWidth="1.3" />
        <path d="M118,94 L118,38 Q129,28 140,38 L140,94 Z" fill="#f5e6d8" stroke="#c8a88e" strokeWidth="1.3" />
        <line x1="20" y1="62" x2="42" y2="62" stroke="#cfa078" strokeWidth="2.4" />
        <line x1="118" y1="62" x2="140" y2="62" stroke="#cfa078" strokeWidth="2.4" />
        {/* Mini decor on shelves */}
        <circle cx="31" cy="54" r="5" fill="#9ed9be" />
        <rect x="25" y="74" width="12" height="16" rx="2" fill="#f7a0bc" />
        <circle cx="129" cy="54" r="5" fill="#ffe08a" />
        <rect x="123" y="76" width="12" height="14" rx="2" fill="#9fd8f5" />
        {/* Framed smart TV in center */}
        <rect x="46" y="38" width="68" height="46" rx="4" fill="#c99564" stroke={STROKE} strokeWidth="1.5" />
        <rect x="50" y="42" width="60" height="38" rx="2" fill="#d9efff" />
        <path d="M50,68 Q75,54 110,66 L110,80 L50,80 Z" fill="#f7a8c2" opacity="0.65" />
        {/* Lower carved 3-drawer console */}
        <rect x="14" y="96" width="132" height="44" rx="4" fill="#d9a878" stroke={STROKE} strokeWidth="1.5" />
        {[24, 62, 100].map((dx) => (
          <g key={dx}>
            <rect x={dx} y="104" width="34" height="28" rx="3" fill="#fff7ee" stroke="#b8885c" strokeWidth="1.2" />
            <circle cx={dx + 17} cy="118" r="2.6" fill="#d9a242" />
          </g>
        ))}
      </g>
    )
  }

  // T4: 大理石壁炉影院 — Gold-veined white marble media wall + built-in glowing fireplace + gold-framed cinema TV
  if (tier === 4) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-mb4`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="55%" stopColor="#f7f2eb" />
            <stop offset="100%" stopColor="#e5dacb" />
          </linearGradient>
          <linearGradient id={`${uid}-gld4`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fff4be" />
            <stop offset="55%" stopColor="#e6b64c" />
            <stop offset="100%" stopColor="#a8761c" />
          </linearGradient>
        </defs>
        <ellipse cx="80" cy="146" rx="70" ry="8" fill="rgba(110,76,24,0.2)" />
        {/* Tall marble feature wall */}
        <rect x="14" y="20" width="132" height="122" rx="8" fill={`url(#${uid}-mb4)`} stroke={`url(#${uid}-gld4)`} strokeWidth="2.4" />
        <path d="M22,34 Q42,46 58,36 M114,52 Q128,44 140,56" fill="none" stroke="#e2c992" strokeWidth="1.3" opacity="0.7" />
        {/* Twin warm wall sconces */}
        {[26, 134].map((sx, i) => (
          <g key={i}>
            {isNight && <circle cx={sx} cy="54" r="14" fill="#ffe699" opacity="0.45" />}
            <rect x={sx - 3} y="46" width="6" height="16" rx="3" fill="#fff7d6" stroke={`url(#${uid}-gld4)`} strokeWidth="1.4" />
          </g>
        ))}
        {/* Ultra-wide gold-framed cinema TV */}
        <rect x="38" y="30" width="84" height="50" rx="5" fill="#2a3545" stroke={`url(#${uid}-gld4)`} strokeWidth="2.4" />
        <rect x="42" y="34" width="76" height="42" rx="2" fill="#6398d9" />
        <ellipse cx="80" cy="64" rx="24" ry="8" fill="#ffd98a" opacity="0.55" />
        {/* Floating marble mantel shelf */}
        <rect x="10" y="92" width="140" height="8" rx="4" fill="#ffffff" stroke={`url(#${uid}-gld4)`} strokeWidth="1.8" />
        {/* Built-in glowing electric fireplace */}
        <rect x="44" y="106" width="72" height="28" rx="5" fill="#2e242a" stroke={`url(#${uid}-gld4)`} strokeWidth="2" />
        <path d="M62,132 Q68,112 76,124 Q80,108 86,124 Q94,114 98,132 Z" fill="#ff9442" />
        <path d="M70,132 Q80,116 90,132 Z" fill="#ffe478" />
      </g>
    )
  }

  // T5: 星空投影影院 — Enchanted crystal & gold royal theater stage with holographic galaxy screen & star speakers
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-gal5`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2e2870" />
          <stop offset="50%" stopColor="#6a46a8" />
          <stop offset="100%" stopColor="#c95ea6" />
        </linearGradient>
        <linearGradient id={`${uid}-crys5`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="45%" stopColor="#d9f0ff" />
          <stop offset="100%" stopColor="#f2d6ff" />
        </linearGradient>
        <linearGradient id={`${uid}-gld5`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff8cc" />
          <stop offset="50%" stopColor="#f4c752" />
          <stop offset="100%" stopColor="#b87e18" />
        </linearGradient>
      </defs>
      {/* Celestial stage aura */}
      <ellipse cx="80" cy="86" rx="72" ry="60" fill="#dfc4ff" opacity={isNight ? 0.36 : 0.2} />
      {/* Floating holographic galaxy cinema screen */}
      <rect x="28" y="24" width="104" height="62" rx="10" fill={`url(#${uid}-gal5)`} stroke={`url(#${uid}-gld5)`} strokeWidth="2.8" />
      {/* Shimmering Saturn planet & constellation on screen */}
      <circle cx="80" cy="55" r="14" fill="#ffb8e0" opacity="0.85" />
      <ellipse cx="80" cy="55" rx="28" ry="6" fill="none" stroke="#fff4b8" strokeWidth="2.2" transform="rotate(-14 80 55)" />
      <path d="M46,40 L48,44 L52,45 L48,46 L46,50 L44,46 L40,45 L44,44 Z" fill="#fff9cc" />
      <path d="M114,36 L116,40 L120,41 L116,42 L114,46 L112,42 L108,41 L112,40 Z" fill="#ffffff" />
      {/* Twin crystal tower speakers on left & right */}
      <rect x="12" y="44" width="14" height="84" rx="6" fill={`url(#${uid}-crys5)`} stroke={`url(#${uid}-gld5)`} strokeWidth="1.8" />
      <rect x="134" y="44" width="14" height="84" rx="6" fill={`url(#${uid}-crys5)`} stroke={`url(#${uid}-gld5)`} strokeWidth="1.8" />
      <circle cx="19" cy="64" r="4" fill="#a8e4ff" />
      <circle cx="19" cy="82" r="4" fill="#f7a8d4" />
      <circle cx="141" cy="64" r="4" fill="#a8e4ff" />
      <circle cx="141" cy="82" r="4" fill="#f7a8d4" />
      {/* Gilded crystal floating console with glowing star projector orb */}
      <path d="M24,104 L136,104 L130,136 Q80,144 30,136 Z" fill={`url(#${uid}-crys5)`} stroke={`url(#${uid}-gld5)`} strokeWidth="2.4" />
      <circle cx="80" cy="98" r="8" fill="#a8e8ff" stroke={`url(#${uid}-gld5)`} strokeWidth="1.8" />
      {/* Projection light beams up to screen */}
      <polygon points="74,94 86,94 114,86 46,86" fill="#fff4c4" opacity="0.4" />
    </g>
  )
}
