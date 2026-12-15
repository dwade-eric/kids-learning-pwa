import type {
  DollhouseGachaMode,
  DollhouseGachaRecord,
  DollhouseInventoryRow,
  DollhousePlacement,
  DollhouseState,
  DollhouseWeatherMode
} from '../../types'
import { db, getAppSettings } from '../../services/db'
import { grantCandyInTransaction, spendCandyInTransaction } from '../../services/economy'
import { localDate } from '../../services/stamps'
import {
  CHRISTMAS_FESTIVAL_REWARDS,
  DIAMOND_CANDY_RATE,
  DOLLHOUSE_FAMILIES,
  DOLLHOUSE_LEVELS,
  FAMILIES_PER_TICKET_BONUS,
  FAMILY_COMPLETE_COZY_BONUS,
  GACHA_CONFIG,
  INITIAL_STORAGE_CAPACITY,
  MAX_STACK_COUNT,
  STORAGE_EXPANSION_COSTS,
  STORAGE_EXPANSION_STEP,
  dollhouseItemById,
  dollhouseResalePrice,
  dollhouseSlotById,
  getPreviousVariant,
  levelForCozyScore,
  slotUnlockPrice,
  type DollhouseItem
} from './catalog'
import { rollGachaBatch, type GachaRollOutcome } from './gachaEngine'
import { SCENE_SLOTS } from './scenes'

const INITIAL_UNLOCKED_SLOTS = SCENE_SLOTS.filter((slot) => slot.initialUnlocked).map((slot) => slot.id)

export function createInitialDollhouseState(now = Date.now()): DollhouseState {
  return {
    id: 'primary',
    level: 1,
    cozyScore: 0,
    diamonds: 0,
    weatherMode: 'sunny',
    princessVisitEnabled: false,
    storageCapacity: INITIAL_STORAGE_CAPACITY,
    storageExpandTier: 0,
    unlockedSlotIds: [...INITIAL_UNLOCKED_SLOTS],
    paidSlotUnlockCount: 0,
    slotUnlockTickets: 0,
    freeGachaTickets: 0,
    gachaTotalCount: 0,
    gachaPityT3: 0,
    gachaPityT4: 0,
    gachaPityT5: 0,
    claimedMilestoneLevels: [1],
    completedFamilyIds: [],
    updatedAt: now
  }
}

async function ensureStateInTransaction(): Promise<DollhouseState> {
  const existing = await db.dollhouseState.get('primary')
  if (existing) {
    const missingInitial = INITIAL_UNLOCKED_SLOTS.filter((id) => !existing.unlockedSlotIds.includes(id))
    if (missingInitial.length === 0) return existing
    const migrated: DollhouseState = {
      ...existing,
      unlockedSlotIds: [...existing.unlockedSlotIds, ...missingInitial],
      updatedAt: Date.now()
    }
    await db.dollhouseState.put(migrated)
    return migrated
  }
  const initial = createInitialDollhouseState()
  await db.dollhouseState.put(initial)
  return initial
}

export function computeStorageUsed(inventory: DollhouseInventoryRow[]): number {
  let used = 0
  for (const row of inventory) {
    const item = dollhouseItemById(row.itemId)
    if (!item || item.isSkin) continue
    used += Math.max(0, row.ownedCount - row.placedCount)
  }
  return used
}

async function recalculateProgressionInTransaction(
  state: DollhouseState
): Promise<{ state: DollhouseState; leveledUp: boolean; newlyCompletedFamilies: string[] }> {
  const inventory = await db.dollhouseInventory.toArray()
  const everOwnedSet = new Set(inventory.filter((row) => row.everOwned).map((row) => row.itemId))

  let cozyScore = 0
  for (const itemId of everOwnedSet) {
    const item = dollhouseItemById(itemId)
    if (item) cozyScore += item.cozyValue
  }

  const completedSet = new Set(state.completedFamilyIds)
  const newlyCompletedFamilies: string[] = []

  for (const family of DOLLHOUSE_FAMILIES) {
    if (family.variantIds.every((id) => everOwnedSet.has(id))) {
      if (!completedSet.has(family.id)) {
        completedSet.add(family.id)
        newlyCompletedFamilies.push(family.id)
      }
    }
  }

  const prevCompletedCount = state.completedFamilyIds.length
  const nextCompletedCount = completedSet.size
  cozyScore += nextCompletedCount * FAMILY_COMPLETE_COZY_BONUS

  const prevTicketMilestones = Math.floor(prevCompletedCount / FAMILIES_PER_TICKET_BONUS)
  const nextTicketMilestones = Math.floor(nextCompletedCount / FAMILIES_PER_TICKET_BONUS)
  let freeGachaTickets = state.freeGachaTickets + Math.max(0, nextTicketMilestones - prevTicketMilestones)
  let slotUnlockTickets = state.slotUnlockTickets
  let storageCapacity = state.storageCapacity

  const matchedLevel = levelForCozyScore(cozyScore)
  const claimedSet = new Set(state.claimedMilestoneLevels)
  let leveledUp = matchedLevel.level > state.level

  for (const lvl of DOLLHOUSE_LEVELS) {
    if (lvl.level <= matchedLevel.level && !claimedSet.has(lvl.level)) {
      claimedSet.add(lvl.level)
      freeGachaTickets += lvl.freeGachaTickets
      slotUnlockTickets += lvl.slotUnlockTickets
      storageCapacity += lvl.storageBonus
      if (lvl.candyGift > 0) {
        await grantCandyInTransaction(
          `dollhouse-milestone:level-${lvl.level}`,
          'dollhouse-milestone',
          `level-${lvl.level}`,
          lvl.candyGift
        )
      }
      if (lvl.level > state.level) leveledUp = true
    }
  }

  const updated: DollhouseState = {
    ...state,
    level: matchedLevel.level,
    cozyScore,
    storageCapacity,
    slotUnlockTickets,
    freeGachaTickets,
    claimedMilestoneLevels: Array.from(claimedSet).sort((a, b) => a - b),
    completedFamilyIds: Array.from(completedSet),
    updatedAt: Date.now()
  }
  await db.dollhouseState.put(updated)
  return { state: updated, leveledUp, newlyCompletedFamilies }
}

export const CHRISTMAS_DECOR_TTL_MS = 15 * 24 * 60 * 60 * 1000

export function isChristmasFestivalDecor(item?: Pick<DollhouseItem, 'familyId'>): boolean {
  return Boolean(item && item.familyId === 'christmas-festival-decor')
}

export function remainingChristmasDecorDays(
  row: Pick<DollhouseInventoryRow, 'familyId' | 'firstAcquiredAt' | 'expiresAtList'>,
  now: number = Date.now()
): number | undefined {
  if (row.familyId !== 'christmas-festival-decor') return undefined
  const list =
    row.expiresAtList && row.expiresAtList.length > 0
      ? row.expiresAtList
      : [row.firstAcquiredAt + CHRISTMAS_DECOR_TTL_MS]
  const latestExpiry = Math.max(...list)
  const remainingMs = latestExpiry - now
  if (remainingMs <= 0) return 0
  return Math.max(1, Math.ceil(remainingMs / (24 * 60 * 60 * 1000)))
}

async function pruneExpiredChristmasDecorInTransaction(now: number = Date.now()): Promise<boolean> {
  const rows = await db.dollhouseInventory
    .where('familyId')
    .equals('christmas-festival-decor')
    .toArray()
  let mutated = false

  for (const row of rows) {
    const rawList =
      row.expiresAtList && row.expiresAtList.length > 0
        ? row.expiresAtList
        : Array.from({ length: Math.max(0, row.ownedCount) }, () => row.firstAcquiredAt + CHRISTMAS_DECOR_TTL_MS)
    const validList = rawList.filter((ts) => ts > now).sort((a, b) => a - b)

    if (validList.length === row.ownedCount && row.expiresAtList && row.expiresAtList.length === validList.length) {
      continue
    }

    mutated = true
    const placements = await db.dollhousePlacements.where('itemId').equals(row.itemId).toArray()

    if (validList.length === 0) {
      if (placements.length > 0) {
        await db.dollhousePlacements.bulkDelete(placements.map((p) => p.slotId))
      }
      await db.dollhouseInventory.delete(row.itemId)
    } else {
      let nextPlacedCount = placements.length
      if (placements.length > validList.length) {
        const excess = placements
          .sort((a, b) => a.placedAt - b.placedAt)
          .slice(0, placements.length - validList.length)
        await db.dollhousePlacements.bulkDelete(excess.map((p) => p.slotId))
        nextPlacedCount = validList.length
      }
      await db.dollhouseInventory.put({
        ...row,
        ownedCount: validList.length,
        placedCount: nextPlacedCount,
        expiresAtList: validList,
        updatedAt: now
      })
    }
  }

  return mutated
}

export async function loadDollhouseState(now: number = Date.now()) {
  const state = await db.transaction(
    'rw',
    [db.dollhouseState, db.dollhouseInventory, db.dollhousePlacements, db.candyWallet, db.candyTransactions],
    async () => {
      const current = await ensureStateInTransaction()
      const pruned = await pruneExpiredChristmasDecorInTransaction(now)
      if (pruned) {
        const prog = await recalculateProgressionInTransaction(current)
        return prog.state
      }
      return current
    }
  )
  const today = localDate()
  const [inventory, placements, wallet, todayGacha, settings] = await Promise.all([
    db.dollhouseInventory.toArray(),
    db.dollhousePlacements.toArray(),
    db.candyWallet.get('primary'),
    db.dollhouseGachaRecords.where('awardDate').equals(today).toArray(),
    getAppSettings()
  ])
  const todayPaidGachaCount = todayGacha.filter((record) => record.mode !== 'ticket').length
  const dailyGachaLimit = settings.dollhouseDailyGachaLimit ?? GACHA_CONFIG.defaultDailyPaidLimit
  return {
    state,
    inventory,
    placements,
    balance: wallet?.balance ?? 0,
    storageUsed: computeStorageUsed(inventory),
    todayPaidGachaCount,
    dailyGachaLimit
  }
}

export async function buyDollhouseItem(
  itemId: string,
  requestId: string = crypto.randomUUID(),
  autoPlace?: { sceneId: DollhousePlacement['sceneId']; x: number; y: number; scale?: number }
) {
  const item = dollhouseItemById(itemId)
  if (!item) throw new Error('ITEM_NOT_FOUND')
  if (!item.released) throw new Error('ITEM_LOCKED_UNRELEASED')
  if (item.gachaOnly) throw new Error('GACHA_ONLY_ITEM')

  return db.transaction(
    'rw',
    [db.dollhouseState, db.dollhouseInventory, db.dollhousePlacements, db.candyWallet, db.candyTransactions],
    async () => {
      const state = await ensureStateInTransaction()

      // Enforce strict sequential unlock (variantIndex - 1 must have everOwned === true)
      const prevVariant = getPreviousVariant(item)
      if (prevVariant) {
        const prevRow = await db.dollhouseInventory.get(prevVariant.id)
        if (!prevRow?.everOwned) throw new Error('PREREQUISITE_NOT_OWNED')
      }

      const existing = await db.dollhouseInventory.get(itemId)
      const currentOwned = existing?.ownedCount ?? 0
      if (item.isSkin || !item.stackable) {
        if (currentOwned >= 1) throw new Error('ALREADY_OWNED')
      } else if (currentOwned >= MAX_STACK_COUNT) {
        throw new Error('STACK_LIMIT_REACHED')
      }

      if (!item.isSkin && !autoPlace) {
        const allInventory = await db.dollhouseInventory.toArray()
        const used = computeStorageUsed(allInventory)
        if (used >= state.storageCapacity) throw new Error('STORAGE_FULL')
      }

      const currentDiamonds = state.diamonds ?? 0
      const diamondsSpent = Math.min(currentDiamonds, item.price)
      let candySpent = 0
      if (currentDiamonds < item.price) {
        const missingDiamonds = item.price - currentDiamonds
        const candyNeeded = missingDiamonds * DIAMOND_CANDY_RATE
        const wallet = await db.candyWallet.get('primary')
        const currentCandies = wallet?.balance ?? 0
        if (currentCandies < candyNeeded) {
          throw new Error('INSUFFICIENT_DIAMONDS_AND_CANDY')
        }
        await spendCandyInTransaction(
          `dollhouse-shop-candy:${requestId}`,
          item.id,
          candyNeeded,
          'dollhouse-shop'
        )
        candySpent = candyNeeded
      }

      const now = Date.now()
      const stateAfterSpend: DollhouseState = {
        ...state,
        diamonds: currentDiamonds - diamondsSpent,
        updatedAt: now
      }
      await db.dollhouseState.put(stateAfterSpend)

      let placement: DollhousePlacement | undefined
      if (autoPlace) {
        const clampedX = Math.round(Math.min(940, Math.max(60, autoPlace.x)))
        const clampedY = Math.round(Math.min(620, Math.max(70, autoPlace.y)))
        const clampedScale = Math.round(Math.min(2.2, Math.max(0.5, autoPlace.scale ?? 1)) * 100) / 100
        placement = {
          slotId: `free:${autoPlace.sceneId}:${crypto.randomUUID()}`,
          sceneId: autoPlace.sceneId,
          itemId: item.id,
          x: clampedX,
          y: clampedY,
          scale: clampedScale,
          placedAt: now,
          updatedAt: now
        }
        await db.dollhousePlacements.put(placement)
      }

      const inventoryRow: DollhouseInventoryRow = existing
        ? {
            ...existing,
            ownedCount: existing.ownedCount + 1,
            placedCount: existing.placedCount + (placement ? 1 : 0),
            everOwned: true,
            updatedAt: now
          }
        : {
            itemId: item.id,
            familyId: item.familyId,
            variantIndex: item.variantIndex,
            tier: item.tier,
            ownedCount: 1,
            placedCount: placement ? 1 : 0,
            everOwned: true,
            firstAcquiredAt: now,
            updatedAt: now
          }
      await db.dollhouseInventory.put(inventoryRow)

      const prog = await recalculateProgressionInTransaction(stateAfterSpend)
      const wallet = await db.candyWallet.get('primary')
      return {
        item,
        inventoryRow,
        placement,
        state: prog.state,
        diamonds: prog.state.diamonds ?? 0,
        diamondsSpent,
        candySpent,
        balance: wallet?.balance ?? 0,
        leveledUp: prog.leveledUp,
        newlyCompletedFamilies: prog.newlyCompletedFamilies
      }
    }
  )
}

const processedSellRequestIds = new Set<string>()

export async function sellDollhouseItem(itemId: string, requestId: string = crypto.randomUUID()) {
  const item = dollhouseItemById(itemId)
  if (!item) throw new Error('ITEM_NOT_FOUND')
  if (isChristmasFestivalDecor(item)) throw new Error('ITEM_NOT_SELLABLE')

  return db.transaction(
    'rw',
    [db.dollhouseState, db.dollhouseInventory, db.dollhousePlacements, db.candyWallet],
    async () => {
      const existing = await db.dollhouseInventory.get(itemId)
      const state = await ensureStateInTransaction()
      if (processedSellRequestIds.has(requestId)) {
        const wallet = await db.candyWallet.get('primary')
        return {
          refund: 0,
          inventoryRow: existing ?? {
            itemId,
            familyId: item.familyId,
            variantIndex: item.variantIndex,
            tier: item.tier,
            ownedCount: 0,
            placedCount: 0,
            everOwned: true,
            firstAcquiredAt: Date.now(),
            updatedAt: Date.now()
          },
          state,
          diamonds: state.diamonds ?? 0,
          balance: wallet?.balance ?? 0
        }
      }

      const placements = await db.dollhousePlacements.where('itemId').equals(itemId).toArray()
      const currentOwned = existing
        ? (item.isSkin ? existing.ownedCount : Math.max(existing.ownedCount, placements.length))
        : (item.isSkin ? 0 : placements.length)
      if (currentOwned <= 0) throw new Error('ITEM_NOT_OWNED')

      // Always sell strictly 1 copy per call
      const nextOwned = Math.max(0, currentOwned - 1)
      let placedCount = placements.length
      if (item.isSkin) {
        if (nextOwned === 0 && placements.length > 0) {
          await db.dollhousePlacements.bulkDelete(placements.map((p) => p.slotId))
          placedCount = 0
        }
      } else if (placements.length > nextOwned && placements.length > 0) {
        // Remove strictly 1 placement (most recently placed) when all remaining copies are placed
        const toRemove = placements.sort((a, b) => b.placedAt - a.placedAt)[0]
        await db.dollhousePlacements.delete(toRemove.slotId)
        placedCount = Math.max(0, placements.length - 1)
      }

      const refund = dollhouseResalePrice(item.price)
      const now = Date.now()
      const nextDiamonds = (state.diamonds ?? 0) + refund
      const updatedState: DollhouseState = {
        ...state,
        diamonds: nextDiamonds,
        updatedAt: now
      }
      await db.dollhouseState.put(updatedState)

      const updatedRow: DollhouseInventoryRow = {
        itemId,
        familyId: existing?.familyId ?? item.familyId,
        variantIndex: existing?.variantIndex ?? item.variantIndex,
        tier: existing?.tier ?? item.tier,
        ownedCount: nextOwned,
        placedCount,
        everOwned: true, // Preserve unlock history so sequential unlock chain never breaks
        firstAcquiredAt: existing?.firstAcquiredAt ?? now,
        updatedAt: now
      }
      await db.dollhouseInventory.put(updatedRow)
      processedSellRequestIds.add(requestId)

      const wallet = await db.candyWallet.get('primary')
      return {
        refund,
        inventoryRow: updatedRow,
        state: updatedState,
        diamonds: nextDiamonds,
        balance: wallet?.balance ?? 0
      }
    }
  )
}

export async function placeDollhouseItem(slotId: string, itemId: string) {
  const slot = dollhouseSlotById(slotId)
  if (!slot) throw new Error('SLOT_NOT_FOUND')
  const item = dollhouseItemById(itemId)
  if (!item) throw new Error('ITEM_NOT_FOUND')
  if (item.mountType !== slot.mountType) throw new Error('SLOT_INCOMPATIBLE')

  return db.transaction(
    'rw',
    [db.dollhouseState, db.dollhouseInventory, db.dollhousePlacements],
    async () => {
      const state = await ensureStateInTransaction()
      if (!state.unlockedSlotIds.includes(slotId)) throw new Error('SLOT_LOCKED')

      const targetRow = await db.dollhouseInventory.get(itemId)
      if (!targetRow || targetRow.ownedCount <= 0) throw new Error('ITEM_NOT_OWNED')

      const currentPlacement = await db.dollhousePlacements.get(slotId)
      if (currentPlacement?.itemId === itemId) {
        return {
          placement: currentPlacement,
          replacedItemId: undefined,
          inventory: await db.dollhouseInventory.toArray(),
          state
        }
      }

      if (!item.isSkin && targetRow.ownedCount - targetRow.placedCount <= 0) {
        throw new Error('NO_UNPLACED_COPY')
      }

      const now = Date.now()
      let replacedItemId: string | undefined
      if (currentPlacement) {
        replacedItemId = currentPlacement.itemId
        const prevRow = await db.dollhouseInventory.get(currentPlacement.itemId)
        if (prevRow) {
          await db.dollhouseInventory.put({
            ...prevRow,
            placedCount: Math.max(0, prevRow.placedCount - 1),
            updatedAt: now
          })
        }
      }

      const freshTarget = await db.dollhouseInventory.get(itemId)
      if (freshTarget) {
        await db.dollhouseInventory.put({
          ...freshTarget,
          placedCount: freshTarget.placedCount + 1,
          updatedAt: now
        })
      }

      const placement: DollhousePlacement = {
        slotId,
        sceneId: slot.sceneId,
        itemId,
        placedAt: now,
        updatedAt: now
      }
      await db.dollhousePlacements.put(placement)

      return {
        placement,
        replacedItemId,
        inventory: await db.dollhouseInventory.toArray(),
        state
      }
    }
  )
}

export async function placeFreeDollhouseItem(
  sceneId: DollhousePlacement['sceneId'],
  itemId: string,
  x: number,
  y: number,
  scale = 1
) {
  const item = dollhouseItemById(itemId)
  if (!item) throw new Error('ITEM_NOT_FOUND')
  if (!item.released) throw new Error('ITEM_LOCKED_UNRELEASED')

  return db.transaction(
    'rw',
    [db.dollhouseState, db.dollhouseInventory, db.dollhousePlacements],
    async () => {
      const state = await ensureStateInTransaction()
      const targetRow = await db.dollhouseInventory.get(itemId)
      if (!targetRow || targetRow.ownedCount <= 0) throw new Error('ITEM_NOT_OWNED')
      if (!item.isSkin && targetRow.ownedCount - targetRow.placedCount <= 0) {
        throw new Error('NO_UNPLACED_COPY')
      }

      const now = Date.now()
      const clampedX = Math.round(Math.min(940, Math.max(60, x)))
      const clampedY = Math.round(Math.min(620, Math.max(70, y)))
      const clampedScale = Math.round(Math.min(2.2, Math.max(0.5, scale)) * 100) / 100
      const placement: DollhousePlacement = {
        slotId: `free:${sceneId}:${crypto.randomUUID()}`,
        sceneId,
        itemId,
        x: clampedX,
        y: clampedY,
        scale: clampedScale,
        placedAt: now,
        updatedAt: now
      }

      await db.dollhousePlacements.put(placement)
      await db.dollhouseInventory.put({
        ...targetRow,
        placedCount: targetRow.placedCount + 1,
        updatedAt: now
      })

      return {
        placement,
        inventory: await db.dollhouseInventory.toArray(),
        state
      }
    }
  )
}

export async function updateDollhousePlacementTransform(
  slotId: string,
  patch: { x?: number; y?: number; scale?: number }
) {
  return db.transaction('rw', [db.dollhousePlacements], async () => {
    const existing = await db.dollhousePlacements.get(slotId)
    if (!existing) throw new Error('PLACEMENT_NOT_FOUND')
    const slot = dollhouseSlotById(slotId)
    const baseX = existing.x ?? slot?.x ?? 500
    const baseY = existing.y ?? slot?.y ?? 450
    const baseScale = existing.scale ?? 1
    const updated: DollhousePlacement = {
      ...existing,
      x: patch.x !== undefined ? Math.round(Math.min(940, Math.max(60, patch.x))) : baseX,
      y: patch.y !== undefined ? Math.round(Math.min(620, Math.max(70, patch.y))) : baseY,
      scale: patch.scale !== undefined
        ? Math.round(Math.min(2.2, Math.max(0.5, patch.scale)) * 100) / 100
        : baseScale,
      updatedAt: Date.now()
    }
    await db.dollhousePlacements.put(updated)
    return updated
  })
}

export async function removeDollhousePlacement(slotId: string) {
  return db.transaction(
    'rw',
    [db.dollhouseState, db.dollhouseInventory, db.dollhousePlacements],
    async () => {
      const existing = await db.dollhousePlacements.get(slotId)
      const state = await ensureStateInTransaction()
      if (!existing) {
        return { removedItemId: undefined, inventory: await db.dollhouseInventory.toArray(), state }
      }
      await db.dollhousePlacements.delete(slotId)
      const row = await db.dollhouseInventory.get(existing.itemId)
      if (row) {
        await db.dollhouseInventory.put({
          ...row,
          placedCount: Math.max(0, row.placedCount - 1),
          updatedAt: Date.now()
        })
      }
      return {
        removedItemId: existing.itemId,
        inventory: await db.dollhouseInventory.toArray(),
        state
      }
    }
  )
}

export async function unlockPlacementSlot(slotId: string, useTicket = false) {
  const slot = dollhouseSlotById(slotId)
  if (!slot) throw new Error('SLOT_NOT_FOUND')

  return db.transaction(
    'rw',
    [db.dollhouseState, db.candyWallet, db.candyTransactions],
    async () => {
      const state = await ensureStateInTransaction()
      if (state.unlockedSlotIds.includes(slotId)) {
        const wallet = await db.candyWallet.get('primary')
        return { state, balance: wallet?.balance ?? 0, cost: 0 }
      }

      let cost = 0
      let slotUnlockTickets = state.slotUnlockTickets
      let paidSlotUnlockCount = state.paidSlotUnlockCount

      if (useTicket) {
        if (slotUnlockTickets <= 0) throw new Error('NO_SLOT_TICKET')
        slotUnlockTickets -= 1
      } else {
        cost = slotUnlockPrice(paidSlotUnlockCount)
        await spendCandyInTransaction(`dollhouse-slot:${slotId}`, slotId, cost, 'dollhouse-slot')
        paidSlotUnlockCount += 1
      }

      const updated: DollhouseState = {
        ...state,
        unlockedSlotIds: [...state.unlockedSlotIds, slotId],
        slotUnlockTickets,
        paidSlotUnlockCount,
        updatedAt: Date.now()
      }
      await db.dollhouseState.put(updated)
      const wallet = await db.candyWallet.get('primary')
      return { state: updated, balance: wallet?.balance ?? 0, cost }
    }
  )
}

export async function expandStorageBox(requestId: string = crypto.randomUUID()) {
  return db.transaction(
    'rw',
    [db.dollhouseState, db.candyWallet, db.candyTransactions],
    async () => {
      const state = await ensureStateInTransaction()
      const nextTier = state.storageExpandTier
      if (nextTier >= STORAGE_EXPANSION_COSTS.length) throw new Error('STORAGE_MAX_TIER')

      const cost = STORAGE_EXPANSION_COSTS[nextTier]
      const txId = `dollhouse-storage:tier-${nextTier + 1}:${requestId}`
      const existingTx = await db.candyTransactions.get(txId)
      if (existingTx) {
        const wallet = await db.candyWallet.get('primary')
        return { state, balance: wallet?.balance ?? 0, newCapacity: state.storageCapacity, cost: 0 }
      }

      await spendCandyInTransaction(txId, `storage-tier-${nextTier + 1}`, cost, 'dollhouse-storage')
      const updated: DollhouseState = {
        ...state,
        storageCapacity: state.storageCapacity + STORAGE_EXPANSION_STEP,
        storageExpandTier: nextTier + 1,
        updatedAt: Date.now()
      }
      await db.dollhouseState.put(updated)
      const wallet = await db.candyWallet.get('primary')
      return { state: updated, balance: wallet?.balance ?? 0, newCapacity: updated.storageCapacity, cost }
    }
  )
}

export async function exchangeCandyForDiamonds(
  diamondCount: number,
  requestId: string = crypto.randomUUID()
) {
  if (!Number.isSafeInteger(diamondCount) || diamondCount <= 0) {
    throw new Error('INVALID_DIAMOND_AMOUNT')
  }
  const candyCost = diamondCount * DIAMOND_CANDY_RATE
  const txId = `dollhouse-diamond-exchange:${requestId}`

  return db.transaction(
    'rw',
    [db.dollhouseState, db.candyWallet, db.candyTransactions],
    async () => {
      const state = await ensureStateInTransaction()
      const existingTx = await db.candyTransactions.get(txId)
      if (existingTx) {
        const wallet = await db.candyWallet.get('primary')
        return {
          state,
          diamonds: state.diamonds ?? 0,
          balance: wallet?.balance ?? 0,
          candyCost: 0
        }
      }

      const tx = await spendCandyInTransaction(
        txId,
        `diamonds:${diamondCount}`,
        candyCost,
        'dollhouse-diamond-exchange'
      )
      const nextDiamonds = (state.diamonds ?? 0) + diamondCount
      const updated: DollhouseState = {
        ...state,
        diamonds: nextDiamonds,
        updatedAt: Date.now()
      }
      await db.dollhouseState.put(updated)
      return {
        state: updated,
        diamonds: nextDiamonds,
        balance: tx.balanceAfter,
        candyCost
      }
    }
  )
}

export async function drawDollhouseGacha(
  mode: DollhouseGachaMode,
  requestId: string = crypto.randomUUID(),
  rng: () => number = Math.random
) {
  const settings = await getAppSettings()
  const dailyLimit = settings.dollhouseDailyGachaLimit ?? GACHA_CONFIG.defaultDailyPaidLimit
  const count = mode === 'five' ? 5 : 1
  const today = localDate()

  return db.transaction(
    'rw',
    [
      db.dollhouseState,
      db.dollhouseInventory,
      db.dollhouseGachaRecords,
      db.candyWallet,
      db.candyTransactions
    ],
    async () => {
      const state = await ensureStateInTransaction()
      const existingBatch = await db.dollhouseGachaRecords.where('id').startsWith(`gacha:${requestId}:`).toArray()
      if (existingBatch.length > 0) {
        const wallet = await db.candyWallet.get('primary')
        return {
          results: existingBatch.map<GachaRollOutcome>((rec) => ({
            item: dollhouseItemById(rec.itemId)!,
            tier: rec.tier,
            isNew: false,
            isDuplicateRefund: rec.convertedCandy > 0,
            convertedCandy: rec.convertedCandy
          })),
          state,
          balance: wallet?.balance ?? 0,
          leveledUp: false
        }
      }

      let freeGachaTickets = state.freeGachaTickets
      let diamonds = state.diamonds ?? 0
      if (mode === 'ticket') {
        if (freeGachaTickets <= 0) throw new Error('NO_GACHA_TICKET')
        freeGachaTickets -= 1
      } else {
        if (dailyLimit > 0) {
          const todayRecords = await db.dollhouseGachaRecords.where('awardDate').equals(today).toArray()
          const paidToday = todayRecords.filter((rec) => rec.mode !== 'ticket').length
          if (paidToday + count > dailyLimit) throw new Error('DAILY_GACHA_LIMIT_REACHED')
        }
        const diamondCost = mode === 'five' ? GACHA_CONFIG.fiveDiamondCost : GACHA_CONFIG.singleDiamondCost
        if (diamonds < diamondCost) throw new Error('INSUFFICIENT_DIAMONDS')
        diamonds -= diamondCost
      }

      const inventory = await db.dollhouseInventory.toArray()
      const ownedCounts = new Map(inventory.map((row) => [row.itemId, row.ownedCount]))
      const everOwnedIds = new Set(inventory.filter((row) => row.everOwned).map((row) => row.itemId))

      const batch = rollGachaBatch(
        count,
        {
          gachaPityT3: state.gachaPityT3,
          gachaPityT4: state.gachaPityT4,
          gachaPityT5: state.gachaPityT5
        },
        ownedCounts,
        everOwnedIds,
        rng
      )

      const now = Date.now()
      let totalRefund = 0
      const records: DollhouseGachaRecord[] = []

      for (let i = 0; i < batch.outcomes.length; i += 1) {
        const outcome = batch.outcomes[i]
        const item = outcome.item
        if (outcome.isDuplicateRefund) {
          totalRefund += outcome.convertedCandy
        } else {
          const currentRow = await db.dollhouseInventory.get(item.id)
          const updatedRow: DollhouseInventoryRow = currentRow
            ? {
                ...currentRow,
                ownedCount: currentRow.ownedCount + 1,
                everOwned: true,
                updatedAt: now
              }
            : {
                itemId: item.id,
                familyId: item.familyId,
                variantIndex: item.variantIndex,
                tier: item.tier,
                ownedCount: 1,
                placedCount: 0,
                everOwned: true,
                firstAcquiredAt: now,
                updatedAt: now
              }
          await db.dollhouseInventory.put(updatedRow)
        }
        records.push({
          id: `gacha:${requestId}:${i}`,
          batchId: requestId,
          mode,
          itemId: item.id,
          tier: outcome.tier,
          convertedCandy: outcome.convertedCandy,
          awardDate: today,
          createdAt: now + i
        })
      }

      await db.dollhouseGachaRecords.bulkAdd(records)
      if (totalRefund > 0) {
        await grantCandyInTransaction(
          `dollhouse-gacha-refund:${requestId}`,
          'dollhouse-gacha-refund',
          requestId,
          totalRefund
        )
      }

      const stateAfterDraw: DollhouseState = {
        ...state,
        diamonds,
        freeGachaTickets,
        gachaTotalCount: state.gachaTotalCount + count,
        gachaPityT3: batch.nextPity.gachaPityT3,
        gachaPityT4: batch.nextPity.gachaPityT4,
        gachaPityT5: batch.nextPity.gachaPityT5,
        updatedAt: now
      }
      await db.dollhouseState.put(stateAfterDraw)

      const prog = await recalculateProgressionInTransaction(stateAfterDraw)
      const wallet = await db.candyWallet.get('primary')
      return {
        results: batch.outcomes,
        state: prog.state,
        balance: wallet?.balance ?? 0,
        leveledUp: prog.leveledUp,
        newlyCompletedFamilies: prog.newlyCompletedFamilies
      }
    }
  )
}

export const PLAYGROUND_PLAY_COST = 2
export const HAMMOCK_SLEEP_COST = 5
export const SWIMMING_POOL_COST = 10
export const SANTA_FESTIVAL_COST = 20
export const CHRISTMAS_FESTIVAL_ENABLED = true
export const PLAYGROUND_PLAY_DURATION_SECONDS = 20

export type FacilityInteractionKind = 'play' | 'sleep' | 'bath' | 'hammock-sleep' | 'swim' | 'christmas-festival'

export interface FacilityInteractionInfo {
  kind: FacilityInteractionKind
  actionLabel: string
  confirmTitle: (name: string) => string
  confirmDesc: string
  finishMessage: (name: string) => string
  cost: number
  durationSeconds: number
}

export function getFacilityInteraction(item?: DollhouseItem): FacilityInteractionInfo | undefined {
  if (!item) return undefined
  if (item.familyId === 'playground') {
    return {
      kind: 'play',
      actionLabel: '玩耍',
      confirmTitle: (name) => `去「${name}」玩耍？`,
      confirmDesc: `由你当前变装商城的公主形象畅玩 ${PLAYGROUND_PLAY_DURATION_SECONDS} 秒专属动画！`,
      finishMessage: (name) => `在「${name}」玩耍结束啦，好开心！`,
      cost: PLAYGROUND_PLAY_COST,
      durationSeconds: PLAYGROUND_PLAY_DURATION_SECONDS
    }
  }
  if (item.familyId === 'bed') {
    return {
      kind: 'sleep',
      actionLabel: '睡觉',
      confirmTitle: (name) => `在「${name}」睡个香甜午觉？`,
      confirmDesc: `由你当前变装商城的公主形象躺上小床香甜入睡 ${PLAYGROUND_PLAY_DURATION_SECONDS} 秒！`,
      finishMessage: (name) => `在「${name}」睡醒啦，精神满满！`,
      cost: PLAYGROUND_PLAY_COST,
      durationSeconds: PLAYGROUND_PLAY_DURATION_SECONDS
    }
  }
  if (item.familyId === 'bathtub') {
    return {
      kind: 'bath',
      actionLabel: '洗澡',
      confirmTitle: (name) => `去「${name}」洗个泡泡浴？`,
      confirmDesc: `由你当前变装商城的公主形象坐进泡泡浴缸舒舒服服洗 ${PLAYGROUND_PLAY_DURATION_SECONDS} 秒！`,
      finishMessage: (name) => `在「${name}」洗完香喷喷的泡泡浴啦！`,
      cost: PLAYGROUND_PLAY_COST,
      durationSeconds: PLAYGROUND_PLAY_DURATION_SECONDS
    }
  }
  if (item.familyId === 'hammock-tent') {
    return {
      kind: 'hammock-sleep',
      actionLabel: '睡觉',
      confirmTitle: (name) => `在「${name}」摇摇床上睡觉？`,
      confirmDesc: `由你当前变装商城的公主形象躺在森林摇摇床上轻轻摇摆入睡 ${PLAYGROUND_PLAY_DURATION_SECONDS} 秒，欣赏林间飞鸟、树上跳跃的小猴，还会随机邂逅 17 种可爱森林动物之一路过哦！`,
      finishMessage: (name) => `在森林「${name}」摇摇床上睡得好香呀！`,
      cost: HAMMOCK_SLEEP_COST,
      durationSeconds: PLAYGROUND_PLAY_DURATION_SECONDS
    }
  }
  if (item.familyId === 'swimming-pool') {
    return {
      kind: 'swim',
      actionLabel: '游泳',
      confirmTitle: (name) => `去「${name}」畅游大海？`,
      confirmDesc: `由你当前变装商城的公主形象漂浮在阳光彩虹大海面上畅玩 ${PLAYGROUND_PLAY_DURATION_SECONDS} 秒，还能随机邂逅水底游过的 2 种神秘海洋动物哦！`,
      finishMessage: (name) => `在「${name}」大海里游泳太开心啦！`,
      cost: SWIMMING_POOL_COST,
      durationSeconds: PLAYGROUND_PLAY_DURATION_SECONDS
    }
  }
  if (CHRISTMAS_FESTIVAL_ENABLED && item.familyId === 'santa-claus') {
    return {
      kind: 'christmas-festival',
      actionLabel: '过节',
      confirmTitle: (name) => `和「${name}」一起过圣诞节？`,
      confirmDesc: '圣诞老人和驯鹿将伴随圣诞音乐从森林深处走来，绕场欢庆并送上神秘圣诞礼盒，拆开即可获得专属圣诞装饰直接放入储物箱（每天限 1 次）！',
      finishMessage: (name) => `和「${name}」过完圣诞节啦，快去储物箱布置圣诞装饰吧！`,
      cost: SANTA_FESTIVAL_COST,
      durationSeconds: 0
    }
  }
  return undefined
}

export function isPlayablePlayground(item?: DollhouseItem): boolean {
  return Boolean(item && item.familyId === 'playground')
}

export function isInteractiveFacility(item?: DollhouseItem): boolean {
  return Boolean(getFacilityInteraction(item))
}

export async function playPlaygroundFacility(
  itemId: string,
  requestId: string = crypto.randomUUID()
) {
  const item = dollhouseItemById(itemId)
  if (!item) throw new Error('ITEM_NOT_FOUND')
  const interaction = getFacilityInteraction(item)
  if (!interaction) throw new Error('NOT_PLAYABLE_FACILITY')

  return db.transaction(
    'rw',
    [db.dollhouseInventory, db.candyWallet, db.candyTransactions],
    async () => {
      const owned = await db.dollhouseInventory.get(itemId)
      if (!owned || owned.ownedCount <= 0) throw new Error('ITEM_NOT_OWNED')

      const txId = `dollhouse-playground-play:${requestId}`
      const existingTx = await db.candyTransactions.get(txId)
      if (existingTx) {
        const wallet = await db.candyWallet.get('primary')
        return {
          item,
          cost: 0,
          durationSeconds: interaction.durationSeconds,
          balance: wallet?.balance ?? existingTx.balanceAfter
        }
      }

      const tx = await spendCandyInTransaction(
        txId,
        itemId,
        interaction.cost,
        'dollhouse-playground-play'
      )
      return {
        item,
        cost: interaction.cost,
        durationSeconds: interaction.durationSeconds,
        balance: tx.balanceAfter
      }
    }
  )
}

export function hasUsedChristmasFestivalToday(
  state: Pick<DollhouseState, 'lastChristmasFestivalDate'>,
  today: string = localDate()
): boolean {
  return state.lastChristmasFestivalDate === today
}

export async function resetChristmasFestivalToday() {
  return db.transaction('rw', [db.dollhouseState], async () => {
    const state = await ensureStateInTransaction()
    const updated: DollhouseState = {
      ...state,
      lastChristmasFestivalDate: undefined,
      updatedAt: Date.now()
    }
    await db.dollhouseState.put(updated)
    return updated
  })
}

export async function startChristmasFestival(
  itemId: string,
  requestId: string = crypto.randomUUID(),
  today: string = localDate()
) {
  const item = dollhouseItemById(itemId)
  if (!item) throw new Error('ITEM_NOT_FOUND')
  if (item.familyId !== 'santa-claus') throw new Error('NOT_SANTA_FACILITY')

  return db.transaction(
    'rw',
    [db.dollhouseState, db.dollhouseInventory, db.candyWallet, db.candyTransactions],
    async () => {
      const owned = await db.dollhouseInventory.get(itemId)
      if (!owned || owned.ownedCount <= 0) throw new Error('ITEM_NOT_OWNED')

      const state = await ensureStateInTransaction()
      const txId = `dollhouse-christmas-festival:${requestId}`
      const existingTx = await db.candyTransactions.get(txId)
      if (existingTx) {
        const wallet = await db.candyWallet.get('primary')
        return {
          item,
          cost: 0,
          balance: wallet?.balance ?? existingTx.balanceAfter,
          state
        }
      }

      if (hasUsedChristmasFestivalToday(state, today)) {
        throw new Error('DAILY_FESTIVAL_LIMIT_REACHED')
      }

      const tx = await spendCandyInTransaction(
        txId,
        itemId,
        SANTA_FESTIVAL_COST,
        'dollhouse-christmas-festival'
      )
      const updated: DollhouseState = {
        ...state,
        lastChristmasFestivalDate: today,
        updatedAt: Date.now()
      }
      await db.dollhouseState.put(updated)
      return {
        item,
        cost: SANTA_FESTIVAL_COST,
        balance: tx.balanceAfter,
        state: updated
      }
    }
  )
}

export async function claimChristmasFestivalGift(
  rng: () => number = Math.random,
  now: number = Date.now()
) {
  return db.transaction(
    'rw',
    [db.dollhouseState, db.dollhouseInventory, db.dollhousePlacements, db.candyWallet, db.candyTransactions],
    async () => {
      const state = await ensureStateInTransaction()
      await pruneExpiredChristmasDecorInTransaction(now)
      const inventory = await db.dollhouseInventory.toArray()
      const ownedIds = new Set(inventory.filter((row) => row.ownedCount > 0).map((row) => row.itemId))
      const unownedPool = CHRISTMAS_FESTIVAL_REWARDS.filter((item) => !ownedIds.has(item.id))
      const pool = unownedPool.length > 0 ? unownedPool : CHRISTMAS_FESTIVAL_REWARDS
      const index = Math.min(pool.length - 1, Math.floor(rng() * pool.length))
      const rewardItem = pool[index]

      const expiresAt = now + CHRISTMAS_DECOR_TTL_MS
      const currentRow = await db.dollhouseInventory.get(rewardItem.id)
      const prevExpires = currentRow
        ? (currentRow.expiresAtList && currentRow.expiresAtList.length > 0
            ? currentRow.expiresAtList
            : Array.from({ length: Math.max(0, currentRow.ownedCount) }, () => currentRow.firstAcquiredAt + CHRISTMAS_DECOR_TTL_MS)
          ).filter((ts) => ts > now)
        : []
      const nextExpiresAtList = [...prevExpires, expiresAt].sort((a, b) => a - b)

      const updatedRow: DollhouseInventoryRow = currentRow
        ? {
            ...currentRow,
            ownedCount: nextExpiresAtList.length,
            everOwned: true,
            expiresAtList: nextExpiresAtList,
            updatedAt: now
          }
        : {
            itemId: rewardItem.id,
            familyId: rewardItem.familyId,
            variantIndex: rewardItem.variantIndex,
            tier: rewardItem.tier,
            ownedCount: 1,
            placedCount: 0,
            everOwned: true,
            firstAcquiredAt: now,
            expiresAtList: nextExpiresAtList,
            updatedAt: now
          }
      await db.dollhouseInventory.put(updatedRow)

      const prog = await recalculateProgressionInTransaction(state)
      return {
        rewardItem,
        inventoryRow: updatedRow,
        state: prog.state,
        leveledUp: prog.leveledUp
      }
    }
  )
}

export async function setDollhouseWeather(weather: DollhouseWeatherMode) {
  return db.transaction('rw', [db.dollhouseState], async () => {
    const state = await ensureStateInTransaction()
    if (weather === 'sunset' && state.level < 4) throw new Error('WEATHER_LOCKED')
    if (weather === 'starry' && state.level < 7) throw new Error('WEATHER_LOCKED')
    const updated: DollhouseState = { ...state, weatherMode: weather, updatedAt: Date.now() }
    await db.dollhouseState.put(updated)
    return updated
  })
}

export interface VariantStatus {
  item: DollhouseItem
  ownedCount: number
  placedCount: number
  everOwned: boolean
  unlockedToBuy: boolean
  isNextUpgrade: boolean
  prerequisiteName?: string
}

export function getVariantStatus(
  item: DollhouseItem,
  inventoryMap: Map<string, DollhouseInventoryRow>
): VariantStatus {
  const row = inventoryMap.get(item.id)
  const ownedCount = row?.ownedCount ?? 0
  const placedCount = row?.placedCount ?? 0
  const everOwned = row?.everOwned ?? false
  const prev = getPreviousVariant(item)
  const prevEverOwned = prev ? (inventoryMap.get(prev.id)?.everOwned ?? false) : true
  const unlockedToBuy = !item.gachaOnly && prevEverOwned
  const isNextUpgrade = unlockedToBuy && !everOwned
  return {
    item,
    ownedCount,
    placedCount,
    everOwned,
    unlockedToBuy,
    isNextUpgrade,
    prerequisiteName: prev && !prevEverOwned ? prev.name : undefined
  }
}
