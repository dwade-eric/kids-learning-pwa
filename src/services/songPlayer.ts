import type { MelodyNote, SongEntry } from '../data/songs'
import { DEFAULT_ENGLISH_RATE, speakText } from './speech'

export const NOTE_FREQUENCIES: Record<string, number> = {
  G3: 196.0,
  A3: 220.0,
  Bb3: 233.08,
  B3: 246.94,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  Bb4: 466.16,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99
}

let sharedCtx: AudioContext | null = null
let activePlaybackToken = 0
let activeNodes: OscillatorNode[] = []
let activeTimers: number[] = []

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!Ctx) return null
  if (!sharedCtx) {
    sharedCtx = new Ctx()
  }
  if (sharedCtx.state === 'suspended') {
    void sharedCtx.resume()
  }
  return sharedCtx
}

export function stopSongPlayback() {
  activePlaybackToken += 1
  for (const timer of activeTimers) {
    window.clearTimeout(timer)
  }
  activeTimers = []
  for (const osc of activeNodes) {
    try {
      osc.stop()
      osc.disconnect()
    } catch {
      // already stopped
    }
  }
  activeNodes = []
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel()
  }
}

function scheduleTone(ctx: AudioContext, freq: number, startTime: number, duration: number, volume = 0.2) {
  const osc = ctx.createOscillator()
  const harmonic = ctx.createOscillator()
  const gain = ctx.createGain()
  const harmonicGain = ctx.createGain()

  // Warm music-box / soft electric-piano timbre
  osc.type = 'triangle'
  osc.frequency.setValueAtTime(freq, startTime)

  harmonic.type = 'sine'
  harmonic.frequency.setValueAtTime(freq * 2, startTime)

  harmonicGain.gain.setValueAtTime(0.22, startTime)

  gain.gain.setValueAtTime(0.0001, startTime)
  gain.gain.linearRampToValueAtTime(volume, startTime + 0.025)
  gain.gain.exponentialRampToValueAtTime(volume * 0.45, startTime + Math.min(duration * 0.65, 0.35))
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration)

  osc.connect(gain)
  harmonic.connect(harmonicGain)
  harmonicGain.connect(gain)
  gain.connect(ctx.destination)

  osc.start(startTime)
  harmonic.start(startTime)
  osc.stop(startTime + duration + 0.03)
  harmonic.stop(startTime + duration + 0.03)
  activeNodes.push(osc, harmonic)
}

function scheduleMelodyLine(ctx: AudioContext, notes: MelodyNote[], bpm: number, startTime: number): number {
  const secPerBeat = 60 / bpm
  let cursor = startTime
  notes.forEach(([noteName, beats], idx) => {
    const dur = beats * secPerBeat
    const freq = NOTE_FREQUENCIES[noteName]
    if (freq) {
      scheduleTone(ctx, freq, cursor, Math.max(0.14, dur * 0.92), 0.2)
      // Gentle bass accompaniment on strong beats
      if (idx % 2 === 0) {
        scheduleTone(ctx, freq / 2, cursor, Math.max(0.25, dur * 1.1), 0.065)
      }
    }
    cursor += dur
  })
  return cursor - startTime
}

export function lineDurationMs(notes: MelodyNote[], bpm: number): number {
  const totalBeats = notes.reduce((sum, [, beats]) => sum + beats, 0)
  return Math.round((totalBeats * 60 / bpm) * 1000)
}

export interface PlaySongOptions {
  withVoice?: boolean
  soundEnabled?: boolean
  onLineChange?: (lineIdx: number) => void
  onEnd?: () => void
}

function playLineWithSync(
  line: SongEntry['lines'][number],
  bpm: number,
  withVoice: boolean,
  token: number,
  onDone: () => void
) {
  const ctx = getAudioContext()
  const melodyMs = ctx
    ? Math.round(scheduleMelodyLine(ctx, line.notes, bpm, ctx.currentTime + 0.04) * 1000)
    : lineDurationMs(line.notes, bpm)

  let melodyDone = false
  let voiceDone = !withVoice
  let completed = false

  const tryFinish = () => {
    if (completed || token !== activePlaybackToken) return
    if (melodyDone && voiceDone) {
      completed = true
      onDone()
    }
  }

  const melodyTimer = window.setTimeout(() => {
    melodyDone = true
    tryFinish()
  }, melodyMs + 320)
  activeTimers.push(melodyTimer)

  if (withVoice) {
    // Safety fallback in case a browser speech engine never fires utterance.onend
    const maxVoiceWaitMs = Math.max(melodyMs + 2500, line.text.split(/\s+/).length * 1400 + 2000)
    const fallbackTimer = window.setTimeout(() => {
      voiceDone = true
      tryFinish()
    }, maxVoiceWaitMs)
    activeTimers.push(fallbackTimer)

    speakText(line.text, true, DEFAULT_ENGLISH_RATE, 1.12, () => {
      voiceDone = true
      tryFinish()
    })
  }
}

export function playSongLine(song: SongEntry, lineIdx: number, options: PlaySongOptions = {}) {
  const { withVoice = true, soundEnabled = true, onEnd } = options
  stopSongPlayback()
  if (!soundEnabled) {
    onEnd?.()
    return
  }
  const line = song.lines[lineIdx]
  if (!line) {
    onEnd?.()
    return
  }
  const token = activePlaybackToken
  playLineWithSync(line, song.bpm, withVoice, token, () => onEnd?.())
}

export function playFullSong(song: SongEntry, options: PlaySongOptions = {}) {
  const { withVoice = true, soundEnabled = true, onLineChange, onEnd } = options
  stopSongPlayback()
  if (!soundEnabled) {
    onEnd?.()
    return
  }
  const token = activePlaybackToken

  const playNext = (idx: number) => {
    if (token !== activePlaybackToken) return
    if (idx >= song.lines.length) {
      onEnd?.()
      return
    }
    const line = song.lines[idx]
    onLineChange?.(idx)
    playLineWithSync(line, song.bpm, withVoice, token, () => {
      const pauseTimer = window.setTimeout(() => playNext(idx + 1), 240)
      activeTimers.push(pauseTimer)
    })
  }

  playNext(0)
}
