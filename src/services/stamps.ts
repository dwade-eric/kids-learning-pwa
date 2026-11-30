import { db } from './db'
import type { StampRecord, StampReward, StampSource } from '../types'
import { grantCandyInTransaction } from './economy'
import { mediaIdentityForStamp } from '../assets/mediaAssets'

const STAMP_COUNT = 31
const SOURCE_LIMITS: Record<StampSource, number> = {
  math: 2,
  english: 1,
  sudoku: 1
}
const DAILY_LIMIT = 6

export function localDate(timestamp = Date.now()) {
  const date = new Date(timestamp)
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function randomStampId() {
  return Math.floor(Math.random() * STAMP_COUNT) + 1
}

export async function claimStampInTransaction(
  source: StampSource,
  taskId: string,
  eligible = true
): Promise<StampReward> {
  const id = `${source}:${taskId}`
  const date = localDate()
  const previous = await db.stampRecords.get(id)
  if (previous) {
    return {
      stampId: previous.stampId,
      status: previous.status,
      reason: previous.failureReason
    }
  }

  const stampId = randomStampId()
  let status: StampRecord['status'] = 'claimed'
  let failureReason: StampRecord['failureReason']
  if (!eligible) {
    status = 'failed'
    failureReason = 'NOT_PERFECT'
  } else {
    const today = await db.stampRecords.where('awardDate').equals(date).toArray()
    const claimed = today.filter((record) => record.status === 'claimed')
    const sourceCount = claimed.filter((record) => record.source === source).length
    if (claimed.length >= DAILY_LIMIT || sourceCount >= SOURCE_LIMITS[source]) {
      status = 'failed'
      failureReason = 'QUOTA_EXCEEDED'
    }
  }

  const record: StampRecord = {
    id,
    stampId,
    source,
    taskId,
    status,
    failureReason,
    awardedAt: Date.now(),
    awardDate: date
  }
  await db.stampRecords.add(record)
  return { stampId, status, reason: failureReason }
}

export async function claimStamp(
  source: StampSource,
  taskId: string,
  eligible = true
): Promise<StampReward> {
  return db.transaction('rw', db.stampRecords, () => (
    claimStampInTransaction(source, taskId, eligible)
  ))
}

export async function listClaimedStamps() {
  return db.stampRecords.where('status').equals('claimed').toArray()
}

export async function exchangeStampForCandy(stampId: number) {
  return db.transaction(
    'rw',
    [db.stampRecords, db.candyWallet, db.candyTransactions],
    async () => {
      const stampIdentity = mediaIdentityForStamp(stampId)
      const available = (await db.stampRecords
        .where('status')
        .equals('claimed')
        .filter((record) => mediaIdentityForStamp(record.stampId) === stampIdentity)
        .sortBy('awardedAt'))
        .slice(0, 2)
      if (available.length < 2) throw new Error('NOT_ENOUGH_STAMPS')

      const recordIds = available.map((record) => record.id).sort()
      const exchangeId = `stamp-exchange:${recordIds.join('+')}`
      await db.stampRecords.bulkDelete(recordIds)
      const candy = await grantCandyInTransaction(
        exchangeId,
        'stamp-exchange',
        `${stampId}:${recordIds.join(',')}`,
        50
      )
      return { stampId: stampIdentity, candy }
    }
  )
}

export async function seedStampDemoData() {
  const demoDate = localDate(Date.now() - 86_400_000)
  await db.transaction('rw', db.stampRecords, async () => {
    const existing = await db.stampRecords.where('id').startsWith('demo:').toArray()
    await db.stampRecords.bulkDelete(existing.map((record) => record.id))
    const records: StampRecord[] = []
    for (let stampId = 1; stampId <= 10; stampId += 1) {
      const count = Math.floor(Math.random() * 5) + 1
      for (let index = 0; index < count; index += 1) {
        records.push({
          id: `demo:${stampId}:${index}`,
          stampId,
          source: index % 2 === 0 ? 'math' : 'english',
          taskId: `demo-${stampId}-${index}`,
          status: 'claimed',
          awardedAt: Date.now(),
          awardDate: demoDate
        })
      }
    }
    await db.stampRecords.bulkAdd(records)
  })
  return listClaimedStamps()
}
