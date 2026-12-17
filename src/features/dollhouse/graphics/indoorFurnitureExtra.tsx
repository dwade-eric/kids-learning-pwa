import type { DollhouseItem } from '../catalog'

const STROKE = '#785745'

/**
 * Dedicated high-craft 2.5D illustrated renderer for indoor furniture & wall decor:
 * - coffee-table (茶几 T1–T5)
 * - photo-wall   (相框 T1–T5)
 * - wardrobe     (衣柜 T1–T5)
 * All T3–T5 animations run smoothly in both shop previews and placed indoor rooms.
 */
export function renderIndoorFurnitureExtraGraphic(item: DollhouseItem, isNight: boolean) {
  const { familyId, tier } = item
  const uid = `dhfe-${item.id}`

  if (familyId === 'coffee-table') return renderCoffeeTable(tier, uid, isNight)
  if (familyId === 'photo-wall') return renderPhotoFrame(tier, uid, isNight)
  if (familyId === 'wardrobe') return renderWardrobe(tier, uid, isNight)
  return null
}

/* ========================================================================== *
 *  ① 茶几 (coffee-table T1–T5)
 * ========================================================================== */
function renderCoffeeTable(tier: number, uid: string, isNight: boolean) {
  // T1: 原木小圆桌 — Minimal light-oak round table + 3 angled wooden legs + pastel blue teacup
  if (tier === 1) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-oak`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f7e2c4" />
            <stop offset="60%" stopColor="#e2bc8e" />
            <stop offset="100%" stopColor="#c99b68" />
          </linearGradient>
        </defs>
        <ellipse cx="80" cy="134" rx="44" ry="11" fill="rgba(74, 52, 34, 0.16)" />
        {/* 3 tapered splayed wooden legs */}
        <path d="M56,96 L46,133 L52,134 L63,97 Z" fill="#c79563" stroke={STROKE} strokeWidth="1.4" />
        <path d="M104,96 L114,133 L108,134 L97,97 Z" fill="#ba8654" stroke={STROKE} strokeWidth="1.4" />
        <path d="M77,98 L76,128 L84,128 L83,98 Z" fill="#b07c4a" stroke={STROKE} strokeWidth="1.4" />
        {/* Table rim depth */}
        <path d="M36,88 L36,95 A44,17 0 0,0 124,95 L124,88 Z" fill="#c49260" stroke={STROKE} strokeWidth="1.5" />
        {/* Round oak tabletop */}
        <ellipse cx="80" cy="88" rx="44" ry="17" fill={`url(#${uid}-oak)`} stroke={STROKE} strokeWidth="1.6" />
        <path d="M50,86 Q80,80 110,87" fill="none" stroke="#c99a69" strokeWidth="1" opacity="0.5" />
        <path d="M58,94 Q82,90 102,94" fill="none" stroke="#c99a69" strokeWidth="0.9" opacity="0.45" />
        {/* Cute ceramic blue teacup on coaster */}
        <ellipse cx="88" cy="88" rx="10" ry="4" fill="#fff6eb" stroke={STROKE} strokeWidth="1.1" />
        <path d="M81,86 L82,76 L94,76 L95,86 Q88,90 81,86 Z" fill="#9ed8f5" stroke={STROKE} strokeWidth="1.3" />
        <path d="M94,78 C99,78 99,84 94,84" fill="none" stroke="#78b8db" strokeWidth="2.2" strokeLinecap="round" />
        <ellipse cx="88" cy="76" rx="6" ry="2.2" fill="#d9f1ff" stroke={STROKE} strokeWidth="1" />
      </g>
    )
  }

  // T2: 暖木双层茶几 — Rounded walnut rectangular table + lower rattan shelf + vase & cookie plate
  if (tier === 2) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-walnut`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e8ba8a" />
            <stop offset="100%" stopColor="#b87e4b" />
          </linearGradient>
        </defs>
        <ellipse cx="80" cy="136" rx="58" ry="12" fill="rgba(74, 52, 34, 0.18)" />
        {/* Back & front legs */}
        <rect x="34" y="92" width="7" height="42" rx="3" fill="#a87042" stroke={STROKE} strokeWidth="1.3" />
        <rect x="119" y="92" width="7" height="42" rx="3" fill="#9c6438" stroke={STROKE} strokeWidth="1.3" />
        {/* Lower rattan storage shelf */}
        <rect x="39" y="112" width="82" height="9" rx="4" fill="#e6c495" stroke={STROKE} strokeWidth="1.4" />
        <line x1="48" y1="116.5" x2="112" y2="116.5" stroke="#b88d58" strokeWidth="1.3" strokeDasharray="4 4" />
        {/* Main rounded rectangular tabletop */}
        <rect x="26" y="84" width="108" height="14" rx="7" fill="#a36c3e" stroke={STROKE} strokeWidth="1.5" />
        <rect x="26" y="76" width="108" height="14" rx="7" fill={`url(#${uid}-walnut)`} stroke={STROKE} strokeWidth="1.6" />
        <line x1="40" y1="81" x2="118" y2="81" stroke="#fae0be" strokeWidth="1.6" strokeLinecap="round" opacity="0.65" />
        {/* Little ceramic flower vase on left */}
        <path d="M52,80 C47,74 49,64 54,60 L58,60 C63,64 65,74 60,80 Z" fill="#fff5ea" stroke={STROKE} strokeWidth="1.3" />
        <line x1="56" y1="60" x2="53" y2="50" stroke="#5aa352" strokeWidth="1.8" />
        <line x1="56" y1="60" x2="60" y2="51" stroke="#5aa352" strokeWidth="1.8" />
        <circle cx="52" cy="49" r="4.2" fill="#ff9eb8" stroke="#c75676" strokeWidth="1" />
        <circle cx="61" cy="50" r="3.8" fill="#ffe066" stroke="#c9951a" strokeWidth="1" />
        {/* Cookie plate on right */}
        <ellipse cx="98" cy="80" rx="16" ry="5" fill="#ffffff" stroke={STROKE} strokeWidth="1.2" />
        <circle cx="93" cy="78" r="4.2" fill="#e3a862" stroke="#99642c" strokeWidth="1" />
        <circle cx="103" cy="78.5" r="4.2" fill="#d99a52" stroke="#99642c" strokeWidth="1" />
        <circle cx="98" cy="75.5" r="4" fill="#ebb26c" stroke="#99642c" strokeWidth="1" />
      </g>
    )
  }

  // T3: 轻奢玻璃茶几 — Tempered curved glass top with specular reflection + champagne gold frame + art books
  if (tier === 3) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-glass`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#e8f9ff" stopOpacity="0.92" />
            <stop offset="48%" stopColor="#bce8fa" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#8ed3f2" stopOpacity="0.86" />
          </linearGradient>
          <linearGradient id={`${uid}-gold`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#c99636" />
            <stop offset="50%" stopColor="#ffe794" />
            <stop offset="100%" stopColor="#b88428" />
          </linearGradient>
        </defs>
        <ellipse cx="80" cy="136" rx="60" ry="12" fill="rgba(54, 88, 114, 0.18)" />
        {/* Lower white marble tray */}
        <ellipse cx="80" cy="120" rx="46" ry="12" fill="#f7f4f0" stroke="#c4b8aa" strokeWidth="1.5" />
        {/* Stacked art books on lower shelf */}
        <rect x="52" y="110" width="32" height="7" rx="2" fill="#f29cb6" stroke={STROKE} strokeWidth="1.1" />
        <rect x="56" y="104" width="26" height="6.5" rx="2" fill="#8cc4f0" stroke={STROKE} strokeWidth="1.1" />
        {/* Champagne gold geometric legs */}
        <path d="M36,88 L42,131 M124,88 L118,131 M58,98 L58,128 M102,98 L102,128" stroke={`url(#${uid}-gold)`} strokeWidth="3.2" strokeLinecap="round" />
        <ellipse cx="80" cy="131" rx="42" ry="7" fill="none" stroke={`url(#${uid}-gold)`} strokeWidth="2.6" />
        {/* Curved tempered glass tabletop */}
        <ellipse cx="80" cy="86" rx="56" ry="19" fill={`url(#${uid}-glass)`} stroke={`url(#${uid}-gold)`} strokeWidth="2.4" />
        {/* Glass diagonal reflection streaks */}
        <path d="M44,82 L68,72 M64,96 L98,78" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.62" className="xmas-tinsel-shimmer" />
        {/* Minimalist glass tulip bowl */}
        <ellipse cx="96" cy="83" rx="11" ry="4.5" fill="#fff5fa" stroke="#c99636" strokeWidth="1.2" />
        <circle cx="92" cy="79" r="3.5" fill="#ff85a8" />
        <circle cx="100" cy="79" r="3.5" fill="#ffd966" />
        <circle cx="96" cy="76" r="3.5" fill="#fff0f5" />
      </g>
    )
  }

  // T4: 大理石云朵茶几 — Cloud-shaped nested white-gold marble dual tables + rose teapot & flickering candle
  if (tier === 4) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-marble`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="60%" stopColor="#f7f2ec" />
            <stop offset="100%" stopColor="#e8dfd5" />
          </linearGradient>
          <linearGradient id={`${uid}-gold4`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#bd8220" />
            <stop offset="50%" stopColor="#ffea99" />
            <stop offset="100%" stopColor="#b07618" />
          </linearGradient>
        </defs>
        <ellipse cx="80" cy="137" rx="64" ry="13" fill="rgba(78, 56, 40, 0.18)" />
        {/* Smaller nested secondary round marble table on right */}
        <path d="M98,108 L98,132 M122,108 L122,132" stroke={`url(#${uid}-gold4)`} strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="110" cy="108" rx="24" ry="10" fill={`url(#${uid}-marble)`} stroke={`url(#${uid}-gold4)`} strokeWidth="2.2" />
        {/* Main cloud-shaped marble coffee table */}
        <path d="M36,96 L36,131 M66,102 L66,133 M94,96 L94,131" stroke={`url(#${uid}-gold4)`} strokeWidth="3.4" strokeLinecap="round" />
        <path d="M34,131 Q66,137 96,131" fill="none" stroke={`url(#${uid}-gold4)`} strokeWidth="2.6" strokeLinecap="round" />
        {/* Cloud silhouette tabletop */}
        <path
          d="M28,90 C22,78 36,68 50,72 C58,64 78,64 86,72 C102,68 112,80 104,92 C98,100 84,100 72,98 C56,104 34,100 28,90 Z"
          fill={`url(#${uid}-marble)`}
          stroke={`url(#${uid}-gold4)`}
          strokeWidth="2.4"
        />
        {/* Delicate gold marble veins */}
        <path d="M38,84 Q56,78 72,88 M76,78 Q88,84 96,80" fill="none" stroke="#e0c28b" strokeWidth="1.2" opacity="0.7" />
        {/* Rose-pink porcelain teapot & cup */}
        <g transform="translate(56, 76)">
          <ellipse cx="0" cy="4" rx="10" ry="7.5" fill="#ff9eb8" stroke="#b54868" strokeWidth="1.3" />
          <path d="M-10,2 C-15,0 -15,7 -9,6" fill="none" stroke="#ffd466" strokeWidth="2.2" />
          <path d="M10,2 C15,1 16,6 10,6" fill="none" stroke="#ff9eb8" strokeWidth="2.2" />
          <circle cx="0" cy="-4.5" r="2.6" fill="#ffd466" stroke="#b54868" strokeWidth="1" />
        </g>
        {/* Scented candle with softly flickering flame on secondary table */}
        <g transform="translate(110, 102)">
          <rect x="-5.5" y="-12" width="11" height="13" rx="2.5" fill="#fff5e6" stroke="#d4a056" strokeWidth="1.2" />
          <g className="xmas-light-a">
            <circle cx="0" cy="-16" r={isNight ? 8 : 5.5} fill="#ffe47a" opacity="0.55" />
            <path d="M0,-21 C3,-17 3,-13 0,-13 C-3,-13 -3,-17 0,-21 Z" fill="#ffb838" />
            <circle cx="0" cy="-15.5" r="1.4" fill="#fffce0" />
          </g>
        </g>
      </g>
    )
  }

  // T5: 水晶花瓣皇家茶几 — Sculpted gold petal double-tier table + crystal prism pedestal + 3-tier afternoon tea stand + glowing crystal vase
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-gold5`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff4b0" />
          <stop offset="48%" stopColor="#f5c23b" />
          <stop offset="100%" stopColor="#b07312" />
        </linearGradient>
        <linearGradient id={`${uid}-cry5`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#bfeaff" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#e8b8ff" stopOpacity="0.88" />
        </linearGradient>
        <radialGradient id={`${uid}-aura5`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff2b0" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#b8e8ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="80" cy="96" rx="64" ry="44" fill={`url(#${uid}-aura5)`} className="xmas-halo-pulse" />
      <ellipse cx="80" cy="138" rx="62" ry="13" fill="rgba(88, 58, 96, 0.2)" />
      {/* Crystal prism pedestal & gold ring base */}
      <ellipse cx="80" cy="134" rx="44" ry="9" fill={`url(#${uid}-gold5)`} stroke="#8c580e" strokeWidth="1.5" />
      <polygon points="62,102 98,102 90,132 70,132" fill={`url(#${uid}-cry5)`} stroke="#7ebce8" strokeWidth="1.5" />
      <line x1="80" y1="102" x2="80" y2="132" stroke="#ffffff" strokeWidth="2.2" opacity="0.8" />
      {/* Scalloped petal gold-rimmed crystal tabletop */}
      <path
        d="M22,88 C18,74 36,64 56,68 C68,60 92,60 104,68 C124,64 142,74 138,88 C134,100 112,106 96,102 C86,108 74,108 64,102 C48,106 26,100 22,88 Z"
        fill={`url(#${uid}-cry5)`}
        stroke={`url(#${uid}-gold5)`}
        strokeWidth="3"
      />
      {/* 3-tier golden afternoon tea dessert stand on left */}
      <g transform="translate(56, 80)">
        <line x1="0" y1="-34" x2="0" y2="2" stroke="#d99a1e" strokeWidth="2.4" />
        <circle cx="0" cy="-36" r="3" fill="none" stroke="#d99a1e" strokeWidth="1.6" />
        <ellipse cx="0" cy="-4" rx="17" ry="4.5" fill="#fffaf2" stroke="#d99a1e" strokeWidth="1.3" />
        <ellipse cx="0" cy="-16" rx="13" ry="3.8" fill="#fffaf2" stroke="#d99a1e" strokeWidth="1.2" />
        <ellipse cx="0" cy="-27" rx="9" ry="3" fill="#fffaf2" stroke="#d99a1e" strokeWidth="1.2" />
        {/* Tiny macarons & cupcakes */}
        <circle cx="-8" cy="-7" r="3" fill="#ff85a8" />
        <circle cx="0" cy="-7" r="3" fill="#ffe066" />
        <circle cx="8" cy="-7" r="3" fill="#82e0b8" />
        <circle cx="-5" cy="-19" r="2.7" fill="#c794ff" />
        <circle cx="5" cy="-19" r="2.7" fill="#ff94b8" />
        <circle cx="0" cy="-30" r="2.6" fill="#ff5e7e" />
      </g>
      {/* Glowing crystal rose vase on right */}
      <g transform="translate(104, 82)">
        <path d="M-7,2 C-10,-8 -6,-18 -3,-22 L3,-22 C6,-18 10,-8 7,2 Z" fill={`url(#${uid}-cry5)`} stroke="#72b5e6" strokeWidth="1.3" />
        <circle cx="-3" cy="-26" r="5" fill="#ff6b94" stroke="#b82c54" strokeWidth="1" />
        <circle cx="4" cy="-25" r="4.6" fill="#ff94b8" stroke="#b82c54" strokeWidth="1" />
        <circle cx="0" cy="-31" r="4.4" fill="#ffe066" stroke="#c98e14" strokeWidth="1" />
      </g>
      {/* Floating sparkles */}
      <g className="xmas-float-particle-1" fill="#fff7be" stroke="#e3a624" strokeWidth="0.7">
        <path d="M30,52 L32,57 L37,59 L32,61 L30,66 L28,61 L23,59 L28,57 Z" />
      </g>
      <g className="xmas-float-particle-2" fill="#d4f4ff" stroke="#5bb8e6" strokeWidth="0.7">
        <path d="M128,48 L130,53 L135,55 L130,57 L128,62 L126,57 L121,55 L126,53 Z" />
      </g>
    </g>
  )
}

/* ========================================================================== *
 *  ② 相框 (photo-wall T1–T5)
 * ========================================================================== */
function renderPhotoFrame(tier: number, uid: string, isNight: boolean) {
  // T1: 原木小相框 — Classic rounded oak frame with sunny meadow & daisy artwork
  if (tier === 1) {
    return (
      <g>
        {/* Hanging nail & string */}
        <circle cx="80" cy="24" r="3" fill="#8f6b52" />
        <path d="M80,26 L52,44 M80,26 L108,44" stroke="#b8987c" strokeWidth="1.4" />
        {/* Drop shadow */}
        <rect x="40" y="46" width="84" height="88" rx="10" fill="rgba(68, 48, 34, 0.16)" />
        {/* Wooden outer frame */}
        <rect x="38" y="42" width="84" height="88" rx="10" fill="#d9a673" stroke={STROKE} strokeWidth="1.8" />
        <rect x="46" y="50" width="68" height="72" rx="5" fill="#fffaf2" stroke="#b58352" strokeWidth="1.3" />
        {/* Inner sunny sky & meadow painting */}
        <rect x="51" y="55" width="58" height="62" rx="3" fill="#b8e6ff" />
        <circle cx="94" cy="68" r="7" fill="#ffe166" />
        <path d="M51,98 Q80,86 109,98 L109,117 L51,117 Z" fill="#7acc66" />
        {/* Cute daisy inside painting */}
        <line x1="74" y1="112" x2="74" y2="94" stroke="#428a38" strokeWidth="2.2" />
        <circle cx="74" cy="91" r="6" fill="#ffffff" />
        <circle cx="74" cy="91" r="2.8" fill="#ffd447" />
      </g>
    )
  }

  // T2: 奶油花边相框 — French scalloped cream-pink oval frame with cute teddy bear illustration & ribbon bow
  if (tier === 2) {
    return (
      <g>
        <ellipse cx="82" cy="90" rx="44" ry="52" fill="rgba(88, 52, 68, 0.14)" />
        {/* Scalloped decorative cream-pink oval border */}
        <ellipse cx="80" cy="86" rx="44" ry="52" fill="#ffd9e6" stroke="#c77592" strokeWidth="1.8" />
        <ellipse cx="80" cy="86" rx="38" ry="46" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeDasharray="5 5" />
        <ellipse cx="80" cy="86" rx="33" ry="41" fill="#fff8eb" stroke="#e09bb3" strokeWidth="1.5" />
        {/* Soft pastel inner art: cute teddy bear */}
        <ellipse cx="80" cy="86" rx="30" ry="38" fill="#e6f5ff" />
        <circle cx="67" cy="70" r="7" fill="#c78b56" stroke="#855228" strokeWidth="1.2" />
        <circle cx="93" cy="70" r="7" fill="#c78b56" stroke="#855228" strokeWidth="1.2" />
        <ellipse cx="80" cy="102" rx="16" ry="15" fill="#d4965f" stroke="#855228" strokeWidth="1.2" />
        <circle cx="80" cy="82" r="14" fill="#d99d66" stroke="#855228" strokeWidth="1.3" />
        <ellipse cx="80" cy="86" rx="6.5" ry="4.8" fill="#fae5cc" />
        <circle cx="80" cy="84.5" r="2" fill="#4a2b14" />
        <circle cx="75" cy="80" r="1.6" fill="#3a2010" />
        <circle cx="85" cy="80" r="1.6" fill="#3a2010" />
        {/* Ribbon bow at top of oval frame */}
        <g transform="translate(80, 34)">
          <path d="M-2,0 C-14,-10 -20,-2 -15,5 C-11,9 -4,5 -2,2 Z" fill="#ff7aa2" stroke="#ba446a" strokeWidth="1.2" />
          <path d="M2,0 C14,-10 20,-2 15,5 C11,9 4,5 2,2 Z" fill="#ff7aa2" stroke="#ba446a" strokeWidth="1.2" />
          <circle cx="0" cy="1" r="4" fill="#ff5e8e" stroke="#ba446a" strokeWidth="1.1" />
        </g>
      </g>
    )
  }

  // T3: 拍立得暖灯照片墙 — Three Polaroid storybook photos clipped on twine with warm breathing fairy lights
  if (tier === 3) {
    const lights = [
      { x: 24, y: 46, cls: 'xmas-light-a' },
      { x: 52, y: 54, cls: 'xmas-light-b' },
      { x: 80, y: 56, cls: 'xmas-light-a' },
      { x: 108, y: 54, cls: 'xmas-light-b' },
      { x: 136, y: 46, cls: 'xmas-light-a' }
    ]
    return (
      <g>
        {/* Twine string */}
        <path d="M16,42 Q80,62 144,42" fill="none" stroke="#b58d63" strokeWidth="2.2" strokeLinecap="round" />
        {/* Left Polaroid (rainbow sky) */}
        <g transform="translate(36, 86) rotate(-9)">
          <rect x="-21" y="-26" width="42" height="52" rx="3" fill="#ffffff" stroke="#c9bfb4" strokeWidth="1.3" />
          <rect x="-17" y="-22" width="34" height="33" rx="2" fill="#bfe8ff" />
          <path d="M-12,6 A14,14 0 0,1 12,6" fill="none" stroke="#ff85a8" strokeWidth="3.5" />
          <path d="M-8,6 A10,10 0 0,1 8,6" fill="none" stroke="#ffe066" strokeWidth="3" />
          <rect x="-3" y="-32" width="6" height="10" rx="1.5" fill="#d49a62" stroke={STROKE} strokeWidth="0.9" />
        </g>
        {/* Center Polaroid (pink tulip garden) */}
        <g transform="translate(80, 96) rotate(3)">
          <rect x="-22" y="-27" width="44" height="54" rx="3" fill="#ffffff" stroke="#c9bfb4" strokeWidth="1.3" />
          <rect x="-18" y="-23" width="36" height="34" rx="2" fill="#ffe6f0" />
          <path d="M-18,2 Q0,-6 18,2 L18,11 L-18,11 Z" fill="#82cf6e" />
          <circle cx="-6" cy="-4" r="5" fill="#ff7aa2" />
          <circle cx="6" cy="-6" r="5" fill="#ffd952" />
          <rect x="-3" y="-33" width="6" height="10" rx="1.5" fill="#d49a62" stroke={STROKE} strokeWidth="0.9" />
        </g>
        {/* Right Polaroid (starry crescent moon) */}
        <g transform="translate(124, 86) rotate(8)">
          <rect x="-21" y="-26" width="42" height="52" rx="3" fill="#ffffff" stroke="#c9bfb4" strokeWidth="1.3" />
          <rect x="-17" y="-22" width="34" height="33" rx="2" fill="#2c447a" />
          <circle cx="4" cy="-10" r="7" fill="#fff2a6" />
          <circle cx="7" cy="-12" r="6" fill="#2c447a" />
          <circle cx="-9" cy="-14" r="1.5" fill="#ffffff" />
          <circle cx="-5" cy="-2" r="1.5" fill="#ffe47a" />
          <rect x="-3" y="-32" width="6" height="10" rx="1.5" fill="#d49a62" stroke={STROKE} strokeWidth="0.9" />
        </g>
        {/* Warm breathing fairy bulbs along twine */}
        {lights.map((b, i) => (
          <g key={i} className={b.cls}>
            <circle cx={b.x} cy={b.y} r={isNight ? 8 : 6} fill="#ffe47a" opacity={isNight ? 0.62 : 0.42} />
            <circle cx={b.x} cy={b.y} r="3" fill="#fff9d1" stroke="#d99a1e" strokeWidth="0.8" />
          </g>
        ))}
      </g>
    )
  }

  // T4: 巴洛克金框画廊 — Triptych carved baroque gold gallery frames with rose garden & castle oil paintings
  if (tier === 4) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-bgold`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fff1a6" />
            <stop offset="50%" stopColor="#e8b230" />
            <stop offset="100%" stopColor="#a66f0e" />
          </linearGradient>
        </defs>
        {/* Left mini gold rectangular frame */}
        <rect x="16" y="54" width="34" height="48" rx="5" fill={`url(#${uid}-bgold)`} stroke="#85540a" strokeWidth="1.5" />
        <rect x="22" y="60" width="22" height="36" rx="2" fill="#ffd9e6" />
        <circle cx="33" cy="76" r="7" fill="#e84a70" />
        <path d="M22,86 Q33,80 44,86 L44,96 L22,96 Z" fill="#68ba5c" />
        {/* Right mini gold rectangular frame */}
        <rect x="110" y="54" width="34" height="48" rx="5" fill={`url(#${uid}-bgold)`} stroke="#85540a" strokeWidth="1.5" />
        <rect x="116" y="60" width="22" height="36" rx="2" fill="#cde8ff" />
        <circle cx="127" cy="72" r="6" fill="#ffe166" />
        <path d="M116,86 Q127,78 138,86 L138,96 L116,96 Z" fill="#70c464" />
        {/* Center grand Baroque oval gold frame */}
        <ellipse cx="80" cy="82" rx="34" ry="46" fill={`url(#${uid}-bgold)`} stroke="#7d4f08" strokeWidth="1.8" />
        <ellipse cx="80" cy="82" rx="26" ry="38" fill="#2d4480" stroke="#fff3b0" strokeWidth="1.5" />
        {/* Starry castle painting inside center frame */}
        <polygon points="80,56 71,72 89,72" fill="#ff8ab5" />
        <rect x="72" y="72" width="16" height="24" fill="#ffeef5" />
        <rect x="64" y="80" width="8" height="16" fill="#ffd9e6" />
        <rect x="88" y="80" width="8" height="16" fill="#ffd9e6" />
        <circle cx="94" cy="62" r="5" fill="#fff3a6" className="xmas-light-a" />
        {/* Pearl accents around center baroque frame */}
        {[0, 90, 180, 270].map((deg) => {
          const rad = (deg * Math.PI) / 180
          const px = 80 + Math.cos(rad) * 31
          const py = 82 + Math.sin(rad) * 43
          return <circle key={deg} cx={px} cy={py} r="3.4" fill="#ffffff" stroke="#c99524" strokeWidth="0.9" />
        })}
      </g>
    )
  }

  // T5: 星空水晶魔法相框 — Royal crowned heart-shaped gold & crystal frame with animated aurora castle artwork
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-g5`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff7bf" />
          <stop offset="50%" stopColor="#f5c23b" />
          <stop offset="100%" stopColor="#b07312" />
        </linearGradient>
        <linearGradient id={`${uid}-sky5`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1b2c66" />
          <stop offset="55%" stopColor="#5c479e" />
          <stop offset="100%" stopColor="#e882b8" />
        </linearGradient>
        <radialGradient id={`${uid}-halo5`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffe899" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#9be7ff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="80" cy="84" r="64" fill={`url(#${uid}-halo5)`} className="xmas-halo-pulse" />
      {/* Royal golden crown atop the frame */}
      <g transform="translate(80, 32)" className="xmas-star-breathe">
        <path d="M-20,6 L-24,-10 L-10,-2 L0,-14 L10,-2 L24,-10 L20,6 Z" fill={`url(#${uid}-g5)`} stroke="#8c580e" strokeWidth="1.5" />
        <circle cx="0" cy="-14" r="3" fill="#ff6ea8" stroke="#ffffff" strokeWidth="0.8" />
        <circle cx="-24" cy="-10" r="2.5" fill="#70e4ff" />
        <circle cx="24" cy="-10" r="2.5" fill="#70e4ff" />
      </g>
      {/* Ornate gold heart-curved crystal frame */}
      <path
        d="M80,136 C40,114 24,88 26,64 C28,44 46,36 62,42 C70,45 76,51 80,58 C84,51 90,45 98,42 C114,36 132,44 134,64 C136,88 120,114 80,136 Z"
        fill={`url(#${uid}-g5)`}
        stroke="#85520a"
        strokeWidth="2"
      />
      {/* Inner magical aurora castle heart painting */}
      <path
        d="M80,126 C48,108 35,86 36,66 C38,52 50,46 62,50 C70,53 76,59 80,66 C84,59 90,53 98,50 C110,46 122,52 124,66 C125,86 112,108 80,126 Z"
        fill={`url(#${uid}-sky5)`}
        stroke="#fff6c2"
        strokeWidth="1.6"
      />
      {/* Shimmering aurora ribbon inside heart */}
      <path d="M44,72 Q68,58 92,70 T118,64" fill="none" stroke="#75ffcf" strokeWidth="5" opacity="0.55" className="xmas-tinsel-shimmer" />
      {/* Fairytale castle silhouette */}
      <polygon points="80,68 72,84 88,84" fill="#ffe6f5" />
      <rect x="72" y="84" width="16" height="24" fill="#fff5fa" />
      <rect x="61" y="92" width="11" height="16" fill="#ffd9eb" />
      <rect x="88" y="92" width="11" height="16" fill="#ffd9eb" />
      <circle cx="80" cy="98" r="3" fill="#ffe066" className="xmas-light-a" />
      {/* Glowing jewel gems along frame */}
      <circle cx="34" cy="70" r="3.6" fill="#70e4ff" stroke="#ffffff" strokeWidth="0.9" className="xmas-light-a" />
      <circle cx="126" cy="70" r="3.6" fill="#70e4ff" stroke="#ffffff" strokeWidth="0.9" className="xmas-light-b" />
      <circle cx="80" cy="134" r="4.2" fill="#ff6ea8" stroke="#ffffff" strokeWidth="1" className="xmas-twinkle" />
      {/* Floating starlight */}
      <g className="xmas-float-particle-1" fill="#fff7be" stroke="#e3a624" strokeWidth="0.7">
        <path d="M24,42 L26,47 L31,49 L26,51 L24,56 L22,51 L17,49 L22,47 Z" />
      </g>
      <g className="xmas-float-particle-2" fill="#ffd4f0" stroke="#e37ab8" strokeWidth="0.7">
        <path d="M136,42 L138,47 L143,49 L138,51 L136,56 L134,51 L129,49 L134,47 Z" />
      </g>
    </g>
  )
}

/* ========================================================================== *
 *  ③ 衣柜 (wardrobe T1–T5)
 * ========================================================================== */
function renderWardrobe(tier: number, uid: string, isNight: boolean) {
  // T1: 布艺简易衣柜 — Cream canvas zip-up wardrobe with exposed wooden poles & folded clothes peeking out
  if (tier === 1) {
    return (
      <g>
        <ellipse cx="80" cy="144" rx="46" ry="9" fill="rgba(74, 52, 34, 0.16)" />
        {/* Wooden frame feet */}
        <rect x="44" y="132" width="6" height="12" rx="2" fill="#b88454" stroke={STROKE} strokeWidth="1.2" />
        <rect x="110" y="132" width="6" height="12" rx="2" fill="#b88454" stroke={STROKE} strokeWidth="1.2" />
        {/* Main cream canvas body */}
        <rect x="40" y="34" width="80" height="100" rx="7" fill="#faf0e1" stroke={STROKE} strokeWidth="1.7" />
        {/* Rolled-up canvas flap top */}
        <rect x="42" y="36" width="76" height="11" rx="5" fill="#edd8bc" stroke="#b5946d" strokeWidth="1.1" />
        {/* Vertical zipper & half-open peeking shelves with folded clothes */}
        <line x1="80" y1="47" x2="80" y2="132" stroke="#a68663" strokeWidth="1.8" strokeDasharray="3 3" />
        <path d="M80,62 L112,62 L112,126 L80,126 Z" fill="#e6d2b8" stroke="#b5946d" strokeWidth="1.1" />
        {/* Folded clothes stacks inside */}
        <rect x="85" y="72" width="22" height="9" rx="3" fill="#ff9eb8" stroke={STROKE} strokeWidth="1" />
        <rect x="85" y="81" width="22" height="9" rx="3" fill="#9ed8f5" stroke={STROKE} strokeWidth="1" />
        <rect x="85" y="102" width="22" height="10" rx="3" fill="#ffe07a" stroke={STROKE} strokeWidth="1" />
        <line x1="82" y1="94" x2="110" y2="94" stroke="#b88d5e" strokeWidth="2.2" />
      </g>
    )
  }

  // T2: 原木双门衣柜 — Warm maple double-door wardrobe + dual bottom drawers + top woven basket & plushie
  if (tier === 2) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-maple`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f0c898" />
            <stop offset="100%" stopColor="#d49e68" />
          </linearGradient>
        </defs>
        <ellipse cx="80" cy="145" rx="52" ry="9.5" fill="rgba(74, 52, 34, 0.18)" />
        {/* Top woven basket & cute plush bunny peeking out */}
        <g transform="translate(98, 28)">
          <ellipse cx="-4" cy="-10" rx="3" ry="7" fill="#ffffff" stroke={STROKE} strokeWidth="1" />
          <ellipse cx="4" cy="-10" rx="3" ry="7" fill="#ffffff" stroke={STROKE} strokeWidth="1" />
          <circle cx="0" cy="-2" r="6" fill="#ffffff" stroke={STROKE} strokeWidth="1" />
          <path d="M-12,0 L12,0 L9,10 L-9,10 Z" fill="#e6b97c" stroke={STROKE} strokeWidth="1.2" />
        </g>
        {/* Wardrobe body */}
        <rect x="36" y="38" width="88" height="104" rx="7" fill={`url(#${uid}-maple)`} stroke={STROKE} strokeWidth="1.8" />
        {/* Crown molding */}
        <rect x="32" y="34" width="96" height="8" rx="4" fill="#c78e58" stroke={STROKE} strokeWidth="1.4" />
        {/* Double doors with inset panels */}
        <rect x="42" y="46" width="36" height="62" rx="4" fill="#f5d5ae" stroke="#a87442" strokeWidth="1.3" />
        <rect x="82" y="46" width="36" height="62" rx="4" fill="#f5d5ae" stroke="#a87442" strokeWidth="1.3" />
        {/* Round wooden knobs */}
        <circle cx="72" cy="78" r="3.2" fill="#9c6334" stroke={STROKE} strokeWidth="1" />
        <circle cx="88" cy="78" r="3.2" fill="#9c6334" stroke={STROKE} strokeWidth="1" />
        {/* Dual bottom drawers */}
        <rect x="42" y="113" width="36" height="22" rx="3" fill="#edc79a" stroke="#a87442" strokeWidth="1.3" />
        <rect x="82" y="113" width="36" height="22" rx="3" fill="#edc79a" stroke="#a87442" strokeWidth="1.3" />
        <rect x="55" y="122" width="10" height="3.5" rx="1.8" fill="#9c6334" />
        <rect x="95" y="122" width="10" height="3.5" rx="1.8" fill="#9c6334" />
      </g>
    )
  }

  // T3: 法式奶油衣帽柜 — Cream louvered 3-door wardrobe + brass knobs + side open hanging rack with pink dress & handbag
  if (tier === 3) {
    return (
      <g>
        <ellipse cx="80" cy="145" rx="58" ry="10" fill="rgba(78, 56, 42, 0.18)" />
        {/* Main cream French cabinet */}
        <rect x="26" y="34" width="108" height="108" rx="8" fill="#fff7ec" stroke={STROKE} strokeWidth="1.8" />
        <rect x="22" y="29" width="116" height="9" rx="4.5" fill="#f2dfc4" stroke={STROKE} strokeWidth="1.5" />
        {/* Left & center louvered doors */}
        {[32, 66].map((dx) => (
          <g key={dx}>
            <rect x={dx} y="43" width="30" height="72" rx="4" fill="#fffdf9" stroke="#d4bca0" strokeWidth="1.3" />
            {[50, 58, 66, 74, 82, 90, 98, 106].map((ly) => (
              <line key={ly} x1={dx + 5} y1={ly} x2={dx + 25} y2={ly} stroke="#e3cfb5" strokeWidth="1.8" strokeLinecap="round" />
            ))}
          </g>
        ))}
        {/* Brass knobs */}
        <circle cx="58" cy="80" r="2.8" fill="#e6b245" stroke="#9e6d14" strokeWidth="0.9" />
        <circle cx="70" cy="80" r="2.8" fill="#e6b245" stroke="#9e6d14" strokeWidth="0.9" />
        {/* Bottom drawers */}
        <rect x="32" y="120" width="64" height="16" rx="3" fill="#f7e8d4" stroke="#d4bca0" strokeWidth="1.2" />
        <rect x="58" y="126.5" width="12" height="3" rx="1.5" fill="#d99f2e" />
        {/* Right open hanging rack with pink dress & purse */}
        <rect x="100" y="43" width="28" height="93" rx="4" fill="#f5e6d8" stroke="#d4bca0" strokeWidth="1.3" />
        <line x1="102" y1="53" x2="126" y2="53" stroke="#d99f2e" strokeWidth="2.4" />
        {/* Hanging pink dress */}
        <path d="M114,53 L108,60 L120,60 Z" fill="none" stroke="#c9952e" strokeWidth="1.2" />
        <path d="M108,60 L120,60 L124,96 Q114,102 104,96 Z" fill="#ff9eb8" stroke="#c45676" strokeWidth="1.2" />
        <line x1="108" y1="74" x2="120" y2="74" stroke="#fff0f5" strokeWidth="2" />
        {/* Cute handbag on bottom shelf */}
        <rect x="106" y="114" width="16" height="14" rx="3" fill="#82ccf2" stroke="#478cb5" strokeWidth="1.2" />
        <path d="M110,114 C110,108 118,108 118,114" fill="none" stroke="#478cb5" strokeWidth="1.6" />
      </g>
    )
  }

  // T4: 镜面宫廷衣帽间 — Ivory & gold arched royal wardrobe with center full-length mirror + side glass display cases + warm LED strips
  if (tier === 4) {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-gold4`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fff3a8" />
            <stop offset="50%" stopColor="#eab538" />
            <stop offset="100%" stopColor="#a66f0e" />
          </linearGradient>
          <linearGradient id={`${uid}-mir4`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#eef9ff" />
            <stop offset="50%" stopColor="#c4eaff" />
            <stop offset="100%" stopColor="#9bd6f7" />
          </linearGradient>
        </defs>
        <ellipse cx="80" cy="146" rx="62" ry="10" fill="rgba(78, 56, 42, 0.2)" />
        {/* Arched royal ivory body */}
        <path
          d="M22,42 Q80,14 138,42 L138,142 L22,142 Z"
          fill="#fff9f0"
          stroke={`url(#${uid}-gold4)`}
          strokeWidth="2.4"
        />
        {/* Left glass display case (blue gown + warm LED light) */}
        <rect x="28" y="46" width="30" height="88" rx="4" fill="#fff3e0" stroke={`url(#${uid}-gold4)`} strokeWidth="1.6" />
        <line x1="30" y1="49" x2="56" y2="49" stroke="#ffe47a" strokeWidth="3" className="xmas-light-a" />
        <path d="M38,60 L48,60 L54,108 Q43,114 32,108 Z" fill="#82ccf5" stroke="#478cb5" strokeWidth="1.2" />
        <path d="M32,56 L54,96" stroke="#ffffff" strokeWidth="2.4" opacity="0.45" />
        {/* Right glass display case (crown + pink heels) */}
        <rect x="102" y="46" width="30" height="88" rx="4" fill="#fff3e0" stroke={`url(#${uid}-gold4)`} strokeWidth="1.6" />
        <line x1="104" y1="49" x2="130" y2="49" stroke="#ffe47a" strokeWidth="3" className="xmas-light-b" />
        <path d="M110,72 L108,64 L114,68 L117,62 L120,68 L126,64 L124,72 Z" fill="#ffd447" stroke="#a66f0e" strokeWidth="1" />
        <line x1="105" y1="78" x2="129" y2="78" stroke="#d9b88c" strokeWidth="1.5" />
        <path d="M108,100 L118,100 L116,94 L112,94 Z M120,100 L127,100 L126,94 L122,94 Z" fill="#ff7aa2" />
        {/* Center arched full-length dressing mirror */}
        <path
          d="M64,52 A16,14 0 0,1 96,52 L96,134 L64,134 Z"
          fill={`url(#${uid}-mir4)`}
          stroke={`url(#${uid}-gold4)`}
          strokeWidth="2.4"
        />
        <path d="M69,62 L88,46 M70,96 L92,74" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" opacity="0.65" className="xmas-tinsel-shimmer" />
      </g>
    )
  }

  // T5: 梦幻水晶城堡衣橱 — Castle-spire crowned pink-gold panoramic crystal wardrobe with glowing princess gown & sparkles
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}-gold5`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff7bf" />
          <stop offset="48%" stopColor="#f5c23b" />
          <stop offset="100%" stopColor="#b07312" />
        </linearGradient>
        <linearGradient id={`${uid}-pink5`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffe8f3" />
          <stop offset="100%" stopColor="#f7bfd9" />
        </linearGradient>
        <linearGradient id={`${uid}-glass5`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={isNight ? '#3a4a8c' : '#e6f6ff'} />
          <stop offset="100%" stopColor={isNight ? '#6e4c9e' : '#ffeef7'} />
        </linearGradient>
        <radialGradient id={`${uid}-aura5`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffe8a6" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#ff9bd2" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="80" cy="84" rx="66" ry="60" fill={`url(#${uid}-aura5)`} className="xmas-halo-pulse" />
      <ellipse cx="80" cy="147" rx="64" ry="10" fill="rgba(96, 52, 86, 0.22)" />
      {/* Castle spires & royal crown roof */}
      <polygon points="34,36 24,52 44,52" fill="#ff8ab5" stroke={`url(#${uid}-gold5)`} strokeWidth="1.6" />
      <polygon points="126,36 116,52 136,52" fill="#ff8ab5" stroke={`url(#${uid}-gold5)`} strokeWidth="1.6" />
      <path d="M52,44 Q80,14 108,44 Z" fill={`url(#${uid}-pink5)`} stroke={`url(#${uid}-gold5)`} strokeWidth="2.2" />
      {/* Top golden star spire */}
      <path d="M80,10 L83,17 L90,18 L85,23 L86,30 L80,26 L74,30 L75,23 L70,18 L77,17 Z" fill="#ffe052" stroke="#b57a12" strokeWidth="1" className="xmas-star-breathe" />
      {/* Main pink-gold castle wardrobe body */}
      <rect x="22" y="46" width="116" height="98" rx="9" fill={`url(#${uid}-pink5)`} stroke={`url(#${uid}-gold5)`} strokeWidth="2.6" />
      {/* Panoramic arched crystal display window */}
      <path
        d="M44,64 A36,24 0 0,1 116,64 L116,128 L44,128 Z"
        fill={`url(#${uid}-glass5)`}
        stroke={`url(#${uid}-gold5)`}
        strokeWidth="2.6"
      />
      {/* Warm interior showcase glow strip */}
      <path d="M50,62 A30,18 0 0,1 110,62" fill="none" stroke="#fff3a6" strokeWidth="3.5" className="xmas-light-a" />
      {/* Glowing starlight ballgown on display inside */}
      <g transform="translate(80, 96)">
        <path d="M-8,-22 L8,-22 L6,-8 L-6,-8 Z" fill="#ff6ea8" stroke="#c4336b" strokeWidth="1.2" />
        <path d="M-8,-8 L8,-8 C20,4 24,18 22,26 Q0,34 -22,26 C-24,18 -20,4 -8,-8 Z" fill="#ff94c2" stroke="#c4336b" strokeWidth="1.4" />
        <path d="M-12,18 Q0,24 12,18" fill="none" stroke="#fff7bf" strokeWidth="2" strokeDasharray="3 3" className="xmas-twinkle" />
        <circle cx="0" cy="-14" r="3" fill="#ffe166" />
      </g>
      {/* Left & right side showcase shelves (gift box & magic wand) */}
      <rect x="27" y="64" width="13" height="62" rx="3" fill="#fff7fa" stroke={`url(#${uid}-gold5)`} strokeWidth="1.2" />
      <rect x="120" y="64" width="13" height="62" rx="3" fill="#fff7fa" stroke={`url(#${uid}-gold5)`} strokeWidth="1.2" />
      <rect x="29" y="106" width="9" height="9" rx="1.5" fill="#70d4ff" stroke="#3c8eb5" strokeWidth="0.9" />
      <line x1="126.5" y1="84" x2="126.5" y2="114" stroke="#e6b032" strokeWidth="2" />
      <circle cx="126.5" cy="82" r="3.4" fill="#ff7ab3" className="xmas-light-b" />
      {/* Glass diagonal shimmer */}
      <path d="M54,74 L74,56 M66,116 L104,82" stroke="#ffffff" strokeWidth="3.6" strokeLinecap="round" opacity="0.52" className="xmas-tinsel-shimmer" />
      {/* Floating sparkles */}
      <g className="xmas-float-particle-1" fill="#fff7be" stroke="#e3a624" strokeWidth="0.7">
        <path d="M18,40 L20,45 L25,47 L20,49 L18,54 L16,49 L11,47 L16,45 Z" />
      </g>
      <g className="xmas-float-particle-2" fill="#d4f4ff" stroke="#5bb8e6" strokeWidth="0.7">
        <path d="M142,40 L144,45 L149,47 L144,49 L142,54 L140,49 L135,47 L140,45 Z" />
      </g>
    </g>
  )
}
