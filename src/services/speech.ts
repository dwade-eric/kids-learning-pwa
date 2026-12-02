import type { WordEntry } from '../types'

declare global {
  interface Window {
    SpeechRecognition?: SpeechRecognitionConstructor
    webkitSpeechRecognition?: SpeechRecognitionConstructor
  }
  interface SpeechRecognitionEvent extends Event {
    results: {
      readonly length: number
      [index: number]: {
        readonly length: number
        [index: number]: { transcript: string }
      }
    }
  }
  interface SpeechRecognitionErrorEvent extends Event {
    error: string
  }
  interface SpeechRecognitionInstance extends EventTarget {
    lang: string
    interimResults: boolean
    maxAlternatives: number
    onresult: ((event: SpeechRecognitionEvent) => void) | null
    onerror: ((event: SpeechRecognitionErrorEvent) => void) | null
    onend: (() => void) | null
    start(): void
    abort(): void
  }
  interface SpeechRecognitionConstructor {
    new (): SpeechRecognitionInstance
  }
}

export function normalizeTranscript(value: string) {
  return value.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, '').trim().replace(/\s+/g, ' ')
}

const CONTRACTIONS: Record<string, string> = {
  "i'm": 'i am',
  "it's": 'it is',
  "that's": 'that is',
  "what's": 'what is',
  "he's": 'he is',
  "she's": 'she is',
  "we're": 'we are',
  "they're": 'they are',
  "you're": 'you are',
  "let's": 'let us',
  "don't": 'do not',
  "doesn't": 'does not',
  "can't": 'cannot',
  "won't": 'will not'
}

export function normalizeSentence(value: string) {
  let text = value.toLowerCase().replace(/[’‘]/g, "'")
  for (const [shortForm, expanded] of Object.entries(CONTRACTIONS)) {
    text = text.replace(new RegExp(`\\b${shortForm}\\b`, 'g'), expanded)
  }
  return normalizeTranscript(text)
}

function lcsWordCount(target: string[], spoken: string[]) {
  const rows = target.length + 1
  const cols = spoken.length + 1
  const dp = Array.from({ length: rows }, () => Array<number>(cols).fill(0))
  for (let i = 1; i < rows; i += 1) {
    for (let j = 1; j < cols; j += 1) {
      if (target[i - 1] === spoken[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1])
      }
    }
  }
  return dp[target.length][spoken.length]
}

export interface SentenceEvaluation {
  passed: boolean
  accuracy: number
  bestTranscript: string
}

export function evaluateSentenceReading(expectedSentence: string, transcripts: string[]): SentenceEvaluation {
  const targetWords = normalizeSentence(expectedSentence).split(' ').filter(Boolean)
  if (targetWords.length === 0 || transcripts.length === 0) {
    return { passed: false, accuracy: 0, bestTranscript: '' }
  }

  let bestAccuracy = 0
  let bestTranscript = transcripts[0] ?? ''

  for (const raw of transcripts) {
    const spokenWords = normalizeSentence(raw).split(' ').filter(Boolean)
    if (spokenWords.length === 0) continue
    const matched = lcsWordCount(targetWords, spokenWords)
    const denominator = Math.max(targetWords.length, spokenWords.length)
    const accuracy = matched / denominator
    if (accuracy > bestAccuracy) {
      bestAccuracy = accuracy
      bestTranscript = raw
    }
  }

  return {
    passed: bestAccuracy >= 0.85,
    accuracy: Math.round(bestAccuracy * 100),
    bestTranscript: bestTranscript.trim()
  }
}

export function matchesWord(entry: WordEntry, transcript: string) {
  const normalized = normalizeTranscript(transcript)
  return [entry.word, ...entry.aliases].some((candidate) => normalizeTranscript(candidate) === normalized)
}

export function recognitionSupported() {
  return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition)
}

export function speakText(text: string, enabled = true, rate = 0.82) {
  if (!enabled || !('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'en-US'
  utterance.rate = rate
  window.speechSynthesis.speak(utterance)
}

export function speakChinese(text: string, enabled = true, rate = 0.86) {
  if (!enabled || !('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'zh-CN'
  utterance.rate = rate
  window.speechSynthesis.speak(utterance)
}

export function speakWord(entry: WordEntry, enabled = true) {
  speakText(entry.word, enabled, 0.78)
}

export function recognizeSpeech(signal?: AbortSignal): Promise<string[]> {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition
  if (!Recognition) return Promise.reject(new Error('unsupported'))
  return new Promise((resolve, reject) => {
    const recognition = new Recognition()
    let settled = false
    const onAbort = () => {
      if (settled) return
      settled = true
      recognition.abort()
      reject(new Error('aborted'))
    }
    if (signal) {
      if (signal.aborted) {
        reject(new Error('aborted'))
        return
      }
      signal.addEventListener('abort', onAbort, { once: true })
    }
    const cleanup = () => {
      signal?.removeEventListener('abort', onAbort)
    }
    recognition.lang = 'en-US'
    recognition.interimResults = false
    recognition.maxAlternatives = 5
    recognition.onresult = (event) => {
      settled = true
      cleanup()
      const alternatives: string[] = []
      const firstResult = event.results[0]
      if (firstResult) {
        for (let i = 0; i < firstResult.length; i += 1) {
          const text = firstResult[i]?.transcript
          if (text) alternatives.push(text)
        }
      }
      resolve(alternatives)
    }
    recognition.onerror = (event) => {
      settled = true
      cleanup()
      reject(new Error(event.error))
    }
    recognition.onend = () => {
      cleanup()
      if (!settled) reject(new Error('no-speech'))
    }
    recognition.start()
  })
}

export function recognizeWord(): Promise<string> {
  return recognizeSpeech().then((alternatives) => {
    if (!alternatives[0]) throw new Error('no-speech')
    return alternatives[0]
  })
}
