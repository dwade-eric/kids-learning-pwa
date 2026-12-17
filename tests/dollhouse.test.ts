import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it } from 'vitest'
import { clearAllLocalData, db } from '../src/services/db'
import {
  CHRISTMAS_FESTIVAL_REWARDS,
  DOLLHOUSE_FAMILIES,
  DOLLHOUSE_ITEMS,
  GACHA_CONFIG,
  INITIAL_STORAGE_CAPACITY,
  dollhouseItemById,
  dollhouseResalePrice
} from '../src/features/dollhouse/catalog'
import {
  FOREST_ANIMALS,
  pickRandomForestAnimal,
  pickRandomSeaCreatures,
  SEA_CREATURES
} from '../src/features/dollhouse/PlaygroundPlayView'
import { SCENE_SLOTS } from '../src/features/dollhouse/scenes'
import {
  CHRISTMAS_DECOR_TTL_MS,
  CHRISTMAS_FESTIVAL_ENABLED,
  PLAYGROUND_PLAY_COST,
  PLAYGROUND_PLAY_DURATION_SECONDS,
  SANTA_FESTIVAL_COST,
  buyDollhouseItem,
  claimChristmasFestivalGift,
  exchangeCandyForDiamonds,
  expandStorageBox,
  hasUsedChristmasFestivalToday,
  loadDollhouseState,
  placeDollhouseItem,
  placeFreeDollhouseItem,
  playPlaygroundFacility,
  removeDollhousePlacement,
  sellDollhouseItem,
  setDollhouseWeather,
  startChristmasFestival,
  unlockPlacementSlot,
  updateDollhousePlacementTransform
} from '../src/features/dollhouse/service'

describe('dollhouse catalog & core gameplay service', () => {
  beforeEach(async () => {
    await clearAllLocalData()
  })

  it('defines 139 families and 492 variants with 29 released families and 4 playground tiers', () => {
    expect(DOLLHOUSE_FAMILIES).toHaveLength(139)
    expect(DOLLHOUSE_ITEMS).toHaveLength(492)
    expect(DOLLHOUSE_FAMILIES.filter((f) => f.released)).toHaveLength(29)
    expect(DOLLHOUSE_ITEMS.filter((i) => i.gachaOnly)).toHaveLength(11)

    for (const id of ['coffee-table', 'wardrobe', 'photo-wall', 'wall-mirror', 'bathtub', 'bath-cabinet', 'toilet', 'sink', 'shower', 'curtain', 'rug', 'tv-stand', 'sandbox', 'hammock-tent', 'water-feature', 'swimming-pool', 'christmas-tree', 'santa-claus']) {
      const fam = DOLLHOUSE_FAMILIES.find((f) => f.id === id)!
      expect(fam.released).toBe(true)
      expect(fam.variantIds).toHaveLength(5)
    }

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
        if (idx === 0 && item.tier === 1) {
          expect(item.price).toBeGreaterThanOrEqual(2)
          expect(item.price).toBeLessThanOrEqual(4)
        } else if (idx > 0) {
          const delta = item.price - prevPrice
          expect(delta).toBeGreaterThanOrEqual(1)
          expect(delta).toBeLessThanOrEqual(3)
        }
        prevTier = item.tier
        prevPrice = item.price
      })
    }

    // Resale price is 1/3 with minimum of 1 diamond
    expect(dollhouseResalePrice(2)).toBe(1)
    expect(dollhouseResalePrice(3)).toBe(1)
    expect(dollhouseResalePrice(4)).toBe(1)
    expect(dollhouseResalePrice(6)).toBe(2)
    expect(dollhouseResalePrice(14)).toBe(4)

    expect(GACHA_CONFIG.tierWeights.map((w) => w.weight)).toEqual([0.50, 0.25, 0.15, 0.08, 0.02])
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

  it('supports direct candy fallback when diamonds are insufficient, auto-places on buy, and preserves unlock history after selling', async () => {
    await db.candyWallet.put({ id: 'primary', balance: 100, updatedAt: Date.now() })

    // 0 diamonds + 100 candies < 4 diamonds (200 candies) -> rejects with INSUFFICIENT_DIAMONDS_AND_CANDY
    await expect(buyDollhouseItem('bed-v1')).rejects.toThrow('INSUFFICIENT_DIAMONDS_AND_CANDY')

    // With 1 diamond + 200 candies, buying 4-diamond bed-v1 uses 1 diamond + 150 candies and auto-places into indoor-2f
    await db.candyWallet.put({ id: 'primary', balance: 250, updatedAt: Date.now() })
    await exchangeCandyForDiamonds(1, 'ex-partial') // 1 diamond, 200 candies left
    const autoBought = await buyDollhouseItem('bed-v1', 'req-auto-bed', {
      sceneId: 'indoor-2f',
      x: 420,
      y: 470,
      scale: 1
    })
    expect(autoBought.diamonds).toBe(0)
    expect(autoBought.diamondsSpent).toBe(1)
    expect(autoBought.candySpent).toBe(150)
    expect(autoBought.balance).toBe(50)
    expect(autoBought.placement?.sceneId).toBe('indoor-2f')
    expect(autoBought.inventoryRow.placedCount).toBe(1)

    // Sell bed-v1 (1/3 of 4 = 1 diamond), and verify T2 remains unlocked
    const sold = await sellDollhouseItem('bed-v1', 'sell-bed-1')
    expect(sold.refund).toBe(1)
    expect(sold.diamonds).toBe(1)
    expect(sold.inventoryRow.ownedCount).toBe(0)
    expect(sold.inventoryRow.everOwned).toBe(true)

    // Cannot buy T2 sofa before T1 sofa
    await expect(buyDollhouseItem('sofa-v2')).rejects.toThrow('PREREQUISITE_NOT_OWNED')

    // Give enough candies to buy T2 bed (6 diamonds: uses 1 diamond + 250 candies)
    await db.candyWallet.put({ id: 'primary', balance: 300, updatedAt: Date.now() })
    const boughtT2 = await buyDollhouseItem('bed-v2', 'req-bed-2')
    expect(boughtT2.inventoryRow.ownedCount).toBe(1)
    expect(boughtT2.diamonds).toBe(0)
    expect(boughtT2.candySpent).toBe(250)
    expect(boughtT2.balance).toBe(50)
  })

  it('validates mountType on placement, swaps old items back to storage, and unlocks slots', async () => {
    await db.candyWallet.put({ id: 'primary', balance: 2_000, updatedAt: Date.now() })
    await exchangeCandyForDiamonds(20, 'ex-place')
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
    await db.candyWallet.put({ id: 'primary', balance: 1_000, updatedAt: Date.now() })
    await exchangeCandyForDiamonds(10, 'ex-free')
    await expect(buyDollhouseItem('dining-table-v1')).rejects.toThrow('ITEM_LOCKED_UNRELEASED')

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

    await buyDollhouseItem('bed-v1')
    const bathPlaced = await placeFreeDollhouseItem('bathroom', 'bed-v1', 420, 490, 1.1)
    expect(bathPlaced.placement.sceneId).toBe('bathroom')

    await buyDollhouseItem('ceiling-light-v1')
    const balPlaced = await placeFreeDollhouseItem('balcony', 'ceiling-light-v1', 500, 150, 1.0)
    expect(balPlaced.placement.sceneId).toBe('balcony')

    const updatedPlacements = (await loadDollhouseState()).placements
    expect(updatedPlacements.filter((p) => p.sceneId === 'bathroom')).toHaveLength(1)
    expect(updatedPlacements.filter((p) => p.sceneId === 'balcony')).toHaveLength(1)
  })

  it('charges 2 candies for playground/bed/bathtub and 5 candies for hammock forest sleep', async () => {
    await db.candyWallet.put({ id: 'primary', balance: 2_000, updatedAt: Date.now() })
    await expect(playPlaygroundFacility('playground-v1')).rejects.toThrow('ITEM_NOT_OWNED')
    await expect(playPlaygroundFacility('sofa-v1')).rejects.toThrow('NOT_PLAYABLE_FACILITY')

    await buyDollhouseItem('playground-v1')
    await buyDollhouseItem('bed-v1')
    await buyDollhouseItem('bathtub-v1')

    const before = (await db.candyWallet.get('primary'))!.balance
    const res = await playPlaygroundFacility('playground-v1', 'play-req-1')
    expect(res.cost).toBe(PLAYGROUND_PLAY_COST)
    expect(res.cost).toBe(2)
    expect(res.durationSeconds).toBe(PLAYGROUND_PLAY_DURATION_SECONDS)
    expect(res.durationSeconds).toBe(20)
    expect(res.balance).toBe(before - 2)

    // Bed sleep & bathtub bath also cost 2 candies for 20 seconds
    const sleepRes = await playPlaygroundFacility('bed-v1', 'sleep-req-1')
    expect(sleepRes.cost).toBe(2)
    expect(sleepRes.durationSeconds).toBe(20)
    expect(sleepRes.balance).toBe(before - 4)

    const bathRes = await playPlaygroundFacility('bathtub-v1', 'bath-req-1')
    expect(bathRes.cost).toBe(2)
    expect(bathRes.durationSeconds).toBe(20)
    expect(bathRes.balance).toBe(before - 6)

    // Hammock-tent forest sleep costs 5 candies for 20 seconds
    await exchangeCandyForDiamonds(10, 'ex-hammock')
    await buyDollhouseItem('hammock-tent-v1')
    const beforeHammock = (await db.candyWallet.get('primary'))!.balance
    const hammockRes = await playPlaygroundFacility('hammock-tent-v1', 'hammock-req-1')
    expect(hammockRes.cost).toBe(5)
    expect(hammockRes.durationSeconds).toBe(20)
    expect(hammockRes.balance).toBe(beforeHammock - 5)
    expect(FOREST_ANIMALS).toHaveLength(17)
    const pickedForest = pickRandomForestAnimal()
    expect(FOREST_ANIMALS.some((a) => a.id === pickedForest.id)).toBe(true)

    // Swimming pool ocean swim costs 10 candies for 20 seconds and randomly picks 2 distinct sea creatures from 9
    await buyDollhouseItem('swimming-pool-v1')
    const beforeSwim = (await db.candyWallet.get('primary'))!.balance
    const swimRes = await playPlaygroundFacility('swimming-pool-v1', 'swim-req-1')
    expect(swimRes.cost).toBe(10)
    expect(swimRes.durationSeconds).toBe(20)
    expect(swimRes.balance).toBe(beforeSwim - 10)
    expect(SEA_CREATURES).toHaveLength(9)
    const pickedSea = pickRandomSeaCreatures(2)
    expect(pickedSea).toHaveLength(2)
    expect(pickedSea[0].id).not.toBe(pickedSea[1].id)

    // Idempotent duplicate requestId does not charge twice
    const dup = await playPlaygroundFacility('playground-v1', 'play-req-1')
    expect(dup.cost).toBe(0)
    expect((await db.candyWallet.get('primary'))!.balance).toBe(beforeSwim - 10)

    // Rejects when candy balance < 10 for swimming pool
    await db.candyWallet.put({ id: 'primary', balance: 9, updatedAt: Date.now() })
    await expect(playPlaygroundFacility('swimming-pool-v1', 'swim-req-2')).rejects.toThrow('INSUFFICIENT_CANDY')

    // Rejects when candy balance < 5 for hammock sleep
    await db.candyWallet.put({ id: 'primary', balance: 4, updatedAt: Date.now() })
    await expect(playPlaygroundFacility('hammock-tent-v1', 'hammock-req-2')).rejects.toThrow('INSUFFICIENT_CANDY')

    // Rejects when candy balance < 2
    await db.candyWallet.put({ id: 'primary', balance: 1, updatedAt: Date.now() })
    await expect(playPlaygroundFacility('playground-v1', 'play-req-2')).rejects.toThrow('INSUFFICIENT_CANDY')
  })

  it('supports Santa Claus festival (20 candies, once per day), non-sellable gifts, and 15-day auto-expiration', async () => {
    expect(CHRISTMAS_FESTIVAL_ENABLED).toBe(true)
    expect(SANTA_FESTIVAL_COST).toBe(20)
    expect(CHRISTMAS_DECOR_TTL_MS).toBe(15 * 24 * 60 * 60 * 1000)
    expect(CHRISTMAS_FESTIVAL_REWARDS).toHaveLength(8)

    await db.candyWallet.put({ id: 'primary', balance: 500, updatedAt: Date.now() })
    await buyDollhouseItem('santa-claus-v1') // costs 3 diamonds -> 150 candies, leaves 350 candies

    // First festival on 2026-12-25 costs 20 candies
    const fest1 = await startChristmasFestival('santa-claus-v1', 'fest-day1-a', '2026-12-25')
    expect(fest1.cost).toBe(20)
    expect(fest1.balance).toBe(330)
    expect(hasUsedChristmasFestivalToday(fest1.state, '2026-12-25')).toBe(true)

    // Second festival on the same day is blocked
    await expect(startChristmasFestival('santa-claus-v1', 'fest-day1-b', '2026-12-25')).rejects.toThrow(
      'DAILY_FESTIVAL_LIMIT_REACHED'
    )

    // Unwrapping gift places a Christmas decoration directly into storage box with 15-day expiry
    const claimTime = 1_800_000_000_000
    const gift1 = await claimChristmasFestivalGift(() => 0, claimTime)
    expect(CHRISTMAS_FESTIVAL_REWARDS.some((r) => r.id === gift1.rewardItem.id)).toBe(true)
    expect(gift1.inventoryRow.ownedCount).toBe(1)
    expect(gift1.inventoryRow.expiresAtList).toEqual([claimTime + CHRISTMAS_DECOR_TTL_MS])

    // Claimed Christmas decoration cannot be sold
    await expect(sellDollhouseItem(gift1.rewardItem.id, 'sell-xmas-1')).rejects.toThrow('ITEM_NOT_SELLABLE')

    // Awarded decoration can be freely placed indoors (indoor-1f)
    const indoorPlaced = await placeFreeDollhouseItem('indoor-1f', gift1.rewardItem.id, 360, 220, 1)
    expect(indoorPlaced.placement.sceneId).toBe('indoor-1f')

    // Still present after 14 days
    const beforeExpiry = await loadDollhouseState(claimTime + 14 * 24 * 60 * 60 * 1000)
    expect(beforeExpiry.inventory.some((r) => r.itemId === gift1.rewardItem.id)).toBe(true)
    expect(beforeExpiry.placements.some((p) => p.itemId === gift1.rewardItem.id)).toBe(true)

    // Automatically expires and disappears from both storage and placed scenes after 15 days
    const afterExpiry = await loadDollhouseState(claimTime + CHRISTMAS_DECOR_TTL_MS + 1_000)
    expect(afterExpiry.inventory.some((r) => r.itemId === gift1.rewardItem.id)).toBe(false)
    expect(afterExpiry.placements.some((p) => p.itemId === gift1.rewardItem.id)).toBe(false)

    // Next day (2026-12-26) allows festival again, and reward can be placed outdoors (garden)
    const fest2 = await startChristmasFestival('santa-claus-v1', 'fest-day2-a', '2026-12-26')
    expect(fest2.cost).toBe(20)
    expect(fest2.balance).toBe(310)
    const gift2 = await claimChristmasFestivalGift(() => 0.5, claimTime + 86_400_000)
    const outdoorPlaced = await placeFreeDollhouseItem('garden', gift2.rewardItem.id, 480, 420, 1)
    expect(outdoorPlaced.placement.sceneId).toBe('garden')

    // Rejects when candy balance < 20 on another day
    await db.candyWallet.put({ id: 'primary', balance: 19, updatedAt: Date.now() })
    await expect(startChristmasFestival('santa-claus-v1', 'fest-day3-a', '2026-12-27')).rejects.toThrow(
      'INSUFFICIENT_CANDY'
    )
  })
})
