import type { WordEntry } from '../types'

declare global {
  interface Window {
    SpeechRecognition?: SpeechRecognitionConstructor
    webkitSpeechRecognition?: SpeechRecognitionConstructor
  }
  interface SpeechRecognitionEvent extends Event {
    results: { [index: number]: { [index: number]: { transcript: string } } }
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

export function matchesWord(entry: WordEntry, transcript: string) {
  const normalized = normalizeTranscript(transcript)
  return [entry.word, ...entry.aliases].some((candidate) => normalizeTranscript(candidate) === normalized)
}

export function recognitionSupported() {
  return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition)
}

export function speakWord(entry: WordEntry, enabled = true) {
  if (!enabled || !('speechSynthesis' in window)) return
  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(entry.word)
  utterance.lang = 'en-US'
  utterance.rate = 0.78
  window.speechSynthesis.speak(utterance)
}

export function recognizeWord(): Promise<string> {
  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition
  if (!Recognition) return Promise.reject(new Error('unsupported'))
  return new Promise((resolve, reject) => {
    const recognition = new Recognition()
    let settled = false
    recognition.lang = 'en-US'
    recognition.interimResults = false
    recognition.maxAlternatives = 3
    recognition.onresult = (event) => {
      settled = true
      resolve(event.results[0][0].transcript)
    }
    recognition.onerror = (event) => {
      settled = true
      reject(new Error(event.error))
    }
    recognition.onend = () => {
      if (!settled) reject(new Error('no-speech'))
    }
    recognition.start()
  })
}
