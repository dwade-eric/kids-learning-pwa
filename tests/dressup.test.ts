import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it } from 'vitest'
import { db } from '../src/services/db'
import { buyEquipment, equipItem, loadDressUpState, sellEquipment } from '../src/features/dressup/service'
import {
  BACKGROUND_PRICE_LEVELS,
  CAPE_PRICE_LEVELS,
  EQUIPMENT_CATALOG,
  LUXURY_PRICE_LEVELS,
  PREMIUM_PRICE_LEVELS
} from '../src/features/dressup/catalog'
import { ANIMATED_EQUIPMENT_ASSETS } from '../src/features/dressup/animatedAssets'
import { DRESSUP_BACKGROUNDS, DRESSUP_BACKGROUND_IDS } from '../src/features/dressup/backgrounds'
import { CAPE_ARTWORK, CAPE_ARTWORK_IDS } from '../src/features/dressup/CapeGraphic'
import { GLASSES_ARTWORK, GLASSES_ARTWORK_IDS, GLASSES_SCENE_PLACEMENTS } from '../src/features/dressup/GlassesGraphic'
import { HAT_ARTWORK, HAT_ARTWORK_IDS, HAT_SCENE_PLACEMENTS } from '../src/features/dressup/HatGraphic'
import { LUXURY_OUTFIT_CONFIGS, LUXURY_OUTFIT_IDS } from '../src/features/dressup/luxuryOutfits'
import { ACCESSORY_ANCHORS, SCENE_LAYER_Z_INDEX } from '../src/features/dressup/PrincessScene'

describe('dress-up shop', () => {
  beforeEach(async () => {
    await Promise.all([
      db.candyTransactions.clear(),
      db.candyWallet.clear(),
      db.equipmentPurchases.clear(),
      db.avatarAppearance.clear()
    ])
  })

  it('offers three additional luxury items in the top and dress categories', () => {
    const counts = new Map<string, number>()
    EQUIPMENT_CATALOG.forEach((item) => {
      counts.set(item.slot, (counts.get(item.slot) ?? 0) + 1)
      expect(item.price).toBeGreaterThanOrEqual(
        item.slot === 'cape' || item.slot === 'background'
          ? 200
          : item.slot === 'hat' || item.slot === 'glasses' ? 100 : 30
      )
      const maximum = item.slot === 'top' || item.slot === 'dress'
        ? 350
        : item.slot === 'hat' || item.slot === 'glasses'
          ? 500
          : item.slot === 'wings'
            ? 460
            : item.slot === 'cape'
              ? 380
              : item.slot === 'background' ? 360 : 200
      expect(item.price).toBeLessThanOrEqual(maximum)
    })

    expect(Object.fromEntries(counts)).toEqual({
      hair: 10,
      hat: 10,
      glasses: 10,
      cape: 5,
      wings: 6,
      top: 13,
      dress: 13,
      shoes: 10,
      hairclip: 10,
      necklace: 10,
      weapon: 10,
      background: 5
    })
    expect(EQUIPMENT_CATALOG.filter((item) => item.animated)).toHaveLength(25)
  })

  it('prices and configures all six luxury outfits as distinct non-GIF animations', () => {
    const luxuryCatalogItems = EQUIPMENT_CATALOG.filter((item) => LUXURY_OUTFIT_IDS.includes(item.id))

    expect(luxuryCatalogItems).toHaveLength(6)
    expect(Object.keys(LUXURY_OUTFIT_CONFIGS).sort()).toEqual([...LUXURY_OUTFIT_IDS].sort())

    for (const slot of ['top', 'dress'] as const) {
      const items = luxuryCatalogItems.filter((item) => item.slot === slot)
      expect(items.map((item) => item.price)).toEqual(LUXURY_PRICE_LEVELS)
      expect(items.every((item) => item.animated)).toBe(true)
      expect(new Set(items.map((item) => LUXURY_OUTFIT_CONFIGS[item.id].design)).size).toBe(3)
      items.forEach((item) => {
        const config = LUXURY_OUTFIT_CONFIGS[item.id]
        expect(config.slot).toBe(slot)
        expect(config.layerSrc).toMatch(/^\/layer-(top|dress)-.+-v2\.png$/)
        expect(config.effectSrc).toMatch(/^\/effect-(top|dress)-.+-v2\.png$/)
        expect(ANIMATED_EQUIPMENT_ASSETS[item.id]).toBeUndefined()
      })
    }
  })

  it('prices hats and glasses from 100 to 500 and animates every item at or above 300', () => {
    const premiumItems = EQUIPMENT_CATALOG.filter((item) => item.slot === 'hat' || item.slot === 'glasses')

    for (const slot of ['hat', 'glasses'] as const) {
      const items = premiumItems.filter((item) => item.slot === slot)
      expect(items.map((item) => item.price)).toEqual(PREMIUM_PRICE_LEVELS)
      expect(items.map((item) => item.animated)).toEqual(PREMIUM_PRICE_LEVELS.map((price) => price >= 300))
      expect(items.map((item, index) => (
        slot === 'hat' ? HAT_ARTWORK[item.id].luxury : GLASSES_ARTWORK[item.id].luxury
      ))).toEqual(items.map((_, index) => index + 1))
    }

    const animatedPremiumIds = premiumItems.filter((item) => item.price >= 300).map((item) => item.id).sort()
    const mappedPremiumIds = Object.keys(ANIMATED_EQUIPMENT_ASSETS)
      .filter((itemId) => itemId.startsWith('hat-') || itemId.startsWith('glasses-'))
      .sort()
    expect(mappedPremiumIds).toEqual(animatedPremiumIds)

    animatedPremiumIds.forEach((itemId) => {
      const asset = ANIMATED_EQUIPMENT_ASSETS[itemId]
      expect(asset.endsWith('.gif')).toBe(true)
    })
  })

  it('maps every hat to the five reference families and a fitted scene placement', () => {
    const hats = EQUIPMENT_CATALOG.filter((item) => item.slot === 'hat')
    const catalogIds = hats.map((item) => item.id).sort()

    expect([...HAT_ARTWORK_IDS].sort()).toEqual(catalogIds)
    expect(Object.keys(HAT_SCENE_PLACEMENTS).sort()).toEqual(catalogIds)
    expect(new Set(hats.map((item) => item.name)).size).toBe(10)

    const familyCounts = hats.reduce<Record<string, number>>((counts, item) => {
      const family = HAT_ARTWORK[item.id].family
      counts[family] = (counts[family] ?? 0) + 1
      return counts
    }, {})
    expect(familyCounts).toEqual({ woven: 2, cloche: 2, 'aqua-plume': 2, garden: 2, boater: 2 })

    hats.forEach((item) => {
      const placement = HAT_SCENE_PLACEMENTS[item.id]
      expect(Number.parseFloat(placement.top)).toBeGreaterThanOrEqual(5.5)
      expect(Number.parseFloat(placement.top)).toBeLessThanOrEqual(7)
      expect(Number.parseFloat(placement.left)).toBe(50)
      expect(Number.parseFloat(placement.width)).toBeGreaterThanOrEqual(32)
      expect(Number.parseFloat(placement.width)).toBeLessThanOrEqual(36)
    })
  })

  it('maps every pair of glasses to the five painted frame families', () => {
    const glasses = EQUIPMENT_CATALOG.filter((item) => item.slot === 'glasses')
    const catalogIds = glasses.map((item) => item.id).sort()

    expect([...GLASSES_ARTWORK_IDS].sort()).toEqual(catalogIds)
    expect(Object.keys(GLASSES_SCENE_PLACEMENTS).sort()).toEqual(catalogIds)
    expect(new Set(glasses.map((item) => item.name)).size).toBe(10)

    const familyCounts = glasses.reduce<Record<string, number>>((counts, item) => {
      const family = GLASSES_ARTWORK[item.id].family
      counts[family] = (counts[family] ?? 0) + 1
      return counts
    }, {})
    expect(familyCounts).toEqual({ round: 2, oval: 2, 'cat-eye': 2, browline: 2, butterfly: 2 })

    glasses.forEach((item) => {
      const placement = GLASSES_SCENE_PLACEMENTS[item.id]
      expect(Number.parseFloat(placement.top)).toBe(13.2)
      expect(Number.parseFloat(placement.left)).toBe(50)
      expect(Number.parseFloat(placement.width)).toBeGreaterThanOrEqual(17)
      expect(Number.parseFloat(placement.width)).toBeLessThanOrEqual(19)
    })
  })

  it('charges once for a purchase and persists the equipped item', async () => {
    await db.candyWallet.put({ id: 'primary', balance: 200, updatedAt: Date.now() })
    await buyEquipment('clip-heart')
    await buyEquipment('clip-heart')
    await equipItem('clip-heart')

    const state = await loadDressUpState()
    expect(state.balance).toBe(170)
    expect(state.purchases).toHaveLength(1)
    expect(state.appearance.equipped.hairclip).toBe('clip-heart')
    expect(await db.candyTransactions.count()).toBe(1)
  })

  it('rejects a purchase when the wallet balance is too low', async () => {
    await db.candyWallet.put({ id: 'primary', balance: 2, updatedAt: Date.now() })
    await expect(buyEquipment('dress-star')).rejects.toThrow('INSUFFICIENT_CANDY')
    expect(await db.equipmentPurchases.count()).toBe(0)
    expect((await db.candyWallet.get('primary'))?.balance).toBe(2)
  })

  it('does not equip an item that has not been purchased', async () => {
    await expect(equipItem('weapon-wand')).rejects.toThrow('ITEM_NOT_OWNED')
  })

  it('unequips the currently worn item when it is selected again', async () => {
    await db.candyWallet.put({ id: 'primary', balance: 200, updatedAt: Date.now() })
    await buyEquipment('clip-heart')
    await equipItem('clip-heart')
    const appearance = await equipItem('clip-heart')

    expect(appearance.equipped.hairclip).toBeUndefined()
    expect((await loadDressUpState()).appearance.equipped.hairclip).toBeUndefined()
  })

  it('sells an owned item for half price and removes it from the avatar', async () => {
    await db.candyWallet.put({ id: 'primary', balance: 200, updatedAt: Date.now() })
    await buyEquipment('clip-heart')
    await equipItem('clip-heart')

    const result = await sellEquipment('clip-heart')
    const state = await loadDressUpState()

    expect(result.refund).toBe(15)
    expect(state.balance).toBe(185)
    expect(state.purchases).toHaveLength(0)
    expect(state.appearance.equipped.hairclip).toBeUndefined()
    expect((await db.candyTransactions.where('source').equals('shop-sale').count())).toBe(1)
    await expect(sellEquipment('clip-heart')).rejects.toThrow('ITEM_NOT_OWNED')
    expect((await db.candyWallet.get('primary'))?.balance).toBe(185)
  })

  it('allows a sold item to be purchased again', async () => {
    await db.candyWallet.put({ id: 'primary', balance: 200, updatedAt: Date.now() })
    await buyEquipment('clip-heart')
    await sellEquipment('clip-heart')
    await buyEquipment('clip-heart')

    const state = await loadDressUpState()
    expect(state.purchases).toHaveLength(1)
    expect(state.balance).toBe(155)
  })

  it('rounds an odd half-price refund to the nearest whole candy', async () => {
    await db.candyWallet.put({ id: 'primary', balance: 100, updatedAt: Date.now() })
    await buyEquipment('hair-rose')

    const result = await sellEquipment('hair-rose')
    expect(result.refund).toBe(23)
    expect((await db.candyWallet.get('primary'))?.balance).toBe(78)
  })

  it('provides the five curated capes starting at 200 candy with dual-layer artwork', () => {
    const capes = EQUIPMENT_CATALOG.filter((item) => item.slot === 'cape')
    expect(capes.map((item) => item.price)).toEqual(CAPE_PRICE_LEVELS)
    expect(CAPE_PRICE_LEVELS[0]).toBe(200)
    expect([...CAPE_ARTWORK_IDS].sort()).toEqual(capes.map((item) => item.id).sort())

    const familyCounts = capes.reduce<Record<string, number>>((acc, item) => {
      const family = CAPE_ARTWORK[item.id].family
      acc[family] = (acc[family] ?? 0) + 1
      return acc
    }, {})
    expect(familyCounts).toEqual({ gradient: 2, royal: 2, plush: 1 })
  })

  it('provides garden, palace, amusement, school, and bedroom backgrounds starting at 200 candy', () => {
    const backgrounds = EQUIPMENT_CATALOG.filter((item) => item.slot === 'background')
    expect(backgrounds.map((item) => item.price)).toEqual(BACKGROUND_PRICE_LEVELS)
    expect(BACKGROUND_PRICE_LEVELS[0]).toBe(200)
    expect([...DRESSUP_BACKGROUND_IDS].sort()).toEqual(backgrounds.map((item) => item.id).sort())
    expect(backgrounds.map((item) => DRESSUP_BACKGROUNDS[item.id].theme)).toEqual([
      'garden',
      'palace',
      'amusement',
      'school',
      'bedroom'
    ])
  })

  it('orders paper-doll layers strictly from background to front accessories to prevent clipping', () => {
    const orderedKeys: (keyof typeof SCENE_LAYER_Z_INDEX)[] = [
      'background',
      'capeBack',
      'wings',
      'base',
      'hairBack',
      'shoes',
      'top',
      'dress',
      'capeFront',
      'luxuryEffect',
      'hairFront',
      'necklace',
      'glasses',
      'hairclip',
      'hat',
      'weapon'
    ]
    for (let i = 1; i < orderedKeys.length; i += 1) {
      expect(SCENE_LAYER_Z_INDEX[orderedKeys[i]]).toBeGreaterThan(SCENE_LAYER_Z_INDEX[orderedKeys[i - 1]])
    }
    expect(Number.parseFloat(ACCESSORY_ANCHORS.necklace.top)).toBeLessThan(24)
    expect(Number.parseFloat(ACCESSORY_ANCHORS.hairclip.left)).not.toBe(50)
  })
})
