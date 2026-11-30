import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it } from 'vitest'
import { db } from '../src/services/db'
import {
  getMathSessionStats,
  resumeMathSession,
  startMathSession,
  submitMathAnswer
} from '../src/features/math/sessionService'
import { DEFAULT_MATH_SETTINGS } from '../src/types'

describe('math session service', () => {
  beforeEach(async () => {
    await Promise.all([
      db.mathAnswers.clear(),
      db.mathSessions.clear(),
      db.candyTransactions.clear(),
      db.candyWallet.clear()
    ])
  })

  it('persists exactly 20 answers and calculates the final score', async () => {
    let session = await startMathSession(DEFAULT_MATH_SETTINGS)
    for (let index = 0; index < 20; index += 1) {
      const question = session.questions[session.currentIndex]
      const result = await submitMathAnswer(session, question.expected, Date.now() - 1000)
      session = result.session
    }

    expect(session.status).toBe('completed')
    expect(session.currentIndex).toBe(20)
    expect(session.correctCount).toBe(20)
    expect(session.score).toBe(100)
    expect((await db.candyWallet.get('primary'))?.balance).toBe(20)
    expect(await db.candyTransactions.where('source').equals('math-answer').count()).toBe(20)
    const stats = await getMathSessionStats(session.id)
    expect(stats.answers).toHaveLength(20)
    expect(stats.totalDurationMs).toBeGreaterThanOrEqual(20_000)
  })

  it('rejects a duplicate submission based on a stale session snapshot', async () => {
    const session = await startMathSession(DEFAULT_MATH_SETTINGS)
    const question = session.questions[0]
    await submitMathAnswer(session, question.expected, Date.now())

    await expect(submitMathAnswer(session, question.expected, Date.now())).rejects.toThrow('STALE_QUESTION')
    expect(await db.mathAnswers.where('sessionId').equals(session.id).count()).toBe(1)
    expect((await db.candyWallet.get('primary'))?.balance).toBe(1)
  })

  it('abandons the old active session before starting a new one', async () => {
    const oldSession = await startMathSession(DEFAULT_MATH_SETTINGS)
    const newSession = await startMathSession(DEFAULT_MATH_SETTINGS)

    expect((await db.mathSessions.get(oldSession.id))?.status).toBe('abandoned')
    expect((await resumeMathSession())?.id).toBe(newSession.id)
  })
})
