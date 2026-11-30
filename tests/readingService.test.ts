import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { WORDS, wordsForLevel } from '../src/data/words'
import { collectReading, completeWordReading } from '../src/features/words/readingService'
import { db } from '../src/services/db'

describe('English reading rewards', () => {
  beforeEach(async () => {
    await Promise.all([
      db.wordProgress.clear(),
      db.stampRecords.clear(),
      db.candyTransactions.clear(),
      db.candyWallet.clear()
    ])
  })

  it('completes fake voice collection after two and a half seconds', async () => {
    vi.useFakeTimers()
    let completed = false
    const collection = collectReading().then(() => { completed = true })
    await vi.advanceTimersByTimeAsync(2_499)
    expect(completed).toBe(false)
    await vi.advanceTimersByTimeAsync(1)
    await collection
    expect(completed).toBe(true)
    vi.useRealTimers()
  })

  it('awards one candy per word and one stamp after ten daily readings', async () => {
    const words = WORDS.slice(0, 10)
    for (const word of words.slice(0, -1)) {
      const result = await completeWordReading(word, 0)
      expect(result.candy.amount).toBe(1)
      expect(result.stamp).toBeUndefined()
    }

    const completion = await completeWordReading(words.at(-1)!, 0)
    expect(completion.candy.amount).toBe(1)
    expect(completion.stamp?.status).toBe('claimed')
    expect((await db.candyWallet.get('primary'))?.balance).toBe(10)
    expect(await db.stampRecords.where('source').equals('english').count()).toBe(1)
  })

  it('awards the first two rounds but not a third round on the same day', async () => {
    const words = WORDS.slice(0, 20)
    const results = []
    for (const word of words) results.push(await completeWordReading(word, 0))

    expect((await db.candyWallet.get('primary'))?.balance).toBe(20)
    expect(results[9].stamp?.status).toBe('claimed')
    expect(results[19].stamp).toBeUndefined()
    expect(results[19].stampLimitReached).toBe(true)
    const exhausted = await completeWordReading(WORDS[20], 0)
    expect(exhausted.candyGranted).toBe(false)
    expect(exhausted.dailyRewardExhausted).toBe(true)
    expect(exhausted.stamp).toBeUndefined()
    const repeated = await completeWordReading(WORDS[0], 0)
    expect(repeated.candy.amount).toBe(0)
    expect(repeated.candyGranted).toBe(false)
    expect((await db.candyWallet.get('primary'))?.balance).toBe(20)
  })

  it('does not award the same word twice in one round', async () => {
    const word = wordsForLevel(1)[0]
    expect((await completeWordReading(word, 0)).candyGranted).toBe(true)
    expect((await completeWordReading(word, 0)).candyGranted).toBe(false)
    expect((await db.candyWallet.get('primary'))?.balance).toBe(1)
  })
})
