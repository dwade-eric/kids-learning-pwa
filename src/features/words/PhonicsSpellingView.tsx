import { useEffect, useRef, useState } from 'react'
import { Check, ChevronLeft, Delete, Home, Play, RotateCcw, Sparkles, Volume2 } from 'lucide-react'
import {
  PHONICS_ROUND_SIZE,
  pickPhonicsRound,
  pickSpellingRound,
  type PhonicsItem,
  type SpellingRoundItem
} from '../../data/phonics'
import { speakText } from '../../services/speech'
import { grantCandy } from '../../services/economy'
import { claimStamp } from '../../services/stamps'
import { mediaAssetForStamp } from '../../assets/mediaAssets'
import type { StampReward } from '../../types'

type WorkshopMode = 'menu' | 'phonics' | 'spelling'

interface PhonicsSpellingViewProps {
  soundEnabled: boolean
  onExit: () => void
}

export default function PhonicsSpellingView({ soundEnabled, onExit }: PhonicsSpellingViewProps) {
  const [subMode, setSubMode] = useState<WorkshopMode>('menu')
  const [roundId, setRoundId] = useState('')
  const [phonicsItems, setPhonicsItems] = useState<PhonicsItem[]>([])
  const [spellingItems, setSpellingItems] = useState<SpellingRoundItem[]>([])
  const [index, setIndex] = useState(0)
  const [selectedTiles, setSelectedTiles] = useState<{ id: string; char: string }[]>([])
  const [hadMistake, setHadMistake] = useState(false)
  const [perfectCount, setPerfectCount] = useState(0)
  const [candiesEarned, setCandiesEarned] = useState(0)
  const [stepState, setStepState] = useState<'playing' | 'correct' | 'completed'>('playing')
  const [feedback, setFeedback] = useState('')
  const [shake, setShake] = useState(false)
  const [stampReward, setStampReward] = useState<StampReward>()
  const timerRef = useRef<number>()

  useEffect(() => () => {
    window.clearTimeout(timerRef.current)
    if ('speechSynthesis' in window) window.speechSynthesis.cancel()
  }, [])

  const currentPhonics = subMode === 'phonics' ? phonicsItems[index] : undefined
  const currentSpelling = subMode === 'spelling' ? spellingItems[index] : undefined
  const totalCount = subMode === 'phonics' ? phonicsItems.length : spellingItems.length

  useEffect(() => {
    if (stepState !== 'playing') return
    if (currentPhonics) speakText(currentPhonics.word, soundEnabled, 0.78)
    else if (currentSpelling) speakText(currentSpelling.word.word, soundEnabled, 0.78)
  }, [currentPhonics, currentSpelling, soundEnabled, stepState])

  const startWorkshop = (nextMode: 'phonics' | 'spelling') => {
    window.clearTimeout(timerRef.current)
    setSubMode(nextMode)
    setRoundId(crypto.randomUUID())
    if (nextMode === 'phonics') setPhonicsItems(pickPhonicsRound())
    else setSpellingItems(pickSpellingRound())
    setIndex(0)
    setSelectedTiles([])
    setHadMistake(false)
    setPerfectCount(0)
    setCandiesEarned(0)
    setStepState('playing')
    setFeedback('')
    setStampReward(undefined)
  }

  const handleCorrectWord = async (wordText: string) => {
    setStepState('correct')
    const firstTry = !hadMistake
    const nextPerfect = perfectCount + (firstTry ? 1 : 0)
    setPerfectCount(nextPerfect)

    let addedCandy = 0
    if (firstTry) {
      const res = await grantCandy(`english-workshop:${roundId}:${index}`, 'english-word', `${wordText}:${index}`, 1)
      addedCandy = res.transaction.amount
      if (addedCandy > 0) setCandiesEarned((c) => c + addedCandy)
    }

    speakText(wordText, soundEnabled, 0.8)
    setFeedback(
      firstTry
        ? addedCandy > 0
          ? `拼对啦：${wordText}！糖果 +1`
          : `拼对啦：${wordText}！`
        : `拼出 ${wordText} 啦！继续加油`
    )

    timerRef.current = window.setTimeout(async () => {
      const nextIdx = index + 1
      if (nextIdx >= totalCount) {
        const stamp = await claimStamp('english', `workshop:${roundId}`, nextPerfect === totalCount)
        setStampReward(stamp)
        setStepState('completed')
      } else {
        setIndex(nextIdx)
        setSelectedTiles([])
        setHadMistake(false)
        setFeedback('')
        setStepState('playing')
      }
    }, 1200)
  }

  const triggerRetry = (msg: string) => {
    setHadMistake(true)
    setShake(true)
    setFeedback(msg)
    window.setTimeout(() => setShake(false), 450)
  }

  const choosePhonicsOption = (opt: string) => {
    if (!currentPhonics || stepState !== 'playing') return
    if (opt === currentPhonics.missing) {
      void handleCorrectWord(currentPhonics.word)
    } else {
      triggerRetry('再听一遍发音，想想应该选哪一个字母组合哦！')
    }
  }

  const pickLetterTile = (tile: { id: string; char: string }) => {
    if (!currentSpelling || stepState !== 'playing') return
    if (selectedTiles.some((t) => t.id === tile.id)) return
    const next = [...selectedTiles, tile]
    setSelectedTiles(next)
    setFeedback('')

    const target = currentSpelling.word.word.toLowerCase()
    if (next.length === target.length) {
      const spelled = next.map((t) => t.char).join('')
      if (spelled === target) {
        void handleCorrectWord(currentSpelling.word.word)
      } else {
        triggerRetry(`拼成了 "${spelled}"，点上方字母可以修改重试哦！`)
      }
    }
  }

  const removeSelectedAt = (pos: number) => {
    if (stepState !== 'playing') return
    setSelectedTiles((prev) => prev.filter((_, i) => i !== pos))
    setFeedback('')
  }

  if (subMode === 'menu') {
    return (
      <div className="start-page math-start-page">
        <div className="workshop-header">
          <button className="icon-button bordered" onClick={onExit} aria-label="返回英语跟我读">
            <ChevronLeft size={26} />
          </button>
          <div>
            <h2>自然拼读 & 字母拼词工坊</h2>
            <p>听音辨音、动手拼单词，每轮 {PHONICS_ROUND_SIZE} 词，全对领英语印章！</p>
          </div>
        </div>
        <div className="math-mode-grid">
          <div className="math-mode-card">
            <div className="start-visual words-visual">🔤 <span>sh / ee</span></div>
            <h3>自然拼读填空</h3>
            <p>听发音补全元音与常见字母组合（如 c_t、sh_p、tr_n）</p>
            <button className="button primary large" onClick={() => startWorkshop('phonics')}>
              <Play size={20} /> 开始拼读填空
            </button>
          </div>
          <div className="math-mode-card mul-div">
            <div className="start-visual mul-div words-visual">🧩 <span>a-p-p-l-e</span></div>
            <h3>字母拼词工坊</h3>
            <p>看图听音，按顺序点选打乱的字母拼出完整单词</p>
            <button className="button primary large" onClick={() => startWorkshop('spelling')}>
              <Sparkles size={20} /> 开始字母拼词
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (stepState === 'completed') {
    const allPerfect = perfectCount === totalCount
    return (
      <div className="result-page">
        <div className="result-stars" aria-hidden="true">{allPerfect ? '★ ★ ★' : '★ ★'}</div>
        <span className="eyebrow">{subMode === 'phonics' ? '自然拼读填空' : '字母拼词工坊'}</span>
        <h2>{perfectCount} / {totalCount}</h2>
        <p>一次拼对 {perfectCount} 个单词，本轮共获得 {candiesEarned} 颗糖果！</p>
        {stampReward && (
          <div className={`stamp-reward ${stampReward.status}`}>
            <span className="stamp-avatar-frame result-frame">
              <img src={mediaAssetForStamp(stampReward.stampId)} alt="英语拼读印章" />
            </span>
            <span>
              <strong>{stampReward.status === 'claimed' ? '获得英语印章！' : '本次未获得印章'}</strong>
              <small>
                {stampReward.status === 'claimed'
                  ? '已存入印章收集册'
                  : stampReward.reason === 'NOT_PERFECT'
                    ? '全部一次拼对才能获得印章哦'
                    : '今日英语印章次数已用完'}
              </small>
            </span>
          </div>
        )}
        <div className="result-actions">
          <button className="button primary" onClick={() => startWorkshop(subMode)}>
            <RotateCcw size={20} /> 再来一轮
          </button>
          <button className="button secondary" onClick={() => setSubMode('menu')}>切换工坊模式</button>
          <a className="button secondary" href="/#/"><Home size={20} /> 回首页</a>
        </div>
      </div>
    )
  }

  return (
    <div className="word-learning">
      <div className="word-topline">
        <button className="icon-button bordered" onClick={() => setSubMode('menu')} aria-label="返回工坊菜单">
          <ChevronLeft size={26} />
        </button>
        <div className="progress-track">
          <span style={{ width: `${((index + (stepState === 'correct' ? 1 : 0)) / totalCount) * 100}%` }} />
        </div>
        <span>{index + 1}/{totalCount}</span>
      </div>

      {currentPhonics && (
        <article className={`workshop-card ${shake ? 'shake' : ''}`}>
          <div className="workshop-visual">
            <span className="workshop-emoji" aria-hidden="true">{currentPhonics.emoji}</span>
            <span className="phonics-rule-tag">{currentPhonics.rule}</span>
          </div>
          <div className="workshop-body">
            <p className="workshop-meaning">{currentPhonics.translation}</p>
            <div className="phonics-word-display">
              <span>{currentPhonics.prefix}</span>
              <span className={`phonics-blank ${stepState === 'correct' ? 'filled' : ''}`}>
                {stepState === 'correct' ? currentPhonics.missing : '_'.repeat(currentPhonics.missing.length)}
              </span>
              <span>{currentPhonics.suffix}</span>
            </div>
            <button className="sound-button" onClick={() => speakText(currentPhonics.word, soundEnabled, 0.78)}>
              <Volume2 size={24} /> 听发音
            </button>
            <div className="phonics-options">
              {currentPhonics.options.map((opt) => (
                <button
                  key={opt}
                  className={`phonics-option-btn ${stepState === 'correct' && opt === currentPhonics.missing ? 'correct' : ''}`}
                  disabled={stepState !== 'playing'}
                  onClick={() => choosePhonicsOption(opt)}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </article>
      )}

      {currentSpelling && (
        <article className={`workshop-card ${shake ? 'shake' : ''}`}>
          <div className="workshop-visual">
            <span className="workshop-emoji" aria-hidden="true">{currentSpelling.word.emoji}</span>
            <span className="phonics-rule-tag">{currentSpelling.word.imageAlt}</span>
          </div>
          <div className="workshop-body">
            <button className="sound-button" onClick={() => speakText(currentSpelling.word.word, soundEnabled, 0.78)}>
              <Volume2 size={24} /> 听单词发音
            </button>

            <div className="spelling-slots">
              {currentSpelling.word.word.split('').map((_, slotIdx) => {
                const filled = selectedTiles[slotIdx]
                return (
                  <button
                    key={slotIdx}
                    type="button"
                    className={`spelling-slot ${filled ? 'filled' : ''} ${stepState === 'correct' ? 'correct' : ''}`}
                    disabled={!filled || stepState !== 'playing'}
                    onClick={() => removeSelectedAt(slotIdx)}
                    aria-label={filled ? `移除字母 ${filled.char}` : '空字母位'}
                  >
                    {filled ? filled.char : ''}
                  </button>
                )
              })}
            </div>

            <div className="spelling-tiles">
              {currentSpelling.tiles.map((tile) => {
                const used = selectedTiles.some((t) => t.id === tile.id)
                return (
                  <button
                    key={tile.id}
                    type="button"
                    className={`spelling-tile ${used ? 'used' : ''}`}
                    disabled={used || stepState !== 'playing'}
                    onClick={() => pickLetterTile(tile)}
                  >
                    {tile.char}
                  </button>
                )
              })}
            </div>

            <div className="spelling-controls">
              <button
                type="button"
                className="button compact secondary"
                disabled={selectedTiles.length === 0 || stepState !== 'playing'}
                onClick={() => setSelectedTiles((prev) => prev.slice(0, -1))}
              >
                <Delete size={17} /> 退格
              </button>
              <button
                type="button"
                className="button compact secondary"
                disabled={selectedTiles.length === 0 || stepState !== 'playing'}
                onClick={() => setSelectedTiles([])}
              >
                清空重拼
              </button>
            </div>
          </div>
        </article>
      )}

      <div className={`workshop-feedback ${stepState === 'correct' ? 'success' : feedback ? 'retry' : ''}`} role="status">
        {stepState === 'correct' && <Check size={20} />}
        <span>{feedback || '听一听发音，选出正确的字母吧！'}</span>
      </div>
    </div>
  )
}
