import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it } from 'vitest'
import { db } from '../src/services/db'
import { grantCandy, grantCandyFromParent } from '../src/services/economy'

describe('candy grants', () => {
  beforeEach(async () => {
    await Promise.all([db.candyWallet.clear(), db.candyTransactions.clear()])
  })

  it('grants the same learning reward only once', async () => {
    await grantCandy('english:apple', 'english-word', 'apple', 1)
    await grantCandy('english:apple', 'english-word', 'apple', 1)

    expect((await db.candyWallet.get('primary'))?.balance).toBe(1)
    expect(await db.candyTransactions.count()).toBe(1)
  })

  it('stops normal learning rewards at their daily source limit', async () => {
    for (let index = 0; index < 21; index += 1) {
      await grantCandy(`english:${index}`, 'english-word', `word-${index}`, 1)
    }

    expect((await db.candyWallet.get('primary'))?.balance).toBe(20)
    expect((await db.candyTransactions.get('english:20'))?.amount).toBe(0)
  })

  it('lets parents grant shop candy without a daily reward limit', async () => {
    const first = await grantCandyFromParent(500)
    const second = await grantCandyFromParent(1_000)

    expect(first.balanceAfter).toBe(500)
    expect(second.balanceAfter).toBe(1_500)
    expect((await db.candyWallet.get('primary'))?.balance).toBe(1_500)
    expect(await db.candyTransactions.where('source').equals('parent-grant').count()).toBe(2)
  })

  it('rejects invalid parent candy amounts', async () => {
    await expect(grantCandyFromParent(0)).rejects.toThrow('INVALID_CANDY_AMOUNT')
    await expect(grantCandyFromParent(1.5)).rejects.toThrow('INVALID_CANDY_AMOUNT')
    expect(await db.candyTransactions.count()).toBe(0)
  })
})
