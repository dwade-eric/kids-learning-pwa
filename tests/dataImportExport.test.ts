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

  it('imports legacy v4 backups without dollhouse fields and round-trips v5 dollhouse data', async () => {
    await importLearningData({
      databaseVersion: 4,
      wallet: [{ id: 'primary', balance: 120, updatedAt: 1000 }]
    })
    expect((await db.candyWallet.get('primary'))?.balance).toBe(120)
    expect(await db.dollhouseState.count()).toBe(0)

    await db.dollhouseState.put({
      id: 'primary',
      level: 3,
      cozyScore: 150,
      weatherMode: 'sunny',
      princessVisitEnabled: false,
      storageCapacity: 24,
      storageExpandTier: 1,
      unlockedSlotIds: ['f1-large-1'],
      paidSlotUnlockCount: 1,
      slotUnlockTickets: 1,
      freeGachaTickets: 2,
      gachaTotalCount: 5,
      gachaPityT3: 0,
      gachaPityT4: 5,
      gachaPityT5: 5,
      claimedMilestoneLevels: [1, 2, 3],
      completedFamilyIds: [],
      updatedAt: 2000
    })

    const exported = await exportLearningData()
    expect(exported.databaseVersion).toBe(5)
    await clearAllLocalData()
    await importLearningData(exported)
    expect((await db.dollhouseState.get('primary'))?.level).toBe(3)
    expect((await db.dollhouseState.get('primary'))?.storageCapacity).toBe(24)
  })
})
