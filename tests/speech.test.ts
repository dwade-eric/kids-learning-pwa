import { afterEach, describe, expect, it, vi } from 'vitest'
import { pickSentenceRound, SENTENCES_PER_ROUND } from '../src/data/sentences'
import { SONGS } from '../src/data/songs'
import { alignLyricsToNotes, lineDurationMs, NOTE_FREQUENCIES } from '../src/services/songPlayer'
import {
  DEFAULT_ENGLISH_RATE,
  DEFAULT_SPEECH_AUTO_FINISH_DELAY_MS,
  DEFAULT_SPEECH_MAX_DURATION_MS,
  DEFAULT_SPEECH_SILENCE_TIMEOUT_MS,
  evaluateSentenceReading,
  formatRecognitionError,
  LISTENING_ENGLISH_RATE,
  LISTENING_SLOW_RATE,
  matchesWord,
  normalizeTranscript,
  SENTENCE_AUTO_FINISH_THRESHOLD,
  SENTENCE_PASS_THRESHOLD,
  SLOW_ENGLISH_RATE,
  startSpeechRecognitionSession
} from '../src/services/speech'
import type { WordEntry } from '../src/types'

const entry: WordEntry = {
  id: 'test',
  levelId: 1,
  word: 'apple',
  aliases: ['an apple'],
  emoji: '',
  imageAlt: ''
}

describe('speech matching', () => {
  it('normalizes case, punctuation, and whitespace', () => {
    expect(normalizeTranscript('  Apple!  ')).toBe('apple')
    expect(normalizeTranscript('an   apple.')).toBe('an apple')
  })

  it('matches the target word and configured aliases', () => {
    expect(matchesWord(entry, 'APPLE')).toBe(true)
    expect(matchesWord(entry, 'An apple.')).toBe(true)
    expect(matchesWord(entry, 'orange')).toBe(false)
  })

  it('passes sentence readings at >= 40% accuracy and rejects readings below 40%', () => {
    expect(SENTENCE_PASS_THRESHOLD).toBe(0.4)
    expect(evaluateSentenceReading('I like red apples.', ['i like red apples'])).toEqual({
      passed: true,
      accuracy: 100,
      bestTranscript: 'i like red apples'
    })
    expect(evaluateSentenceReading('I am happy today.', ["I'm happy today"])).toMatchObject({
      passed: true,
      accuracy: 100
    })
    expect(evaluateSentenceReading('I like red apples.', ['I like apples'])).toMatchObject({
      passed: true,
      accuracy: 75
    })
    expect(evaluateSentenceReading('I like red apples today.', ['I like'])).toMatchObject({
      passed: true,
      accuracy: 40
    })
    expect(evaluateSentenceReading('I like red apples.', ['apples'])).toMatchObject({
      passed: false,
      accuracy: 25
    })
    expect(evaluateSentenceReading('The cat is cute.', ['hello world'])).toMatchObject({
      passed: false,
      accuracy: 0
    })
  })

  it('picks 7 unique sentences per round', () => {
    const round = pickSentenceRound()
    expect(round).toHaveLength(SENTENCES_PER_ROUND)
    expect(new Set(round.map((item) => item.id)).size).toBe(7)
  })

  it('provides 20 unique beginner English songs with valid melody notes and lyrics', () => {
    expect(SONGS).toHaveLength(20)
    expect(new Set(SONGS.map((song) => song.id)).size).toBe(20)
    SONGS.forEach((song) => {
      expect(song.title.length).toBeGreaterThan(0)
      expect(song.chineseTitle.length).toBeGreaterThan(0)
      expect(song.bpm).toBeGreaterThanOrEqual(60)
      expect(song.lines.length).toBeGreaterThanOrEqual(4)
      song.lines.forEach((line) => {
        expect(line.text.length).toBeGreaterThan(0)
        expect(line.translation.length).toBeGreaterThan(0)
        expect(line.notes.length).toBeGreaterThan(0)
        expect(lineDurationMs(line.notes, song.bpm)).toBeGreaterThan(0)
        const aligned = alignLyricsToNotes(line.text, line.notes)
        expect(aligned).toHaveLength(line.notes.length)
        line.notes.forEach(([noteName, beats]) => {
          expect(NOTE_FREQUENCIES[noteName]).toBeGreaterThan(0)
          expect(beats).toBeGreaterThan(0)
        })
      })
    })
  })

  it('uses child-friendly slow English TTS rates (with 0.5x listening detective rate) and clear error messages', () => {
    expect(DEFAULT_ENGLISH_RATE).toBeCloseTo(0.33, 2)
    expect(SLOW_ENGLISH_RATE).toBeLessThan(DEFAULT_ENGLISH_RATE)
    expect(LISTENING_ENGLISH_RATE).toBeCloseTo(DEFAULT_ENGLISH_RATE * 0.5, 3)
    expect(LISTENING_SLOW_RATE).toBeCloseTo(SLOW_ENGLISH_RATE * 0.5, 3)
    expect(formatRecognitionError('network')).toContain('Safari')
    expect(formatRecognitionError('not-allowed')).toContain('麦克风权限')
  })
})

describe('speech recognition session', () => {
  const originalWindow = (globalThis as { window?: unknown }).window

  afterEach(() => {
    if (originalWindow === undefined) {
      delete (globalThis as { window?: unknown }).window
    } else {
      ;(globalThis as { window?: unknown }).window = originalWindow
    }
  })

  function installMockRecognition() {
    let instance: {
      lang: string
      continuous: boolean
      interimResults: boolean
      maxAlternatives: number
      onresult: ((event: SpeechRecognitionEvent) => void) | null
      onerror: ((event: SpeechRecognitionErrorEvent) => void) | null
      onend: (() => void) | null
      stopped: boolean
      aborted: boolean
      start: () => void
      stop: () => void
      abort: () => void
    } | null = null

    class FakeRecognition {
      lang = ''
      continuous = false
      interimResults = false
      maxAlternatives = 1
      onresult: ((event: SpeechRecognitionEvent) => void) | null = null
      onerror: ((event: SpeechRecognitionErrorEvent) => void) | null = null
      onend: (() => void) | null = null
      stopped = false
      aborted = false

      constructor() {
        instance = this
      }

      start() {}

      stop() {
        this.stopped = true
        this.onend?.()
      }

      abort() {
        this.aborted = true
        this.onend?.()
      }
    }

    ;(globalThis as { window?: unknown }).window = {
      SpeechRecognition: FakeRecognition,
      setTimeout: globalThis.setTimeout.bind(globalThis),
      clearTimeout: globalThis.clearTimeout.bind(globalThis)
    }

    return () => {
      if (!instance) throw new Error('FakeRecognition was not instantiated')
      return instance
    }
  }

  it('keeps interim-only transcripts and combines multiple segments instead of failing with no-speech', async () => {
    const getInstance = installMockRecognition()
    const interims: string[] = []
    const session = startSpeechRecognitionSession({
      onInterim: (text) => interims.push(text),
      silenceTimeoutMs: 5000,
      maxDurationMs: 10000
    })

    const rec = getInstance()
    expect(rec.continuous).toBe(true)
    expect(rec.interimResults).toBe(true)

    rec.onresult?.({
      results: {
        length: 2,
        0: { length: 1, isFinal: true, 0: { transcript: 'Twinkle twinkle' } },
        1: { length: 1, isFinal: false, 0: { transcript: 'little star' } }
      }
    } as unknown as SpeechRecognitionEvent)

    rec.onerror?.({ error: 'no-speech' } as SpeechRecognitionErrorEvent)
    const transcripts = await session.promise

    expect(interims).toContain('Twinkle twinkle little star')
    expect(transcripts).toContain('Twinkle twinkle little star')
  })

  it('does not cut off early on a 40% partial match, and waits for a full match or silence timeout', async () => {
    vi.useFakeTimers()
    try {
      expect(DEFAULT_SPEECH_SILENCE_TIMEOUT_MS).toBeGreaterThanOrEqual(4000)
      expect(DEFAULT_SPEECH_MAX_DURATION_MS).toBeGreaterThanOrEqual(20000)
      expect(SENTENCE_AUTO_FINISH_THRESHOLD).toBe(100)

      const getInstance = installMockRecognition()
      const session = startSpeechRecognitionSession({
        expectedText: 'I like red apples today.',
        silenceTimeoutMs: 4000,
        maxDurationMs: 20000,
        autoFinishDelayMs: DEFAULT_SPEECH_AUTO_FINISH_DELAY_MS
      })

      const rec = getInstance()
      // Partial 40% match ("I like") must NOT immediately stop recognition
      rec.onresult?.({
        results: {
          length: 1,
          0: { length: 1, isFinal: false, 0: { transcript: 'I like' } }
        }
      } as unknown as SpeechRecognitionEvent)

      vi.advanceTimersByTime(2500)
      expect(rec.stopped).toBe(false)

      // Child finishes reading the rest of the sentence -> 100% match
      rec.onresult?.({
        results: {
          length: 1,
          0: { length: 1, isFinal: false, 0: { transcript: 'I like red apples today' } }
        }
      } as unknown as SpeechRecognitionEvent)

      // Even on 100% match, wait for the brief settle delay before finishing
      expect(rec.stopped).toBe(false)
      vi.advanceTimersByTime(DEFAULT_SPEECH_AUTO_FINISH_DELAY_MS)

      const transcripts = await session.promise
      expect(rec.stopped).toBe(true)
      expect(evaluateSentenceReading('I like red apples today.', transcripts)).toMatchObject({
        passed: true,
        accuracy: 100
      })
    } finally {
      vi.useRealTimers()
    }
  })
})
