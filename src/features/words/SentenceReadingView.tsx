import { useEffect, useRef, useState } from 'react'
import { Check, ChevronLeft, ChevronRight, Home, Mic, RotateCcw, Square, Volume2, X } from 'lucide-react'
import { pickSentenceRound, SENTENCES_PER_ROUND, type SentenceEntry } from '../../data/sentences'
import {
  evaluateSentenceReading,
  formatRecognitionError,
  recognitionSupported,
  speakText,
  startSpeechRecognitionSession,
  type SentenceEvaluation,
  type SpeechSessionHandle
} from '../../services/speech'
import { claimStamp } from '../../services/stamps'
import { mediaAssetForStamp } from '../../assets/mediaAssets'
import type { StampReward } from '../../types'

type ListenState = 'idle' | 'listening' | 'passed' | 'retry' | 'error'

interface SentenceReadingViewProps {
  soundEnabled: boolean
  onExit: () => void
}

export default function SentenceReadingView({ soundEnabled, onExit }: SentenceReadingViewProps) {
  const [roundId, setRoundId] = useState(() => crypto.randomUUID())
  const [sentences, setSentences] = useState<SentenceEntry[]>(() => pickSentenceRound())
  const [index, setIndex] = useState(0)
  const [passedIds, setPassedIds] = useState<Set<string>>(() => new Set())
  const [completed, setCompleted] = useState(false)
  const [completing, setCompleting] = useState(false)
  const [stampReward, setStampReward] = useState<StampReward>()
  const [listenState, setListenState] = useState<ListenState>('idle')
  const [liveTranscript, setLiveTranscript] = useState('')
  const [evaluation, setEvaluation] = useState<SentenceEvaluation>()
  const [errorMessage, setErrorMessage] = useState('')
  const sessionRef = useRef<SpeechSessionHandle | null>(null)
  const mounted = useRef(true)

  const current = sentences[index]
  const isCurrentPassed = current ? passedIds.has(current.id) : false
  const supported = recognitionSupported()

  const cancelRecording = () => {
    sessionRef.current?.cancel()
    sessionRef.current = null
  }

  const finishRecording = () => {
    sessionRef.current?.finish()
  }

  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      cancelRecording()
      if ('speechSynthesis' in window) window.speechSynthesis.cancel()
    }
  }, [])

  const resetSentenceFeedback = () => {
    cancelRecording()
    setListenState('idle')
    setLiveTranscript('')
    setEvaluation(undefined)
    setErrorMessage('')
  }

  const startNewRound = () => {
    resetSentenceFeedback()
    setRoundId(crypto.randomUUID())
    setSentences(pickSentenceRound())
    setIndex(0)
    setPassedIds(new Set())
    setCompleted(false)
    setCompleting(false)
    setStampReward(undefined)
  }

  const completeRound = async () => {
    if (completing) return
    setCompleting(true)
    try {
      const stamp = await claimStamp('english', `sentence:${roundId}`, true)
      if (!mounted.current) return
      setStampReward(stamp)
      setCompleted(true)
    } finally {
      if (mounted.current) setCompleting(false)
    }
  }

  const playPronunciation = () => {
    if (!current) return
    speakText(current.text, soundEnabled)
  }

  const startListening = async () => {
    if (!current || listenState === 'listening') return
    if (!supported) {
      setListenState('error')
      setErrorMessage(formatRecognitionError('unsupported'))
      return
    }

    cancelRecording()
    if ('speechSynthesis' in window) window.speechSynthesis.cancel()

    const handle = startSpeechRecognitionSession({
      expectedText: current.text,
      onInterim: (text) => setLiveTranscript(text)
    })
    sessionRef.current = handle
    setListenState('listening')
    setLiveTranscript('')
    setEvaluation(undefined)
    setErrorMessage('')

    try {
      const transcripts = await handle.promise
      if (sessionRef.current !== handle) return
      const result = evaluateSentenceReading(current.text, transcripts)
      setEvaluation(result)
      setLiveTranscript('')
      if (result.passed) {
        setPassedIds((prev) => new Set(prev).add(current.id))
        setListenState('passed')
      } else {
        setListenState('retry')
      }
    } catch (error) {
      if (sessionRef.current !== handle) return
      const code = error instanceof Error ? error.message : 'unknown'
      setLiveTranscript('')
      if (code === 'aborted') {
        setListenState('idle')
        return
      }
      setListenState('error')
      setErrorMessage(formatRecognitionError(code))
    } finally {
      if (sessionRef.current === handle) sessionRef.current = null
    }
  }

  const move = (direction: 1 | -1) => {
    resetSentenceFeedback()
    setIndex((curr) => Math.min(sentences.length - 1, Math.max(0, curr + direction)))
  }

  if (completed) {
    return (
      <div className="result-page">
        <div className="result-stars" aria-hidden="true">★ ★ ★</div>
        <span className="eyebrow">句子跟读完成</span>
        <h2>{SENTENCES_PER_ROUND} / {SENTENCES_PER_ROUND}</h2>
        <p>太棒了，{SENTENCES_PER_ROUND} 个英语句子全部朗读准确通过！</p>
        {stampReward && (
          <div className={`stamp-reward ${stampReward.status}`}>
            <span className="stamp-avatar-frame result-frame">
              <img src={mediaAssetForStamp(stampReward.stampId)} alt="句子跟读印章" />
            </span>
            <span>
              <strong>
                {stampReward.status === 'claimed'
                  ? `获得第 ${stampReward.stampId} 号英语印章！`
                  : '本次未获得印章'}
              </strong>
              <small>
                {stampReward.status === 'claimed'
                  ? '已存入印章收集册'
                  : '今日英语印章名额已用完'}
              </small>
            </span>
          </div>
        )}
        <div className="result-actions">
          <button className="button primary" onClick={startNewRound}>
            <RotateCcw size={20} /> 再来一轮（换 7 句）
          </button>
          <button className="button secondary" onClick={onExit}>
            <ChevronLeft size={20} /> 返回英语跟我读
          </button>
          <a className="button secondary" href="/#/"><Home size={20} /> 回首页</a>
        </div>
      </div>
    )
  }

  return (
    <div className="word-learning">
      <div className="word-topline">
        <button className="icon-button bordered" onClick={() => { cancelRecording(); onExit() }} aria-label="返回英语跟我读">
          <ChevronLeft size={26} />
        </button>
        <div className="progress-track">
          <span style={{ width: `${((index + 1) / sentences.length) * 100}%` }} />
        </div>
        <span>{index + 1}/{sentences.length}</span>
      </div>

      <article className="word-card sentence-card">
        <div className="word-picture" role="img" aria-label={current.translation}>{current.emoji}</div>
        <div className="word-copy sentence-copy">
          <h2>{current.text}</h2>
          <p className="sentence-translation">{current.translation}</p>
          <button className="sound-button" onClick={playPronunciation}>
            <Volume2 size={28} /> 听一听发音
          </button>
        </div>
      </article>

      <section className="speaking-panel">
        {listenState === 'passed' || isCurrentPassed ? (
          <div className="pass-message sentence-pass">
            <Check size={32} />
            <div>
              <strong>
                朗读准确通过！{evaluation ? `（准确度 ${evaluation.accuracy}%）` : ''}
              </strong>
              {evaluation?.bestTranscript && (
                <small className="transcript-note">识别结果：{evaluation.bestTranscript}</small>
              )}
            </div>
          </div>
        ) : (
          <>
            {listenState === 'listening' && liveTranscript && (
              <div className="live-transcript-box" role="status">
                <span>正在听：</span>
                <strong>{liveTranscript}</strong>
              </div>
            )}
            {listenState === 'retry' && evaluation && (
              <div className="sentence-feedback retry" role="status">
                <X size={20} />
                <div>
                  <strong>还不够准确（准确度 {evaluation.accuracy}%），不准确不能通过哦，请再试一次</strong>
                  {evaluation.bestTranscript && (
                    <small className="transcript-note">识别结果：{evaluation.bestTranscript}</small>
                  )}
                </div>
              </div>
            )}
            {listenState === 'error' && errorMessage && (
              <div className="sentence-feedback retry" role="status">
                <X size={20} />
                <span>{errorMessage}</span>
              </div>
            )}
            <p>
              {listenState === 'listening'
                ? '正在录音识别中，请大声清晰地朗读上面的句子，读完会自动评测或点击「读完了」'
                : '先点击「听一听发音」，再点击下方按钮开启录音朗读'}
            </p>
            <div className="sentence-mic-actions">
              <button
                className={`mic-button ${listenState === 'listening' ? 'listening' : ''}`}
                disabled={listenState === 'listening'}
                onClick={() => void startListening()}
              >
                <Mic size={30} /> {listenState === 'listening' ? '正在录音...' : '开启录音朗读'}
              </button>
              {listenState === 'listening' && (
                <>
                  <button className="button primary" onClick={finishRecording}>
                    <Check size={18} /> 读完了
                  </button>
                  <button className="button secondary" onClick={cancelRecording}>
                    <Square size={18} /> 取消
                  </button>
                </>
              )}
            </div>
          </>
        )}
      </section>

      <div className="word-navigation">
        <button className="icon-button bordered" disabled={index === 0} onClick={() => move(-1)} aria-label="上一句">
          <ChevronLeft size={28} />
        </button>
        <button
          className="button primary"
          disabled={!isCurrentPassed || completing}
          onClick={() => (index === sentences.length - 1 ? void completeRound() : move(1))}
        >
          {index === sentences.length - 1 ? '完成本轮' : '下一句'} <ChevronRight size={22} />
        </button>
      </div>
    </div>
  )
}
