import { useEffect, useRef, useState } from 'react'
import { Award, Calculator, Gem, Grid3X3, Home, LockKeyhole, Mic2, Settings, Shirt } from 'lucide-react'
import { db } from '../services/db'
import { randomPngAsset } from '../assets/pngAssets'
import { getCandyBalance } from '../services/economy'

export default function HomePage() {
  const timer = useRef<number | undefined>(undefined)
  const [todayCount, setTodayCount] = useState(0)
  const [stars, setStars] = useState(0)
  const [averageScore, setAverageScore] = useState(0)
  const [stampCount, setStampCount] = useState(0)
  const [candyBalance, setCandyBalance] = useState(0)
  const [homeImage] = useState(randomPngAsset)
  const [gateOpen, setGateOpen] = useState(false)
  const [answer, setAnswer] = useState('')
  const [challenge] = useState(() => {
    const left = 20 + Math.floor(Math.random() * 40)
    const right = 10 + Math.floor(Math.random() * 30)
    return { left, right, expected: left + right }
  })

  useEffect(() => {
    const start = new Date()
    start.setHours(0, 0, 0, 0)
    void Promise.all([
      db.mathSessions.where('startedAt').aboveOrEqual(start.getTime()).filter((item) => item.status === 'completed').toArray(),
      db.wordProgress.filter((item) => item.masteredAt >= start.getTime()).count(),
      db.stampRecords.where('status').equals('claimed').count(),
      getCandyBalance()
    ]).then(([sessions, wordStars, collectedStamps, candies]) => {
      setTodayCount(sessions.length)
      setStars(wordStars)
      const totalScore = sessions.reduce((total, session) => total + (session.score ?? 0), 0)
      setAverageScore(sessions.length ? Math.round(totalScore / sessions.length) : 0)
      setStampCount(collectedStamps)
      setCandyBalance(candies)
    })
    return () => window.clearTimeout(timer.current)
  }, [])

  const startHold = () => {
    timer.current = window.setTimeout(() => setGateOpen(true), 3000)
  }
  const stopHold = () => window.clearTimeout(timer.current)
  const submitGate = () => {
    if (Number(answer) === challenge.expected) window.location.assign('/#/parent')
    else setAnswer('')
  }

  return (
    <div className="home-page">
      <header className="home-header">
        <div>
          <span className="eyebrow">今天也要闪闪发光</span>
          <h1>星芽学习乐园</h1>
        </div>
        <div className="home-actions">
          <a className="dollhouse-entry" href="/#/dollhouse" aria-label="进入星芽玩具屋" title="星芽玩具屋">
            <Home size={24} />
            <span>玩具屋</span>
          </a>
          <a className="dressup-entry" href="/#/dress-up" aria-label="进入公主变装" title="公主变装">
            <Shirt size={25} />
            <span><Gem size={14} fill="currentColor" /> {candyBalance}</span>
          </a>
          <button
            className="parent-entry"
            aria-label="长按进入家长区"
            title="家长设置"
            onClick={() => setGateOpen(true)}
            onPointerDown={startHold}
            onPointerUp={stopHold}
            onPointerLeave={stopHold}
            onContextMenu={(event) => event.preventDefault()}
          >
            <Settings size={26} />
          </button>
        </div>
      </header>

      <section className="today-strip" aria-label="今日学习进度">
        <div><strong>{todayCount}</strong><span>轮数学</span></div>
        <div className="strip-divider" />
        <div><strong>{stars}</strong><span>颗单词星</span></div>
        <div className="strip-divider" />
        <div><strong>{averageScore}</strong><span>数学均分</span></div>
        <div className="mascot-wrap"><img src={homeImage} alt="学习伙伴图片" /></div>
      </section>

      <section className="learning-paths">
        <a className="path-tile math-tile" href="/#/math">
          <span className="path-icon"><Calculator size={54} strokeWidth={2.4} /></span>
          <span><strong>数学大挑战</strong><small>加减 · 乘除 · 填空混合 · 应用题</small></span>
          <span className="go-chip">开始</span>
        </a>
        <a className="path-tile word-tile" href="/#/words">
          <span className="path-icon"><Mic2 size={54} strokeWidth={2.4} /></span>
          <span><strong>英语跟我读</strong><small>单词 · 拼读拼词 · 听力 · 句子 · 儿歌</small></span>
          <span className="go-chip">闯关</span>
        </a>
        <a className="path-tile sudoku-tile" href="/#/sudoku">
          <span className="path-icon"><Grid3X3 size={54} strokeWidth={2.2} /></span>
          <span><strong>数独挑战</strong><small>5、6、9 宫格任选</small></span>
          <span className="go-chip">解题</span>
        </a>
      </section>
      <a className="stamp-entry" href="/#/stamps">
        <span className="path-icon"><Award size={32} /></span>
        <span><strong>印章收集册</strong><small>看看今天收集了哪些新印章</small></span>
        <b>{stampCount} 枚</b>
      </a>

      {gateOpen && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="gate-title">
          <div className="modal">
            <LockKeyhole size={36} />
            <h2 id="gate-title">家长验证</h2>
            <p>{challenge.left} + {challenge.right} = ?</p>
            <input
              autoFocus
              inputMode="numeric"
              value={answer}
              onChange={(event) => setAnswer(event.target.value.replace(/\D/g, '').slice(0, 3))}
              onKeyDown={(event) => event.key === 'Enter' && submitGate()}
              aria-label="验证答案"
            />
            <div className="modal-actions">
              <button className="button secondary" onClick={() => setGateOpen(false)}>取消</button>
              <button className="button primary" onClick={submitGate}>进入</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
