import { describe, expect, it } from 'vitest'
import { matchesWord, normalizeTranscript } from '../src/services/speech'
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
})
