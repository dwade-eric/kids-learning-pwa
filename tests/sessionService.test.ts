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
      db.stampRecords.clear(),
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

  it('awards a stamp when all 12 mul-div questions are answered correctly', async () => {
    let session = await startMathSession(DEFAULT_MATH_SETTINGS, 'mul-div')
    expect(session.mode).toBe('mul-div')
    expect(session.questions).toHaveLength(12)

    let lastStampReward
    for (let index = 0; index < 12; index += 1) {
      const question = session.questions[session.currentIndex]
      const result = await submitMathAnswer(session, question.expected, Date.now() - 500)
      session = result.session
      lastStampReward = result.stampReward
    }

    expect(session.status).toBe('completed')
    expect(session.correctCount).toBe(12)
    expect(session.score).toBe(100)
    expect(lastStampReward?.status).toBe('claimed')
  })

  it('does not award a stamp when a mul-div round has a wrong answer', async () => {
    let session = await startMathSession(DEFAULT_MATH_SETTINGS, 'mul-div')
    let lastStampReward
    for (let index = 0; index < 12; index += 1) {
      const question = session.questions[session.currentIndex]
      const submitted = index === 0 ? question.expected + 1 : question.expected
      const result = await submitMathAnswer(session, submitted, Date.now() - 500)
      session = result.session
      lastStampReward = result.stampReward
    }

    expect(session.status).toBe('completed')
    expect(session.correctCount).toBe(11)
    expect(session.score).toBe(92)
    expect(lastStampReward?.status).toBe('failed')
    expect(lastStampReward?.reason).toBe('NOT_PERFECT')
  })
})
