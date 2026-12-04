import { useId, type CSSProperties } from 'react'
import { DRESSUP_BACKGROUNDS } from './backgrounds'

function PalaceScene({ prefix }: { prefix: string }) {
  const sky = `${prefix}-sky`
  const wall = `${prefix}-wall`
  const floor = `${prefix}-floor`
  const gold = `${prefix}-gold`
  const drape = `${prefix}-drape`
  const beam = `${prefix}-beam`
  const blur = `${prefix}-blur`

  return (
    <svg viewBox="0 0 800 1200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8ed4ff" />
          <stop offset="0.6" stopColor="#d9f1ff" />
          <stop offset="1" stopColor="#fff3d6" />
        </linearGradient>
        <linearGradient id={wall} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff7e8" />
          <stop offset="0.55" stopColor="#f5e2c6" />
          <stop offset="1" stopColor="#e4c59e" />
        </linearGradient>
        <linearGradient id={floor} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f8ebd5" />
          <stop offset="0.45" stopColor="#eed5b1" />
          <stop offset="1" stopColor="#d7b488" />
        </linearGradient>
        <linearGradient id={gold} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff4be" />
          <stop offset="0.45" stopColor="#ecc058" />
          <stop offset="1" stopColor="#b98324" />
        </linearGradient>
        <linearGradient id={drape} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8d1b3c" />
          <stop offset="0.35" stopColor="#cf3662" />
          <stop offset="0.7" stopColor="#a72249" />
          <stop offset="1" stopColor="#6c112b" />
        </linearGradient>
        <linearGradient id={beam} x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0" stopColor="#fff7d6" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff7d6" stopOpacity="0" />
        </linearGradient>
        <filter id={blur}><feGaussianBlur stdDeviation="4" /></filter>
      </defs>

      {/* Palace backdrop wall */}
      <rect width="800" height="1200" fill={`url(#${wall})`} />

      {/* Tall arched cathedral windows */}
      {[160, 400, 640].map((cx) => (
        <g key={cx}>
          <path d={`M${cx - 88} 820 V290 A88 125 0 0 1 ${cx + 88} 290 V820 Z`} fill={`url(#${sky})`} stroke={`url(#${gold})`} strokeWidth="10" />
          {/* Soft clouds outside */}
          <g fill="#ffffff" opacity="0.75" filter={`url(#${blur})`}>
            <ellipse cx={cx - 24} cy="340" rx="46" ry="18" />
            <ellipse cx={cx + 28} cy="380" rx="52" ry="16" />
          </g>
          {/* Ornate mullions */}
          <line x1={cx} y1="168" x2={cx} y2="820" stroke={`url(#${gold})`} strokeWidth="5" />
          <line x1={cx - 88} y1="440" x2={cx + 88} y2="440" stroke={`url(#${gold})`} strokeWidth="4" />
          <line x1={cx - 88} y1="620" x2={cx + 88} y2="620" stroke={`url(#${gold})`} strokeWidth="4" />
        </g>
      ))}

      {/* Marble floor with perspective gold inlay */}
      <polygon points="0,810 800,810 800,1200 0,1200" fill={`url(#${floor})`} />
      <line x1="0" y1="810" x2="800" y2="810" stroke={`url(#${gold})`} strokeWidth="6" />
      {[-280, -140, 0, 140, 280, 420].map((dx) => (
        <line key={dx} x1={400 + dx * 0.45} y1="810" x2={400 + dx * 1.45} y2="1200" stroke="#ffffff" strokeWidth="2" opacity="0.45" />
      ))}
      <ellipse cx="400" cy="1010" rx="260" ry="72" fill="none" stroke={`url(#${gold})`} strokeWidth="5" opacity="0.72" />
      <ellipse cx="400" cy="1010" rx="210" ry="54" fill="#fffaf0" opacity="0.34" />

      {/* Marble columns */}
      {[56, 280, 520, 744].map((cx) => (
        <g key={cx}>
          <rect x={cx - 32} y="150" width="64" height="675" fill="#fdf6eb" stroke="#dfcaa9" strokeWidth="2" />
          <rect x={cx - 24} y="155" width="14" height="665" fill="#ffffff" opacity="0.65" />
          <rect x={cx + 12} y="155" width="12" height="665" fill="#dec39d" opacity="0.55" />
          <rect x={cx - 42} y="135" width="84" height="24" rx="6" fill={`url(#${gold})`} />
          <rect x={cx - 40} y="810" width="80" height="26" rx="5" fill={`url(#${gold})`} />
        </g>
      ))}

      {/* Crimson royal velvet drapes */}
      <path d="M0 0 H210 C170 210 132 390 65 560 C115 710 120 820 110 920 H0 Z" fill={`url(#${drape})`} />
      <path d="M800 0 H590 C630 210 668 390 735 560 C685 710 680 820 690 920 H800 Z" fill={`url(#${drape})`} />
      <path d="M62 558 Q135 566 158 532" fill="none" stroke={`url(#${gold})`} strokeWidth="10" strokeLinecap="round" />
      <path d="M738 558 Q665 566 642 532" fill="none" stroke={`url(#${gold})`} strokeWidth="10" strokeLinecap="round" />

      {/* Sparkling crystal chandelier */}
      <g transform="translate(400 72)">
        <line x1="0" y1="-72" x2="0" y2="42" stroke={`url(#${gold})`} strokeWidth="6" />
        <ellipse cx="0" cy="48" rx="140" ry="26" fill="none" stroke={`url(#${gold})`} strokeWidth="6" />
        <ellipse cx="0" cy="96" rx="95" ry="20" fill="none" stroke={`url(#${gold})`} strokeWidth="5" />
        {[-128, -76, -26, 26, 76, 128].map((x) => (
          <g key={x} transform={`translate(${x} 44)`}>
            <ellipse cx="0" cy="-14" rx="8" ry="15" fill="#fff8d6" />
            <circle cx="0" cy="-14" r="22" fill="#ffe89e" opacity="0.28" />
            <path d="M0 10 L7 28 L0 40 L-7 28 Z" fill="#e6f7ff" opacity="0.85" />
          </g>
        ))}
        <path d="M0 116 L12 146 L0 166 L-12 146 Z" fill="#e8f9ff" opacity="0.92" />
      </g>

      {/* Warm golden sunbeams & bokeh */}
      <polygon points="100,140 310,140 580,1150 260,1150" fill={`url(#${beam})`} />
      <polygon points="360,120 530,120 790,1080 540,1080" fill={`url(#${beam})`} opacity="0.7" />
      <g fill="#fff8d6" opacity="0.62">
        <circle cx="210" cy="310" r="10" />
        <circle cx="595" cy="260" r="14" />
        <circle cx="310" cy="520" r="8" />
        <circle cx="510" cy="470" r="11" />
        <circle cx="170" cy="740" r="9" />
        <circle cx="640" cy="690" r="12" />
      </g>
    </svg>
  )
}

function SchoolScene({ prefix }: { prefix: string }) {
  const sky = `${prefix}-sky`
  const grass = `${prefix}-grass`
  const brick = `${prefix}-brick`
  const walk = `${prefix}-walk`
  const blur = `${prefix}-blur`

  return (
    <svg viewBox="0 0 800 1200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={sky} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5ec0ff" />
          <stop offset="0.58" stopColor="#a9e2ff" />
          <stop offset="1" stopColor="#e8f9ff" />
        </linearGradient>
        <linearGradient id={grass} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8bd85b" />
          <stop offset="1" stopColor="#5eb544" />
        </linearGradient>
        <linearGradient id={brick} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d9875e" />
          <stop offset="1" stopColor="#a65738" />
        </linearGradient>
        <linearGradient id={walk} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f5ddc0" />
          <stop offset="1" stopColor="#dfba91" />
        </linearGradient>
        <filter id={blur}><feGaussianBlur stdDeviation="3.5" /></filter>
      </defs>

      {/* Bright sunny sky & fluffy clouds */}
      <rect width="800" height="700" fill={`url(#${sky})`} />
      <g fill="#ffffff" opacity="0.88" filter={`url(#${blur})`}>
        <ellipse cx="160" cy="145" rx="115" ry="38" />
        <ellipse cx="220" cy="130" rx="75" ry="32" />
        <ellipse cx="590" cy="180" rx="135" ry="42" />
        <ellipse cx="660" cy="160" rx="85" ry="34" />
      </g>

      {/* Distant school building (Barbee Graduation Campus inspired) */}
      <g opacity="0.95">
        <rect x="30" y="325" width="380" height="315" rx="8" fill="#f7efe3" stroke="#d8c8b3" strokeWidth="4" />
        <polygon points="15,330 220,248 425,330" fill="#c95b59" stroke="#9d3c3b" strokeWidth="4" />
        <rect x="172" y="290" width="96" height="350" fill="#ffffff" stroke="#d8c8b3" strokeWidth="3" />
        <circle cx="220" cy="340" r="24" fill="#fffdf6" stroke="#d7a846" strokeWidth="5" />
        <line x1="220" y1="340" x2="220" y2="324" stroke="#6c5234" strokeWidth="3" strokeLinecap="round" />
        <line x1="220" y1="340" x2="232" y2="345" stroke="#6c5234" strokeWidth="3" strokeLinecap="round" />
        {[65, 118, 292, 345].map((wx) => (
          <g key={wx}>
            <rect x={wx} y="378" width="38" height="62" rx="4" fill="#9fd7f7" stroke="#ffffff" strokeWidth="4" />
            <rect x={wx} y="476" width="38" height="62" rx="4" fill="#9fd7f7" stroke="#ffffff" strokeWidth="4" />
          </g>
        ))}
        <path d="M188 640 V510 A32 32 0 0 1 252 510 V640 Z" fill="#82c4ec" stroke="#ffffff" strokeWidth="5" />

        {/* Arched red-roofed gymnasium on right */}
        <path d="M470 430 Q650 285 830 430 V640 H470 Z" fill="#e9eff6" stroke="#c3d0df" strokeWidth="4" />
        <path d="M460 430 Q650 272 840 430" fill="none" stroke="#c74e53" strokeWidth="18" />
        {[515, 585, 655, 725].map((gx) => (
          <rect key={gx} x={gx} y="468" width="48" height="96" rx="6" fill="#a8d8f5" stroke="#ffffff" strokeWidth="4" />
        ))}
      </g>

      {/* Lush sunlit sports lawn */}
      <rect x="0" y="615" width="800" height="250" fill={`url(#${grass})`} />
      <line x1="40" y1="675" x2="760" y2="675" stroke="#ffffff" strokeWidth="4" opacity="0.45" />
      <line x1="0" y1="735" x2="800" y2="735" stroke="#ffffff" strokeWidth="3" opacity="0.35" />

      {/* Warm paved brick campus walkway */}
      <polygon points="0,855 800,855 800,1200 0,1200" fill={`url(#${walk})`} />
      {[895, 945, 1005, 1075, 1150].map((y) => (
        <line key={y} x1="0" y1={y} x2="800" y2={y} stroke="#c89a70" strokeWidth="2.5" opacity="0.55" />
      ))}
      {[-320, -160, 0, 160, 320].map((dx) => (
        <line key={dx} x1={400 + dx * 0.55} y1="855" x2={400 + dx * 1.45} y2="1200" stroke="#c89a70" strokeWidth="2.5" opacity="0.5" />
      ))}

      {/* Foreground red-brick planters & sunlit bushes */}
      <rect x="0" y="790" width="210" height="92" rx="6" fill={`url(#${brick})`} stroke="#8d462b" strokeWidth="3" />
      <rect x="0" y="782" width="218" height="16" rx="4" fill="#ecd5bc" />
      <rect x="590" y="790" width="210" height="92" rx="6" fill={`url(#${brick})`} stroke="#8d462b" strokeWidth="3" />
      <rect x="582" y="782" width="218" height="16" rx="4" fill="#ecd5bc" />

      <g fill="#5cb846">
        <circle cx="48" cy="748" r="56" />
        <circle cx="122" cy="756" r="48" />
        <circle cx="178" cy="766" r="38" />
        <circle cx="628" cy="762" r="42" />
        <circle cx="696" cy="752" r="52" />
        <circle cx="766" cy="744" r="58" />
      </g>
      <g fill="#9fe368" opacity="0.72">
        <circle cx="42" cy="730" r="32" />
        <circle cx="116" cy="738" r="28" />
        <circle cx="688" cy="734" r="30" />
        <circle cx="758" cy="726" r="34" />
      </g>

      {/* Sunlit tree canopy corners & floating graduation confetti / balloons */}
      <g fill="#4ca63e" opacity="0.88">
        <circle cx="42" cy="58" r="105" />
        <circle cx="145" cy="24" r="78" />
        <circle cx="765" cy="48" r="95" />
      </g>
      <g fill="#8ee060" opacity="0.6">
        <circle cx="70" cy="86" r="56" />
        <circle cx="740" cy="74" r="48" />
      </g>
      <g filter={`url(#${blur})`} opacity="0.75">
        <ellipse cx="64" cy="245" rx="28" ry="34" fill="#ffe066" />
        <ellipse cx="744" cy="310" rx="28" ry="34" fill="#c084fc" />
        <ellipse cx="716" cy="410" rx="24" ry="30" fill="#7dd3fc" />
      </g>
      <g opacity="0.82">
        <rect x="195" y="210" width="12" height="7" rx="2" fill="#ff7eb6" transform="rotate(24 195 210)" />
        <rect x="540" y="240" width="12" height="7" rx="2" fill="#ffe066" transform="rotate(-18 540 240)" />
        <rect x="640" y="540" width="12" height="7" rx="2" fill="#7dd3fc" transform="rotate(35 640 540)" />
        <rect x="150" y="510" width="12" height="7" rx="2" fill="#c084fc" transform="rotate(-28 150 510)" />
      </g>
    </svg>
  )
}

function BedroomScene({ prefix }: { prefix: string }) {
  const wall = `${prefix}-wall`
  const floor = `${prefix}-floor`
  const curtain = `${prefix}-curtain`
  const gold = `${prefix}-gold`
  const blur = `${prefix}-blur`

  return (
    <svg viewBox="0 0 800 1200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id={wall} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffeaf3" />
          <stop offset="0.6" stopColor="#ffd7e8" />
          <stop offset="1" stopColor="#f5c0d8" />
        </linearGradient>
        <linearGradient id={floor} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6dcc2" />
          <stop offset="1" stopColor="#dfba96" />
        </linearGradient>
        <linearGradient id={curtain} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff8fb" stopOpacity="0.95" />
          <stop offset="0.5" stopColor="#ffd6e8" stopOpacity="0.82" />
          <stop offset="1" stopColor="#f6b6d4" stopOpacity="0.92" />
        </linearGradient>
        <linearGradient id={gold} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff3c4" />
          <stop offset="0.5" stopColor="#ecc365" />
          <stop offset="1" stopColor="#c59436" />
        </linearGradient>
        <filter id={blur}><feGaussianBlur stdDeviation="5" /></filter>
      </defs>

      {/* Soft pastel wallpaper with subtle stripes */}
      <rect width="800" height="845" fill={`url(#${wall})`} />
      {Array.from({ length: 16 }, (_, i) => (
        <rect key={i} x={i * 52} y="0" width="22" height="845" fill="#ffffff" opacity="0.22" />
      ))}
      <rect x="0" y="780" width="800" height="65" fill="#fff8fa" stroke="#e9c4d6" strokeWidth="3" />

      {/* Warm polished wooden floor + plush pastel oval rug */}
      <rect x="0" y="845" width="800" height="355" fill={`url(#${floor})`} />
      {[895, 955, 1020, 1095, 1170].map((y) => (
        <line key={y} x1="0" y1={y} x2="800" y2={y} stroke="#cba17a" strokeWidth="2" opacity="0.45" />
      ))}
      <ellipse cx="400" cy="1030" rx="310" ry="96" fill="#fff0f6" stroke="#f3b6d0" strokeWidth="8" />
      <ellipse cx="400" cy="1030" rx="275" ry="76" fill="none" stroke="#ffffff" strokeWidth="4" strokeDasharray="8 8" />

      {/* Sunlit tall princess window (center-right) */}
      <g>
        <path d="M475 680 V235 A110 110 0 0 1 695 235 V680 Z" fill="#b9e6ff" stroke="#ffffff" strokeWidth="14" />
        <ellipse cx="555" cy="290" rx="52" ry="18" fill="#ffffff" opacity="0.82" filter={`url(#${blur})`} />
        <ellipse cx="628" cy="340" rx="46" ry="16" fill="#ffffff" opacity="0.78" filter={`url(#${blur})`} />
        <line x1="585" y1="125" x2="585" y2="680" stroke="#ffffff" strokeWidth="8" />
        <line x1="475" y1="420" x2="695" y2="420" stroke="#ffffff" strokeWidth="8" />
        {/* Sheer flowing curtains */}
        <path d="M455 125 H560 C535 280 515 440 482 545 C508 640 510 730 500 810 H455 Z" fill={`url(#${curtain})`} />
        <path d="M715 125 H610 C635 280 655 440 688 545 C662 640 660 730 670 810 H715 Z" fill={`url(#${curtain})`} />
      </g>

      {/* Princess canopy bed on the left */}
      <g>
        {/* Canopy crown & drapes */}
        <path d="M40 165 Q185 110 330 165 L350 760 H20 Z" fill="#fff5f9" opacity="0.65" />
        <path d="M40 165 Q185 120 330 165" fill="none" stroke={`url(#${gold})`} strokeWidth="10" />
        <path d="M185 115 L198 145 L172 145 Z" fill={`url(#${gold})`} />
        {/* Headboard */}
        <path d="M55 620 V500 Q185 435 315 500 V620 Z" fill="#ffd2e4" stroke={`url(#${gold})`} strokeWidth="8" />
        {/* Fluffy pillows */}
        <ellipse cx="135" cy="605" rx="62" ry="34" fill="#ffffff" stroke="#f0c4d7" strokeWidth="3" />
        <ellipse cx="235" cy="605" rx="62" ry="34" fill="#ffe6f0" stroke="#f0c4d7" strokeWidth="3" />
        {/* Plush bed quilt */}
        <rect x="42" y="625" width="286" height="175" rx="22" fill="#f69ec2" stroke="#e07aa5" strokeWidth="4" />
        <path d="M42 685 Q185 718 328 685 V775 Q185 805 42 775 Z" fill="#ffffff" opacity="0.88" />
      </g>

      {/* Chic white-and-gold vanity mirror on far right */}
      <g transform="translate(650 560)">
        <ellipse cx="52" cy="110" rx="54" ry="74" fill="#e6f6ff" stroke={`url(#${gold})`} strokeWidth="9" />
        <path d="M22 72 L62 128" stroke="#ffffff" strokeWidth="10" opacity="0.55" strokeLinecap="round" />
        <rect x="-15" y="192" width="135" height="22" rx="8" fill="#ffffff" stroke="#e4c6d4" strokeWidth="3" />
        <rect x="0" y="214" width="16" height="110" rx="4" fill="#ffffff" stroke="#e4c6d4" strokeWidth="2" />
        <rect x="92" y="214" width="16" height="110" rx="4" fill="#ffffff" stroke="#e4c6d4" strokeWidth="2" />
        {/* Perfume bottles */}
        <rect x="18" y="164" width="18" height="26" rx="5" fill="#ff9ec8" />
        <circle cx="27" cy="158" r="5" fill={`url(#${gold})`} />
        <rect x="46" y="170" width="16" height="20" rx="5" fill="#a8e2ff" />
      </g>

      {/* Warm fairy-light garland & bokeh glow */}
      <path d="M0 190 Q200 265 400 205 Q600 270 800 185" fill="none" stroke={`url(#${gold})`} strokeWidth="3" opacity="0.7" />
      {[80, 175, 275, 380, 485, 595, 705].map((x, idx) => {
        const y = idx % 2 === 0 ? 225 : 242
        return (
          <g key={x}>
            <circle cx={x} cy={y} r="18" fill="#ffeaa7" opacity="0.34" filter={`url(#${blur})`} />
            <circle cx={x} cy={y} r="6" fill="#fffdf0" />
          </g>
        )
      })}
    </svg>
  )
}

export default function BackgroundGraphic({
  itemId,
  className = '',
  style
}: {
  itemId: string
  className?: string
  style?: CSSProperties
}) {
  const prefix = `bg-${useId().replace(/:/g, '')}`
  const config = DRESSUP_BACKGROUNDS[itemId]
  if (!config) return null

  if (config.theme === 'garden' || config.theme === 'amusement') {
    return (
      <img
        className={`dressup-bg-media ${className}`}
        style={style}
        src={config.src}
        alt=""
        aria-hidden="true"
      />
    )
  }

  return (
    <div className={`dressup-bg-media dressup-bg-vector ${className}`} style={style} aria-hidden="true">
      {config.theme === 'palace' && <PalaceScene prefix={prefix} />}
      {config.theme === 'school' && <SchoolScene prefix={prefix} />}
      {config.theme === 'bedroom' && <BedroomScene prefix={prefix} />}
    </div>
  )
}
