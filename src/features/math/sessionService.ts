import { db } from '../../services/db'
import type { MathAnswer, MathMode, MathSession, MathSettings } from '../../types'
import { claimStampInTransaction } from '../../services/stamps'
import { grantCandyInTransaction } from '../../services/economy'
import { generateMulDivQuestions, generateQuestions, generateReverseMixedQuestions, generateWordProblemQuestions } from './generator'

export async function startMathSession(settings: MathSettings, mode: MathMode = 'add-sub'): Promise<MathSession> {
  const questions =
    mode === 'mul-div'
      ? generateMulDivQuestions()
      : mode === 'reverse-mixed'
        ? generateReverseMixedQuestions()
        : mode === 'word-problem'
          ? generateWordProblemQuestions()
          : generateQuestions(settings)
  const session: MathSession = {
    id: crypto.randomUUID(),
    mode,
    status: 'answering',
    startedAt: Date.now(),
    currentIndex: 0,
    correctCount: 0,
    questions,
    settingsSnapshot: { ...settings, questionCount: 20 }
  }
  await db.transaction('rw', db.mathSessions, async () => {
    await db.mathSessions.where('status').equals('answering').modify({ status: 'abandoned' })
    await db.mathSessions.add(session)
  })
  return session
}

export async function resumeMathSession() {
  const sessions = await db.mathSessions.where('status').equals('answering').sortBy('startedAt')
  return sessions.at(-1)
}

export async function submitMathAnswer(session: MathSession, actual: number, startedAt: number) {
  return db.transaction(
    'rw',
    [db.mathSessions, db.mathAnswers, db.stampRecords, db.candyWallet, db.candyTransactions],
    async () => {
    const persisted = await db.mathSessions.get(session.id)
    if (!persisted || persisted.status !== 'answering') {
      throw new Error('SESSION_NOT_ACTIVE')
    }
    if (persisted.currentIndex !== session.currentIndex) {
      throw new Error('STALE_QUESTION')
    }

    const questionIndex = persisted.currentIndex
    const question = persisted.questions[questionIndex]
    if (!question) {
      throw new Error('QUESTION_OUT_OF_RANGE')
    }

    const correct = question.expected === actual
    const nextIndex = questionIndex + 1
    const complete = nextIndex >= persisted.questions.length
    const correctCount = persisted.correctCount + (correct ? 1 : 0)
    const answer: MathAnswer = {
      ...question,
      id: `${persisted.id}:${questionIndex}`,
      sessionId: persisted.id,
      questionIndex,
      actual,
      correct,
      durationMs: Math.max(0, Date.now() - startedAt)
    }
    const perfect = complete && correctCount === persisted.questions.length
    const updated: MathSession = {
      ...persisted,
      currentIndex: nextIndex,
      correctCount,
      status: complete ? 'completed' : 'answering',
      completedAt: complete ? Date.now() : undefined,
      score: complete ? Math.round((correctCount / persisted.questions.length) * 100) : undefined
    }
    await db.mathAnswers.add(answer)
    await db.mathSessions.put(updated)
    const candyReward = correct
      ? await grantCandyInTransaction(
          `math-answer:${persisted.id}:${questionIndex}`,
          'math-answer',
          `${persisted.id}:${questionIndex}`,
          1
        )
      : undefined
    const stampReward = complete
      ? await claimStampInTransaction('math', persisted.id, perfect)
      : undefined
    return { answer, session: updated, stampReward, candyReward }
    }
  )
}

export async function getMathSessionStats(sessionId: string) {
  const answers = await db.mathAnswers.where('sessionId').equals(sessionId).sortBy('questionIndex')
  return {
    answers,
    totalDurationMs: answers.reduce((total, answer) => total + answer.durationMs, 0)
  }
}
