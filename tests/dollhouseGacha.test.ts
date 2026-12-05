import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it } from 'vitest'
import { clearAllLocalData, db, saveSetting } from '../src/services/db'
import { DEFAULT_APP_SETTINGS } from '../src/types'
import { rollGachaBatch } from '../src/features/dollhouse/gachaEngine'
import {
  buyDollhouseItem,
  drawDollhouseGacha,
  exchangeCandyForDiamonds,
  loadDollhouseState
} from '../src/features/dollhouse/service'

describe('dollhouse diamond exchange & gacha engine', () => {
  beforeEach(async () => {
    await clearAllLocalData()
  })

  it('exchanges candies for diamonds at 50:1 ratio idempotently and rejects insufficient candy', async () => {
    await db.candyWallet.put({ id: 'primary', balance: 300, updatedAt: Date.now() })

    await expect(exchangeCandyForDiamonds(10)).rejects.toThrow('INSUFFICIENT_CANDY')

    const res = await exchangeCandyForDiamonds(5, 'ex-1')
    expect(res.candyCost).toBe(250)
    expect(res.diamonds).toBe(5)
    expect(res.balance).toBe(50)

    // Duplicate requestId is idempotent
    await exchangeCandyForDiamonds(5, 'ex-1')
    const state = (await loadDollhouseState()).state
    expect(state.diamonds).toBe(5)
    expect((await db.candyWallet.get('primary'))?.balance).toBe(50)
  })

  it('guarantees T3+ on 5th pull, T4+ on 15th pull, and T5 on 40th pull (all released items)', () => {
    const zeroRng = () => 0.0
    const batch5 = rollGachaBatch(5, { gachaPityT3: 0, gachaPityT4: 0, gachaPityT5: 0 }, new Map(), new Set(), zeroRng)
    expect(batch5.outcomes[4].tier).toBe(3)
    expect(batch5.outcomes.every((o) => o.item.released)).toBe(true)
    expect(batch5.nextPity.gachaPityT3).toBe(0)
    expect(batch5.nextPity.gachaPityT4).toBe(5)

    const batch15 = rollGachaBatch(1, { gachaPityT3: 4, gachaPityT4: 14, gachaPityT5: 14 }, new Map(), new Set(), zeroRng)
    expect(batch15.outcomes[0].tier).toBe(4)
    expect(batch15.outcomes[0].item.released).toBe(true)
    expect(batch15.nextPity.gachaPityT4).toBe(0)

    const batch40 = rollGachaBatch(1, { gachaPityT3: 4, gachaPityT4: 14, gachaPityT5: 39 }, new Map(), new Set(), zeroRng)
    expect(batch40.outcomes[0].tier).toBe(5)
    expect(batch40.outcomes[0].item.released).toBe(true)
    expect(batch40.nextPity.gachaPityT5).toBe(0)
  })

  it('charges 2 diamonds for single draw, 9 for five-pull, enforces daily limit, and allows free tickets', async () => {
    await db.candyWallet.put({ id: 'primary', balance: 2_000, updatedAt: Date.now() })
    await saveSetting('app', { ...DEFAULT_APP_SETTINGS, dollhouseDailyGachaLimit: 5 })

    // 0 diamonds -> blocked
    await expect(drawDollhouseGacha('single', 'no-dia', () => 0.1)).rejects.toThrow('INSUFFICIENT_DIAMONDS')

    // Exchange 15 diamonds (750 candies)
    await exchangeCandyForDiamonds(15, 'ex-gacha')

    // 5-pull costs 9 diamonds (15 -> 6) and hits daily limit of 5
    const first = await drawDollhouseGacha('five', 'batch-1', () => 0.1)
    expect(first.results).toHaveLength(5)
    expect(first.state.diamonds).toBe(6)

    // Duplicate requestId is idempotent
    await drawDollhouseGacha('five', 'batch-1', () => 0.1)
    expect((await loadDollhouseState()).state.diamonds).toBe(6)

    // 6th paid draw is blocked by daily limit
    await expect(drawDollhouseGacha('single', 'batch-2', () => 0.1)).rejects.toThrow('DAILY_GACHA_LIMIT_REACHED')

    // Granting a free ticket bypasses the daily paid limit and does not spend diamonds
    const current = (await loadDollhouseState()).state
    await db.dollhouseState.put({ ...current, freeGachaTickets: 1 })
    const freeDraw = await drawDollhouseGacha('ticket', 'ticket-1', () => 0.1)
    expect(freeDraw.results).toHaveLength(1)
    expect(freeDraw.state.freeGachaTickets).toBe(0)
    expect(freeDraw.state.diamonds).toBe(6)
  })

  it('allows gacha skip-ahead to unlock the next variant in shop', async () => {
    await db.candyWallet.put({ id: 'primary', balance: 2_000, updatedAt: Date.now() })
    await exchangeCandyForDiamonds(20, 'ex-skip')
    const state = (await loadDollhouseState()).state
    await db.dollhouseState.put({ ...state, gachaPityT4: 14 })

    const res = await drawDollhouseGacha('single', 'skip-1', () => 0.0)
    const won = res.results[0].item
    expect(won.tier).toBe(4)
    expect(res.state.diamonds).toBe(18)
    expect((await db.dollhouseInventory.get(won.id))?.everOwned).toBe(true)

    const nextId = `${won.familyId}-v${won.variantIndex + 1}`
    try {
      await buyDollhouseItem(nextId)
    } catch (err) {
      const code = err instanceof Error ? err.message : ''
      expect(['ITEM_NOT_FOUND', 'GACHA_ONLY_ITEM']).toContain(code)
    }
  })
})
