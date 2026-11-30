import { useEffect, useRef, useState } from 'react'
import { Candy, Download, Gift, History, Settings2, Trash2 } from 'lucide-react'
import { clearAllLocalData, clearLearningData, db, exportLearningData, getAppSettings, getMathSettings, saveSetting } from '../../services/db'
import { getCandyBalance, grantCandyFromParent } from '../../services/economy'
import type { AppSettings, MathAnswer, MathSession, MathSettings } from '../../types'

type Tab = 'history' | 'settings' | 'candy'
type ClearScope = 'learning' | 'all'
const CANDY_PRESETS = [50, 100, 500, 1_000]

export default function ParentPage() {
  const [tab, setTab] = useState<Tab>('history')
  const [sessions, setSessions] = useState<MathSession[]>([])
  const [mathSettings, setMathSettings] = useState<MathSettings>()
  const [appSettings, setAppSettings] = useState<AppSettings>()
  const [confirmClear, setConfirmClear] = useState<ClearScope>()
  const [answersBySession, setAnswersBySession] = useState<Record<string, MathAnswer[]>>({})
  const [expandedSessionId, setExpandedSessionId] = useState<string>()
  const [candyBalance, setCandyBalance] = useState(0)
  const [candyAmount, setCandyAmount] = useState('100')
  const [candyMessage, setCandyMessage] = useState('')
  const [grantingCandy, setGrantingCandy] = useState(false)
  const candyGrantInFlight = useRef(false)

  useEffect(() => {
    void Promise.all([
      db.mathSessions.orderBy('startedAt').reverse().toArray().then(setSessions),
      getMathSettings().then(setMathSettings),
      getAppSettings().then(setAppSettings),
      db.mathAnswers.toArray(),
      getCandyBalance()
    ]).then(([, , , answers, balance]) => {
      setAnswersBySession(answers.reduce<Record<string, MathAnswer[]>>((groups, answer) => {
        groups[answer.sessionId] = [...(groups[answer.sessionId] ?? []), answer]
        return groups
      }, {}))
      setCandyBalance(balance)
    })
  }, [])

  const updateMath = async (patch: Partial<MathSettings>) => {
    if (!mathSettings) return
    let next = { ...mathSettings, ...patch }
    if (!next.additionEnabled && !next.subtractionEnabled) {
      next = { ...next, additionEnabled: true }
    }
    setMathSettings(next)
    await saveSetting('math', next)
  }

  const updateApp = async (patch: Partial<AppSettings>) => {
    if (!appSettings) return
    const next = { ...appSettings, ...patch }
    setAppSettings(next)
    document.documentElement.classList.toggle('reduce-motion', next.reducedMotion)
    await saveSetting('app', next)
  }

  const download = async () => {
    const data = await exportLearningData()
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }))
    const anchor = document.createElement('a')
    anchor.href = url
    anchor.download = `kids-learning-${new Date().toISOString().slice(0, 10)}.json`
    anchor.click()
    URL.revokeObjectURL(url)
  }

  const clear = async () => {
    const scope = confirmClear
    if (!scope) return
    if (scope === 'all') {
      await clearAllLocalData()
      const [nextMathSettings, nextAppSettings] = await Promise.all([getMathSettings(), getAppSettings()])
      setMathSettings(nextMathSettings)
      setAppSettings(nextAppSettings)
      setCandyBalance(0)
      setCandyMessage('')
      document.documentElement.classList.remove('reduce-motion')
    } else {
      await clearLearningData()
    }
    setSessions([])
    setAnswersBySession({})
    setExpandedSessionId(undefined)
    setConfirmClear(undefined)
  }

  const grantShopCandy = async () => {
    const amount = Number(candyAmount)
    if (!Number.isSafeInteger(amount) || amount <= 0 || candyGrantInFlight.current) {
      setCandyMessage('请输入大于 0 的整数')
      return
    }
    candyGrantInFlight.current = true
    setGrantingCandy(true)
    setCandyMessage('')
    try {
      const transaction = await grantCandyFromParent(amount)
      setCandyBalance(transaction.balanceAfter)
      setCandyMessage(`已发放 ${amount} 颗糖果`)
    } catch {
      setCandyMessage('发放失败，请重试')
    } finally {
      candyGrantInFlight.current = false
      setGrantingCandy(false)
    }
  }

  return (
    <div className="parent-page">
      <header className="section-heading">
        <div><span className="eyebrow">仅供家长操作</span><h2>家长中心</h2></div>
      </header>
      <div className="tabs">
        <button className={tab === 'history' ? 'active' : ''} onClick={() => setTab('history')}>
          <History size={20} /> 学习记录
        </button>
        <button className={tab === 'settings' ? 'active' : ''} onClick={() => setTab('settings')}>
          <Settings2 size={20} /> 学习设置
        </button>
        <button className={tab === 'candy' ? 'active' : ''} onClick={() => setTab('candy')}>
          <Candy size={20} /> 商城糖果
        </button>
      </div>

      {tab === 'history' ? (
        <section className="parent-section">
          <div className="section-toolbar">
            <h3>数学练习</h3>
            <button className="button compact secondary" onClick={download}><Download size={19} /> 导出数据</button>
          </div>
          {sessions.length === 0 ? (
            <div className="empty-state">还没有练习记录</div>
          ) : (
            <div className="history-list">
              {sessions.map((session) => (
                <HistoryItem
                  key={session.id}
                  session={session}
                  answers={answersBySession[session.id] ?? []}
                  expanded={expandedSessionId === session.id}
                  onToggle={() => setExpandedSessionId((current) => current === session.id ? undefined : session.id)}
                />
              ))}
            </div>
          )}
        </section>
      ) : tab === 'settings' ? (
        <section className="parent-section settings-list">
          <h3>数学难度</h3>
          <SettingToggle label="加法题" checked={mathSettings?.additionEnabled ?? true} onChange={(checked) => void updateMath({ additionEnabled: checked })} />
          <SettingToggle label="减法题" checked={mathSettings?.subtractionEnabled ?? true} onChange={(checked) => void updateMath({ subtractionEnabled: checked })} />
          <SettingToggle label="包含进位加法" checked={mathSettings?.carryingEnabled ?? true} onChange={(checked) => void updateMath({ carryingEnabled: checked })} />
          <SettingToggle label="包含退位减法" checked={mathSettings?.borrowingEnabled ?? true} onChange={(checked) => void updateMath({ borrowingEnabled: checked })} />
          <h3>应用设置</h3>
          <SettingToggle label="发音与声音" checked={appSettings?.soundEnabled ?? true} onChange={(checked) => void updateApp({ soundEnabled: checked })} />
          <SettingToggle label="减少动画" checked={appSettings?.reducedMotion ?? false} onChange={(checked) => void updateApp({ reducedMotion: checked })} />
          <div className="danger-zone">
            <div><strong>清除学习记录</strong><small>设置会保留，此操作无法撤销</small></div>
            <button className="button danger" onClick={() => setConfirmClear('learning')}><Trash2 size={19} /> 清除</button>
          </div>
          <div className="danger-zone">
            <div><strong>清除全部应用数据</strong><small>学习、奖励、数独、装扮和设置都会删除</small></div>
            <button className="button danger" onClick={() => setConfirmClear('all')}><Trash2 size={19} /> 全部清除</button>
          </div>
        </section>
      ) : (
        <section className="parent-section candy-admin">
          <div className="candy-admin-balance">
            <span>当前商城余额</span>
            <strong><Candy size={26} /> {candyBalance}</strong>
          </div>
          <h3>发放额度</h3>
          <div className="candy-presets" role="group" aria-label="常用糖果额度">
            {CANDY_PRESETS.map((amount) => (
              <button
                className={candyAmount === String(amount) ? 'active' : ''}
                key={amount}
                onClick={() => {
                  setCandyAmount(String(amount))
                  setCandyMessage('')
                }}
              >
                {amount}
              </button>
            ))}
          </div>
          <label className="candy-custom-amount">
            <span>自定义额度</span>
            <input
              inputMode="numeric"
              value={candyAmount}
              onChange={(event) => {
                setCandyAmount(event.target.value.replace(/\D/g, '').slice(0, 6))
                setCandyMessage('')
              }}
              aria-label="发放糖果数量"
            />
          </label>
          <button
            className="button primary candy-grant-button"
            disabled={grantingCandy || !candyAmount}
            onClick={() => void grantShopCandy()}
          >
            <Gift size={20} /> {grantingCandy ? '发放中' : '发放糖果'}
          </button>
          <div className="candy-grant-message" role="status">{candyMessage}</div>
        </section>
      )}

      {confirmClear && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal">
            <Trash2 size={34} />
            <h2>{confirmClear === 'all' ? '确定清除全部应用数据？' : '确定清除学习记录？'}</h2>
            <p>{confirmClear === 'all'
              ? '学习记录、印章、糖果、数独、已购装扮和家长设置都会删除，此操作无法撤销。'
              : '数学历史和单词星星都会被删除，家长设置和奖励会保留。'}</p>
            <div className="modal-actions">
              <button className="button secondary" onClick={() => setConfirmClear(undefined)}>取消</button>
              <button className="button danger" onClick={() => void clear()}>确定清除</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function HistoryItem({
  session,
  answers,
  expanded,
  onToggle
}: {
  session: MathSession
  answers: MathAnswer[]
  expanded: boolean
  onToggle: () => void
}) {
  const totalDurationSeconds = Math.round(answers.reduce((total, answer) => total + answer.durationMs, 0) / 1000)
  const accuracy = answers.length ? Math.round(session.correctCount / answers.length * 100) : 0
  const statusText = session.status === 'completed'
    ? `${session.score} 分 · ${accuracy}% · ${totalDurationSeconds} 秒`
    : session.status === 'answering'
      ? `进行到第 ${session.currentIndex + 1} 题`
      : '已放弃'

  return (
    <div className="history-item">
      <button className="history-row" onClick={onToggle} aria-expanded={expanded}>
        <span>
          <strong>{new Date(session.startedAt).toLocaleDateString('zh-CN')}</strong>
          <small>
            {new Date(session.startedAt).toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}
          </small>
        </span>
        <span className={`status-pill ${session.status}`}>{statusText}</span>
      </button>
      {expanded && answers.length > 0 && (
        <div className="answer-details">
          {[...answers].sort((left, right) => left.questionIndex - right.questionIndex).map((answer) => (
            <div className={answer.correct ? 'answer-correct' : 'answer-wrong'} key={answer.id}>
              <strong>{answer.questionIndex + 1}. {answer.left} {answer.operator} {answer.right}</strong>
              <span>
                作答 {answer.actual}
                {!answer.correct && ` · 正确 ${answer.expected}`}
                {' · '}{Math.max(1, Math.round(answer.durationMs / 1000))} 秒
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function SettingToggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (value: boolean) => void }) {
  return (
    <label className="setting-row">
      <span>{label}</span>
      <input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} />
    </label>
  )
}
