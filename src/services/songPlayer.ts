import type { MelodyNote, SongEntry } from '../data/songs'
import { pushBgmSuspend } from './bgm'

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

export type SingingVowel = 'a' | 'e' | 'i' | 'o' | 'u'

// Bright child-voice vocal formant targets [F1, F2, F3] in Hz
const CHILD_VOWEL_FORMANTS: Record<SingingVowel, readonly [number, number, number]> = {
  a: [860, 1320, 2850],
  e: [620, 2150, 2900],
  i: [370, 2650, 3400],
  o: [650, 1020, 2750],
  u: [410, 1050, 2650]
}

export function detectVowelForText(word: string): SingingVowel {
  const clean = word.toLowerCase().replace(/[^a-z]/g, '')
  if (!clean) return 'a'
  if (/ee|ea|ie|y$/.test(clean)) return 'i'
  if (/oo|ou|ew|ue|u/.test(clean)) return 'u'
  if (/oa|ow|o/.test(clean)) return 'o'
  if (/e/.test(clean)) return 'e'
  if (/i/.test(clean)) return 'i'
  return 'a'
}

export interface AlignedNoteEvent {
  noteName: string
  freq: number
  beats: number
  wordIndex: number
  vowel: SingingVowel
}

/**
 * Aligns lyric words to melody notes so each sung note carries the matching
 * syllable vowel formant and karaoke word highlight index.
 */
export function alignLyricsToNotes(text: string, notes: MelodyNote[]): AlignedNoteEvent[] {
  const words = text.split(/\s+/).filter(Boolean)
  const wordCount = Math.max(1, words.length)
  const noteCount = Math.max(1, notes.length)

  return notes.map(([noteName, beats], idx) => {
    const wordIndex = Math.min(wordCount - 1, Math.floor((idx * wordCount) / noteCount))
    const word = words[wordIndex] ?? ''
    return {
      noteName,
      freq: NOTE_FREQUENCIES[noteName] ?? 0,
      beats,
      wordIndex,
      vowel: detectVowelForText(word)
    }
  })
}

let sharedCtx: AudioContext | null = null
let activePlaybackToken = 0
let activeNodes: AudioScheduledSourceNode[] = []
let activeTimers: number[] = []
let releaseSongBgm: (() => void) | null = null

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
  releaseSongBgm?.()
  releaseSongBgm = null
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel()
  }
}

/** Soft piano / music-box accompaniment note */
function scheduleAccompanimentTone(
  ctx: AudioContext,
  freq: number,
  startTime: number,
  duration: number,
  volume = 0.14
) {
  const osc = ctx.createOscillator()
  const harmonic = ctx.createOscillator()
  const gain = ctx.createGain()
  const harmonicGain = ctx.createGain()

  osc.type = 'triangle'
  osc.frequency.setValueAtTime(freq, startTime)

  harmonic.type = 'sine'
  harmonic.frequency.setValueAtTime(freq * 2, startTime)
  harmonicGain.gain.setValueAtTime(0.18, startTime)

  gain.gain.setValueAtTime(0.0001, startTime)
  gain.gain.linearRampToValueAtTime(volume, startTime + 0.02)
  gain.gain.exponentialRampToValueAtTime(volume * 0.4, startTime + Math.min(duration * 0.65, 0.35))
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

/**
 * Formant-synthesized singing vocal note:
 * Uses a glottal sawtooth + sub-sine source with subtle pitch glide and natural vibrato,
 * routed through 3 parallel vocal-tract bandpass formant filters (F1, F2, F3) tuned to the
 * lyric syllable's vowel so the melody genuinely sings on pitch rather than speaking monotonically.
 */
function scheduleSingingVocalNote(
  ctx: AudioContext,
  freq: number,
  prevFreq: number | null,
  vowel: SingingVowel,
  startTime: number,
  duration: number,
  volume = 0.34
) {
  const glottal = ctx.createOscillator()
  const warmBody = ctx.createOscillator()
  const vibrato = ctx.createOscillator()
  const vibratoGain = ctx.createGain()
  const masterGain = ctx.createGain()

  glottal.type = 'sawtooth'
  warmBody.type = 'sine'

  // Natural portamento glide from previous pitch
  if (prevFreq && prevFreq > 0 && Math.abs(prevFreq - freq) > 1) {
    glottal.frequency.setValueAtTime(prevFreq, startTime)
    glottal.frequency.exponentialRampToValueAtTime(freq, startTime + 0.035)
    warmBody.frequency.setValueAtTime(prevFreq, startTime)
    warmBody.frequency.exponentialRampToValueAtTime(freq, startTime + 0.035)
  } else {
    glottal.frequency.setValueAtTime(freq, startTime)
    warmBody.frequency.setValueAtTime(freq, startTime)
  }

  // Gentle singing vibrato kicking in slightly after note onset
  vibrato.type = 'sine'
  vibrato.frequency.setValueAtTime(5.4, startTime)
  vibratoGain.gain.setValueAtTime(0, startTime)
  vibratoGain.gain.linearRampToValueAtTime(freq * 0.007, startTime + Math.min(0.18, duration * 0.45))
  vibrato.connect(vibratoGain)
  vibratoGain.connect(glottal.frequency)
  vibratoGain.connect(warmBody.frequency)

  // Parallel 3-formant vocal tract filter bank
  const [f1, f2, f3] = CHILD_VOWEL_FORMANTS[vowel]
  const formants: Array<{ hz: number; q: number; gain: number }> = [
    { hz: f1, q: 5.5, gain: 0.72 },
    { hz: f2, q: 7.5, gain: 0.44 },
    { hz: f3, q: 9.0, gain: 0.2 }
  ]

  for (const f of formants) {
    const filter = ctx.createBiquadFilter()
    filter.type = 'bandpass'
    filter.frequency.setValueAtTime(f.hz, startTime)
    filter.Q.setValueAtTime(f.q, startTime)

    const bandGain = ctx.createGain()
    bandGain.gain.setValueAtTime(f.gain, startTime)

    glottal.connect(filter)
    filter.connect(bandGain)
    bandGain.connect(masterGain)
  }

  // Warm fundamental chest/head voice support
  const bodyGain = ctx.createGain()
  bodyGain.gain.setValueAtTime(0.32, startTime)
  warmBody.connect(bodyGain)
  bodyGain.connect(masterGain)

  // Expressive vocal ADSR envelope
  const attack = Math.min(0.045, duration * 0.22)
  const releaseStart = Math.max(startTime + attack, startTime + duration - 0.07)
  masterGain.gain.setValueAtTime(0.0001, startTime)
  masterGain.gain.linearRampToValueAtTime(volume, startTime + attack)
  masterGain.gain.setValueAtTime(volume * 0.92, releaseStart)
  masterGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration)

  masterGain.connect(ctx.destination)

  glottal.start(startTime)
  warmBody.start(startTime)
  vibrato.start(startTime)
  glottal.stop(startTime + duration + 0.04)
  warmBody.stop(startTime + duration + 0.04)
  vibrato.stop(startTime + duration + 0.04)
  activeNodes.push(glottal, warmBody, vibrato)
}

function scheduleSongLineAudio(
  ctx: AudioContext,
  line: SongEntry['lines'][number],
  bpm: number,
  withVoice: boolean,
  startTime: number,
  token: number,
  onWordChange?: (wordIdx: number) => void
): number {
  const secPerBeat = 60 / bpm
  const aligned = alignLyricsToNotes(line.text, line.notes)
  let cursor = startTime
  let prevFreq: number | null = null

  aligned.forEach((ev, idx) => {
    const dur = ev.beats * secPerBeat
    if (ev.freq > 0) {
      // Accompaniment piano/music-box (softer when singing voice is on)
      scheduleAccompanimentTone(ctx, ev.freq, cursor, Math.max(0.14, dur * 0.9), withVoice ? 0.095 : 0.2)
      if (idx % 2 === 0) {
        scheduleAccompanimentTone(ctx, ev.freq / 2, cursor, Math.max(0.26, dur * 1.15), withVoice ? 0.055 : 0.07)
      }
      // Pitch-accurate formant singing lead voice
      if (withVoice) {
        scheduleSingingVocalNote(ctx, ev.freq, prevFreq, ev.vowel, cursor, Math.max(0.14, dur * 0.94), 0.34)
      }
      prevFreq = ev.freq
    }

    if (onWordChange) {
      const delayMs = Math.max(0, Math.round((cursor - startTime) * 1000))
      const wordTimer = window.setTimeout(() => {
        if (token === activePlaybackToken) onWordChange(ev.wordIndex)
      }, delayMs)
      activeTimers.push(wordTimer)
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
  onWordChange?: (wordIdx: number) => void
  onEnd?: () => void
}

function playLineWithSync(
  line: SongEntry['lines'][number],
  bpm: number,
  withVoice: boolean,
  token: number,
  onWordChange: ((wordIdx: number) => void) | undefined,
  onDone: () => void
) {
  const ctx = getAudioContext()
  const melodyMs = ctx
    ? Math.round(scheduleSongLineAudio(ctx, line, bpm, withVoice, ctx.currentTime + 0.04, token, onWordChange) * 1000)
    : lineDurationMs(line.notes, bpm)

  const finishTimer = window.setTimeout(() => {
    if (token !== activePlaybackToken) return
    onDone()
  }, melodyMs + 220)
  activeTimers.push(finishTimer)
}

export function playSongLine(song: SongEntry, lineIdx: number, options: PlaySongOptions = {}) {
  const { withVoice = true, soundEnabled = true, onWordChange, onEnd } = options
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
  releaseSongBgm = pushBgmSuspend()
  playLineWithSync(line, song.bpm, withVoice, token, onWordChange, () => {
    releaseSongBgm?.()
    releaseSongBgm = null
    onWordChange?.(-1)
    onEnd?.()
  })
}

export function playFullSong(song: SongEntry, options: PlaySongOptions = {}) {
  const { withVoice = true, soundEnabled = true, onLineChange, onWordChange, onEnd } = options
  stopSongPlayback()
  if (!soundEnabled) {
    onEnd?.()
    return
  }
  const token = activePlaybackToken
  releaseSongBgm = pushBgmSuspend()

  const playNext = (idx: number) => {
    if (token !== activePlaybackToken) return
    if (idx >= song.lines.length) {
      releaseSongBgm?.()
      releaseSongBgm = null
      onWordChange?.(-1)
      onEnd?.()
      return
    }
    const line = song.lines[idx]
    onLineChange?.(idx)
    onWordChange?.(0)
    playLineWithSync(line, song.bpm, withVoice, token, onWordChange, () => {
      const pauseTimer = window.setTimeout(() => playNext(idx + 1), 220)
      activeTimers.push(pauseTimer)
    })
  }

  playNext(0)
}
