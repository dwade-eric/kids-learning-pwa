import { describe, expect, it } from 'vitest'
import { pickSentenceRound, SENTENCES_PER_ROUND } from '../src/data/sentences'
import { SONGS } from '../src/data/songs'
import { evaluateSentenceReading, matchesWord, normalizeTranscript } from '../src/services/speech'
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

  it('passes accurate sentence readings and rejects inaccurate or incomplete ones', () => {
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
      passed: false,
      accuracy: 75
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

  it('provides 20 unique beginner English songs with lyrics', () => {
    expect(SONGS).toHaveLength(20)
    expect(new Set(SONGS.map((song) => song.id)).size).toBe(20)
    SONGS.forEach((song) => {
      expect(song.title.length).toBeGreaterThan(0)
      expect(song.chineseTitle.length).toBeGreaterThan(0)
      expect(song.lines.length).toBeGreaterThanOrEqual(4)
      song.lines.forEach((line) => {
        expect(line.text.length).toBeGreaterThan(0)
        expect(line.translation.length).toBeGreaterThan(0)
      })
    })
  })
})
