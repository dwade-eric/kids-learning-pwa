import { useEffect, useRef, useState } from 'react'
import { Check, Home, Play, X } from 'lucide-react'
import NumberPad from '../../components/NumberPad'
import { getMathSettings } from '../../services/db'
import type { MathMode, MathSession, StampReward } from '../../types'
import { mediaAssetForStamp, randomMediaAsset } from '../../assets/mediaAssets'
import {
  getMathSessionStats,
  resumeMathSession,
  startMathSession,
  submitMathAnswer
} from './sessionService'

type Feedback = {
  correct: boolean
  expected: number
  nextSession: MathSession
  imagePath: string
  candyEarned: number
} | null

export default function MathPage() {
  const [session, setSession] = useState<MathSession>()
  const [resumable, setResumable] = useState<MathSession>()
  const [answer, setAnswer] = useState('')
  const [feedback, setFeedback] = useState<Feedback>(null)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [loadError, setLoadError] = useState('')
  const [totalDurationMs, setTotalDurationMs] = useState(0)
  const [stampReward, setStampReward] = useState<StampReward>()
  const questionStartedAt = useRef(Date.now())
  const messageTimer = useRef<number | undefined>(undefined)
  const feedbackTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    void loadResumableSession()
    return () => {
      window.clearTimeout(messageTimer.current)
      window.clearTimeout(feedbackTimer.current)
    }
  }, [])

  useEffect(() => {
    window.clearTimeout(feedbackTimer.current)
    if (feedback?.correct) {
      feedbackTimer.current = window.setTimeout(dismissFeedback, 1500)
    }
    return () => window.clearTimeout(feedbackTimer.current)
  }, [feedback])

  const loadResumableSession = async () => {
    setLoading(true)
    setLoadError('')
    try {
      setResumable(await resumeMathSession())
    } catch {
      setLoadError('学习记录暂时打不开，请重试')
    } finally {
      setLoading(false)
    }
  }

  const start = async (mode: MathMode = 'add-sub') => {
    setLoading(true)
    setLoadError('')
    try {
      const settings = await getMathSettings()
      const created = await startMathSession(settings, mode)
      questionStartedAt.current = Date.now()
      setSession(created)
      setResumable(undefined)
    } catch {
      setLoadError('题目准备失败了，请再试一次')
    } finally {
      setLoading(false)
    }
  }

  const resume = () => {
    questionStartedAt.current = Date.now()
    setSession(resumable)
    setResumable(undefined)
  }

  const submit = async () => {
    if (!session || feedback || submitting) return
    if (answer === '') {
      setMessage('先填答案哦')
      window.clearTimeout(messageTimer.current)
      messageTimer.current = window.setTimeout(() => setMessage(''), 1300)
      return
    }
    const value = Number(answer)
    if (value > 100) {
      setMessage('答案要在 0 到 100 之间')
      window.clearTimeout(messageTimer.current)
      messageTimer.current = window.setTimeout(() => setMessage(''), 1600)
      return
    }
    setSubmitting(true)
    setMessage('')
    try {
      const result = await submitMathAnswer(session, value, questionStartedAt.current)
      setAnswer('')
      if (result.stampReward) {
        setStampReward(result.stampReward)
      }
      setFeedback({
        correct: result.answer.correct,
        expected: result.answer.expected,
        nextSession: result.session,
        imagePath: randomMediaAsset()
        ,
        candyEarned: result.candyReward?.amount ?? 0
      })
      if (result.session.status === 'completed') {
        const stats = await getMathSessionStats(result.session.id)
        setTotalDurationMs(stats.totalDurationMs)
      }
    } catch {
      setMessage('答案没有保存成功，请再试一次')
    } finally {
      setSubmitting(false)
    }
  }

  function dismissFeedback() {
    if (!feedback) return
    window.clearTimeout(feedbackTimer.current)
    setSession(feedback.nextSession)
    setFeedback(null)
    questionStartedAt.current = Date.now()
  }

  if (loading) return <div className="center-page">正在准备题目...</div>

  if (loadError && !session) {
    return (
      <div className="start-page">
        <h2>暂时停一下</h2>
        <p>{loadError}</p>
        <button className="button primary" onClick={() => void loadResumableSession()}>重新加载</button>
      </div>
    )
  }

  if (!session) {
    const resumableModeLabel = resumable?.mode === 'mul-div' ? '1-9 乘除法' : '加减法'
    return (
      <div className="start-page math-start-page">
        <h2>数学大挑战</h2>
        <p>选择想要挑战的题型，全部答对可以获得徽章！</p>
        {resumable && (
          <button className="math-resume-button" onClick={resume}>
            <Play size={20} /> 继续上次{resumableModeLabel}（第 {resumable.currentIndex + 1} / {resumable.questions.length} 题）
          </button>
        )}
        <div className="math-mode-grid">
          <div className="math-mode-card">
            <div className="start-visual">12 <span>+</span> 8</div>
            <h3>100 以内加减法</h3>
            <p>每轮 20 道题，全部答对获得徽章</p>
            <button className="button primary large" onClick={() => void start('add-sub')}>
              <Play size={22} /> 开始加减挑战
            </button>
          </div>
          <div className="math-mode-card mul-div">
            <div className="start-visual mul-div">7 <span>×</span> 8</div>
            <h3>1-9 乘除法</h3>
            <p>每轮 12 道题，全部答对获得徽章</p>
            <button className="button primary large" onClick={() => void start('mul-div')}>
              <Play size={22} /> 开始乘除挑战
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (session.status === 'completed') {
    const score = session.score ?? 0
    const accuracy = Math.round(session.correctCount / session.questions.length * 100)
    const durationSeconds = Math.max(1, Math.round(totalDurationMs / 1000))
    return (
      <div className="result-page">
        <div className="result-stars" aria-hidden="true">{score >= 80 ? '★ ★ ★' : score >= 60 ? '★ ★' : '★'}</div>
        <span className="eyebrow">挑战完成</span>
        <h2>{score} 分</h2>
        <p>{score >= 95 ? '太棒了，每一步都很认真！' : score >= 80 ? '做得很好，继续保持！' : '完成就是进步，再试一次吧！'}</p>
        {stampReward && (
          <div className={`stamp-reward ${stampReward.status}`}>
            <span className="stamp-avatar-frame result-frame">
              <img src={mediaAssetForStamp(stampReward.stampId)} alt="本次数学印章" />
            </span>
            <span>
              <strong>{stampReward.status === 'claimed' ? '印章领取成功' : '本次印章领取失败'}</strong>
              <small>
                {stampReward.status === 'claimed'
                  ? '已加入印章收集册'
                  : stampReward.reason === 'NOT_PERFECT'
                    ? '数学满分才能领取印章'
                    : '今日数学印章名额已用完'}
              </small>
            </span>
          </div>
        )}
        <div className="result-stat">
          <span><strong>{session.correctCount}</strong>答对</span>
          <span><strong>{session.questions.length - session.correctCount}</strong>答错</span>
          <span><strong>{accuracy}%</strong>正确率</span>
          <span><strong>{durationSeconds} 秒</strong>总用时</span>
        </div>
        <div className="result-actions">
          <button className="button primary" onClick={() => {
            const mode = session.mode ?? 'add-sub'
            setStampReward(undefined)
            setSession(undefined)
            void start(mode)
          }}>再来一轮</button>
          <button className="button secondary" onClick={() => {
            setStampReward(undefined)
            setSession(undefined)
          }}>切换题型</button>
          <a className="button secondary" href="/#/"><Home size={21} /> 回首页</a>
        </div>
      </div>
    )
  }

  const question = session.questions[session.currentIndex]
  if (!question) {
    return (
      <div className="start-page">
        <h2>题目状态异常</h2>
        <p>本轮记录已经保留，请返回首页后重新进入。</p>
        <a className="button primary" href="/#/">返回首页</a>
      </div>
    )
  }
  const progress = (session.currentIndex / session.questions.length) * 100
  return (
    <div className="math-session">
      <div className="session-progress">
        <span>第 {session.currentIndex + 1} 题</span>
        <div className="progress-track"><span style={{ width: `${progress}%` }} /></div>
        <span>{session.currentIndex}/{session.questions.length}</span>
      </div>
      <div className="math-layout">
        <section className={`question-panel ${message ? 'shake' : ''}`}>
          <span className="question-label">算一算</span>
          <div className="equation">
            <span>{question.left}</span>
            <span className="operator">{question.operator}</span>
            <span>{question.right}</span>
            <span className="equals">=</span>
            <output className={answer ? 'has-answer' : ''}>{answer || '?'}</output>
          </div>
          <div className="helper-message" role="status">{message}</div>
        </section>
        <NumberPad
          disabled={Boolean(feedback) || submitting}
          onDigit={(digit) => setAnswer((current) => current.length < 3 ? `${current}${digit}` : current)}
          onBackspace={() => setAnswer((current) => current.slice(0, -1))}
          onClear={() => setAnswer('')}
          onSubmit={submit}
        />
      </div>
      {feedback && (
        <div
          className="answer-feedback-backdrop"
          role="presentation"
          onClick={feedback.correct ? undefined : dismissFeedback}
        >
          <div
            className={`answer-feedback-modal ${feedback.correct ? 'is-correct' : 'is-wrong'}`}
            role="alertdialog"
            aria-modal="true"
            aria-label={feedback.correct ? '回答正确' : '回答错误'}
            onClick={(event) => event.stopPropagation()}
          >
            <img className="feedback-image" src={feedback.imagePath} alt="本次答题奖励图片" />
            <span className={feedback.correct ? 'feedback-icon correct' : 'feedback-icon retry'}>
              {feedback.correct ? <Check size={42} /> : <X size={42} />}
            </span>
            <h2>{feedback.correct ? '答对啦！' : '差一点点'}</h2>
            {feedback.correct ? (
              <>
                <p>真棒，糖果 +{feedback.candyEarned}，马上进入下一题</p>
                <span className="feedback-countdown" aria-hidden="true" />
              </>
            ) : (
              <>
                <p>正确答案是 <strong>{feedback.expected}</strong></p>
                <button className="button primary" onClick={dismissFeedback}>知道了</button>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
