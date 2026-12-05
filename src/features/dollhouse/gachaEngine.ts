import type { DollhouseTier } from '../../types'
import {
  DIAMOND_CANDY_RATE,
  DOLLHOUSE_ITEMS,
  GACHA_CONFIG,
  MAX_STACK_COUNT,
  dollhouseResalePrice,
  type DollhouseItem
} from './catalog'

export interface GachaPityState {
  gachaPityT3: number
  gachaPityT4: number
  gachaPityT5: number
}

export interface GachaRollOutcome {
  item: DollhouseItem
  tier: DollhouseTier
  isNew: boolean
  isDuplicateRefund: boolean
  convertedCandy: number
}

export interface GachaBatchResult {
  outcomes: GachaRollOutcome[]
  nextPity: GachaPityState
}

const RELEASED_ITEMS = DOLLHOUSE_ITEMS.filter((item) => item.released)

const ITEMS_BY_TIER: Record<DollhouseTier, DollhouseItem[]> = {
  1: RELEASED_ITEMS.filter((item) => item.tier === 1),
  2: RELEASED_ITEMS.filter((item) => item.tier === 2),
  3: RELEASED_ITEMS.filter((item) => item.tier === 3),
  4: RELEASED_ITEMS.filter((item) => item.tier === 4),
  5: RELEASED_ITEMS.filter((item) => item.tier === 5)
}

function rollBaseTier(rng: () => number): DollhouseTier {
  const value = rng()
  let cumulative = 0
  for (const entry of GACHA_CONFIG.tierWeights) {
    cumulative += entry.weight
    if (value < cumulative) return entry.tier
  }
  return 1
}

function pickWeightedItem(
  pool: DollhouseItem[],
  everOwnedIds: Set<string>,
  rng: () => number,
  preferUnownedOnly = false
): DollhouseItem {
  if (preferUnownedOnly) {
    const unowned = pool.filter((item) => !everOwnedIds.has(item.id))
    if (unowned.length > 0) {
      const gachaUnowned = unowned.filter((item) => item.gachaOnly)
      const target = gachaUnowned.length > 0 ? gachaUnowned : unowned
      return target[Math.min(target.length - 1, Math.floor(rng() * target.length))]
    }
  }

  let totalWeight = 0
  const weights = pool.map((item) => {
    const w = everOwnedIds.has(item.id) ? 1 : 2
    totalWeight += w
    return w
  })
  let target = rng() * totalWeight
  for (let i = 0; i < pool.length; i += 1) {
    target -= weights[i]
    if (target <= 0) return pool[i]
  }
  return pool[pool.length - 1]
}

export function rollGachaBatch(
  count: number,
  pity: GachaPityState,
  ownedCounts: Map<string, number>,
  everOwnedIds: Set<string>,
  rng: () => number = Math.random
): GachaBatchResult {
  let pityT3 = pity.gachaPityT3
  let pityT4 = pity.gachaPityT4
  let pityT5 = pity.gachaPityT5

  const workingOwned = new Map(ownedCounts)
  const workingEverOwned = new Set(everOwnedIds)
  const outcomes: GachaRollOutcome[] = []

  for (let i = 0; i < count; i += 1) {
    pityT3 += 1
    pityT4 += 1
    pityT5 += 1

    let tier = rollBaseTier(rng)
    let forcedT5 = false

    if (pityT5 >= GACHA_CONFIG.pityT5) {
      tier = 5
      forcedT5 = true
    } else if (pityT4 >= GACHA_CONFIG.pityT4 && tier < 4) {
      tier = 4
    } else if (pityT3 >= GACHA_CONFIG.pityT3 && tier < 3) {
      tier = 3
    }

    if (tier >= 5) {
      pityT5 = 0
      pityT4 = 0
      pityT3 = 0
    } else if (tier >= 4) {
      pityT4 = 0
      pityT3 = 0
    } else if (tier >= 3) {
      pityT3 = 0
    }

    const pool = ITEMS_BY_TIER[tier]
    const item = pickWeightedItem(pool, workingEverOwned, rng, forcedT5)
    const currentOwned = workingOwned.get(item.id) ?? 0
    const isNew = !workingEverOwned.has(item.id)

    let isDuplicateRefund = false
    let convertedCandy = 0

    if (item.isSkin || !item.stackable) {
      if (currentOwned >= 1) {
        isDuplicateRefund = true
        convertedCandy = dollhouseResalePrice(item.price) * DIAMOND_CANDY_RATE
      } else {
        workingOwned.set(item.id, 1)
      }
    } else if (currentOwned >= MAX_STACK_COUNT) {
      isDuplicateRefund = true
      convertedCandy = dollhouseResalePrice(item.price) * DIAMOND_CANDY_RATE
    } else {
      workingOwned.set(item.id, currentOwned + 1)
    }

    workingEverOwned.add(item.id)
    outcomes.push({
      item,
      tier,
      isNew,
      isDuplicateRefund,
      convertedCandy
    })
  }

  return {
    outcomes,
    nextPity: {
      gachaPityT3: pityT3,
      gachaPityT4: pityT4,
      gachaPityT5: pityT5
    }
  }
}
