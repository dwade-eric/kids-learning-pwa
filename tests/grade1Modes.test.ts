import { describe, expect, it } from 'vitest'
import {
  generateReverseMixedQuestions,
  generateWordProblemQuestions,
  REVERSE_MIXED_QUESTION_COUNT,
  WORD_PROBLEM_QUESTION_COUNT
} from '../src/features/math/generator'
import { PHONICS_ROUND_SIZE, pickPhonicsRound, pickSpellingRound } from '../src/data/phonics'
import { LISTENING_ROUND_SIZE, pickListeningRound } from '../src/data/listening'

describe('7-year-old math & English new modes', () => {
  it('generates 12 mathematically valid reverse-blank and mixed-operation questions', () => {
    for (let run = 0; run < 15; run += 1) {
      const questions = generateReverseMixedQuestions()
      expect(questions).toHaveLength(REVERSE_MIXED_QUESTION_COUNT)
      expect(questions.filter((q) => q.missingSlot === 'left' || q.missingSlot === 'right')).toHaveLength(6)
      expect(questions.filter((q) => Boolean(q.secondOperator))).toHaveLength(6)

      questions.forEach((q) => {
        expect(q.expected).toBeGreaterThanOrEqual(0)
        expect(q.expected).toBeLessThanOrEqual(100)
        if (q.missingSlot === 'left') {
          const computed = q.operator === '+' ? q.expected + q.right : q.operator === '-' ? q.expected - q.right : q.expected * q.right
          expect(computed).toBe(q.resultValue)
        } else if (q.missingSlot === 'right') {
          const computed = q.operator === '+' ? q.left + q.expected : q.operator === '-' ? q.left - q.expected : q.left * q.expected
          expect(computed).toBe(q.resultValue)
        } else if (q.secondOperator && q.third !== undefined) {
          const firstStep = q.operator === '×' ? q.left * q.right : q.operator === '+' ? q.left + q.right : q.left - q.right
          const finalVal = q.secondOperator === '+' ? firstStep + q.third : firstStep - q.third
          expect(finalVal).toBe(q.expected)
        }
      })
    }
  })

  it('generates 8 valid illustrated word problems within 0..100', () => {
    for (let run = 0; run < 10; run += 1) {
      const problems = generateWordProblemQuestions()
      expect(problems).toHaveLength(WORD_PROBLEM_QUESTION_COUNT)
      problems.forEach((p) => {
        expect(p.story && p.story.length).toBeGreaterThan(10)
        expect(p.expected).toBeGreaterThanOrEqual(0)
        expect(p.expected).toBeLessThanOrEqual(100)
      })
    }
  })

  it('generates valid phonics fill-in and letter spelling rounds', () => {
    const phonics = pickPhonicsRound()
    expect(phonics).toHaveLength(PHONICS_ROUND_SIZE)
    phonics.forEach((item) => {
      expect(`${item.prefix}${item.missing}${item.suffix}`).toBe(item.word)
      expect(item.options).toContain(item.missing)
    })

    const spelling = pickSpellingRound()
    expect(spelling).toHaveLength(PHONICS_ROUND_SIZE)
    spelling.forEach((item) => {
      const sortedTarget = item.word.word.toLowerCase().split('').sort().join('')
      const sortedTiles = item.tiles.map((t) => t.char).sort().join('')
      expect(sortedTiles).toBe(sortedTarget)
    })
  })

  it('generates 8 unique listening detective clues with valid answer options', () => {
    const round = pickListeningRound()
    expect(round).toHaveLength(LISTENING_ROUND_SIZE)
    expect(new Set(round.map((q) => q.id)).size).toBe(LISTENING_ROUND_SIZE)
    round.forEach((q) => {
      expect(q.options).toHaveLength(3)
      expect(q.options.some((o) => o.id === q.answerId)).toBe(true)
    })
  })
})
