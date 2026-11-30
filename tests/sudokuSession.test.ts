import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it } from 'vitest'
import { db } from '../src/services/db'
import { completeSudokuSession, startSudokuSession } from '../src/features/sudoku/sessionService'

describe('sudoku session rewards', () => {
  beforeEach(async () => {
    await Promise.all([
      db.sudokuSessions.clear(),
      db.stampRecords.clear(),
      db.candyTransactions.clear(),
      db.candyWallet.clear()
    ])
  })

  it('awards one stamp and eight candies exactly once for a passed puzzle', async () => {
    const session = await startSudokuSession(5)
    await db.sudokuSessions.update(session.id, {
      values: session.solution.map((row) => [...row])
    })

    const result = await completeSudokuSession(session.id)
    expect(result.session.status).toBe('completed')
    expect(result.candyReward.amount).toBe(8)
    expect(result.stampReward?.status).toBe('claimed')
    expect((await db.candyWallet.get('primary'))?.balance).toBe(8)
    await expect(completeSudokuSession(session.id)).rejects.toThrow('SESSION_NOT_ACTIVE')
    expect((await db.candyWallet.get('primary'))?.balance).toBe(8)
    expect(await db.stampRecords.where('source').equals('sudoku').count()).toBe(1)
  })

  it('awards three candies and no stamp for an incorrect board', async () => {
    const session = await startSudokuSession(5)
    const result = await completeSudokuSession(session.id)
    expect(result.session.status).toBe('failed')
    expect(result.candyReward.amount).toBe(3)
    expect(result.stampReward).toBeUndefined()
    expect((await db.candyWallet.get('primary'))?.balance).toBe(3)
    expect(await db.stampRecords.count()).toBe(0)
  })

  it('reports exhausted daily rewards without returning an old stamp as new', async () => {
    const results = []
    for (let index = 0; index < 4; index += 1) {
      const session = await startSudokuSession(5)
      await db.sudokuSessions.update(session.id, {
        values: session.solution.map((row) => [...row])
      })
      results.push(await completeSudokuSession(session.id))
    }

    expect(results[0].stampReward?.status).toBe('claimed')
    expect(results[1].stampReward).toBeUndefined()
    expect(results[1].stampLimitReached).toBe(true)
    expect(results[3].candyReward.amount).toBe(0)
    expect(results[3].candyLimitReached).toBe(true)
    expect(results[3].stampReward).toBeUndefined()
    expect(results[3].stampLimitReached).toBe(true)
    expect((await db.candyWallet.get('primary'))?.balance).toBe(24)
    expect(await db.stampRecords.where('source').equals('sudoku').count()).toBe(1)
  })
})
