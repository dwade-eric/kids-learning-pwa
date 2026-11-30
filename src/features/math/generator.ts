import type { MathSettings, Operator, Question } from '../../types'

export type RandomSource = () => number

function shuffle<T>(items: T[], random: RandomSource): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}

function candidatePool(operator: Operator, settings: MathSettings): Question[] {
  const pool: Question[] = []
  for (let left = 0; left <= 100; left += 1) {
    for (let right = 0; right <= 100; right += 1) {
      const expected = operator === '+' ? left + right : left - right
      if (expected < 0 || expected > 100) continue
      if (operator === '+' && !settings.carryingEnabled && left % 10 + right % 10 >= 10) continue
      if (operator === '-' && !settings.borrowingEnabled && left % 10 < right % 10) continue
      pool.push({ left, operator, right, expected })
    }
  }
  return pool
}

export function generateQuestions(settings: MathSettings, random: RandomSource = Math.random): Question[] {
  const questionCount = 20
  const operators: Operator[] = []
  if (settings.additionEnabled) operators.push('+')
  if (settings.subtractionEnabled) operators.push('-')
  if (operators.length === 0) operators.push('+')

  const addCount = operators.length === 2 ? Math.floor(questionCount / 2) : operators[0] === '+' ? questionCount : 0
  const subtractCount = questionCount - addCount
  const additions = shuffle(candidatePool('+', settings), random).slice(0, addCount)
  const subtractions = shuffle(candidatePool('-', settings), random).slice(0, subtractCount)
  return shuffle([...additions, ...subtractions], random)
}
