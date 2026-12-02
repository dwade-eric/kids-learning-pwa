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

export const MUL_DIV_QUESTION_COUNT = 12
export const REVERSE_MIXED_QUESTION_COUNT = 12
export const WORD_PROBLEM_QUESTION_COUNT = 8

function randInt(min: number, max: number, random: RandomSource) {
  return min + Math.floor(random() * (max - min + 1))
}

export function generateReverseMixedQuestions(random: RandomSource = Math.random): Question[] {
  const questions: Question[] = []
  const seen = new Set<string>()

  const pushUnique = (q: Question) => {
    const key = q.displayExpression ?? `${q.left}:${q.operator}:${q.right}:${q.missingSlot ?? 'result'}:${q.secondOperator ?? ''}:${q.third ?? ''}`
    if (seen.has(key)) return false
    seen.add(key)
    questions.push(q)
    return true
  }

  // 2 reverse addition blanks: (?) + b = c or a + (?) = c
  let added = 0
  while (added < 2) {
    const a = randInt(5, 55, random)
    const b = randInt(5, Math.min(40, 100 - a), random)
    const sum = a + b
    const missingSlot = added % 2 === 0 ? 'left' : 'right'
    const expected = missingSlot === 'left' ? a : b
    const displayExpression = missingSlot === 'left' ? `( ) + ${b} = ${sum}` : `${a} + ( ) = ${sum}`
    if (pushUnique({ left: a, operator: '+', right: b, expected, missingSlot, resultValue: sum, displayExpression, hint: '想一想：用得数减去另一个加数' })) {
      added += 1
    }
  }

  // 2 reverse subtraction blanks: (?) - b = c or a - (?) = c
  added = 0
  while (added < 2) {
    const b = randInt(6, 38, random)
    const diff = randInt(4, Math.min(55, 100 - b), random)
    const a = b + diff
    const missingSlot = added % 2 === 0 ? 'left' : 'right'
    const expected = missingSlot === 'left' ? a : b
    const displayExpression = missingSlot === 'left' ? `( ) - ${b} = ${diff}` : `${a} - ( ) = ${diff}`
    const hint = missingSlot === 'left' ? '想一想：把减数和差加起来' : '想一想：用被减数减去差'
    if (pushUnique({ left: a, operator: '-', right: b, expected, missingSlot, resultValue: diff, displayExpression, hint })) {
      added += 1
    }
  }

  // 2 reverse multiplication blanks: (?) × b = c or a × (?) = c
  added = 0
  while (added < 2) {
    const a = randInt(2, 9, random)
    const b = randInt(2, 9, random)
    const product = a * b
    const missingSlot = added % 2 === 0 ? 'left' : 'right'
    const expected = missingSlot === 'left' ? a : b
    const displayExpression = missingSlot === 'left' ? `( ) × ${b} = ${product}` : `${a} × ( ) = ${product}`
    if (pushUnique({ left: a, operator: '×', right: b, expected, missingSlot, resultValue: product, displayExpression, hint: '背一背乘法口诀哦' })) {
      added += 1
    }
  }

  // 3 two-step add/sub mixed: a + b - c or a - b + c
  added = 0
  while (added < 3) {
    if (added % 2 === 0) {
      const a = randInt(12, 55, random)
      const b = randInt(6, Math.min(35, 95 - a), random)
      const c = randInt(4, Math.min(35, a + b - 2), random)
      const expected = a + b - c
      if (pushUnique({
        left: a,
        operator: '+',
        right: b,
        secondOperator: '-',
        third: c,
        expected,
        missingSlot: 'result',
        displayExpression: `${a} + ${b} - ${c}`,
        hint: '按从左往右的顺序一步一步算'
      })) added += 1
    } else {
      const a = randInt(22, 75, random)
      const b = randInt(6, a - 6, random)
      const c = randInt(5, Math.min(35, 100 - (a - b)), random)
      const expected = a - b + c
      if (pushUnique({
        left: a,
        operator: '-',
        right: b,
        secondOperator: '+',
        third: c,
        expected,
        missingSlot: 'result',
        displayExpression: `${a} - ${b} + ${c}`,
        hint: '按从左往右的顺序一步一步算'
      })) added += 1
    }
  }

  // 3 multiply + add / multiply - sub (multiplication first!)
  added = 0
  while (added < 3) {
    const a = randInt(2, 9, random)
    const b = randInt(2, 9, random)
    const prod = a * b
    if (added % 2 === 0 && prod <= 85) {
      const c = randInt(3, Math.min(25, 100 - prod), random)
      const expected = prod + c
      if (pushUnique({
        left: a,
        operator: '×',
        right: b,
        secondOperator: '+',
        third: c,
        expected,
        missingSlot: 'result',
        displayExpression: `${a} × ${b} + ${c}`,
        hint: '有乘法和加减法时，先算乘法再算加法！'
      })) added += 1
    } else if (prod >= 12) {
      const c = randInt(3, Math.min(24, prod - 2), random)
      const expected = prod - c
      if (pushUnique({
        left: a,
        operator: '×',
        right: b,
        secondOperator: '-',
        third: c,
        expected,
        missingSlot: 'result',
        displayExpression: `${a} × ${b} - ${c}`,
        hint: '有乘法和加减法时，先算乘法再算减法！'
      })) added += 1
    }
  }

  return shuffle(questions, random)
}

export function generateWordProblemQuestions(random: RandomSource = Math.random): Question[] {
  const templates: (() => Question)[] = [
    () => {
      const a = randInt(8, 35, random)
      const b = randInt(6, Math.min(30, 90 - a), random)
      return {
        left: a,
        operator: '+',
        right: b,
        expected: a + b,
        emoji: '🛍️',
        unit: '元',
        story: `文具店里，一本图画书 ${a} 元，一个文具盒 ${b} 元。买这两样一共需要多少元？`,
        displayExpression: `${a} + ${b}`,
        hint: '求“一共”需要用加法哦'
      }
    },
    () => {
      const total = randInt(30, 80, random)
      const cost = randInt(8, total - 5, random)
      return {
        left: total,
        operator: '-',
        right: cost,
        expected: total - cost,
        emoji: '🧁',
        unit: '元',
        story: `妈妈给了小美 ${total} 元去买甜点，买了一个草莓蛋糕花了 ${cost} 元，还剩多少元？`,
        displayExpression: `${total} - ${cost}`,
        hint: '求“还剩”需要用减法哦'
      }
    },
    () => {
      const a = randInt(12, 42, random)
      const b = randInt(5, 28, random)
      return {
        left: a,
        operator: '+',
        right: b,
        expected: a + b,
        emoji: '🍓',
        unit: '颗',
        story: `篮子里原来有 ${a} 颗草莓，爸爸又摘回来 ${b} 颗，现在篮子里一共有多少颗草莓？`,
        displayExpression: `${a} + ${b}`,
        hint: '原来的加上新摘来的'
      }
    },
    () => {
      const a = randInt(18, 52, random)
      const b = randInt(6, a - 5, random)
      return {
        left: a,
        operator: '-',
        right: b,
        expected: a - b,
        emoji: '🎈',
        unit: '个',
        story: `游乐园有 ${a} 个彩色气球，小朋友们领走了 ${b} 个，还剩下多少个气球？`,
        displayExpression: `${a} - ${b}`,
        hint: '总数减去领走的'
      }
    },
    () => {
      const start = randInt(15, 38, random)
      const off = randInt(4, start - 4, random)
      const on = randInt(4, 22, random)
      return {
        left: start,
        operator: '-',
        right: off,
        secondOperator: '+',
        third: on,
        expected: start - off + on,
        emoji: '🚌',
        unit: '人',
        story: `公交车上原来有 ${start} 人，到站下车了 ${off} 人，又上来了 ${on} 人。现在车上有多少人？`,
        displayExpression: `${start} - ${off} + ${on}`,
        hint: '下车用减法，上车用加法'
      }
    },
    () => {
      const start = randInt(10, 32, random)
      const add = randInt(5, 20, random)
      const away = randInt(4, start + add - 4, random)
      return {
        left: start,
        operator: '+',
        right: add,
        secondOperator: '-',
        third: away,
        expected: start + add - away,
        emoji: '🐰',
        unit: '只',
        story: `草地上有 ${start} 只小兔子，又跑来了 ${add} 只，后来回家了 ${away} 只。草地上现在有几只小兔子？`,
        displayExpression: `${start} + ${add} - ${away}`,
        hint: '先加上跑来的，再减去回家的'
      }
    },
    () => {
      const perBox = randInt(3, 9, random)
      const boxes = randInt(2, 8, random)
      return {
        left: perBox,
        operator: '×',
        right: boxes,
        expected: perBox * boxes,
        emoji: '🍫',
        unit: '块',
        story: `每盒有 ${perBox} 块巧克力，小公主买了 ${boxes} 盒，一共有多少块巧克力？`,
        displayExpression: `${perBox} × ${boxes}`,
        hint: '每盒同样多，用乘法算得最快'
      }
    },
    () => {
      const perRow = randInt(3, 9, random)
      const rows = randInt(2, 9, random)
      return {
        left: perRow,
        operator: '×',
        right: rows,
        expected: perRow * rows,
        emoji: '🌻',
        unit: '朵',
        story: `花园里种了 ${rows} 排向日葵，每排有 ${perRow} 朵，花园里一共有多少朵向日葵？`,
        displayExpression: `${perRow} × ${rows}`,
        hint: '每排朵数 × 排数'
      }
    },
    () => {
      const groups = randInt(2, 7, random)
      const each = randInt(2, 8, random)
      const total = groups * each
      return {
        left: total,
        operator: '÷',
        right: groups,
        expected: each,
        emoji: '🍎',
        unit: '个',
        story: `妈妈把 ${total} 个红苹果平均分给 ${groups} 个小朋友，每个小朋友能分到几个苹果？`,
        displayExpression: `${total} ÷ ${groups}`,
        hint: '“平均分”要用除法哦'
      }
    },
    () => {
      const a = randInt(2, 7, random)
      const b = randInt(3, 8, random)
      const extra = randInt(3, 18, random)
      return {
        left: a,
        operator: '×',
        right: b,
        secondOperator: '+',
        third: extra,
        expected: a * b + extra,
        emoji: '📚',
        unit: '本',
        story: `书架上有 ${a} 层故事书，每层放 ${b} 本，桌子上还放着 ${extra} 本。一共有多少本故事书？`,
        displayExpression: `${a} × ${b} + ${extra}`,
        hint: '先算书架上的本数（乘法），再加上桌子上的'
      }
    }
  ]

  return shuffle(templates, random).slice(0, WORD_PROBLEM_QUESTION_COUNT).map((fn) => fn())
}

function mulDivCandidatePool(operator: '×' | '÷'): Question[] {
  const pool: Question[] = []
  for (let a = 1; a <= 9; a += 1) {
    for (let b = 1; b <= 9; b += 1) {
      if (operator === '×') {
        pool.push({ left: a, operator: '×', right: b, expected: a * b })
      } else {
        pool.push({ left: a * b, operator: '÷', right: a, expected: b })
      }
    }
  }
  return pool
}

export function generateMulDivQuestions(random: RandomSource = Math.random): Question[] {
  const mulCount = Math.floor(MUL_DIV_QUESTION_COUNT / 2)
  const divCount = MUL_DIV_QUESTION_COUNT - mulCount
  const multiplications = shuffle(mulDivCandidatePool('×'), random).slice(0, mulCount)
  const divisions = shuffle(mulDivCandidatePool('÷'), random).slice(0, divCount)
  return shuffle([...multiplications, ...divisions], random)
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
