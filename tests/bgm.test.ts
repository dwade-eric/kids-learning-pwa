import { beforeEach, describe, expect, it } from 'vitest'
import {
  BGM_TRACKS,
  bgmTrackForDollhouseItem,
  bgmTrackForRoute,
  getActiveBgmTrack,
  getBgmState,
  pushBgmSuspend,
  resetBgmForTest,
  setActivityBgm,
  setBgmEnabled,
  setRouteBgm,
  toggleBgmMuted
} from '../src/services/bgm'

describe('game background music', () => {
  beforeEach(() => {
    resetBgmForTest()
  })

  it('defines distinct tracks for main, dollhouse, dressup, sleep, swim, bath, and playground', () => {
    const keys = Object.keys(BGM_TRACKS)
    expect(keys).toEqual(expect.arrayContaining(['main', 'dollhouse', 'dressup', 'sleep', 'swim', 'bath', 'playground']))
    for (const track of Object.values(BGM_TRACKS)) {
      expect(track.bpm).toBeGreaterThanOrEqual(60)
      expect(track.steps.length).toBeGreaterThanOrEqual(16)
    }
    // Sleep lullaby should be slower than main/playground/swim
    expect(BGM_TRACKS.sleep.bpm).toBeLessThan(BGM_TRACKS.dollhouse.bpm)
    expect(BGM_TRACKS.dollhouse.bpm).toBeLessThan(BGM_TRACKS.main.bpm)
  })

  it('maps routes to distinct BGM tracks', () => {
    expect(bgmTrackForRoute('/')).toBe('main')
    expect(bgmTrackForRoute('/math')).toBe('main')
    expect(bgmTrackForRoute('/poetry')).toBe('main')
    expect(bgmTrackForRoute('/dollhouse')).toBe('dollhouse')
    expect(bgmTrackForRoute('/dollhouse/')).toBe('dollhouse')
    expect(bgmTrackForRoute('/dress-up')).toBe('dressup')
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
    expect(toggleBgmMuted()).toBe(false)

    setBgmEnabled(false)
    expect(getBgmState().enabled).toBe(false)
    setBgmEnabled(true)
    expect(getBgmState().enabled).toBe(true)

    const release1 = pushBgmSuspend()
    const release2 = pushBgmSuspend()
    expect(getBgmState().playing).toBe(false)
    release1()
    release1() // idempotent
    release2()
  })
})
