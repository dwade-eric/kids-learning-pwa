import { useEffect, useRef, useState } from 'react'
import { Check, ChevronLeft, ChevronRight, Home, RotateCcw, Search, Volume2 } from 'lucide-react'
import { LISTENING_ROUND_SIZE, pickListeningRound, type ListeningQuestion } from '../../data/listening'
import { LISTENING_ENGLISH_RATE, LISTENING_SLOW_RATE, speakText } from '../../services/speech'
import { grantCandy } from '../../services/economy'
import { claimStamp } from '../../services/stamps'
import { mediaAssetForStamp } from '../../assets/mediaAssets'
import type { StampReward } from '../../types'

interface ListeningDetectiveViewProps {
  soundEnabled: boolean
  onExit: () => void
}

export default function ListeningDetectiveView({ soundEnabled, onExit }: ListeningDetectiveViewProps) {
  const [roundId, setRoundId] = useState(() => crypto.randomUUID())
  const [questions, setQuestions] = useState<ListeningQuestion[]>(() => pickListeningRound())
  const [index, setIndex] = useState(0)
  const [hadMistake, setHadMistake] = useState(false)
  const [perfectCount, setPerfectCount] = useState(0)
  const [candiesEarned, setCandiesEarned] = useState(0)
  const [status, setStatus] = useState<'playing' | 'solved' | 'completed'>('playing')
  const [feedback, setFeedback] = useState('')
  const [shake, setShake] = useState(false)
  const [stampReward, setStampReward] = useState<StampReward>()
  const mounted = useRef(true)

  const current = questions[index]

  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      if ('speechSynthesis' in window) window.speechSynthesis.cancel()
    }
  }, [])

  useEffect(() => {
    if (status === 'playing' && current) {
      speakText(current.audioText, soundEnabled, LISTENING_ENGLISH_RATE)
    }
  }, [status, index, current, soundEnabled])

  const startNewRound = () => {
    setRoundId(crypto.randomUUID())
    setQuestions(pickListeningRound())
    setIndex(0)
    setHadMistake(false)
    setPerfectCount(0)
    setCandiesEarned(0)
    setStatus('playing')
    setFeedback('')
    setStampReward(undefined)
  }

  const pickOption = async (optionId: string) => {
    if (!current || status !== 'playing') return
    if (optionId !== current.answerId) {
      setHadMistake(true)
      setShake(true)
      setFeedback('线索不对哦，点击「慢速再听」仔细抓关键词吧！')
      window.setTimeout(() => setShake(false), 450)
      return
    }

    setStatus('solved')
    const firstTry = !hadMistake
    const nextPerfect = perfectCount + (firstTry ? 1 : 0)
    setPerfectCount(nextPerfect)

    let added = 0
    if (firstTry) {
      const res = await grantCandy(`english-listening:${roundId}:${index}`, 'english-word', `${current.id}:${index}`, 1)
      added = res.transaction.amount
      if (added > 0) setCandiesEarned((c) => c + added)
    }

    setFeedback(
      firstTry
        ? added > 0
          ? '破案成功！糖果 +1，看看刚才听到的原句吧！'
          : '破案成功！听得非常准确！'
        : '找到正确线索啦！下次一次听对就能拿糖果哦'
    )
  }

  const goNext = async () => {
    const nextIdx = index + 1
    if (nextIdx >= questions.length) {
      const stamp = await claimStamp('english', `listening:${roundId}`, perfectCount === questions.length)
      if (!mounted.current) return
      setStampReward(stamp)
      setStatus('completed')
    } else {
      setIndex(nextIdx)
      setHadMistake(false)
      setFeedback('')
      setStatus('playing')
    }
  }

  if (status === 'completed') {
    const allPerfect = perfectCount === questions.length
    return (
      <div className="result-page">
        <div className="result-stars" aria-hidden="true">{allPerfect ? '★ ★ ★' : '★ ★'}</div>
        <span className="eyebrow">听力小侦探 · 结案</span>
        <h2>{perfectCount} / {LISTENING_ROUND_SIZE}</h2>
        <p>一次听对 {perfectCount} 条线索，本轮共获得 {candiesEarned} 颗糖果！</p>
        {stampReward && (
          <div className={`stamp-reward ${stampReward.status}`}>
            <span className="stamp-avatar-frame result-frame">
              <img src={mediaAssetForStamp(stampReward.stampId)} alt="听力侦探印章" />
            </span>
            <span>
              <strong>{stampReward.status === 'claimed' ? '获得英语印章！' : '本次未获得印章'}</strong>
              <small>
                {stampReward.status === 'claimed'
                  ? '已存入印章收集册'
                  : stampReward.reason === 'NOT_PERFECT'
                    ? '全部一次听对才能领取印章哦'
                    : '今日英语印章名额已用完'}
              </small>
            </span>
          </div>
        )}
        <div className="result-actions">
          <button className="button primary" onClick={startNewRound}>
            <RotateCcw size={20} /> 再查一案（换 8 题）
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
        <button className="icon-button bordered" onClick={onExit} aria-label="返回英语跟我读">
          <ChevronLeft size={26} />
        </button>
        <div className="progress-track">
          <span style={{ width: `${((index + (status === 'solved' ? 1 : 0)) / questions.length) * 100}%` }} />
        </div>
        <span>{index + 1}/{questions.length}</span>
      </div>

      <article className={`detective-card ${shake ? 'shake' : ''}`}>
        <div className="detective-head">
          <span className="detective-badge"><Search size={18} /> 听力小侦探 · 纯听力挑战</span>
          <p className="detective-subtitle">
            {status === 'playing'
              ? '先不显示字幕哦！仔细听英文，选出和语音一致的画面'
              : '破案揭晓！核对一下刚才听到的英文原句：'}
          </p>
          <div className="detective-audio-btns">
            <button
              className="button primary"
              onClick={() => speakText(current.audioText, soundEnabled, LISTENING_ENGLISH_RATE)}
            >
              <Volume2 size={22} /> 播放线索
            </button>
            <button
              className="button secondary"
              onClick={() => speakText(current.audioText, soundEnabled, LISTENING_SLOW_RATE)}
            >
              🐢 超慢速播放
            </button>
          </div>
        </div>

        {status === 'solved' && (
          <div className="detective-reveal">
            <strong>{current.audioText}</strong>
            <small>{current.translation}</small>
          </div>
        )}

        <div className="detective-options">
          {current.options.map((option) => {
            const isCorrect = status === 'solved' && option.id === current.answerId
            return (
              <button
                key={option.id}
                type="button"
                className={`detective-option-card ${isCorrect ? 'correct' : ''}`}
                disabled={status !== 'playing'}
                onClick={() => void pickOption(option.id)}
              >
                <span className="detective-option-visual">{option.visual}</span>
                {status === 'solved' && <small>{option.caption}</small>}
              </button>
            )
          })}
        </div>
      </article>

      <div className={`workshop-feedback ${status === 'solved' ? 'success' : feedback ? 'retry' : ''}`} role="status">
        {status === 'solved' && <Check size={20} />}
        <span>{feedback || '点击「播放线索」听一听，然后选择对应的画面！'}</span>
      </div>

      {status === 'solved' && (
        <div className="detective-next-row">
          <button className="button primary large" onClick={() => void goNext()}>
            {index === questions.length - 1 ? '查看结案报告' : '下一条线索'} <ChevronRight size={22} />
          </button>
        </div>
      )}
    </div>
  )
}
