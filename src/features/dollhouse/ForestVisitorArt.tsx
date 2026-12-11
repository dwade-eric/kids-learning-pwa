export type ForestAnimalId =
  | 'tiger'
  | 'pig'
  | 'rabbit'
  | 'fox'
  | 'elephant'
  | 'giraffe'
  | 'hedgehog'
  | 'lion'
  | 'snake'
  | 'sheep'
  | 'chicken'
  | 'dog'
  | 'mouse'
  | 'butterfly'
  | 'bear'
  | 'wolf'
  | 'zebra'

export interface ForestAnimal {
  id: ForestAnimalId
  name: string
}

export const FOREST_ANIMALS: ForestAnimal[] = [
  { id: 'tiger', name: '老虎' },
  { id: 'pig', name: '小猪' },
  { id: 'rabbit', name: '白兔' },
  { id: 'fox', name: '狐狸' },
  { id: 'elephant', name: '大象' },
  { id: 'giraffe', name: '长颈鹿' },
  { id: 'hedgehog', name: '刺猬' },
  { id: 'lion', name: '狮子' },
  { id: 'snake', name: '小蛇' },
  { id: 'sheep', name: '白羊' },
  { id: 'chicken', name: '小鸡' },
  { id: 'dog', name: '小狗' },
  { id: 'mouse', name: '小老鼠' },
  { id: 'butterfly', name: '蝴蝶' },
  { id: 'bear', name: '小熊' },
  { id: 'wolf', name: '小狼' },
  { id: 'zebra', name: '斑马' }
]

export function pickRandomForestAnimal(random: () => number = Math.random): ForestAnimal {
  const index = Math.min(FOREST_ANIMALS.length - 1, Math.floor(random() * FOREST_ANIMALS.length))
  return FOREST_ANIMALS[index]
}

/**
 * Hand-crafted storybook illustrations for all 17 forest visitors
 * strolling/fluttering across the meadow during hammock sleep.
 * Centered around (0, 0), facing right.
 */
export function ForestVisitorArt({ id }: { id: ForestAnimalId }) {
  switch (id) {
    case 'tiger':
      return (
        <g>
          <path className="pg-tiger-tail" d="M-54,-6 Q-78,-26 -68,-44" fill="none" stroke="#f59832" strokeWidth="9" strokeLinecap="round" />
          <path className="pg-tiger-tail" d="M-66,-22 L-58,-18 M-71,-34 L-63,-32" stroke="#3a2414" strokeWidth="3" strokeLinecap="round" />
          <rect x="-38" y="14" width="14" height="28" rx="6" fill="#f59832" stroke="#6b3e18" strokeWidth="2" />
          <rect x="-16" y="16" width="14" height="26" rx="6" fill="#e68222" stroke="#6b3e18" strokeWidth="2" />
          <rect x="14" y="16" width="14" height="26" rx="6" fill="#e68222" stroke="#6b3e18" strokeWidth="2" />
          <rect x="30" y="14" width="14" height="28" rx="6" fill="#f59832" stroke="#6b3e18" strokeWidth="2" />
          <ellipse cx="0" cy="2" rx="52" ry="25" fill="#f79c36" stroke="#6b3e18" strokeWidth="2.4" />
          <ellipse cx="2" cy="14" rx="34" ry="11" fill="#fff2d6" />
          <path d="M-26,-21 L-20,-6 L-14,-22 M-2,-23 L4,-7 L10,-22 M20,-20 L25,-6 L30,-18" fill="#3b2414" />
          <circle cx="48" cy="-12" r="24" fill="#f79c36" stroke="#6b3e18" strokeWidth="2.4" />
          <circle cx="33" cy="-32" r="8" fill="#f79c36" stroke="#6b3e18" strokeWidth="2" />
          <circle cx="33" cy="-32" r="4" fill="#ffd9b3" />
          <circle cx="62" cy="-32" r="8" fill="#f79c36" stroke="#6b3e18" strokeWidth="2" />
          <circle cx="62" cy="-32" r="4" fill="#ffd9b3" />
          <path d="M44,-35 L48,-24 L52,-35" fill="#3b2414" />
          <ellipse cx="52" cy="-4" rx="14" ry="10" fill="#fff5e0" />
          <circle cx="42" cy="-16" r="3" fill="#2a1a10" />
          <circle cx="58" cy="-16" r="3" fill="#2a1a10" />
          <polygon points="48,-9 56,-9 52,-4" fill="#e86f7c" />
        </g>
      )

    case 'pig':
      return (
        <g>
          {/* Curly piggy tail */}
          <path d="M-46,2 Q-60,-6 -54,-14 Q-48,-18 -46,-10" fill="none" stroke="#f29cb5" strokeWidth="4.5" strokeLinecap="round" />
          <rect x="-32" y="16" width="12" height="22" rx="5" fill="#f7b2c6" stroke="#9e5a70" strokeWidth="2" />
          <rect x="-12" y="18" width="12" height="20" rx="5" fill="#eba0b6" stroke="#9e5a70" strokeWidth="2" />
          <rect x="12" y="18" width="12" height="20" rx="5" fill="#eba0b6" stroke="#9e5a70" strokeWidth="2" />
          <rect x="26" y="16" width="12" height="22" rx="5" fill="#f7b2c6" stroke="#9e5a70" strokeWidth="2" />
          <ellipse cx="0" cy="4" rx="46" ry="27" fill="#ffc2d4" stroke="#9e5a70" strokeWidth="2.4" />
          <circle cx="42" cy="-6" r="22" fill="#ffc2d4" stroke="#9e5a70" strokeWidth="2.4" />
          <ellipse cx="28" cy="-24" rx="8" ry="11" transform="rotate(-18 28 -24)" fill="#f7a4be" stroke="#9e5a70" strokeWidth="2" />
          <ellipse cx="52" cy="-24" rx="8" ry="11" transform="rotate(18 52 -24)" fill="#f7a4be" stroke="#9e5a70" strokeWidth="2" />
          <ellipse cx="56" cy="-1" rx="11" ry="8" fill="#ff9bb8" stroke="#9e5a70" strokeWidth="2" />
          <circle cx="53" cy="-1" r="2" fill="#7a3b50" />
          <circle cx="59" cy="-1" r="2" fill="#7a3b50" />
          <circle cx="38" cy="-12" r="2.8" fill="#2a1a22" />
          <circle cx="50" cy="-12" r="2.8" fill="#2a1a22" />
        </g>
      )

    case 'rabbit':
      return (
        <g>
          {/* Fluffy cotton tail */}
          <circle cx="-38" cy="12" r="10" fill="#ffffff" stroke="#b8a8b8" strokeWidth="2" />
          <ellipse cx="-16" cy="24" rx="14" ry="8" fill="#f7f4f8" stroke="#9a8b9e" strokeWidth="2" />
          <ellipse cx="16" cy="26" rx="12" ry="7" fill="#ffffff" stroke="#9a8b9e" strokeWidth="2" />
          <ellipse cx="-4" cy="10" rx="34" ry="22" fill="#ffffff" stroke="#9a8b9e" strokeWidth="2.4" />
          {/* Tall white bunny ears */}
          <ellipse cx="18" cy="-34" rx="8" ry="24" transform="rotate(-10 18 -34)" fill="#ffffff" stroke="#9a8b9e" strokeWidth="2.2" />
          <ellipse cx="18" cy="-34" rx="4" ry="16" transform="rotate(-10 18 -34)" fill="#ffc9dc" />
          <ellipse cx="32" cy="-32" rx="8" ry="24" transform="rotate(10 32 -32)" fill="#ffffff" stroke="#9a8b9e" strokeWidth="2.2" />
          <ellipse cx="32" cy="-32" rx="4" ry="16" transform="rotate(10 32 -32)" fill="#ffc9dc" />
          <circle cx="28" cy="-4" r="20" fill="#ffffff" stroke="#9a8b9e" strokeWidth="2.4" />
          <circle cx="34" cy="-8" r="3" fill="#2a1e26" />
          <circle cx="46" cy="-2" r="3.2" fill="#ff8fb0" />
          <circle cx="38" cy="2" r="4" fill="#ffd2e2" opacity="0.7" />
        </g>
      )

    case 'fox':
      return (
        <g>
          {/* Bushy white-tipped fox tail */}
          <path d="M-38,8 Q-78,-14 -72,14 Q-58,30 -32,18 Z" fill="#f27d38" stroke="#7d3b14" strokeWidth="2.2" />
          <path d="M-72,14 Q-64,0 -56,6 Q-54,18 -64,22 Z" fill="#fffaf2" />
          <rect x="-28" y="16" width="11" height="24" rx="5" fill="#4a3428" />
          <rect x="18" y="16" width="11" height="24" rx="5" fill="#4a3428" />
          <ellipse cx="0" cy="6" rx="42" ry="20" fill="#f5823d" stroke="#7d3b14" strokeWidth="2.4" />
          <ellipse cx="10" cy="14" rx="22" ry="9" fill="#fff7ec" />
          {/* Pointed ears & clever fox head */}
          <polygon points="24,-18 28,-42 42,-22" fill="#f5823d" stroke="#7d3b14" strokeWidth="2" />
          <polygon points="44,-20 56,-40 60,-16" fill="#f5823d" stroke="#7d3b14" strokeWidth="2" />
          <path d="M22,-10 Q42,-28 66,-4 Q48,14 22,-10 Z" fill="#f5823d" stroke="#7d3b14" strokeWidth="2.4" />
          <path d="M36,4 Q50,12 66,-4 L52,-4 Z" fill="#fffaf2" />
          <circle cx="42" cy="-10" r="2.8" fill="#241812" />
          <circle cx="66" cy="-4" r="3.6" fill="#2a1d18" />
        </g>
      )

    case 'elephant':
      return (
        <g transform="scale(1.12)">
          <path d="M-54,0 Q-66,14 -60,24" fill="none" stroke="#8ea6be" strokeWidth="4" strokeLinecap="round" />
          <rect x="-40" y="14" width="16" height="26" rx="6" fill="#9cb2c9" stroke="#4d6278" strokeWidth="2" />
          <rect x="-16" y="16" width="16" height="24" rx="6" fill="#88a0b8" stroke="#4d6278" strokeWidth="2" />
          <rect x="10" y="16" width="16" height="24" rx="6" fill="#88a0b8" stroke="#4d6278" strokeWidth="2" />
          <rect x="28" y="14" width="16" height="26" rx="6" fill="#9cb2c9" stroke="#4d6278" strokeWidth="2" />
          <ellipse cx="0" cy="-2" rx="54" ry="32" fill="#a8bed4" stroke="#4d6278" strokeWidth="2.4" />
          {/* Cute curved trunk */}
          <path d="M62,-8 Q84,2 78,24 Q72,30 66,22" fill="none" stroke="#a8bed4" strokeWidth="13" strokeLinecap="round" />
          <path d="M62,-8 Q84,2 78,24 Q72,30 66,22" fill="none" stroke="#4d6278" strokeWidth="2" strokeLinecap="round" />
          <circle cx="46" cy="-14" r="24" fill="#a8bed4" stroke="#4d6278" strokeWidth="2.4" />
          {/* Big floppy elephant ear */}
          <ellipse cx="26" cy="-12" rx="18" ry="24" fill="#92aac2" stroke="#4d6278" strokeWidth="2.2" />
          <ellipse cx="26" cy="-12" rx="11" ry="15" fill="#e6c4d0" opacity="0.65" />
          <circle cx="52" cy="-18" r="3" fill="#1e2833" />
          {/* Little ivory tusk */}
          <path d="M58,-2 Q66,4 70,-2" fill="none" stroke="#fffef5" strokeWidth="4.5" strokeLinecap="round" />
        </g>
      )

    case 'giraffe':
      return (
        <g transform="translate(0, -16)">
          {/* Tall slender legs */}
          <rect x="-32" y="18" width="9" height="40" rx="4" fill="#f7c85c" stroke="#8a5e18" strokeWidth="1.8" />
          <rect x="-12" y="20" width="9" height="38" rx="4" fill="#e8b446" stroke="#8a5e18" strokeWidth="1.8" />
          <rect x="12" y="20" width="9" height="38" rx="4" fill="#e8b446" stroke="#8a5e18" strokeWidth="1.8" />
          <rect x="26" y="18" width="9" height="40" rx="4" fill="#f7c85c" stroke="#8a5e18" strokeWidth="1.8" />
          <ellipse cx="0" cy="6" rx="38" ry="20" fill="#ffd66b" stroke="#8a5e18" strokeWidth="2.2" />
          {/* Long graceful neck */}
          <path d="M22,0 L34,-68 L48,-66 L40,8 Z" fill="#ffd66b" stroke="#8a5e18" strokeWidth="2.2" />
          {/* Giraffe spots */}
          <circle cx="-14" cy="4" r="6" fill="#c47832" />
          <circle cx="6" cy="8" r="5" fill="#c47832" />
          <circle cx="34" cy="-22" r="4.5" fill="#c47832" />
          <circle cx="38" cy="-42" r="4" fill="#c47832" />
          {/* Ossicones & head */}
          <line x1="36" y1="-74" x2="34" y2="-86" stroke="#8a5e18" strokeWidth="3" strokeLinecap="round" />
          <line x1="46" y1="-74" x2="48" y2="-86" stroke="#8a5e18" strokeWidth="3" strokeLinecap="round" />
          <circle cx="34" cy="-87" r="3.5" fill="#8a5e18" />
          <circle cx="48" cy="-87" r="3.5" fill="#8a5e18" />
          <ellipse cx="48" cy="-68" rx="16" ry="11" fill="#ffd66b" stroke="#8a5e18" strokeWidth="2.2" />
          <circle cx="48" cy="-70" r="2.4" fill="#2a1c10" />
        </g>
      )

    case 'hedgehog':
      return (
        <g transform="translate(0, 12)">
          {/* Spiky warm brown quills */}
          <path
            d="M-40,14 L-44,0 L-34,-6 L-34,-20 L-20,-18 L-12,-28 L0,-22 L12,-26 L20,-14 L32,-10 L26,14 Z"
            fill="#8a6244"
            stroke="#4d321e"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          {/* Cream face & tummy */}
          <path d="M-24,14 C-14,-4 16,-8 40,8 C28,20 -10,22 -24,14 Z" fill="#f7dec2" stroke="#6e4b30" strokeWidth="2.2" />
          <circle cx="20" cy="4" r="2.6" fill="#241812" />
          <circle cx="41" cy="8" r="3.6" fill="#3a2418" />
          <circle cx="-16" cy="20" r="4.5" fill="#b88862" stroke="#5a3820" strokeWidth="1.5" />
          <circle cx="14" cy="20" r="4.5" fill="#b88862" stroke="#5a3820" strokeWidth="1.5" />
        </g>
      )

    case 'lion':
      return (
        <g>
          <path className="pg-tiger-tail" d="M-50,0 Q-74,-18 -66,-34" fill="none" stroke="#f0b64d" strokeWidth="6" strokeLinecap="round" />
          <circle cx="-66" cy="-36" r="7" fill="#b86b24" />
          <rect x="-34" y="14" width="13" height="26" rx="6" fill="#f0b64d" stroke="#7d4a16" strokeWidth="2" />
          <rect x="22" y="14" width="13" height="26" rx="6" fill="#f0b64d" stroke="#7d4a16" strokeWidth="2" />
          <ellipse cx="0" cy="4" rx="48" ry="24" fill="#f5c058" stroke="#7d4a16" strokeWidth="2.4" />
          {/* Fluffy golden-brown mane */}
          <circle cx="46" cy="-10" r="32" fill="#c97228" stroke="#7d4212" strokeWidth="2.4" />
          <circle cx="48" cy="-10" r="21" fill="#f5c058" stroke="#7d4a16" strokeWidth="2" />
          <circle cx="34" cy="-28" r="6.5" fill="#f5c058" stroke="#7d4a16" strokeWidth="1.8" />
          <circle cx="60" cy="-28" r="6.5" fill="#f5c058" stroke="#7d4a16" strokeWidth="1.8" />
          <circle cx="42" cy="-14" r="2.8" fill="#2a1a10" />
          <circle cx="56" cy="-14" r="2.8" fill="#2a1a10" />
          <polygon points="46,-7 54,-7 50,-2" fill="#8a441a" />
        </g>
      )

    case 'snake':
      return (
        <g transform="translate(0, 14)">
          <path
            d="M-64,14 Q-44,-8 -24,10 T16,8 T54,2"
            fill="none"
            stroke="#5cc264"
            strokeWidth="18"
            strokeLinecap="round"
          />
          <path
            d="M-64,14 Q-44,-8 -24,10 T16,8 T54,2"
            fill="none"
            stroke="#2f7a36"
            strokeWidth="2.2"
            strokeDasharray="6 8"
            strokeLinecap="round"
          />
          <ellipse cx="58" cy="0" rx="16" ry="12" fill="#6ad172" stroke="#2a6e30" strokeWidth="2.2" />
          <circle cx="62" cy="-4" r="3" fill="#1e2a1e" />
          <circle cx="63" cy="-5" r="1" fill="#ffffff" />
          {/* Cute little forked red tongue */}
          <path d="M74,2 L84,2 M84,2 L89,-2 M84,2 L89,6" stroke="#f05a6e" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )

    case 'sheep':
      return (
        <g>
          <rect x="-26" y="16" width="10" height="22" rx="4" fill="#5e524c" />
          <rect x="-8" y="18" width="10" height="20" rx="4" fill="#4a403b" />
          <rect x="10" y="18" width="10" height="20" rx="4" fill="#4a403b" />
          <rect x="22" y="16" width="10" height="22" rx="4" fill="#5e524c" />
          {/* Fluffy white wool cloud body */}
          <g fill="#ffffff" stroke="#b8b0a8" strokeWidth="2.2">
            <circle cx="-26" cy="4" r="18" />
            <circle cx="-4" cy="-8" r="20" />
            <circle cx="20" cy="2" r="19" />
            <circle cx="0" cy="12" r="18" />
          </g>
          <ellipse cx="0" cy="4" rx="34" ry="18" fill="#ffffff" />
          {/* Warm cream face & cute floppy ears */}
          <ellipse cx="42" cy="-2" rx="16" ry="14" fill="#f7e4d4" stroke="#8a7262" strokeWidth="2.2" />
          <ellipse cx="28" cy="-8" rx="9" ry="5" transform="rotate(-24 28 -8)" fill="#f7e4d4" stroke="#8a7262" strokeWidth="1.8" />
          <circle cx="40" cy="-14" r="9" fill="#ffffff" stroke="#b8b0a8" strokeWidth="1.6" />
          <circle cx="46" cy="-4" r="2.6" fill="#2a1e18" />
          <path d="M46,4 Q50,7 54,4" fill="none" stroke="#8a7262" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )

    case 'chicken':
      return (
        <g transform="translate(0, 8)">
          {/* Orange feet */}
          <path d="M-8,22 L-8,34 M-8,34 L-14,36 M-8,34 L-2,36 M10,22 L10,34 M10,34 L4,36 M10,34 L16,36" stroke="#f09234" strokeWidth="3.2" strokeLinecap="round" />
          {/* Plump white hen body & wing */}
          <ellipse cx="-2" cy="6" rx="32" ry="22" fill="#fffdf6" stroke="#b8a894" strokeWidth="2.2" />
          <ellipse cx="-8" cy="8" rx="16" ry="10" fill="#f5ead6" stroke="#c8b69c" strokeWidth="1.6" />
          {/* Tail feathers */}
          <path d="M-32,2 Q-46,-14 -34,-18 Q-26,-10 -24,0 Z" fill="#fffaf0" stroke="#b8a894" strokeWidth="2" />
          {/* Red comb, head & beak */}
          <path d="M14,-24 Q18,-36 24,-26 Q28,-36 32,-24 Z" fill="#ef5a6b" stroke="#9e2a38" strokeWidth="1.6" />
          <circle cx="24" cy="-10" r="15" fill="#fffdf6" stroke="#b8a894" strokeWidth="2.2" />
          <polygon points="38,-12 48,-8 38,-4" fill="#ffae38" stroke="#a66414" strokeWidth="1.4" />
          <circle cx="29" cy="-13" r="2.6" fill="#241a14" />
        </g>
      )

    case 'dog':
      return (
        <g>
          <path className="pg-tiger-tail" d="M-42,2 Q-58,-14 -50,-26" fill="none" stroke="#d99a5e" strokeWidth="7" strokeLinecap="round" />
          <rect x="-32" y="14" width="12" height="24" rx="5" fill="#d99a5e" stroke="#7a4c24" strokeWidth="2" />
          <rect x="20" y="14" width="12" height="24" rx="5" fill="#d99a5e" stroke="#7a4c24" strokeWidth="2" />
          <ellipse cx="0" cy="4" rx="44" ry="22" fill="#e5aa70" stroke="#7a4c24" strokeWidth="2.4" />
          <ellipse cx="6" cy="12" rx="26" ry="10" fill="#fff4e2" />
          {/* Cute puppy head & floppy brown ear */}
          <circle cx="42" cy="-10" r="21" fill="#e5aa70" stroke="#7a4c24" strokeWidth="2.4" />
          <ellipse cx="26" cy="-6" rx="9" ry="17" transform="rotate(14 26 -6)" fill="#a86834" stroke="#6b3e18" strokeWidth="2" />
          <ellipse cx="52" cy="-4" rx="11" ry="8" fill="#fff4e2" />
          <circle cx="42" cy="-14" r="2.8" fill="#241810" />
          <circle cx="58" cy="-6" r="3.8" fill="#3a2418" />
          {/* Red collar */}
          <path d="M24,6 Q36,14 48,4" fill="none" stroke="#f05a6e" strokeWidth="5" strokeLinecap="round" />
        </g>
      )

    case 'mouse':
      return (
        <g transform="translate(0, 14)">
          <path d="M-32,10 Q-58,14 -64,0 Q-68,-10 -56,-8" fill="none" stroke="#f5a8be" strokeWidth="3.5" strokeLinecap="round" />
          <ellipse cx="-2" cy="8" rx="30" ry="18" fill="#c8cfd8" stroke="#6c7684" strokeWidth="2.2" />
          {/* Big round mouse ears */}
          <circle cx="14" cy="-14" r="11" fill="#c8cfd8" stroke="#6c7684" strokeWidth="2" />
          <circle cx="14" cy="-14" r="6" fill="#ffc4d6" />
          <circle cx="28" cy="-12" r="10" fill="#c8cfd8" stroke="#6c7684" strokeWidth="2" />
          <circle cx="28" cy="-12" r="5.5" fill="#ffc4d6" />
          {/* Pointed snout */}
          <path d="M12,-4 Q32,-12 44,6 Q28,18 10,12 Z" fill="#d4dae2" stroke="#6c7684" strokeWidth="2" />
          <circle cx="28" cy="2" r="2.6" fill="#1e2228" />
          <circle cx="44" cy="6" r="3.4" fill="#ff8fb0" />
        </g>
      )

    case 'butterfly':
      return (
        <g transform="translate(0, -68)">
          {/* Large vibrant pastel-gradient fluttering wings */}
          <g className="pg-bird-wing">
            <path d="M0,0 C-18,-44 -64,-36 -48,2 C-34,14 -14,8 0,0 Z" fill="#ff94c8" stroke="#9e3b6e" strokeWidth="2.2" />
            <path d="M0,0 C18,-44 64,-36 48,2 C34,14 14,8 0,0 Z" fill="#ff94c8" stroke="#9e3b6e" strokeWidth="2.2" />
            <path d="M0,4 C-16,14 -48,38 -30,44 C-12,48 -2,24 0,4 Z" fill="#ffd966" stroke="#9e6d18" strokeWidth="2" />
            <path d="M0,4 C16,14 48,38 30,44 C12,48 2,24 0,4 Z" fill="#ffd966" stroke="#9e6d18" strokeWidth="2" />
            <circle cx="-26" cy="-14" r="7" fill="#fff2a6" opacity="0.85" />
            <circle cx="26" cy="-14" r="7" fill="#fff2a6" opacity="0.85" />
          </g>
          <ellipse cx="0" cy="6" rx="5" ry="20" fill="#5a3850" />
          <path d="M-2,-14 Q-10,-28 -16,-24 M2,-14 Q10,-28 16,-24" fill="none" stroke="#5a3850" strokeWidth="2" strokeLinecap="round" />
        </g>
      )

    case 'bear':
      return (
        <g>
          <circle cx="-46" cy="4" r="8" fill="#9c623a" stroke="#5a341a" strokeWidth="2" />
          <rect x="-36" y="14" width="16" height="26" rx="7" fill="#9c623a" stroke="#5a341a" strokeWidth="2.2" />
          <rect x="20" y="14" width="16" height="26" rx="7" fill="#9c623a" stroke="#5a341a" strokeWidth="2.2" />
          <ellipse cx="0" cy="2" rx="50" ry="29" fill="#a86a40" stroke="#5a341a" strokeWidth="2.4" />
          <ellipse cx="4" cy="12" rx="30" ry="14" fill="#d9a87c" opacity="0.72" />
          <circle cx="32" cy="-30" r="8" fill="#a86a40" stroke="#5a341a" strokeWidth="2" />
          <circle cx="58" cy="-30" r="8" fill="#a86a40" stroke="#5a341a" strokeWidth="2" />
          <circle cx="46" cy="-12" r="24" fill="#a86a40" stroke="#5a341a" strokeWidth="2.4" />
          <ellipse cx="52" cy="-4" rx="12" ry="9" fill="#f0cfa8" />
          <circle cx="40" cy="-16" r="2.8" fill="#241610" />
          <circle cx="56" cy="-16" r="2.8" fill="#241610" />
          <ellipse cx="54" cy="-7" rx="4.5" ry="3.2" fill="#3a2214" />
        </g>
      )

    case 'wolf':
      return (
        <g>
          <path className="pg-tiger-tail" d="M-46,4 Q-80,-12 -72,14 Q-58,26 -38,14 Z" fill="#8292a4" stroke="#3c4a59" strokeWidth="2.2" />
          <rect x="-34" y="14" width="12" height="26" rx="5" fill="#7a8a9c" stroke="#3c4a59" strokeWidth="2" />
          <rect x="20" y="14" width="12" height="26" rx="5" fill="#7a8a9c" stroke="#3c4a59" strokeWidth="2" />
          <ellipse cx="0" cy="4" rx="46" ry="22" fill="#90a0b2" stroke="#3c4a59" strokeWidth="2.4" />
          <ellipse cx="10" cy="12" rx="28" ry="10" fill="#e6edf5" />
          <polygon points="26,-20 30,-44 44,-24" fill="#90a0b2" stroke="#3c4a59" strokeWidth="2" />
          <polygon points="46,-22 58,-44 62,-18" fill="#90a0b2" stroke="#3c4a59" strokeWidth="2" />
          <path d="M24,-10 Q44,-28 68,-4 Q50,14 24,-10 Z" fill="#90a0b2" stroke="#3c4a59" strokeWidth="2.4" />
          <path d="M38,2 Q52,10 68,-4 L54,-4 Z" fill="#eef4fa" />
          <circle cx="44" cy="-10" r="2.8" fill="#18222c" />
          <circle cx="68" cy="-4" r="3.6" fill="#202832" />
        </g>
      )

    case 'zebra':
      return (
        <g>
          <path d="M-46,0 Q-62,12 -58,24" fill="none" stroke="#303038" strokeWidth="4" strokeLinecap="round" />
          <rect x="-34" y="14" width="11" height="28" rx="4" fill="#ffffff" stroke="#303038" strokeWidth="2" />
          <rect x="-14" y="16" width="11" height="26" rx="4" fill="#f0f2f5" stroke="#303038" strokeWidth="2" />
          <rect x="12" y="16" width="11" height="26" rx="4" fill="#f0f2f5" stroke="#303038" strokeWidth="2" />
          <rect x="26" y="14" width="11" height="28" rx="4" fill="#ffffff" stroke="#303038" strokeWidth="2" />
          <ellipse cx="0" cy="2" rx="46" ry="23" fill="#ffffff" stroke="#303038" strokeWidth="2.4" />
          {/* Black zebra stripes */}
          <path d="M-26,-19 L-20,6 L-14,-21 M-4,-21 L2,8 L8,-20 M16,-19 L22,4 L26,-16" fill="#2a2a32" />
          {/* Striped neck, mane & head */}
          <path d="M26,-6 L36,-38 L52,-32 L44,4 Z" fill="#ffffff" stroke="#303038" strokeWidth="2.2" />
          <path d="M30,-34 L38,-38 L42,-20 L34,-18 Z" fill="#2a2a32" />
          <ellipse cx="52" cy="-30" rx="18" ry="12" fill="#ffffff" stroke="#303038" strokeWidth="2.2" />
          <ellipse cx="64" cy="-28" rx="7" ry="9" fill="#3a3a44" />
          <circle cx="50" cy="-33" r="2.6" fill="#181820" />
        </g>
      )
  }
}
