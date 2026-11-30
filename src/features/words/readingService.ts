import { db } from '../../services/db'
import { grantCandyInTransaction } from '../../services/economy'
import { localDate, claimStampInTransaction } from '../../services/stamps'
import type { WordEntry } from '../../types'

export function collectReading() {
  return new Promise<void>((resolve) => globalThis.setTimeout(resolve, 2_500))
}

const WORDS_PER_REWARD_ROUND = 10

export async function completeWordReading(word: WordEntry, attempts: number) {
  const date = localDate()
  return db.transaction(
    'rw',
    [db.wordProgress, db.stampRecords, db.candyWallet, db.candyTransactions],
    async () => {
      const existing = await db.wordProgress.get(word.id)
      if (!existing) {
        await db.wordProgress.put({
          wordId: word.id,
          levelId: word.levelId,
          status: 'mastered',
          attempts: attempts + 1,
          masteredAt: Date.now()
        })
      }

      const dayStart = new Date()
      dayStart.setHours(0, 0, 0, 0)
      const todayRewards = await db.candyTransactions
        .where('source')
        .equals('english-word')
        .filter((transaction) => (
          transaction.createdAt >= dayStart.getTime()
          && transaction.amount > 0
        ))
        .toArray()
      const alreadyRewardedToday = todayRewards.some((transaction) => transaction.referenceId === word.id)
      const round = Math.min(3, Math.floor(todayRewards.length / WORDS_PER_REWARD_ROUND) + 1)
      const rewardId = `english-word:${date}:round-${round}:${word.id}`
      const previousCandy = await db.candyTransactions.get(rewardId)
      const stampRecordId = `english:daily:${date}`
      const previousStamp = await db.stampRecords.get(stampRecordId)
      const candy = await grantCandyInTransaction(
        rewardId,
        'english-word',
        word.id,
        alreadyRewardedToday ? 0 : 1
      )
      const completedRound = !previousCandy && !alreadyRewardedToday && candy.amount > 0
        && (todayRewards.length + 1) % WORDS_PER_REWARD_ROUND === 0
      const stampResult = completedRound
        ? await claimStampInTransaction('english', `daily:${date}`)
        : undefined
      const stampGranted = completedRound
        && !previousStamp
        && stampResult?.status === 'claimed'

      return {
        candy,
        candyGranted: !previousCandy && !alreadyRewardedToday && candy.amount > 0,
        dailyRewardExhausted: !previousCandy && !alreadyRewardedToday && candy.amount === 0,
        stamp: stampGranted ? stampResult : undefined,
        stampLimitReached: completedRound && !stampGranted,
        round: Math.min(round, 2),
        newlyMastered: !existing
      }
    }
  )
}
