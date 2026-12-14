import type { WordEntry } from '../types'
import { pushBgmSuspend } from './bgm'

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
        readonly isFinal?: boolean
        [index: number]: { transcript: string }
      }
    }
  }
  interface SpeechRecognitionErrorEvent extends Event {
    error: string
  }
  interface SpeechRecognitionInstance extends EventTarget {
    lang: string
    continuous: boolean
    interimResults: boolean
    maxAlternatives: number
    onresult: ((event: SpeechRecognitionEvent) => void) | null
    onerror: ((event: SpeechRecognitionErrorEvent) => void) | null
    onend: (() => void) | null
    start(): void
    stop(): void
    abort(): void
  }
  interface SpeechRecognitionConstructor {
    new (): SpeechRecognitionInstance
  }
}

export const DEFAULT_ENGLISH_RATE = 0.33
export const SLOW_ENGLISH_RATE = 0.24
export const LISTENING_ENGLISH_RATE = Number((DEFAULT_ENGLISH_RATE * 0.5).toFixed(3))
export const LISTENING_SLOW_RATE = Number((SLOW_ENGLISH_RATE * 0.5).toFixed(3))
export const SENTENCE_PASS_THRESHOLD = 0.4
export const SENTENCE_AUTO_FINISH_THRESHOLD = 100
export const DEFAULT_SPEECH_SILENCE_TIMEOUT_MS = 4000
export const DEFAULT_SPEECH_MAX_DURATION_MS = 20000
export const DEFAULT_SPEECH_AUTO_FINISH_DELAY_MS = 800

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
    passed: bestAccuracy >= SENTENCE_PASS_THRESHOLD,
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

function selectEnglishVoice(voices: SpeechSynthesisVoice[]) {
  const enUs = voices.filter((voice) => /^en[-_]us$/i.test(voice.lang))
  return (
    enUs.find((voice) => /samantha|alex|aria|jenny|google us english/i.test(voice.name))
    ?? enUs[0]
    ?? voices.find((voice) => /^en/i.test(voice.lang))
  )
}

export function speakText(
  text: string,
  enabled = true,
  rate = DEFAULT_ENGLISH_RATE,
  pitch = 1,
  onEnd?: () => void
) {
  if (!enabled || typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onEnd?.()
    return
  }
  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = 'en-US'
  utterance.rate = rate
  utterance.pitch = pitch
  const voice = selectEnglishVoice(window.speechSynthesis.getVoices())
  if (voice) utterance.voice = voice
  if (onEnd) {
    let called = false
    const done = () => {
      if (called) return
      called = true
      onEnd()
    }
    utterance.onend = done
    utterance.onerror = done
  }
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
  speakText(entry.word, enabled, DEFAULT_ENGLISH_RATE)
}

export function formatRecognitionError(code: string) {
  if (code === 'not-allowed' || code === 'service-not-allowed') {
    return '请允许浏览器使用麦克风权限后再开始朗读'
  }
  if (code === 'audio-capture') {
    return '未检测到可用麦克风，请检查设备麦克风权限或设置'
  }
  if (code === 'no-speech') {
    return '没有识别到声音，请靠近麦克风大声朗读（读完可点「读完了」）'
  }
  if (code === 'network') {
    return '语音识别服务连接失败（Chrome 识别依赖 Google 服务，国内建议用 Safari 浏览器或检查网络）'
  }
  if (code === 'unsupported') {
    return '当前浏览器不支持录音识别，请使用 Safari 或 Chrome 打开'
  }
  return `录音识别失败（${code}），请重试`
}

export interface SpeechSessionHandle {
  promise: Promise<string[]>
  finish: () => void
  cancel: () => void
}

export interface SpeechSessionOptions {
  expectedText?: string
  onInterim?: (liveText: string) => void
  silenceTimeoutMs?: number
  maxDurationMs?: number
  autoFinishDelayMs?: number
}

function collectCandidateTranscripts(results: SpeechRecognitionEvent['results']): string[] {
  const segments: string[][] = []
  for (let i = 0; i < results.length; i += 1) {
    const result = results[i]
    if (!result) continue
    const alts: string[] = []
    for (let j = 0; j < result.length; j += 1) {
      const text = result[j]?.transcript?.trim()
      if (text && !alts.includes(text)) alts.push(text)
    }
    if (alts.length > 0) segments.push(alts)
  }

  if (segments.length === 0) return []

  const candidates = new Set<string>()
  const primary = segments.map((alts) => alts[0]).join(' ').trim()
  if (primary) candidates.add(primary)

  // Also include alternative choices of the latest segment combined with earlier primary segments
  const prefix = segments.slice(0, -1).map((alts) => alts[0]).join(' ').trim()
  const lastAlts = segments[segments.length - 1] ?? []
  for (const alt of lastAlts) {
    const combined = prefix ? `${prefix} ${alt}` : alt
    if (combined.trim()) candidates.add(combined.trim())
    if (alt.trim()) candidates.add(alt.trim())
  }

  return [...candidates]
}

export function startSpeechRecognitionSession(options: SpeechSessionOptions = {}): SpeechSessionHandle {
  const {
    expectedText,
    onInterim,
    silenceTimeoutMs = DEFAULT_SPEECH_SILENCE_TIMEOUT_MS,
    maxDurationMs = DEFAULT_SPEECH_MAX_DURATION_MS,
    autoFinishDelayMs = DEFAULT_SPEECH_AUTO_FINISH_DELAY_MS
  } = options

  const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition
  if (!Recognition) {
    return {
      promise: Promise.reject(new Error('unsupported')),
      finish: () => {},
      cancel: () => {}
    }
  }

  let recognition: SpeechRecognitionInstance | null = null
  let settled = false
  let cancelled = false
  let captured: string[] = []
  let silenceTimer: number | undefined
  let autoFinishTimer: number | undefined
  let maxTimer: number | undefined

  const clearTimers = () => {
    window.clearTimeout(silenceTimer)
    window.clearTimeout(autoFinishTimer)
    window.clearTimeout(maxTimer)
    silenceTimer = undefined
    autoFinishTimer = undefined
    maxTimer = undefined
  }

  let resolvePromise!: (value: string[]) => void
  let rejectPromise!: (reason: Error) => void

  const promise = new Promise<string[]>((resolve, reject) => {
    resolvePromise = resolve
    rejectPromise = reject
  })

  const releaseBgm = pushBgmSuspend()

  const finalize = () => {
    if (settled) return
    settled = true
    clearTimers()
    releaseBgm()
    if (cancelled) {
      rejectPromise(new Error('aborted'))
      return
    }
    if (captured.length > 0) {
      resolvePromise(captured)
    } else {
      rejectPromise(new Error('no-speech'))
    }
  }

  const finish = () => {
    if (settled) return
    clearTimers()
    try {
      recognition?.stop()
    } catch {
      finalize()
    }
    // Safety fallback in case browser does not fire onend promptly after stop()
    window.setTimeout(finalize, 500)
  }

  const cancel = () => {
    if (settled) return
    cancelled = true
    clearTimers()
    try {
      recognition?.abort()
    } catch {
      // ignore
    }
    finalize()
  }

  try {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel()
    recognition = new Recognition()
    recognition.lang = 'en-US'
    recognition.continuous = true
    recognition.interimResults = true
    recognition.maxAlternatives = 5

    recognition.onresult = (event) => {
      if (settled || cancelled) return
      const nextCandidates = collectCandidateTranscripts(event.results)
      if (nextCandidates.length > 0) {
        captured = nextCandidates
        onInterim?.(nextCandidates[0])

        window.clearTimeout(autoFinishTimer)
        autoFinishTimer = undefined
        window.clearTimeout(silenceTimer)
        silenceTimer = undefined

        if (
          expectedText
          && evaluateSentenceReading(expectedText, nextCandidates).accuracy >= SENTENCE_AUTO_FINISH_THRESHOLD
        ) {
          if (autoFinishDelayMs <= 0) {
            finish()
          } else {
            autoFinishTimer = window.setTimeout(finish, autoFinishDelayMs)
          }
          return
        }

        silenceTimer = window.setTimeout(finish, silenceTimeoutMs)
      }
    }

    recognition.onerror = (event) => {
      if (settled) return
      if (captured.length > 0 && (event.error === 'no-speech' || event.error === 'aborted')) {
        finalize()
        return
      }
      settled = true
      clearTimers()
      releaseBgm()
      rejectPromise(new Error(event.error || 'unknown'))
    }

    recognition.onend = () => {
      finalize()
    }

    maxTimer = window.setTimeout(finish, maxDurationMs)
    recognition.start()
  } catch (error) {
    settled = true
    clearTimers()
    releaseBgm()
    rejectPromise(error instanceof Error ? error : new Error('start-failed'))
  }

  return { promise, finish, cancel }
}

export function recognizeSpeech(signal?: AbortSignal): Promise<string[]> {
  const session = startSpeechRecognitionSession()
  if (signal) {
    if (signal.aborted) {
      session.cancel()
    } else {
      signal.addEventListener('abort', () => session.cancel(), { once: true })
    }
  }
  return session.promise
}

export function recognizeWord(): Promise<string> {
  return recognizeSpeech().then((alternatives) => {
    if (!alternatives[0]) throw new Error('no-speech')
    return alternatives[0]
  })
}
