import { describe, expect, it } from 'vitest'
import {
  pickSentenceRound,
  POST_WEEK_REPEAT_RATIO,
  SENTENCES,
  SENTENCES_PER_ROUND,
  SEVEN_DAYS_MS,
  type SentenceHistoryEntry
} from '../src/data/sentences'

describe('sentence reading bank and 7-day anti-repeat scheduling', () => {
  it('provides a large unique sentence bank (>= 140 sentences)', () => {
    expect(SENTENCES.length).toBeGreaterThanOrEqual(140)
    expect(new Set(SENTENCES.map((s) => s.id)).size).toBe(SENTENCES.length)
    expect(new Set(SENTENCES.map((s) => s.text.toLowerCase())).size).toBe(SENTENCES.length)
  })

  it('guarantees 0 repeats within 7 days across consecutive rounds', () => {
    const day0 = 1_700_000_000_000
    const history: SentenceHistoryEntry[] = []
    const seen = new Set<string>()

    // 14 rounds (e.g. 2 rounds/day for 7 days = 98 sentences) -> strictly 0 repeats
    for (let i = 0; i < 14; i += 1) {
      const now = day0 + Math.floor(i / 2) * 24 * 60 * 60 * 1000
      const round = pickSentenceRound(Math.random, { now, history, persist: false })
      expect(round).toHaveLength(SENTENCES_PER_ROUND)
      for (const s of round) {
        expect(seen.has(s.id)).toBe(false)
        seen.add(s.id)
        history.push({ id: s.id, timestamp: now })
      }
    }
  })

  it('repeats ~20% of sentences from >7 days ago when fresh sentences remain', () => {
    const day0 = 1_700_000_000_000
    const oldBatch = SENTENCES.slice(0, 21)
    const oldSet = new Set(oldBatch.map((s) => s.id))
    const history: SentenceHistoryEntry[] = oldBatch.map((s) => ({
      id: s.id,
      timestamp: day0
    }))

    // 1 second before 7 days: strictly 0 repeats
    const beforeWeek = pickSentenceRound(Math.random, {
      now: day0 + SEVEN_DAYS_MS - 1_000,
      history,
      persist: false
    })
    expect(beforeWeek.filter((s) => oldSet.has(s.id))).toHaveLength(0)

    // After 7 days: exactly Math.round(7 * 0.2) = 1 repeat (~20%)
    const expectedRepeats = Math.round(SENTENCES_PER_ROUND * POST_WEEK_REPEAT_RATIO)
    const afterWeek = pickSentenceRound(Math.random, {
      now: day0 + SEVEN_DAYS_MS + 1_000,
      history,
      persist: false
    })
    expect(afterWeek).toHaveLength(SENTENCES_PER_ROUND)
    expect(afterWeek.filter((s) => oldSet.has(s.id))).toHaveLength(expectedRepeats)
  })
})
