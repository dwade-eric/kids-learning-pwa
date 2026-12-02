import { WORDS } from './words'
import type { WordEntry } from '../types'

export interface PhonicsItem {
  id: string
  word: string
  prefix: string
  missing: string
  suffix: string
  options: [string, string, string]
  rule: string
  emoji: string
  translation: string
}

export const PHONICS_ROUND_SIZE = 8

export const PHONICS_BANK: PhonicsItem[] = [
  { id: 'ph-01', word: 'cat', prefix: 'c', missing: 'a', suffix: 't', options: ['a', 'i', 'o'], rule: '短元音 a', emoji: '🐱', translation: '小猫' },
  { id: 'ph-02', word: 'bed', prefix: 'b', missing: 'e', suffix: 'd', options: ['e', 'a', 'u'], rule: '短元音 e', emoji: '🛏️', translation: '床' },
  { id: 'ph-03', word: 'pig', prefix: 'p', missing: 'i', suffix: 'g', options: ['i', 'o', 'e'], rule: '短元音 i', emoji: '🐷', translation: '小猪' },
  { id: 'ph-04', word: 'dog', prefix: 'd', missing: 'o', suffix: 'g', options: ['o', 'a', 'u'], rule: '短元音 o', emoji: '🐶', translation: '小狗' },
  { id: 'ph-05', word: 'sun', prefix: 's', missing: 'u', suffix: 'n', options: ['u', 'e', 'i'], rule: '短元音 u', emoji: '☀️', translation: '太阳' },
  { id: 'ph-06', word: 'hat', prefix: 'h', missing: 'a', suffix: 't', options: ['a', 'o', 'e'], rule: '短元音 a', emoji: '👒', translation: '帽子' },
  { id: 'ph-07', word: 'pen', prefix: 'p', missing: 'e', suffix: 'n', options: ['e', 'i', 'a'], rule: '短元音 e', emoji: '🖊️', translation: '钢笔' },
  { id: 'ph-08', word: 'cup', prefix: 'c', missing: 'u', suffix: 'p', options: ['u', 'a', 'o'], rule: '短元音 u', emoji: '🥤', translation: '杯子' },
  { id: 'ph-09', word: 'ship', prefix: '', missing: 'sh', suffix: 'ip', options: ['sh', 'ch', 'th'], rule: '字母组合 sh', emoji: '🚢', translation: '轮船' },
  { id: 'ph-10', word: 'fish', prefix: 'fi', missing: 'sh', suffix: '', options: ['sh', 'ch', 'ck'], rule: '字母组合 sh', emoji: '🐟', translation: '小鱼' },
  { id: 'ph-11', word: 'chair', prefix: '', missing: 'ch', suffix: 'air', options: ['ch', 'sh', 'wh'], rule: '字母组合 ch', emoji: '🪑', translation: '椅子' },
  { id: 'ph-12', word: 'cheese', prefix: '', missing: 'ch', suffix: 'eese', options: ['ch', 'th', 'sh'], rule: '字母组合 ch', emoji: '🧀', translation: '奶酪' },
  { id: 'ph-13', word: 'three', prefix: '', missing: 'th', suffix: 'ree', options: ['th', 'sh', 'ch'], rule: '字母组合 th', emoji: '3️⃣', translation: '数字三' },
  { id: 'ph-14', word: 'whale', prefix: '', missing: 'wh', suffix: 'ale', options: ['wh', 'ch', 'sh'], rule: '字母组合 wh', emoji: '🐳', translation: '鲸鱼' },
  { id: 'ph-15', word: 'tree', prefix: 'tr', missing: 'ee', suffix: '', options: ['ee', 'oo', 'ai'], rule: '元音组合 ee', emoji: '🌳', translation: '大树' },
  { id: 'ph-16', word: 'bee', prefix: 'b', missing: 'ee', suffix: '', options: ['ee', 'oa', 'ar'], rule: '元音组合 ee', emoji: '🐝', translation: '蜜蜂' },
  { id: 'ph-17', word: 'book', prefix: 'b', missing: 'oo', suffix: 'k', options: ['oo', 'ee', 'ai'], rule: '元音组合 oo', emoji: '📕', translation: '书本' },
  { id: 'ph-18', word: 'moon', prefix: 'm', missing: 'oo', suffix: 'n', options: ['oo', 'ea', 'or'], rule: '元音组合 oo', emoji: '🌙', translation: '月亮' },
  { id: 'ph-19', word: 'rain', prefix: 'r', missing: 'ai', suffix: 'n', options: ['ai', 'oo', 'ee'], rule: '元音组合 ai', emoji: '🌧️', translation: '下雨' },
  { id: 'ph-20', word: 'train', prefix: 'tr', missing: 'ai', suffix: 'n', options: ['ai', 'oa', 'ar'], rule: '元音组合 ai', emoji: '🚂', translation: '火车' },
  { id: 'ph-21', word: 'boat', prefix: 'b', missing: 'oa', suffix: 't', options: ['oa', 'ee', 'oo'], rule: '元音组合 oa', emoji: '⛵', translation: '小船' },
  { id: 'ph-22', word: 'star', prefix: 'st', missing: 'ar', suffix: '', options: ['ar', 'oo', 'ee'], rule: 'r 控元音 ar', emoji: '⭐', translation: '星星' },
  { id: 'ph-23', word: 'car', prefix: 'c', missing: 'ar', suffix: '', options: ['ar', 'or', 'ai'], rule: 'r 控元音 ar', emoji: '🚗', translation: '小汽车' },
  { id: 'ph-24', word: 'cloud', prefix: 'cl', missing: 'ou', suffix: 'd', options: ['ou', 'ee', 'ar'], rule: '元音组合 ou', emoji: '☁️', translation: '白云' }
]

function shuffle<T>(items: T[], random: () => number): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

export function pickPhonicsRound(random: () => number = Math.random): PhonicsItem[] {
  return shuffle(PHONICS_BANK, random)
    .slice(0, PHONICS_ROUND_SIZE)
    .map((item) => ({
      ...item,
      options: shuffle([...item.options], random) as [string, string, string]
    }))
}

export interface SpellingRoundItem {
  word: WordEntry
  tiles: { id: string; char: string }[]
}

export function pickSpellingRound(random: () => number = Math.random): SpellingRoundItem[] {
  const eligible = WORDS.filter((entry) => /^[a-z]{3,7}$/i.test(entry.word))
  return shuffle(eligible, random)
    .slice(0, PHONICS_ROUND_SIZE)
    .map((word) => {
      const letters = word.word.toLowerCase().split('')
      let tiles = letters.map((char, idx) => ({ id: `${word.id}-${idx}`, char }))
      let shuffled = shuffle(tiles, random)
      if (shuffled.map((t) => t.char).join('') === word.word.toLowerCase() && tiles.length > 1) {
        shuffled = [...shuffled.slice(1), shuffled[0]]
      }
      return { word, tiles: shuffled }
    })
}
