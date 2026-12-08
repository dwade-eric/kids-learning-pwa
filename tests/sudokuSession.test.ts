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

  it('awards 5, 8, and 10 candies for passed 5x5, 6x6, and 9x9 puzzles respectively', async () => {
    const s5 = await startSudokuSession(5)
    await db.sudokuSessions.update(s5.id, {
      values: s5.solution.map((row) => [...row])
    })
    const r5 = await completeSudokuSession(s5.id)
    expect(r5.session.status).toBe('completed')
    expect(r5.candyReward.amount).toBe(5)
    expect(r5.stampReward?.status).toBe('claimed')
    expect((await db.candyWallet.get('primary'))?.balance).toBe(5)
    await expect(completeSudokuSession(s5.id)).rejects.toThrow('SESSION_NOT_ACTIVE')
    expect((await db.candyWallet.get('primary'))?.balance).toBe(5)
    expect(await db.stampRecords.where('source').equals('sudoku').count()).toBe(1)

    const s6 = await startSudokuSession(6)
    await db.sudokuSessions.update(s6.id, {
      values: s6.solution.map((row) => [...row])
    })
    const r6 = await completeSudokuSession(s6.id)
    expect(r6.candyReward.amount).toBe(8)
    expect((await db.candyWallet.get('primary'))?.balance).toBe(13)

    const s9 = await startSudokuSession(9)
    await db.sudokuSessions.update(s9.id, {
      values: s9.solution.map((row) => [...row])
    })
    const r9 = await completeSudokuSession(s9.id)
    expect(r9.candyReward.amount).toBe(10)
    expect((await db.candyWallet.get('primary'))?.balance).toBe(23)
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
      const session = await startSudokuSession(6)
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
