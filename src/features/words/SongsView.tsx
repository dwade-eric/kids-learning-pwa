import { useEffect, useRef, useState } from 'react'
import { Check, ChevronLeft, Mic, Music, Square, Volume2, X } from 'lucide-react'
import { SONGS, type SongEntry } from '../../data/songs'
import {
  evaluateSentenceReading,
  recognitionSupported,
  recognizeSpeech,
  speakText,
  type SentenceEvaluation
} from '../../services/speech'

type ListenState = 'idle' | 'listening' | 'passed' | 'retry' | 'error'

interface SongsViewProps {
  soundEnabled: boolean
  onExit: () => void
}

export default function SongsView({ soundEnabled, onExit }: SongsViewProps) {
  const [selectedSong, setSelectedSong] = useState<SongEntry>()
  const [lineIndex, setLineIndex] = useState(0)
  const [passedLines, setPassedLines] = useState<Set<number>>(() => new Set())
  const [listenState, setListenState] = useState<ListenState>('idle')
  const [evaluation, setEvaluation] = useState<SentenceEvaluation>()
  const [errorMessage, setErrorMessage] = useState('')
  const abortRef = useRef<AbortController | null>(null)

  const supported = recognitionSupported()

  const stopAudioAndRecording = () => {
    abortRef.current?.abort()
    abortRef.current = null
    if ('speechSynthesis' in window) window.speechSynthesis.cancel()
  }

  useEffect(() => () => stopAudioAndRecording(), [])

  const resetFeedback = () => {
    abortRef.current?.abort()
    abortRef.current = null
    setListenState('idle')
    setEvaluation(undefined)
    setErrorMessage('')
  }

  const openSong = (song: SongEntry) => {
    stopAudioAndRecording()
    setSelectedSong(song)
    setLineIndex(0)
    setPassedLines(new Set())
    resetFeedback()
  }

  const closeSong = () => {
    stopAudioAndRecording()
    setSelectedSong(undefined)
    resetFeedback()
  }

  const selectLine = (idx: number) => {
    resetFeedback()
    setLineIndex(idx)
  }

  const playLine = (text: string) => {
    speakText(text, soundEnabled, 0.8)
  }

  const playFullSong = (song: SongEntry) => {
    speakText(song.lines.map((line) => line.text).join(' '), soundEnabled, 0.8)
  }

  const startListening = async () => {
    if (!selectedSong || listenState === 'listening') return
    const currentLine = selectedSong.lines[lineIndex]
    if (!currentLine) return

    if (!supported) {
      setListenState('error')
      setErrorMessage('当前浏览器不支持录音识别，请使用 Chrome 或 Safari 打开')
      return
    }

    stopAudioAndRecording()
    const controller = new AbortController()
    abortRef.current = controller
    setListenState('listening')
    setEvaluation(undefined)
    setErrorMessage('')

    try {
      const transcripts = await recognizeSpeech(controller.signal)
      if (controller.signal.aborted) return
      const result = evaluateSentenceReading(currentLine.text, transcripts)
      setEvaluation(result)
      if (result.passed) {
        setPassedLines((prev) => new Set(prev).add(lineIndex))
        setListenState('passed')
      } else {
        setListenState('retry')
      }
    } catch (error) {
      if (controller.signal.aborted) {
        setListenState('idle')
        return
      }
      const code = error instanceof Error ? error.message : 'unknown'
      if (code === 'aborted') {
        setListenState('idle')
        return
      }
      setListenState('error')
      if (code === 'not-allowed' || code === 'service-not-allowed') {
        setErrorMessage('请允许浏览器使用麦克风权限后再开始跟读')
      } else if (code === 'no-speech') {
        setErrorMessage('没有听到声音，请靠近麦克风大声朗读')
      } else if (code === 'network') {
        setErrorMessage('语音识别需要联网，请检查网络后重试')
      } else if (code === 'unsupported') {
        setErrorMessage('当前浏览器不支持录音识别，请使用 Chrome 或 Safari 打开')
      } else {
        setErrorMessage('录音识别失败，请再试一次')
      }
    } finally {
      if (abortRef.current === controller) abortRef.current = null
    }
  }

  if (!selectedSong) {
    return (
      <div className="words-page">
        <header className="section-heading">
          <div className="words-level-header">
            <button className="icon-button bordered" onClick={onExit} aria-label="返回模式选择">
              <ChevronLeft size={26} />
            </button>
            <div>
              <span className="eyebrow">歌曲跟读</span>
              <h2>选择一首喜欢的英文儿歌</h2>
            </div>
          </div>
          <div className="star-count"><Music size={21} /> 共 {SONGS.length} 首 · 全部解锁</div>
        </header>
        <div className="song-grid">
          {SONGS.map((song, idx) => (
            <button className="song-card" key={song.id} onClick={() => openSong(song)}>
              <span className="song-card-emoji" aria-hidden="true">{song.emoji}</span>
              <div className="song-card-body">
                <span className="song-card-index">第 {idx + 1} 首</span>
                <strong>{song.title}</strong>
                <small>{song.chineseTitle} · {song.lines.length} 句</small>
              </div>
            </button>
          ))}
        </div>
      </div>
    )
  }

  const currentLine = selectedSong.lines[lineIndex]
  const allPassed = passedLines.size === selectedSong.lines.length

  return (
    <div className="word-learning song-practice">
      <div className="song-header-bar">
        <button className="icon-button bordered" onClick={closeSong} aria-label="返回歌曲列表">
          <ChevronLeft size={26} />
        </button>
        <div className="song-header-title">
          <span className="song-title-emoji" aria-hidden="true">{selectedSong.emoji}</span>
          <div>
            <h2>{selectedSong.title}</h2>
            <small>{selectedSong.chineseTitle}（已通过 {passedLines.size}/{selectedSong.lines.length} 句）</small>
          </div>
        </div>
        <button className="sound-button" onClick={() => playFullSong(selectedSong)}>
          <Volume2 size={22} /> 整首听
        </button>
      </div>

      {allPassed && (
        <div className="song-complete-banner" role="status">
          <Check size={24} />
          <span>太棒了！《{selectedSong.chineseTitle}》全部跟读完成！</span>
          <button className="button compact secondary" onClick={closeSong}>换一首歌</button>
        </div>
      )}

      <div className="song-lines">
        {selectedSong.lines.map((line, idx) => {
          const active = idx === lineIndex
          const passed = passedLines.has(idx)
          return (
            <div
              key={`${selectedSong.id}-${idx}`}
              className={`song-line-item ${active ? 'active' : ''} ${passed ? 'passed' : ''}`}
              onClick={() => selectLine(idx)}
              role="button"
              tabIndex={0}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  selectLine(idx)
                }
              }}
            >
              <span className="song-line-num">{passed ? <Check size={18} /> : idx + 1}</span>
              <div className="song-line-text">
                <strong>{line.text}</strong>
                <small>{line.translation}</small>
              </div>
              <button
                className="icon-button bordered"
                aria-label={`听第 ${idx + 1} 句发音`}
                onClick={(event) => {
                  event.stopPropagation()
                  selectLine(idx)
                  playLine(line.text)
                }}
              >
                <Volume2 size={20} />
              </button>
            </div>
          )
        })}
      </div>

      <section className="speaking-panel song-speaking-panel">
        <div className="song-active-prompt">
          <span className="eyebrow">当前跟读 · 第 {lineIndex + 1} 句</span>
          <strong>{currentLine.text}</strong>
        </div>

        {listenState === 'passed' && evaluation && (
          <div className="pass-message sentence-pass">
            <Check size={26} />
            <div>
              <strong>这句读得真准！（准确度 {evaluation.accuracy}%）</strong>
              {evaluation.bestTranscript && (
                <small className="transcript-note">识别结果：{evaluation.bestTranscript}</small>
              )}
            </div>
          </div>
        )}

        {listenState === 'retry' && evaluation && (
          <div className="sentence-feedback retry" role="status">
            <X size={20} />
            <div>
              <strong>还不够准确（准确度 {evaluation.accuracy}%），再听一遍跟读试试吧</strong>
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

        <div className="sentence-mic-actions">
          <button className="sound-button" onClick={() => playLine(currentLine.text)}>
            <Volume2 size={24} /> 听这句
          </button>
          <button
            className={`mic-button ${listenState === 'listening' ? 'listening' : ''}`}
            disabled={listenState === 'listening'}
            onClick={() => void startListening()}
          >
            <Mic size={26} /> {listenState === 'listening' ? '正在录音...' : '开启录音跟读'}
          </button>
          {listenState === 'listening' && (
            <button className="button secondary" onClick={resetFeedback}>
              <Square size={18} /> 取消
            </button>
          )}
          {lineIndex < selectedSong.lines.length - 1 && passedLines.has(lineIndex) && (
            <button className="button primary" onClick={() => selectLine(lineIndex + 1)}>
              下一句
            </button>
          )}
        </div>
      </section>
    </div>
  )
}
