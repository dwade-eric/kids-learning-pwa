import { useEffect, useMemo, useState } from 'react'
import { Candy, Eraser, Grid3X3, Play, RotateCcw } from 'lucide-react'
import type { StampReward, SudokuSession, SudokuSize } from '../../types'
import { mediaAssetForStamp } from '../../assets/mediaAssets'
import {
  SUDOKU_PASS_REWARD,
  completeSudokuSession,
  resumeSudokuSession,
  setSudokuCell,
  startSudokuSession
} from './sessionService'

type SelectedCell = { row: number; column: number }

const SIZE_COPY: Record<SudokuSize, { title: string; detail: string }> = {
  5: { title: '5 宫格', detail: '只看行和列，轻松入门' },
  6: { title: '6 宫格', detail: '2×3 小宫，进阶练习' },
  9: { title: '9 宫格', detail: '经典 3×3 小宫挑战' }
}

export default function SudokuPage() {
  const [session, setSession] = useState<SudokuSession>()
  const [resumable, setResumable] = useState<SudokuSession>()
  const [selected, setSelected] = useState<SelectedCell>()
  const [loading, setLoading] = useState(true)
  const [message, setMessage] = useState('')
  const [invalidCells, setInvalidCells] = useState<Set<string>>(new Set())
  const [reward, setReward] = useState<{
    stamp?: StampReward
    candy: number
    candyLimitReached: boolean
    stampLimitReached: boolean
  }>()

  useEffect(() => {
    void resumeSudokuSession().then(setResumable).finally(() => setLoading(false))
  }, [])

  const begin = async (size: SudokuSize) => {
    setLoading(true)
    setMessage('')
    try {
      const created = await startSudokuSession(size)
      setSession(created)
      setResumable(undefined)
      setSelected(undefined)
      setInvalidCells(new Set())
      setReward(undefined)
    } catch {
      setMessage('数独题目准备失败，请再试一次')
    } finally {
      setLoading(false)
    }
  }

  const inputValue = async (value: number) => {
    if (!session || !selected) return
    try {
      const updated = await setSudokuCell(session.id, selected.row, selected.column, value)
      setSession(updated)
      setInvalidCells((current) => {
        const next = new Set(current)
        next.delete(`${selected.row}:${selected.column}`)
        return next
      })
    } catch {
      setMessage('这一格暂时没有保存成功')
    }
  }

  const submit = async () => {
    if (!session) return
    try {
      const result = await completeSudokuSession(session.id)
      setSession(result.session)
      setReward({
        stamp: result.stampReward,
        candy: result.candyReward.amount,
        candyLimitReached: result.candyLimitReached,
        stampLimitReached: result.stampLimitReached
      })
    } catch {
      setMessage('完成记录没有保存成功，请再试一次')
    }
  }

  const complete = useMemo(
    () => Boolean(session && session.values.every((row) => row.every((value) => value > 0))),
    [session]
  )

  if (loading) return <div className="center-page">正在生成数独...</div>

  if (!session) {
    return (
      <div className="sudoku-start">
        <header className="section-heading">
          <div><span className="eyebrow">数字逻辑训练</span><h2>数独挑战</h2></div>
          <Grid3X3 size={42} />
        </header>
        {resumable && (
          <button className="sudoku-resume" onClick={() => setSession(resumable)}>
            <Play size={22} /> 继续上次的 {resumable.size} 宫格
          </button>
        )}
        <div className="sudoku-size-grid">
          {([5, 6, 9] as SudokuSize[]).map((size) => (
            <button key={size} onClick={() => void begin(size)}>
              <strong>{SIZE_COPY[size].title}</strong>
              <small>{SIZE_COPY[size].detail}</small>
              <span>答对奖 {SUDOKU_PASS_REWARD[size]} 糖果</span>
            </button>
          ))}
        </div>
        <p className="sudoku-rule-note">答对奖励：5 宫格 5 颗糖果、6 宫格 8 颗糖果、9 宫格 10 颗糖果，并获 1 枚印章；答错奖励 3 颗糖果；数独印章每天最多 1 枚。</p>
        <div className="helper-message" role="status">{message}</div>
      </div>
    )
  }

  if (session.status === 'completed' || session.status === 'failed') {
    const passed = session.status === 'completed'
    return (
      <div className="result-page">
        <span className="eyebrow">{passed ? '数独完成' : '本局结束'}</span>
        <div className="sudoku-success">{passed ? '✓' : '×'}</div>
        <h2>{passed ? '太棒了！' : '继续加油！'}</h2>
        <p>{passed ? `${session.size} 宫格全部填写正确` : '这次还有数字没有放对'}</p>
        {reward && (
          <div className="sudoku-rewards">
            {reward.candyLimitReached && reward.stampLimitReached ? (
              <strong className="reward-limit-message">今日奖励次数已用完，本局没有奖励</strong>
            ) : reward.candyLimitReached ? (
              <strong className="reward-limit-message">今日数独糖果奖励次数已用完，本局没有糖果奖励</strong>
            ) : (
              <span><Candy size={25} /> 本次获得 {reward.candy} 颗糖果</span>
            )}
            {reward.stamp?.status === 'claimed' && (
              <div className="stamp-reward sudoku-reward-stamp">
                <span className="stamp-avatar-frame result-frame">
                  <img
                    src={mediaAssetForStamp(reward.stamp.stampId)}
                    alt={`本次获得第 ${reward.stamp.stampId} 号数独印章`}
                  />
                </span>
                <span>
                  <strong>获得第 {reward.stamp.stampId} 号数独印章</strong>
                  <small>已加入印章收集册</small>
                </span>
              </div>
            )}
            {reward.stampLimitReached && !reward.candyLimitReached && (
              <span className="reward-limit-message">今日数独印章次数已用完</span>
            )}
          </div>
        )}
        <div className="result-actions">
          <button className="button primary" onClick={() => { setSession(undefined); setReward(undefined) }}>
            <RotateCcw size={20} /> 再玩一局
          </button>
          <a className="button secondary" href="/#/">回到首页</a>
        </div>
      </div>
    )
  }

  const selectedValue = selected ? session.values[selected.row][selected.column] : 0
  return (
    <div className="sudoku-page">
      <div className="sudoku-toolbar">
        <div><span className="eyebrow">正在挑战</span><h2>{session.size} 宫格</h2></div>
        <button className="button secondary compact" onClick={() => void begin(session.size)}>
          <RotateCcw size={18} /> 换一题
        </button>
      </div>
      <div className="sudoku-game-layout">
        <div className={`sudoku-board size-${session.size}`} style={{ '--sudoku-size': session.size } as React.CSSProperties}>
          {session.values.flatMap((row, rowIndex) => row.map((value, columnIndex) => {
            const fixed = session.puzzle[rowIndex][columnIndex] !== 0
            const active = selected?.row === rowIndex && selected.column === columnIndex
            const related = selected && (selected.row === rowIndex || selected.column === columnIndex || (value > 0 && value === selectedValue))
            const invalid = invalidCells.has(`${rowIndex}:${columnIndex}`)
            return (
              <button
                key={`${rowIndex}:${columnIndex}`}
                className={`${fixed ? 'fixed' : ''} ${active ? 'active' : ''} ${related ? 'related' : ''} ${invalid ? 'invalid' : ''}`}
                disabled={fixed}
                onClick={() => setSelected({ row: rowIndex, column: columnIndex })}
                aria-label={`第 ${rowIndex + 1} 行第 ${columnIndex + 1} 列${value ? `，数字 ${value}` : '，空格'}`}
              >
                {value || ''}
              </button>
            )
          }))}
        </div>
        <aside className="sudoku-controls">
          <span className="sudoku-control-label">选择数字</span>
          <div className="sudoku-number-pad" aria-label="选择数字">
            {Array.from({ length: session.size }, (_, index) => index + 1).map((value) => (
              <button key={value} disabled={!selected} onClick={() => void inputValue(value)}>{value}</button>
            ))}
            <button className="erase" disabled={!selected} onClick={() => void inputValue(0)} aria-label="清除当前格">
              <Eraser size={22} />
            </button>
          </div>
          <div className="helper-message" role="status">{message}</div>
          <button className="button primary large sudoku-submit" disabled={!complete} onClick={() => void submit()}>
            完成挑战
          </button>
        </aside>
      </div>
    </div>
  )
}
