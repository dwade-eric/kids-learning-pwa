import type { DollhouseItem } from '../catalog'

const STROKE = '#6e4a3a'

/**
 * Dedicated high-craft renderer for the 8 exclusive Christmas Festival Gift Decorations.
 * Can be placed freely in both indoor rooms and outdoor gardens, with built-in gentle animations.
 */
export function renderChristmasDecorGraphic(item: DollhouseItem, isNight: boolean) {
  if (item.familyId !== 'christmas-festival-decor') return null

  const uid = `dhcd-${item.id}`

  // 1. 冬青圣诞花环 (Holly Christmas Wreath)
  if (item.id === 'xmas-gift-wreath') {
    return (
      <g>
        <defs>
          <radialGradient id={`${uid}-w`} cx="50%" cy="50%" r="50%">
            <stop offset="55%" stopColor="#358534" />
            <stop offset="85%" stopColor="#52b346" />
            <stop offset="100%" stopColor="#2b6e29" />
          </radialGradient>
        </defs>
        <ellipse cx="80" cy="140" rx="34" ry="7" fill="rgba(48, 68, 42, 0.16)" />
        {/* Layered leafy wreath ring */}
        <circle cx="80" cy="82" r="46" fill="none" stroke={`url(#${uid}-w)`} strokeWidth="22" />
        <circle cx="80" cy="82" r="56" fill="none" stroke="#2a6b28" strokeWidth="1.6" strokeDasharray="7 4" />
        <circle cx="80" cy="82" r="35" fill="none" stroke="#2a6b28" strokeWidth="1.5" strokeDasharray="6 4" />
        {/* Red berries & twinkling gold lights around wreath */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, idx) => {
          const rad = (deg * Math.PI) / 180
          const x = 80 + Math.cos(rad) * 45
          const y = 82 + Math.sin(rad) * 45
          return idx % 2 === 0 ? (
            <g key={deg}>
              <circle cx={x} cy={y} r="4.2" fill="#e62434" stroke="#8f121e" strokeWidth="0.9" />
              <circle cx={x - 1.2} cy={y - 1.2} r="1.2" fill="#ff9ca6" />
            </g>
          ) : (
            <g key={deg} className={idx % 4 === 1 ? 'xmas-light-a' : 'xmas-light-b'}>
              <circle cx={x} cy={y} r={isNight ? 7 : 5} fill="#ffe47a" opacity="0.48" />
              <circle cx={x} cy={y} r="3" fill="#fff7bf" stroke="#d99a1e" strokeWidth="0.7" />
            </g>
          )
        })}
        {/* Big red-and-gold bow at top */}
        <g transform="translate(80, 38)">
          <g className="xmas-ornament-sway">
            <path d="M-2,2 L-14,22 L-6,19 L0,24 L2,4 Z" fill="#e32434" stroke="#8f121e" strokeWidth="1.3" />
            <path d="M2,2 L14,22 L6,19 L0,24 L-2,4 Z" fill="#e32434" stroke="#8f121e" strokeWidth="1.3" />
            <path d="M-2,0 C-18,-14 -28,-4 -22,6 C-17,13 -8,8 -2,2 Z" fill="#f03242" stroke="#ffd452" strokeWidth="1.4" />
            <path d="M2,0 C18,-14 28,-4 22,6 C17,13 8,8 2,2 Z" fill="#f03242" stroke="#ffd452" strokeWidth="1.4" />
            <rect x="-5" y="-5" width="10" height="10" rx="3.5" fill="#d41c2c" stroke="#ffd452" strokeWidth="1.3" />
          </g>
        </g>
        {/* Twin tiny golden bells at bottom */}
        <circle cx="74" cy="126" r="5" fill="#ffd542" stroke="#a66f0e" strokeWidth="1.1" />
        <circle cx="86" cy="126" r="5" fill="#ffd542" stroke="#a66f0e" strokeWidth="1.1" />
      </g>
    )
  }

  // 2. 红金蝴蝶结铃铛 (Red-Gold Bow & Twin Bells)
  if (item.id === 'xmas-gift-bells') {
    return (
      <g>
        <defs>
          <linearGradient id={`${uid}-bell`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fff3a3" />
            <stop offset="50%" stopColor="#f7c438" />
            <stop offset="100%" stopColor="#b87b12" />
          </linearGradient>
        </defs>
        {/* Pine sprigs behind */}
        <path d="M80,46 Q46,38 30,54 M80,46 Q114,38 130,54" fill="none" stroke="#3a8f38" strokeWidth="8" strokeLinecap="round" />
        <path d="M80,46 Q48,40 34,54 M80,46 Q112,40 126,54" fill="none" stroke="#62c456" strokeWidth="3.2" strokeLinecap="round" />
        {/* Left & right swaying golden bells */}
        <g transform="translate(64, 70)">
          <g className="santa-bell-ring">
            <path d="M-10,-8 C-10,-22 10,-22 10,-8 L22,28 Q0,38 -22,28 Z" transform="rotate(14)" fill={`url(#${uid}-bell)`} stroke="#8f5b0d" strokeWidth="1.6" />
            <circle cx="-6" cy="34" r="6" fill="#d99316" stroke="#7d4f08" strokeWidth="1.2" />
          </g>
        </g>
        <g transform="translate(96, 70)">
          <g className="xmas-ornament-sway-alt">
            <path d="M-10,-8 C-10,-22 10,-22 10,-8 L22,28 Q0,38 -22,28 Z" transform="rotate(-14)" fill={`url(#${uid}-bell)`} stroke="#8f5b0d" strokeWidth="1.6" />
            <circle cx="6" cy="34" r="6" fill="#d99316" stroke="#7d4f08" strokeWidth="1.2" />
          </g>
        </g>
        {/* Big festive bow */}
        <g transform="translate(80, 50)">
          <path d="M-2,2 L-16,28 L-6,24 L0,30 L2,4 Z" fill="#e32434" stroke="#ffd452" strokeWidth="1.3" />
          <path d="M2,2 L16,28 L6,24 L0,30 L-2,4 Z" fill="#e32434" stroke="#ffd452" strokeWidth="1.3" />
          <path d="M-2,0 C-22,-18 -34,-5 -26,7 C-20,15 -9,9 -2,2 Z" fill="#f23545" stroke="#ffd452" strokeWidth="1.5" />
          <path d="M2,0 C22,-18 34,-5 26,7 C20,15 9,9 2,2 Z" fill="#f23545" stroke="#ffd452" strokeWidth="1.5" />
          <rect x="-6" y="-6" width="12" height="12" rx="4" fill="#d41c2c" stroke="#ffd452" strokeWidth="1.4" />
        </g>
        {/* Sparkles */}
        <path d="M36,96 L38,101 L43,103 L38,105 L36,110 L34,105 L29,103 L34,101 Z" fill="#fff4a3" className="xmas-twinkle" />
        <path d="M124,96 L126,101 L131,103 L126,105 L124,110 L122,105 L117,103 L122,101 Z" fill="#fff4a3" className="xmas-twinkle xmas-delay-2" />
      </g>
    )
  }

  // 3. 毛绒圣诞长筒袜 (Plush Christmas Stocking)
  if (item.id === 'xmas-gift-stocking') {
    return (
      <g className="xmas-ornament-sway">
        {/* Hanging loop */}
        <path d="M62,24 C56,12 72,10 70,26" fill="none" stroke="#ffd447" strokeWidth="3.2" strokeLinecap="round" />
        {/* Peek-out candy cane & gift */}
        <path d="M92,48 L96,24 C98,16 109,18 107,26" fill="none" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" />
        <path d="M92,48 L96,24 C98,16 109,18 107,26" fill="none" stroke="#e32434" strokeWidth="5.8" strokeLinecap="round" strokeDasharray="4 4.2" />
        <rect x="64" y="24" width="22" height="20" rx="3" fill="#52c4a8" stroke={STROKE} strokeWidth="1.4" />
        <rect x="73" y="24" width="4" height="20" fill="#ffe066" />
        <rect x="64" y="32" width="22" height="4" fill="#ffe066" />
        {/* Red stocking body */}
        <path
          d="M58,48 L104,48 L104,96 C104,116 94,132 72,138 C52,144 36,134 38,118 C40,104 54,102 64,96 L58,48 Z"
          fill="#e32434"
          stroke="#8f121e"
          strokeWidth="1.8"
        />
        {/* Toe & heel white patches */}
        <path d="M38,118 C40,108 50,106 56,112 C60,122 54,134 46,136 C39,134 37,126 38,118 Z" fill="#fff5eb" opacity="0.92" />
        {/* Fluffy white fur cuff */}
        <rect x="52" y="38" width="58" height="20" rx="10" fill="#ffffff" stroke="#c8d8e6" strokeWidth="1.5" />
        {/* Gold snowflake embroidery on sock */}
        <g transform="translate(82, 86)">
          <g className="xmas-twinkle" stroke="#ffe47a" strokeWidth="1.8" strokeLinecap="round">
            <line x1="-8" y1="0" x2="8" y2="0" />
            <line x1="0" y1="-8" x2="0" y2="8" />
            <line x1="-6" y1="-6" x2="6" y2="6" />
            <line x1="-6" y1="6" x2="6" y2="-6" />
          </g>
        </g>
      </g>
    )
  }

  // 4. 水晶雪花挂饰 (Crystal Snowflake Ornament)
  if (item.id === 'xmas-gift-snowflake') {
    return (
      <g>
        <defs>
          <radialGradient id={`${uid}-ice`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="55%" stopColor="#bfeaff" />
            <stop offset="100%" stopColor="#6bc4f5" />
          </radialGradient>
        </defs>
        {/* Ribbon hanger */}
        <path d="M80,12 L80,34" stroke="#85d2ff" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="80" cy="14" r="3.5" fill="none" stroke="#ffd866" strokeWidth="1.6" />
        {/* Soft icy aura */}
        <circle cx="80" cy="86" r="48" fill={`url(#${uid}-ice)`} opacity={isNight ? 0.34 : 0.22} className="xmas-halo-pulse" />
        {/* 6-arm crystal snowflake */}
        <g transform="translate(80, 86)">
          <g className="xmas-star-breathe">
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <g key={deg} transform={`rotate(${deg})`}>
                <line x1="0" y1="0" x2="0" y2="-44" stroke="#e8f8ff" strokeWidth="4.5" strokeLinecap="round" />
                <line x1="0" y1="0" x2="0" y2="-44" stroke="#6ec5f5" strokeWidth="1.4" strokeLinecap="round" />
                <path d="M-11,-24 L0,-34 L11,-24 M-8,-14 L0,-21 L8,-14" fill="none" stroke="#dff5ff" strokeWidth="3" strokeLinecap="round" />
                <polygon points="0,-49 4.5,-42 0,-36 -4.5,-42" fill="#ffffff" stroke="#6ec5f5" strokeWidth="1" />
              </g>
            ))}
            <polygon points="0,-13 11,-6.5 11,6.5 0,13 -11,6.5 -11,-6.5" fill="#ffffff" stroke="#62bce8" strokeWidth="1.6" />
            <circle cx="0" cy="0" r="4.5" fill="#9ce6ff" />
          </g>
        </g>
      </g>
    )
  }

  // 5. 姜饼人小夜灯 (Gingerbread Night-Light)
  if (item.id === 'xmas-gift-gingerbread') {
    return (
      <g>
        <defs>
          <radialGradient id={`${uid}-gb-glow`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffe89e" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#ffe89e" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="80" cy="84" r="54" fill={`url(#${uid}-gb-glow)`} className="xmas-halo-pulse" />
        <g className="santa-gentle-breathe">
          {/* Arms & Legs */}
          <path d="M40,78 L120,78" stroke="#c97d3c" strokeWidth="18" strokeLinecap="round" />
          <path d="M62,108 L52,136 M98,108 L108,136" stroke="#c97d3c" strokeWidth="18" strokeLinecap="round" />
          {/* Body */}
          <rect x="54" y="64" width="52" height="54" rx="22" fill="#c97d3c" stroke="#854b1b" strokeWidth="1.8" />
          {/* Head */}
          <circle cx="80" cy="48" r="24" fill="#d48844" stroke="#854b1b" strokeWidth="1.8" />
          {/* White icing squiggles */}
          <path d="M44,78 Q48,72 52,78 M108,78 Q112,72 116,78" fill="none" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M48,128 Q54,124 60,128 M100,128 Q106,124 112,128" fill="none" stroke="#ffffff" strokeWidth="3.2" strokeLinecap="round" />
          {/* Cute face */}
          <circle cx="72" cy="44" r="3" fill="#3a2214" />
          <circle cx="88" cy="44" r="3" fill="#3a2214" />
          <circle cx="73" cy="43" r="1" fill="#ffffff" />
          <circle cx="89" cy="43" r="1" fill="#ffffff" />
          <ellipse cx="66" cy="51" rx="3.8" ry="2.2" fill="#ff8f9c" opacity="0.65" />
          <ellipse cx="94" cy="51" rx="3.8" ry="2.2" fill="#ff8f9c" opacity="0.65" />
          <path d="M72,54 Q80,62 88,54" fill="none" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
          {/* Red bow tie */}
          <polygon points="80,71 70,66 70,76" fill="#e62434" />
          <polygon points="80,71 90,66 90,76" fill="#e62434" />
          <circle cx="80" cy="71" r="2.8" fill="#ffd447" />
          {/* Glowing candy buttons */}
          <circle cx="80" cy="86" r="5" fill="#ff5e7e" stroke="#ffffff" strokeWidth="1.5" className="xmas-light-a" />
          <circle cx="80" cy="102" r="5" fill="#52d68a" stroke="#ffffff" strokeWidth="1.5" className="xmas-light-b" />
        </g>
      </g>
    )
  }

  // 6. 拐杖糖彩灯串 (Candy Cane & Fairy Light Garland)
  if (item.id === 'xmas-gift-lights') {
    const bulbs = [
      { x: 26, y: 66, cls: 'xmas-chase-1' },
      { x: 52, y: 80, cls: 'xmas-chase-2' },
      { x: 80, y: 86, cls: 'xmas-chase-3' },
      { x: 108, y: 80, cls: 'xmas-chase-4' },
      { x: 134, y: 66, cls: 'xmas-chase-1' }
    ]
    return (
      <g>
        {/* Evergreen garland swag */}
        <path d="M16,52 Q80,96 144,52" fill="none" stroke="#368534" strokeWidth="14" strokeLinecap="round" />
        <path d="M16,52 Q80,96 144,52" fill="none" stroke="#5ec252" strokeWidth="6" strokeLinecap="round" strokeDasharray="8 6" />
        {/* Hanging mini candy canes */}
        {[40, 80, 120].map((cx, i) => (
          <g key={cx} transform={`translate(${cx}, ${i === 1 ? 94 : 84})`}>
            <g className={i === 1 ? 'xmas-ornament-sway-alt' : 'xmas-ornament-sway'}>
              <path d="M0,24 L0,2 C0,-6 10,-6 10,2" fill="none" stroke="#ffffff" strokeWidth="6.5" strokeLinecap="round" />
              <path d="M0,24 L0,2 C0,-6 10,-6 10,2" fill="none" stroke="#e32434" strokeWidth="5.4" strokeLinecap="round" strokeDasharray="3.8 4" />
            </g>
          </g>
        ))}
        {/* Color-chasing glowing fairy bulbs */}
        {bulbs.map((b, i) => (
          <g key={i} className={b.cls}>
            <circle cx={b.x} cy={b.y} r={isNight ? 9 : 7} fill="currentColor" opacity="0.45" />
            <circle cx={b.x} cy={b.y} r="4.5" fill="currentColor" stroke="#ffffff" strokeWidth="1" />
          </g>
        ))}
      </g>
    )
  }

  // 7. 迷你雪人摆件 (Cute Snowman Figurine)
  if (item.id === 'xmas-gift-snowman') {
    return (
      <g>
        <ellipse cx="80" cy="142" rx="34" ry="8.5" fill="rgba(54, 96, 134, 0.18)" />
        <g className="santa-snowman-bob">
          {/* Snowman lower & upper body */}
          <circle cx="80" cy="110" r="30" fill="#ffffff" stroke="#9ab8d4" strokeWidth="1.8" />
          <circle cx="80" cy="64" r="22" fill="#ffffff" stroke="#9ab8d4" strokeWidth="1.8" />
          {/* Twig arms */}
          <path d="M51,102 L30,86 M36,91 L32,80" stroke="#7d4f2c" strokeWidth="3.6" strokeLinecap="round" />
          <path d="M109,102 L130,86 M124,91 L128,80" stroke="#7d4f2c" strokeWidth="3.6" strokeLinecap="round" />
          {/* Cozy red scarf */}
          <path d="M60,82 Q80,91 100,82" fill="none" stroke="#e32434" strokeWidth="9" strokeLinecap="round" />
          <path d="M90,85 L98,108" stroke="#e32434" strokeWidth="7.5" strokeLinecap="round" />
          <path d="M90,85 L98,108" stroke="#ffe066" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="3 4" />
          {/* Buttons */}
          <circle cx="80" cy="102" r="3.2" fill="#3b2f38" />
          <circle cx="80" cy="114" r="3.2" fill="#3b2f38" />
          <circle cx="80" cy="126" r="3.2" fill="#3b2f38" />
          {/* Face */}
          <circle cx="72" cy="59" r="2.8" fill="#2e2226" />
          <circle cx="88" cy="59" r="2.8" fill="#2e2226" />
          <ellipse cx="67" cy="66" rx="3.4" ry="2" fill="#ff9ca6" opacity="0.65" />
          <ellipse cx="93" cy="66" rx="3.4" ry="2" fill="#ff9ca6" opacity="0.65" />
          <polygon points="80,62 96,67 80,70" fill="#f78b26" stroke="#c25f0a" strokeWidth="0.9" />
          {/* Red earmuffs & knit beanie */}
          <path d="M58,54 C58,34 102,34 102,54 Z" fill="#e32434" stroke="#8f121e" strokeWidth="1.5" />
          <rect x="56" y="48" width="48" height="9" rx="4.5" fill="#ffffff" stroke="#c8d8e6" strokeWidth="1.2" />
          <circle cx="80" cy="31" r="6" fill="#ffffff" stroke="#c8d8e6" strokeWidth="1.2" className="santa-pom-bounce" />
        </g>
      </g>
    )
  }

  // 8. 星光雪球礼盒 (Starlight Snow Globe)
  return (
    <g>
      <defs>
        <radialGradient id={`${uid}-globe`} cx="38%" cy="32%" r="65%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
          <stop offset="45%" stopColor="#c4ecff" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#5aa8e6" stopOpacity="0.86" />
        </radialGradient>
        <linearGradient id={`${uid}-gbase`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#a61422" />
          <stop offset="50%" stopColor="#f03747" />
          <stop offset="100%" stopColor="#8f101c" />
        </linearGradient>
      </defs>
      <ellipse cx="80" cy="144" rx="38" ry="8.5" fill="rgba(54, 72, 98, 0.2)" />
      {/* Glass globe */}
      <circle cx="80" cy="76" r="46" fill={`url(#${uid}-globe)`} stroke="#8fc4e8" strokeWidth="2" />
      {/* Snow floor inside globe */}
      <path d="M40,98 Q80,88 120,98 A46,46 0 0,1 40,98 Z" fill="#ffffff" />
      {/* Mini golden-starred Christmas tree inside globe */}
      <polygon points="80,44 60,72 100,72" fill="#46a342" stroke="#286e25" strokeWidth="1.2" />
      <polygon points="80,58 54,94 106,94" fill="#3a9136" stroke="#286e25" strokeWidth="1.2" />
      <path d="M80,34 L82.5,40 L89,41 L84,45 L85.5,51 L80,48 L74.5,51 L76,45 L71,41 L77.5,40 Z" fill="#ffe047" className="xmas-star-breathe" />
      {/* Drifting snow particles inside globe */}
      <g className="xmas-float-particle-1" fill="#ffffff">
        <circle cx="56" cy="56" r="2.5" />
        <circle cx="104" cy="66" r="2.2" />
        <circle cx="66" cy="82" r="2" />
      </g>
      <g className="xmas-float-particle-2" fill="#fff8c9">
        <circle cx="96" cy="52" r="2.3" />
        <circle cx="52" cy="76" r="2" />
      </g>
      {/* Glass curved highlight */}
      <path d="M48,54 A38,38 0 0,1 74,38" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.72" />
      {/* Red & gold pedestal base */}
      <path d="M44,114 L116,114 L122,138 Q80,146 38,138 Z" fill={`url(#${uid}-gbase)`} stroke="#780d17" strokeWidth="1.6" />
      <rect x="44" y="110" width="72" height="8" rx="4" fill="#ffd866" stroke="#a66f0e" strokeWidth="1.2" />
      <rect x="64" y="122" width="32" height="10" rx="3" fill="#fff0a6" stroke="#b57a16" strokeWidth="1" />
    </g>
  )
}
