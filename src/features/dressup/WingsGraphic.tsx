import { useId, type CSSProperties } from 'react'

export type WingId =
  | 'wings-honey'
  | 'wings-sakura'
  | 'wings-angel'
  | 'wings-crystal'
  | 'wings-galaxy'
  | 'wings-phoenix'

interface WingsGraphicProps {
  itemId: string
  mode?: 'scene' | 'thumbnail'
  className?: string
  style?: CSSProperties
}

/**
 * Renders one symmetric half-wing in local coordinates where (0, 0) is the
 * shoulder-blade root and the wing extends to the RIGHT (+x).
 * The left wing mirrors it cleanly with scale(-1, 1) around its own root!
 */
function SingleWingArt({
  itemId,
  uid
}: {
  itemId: string
  uid: string
}) {
  // 1. 小蜜蜂薄纱翼 — Rounded translucent honey-gold gossamer fairy wings
  if (itemId === 'wings-honey') {
    return (
      <g>
        {/* Lower rounded lobe */}
        <path
          d="M0,18 C62,14 148,54 176,128 C190,168 152,202 106,184 C62,166 26,112 0,58 Z"
          fill={`url(#${uid}-honey-low)`}
          stroke="#d99a26"
          strokeWidth="4.5"
        />
        {/* Upper gossamer lobe */}
        <path
          d="M0,0 C74,-124 234,-154 276,-78 C302,-30 256,42 178,66 C112,86 44,54 0,24 Z"
          fill={`url(#${uid}-honey-up)`}
          stroke="#d99a26"
          strokeWidth="5"
        />
        {/* Delicate golden filigree veins */}
        <g fill="none" stroke="#fff4c4" strokeWidth="3.5" strokeLinecap="round" opacity="0.85">
          <path d="M18,-10 C98,-64 188,-84 244,-54" />
          <path d="M24,4 C110,-22 184,-20 232,2" />
          <path d="M22,22 C86,36 144,62 174,104" />
          <path d="M16,38 C64,74 106,116 124,158" />
        </g>
        {/* Pearl highlight sheen */}
        <ellipse cx="152" cy="-58" rx="46" ry="16" transform="rotate(-14 152 -58)" fill="#ffffff" opacity="0.45" />
      </g>
    )
  }

  // 2. 樱花精灵蝶翼 — Sakura-pink & lilac scalloped butterfly fairy wings
  if (itemId === 'wings-sakura') {
    return (
      <g>
        {/* Lower trailing butterfly lobe */}
        <path
          d="M0,26 C72,22 174,78 202,172 C216,220 184,264 136,246 C86,228 42,158 0,76 Z"
          fill={`url(#${uid}-sakura-low)`}
          stroke="#b8588c"
          strokeWidth="5"
        />
        {/* Upper sweeping sakura butterfly wing */}
        <path
          d="M0,-4 C78,-156 264,-196 322,-112 C352,-68 318,22 232,62 C158,96 66,70 0,32 Z"
          fill={`url(#${uid}-sakura-up)`}
          stroke="#b8588c"
          strokeWidth="5.5"
        />
        {/* Inner translucent veil & veins */}
        <g fill="none" stroke="#fff2f8" strokeWidth="3.5" strokeLinecap="round" opacity="0.82">
          <path d="M20,-18 C118,-92 222,-114 286,-76" />
          <path d="M26,2 C128,-32 216,-24 274,6" />
          <path d="M24,30 C96,52 152,102 176,174" />
        </g>
        {/* Cute sakura blossom motif & silver sparkle dots */}
        <g transform="translate(216, -64)" fill="#fff5fa" opacity="0.88">
          <circle cx="0" cy="-14" r="10" />
          <circle cx="13" cy="-4" r="10" />
          <circle cx="8" cy="11" r="10" />
          <circle cx="-8" cy="11" r="10" />
          <circle cx="-13" cy="-4" r="10" />
          <circle cx="0" cy="0" r="7" fill="#ffe082" />
        </g>
        <circle cx="272" cy="-22" r="8" fill="#ffffff" opacity="0.75" />
        <circle cx="152" cy="164" r="11" fill="#ffe6f2" opacity="0.8" />
        <circle cx="122" cy="196" r="6" fill="#ffffff" opacity="0.75" />
      </g>
    )
  }

  // 3. 雪绒纯白天使翼 — Multi-layered plush snow-white feathered angel wings with soft golden tips
  if (itemId === 'wings-angel') {
    const outerFeathers = [
      { d: 'M12,-34 C118,-174 284,-216 376,-168 C338,-102 254,-62 162,-28 Z' },
      { d: 'M24,-10 C138,-112 292,-128 364,-72 C314,-18 228,8 140,12 Z' },
      { d: 'M28,16 C138,-48 268,-40 326,22 C272,62 192,66 116,46 Z' },
      { d: 'M22,42 C122,12 224,36 274,104 C222,130 148,118 88,82 Z' },
      { d: 'M14,66 C98,66 176,106 212,174 C160,188 96,160 52,112 Z' },
      { d: 'M6,86 C72,110 124,162 146,228 C100,228 52,190 20,132 Z' }
    ]
    const midFeathers = [
      { d: 'M6,-24 C92,-122 214,-146 280,-108 C238,-56 168,-26 98,-8 Z' },
      { d: 'M12,4 C102,-56 208,-58 258,-12 C210,28 140,38 76,26 Z' },
      { d: 'M10,32 C92,10 174,32 212,86 C164,108 102,96 54,64 Z' },
      { d: 'M4,56 C68,66 126,104 150,158 C108,166 58,136 24,94 Z' }
    ]
    return (
      <g>
        {/* Outer long angelic flight feathers */}
        {outerFeathers.map((f, i) => (
          <path key={`o-${i}`} d={f.d} fill={`url(#${uid}-angel-outer)`} stroke="#c8d6eb" strokeWidth="4.2" />
        ))}
        {/* Mid layered coverts */}
        {midFeathers.map((f, i) => (
          <path key={`m-${i}`} d={f.d} fill={`url(#${uid}-angel-mid)`} stroke="#d4e0f0" strokeWidth="3.6" />
        ))}
        {/* Soft golden-white shoulder crest */}
        <path
          d="M0,-26 C64,-82 148,-84 190,-42 C152,-8 92,16 14,22 Z"
          fill="#ffffff"
          stroke="#f0d99c"
          strokeWidth="3.5"
        />
        {/* Golden light feather-tip glints */}
        <circle cx="348" cy="-152" r="10" fill="#fff4bd" className="xmas-twinkle" />
        <circle cx="336" cy="-58" r="8" fill="#fff4bd" className="xmas-twinkle xmas-delay-2" />
      </g>
    )
  }

  // 4. 琉璃幻彩精灵翼 — Translucent stained-glass ice-blue/violet crystal butterfly wings with gold filigree & hanging gems
  if (itemId === 'wings-crystal') {
    return (
      <g>
        {/* Lower pointed crystal tail wing */}
        <path
          d="M0,26 C84,18 206,76 242,202 C256,252 216,308 164,284 C104,256 48,164 0,76 Z"
          fill={`url(#${uid}-cry-low)`}
          stroke={`url(#${uid}-gold)`}
          strokeWidth="6"
        />
        {/* Upper sweeping pointed crystal fairy wing */}
        <path
          d="M0,-8 C86,-196 302,-248 394,-166 C428,-134 388,-18 292,48 C202,110 78,84 0,34 Z"
          fill={`url(#${uid}-cry-up)`}
          stroke={`url(#${uid}-gold)`}
          strokeWidth="6.5"
        />
        {/* Golden lace stained-glass ribs */}
        <g fill="none" stroke={`url(#${uid}-gold)`} strokeWidth="4.2" strokeLinecap="round" opacity="0.92">
          <path d="M18,-22 C134,-126 266,-156 356,-132" />
          <path d="M24,0 C148,-56 264,-54 342,-28" />
          <path d="M24,24 C128,16 218,36 276,66" />
          <path d="M18,46 C106,84 172,156 204,242" />
          {/* Decorative gold lace loops */}
          <ellipse cx="236" cy="-78" rx="46" ry="22" transform="rotate(-18 236 -78)" strokeWidth="3.5" />
          <ellipse cx="148" cy="146" rx="28" ry="18" transform="rotate(38 148 146)" strokeWidth="3.2" />
        </g>
        {/* Iridescent crystal shimmer facets */}
        <polygon points="184,-104 236,-116 218,-74 166,-68" fill="#ffffff" opacity="0.38" className="xmas-tinsel-shimmer" />
        <polygon points="274,-68 326,-86 308,-38 258,-28" fill="#ffffff" opacity="0.32" className="xmas-tinsel-shimmer" />
        {/* Dangling teardrop crystal gem at lower wing tip */}
        <g transform="translate(198, 286)">
          <line x1="0" y1="-16" x2="0" y2="6" stroke="#ffe173" strokeWidth="3" />
          <polygon points="0,4 14,26 0,46 -14,26" fill="#9ceeff" stroke="#ffffff" strokeWidth="2.5" className="xmas-twinkle" />
        </g>
      </g>
    )
  }

  // 5. 星河月光仙女翼 — Grand cosmic nebula fairy wings with constellations, crescent moon & star charms
  if (itemId === 'wings-galaxy') {
    return (
      <g>
        {/* Lower cosmic veil lobe */}
        <path
          d="M0,30 C92,24 226,90 264,228 C278,280 232,336 174,308 C108,276 52,174 0,80 Z"
          fill={`url(#${uid}-gal-low)`}
          stroke={`url(#${uid}-gold)`}
          strokeWidth="6.5"
        />
        {/* Upper grand sweeping nebula wing */}
        <path
          d="M0,-12 C94,-214 332,-268 424,-180 C456,-148 416,-16 312,56 C214,124 84,92 0,36 Z"
          fill={`url(#${uid}-gal-up)`}
          stroke={`url(#${uid}-gold)`}
          strokeWidth="7"
        />
        {/* Nebula swirl & golden starlight veins */}
        <path
          d="M36,-32 C152,-128 286,-144 378,-108"
          fill="none"
          stroke="#ff9be2"
          strokeWidth="16"
          strokeLinecap="round"
          opacity="0.32"
          className="xmas-tinsel-shimmer"
        />
        <g fill="none" stroke="#ffe580" strokeWidth="3.8" strokeLinecap="round" opacity="0.88">
          <path d="M20,-24 C146,-136 286,-166 384,-140" />
          <path d="M26,4 C156,-48 278,-42 356,-14" />
          <path d="M20,50 C116,96 184,174 218,266" />
        </g>
        {/* Constellation stars inside wing */}
        {[
          { sx: 168, sy: -86, r: 6.5, cls: 'xmas-twinkle' },
          { sx: 256, sy: -118, r: 8, cls: 'xmas-twinkle xmas-delay-1' },
          { sx: 334, sy: -94, r: 6, cls: 'xmas-twinkle xmas-delay-2' },
          { sx: 278, sy: -36, r: 5.5, cls: 'xmas-twinkle xmas-delay-3' },
          { sx: 176, sy: 186, r: 7, cls: 'xmas-twinkle xmas-delay-1' }
        ].map((st, idx) => (
          <g key={idx} transform={`translate(${st.sx}, ${st.sy})`}>
            <path
              d={`M0,${-st.r * 1.9} L${st.r * 0.5},${-st.r * 0.5} L${st.r * 1.9},0 L${st.r * 0.5},${st.r * 0.5} L0,${st.r * 1.9} L${-st.r * 0.5},${st.r * 0.5} L${-st.r * 1.9},0 L${-st.r * 0.5},${-st.r * 0.5} Z`}
              fill="#fff8c9"
              className={st.cls}
            />
          </g>
        ))}
        {/* Hanging golden crescent moon charm */}
        <g transform="translate(342, 42)">
          <line x1="0" y1="-22" x2="0" y2="14" stroke="#ffe173" strokeWidth="3" />
          <path d="M12,16 A18,18 0 1,0 12,48 A14,14 0 1,1 12,16 Z" fill="#ffe678" stroke="#c78a16" strokeWidth="2" className="xmas-star-breathe" />
        </g>
      </g>
    )
  }

  // 6. 凤凰炽光皇家圣翼 — Ultimate 6-plume radiant rose-gold & flame-gold royal phoenix-angel wings
  const phoenixOuter = [
    'M12,-42 C136,-218 336,-270 444,-204 C396,-122 296,-72 184,-32 Z',
    'M24,-12 C158,-138 338,-156 424,-84 C362,-18 258,14 156,18 Z',
    'M28,20 C156,-56 308,-46 376,30 C312,78 216,84 128,58 Z',
    'M22,52 C138,18 258,48 314,132 C252,164 166,148 96,102 Z',
    'M14,80 C112,84 204,134 246,218 C184,236 108,198 56,138 Z',
    'M6,102 C82,136 144,202 170,286 C114,284 58,236 22,162 Z'
  ]
  const phoenixInner = [
    'M6,-28 C108,-148 252,-176 326,-126 C276,-64 192,-28 112,-8 Z',
    'M12,8 C118,-66 244,-66 302,-10 C244,38 162,48 86,32 Z',
    'M10,42 C106,18 202,44 246,112 C188,136 116,120 60,78 Z',
    'M4,70 C78,84 146,132 174,198 C124,208 66,170 26,116 Z'
  ]
  return (
    <g>
      {phoenixOuter.map((d, i) => (
        <path key={`po-${i}`} d={d} fill={`url(#${uid}-phx-outer)`} stroke="#ffe38c" strokeWidth="4.8" />
      ))}
      {phoenixInner.map((d, i) => (
        <path key={`pi-${i}`} d={d} fill={`url(#${uid}-phx-inner)`} stroke="#fff3c4" strokeWidth="4" />
      ))}
      {/* Golden flame filigree accents on shoulder crest */}
      <path
        d="M0,-34 C82,-108 190,-112 246,-54 C196,-8 116,22 18,30 Z"
        fill={`url(#${uid}-gold)`}
        stroke="#fff8d6"
        strokeWidth="3.5"
      />
      {/* Sparkling golden feather-tip gems */}
      <circle cx="412" cy="-184" r="12" fill="#fff6bf" className="xmas-twinkle" />
      <circle cx="394" cy="-70" r="10" fill="#ffd4f0" className="xmas-twinkle xmas-delay-1" />
      <circle cx="348" cy="36" r="9" fill="#fff6bf" className="xmas-twinkle xmas-delay-2" />
      <circle cx="164" cy="272" r="9" fill="#ffe082" className="xmas-twinkle xmas-delay-3" />
    </g>
  )
}

export default function WingsGraphic({
  itemId,
  mode = 'scene',
  className = '',
  style
}: WingsGraphicProps) {
  const rawId = useId()
  const uid = `wg-${rawId.replace(/[^a-zA-Z0-9]/g, '')}`

  const isThumb = mode === 'thumbnail'
  const viewBox = isThumb ? '20 120 984 740' : '0 0 1024 1536'

  // Tiered animation & glow profile
  const isFlapping =
    itemId === 'wings-angel' ||
    itemId === 'wings-crystal' ||
    itemId === 'wings-galaxy' ||
    itemId === 'wings-phoenix'
  const isRadiant = itemId === 'wings-galaxy' || itemId === 'wings-phoenix'

  const leftAnimClass =
    itemId === 'wings-angel'
      ? 'wings-flap-slow-left'
      : itemId === 'wings-crystal'
        ? 'wings-flap-fairy-left'
        : isRadiant
          ? 'wings-flap-grand-left'
          : 'wings-breathe-left'

  const rightAnimClass =
    itemId === 'wings-angel'
      ? 'wings-flap-slow-right'
      : itemId === 'wings-crystal'
        ? 'wings-flap-fairy-right'
        : isRadiant
          ? 'wings-flap-grand-right'
          : 'wings-breathe-right'

  const auraColor1 =
    itemId === 'wings-phoenix'
      ? '#ffe480'
      : itemId === 'wings-galaxy'
        ? '#b88cff'
        : itemId === 'wings-crystal'
          ? '#82e6ff'
          : '#fff3c4'
  const auraColor2 =
    itemId === 'wings-phoenix'
      ? '#ff7ab8'
      : itemId === 'wings-galaxy'
        ? '#68d4ff'
        : itemId === 'wings-crystal'
          ? '#d6a6ff'
          : '#ffe299'

  return (
    <svg
      viewBox={viewBox}
      className={`dressup-wings-svg ${className}`.trim()}
      style={style}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${uid}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff7bf" />
          <stop offset="48%" stopColor="#f5c23b" />
          <stop offset="100%" stopColor="#b87a14" />
        </linearGradient>
        <radialGradient id={`${uid}-aura`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={auraColor1} stopOpacity={isRadiant ? '0.68' : '0.45'} />
          <stop offset="55%" stopColor={auraColor2} stopOpacity={isRadiant ? '0.32' : '0.18'} />
          <stop offset="100%" stopColor={auraColor2} stopOpacity="0" />
        </radialGradient>
        {/* Honey */}
        <linearGradient id={`${uid}-honey-up`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fffbe0" stopOpacity="0.92" />
          <stop offset="55%" stopColor="#ffe07a" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#f5b83d" stopOpacity="0.88" />
        </linearGradient>
        <linearGradient id={`${uid}-honey-low`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff5cc" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#f2b84b" stopOpacity="0.84" />
        </linearGradient>
        {/* Sakura */}
        <linearGradient id={`${uid}-sakura-up`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff0f7" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#ffb3d4" stopOpacity="0.88" />
          <stop offset="100%" stopColor="#c78ce8" stopOpacity="0.92" />
        </linearGradient>
        <linearGradient id={`${uid}-sakura-low`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffe0ef" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#b382e0" stopOpacity="0.9" />
        </linearGradient>
        {/* Angel */}
        <linearGradient id={`${uid}-angel-outer`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="72%" stopColor="#eef5ff" />
          <stop offset="100%" stopColor="#fff0bd" />
        </linearGradient>
        <linearGradient id={`${uid}-angel-mid`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e3eeff" />
        </linearGradient>
        {/* Crystal */}
        <linearGradient id={`${uid}-cry-up`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e8faff" stopOpacity="0.92" />
          <stop offset="45%" stopColor="#7ee0ff" stopOpacity="0.8" />
          <stop offset="82%" stopColor="#c79cff" stopOpacity="0.84" />
          <stop offset="100%" stopColor="#8ef5e0" stopOpacity="0.88" />
        </linearGradient>
        <linearGradient id={`${uid}-cry-low`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#c7f2ff" stopOpacity="0.86" />
          <stop offset="100%" stopColor="#b88cff" stopOpacity="0.86" />
        </linearGradient>
        {/* Galaxy */}
        <linearGradient id={`${uid}-gal-up`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#35479c" stopOpacity="0.96" />
          <stop offset="46%" stopColor="#6c49b8" stopOpacity="0.92" />
          <stop offset="80%" stopColor="#d96ec4" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#ffe182" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id={`${uid}-gal-low`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2c3d8a" stopOpacity="0.94" />
          <stop offset="65%" stopColor="#7c4fc4" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#ff9bd2" stopOpacity="0.9" />
        </linearGradient>
        {/* Phoenix */}
        <linearGradient id={`${uid}-phx-outer`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fff7d6" />
          <stop offset="38%" stopColor="#ff9ec4" />
          <stop offset="74%" stopColor="#ff7a5c" />
          <stop offset="100%" stopColor="#ffd94a" />
        </linearGradient>
        <linearGradient id={`${uid}-phx-inner`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="55%" stopColor="#ffe0ec" />
          <stop offset="100%" stopColor="#ffc866" />
        </linearGradient>
      </defs>

      {/* Radiant glowing aura behind high-tier wings */}
      {isFlapping && (
        <ellipse
          cx="512"
          cy="455"
          rx={isRadiant ? 450 : 380}
          ry={isRadiant ? 310 : 250}
          fill={`url(#${uid}-aura)`}
          className="wings-glow-pulse"
        />
      )}

      {/* Celestial golden halo ring behind Phoenix wings */}
      {itemId === 'wings-phoenix' && (
        <g transform="translate(512, 435)">
          <circle
            cx="0"
            cy="0"
            r="165"
            fill="none"
            stroke={`url(#${uid}-gold)`}
            strokeWidth="7"
            strokeDasharray="24 14"
            opacity="0.72"
            className="wings-halo-spin"
          />
        </g>
      )}

      {/* Left Wing (mirrored around shoulder root x=474, y=440) */}
      <g transform="translate(474, 440)">
        <g className={leftAnimClass}>
          <g transform="scale(-1, 1)">
            <SingleWingArt itemId={itemId} uid={uid} />
          </g>
        </g>
      </g>

      {/* Right Wing (anchored at shoulder root x=550, y=440) */}
      <g transform="translate(550, 440)">
        <g className={rightAnimClass}>
          <SingleWingArt itemId={itemId} uid={uid} />
        </g>
      </g>

      {/* Floating glowing particles / starlight / golden feathers for high-tier wings */}
      {isFlapping && (
        <g>
          <g className="wings-particle-1" fill="#fff7be" stroke="#f0b83a" strokeWidth="2">
            <path d="M168,260 L176,282 L198,290 L176,298 L168,320 L160,298 L138,290 L160,282 Z" />
            <circle cx="842" cy="560" r="11" fill="#ffffff" stroke={auraColor1} />
          </g>
          <g className="wings-particle-2" fill="#ffd4f5" stroke="#d978c4" strokeWidth="2">
            <path d="M854,248 L862,270 L884,278 L862,286 L854,308 L846,286 L824,278 L846,270 Z" />
            <circle cx="182" cy="580" r="10" fill="#fff7be" stroke="#f0b83a" />
          </g>
          {isRadiant && (
            <g className="wings-particle-3">
              {/* Glowing drifting golden feathers */}
              <path d="M232,680 Q258,660 282,672 Q256,690 232,680 Z" fill="#ffe680" stroke="#ffffff" strokeWidth="2" />
              <path d="M792,664 Q766,644 742,656 Q768,674 792,664 Z" fill="#ffd4ec" stroke="#ffffff" strokeWidth="2" />
              <circle cx="290" cy="212" r="9" fill="#9ceeff" />
              <circle cx="734" cy="206" r="9" fill="#ffe880" />
            </g>
          )}
        </g>
      )}
    </svg>
  )
}
