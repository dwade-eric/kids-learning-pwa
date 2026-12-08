import type { SudokuSession, SudokuSize } from '../../types'
import { db } from '../../services/db'
import { grantCandyInTransaction } from '../../services/economy'
import { claimStampInTransaction, localDate } from '../../services/stamps'
import { generateSudokuPuzzle } from './generator'

export const SUDOKU_PASS_REWARD: Record<SudokuSize, number> = {
  5: 5,
  6: 8,
  9: 10
}

const copyBoard = (board: number[][]) => board.map((row) => [...row])

export async function startSudokuSession(size: SudokuSize): Promise<SudokuSession> {
  const generated = generateSudokuPuzzle(size)
  const session: SudokuSession = {
    id: crypto.randomUUID(),
    size,
    status: 'playing',
    puzzle: generated.puzzle,
    solution: generated.solution,
    values: copyBoard(generated.puzzle),
    startedAt: Date.now()
  }
  await db.transaction('rw', db.sudokuSessions, async () => {
    await db.sudokuSessions.where('status').equals('playing').modify({ status: 'abandoned' })
    await db.sudokuSessions.add(session)
  })
  return session
}

export async function resumeSudokuSession() {
  const sessions = await db.sudokuSessions.where('status').equals('playing').sortBy('startedAt')
  return sessions.at(-1)
}

export async function setSudokuCell(
  sessionId: string,
  row: number,
  column: number,
  value: number
) {
  return db.transaction('rw', db.sudokuSessions, async () => {
    const session = await db.sudokuSessions.get(sessionId)
    if (!session || session.status !== 'playing') throw new Error('SESSION_NOT_ACTIVE')
    if (row < 0 || row >= session.size || column < 0 || column >= session.size) {
      throw new Error('CELL_OUT_OF_RANGE')
    }
    if (session.puzzle[row][column] !== 0) throw new Error('CELL_IS_FIXED')
    if (value < 0 || value > session.size) throw new Error('VALUE_OUT_OF_RANGE')

    const values = copyBoard(session.values)
    values[row][column] = value
    const updated = { ...session, values }
    await db.sudokuSessions.put(updated)
    return updated
  })
}

export async function completeSudokuSession(sessionId: string) {
  return db.transaction(
    'rw',
    [db.sudokuSessions, db.stampRecords, db.candyWallet, db.candyTransactions],
    async () => {
      const session = await db.sudokuSessions.get(sessionId)
      if (!session || session.status !== 'playing') throw new Error('SESSION_NOT_ACTIVE')
      const passed = session.values.every((row, rowIndex) => (
        row.every((value, columnIndex) => value === session.solution[rowIndex][columnIndex])
      ))

      const updated: SudokuSession = {
        ...session,
        status: passed ? 'completed' : 'failed',
        completedAt: Date.now()
      }
      await db.sudokuSessions.put(updated)
      const stampRecordId = `sudoku:daily:${localDate()}`
      const previousStamp = passed
        ? await db.stampRecords.get(stampRecordId)
        : undefined
      const candyReward = await grantCandyInTransaction(
        `sudoku-complete:${session.id}`,
        'sudoku-complete',
        session.id,
        passed ? SUDOKU_PASS_REWARD[session.size] : 3
      )
      const stampReward = passed
        ? await claimStampInTransaction('sudoku', `daily:${localDate()}`)
        : undefined
      const stampGranted = passed
        && !previousStamp
        && stampReward?.status === 'claimed'
      return {
        session: updated,
        passed,
        candyReward,
        candyLimitReached: candyReward.amount === 0,
        stampReward: stampGranted ? stampReward : undefined,
        stampLimitReached: passed && !stampGranted
      }
    }
  )
}
