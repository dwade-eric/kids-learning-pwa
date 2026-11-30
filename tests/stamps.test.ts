import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { db } from '../src/services/db'
import { claimStamp, exchangeStampForCandy, listClaimedStamps, seedStampDemoData } from '../src/services/stamps'
import { mediaIdentityForStamp } from '../src/assets/mediaAssets'

describe('stamp rewards', () => {
  beforeEach(async () => {
    await Promise.all([
      db.stampRecords.clear(),
      db.candyTransactions.clear(),
      db.candyWallet.clear()
    ])
  })

  it('applies the daily stamp limit for each learning source', async () => {
    expect((await claimStamp('math', 'math-1')).status).toBe('claimed')
    expect((await claimStamp('math', 'math-2')).status).toBe('claimed')
    expect((await claimStamp('math', 'math-3')).status).toBe('failed')
    expect((await claimStamp('english', 'word-1')).status).toBe('claimed')
    expect((await claimStamp('english', 'word-2')).status).toBe('failed')
    expect((await claimStamp('sudoku', 'sudoku-1')).status).toBe('claimed')
    expect((await claimStamp('sudoku', 'sudoku-2')).status).toBe('failed')
    expect(await listClaimedStamps()).toHaveLength(4)
  })

  it('records non-perfect math as a failed reward and is idempotent', async () => {
    const first = await claimStamp('math', 'session-1', false)
    const second = await claimStamp('math', 'session-1', true)

    expect(first.status).toBe('failed')
    expect(first.reason).toBe('NOT_PERFECT')
    expect(second).toEqual(first)
    expect(await listClaimedStamps()).toHaveLength(0)
  })

  it('keeps repeated random stamp IDs as separate collectible copies', async () => {
    const random = vi.spyOn(Math, 'random').mockReturnValue(0.2)
    try {
      const first = await claimStamp('math', 'duplicate-draw-1')
      const second = await claimStamp('math', 'duplicate-draw-2')
      const records = await listClaimedStamps()

      expect(first.stampId).toBe(7)
      expect(second.stampId).toBe(7)
      expect(records).toHaveLength(2)
      expect(records.filter((record) => record.stampId === 7)).toHaveLength(2)
    } finally {
      random.mockRestore()
    }
  })

  it('seeds ten stamp types with one to five copies for collection testing', async () => {
    const records = await seedStampDemoData()
    const groups = new Map<number, number>()
    records.forEach((record) => groups.set(record.stampId, (groups.get(record.stampId) ?? 0) + 1))

    expect(groups.size).toBe(10)
    groups.forEach((count) => {
      expect(count).toBeGreaterThanOrEqual(1)
      expect(count).toBeLessThanOrEqual(5)
    })
  })

  it('exchanges two identical stamps for fifty candies', async () => {
    const now = Date.now()
    await db.stampRecords.bulkAdd([1, 2, 3].map((index) => ({
      id: `exchange-source:${index}`,
      stampId: 7,
      source: 'math' as const,
      taskId: `exchange-${index}`,
      status: 'claimed' as const,
      awardedAt: now + index,
      awardDate: '2026-08-06'
    })))

    const result = await exchangeStampForCandy(7)
    expect(result.candy.amount).toBe(50)
    expect((await listClaimedStamps())).toHaveLength(1)
    expect((await db.candyWallet.get('primary'))?.balance).toBe(50)
    await expect(exchangeStampForCandy(7)).rejects.toThrow('NOT_ENOUGH_STAMPS')
  })

  it('exchanges stamps that render the same image even when their IDs differ', async () => {
    expect(mediaIdentityForStamp(10)).toBe(mediaIdentityForStamp(11))
    const now = Date.now()
    await db.stampRecords.bulkAdd([10, 11].map((stampId) => ({
      id: `same-image:${stampId}`,
      stampId,
      source: 'math' as const,
      taskId: `same-image-${stampId}`,
      status: 'claimed' as const,
      awardedAt: now + stampId,
      awardDate: '2026-08-06'
    })))

    const result = await exchangeStampForCandy(10)
    expect(result.candy.amount).toBe(50)
    expect(await listClaimedStamps()).toHaveLength(0)
    expect((await db.candyWallet.get('primary'))?.balance).toBe(50)
  })
})
