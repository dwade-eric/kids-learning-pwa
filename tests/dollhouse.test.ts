import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it } from 'vitest'
import { clearAllLocalData, db } from '../src/services/db'
import {
  DOLLHOUSE_FAMILIES,
  DOLLHOUSE_ITEMS,
  GACHA_CONFIG,
  INITIAL_STORAGE_CAPACITY,
  dollhouseItemById
} from '../src/features/dollhouse/catalog'
import { SCENE_SLOTS } from '../src/features/dollhouse/scenes'
import {
  buyDollhouseItem,
  expandStorageBox,
  loadDollhouseState,
  placeDollhouseItem,
  placeFreeDollhouseItem,
  removeDollhousePlacement,
  sellDollhouseItem,
  setDollhouseWeather,
  unlockPlacementSlot,
  updateDollhousePlacementTransform
} from '../src/features/dollhouse/service'

describe('dollhouse catalog & core gameplay service', () => {
  beforeEach(async () => {
    await clearAllLocalData()
  })

  it('defines 133 families and 445 variants with 11 released families and 4 playground tiers', () => {
    expect(DOLLHOUSE_FAMILIES).toHaveLength(133)
    expect(DOLLHOUSE_ITEMS).toHaveLength(445)
    expect(DOLLHOUSE_FAMILIES.filter((f) => f.released)).toHaveLength(11)
    expect(DOLLHOUSE_ITEMS.filter((i) => i.gachaOnly)).toHaveLength(11)

    const playground = DOLLHOUSE_FAMILIES.find((f) => f.id === 'playground')!
    expect(playground.variantIds.map((id) => dollhouseItemById(id)?.name)).toEqual([
      '秋千',
      '滑梯',
      '大型滑梯+秋千',
      '大型游乐场'
    ])

    const ids = new Set(DOLLHOUSE_ITEMS.map((i) => i.id))
    expect(ids.size).toBe(DOLLHOUSE_ITEMS.length)

    const availableMounts = new Set(SCENE_SLOTS.map((s) => s.mountType))
    for (const family of DOLLHOUSE_FAMILIES) {
      expect(family.variantIds.length).toBeGreaterThanOrEqual(2)
      expect(family.variantIds.length).toBeLessThanOrEqual(5)
      expect(availableMounts.has(family.mountType)).toBe(true)

      let prevTier = 0
      let prevPrice = 0
      family.variantIds.forEach((vid, idx) => {
        const item = dollhouseItemById(vid)!
        expect(item.variantIndex).toBe(idx + 1)
        expect(item.tier).toBeGreaterThan(prevTier)
        expect(item.price).toBeGreaterThan(prevPrice)
        prevTier = item.tier
        prevPrice = item.price
      })
    }

    const weightSum = GACHA_CONFIG.tierWeights.reduce((sum, w) => sum + w.weight, 0)
    expect(weightSum).toBeCloseTo(1, 6)
  })

  it('initializes with minimal empty house, empty garden, and 16 storage slots', async () => {
    const data = await loadDollhouseState()
    expect(data.state.level).toBe(1)
    expect(data.state.cozyScore).toBe(0)
    expect(data.state.storageCapacity).toBe(INITIAL_STORAGE_CAPACITY)
    expect(data.placements).toHaveLength(0)
    expect(data.inventory).toHaveLength(0)
  })

  it('enforces strict sequential unlock and preserves unlock history after selling', async () => {
    await db.candyWallet.put({ id: 'primary', balance: 500, updatedAt: Date.now() })

    // Cannot buy T2 bed before T1 bed
    await expect(buyDollhouseItem('bed-v2')).rejects.toThrow('PREREQUISITE_NOT_OWNED')

    // Buy T1 bed (30 candy), then sell it (refund 15 candy)
    await buyDollhouseItem('bed-v1', 'req-bed-1')
    const sold = await sellDollhouseItem('bed-v1', 'sell-bed-1')
    expect(sold.refund).toBe(15)
    expect(sold.inventoryRow.ownedCount).toBe(0)
    expect(sold.inventoryRow.everOwned).toBe(true)

    // T2 bed remains unlocked because bed-v1 was everOwned
    const boughtT2 = await buyDollhouseItem('bed-v2', 'req-bed-2')
    expect(boughtT2.inventoryRow.ownedCount).toBe(1)
    expect(boughtT2.balance).toBe(500 - 30 + 15 - 70)
  })

  it('validates mountType on placement, swaps old items back to storage, and unlocks slots', async () => {
    await db.candyWallet.put({ id: 'primary', balance: 1_000, updatedAt: Date.now() })
    await buyDollhouseItem('bed-v1')
    await buyDollhouseItem('bed-v2')
    await buyDollhouseItem('ceiling-light-v1')

    // Cannot place ceiling light on large floor slot
    await expect(placeDollhouseItem('f2-large-1', 'ceiling-light-v1')).rejects.toThrow('SLOT_INCOMPATIBLE')

    // Place bed-v1 then swap with bed-v2
    await placeDollhouseItem('f2-large-1', 'bed-v1')
    const swapped = await placeDollhouseItem('f2-large-1', 'bed-v2')
    expect(swapped.replacedItemId).toBe('bed-v1')

    const removed = await removeDollhousePlacement('f2-large-1')
    expect(removed.removedItemId).toBe('bed-v2')

    // Locked slot cannot accept placement until unlocked
    await expect(placeDollhouseItem('f2-large-2', 'bed-v2')).rejects.toThrow('SLOT_LOCKED')
    const unlocked = await unlockPlacementSlot('f2-large-2', false)
    expect(unlocked.cost).toBe(20)
    await placeDollhouseItem('f2-large-2', 'bed-v2')
    expect((await db.dollhousePlacements.get('f2-large-2'))?.itemId).toBe('bed-v2')
  })

  it('expands storage capacity in stepped tiers and gates weather by level', async () => {
    await db.candyWallet.put({ id: 'primary', balance: 200, updatedAt: Date.now() })
    const expanded = await expandStorageBox('exp-1')
    expect(expanded.newCapacity).toBe(24)
    expect(expanded.cost).toBe(25)
    expect(expanded.balance).toBe(175)

    await expect(setDollhouseWeather('sunset')).rejects.toThrow('WEATHER_LOCKED')
    await expect(setDollhouseWeather('starry')).rejects.toThrow('WEATHER_LOCKED')
  })

  it('blocks buying unreleased families and isolates free placements with persisted x, y, scale per floor', async () => {
    await db.candyWallet.put({ id: 'primary', balance: 500, updatedAt: Date.now() })
    await expect(buyDollhouseItem('coffee-table-v1')).rejects.toThrow('ITEM_LOCKED_UNRELEASED')

    await buyDollhouseItem('sofa-v1')
    const placed = await placeFreeDollhouseItem('indoor-1f', 'sofa-v1', 320, 480, 1.35)
    expect(placed.placement.sceneId).toBe('indoor-1f')
    expect(placed.placement.x).toBe(320)
    expect(placed.placement.y).toBe(480)
    expect(placed.placement.scale).toBe(1.35)

    const moved = await updateDollhousePlacementTransform(placed.placement.slotId, { x: 610, y: 520, scale: 1.6 })
    expect(moved.x).toBe(610)
    expect(moved.y).toBe(520)
    expect(moved.scale).toBe(1.6)

    const allPlacements = (await loadDollhouseState()).placements
    expect(allPlacements.filter((p) => p.sceneId === 'indoor-1f')).toHaveLength(1)
    expect(allPlacements.filter((p) => p.sceneId === 'indoor-2f')).toHaveLength(0)
  })
})
