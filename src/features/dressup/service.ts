import type { AvatarAppearance } from '../../types'
import { db } from '../../services/db'
import { grantCandyInTransaction, spendCandyInTransaction } from '../../services/economy'
import { equipmentById, equipmentResalePrice } from './catalog'

const EMPTY_APPEARANCE: AvatarAppearance = { id: 'primary', equipped: {}, updatedAt: 0 }
const PREVIEW_CANDY_BALANCE = 10_000

async function ensurePreviewCandyBalance() {
  if (import.meta.env.MODE !== 'development') return
  const wallet = await db.candyWallet.get('primary')
  if ((wallet?.balance ?? 0) >= PREVIEW_CANDY_BALANCE) return
  await db.candyWallet.put({ id: 'primary', balance: PREVIEW_CANDY_BALANCE, updatedAt: Date.now() })
}

export async function loadDressUpState() {
  await ensurePreviewCandyBalance()
  const [purchases, appearance, wallet] = await Promise.all([
    db.equipmentPurchases.toArray(),
    db.avatarAppearance.get('primary'),
    db.candyWallet.get('primary')
  ])
  return {
    purchases,
    appearance: appearance ?? EMPTY_APPEARANCE,
    balance: wallet?.balance ?? 0
  }
}

export async function buyEquipment(itemId: string) {
  const item = equipmentById(itemId)
  if (!item) throw new Error('ITEM_NOT_FOUND')

  return db.transaction(
    'rw',
    [db.equipmentPurchases, db.candyWallet, db.candyTransactions],
    async () => {
      const previous = await db.equipmentPurchases.get(itemId)
      if (previous) return previous
      await spendCandyInTransaction(`shop:${itemId}:${crypto.randomUUID()}`, itemId, item.price)
      const purchase = { itemId, slot: item.slot, purchasedAt: Date.now() }
      await db.equipmentPurchases.add(purchase)
      return purchase
    }
  )
}

export async function sellEquipment(itemId: string) {
  const item = equipmentById(itemId)
  if (!item) throw new Error('ITEM_NOT_FOUND')

  return db.transaction(
    'rw',
    [db.equipmentPurchases, db.avatarAppearance, db.candyWallet, db.candyTransactions],
    async () => {
      const purchase = await db.equipmentPurchases.get(itemId)
      if (!purchase) throw new Error('ITEM_NOT_OWNED')

      const refund = equipmentResalePrice(item.price)
      const candy = await grantCandyInTransaction(
        `shop-sale:${itemId}:${purchase.purchasedAt}`,
        'shop-sale',
        itemId,
        refund
      )
      await db.equipmentPurchases.delete(itemId)

      const current = await db.avatarAppearance.get('primary') ?? EMPTY_APPEARANCE
      let appearance = current
      if (current.equipped[item.slot] === itemId) {
        const equipped = { ...current.equipped }
        delete equipped[item.slot]
        appearance = { id: 'primary', equipped, updatedAt: Date.now() }
        await db.avatarAppearance.put(appearance)
      }

      return { candy, appearance, refund }
    }
  )
}

export async function equipItem(itemId: string) {
  const item = equipmentById(itemId)
  if (!item) throw new Error('ITEM_NOT_FOUND')
  const owned = await db.equipmentPurchases.get(itemId)
  if (!owned) throw new Error('ITEM_NOT_OWNED')

  const current = await db.avatarAppearance.get('primary') ?? EMPTY_APPEARANCE
  const equipped = { ...current.equipped }
  if (equipped[item.slot] === itemId) delete equipped[item.slot]
  else equipped[item.slot] = itemId
  const appearance: AvatarAppearance = {
    id: 'primary',
    equipped,
    updatedAt: Date.now()
  }
  await db.avatarAppearance.put(appearance)
  return appearance
}
