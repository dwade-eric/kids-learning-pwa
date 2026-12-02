import { describe, expect, it } from 'vitest'
import { generateMulDivQuestions, generateQuestions } from '../src/features/math/generator'
import { DEFAULT_MATH_SETTINGS, type MathSettings } from '../src/types'

describe('generateQuestions', () => {
  it('creates exactly 20 unique and valid questions', () => {
    for (let run = 0; run < 30; run += 1) {
      const questions = generateQuestions(DEFAULT_MATH_SETTINGS)
      expect(questions).toHaveLength(20)
      expect(new Set(questions.map((item) => `${item.operator}:${item.left}:${item.right}`)).size).toBe(20)
      expect(questions.filter((item) => item.operator === '+')).toHaveLength(10)
      expect(questions.filter((item) => item.operator === '-')).toHaveLength(10)
      questions.forEach((question) => {
        expect(question.left).toBeGreaterThanOrEqual(0)
        expect(question.right).toBeGreaterThanOrEqual(0)
        expect(question.expected).toBeGreaterThanOrEqual(0)
        expect(question.expected).toBeLessThanOrEqual(100)
      })
    }
  })

  it('honors no-carrying and no-borrowing settings', () => {
    const settings: MathSettings = {
      ...DEFAULT_MATH_SETTINGS,
      carryingEnabled: false,
      borrowingEnabled: false
    }
    const questions = generateQuestions(settings)
    questions.forEach((question) => {
      if (question.operator === '+') expect(question.left % 10 + question.right % 10).toBeLessThan(10)
      if (question.operator === '-') expect(question.left % 10).toBeGreaterThanOrEqual(question.right % 10)
    })
  })

  it('uses the enabled operator for all questions', () => {
    const questions = generateQuestions({ ...DEFAULT_MATH_SETTINGS, subtractionEnabled: false })
    expect(questions).toHaveLength(20)
    expect(questions.every((question) => question.operator === '+')).toBe(true)
  })

  it('always generates 20 questions when persisted settings are dirty', () => {
    const dirtySettings = { ...DEFAULT_MATH_SETTINGS, questionCount: 7 } as unknown as MathSettings
    expect(generateQuestions(dirtySettings)).toHaveLength(20)
  })
})

describe('generateMulDivQuestions', () => {
  it('creates 12 unique 1-9 multiplication and division questions per round', () => {
    for (let run = 0; run < 20; run += 1) {
      const questions = generateMulDivQuestions()
      expect(questions).toHaveLength(12)
      expect(new Set(questions.map((item) => `${item.operator}:${item.left}:${item.right}`)).size).toBe(12)
      expect(questions.filter((item) => item.operator === '×')).toHaveLength(6)
      expect(questions.filter((item) => item.operator === '÷')).toHaveLength(6)

      questions.forEach((question) => {
        if (question.operator === '×') {
          expect(question.left).toBeGreaterThanOrEqual(1)
          expect(question.left).toBeLessThanOrEqual(9)
          expect(question.right).toBeGreaterThanOrEqual(1)
          expect(question.right).toBeLessThanOrEqual(9)
          expect(question.expected).toBe(question.left * question.right)
        } else {
          expect(question.operator).toBe('÷')
          expect(question.right).toBeGreaterThanOrEqual(1)
          expect(question.right).toBeLessThanOrEqual(9)
          expect(question.expected).toBeGreaterThanOrEqual(1)
          expect(question.expected).toBeLessThanOrEqual(9)
          expect(question.left).toBe(question.right * question.expected)
        }
      })
    }
  })
})
