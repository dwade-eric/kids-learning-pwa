import type { CandySource, CandyTransaction } from '../types'
import { db } from './db'

const DAILY_REWARD_LIMITS: Partial<Record<CandySource, number>> = {
  'math-answer': 20,
  'english-word': 20,
  'sudoku-complete': 24
}

function localDayRange(timestamp = Date.now()) {
  const start = new Date(timestamp)
  start.setHours(0, 0, 0, 0)
  return { start: start.getTime(), end: start.getTime() + 86_400_000 }
}

export async function getCandyBalance() {
  return (await db.candyWallet.get('primary'))?.balance ?? 0
}

export async function grantCandyInTransaction(
  id: string,
  source: Exclude<CandySource, 'shop'>,
  referenceId: string,
  amount: number
) {
  const previous = await db.candyTransactions.get(id)
  if (previous) return previous

  const requestedAmount = Math.max(0, amount)
  const dailyLimit = DAILY_REWARD_LIMITS[source]
  let grantedAmount = requestedAmount
  if (dailyLimit !== undefined) {
    const { start, end } = localDayRange()
    const today = await db.candyTransactions
      .where('source')
      .equals(source)
      .filter((transaction) => (
        transaction.type === 'reward'
        && transaction.createdAt >= start
        && transaction.createdAt < end
      ))
      .toArray()
    const awardedToday = today.reduce((total, transaction) => total + transaction.amount, 0)
    if (awardedToday + requestedAmount > dailyLimit) grantedAmount = 0
  }

  const wallet = await db.candyWallet.get('primary')
  const balanceAfter = (wallet?.balance ?? 0) + grantedAmount
  const transaction: CandyTransaction = {
    id,
    type: 'reward',
    source,
    referenceId,
    amount: grantedAmount,
    balanceAfter,
    createdAt: Date.now()
  }
  await db.candyTransactions.add(transaction)
  await db.candyWallet.put({ id: 'primary', balance: balanceAfter, updatedAt: Date.now() })
  return transaction
}

export async function grantCandy(
  id: string,
  source: Exclude<CandySource, 'shop'>,
  referenceId: string,
  amount: number
) {
  return db.transaction('rw', [db.candyWallet, db.candyTransactions], async () => {
    const previous = await db.candyTransactions.get(id)
    if (previous) return { transaction: previous, granted: false }
    const transaction = await grantCandyInTransaction(id, source, referenceId, amount)
    return { transaction, granted: true }
  })
}

export async function grantCandyFromParent(amount: number) {
  if (!Number.isSafeInteger(amount) || amount <= 0) throw new Error('INVALID_CANDY_AMOUNT')
  const requestId = crypto.randomUUID()
  const result = await grantCandy(
    `parent-grant:${requestId}`,
    'parent-grant',
    requestId,
    amount
  )
  return result.transaction
}

export async function spendCandyInTransaction(
  id: string,
  referenceId: string,
  amount: number,
  source: CandySource = 'shop'
) {
  const previous = await db.candyTransactions.get(id)
  if (previous) return previous

  const wallet = await db.candyWallet.get('primary')
  const balance = wallet?.balance ?? 0
  if (amount <= 0 || balance < amount) throw new Error('INSUFFICIENT_CANDY')

  const balanceAfter = balance - amount
  const transaction: CandyTransaction = {
    id,
    type: 'spend',
    source,
    referenceId,
    amount: -amount,
    balanceAfter,
    createdAt: Date.now()
  }
  await db.candyTransactions.add(transaction)
  await db.candyWallet.put({ id: 'primary', balance: balanceAfter, updatedAt: Date.now() })
  return transaction
}
