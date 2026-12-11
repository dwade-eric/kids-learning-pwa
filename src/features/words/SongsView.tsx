import { useEffect, useRef, useState } from 'react'
import { Check, ChevronLeft, Mic, Music, Play, Square, Volume2, X } from 'lucide-react'
import { SONGS, type SongEntry } from '../../data/songs'
import {
  evaluateSentenceReading,
  formatRecognitionError,
  recognitionSupported,
  speakText,
  startSpeechRecognitionSession,
  type SentenceEvaluation,
  type SpeechSessionHandle
} from '../../services/speech'
import { playFullSong, playSongLine, stopSongPlayback } from '../../services/songPlayer'

type ListenState = 'idle' | 'listening' | 'passed' | 'retry' | 'error'

interface SongsViewProps {
  soundEnabled: boolean
  onExit: () => void
}

export default function SongsView({ soundEnabled, onExit }: SongsViewProps) {
  const [selectedSong, setSelectedSong] = useState<SongEntry>()
  const [lineIndex, setLineIndex] = useState(0)
  const [passedLines, setPassedLines] = useState<Set<number>>(() => new Set())
  const [playingMode, setPlayingMode] = useState<'none' | 'song' | 'bgm' | 'line'>('none')
  const [activeWordIndex, setActiveWordIndex] = useState(-1)
  const [listenState, setListenState] = useState<ListenState>('idle')
  const [liveTranscript, setLiveTranscript] = useState('')
  const [evaluation, setEvaluation] = useState<SentenceEvaluation>()
  const [errorMessage, setErrorMessage] = useState('')
  const sessionRef = useRef<SpeechSessionHandle | null>(null)

  const supported = recognitionSupported()

  const stopAll = () => {
    sessionRef.current?.cancel()
    sessionRef.current = null
    stopSongPlayback()
    setPlayingMode('none')
    setActiveWordIndex(-1)
  }

  useEffect(() => () => stopAll(), [])

  const resetFeedback = () => {
    sessionRef.current?.cancel()
    sessionRef.current = null
    setListenState('idle')
    setLiveTranscript('')
    setEvaluation(undefined)
    setErrorMessage('')
  }

  const openSong = (song: SongEntry) => {
    stopAll()
    setSelectedSong(song)
    setLineIndex(0)
    setPassedLines(new Set())
    resetFeedback()
  }

  const closeSong = () => {
    stopAll()
    setSelectedSong(undefined)
    resetFeedback()
  }

  const selectLine = (idx: number) => {
    stopSongPlayback()
    setPlayingMode('none')
    resetFeedback()
    setLineIndex(idx)
  }

  const handlePlayLine = (song: SongEntry, idx: number, withVoice = true) => {
    resetFeedback()
    setLineIndex(idx)
    setActiveWordIndex(0)
    setPlayingMode('line')
    playSongLine(song, idx, {
      withVoice,
      soundEnabled,
      onWordChange: (wIdx) => setActiveWordIndex(wIdx),
      onEnd: () => {
        setPlayingMode('none')
        setActiveWordIndex(-1)
      }
    })
  }

  const handlePlayFullSong = (song: SongEntry, withVoice: boolean) => {
    resetFeedback()
    setActiveWordIndex(0)
    setPlayingMode(withVoice ? 'song' : 'bgm')
    playFullSong(song, {
      withVoice,
      soundEnabled,
      onLineChange: (idx) => setLineIndex(idx),
      onWordChange: (wIdx) => setActiveWordIndex(wIdx),
      onEnd: () => {
        setPlayingMode('none')
        setActiveWordIndex(-1)
      }
    })
  }

  const handleStopMusic = () => {
    stopSongPlayback()
    setPlayingMode('none')
    setActiveWordIndex(-1)
  }

  const startListening = async () => {
    if (!selectedSong || listenState === 'listening') return
    const currentLine = selectedSong.lines[lineIndex]
    if (!currentLine) return

    if (!supported) {
      setListenState('error')
      setErrorMessage(formatRecognitionError('unsupported'))
      return
    }

    stopAll()
    const handle = startSpeechRecognitionSession({
      expectedText: currentLine.text,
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
      const result = evaluateSentenceReading(currentLine.text, transcripts)
      setEvaluation(result)
      setLiveTranscript('')
      if (result.passed) {
        setPassedLines((prev) => new Set(prev).add(lineIndex))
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
        <div className="song-play-controls">
          {playingMode !== 'none' ? (
            <button className="button compact danger" onClick={handleStopMusic}>
              <Square size={18} /> 停止播放
            </button>
          ) : (
            <>
              <button className="sound-button compact-sound" onClick={() => handlePlayFullSong(selectedSong, true)}>
                <Play size={19} /> 旋律跟唱
              </button>
              <button className="button compact secondary" onClick={() => handlePlayFullSong(selectedSong, false)}>
                <Music size={18} /> 纯音乐伴奏
              </button>
            </>
          )}
        </div>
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
          const singingNow = active && playingMode !== 'none'
          return (
            <div
              key={`${selectedSong.id}-${idx}`}
              className={`song-line-item ${active ? 'active' : ''} ${passed ? 'passed' : ''} ${singingNow ? 'singing' : ''}`}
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
              <span className="song-line-num">
                {singingNow ? '🎵' : passed ? <Check size={18} /> : idx + 1}
              </span>
              <div className="song-line-text">
                <strong>
                  {singingNow
                    ? line.text.split(/\s+/).map((word, wIdx) => (
                        <span
                          key={wIdx}
                          style={{
                            color: wIdx === activeWordIndex ? '#d9487f' : undefined,
                            background: wIdx === activeWordIndex ? '#fff0f6' : undefined,
                            borderRadius: 4,
                            padding: wIdx === activeWordIndex ? '0 3px' : undefined,
                            marginRight: 5
                          }}
                        >
                          {word}
                        </span>
                      ))
                    : line.text}
                </strong>
                <small>{line.translation}</small>
              </div>
              <button
                className="icon-button bordered"
                aria-label={`播放第 ${idx + 1} 句旋律和发音`}
                onClick={(event) => {
                  event.stopPropagation()
                  handlePlayLine(selectedSong, idx, true)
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

        {listenState === 'listening' && liveTranscript && (
          <div className="live-transcript-box" role="status">
            <span>正在听：</span>
            <strong>{liveTranscript}</strong>
          </div>
        )}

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
              <strong>还不够准确（准确度 {evaluation.accuracy}%），再听一遍旋律跟唱试试吧</strong>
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
          <button className="sound-button" onClick={() => handlePlayLine(selectedSong, lineIndex, true)}>
            <Music size={22} /> 旋律演唱这句
          </button>
          <button
            className="button secondary"
            onClick={() => {
              stopSongPlayback()
              setPlayingMode('none')
              setActiveWordIndex(-1)
              speakText(currentLine.text, soundEnabled)
            }}
          >
            <Volume2 size={20} /> 慢速读歌词
          </button>
          <button
            className={`mic-button ${listenState === 'listening' ? 'listening' : ''}`}
            disabled={listenState === 'listening'}
            onClick={() => void startListening()}
          >
            <Mic size={26} /> {listenState === 'listening' ? '正在录音...' : '开启录音跟读'}
          </button>
          {listenState === 'listening' && (
            <>
              <button className="button primary" onClick={() => sessionRef.current?.finish()}>
                <Check size={18} /> 读完了
              </button>
              <button className="button secondary" onClick={resetFeedback}>
                <Square size={18} /> 取消
              </button>
            </>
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
