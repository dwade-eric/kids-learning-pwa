import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it } from 'vitest'
import {
  clearAllLocalData,
  db,
  exportLearningData,
  getAppSettings,
  getMathSettings,
  importLearningData,
  parseLearningDataImport,
  saveSetting
} from '../src/services/db'

import { DEFAULT_APP_SETTINGS } from '../src/types'

describe('learning data export & import', () => {
  beforeEach(async () => {
    await clearAllLocalData()
  })

  it('exports and restores all settings and learning records via full overwrite', async () => {
    await saveSetting('app', { ...DEFAULT_APP_SETTINGS, soundEnabled: false, reducedMotion: true })
    await saveSetting('math', {
      additionEnabled: true,
      subtractionEnabled: false,
      carryingEnabled: true,
      borrowingEnabled: false,
      questionCount: 20
    })
    await db.candyWallet.put({ id: 'primary', balance: 250, updatedAt: 1000 })
    await db.wordProgress.put({
      wordId: 'apple',
      levelId: 1,
      status: 'mastered',
      attempts: 1,
      masteredAt: 1000
    })

    const exported = await exportLearningData()

    // Overwrite local data with different values before importing
    await clearAllLocalData()
    await saveSetting('app', { ...DEFAULT_APP_SETTINGS, soundEnabled: true, reducedMotion: false })
    await db.candyWallet.put({ id: 'primary', balance: 999, updatedAt: 2000 })

    const result = await importLearningData(exported)
    expect(result.totalRecords).toBe(4)

    expect(await getAppSettings()).toMatchObject({ soundEnabled: false, reducedMotion: true })
    expect(await getMathSettings()).toMatchObject({
      additionEnabled: true,
      subtractionEnabled: false,
      carryingEnabled: true,
      borrowingEnabled: false
    })
    expect((await db.candyWallet.get('primary'))?.balance).toBe(250)
    expect((await db.wordProgress.get('apple'))?.status).toBe('mastered')
  })

  it('rejects invalid payloads without clearing existing data', async () => {
    await db.candyWallet.put({ id: 'primary', balance: 88, updatedAt: 1000 })

    expect(() => parseLearningDataImport(null)).toThrow()
    expect(() => parseLearningDataImport([])).toThrow()
    expect(() => parseLearningDataImport({ foo: 'bar' })).toThrow()
    await expect(importLearningData({ sessions: 'not-an-array' })).rejects.toThrow()

    expect((await db.candyWallet.get('primary'))?.balance).toBe(88)
  })
})
