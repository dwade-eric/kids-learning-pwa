import { describe, expect, it } from 'vitest'
import {
  LEVELS,
  WORDS,
  newWordsForLevel,
  reviewWordsForLevel,
  wordsForLevel
} from '../src/data/words'

describe('English word catalog', () => {
  it('schedules six hundred unique words across one hundred ten-word levels', () => {
    expect(LEVELS).toHaveLength(100)
    expect(WORDS).toHaveLength(600)
    expect(new Set(WORDS.map((word) => word.id)).size).toBe(600)
    expect(new Set(WORDS.map((word) => word.word)).size).toBe(600)

    const displayedIds = new Set<string>()
    LEVELS.forEach((level) => {
      const levelWords = wordsForLevel(level)
      levelWords.forEach((word) => displayedIds.add(word.id))
      expect(levelWords).toHaveLength(10)
      expect(new Set(levelWords.map((word) => word.id)).size).toBe(10)
      expect(newWordsForLevel(level)).toHaveLength(level % 2 === 1 ? 10 : 2)
      expect(reviewWordsForLevel(level)).toHaveLength(level % 2 === 0 ? 8 : 0)
      expect(reviewWordsForLevel(level).every((word) => word.levelId < level)).toBe(true)
    })

    expect(displayedIds).toEqual(new Set(WORDS.map((word) => word.id)))
    expect(WORDS.filter((word) => word.levelId <= 100)).toHaveLength(600)
  })

  it('keeps an order stable within a cycle and reshuffles after its boundary', () => {
    const firstCycle = new Date(2026, 7, 7, 12).getTime()
    const sameCycle = new Date(2026, 7, 8, 12).getTime()
    const nextCycle = new Date(2026, 7, 9, 12).getTime()
    const ids = (timestamp: number) => wordsForLevel(10, timestamp).map((word) => word.id)

    expect(ids(sameCycle)).toEqual(ids(firstCycle))
    expect(ids(nextCycle)).not.toEqual(ids(firstCycle))
    expect(new Set(ids(nextCycle))).toEqual(new Set(ids(firstCycle)))
  })
})
