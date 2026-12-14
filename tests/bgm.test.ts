import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import {
  BGM_TRACKS,
  bgmTrackForDollhouseItem,
  bgmTrackForRoute,
  getActiveBgmTrack,
  getBgmState,
  getSelectedMainBgm,
  MAIN_BGM_OPTIONS,
  pushBgmSuspend,
  reloadBgmPreferencesForTest,
  resetBgmForTest,
  selectMainBgm,
  setActivityBgm,
  setBgmEnabled,
  setRouteBgm,
  toggleBgmMuted
} from '../src/services/bgm'

function installMemoryStorage() {
  const store = new Map<string, string>()
  const storage = {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => { store.set(key, value) },
    removeItem: (key: string) => { store.delete(key) },
    clear: () => { store.clear() },
    key: (index: number) => [...store.keys()][index] ?? null,
    get length() { return store.size }
  }
  Object.defineProperty(globalThis, 'localStorage', { value: storage, configurable: true, writable: true })
  return store
}

describe('game background music', () => {
  const originalStorage = globalThis.localStorage

  beforeEach(() => {
    installMemoryStorage()
    resetBgmForTest()
  })

  afterEach(() => {
    Object.defineProperty(globalThis, 'localStorage', { value: originalStorage, configurable: true, writable: true })
  })

  it('defines 3 selectable main tracks plus dollhouse, dressup, sleep, swim, bath, and playground tracks', () => {
    expect(MAIN_BGM_OPTIONS).toHaveLength(3)
    const keys = Object.keys(BGM_TRACKS)
    expect(keys).toEqual(
      expect.arrayContaining([
        'main',
        'main-starlight',
        'main-sunny',
        'dollhouse',
        'dressup',
        'sleep',
        'swim',
        'bath',
        'playground'
      ])
    )
    for (const track of Object.values(BGM_TRACKS)) {
      expect(track.bpm).toBeGreaterThanOrEqual(60)
      expect(track.steps.length).toBeGreaterThanOrEqual(16)
    }
    expect(BGM_TRACKS.sleep.bpm).toBeLessThan(BGM_TRACKS.dollhouse.bpm)
    expect(BGM_TRACKS.dollhouse.bpm).toBeLessThan(BGM_TRACKS.main.bpm)
  })

  it('silences BGM on exercise routes and plays distinct tracks on home, dollhouse, and dress-up', () => {
    expect(bgmTrackForRoute('/')).toBe('main')
    expect(bgmTrackForRoute('/dollhouse')).toBe('dollhouse')
    expect(bgmTrackForRoute('/dollhouse/')).toBe('dollhouse')
    expect(bgmTrackForRoute('/dress-up')).toBe('dressup')

    // All exercise pages must NOT play background music
    for (const exerciseRoute of ['/math', '/words', '/sudoku', '/poetry', '/counting', '/pattern', '/memory']) {
      expect(bgmTrackForRoute(exerciseRoute)).toBeNull()
      setRouteBgm(exerciseRoute)
      expect(getActiveBgmTrack()).toBeNull()
    }
  })

  it('remembers the selected main BGM track across reloads', () => {
    setRouteBgm('/')
    expect(getSelectedMainBgm()).toBe('main')
    expect(getActiveBgmTrack()).toBe('main')

    selectMainBgm('main-starlight')
    expect(getSelectedMainBgm()).toBe('main-starlight')
    expect(getActiveBgmTrack()).toBe('main-starlight')

    // Simulate reload reading from localStorage
    reloadBgmPreferencesForTest()
    expect(getSelectedMainBgm()).toBe('main-starlight')
    expect(bgmTrackForRoute('/')).toBe('main-starlight')

    selectMainBgm('main-sunny')
    reloadBgmPreferencesForTest()
    expect(getSelectedMainBgm()).toBe('main-sunny')
    expect(getActiveBgmTrack()).toBe('main-sunny')
  })

  it('maps dollhouse activities (sleep, hammock, swim, bath, playground) to distinct tracks', () => {
    expect(bgmTrackForDollhouseItem('bed')).toBe('sleep')
    expect(bgmTrackForDollhouseItem('hammock-tent')).toBe('sleep')
    expect(bgmTrackForDollhouseItem('swimming-pool')).toBe('swim')
    expect(bgmTrackForDollhouseItem('bathtub')).toBe('bath')
    expect(bgmTrackForDollhouseItem('playground')).toBe('playground')
  })

  it('prioritizes activity BGM over route BGM and restores route BGM when activity ends', () => {
    setRouteBgm('/dollhouse')
    expect(getActiveBgmTrack()).toBe('dollhouse')

    setActivityBgm('sleep')
    expect(getActiveBgmTrack()).toBe('sleep')

    setActivityBgm('swim')
    expect(getActiveBgmTrack()).toBe('swim')

    setActivityBgm(null)
    expect(getActiveBgmTrack()).toBe('dollhouse')

    setRouteBgm('/dress-up')
    expect(getActiveBgmTrack()).toBe('dressup')
  })

  it('supports mute toggle, soundEnabled setting, and ref-counted suspension', () => {
    expect(getBgmState().muted).toBe(false)
    expect(toggleBgmMuted()).toBe(true)
    expect(getBgmState().muted).toBe(true)
    // Switching song unmutes automatically so the user hears the new song
    selectMainBgm('main-starlight')
    expect(getBgmState().muted).toBe(false)

    setBgmEnabled(false)
    expect(getBgmState().enabled).toBe(false)
    setBgmEnabled(true)
    expect(getBgmState().enabled).toBe(true)

    const release1 = pushBgmSuspend()
    const release2 = pushBgmSuspend()
    expect(getBgmState().playing).toBe(false)
    release1()
    release1()
    release2()
  })
})
