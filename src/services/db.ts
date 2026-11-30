import Dexie, { type EntityTable } from 'dexie'
import type {
  AppSettings,
  AvatarAppearance,
  CandyTransaction,
  CandyWallet,
  EquipmentPurchase,
  MathAnswer,
  MathSession,
  MathSettings,
  StampRecord,
  SudokuSession,
  WordProgress
} from '../types'
import { DEFAULT_APP_SETTINGS, DEFAULT_MATH_SETTINGS } from '../types'

interface SettingRow {
  key: string
  value: unknown
  updatedAt: number
}

class KidsLearningDatabase extends Dexie {
  mathSessions!: EntityTable<MathSession, 'id'>
  mathAnswers!: EntityTable<MathAnswer, 'id'>
  wordProgress!: EntityTable<WordProgress, 'wordId'>
  appSettings!: EntityTable<SettingRow, 'key'>
  stampRecords!: EntityTable<StampRecord, 'id'>
  sudokuSessions!: EntityTable<SudokuSession, 'id'>
  candyWallet!: EntityTable<CandyWallet, 'id'>
  candyTransactions!: EntityTable<CandyTransaction, 'id'>
  equipmentPurchases!: EntityTable<EquipmentPurchase, 'itemId'>
  avatarAppearance!: EntityTable<AvatarAppearance, 'id'>

  constructor() {
    super('kidsLearning')
    this.version(1).stores({
      mathSessions: 'id, status, startedAt',
      mathAnswers: 'id, sessionId, [sessionId+questionIndex]',
      wordProgress: 'wordId, levelId, status',
      appSettings: 'key, updatedAt'
    })
    this.version(2).stores({
      mathSessions: 'id, status, startedAt',
      mathAnswers: 'id, sessionId, [sessionId+questionIndex]',
      wordProgress: 'wordId, levelId, status',
      appSettings: 'key, updatedAt',
      stampRecords: 'id, source, taskId, status, awardDate, stampId, [awardDate+source]'
    })
    this.version(3)
      .stores({
        mathSessions: 'id, status, startedAt',
        mathAnswers: 'id, sessionId, [sessionId+questionIndex]',
        wordProgress: 'wordId, levelId, status',
        appSettings: 'key, updatedAt',
        stampRecords: 'id, source, taskId, status, awardDate, stampId, [awardDate+source]'
      })
      .upgrade(async (transaction) => {
        await transaction.table('stampRecords').clear()
      })
    this.version(4).stores({
      mathSessions: 'id, status, startedAt',
      mathAnswers: 'id, sessionId, [sessionId+questionIndex]',
      wordProgress: 'wordId, levelId, status',
      appSettings: 'key, updatedAt',
      stampRecords: 'id, source, taskId, status, awardDate, stampId, [awardDate+source]',
      sudokuSessions: 'id, status, size, startedAt, completedAt',
      candyWallet: 'id',
      candyTransactions: 'id, type, source, referenceId, createdAt',
      equipmentPurchases: 'itemId, slot, purchasedAt',
      avatarAppearance: 'id, updatedAt'
    })
  }
}

export const db = new KidsLearningDatabase()

export async function getMathSettings(): Promise<MathSettings> {
  const row = await db.appSettings.get('math')
  return {
    ...DEFAULT_MATH_SETTINGS,
    ...(row?.value as Partial<MathSettings> | undefined),
    questionCount: 20
  }
}

export async function getAppSettings(): Promise<AppSettings> {
  const row = await db.appSettings.get('app')
  return { ...DEFAULT_APP_SETTINGS, ...(row?.value as Partial<AppSettings> | undefined) }
}

export async function saveSetting(key: 'math' | 'app', value: MathSettings | AppSettings) {
  await db.appSettings.put({ key, value, updatedAt: Date.now() })
}

export async function clearLearningData() {
  await db.transaction('rw', [db.mathSessions, db.mathAnswers, db.wordProgress], async () => {
    await Promise.all([db.mathSessions.clear(), db.mathAnswers.clear(), db.wordProgress.clear()])
  })
}

export async function clearAllLocalData() {
  await db.transaction(
    'rw',
    [
      db.mathSessions,
      db.mathAnswers,
      db.wordProgress,
      db.appSettings,
      db.stampRecords,
      db.sudokuSessions,
      db.candyWallet,
      db.candyTransactions,
      db.equipmentPurchases,
      db.avatarAppearance
    ],
    async () => {
      await Promise.all([
        db.mathSessions.clear(),
        db.mathAnswers.clear(),
        db.wordProgress.clear(),
        db.appSettings.clear(),
        db.stampRecords.clear(),
        db.sudokuSessions.clear(),
        db.candyWallet.clear(),
        db.candyTransactions.clear(),
        db.equipmentPurchases.clear(),
        db.avatarAppearance.clear()
      ])
    }
  )
}

export interface LearningDataBackup {
  exportedAt?: string
  appVersion?: string
  databaseVersion?: number
  speechRecognitionSupported?: boolean
  sessions: MathSession[]
  answers: MathAnswer[]
  words: WordProgress[]
  settings: SettingRow[]
  stamps: StampRecord[]
  sudoku: SudokuSession[]
  wallet: CandyWallet[]
  candy: CandyTransaction[]
  purchases: EquipmentPurchase[]
  appearance: AvatarAppearance[]
}

const BACKUP_ARRAY_FIELDS = [
  'sessions',
  'answers',
  'words',
  'settings',
  'stamps',
  'sudoku',
  'wallet',
  'candy',
  'purchases',
  'appearance'
] as const

export interface ParsedLearningBackup {
  data: LearningDataBackup
  totalRecords: number
  exportedAt?: string
}

export function parseLearningDataImport(raw: unknown): ParsedLearningBackup {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    throw new Error('导入文件格式不正确：内容必须是 JSON 对象')
  }
  const record = raw as Record<string, unknown>
  const hasKnownField = BACKUP_ARRAY_FIELDS.some((field) => field in record)
  if (!hasKnownField) {
    throw new Error('导入文件格式不正确：未找到有效的学习数据')
  }

  for (const field of BACKUP_ARRAY_FIELDS) {
    const value = record[field]
    if (value !== undefined && !Array.isArray(value)) {
      throw new Error(`导入文件格式不正确：字段 ${field} 必须是数组`)
    }
  }

  const data: LearningDataBackup = {
    exportedAt: typeof record.exportedAt === 'string' ? record.exportedAt : undefined,
    appVersion: typeof record.appVersion === 'string' ? record.appVersion : undefined,
    databaseVersion: typeof record.databaseVersion === 'number' ? record.databaseVersion : undefined,
    sessions: (record.sessions as MathSession[] | undefined) ?? [],
    answers: (record.answers as MathAnswer[] | undefined) ?? [],
    words: (record.words as WordProgress[] | undefined) ?? [],
    settings: (record.settings as SettingRow[] | undefined) ?? [],
    stamps: (record.stamps as StampRecord[] | undefined) ?? [],
    sudoku: (record.sudoku as SudokuSession[] | undefined) ?? [],
    wallet: (record.wallet as CandyWallet[] | undefined) ?? [],
    candy: (record.candy as CandyTransaction[] | undefined) ?? [],
    purchases: (record.purchases as EquipmentPurchase[] | undefined) ?? [],
    appearance: (record.appearance as AvatarAppearance[] | undefined) ?? []
  }

  const totalRecords = BACKUP_ARRAY_FIELDS.reduce((sum, field) => sum + data[field].length, 0)
  return { data, totalRecords, exportedAt: data.exportedAt }
}

export async function importLearningData(raw: unknown): Promise<ParsedLearningBackup> {
  const parsed = parseLearningDataImport(raw)
  const { data } = parsed

  await db.transaction(
    'rw',
    [
      db.mathSessions,
      db.mathAnswers,
      db.wordProgress,
      db.appSettings,
      db.stampRecords,
      db.sudokuSessions,
      db.candyWallet,
      db.candyTransactions,
      db.equipmentPurchases,
      db.avatarAppearance
    ],
    async () => {
      await Promise.all([
        db.mathSessions.clear(),
        db.mathAnswers.clear(),
        db.wordProgress.clear(),
        db.appSettings.clear(),
        db.stampRecords.clear(),
        db.sudokuSessions.clear(),
        db.candyWallet.clear(),
        db.candyTransactions.clear(),
        db.equipmentPurchases.clear(),
        db.avatarAppearance.clear()
      ])

      const writes: Promise<unknown>[] = []
      if (data.sessions.length) writes.push(db.mathSessions.bulkPut(data.sessions))
      if (data.answers.length) writes.push(db.mathAnswers.bulkPut(data.answers))
      if (data.words.length) writes.push(db.wordProgress.bulkPut(data.words))
      if (data.settings.length) writes.push(db.appSettings.bulkPut(data.settings))
      if (data.stamps.length) writes.push(db.stampRecords.bulkPut(data.stamps))
      if (data.sudoku.length) writes.push(db.sudokuSessions.bulkPut(data.sudoku))
      if (data.wallet.length) writes.push(db.candyWallet.bulkPut(data.wallet))
      if (data.candy.length) writes.push(db.candyTransactions.bulkPut(data.candy))
      if (data.purchases.length) writes.push(db.equipmentPurchases.bulkPut(data.purchases))
      if (data.appearance.length) writes.push(db.avatarAppearance.bulkPut(data.appearance))
      await Promise.all(writes)
    }
  )

  return parsed
}

export async function exportLearningData() {
  const [sessions, answers, words, settings, stamps, sudoku, wallet, candy, purchases, appearance] = await Promise.all([
    db.mathSessions.toArray(),
    db.mathAnswers.toArray(),
    db.wordProgress.toArray(),
    db.appSettings.toArray(),
    db.stampRecords.toArray(),
    db.sudokuSessions.toArray(),
    db.candyWallet.toArray(),
    db.candyTransactions.toArray(),
    db.equipmentPurchases.toArray(),
    db.avatarAppearance.toArray()
  ])
  return {
    exportedAt: new Date().toISOString(),
    appVersion: '1.0.0',
    databaseVersion: 4,
    speechRecognitionSupported: typeof window !== 'undefined' && Boolean(window.SpeechRecognition || window.webkitSpeechRecognition),
    sessions,
    answers,
    words,
    settings,
    stamps,
    sudoku,
    wallet,
    candy,
    purchases,
    appearance
  }
}
