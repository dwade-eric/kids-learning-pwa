export type Operator = '+' | '-' | '×' | '÷'
export type MathMode = 'add-sub' | 'mul-div' | 'reverse-mixed' | 'word-problem'
export type SessionStatus = 'answering' | 'completed' | 'abandoned'

export interface MathSettings {
  additionEnabled: boolean
  subtractionEnabled: boolean
  carryingEnabled: boolean
  borrowingEnabled: boolean
  questionCount: 20
}

export interface AppSettings {
  soundEnabled: boolean
  reducedMotion: boolean
  recognitionLanguage: 'en-US'
  manualPassAfterAttempts: number
}

export interface Question {
  left: number
  operator: Operator
  right: number
  expected: number
  missingSlot?: 'left' | 'right' | 'result'
  resultValue?: number
  secondOperator?: Operator
  third?: number
  displayExpression?: string
  story?: string
  emoji?: string
  unit?: string
  hint?: string
}

export interface MathAnswer extends Question {
  id: string
  sessionId: string
  questionIndex: number
  actual: number
  correct: boolean
  durationMs: number
}

export interface MathSession {
  id: string
  mode?: MathMode
  status: SessionStatus
  startedAt: number
  completedAt?: number
  currentIndex: number
  correctCount: number
  score?: number
  questions: Question[]
  settingsSnapshot: MathSettings
}

export interface WordEntry {
  id: string
  levelId: number
  word: string
  aliases: string[]
  emoji: string
  imageAlt: string
}

export interface WordProgress {
  wordId: string
  levelId: number
  status: 'mastered'
  attempts: number
  lastTranscript?: string
  masteredAt: number
}

export type StampSource = 'math' | 'english' | 'sudoku'
export type StampStatus = 'claimed' | 'failed'
export type StampFailureReason = 'NOT_PERFECT' | 'QUOTA_EXCEEDED'

export interface StampRecord {
  id: string
  stampId: number
  source: StampSource
  taskId: string
  status: StampStatus
  failureReason?: StampFailureReason
  awardedAt: number
  awardDate: string
}

export interface StampReward {
  stampId: number
  status: StampStatus
  reason?: StampFailureReason
}

export type SudokuSize = 5 | 6 | 9
export type SudokuStatus = 'playing' | 'completed' | 'failed' | 'abandoned'

export interface SudokuSession {
  id: string
  size: SudokuSize
  status: SudokuStatus
  puzzle: number[][]
  solution: number[][]
  values: number[][]
  startedAt: number
  completedAt?: number
}

export interface CandyWallet {
  id: 'primary'
  balance: number
  updatedAt: number
}

export type CandyTransactionType = 'reward' | 'spend'
export type CandySource = 'math-answer' | 'english-word' | 'sudoku-complete' | 'stamp-exchange' | 'parent-grant' | 'shop-sale' | 'shop'

export interface CandyTransaction {
  id: string
  type: CandyTransactionType
  source: CandySource
  referenceId: string
  amount: number
  balanceAfter: number
  createdAt: number
}

export type EquipmentSlot =
  | 'hair'
  | 'hat'
  | 'glasses'
  | 'top'
  | 'dress'
  | 'shoes'
  | 'hairclip'
  | 'necklace'
  | 'weapon'

export interface EquipmentItem {
  id: string
  name: string
  slot: EquipmentSlot
  price: number
  color: string
  accent?: string
  rarity?: 'classic' | 'rare' | 'epic' | 'legendary'
  animated?: boolean
}

export interface EquipmentPurchase {
  itemId: string
  slot: EquipmentSlot
  purchasedAt: number
}

export interface AvatarAppearance {
  id: 'primary'
  equipped: Partial<Record<EquipmentSlot, string>>
  updatedAt: number
}

export const DEFAULT_MATH_SETTINGS: MathSettings = {
  additionEnabled: true,
  subtractionEnabled: true,
  carryingEnabled: true,
  borrowingEnabled: true,
  questionCount: 20
}

export const DEFAULT_APP_SETTINGS: AppSettings = {
  soundEnabled: true,
  reducedMotion: false,
  recognitionLanguage: 'en-US',
  manualPassAfterAttempts: 3
}
