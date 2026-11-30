import { useEffect, useMemo, useRef, useState } from 'react'
import { Check, ChevronLeft, ChevronRight, Lock, Mic, Star, Volume2 } from 'lucide-react'
import { db, getAppSettings } from '../../services/db'
import { LEVELS, wordsForLevel } from '../../data/words'
import { speakWord } from '../../services/speech'
import { mediaAssetForStamp } from '../../assets/mediaAssets'
import type { AppSettings, WordProgress } from '../../types'
import type { StampReward } from '../../types'
import { collectReading, completeWordReading } from './readingService'

export default function WordsPage() {
  const [progress, setProgress] = useState<WordProgress[]>([])
  const [selectedLevel, setSelectedLevel] = useState<number>()
  const [wordIndex, setWordIndex] = useState(0)
  const [attempts, setAttempts] = useState(0)
  const [status, setStatus] = useState<'idle' | 'listening' | 'retry' | 'passed' | 'network'>('idle')
  const [settings, setSettings] = useState<AppSettings>()
  const [stampReward, setStampReward] = useState<StampReward>()
  const [candyEarned, setCandyEarned] = useState(0)
  const [dailyRewardExhausted, setDailyRewardExhausted] = useState(false)
  const [stampLimitReached, setStampLimitReached] = useState(false)
  const readingRequest = useRef(0)

  const refreshProgress = () => db.wordProgress.toArray().then(setProgress)
  useEffect(() => {
    void Promise.all([refreshProgress(), getAppSettings().then(setSettings)])
  }, [])

  const masteredIds = useMemo(() => new Set(progress.map((item) => item.wordId)), [progress])
  const levelUnlocked = (level: number) => level === 1 || wordsForLevel(level - 1).every((word) => masteredIds.has(word.id))
  const levelWords = selectedLevel ? wordsForLevel(selectedLevel) : []
  const entry = levelWords[wordIndex]

  const play = () => entry && speakWord(entry, settings?.soundEnabled)

  const resetReadingSession = () => {
    readingRequest.current += 1
    setAttempts(0)
    setStatus('idle')
    setStampReward(undefined)
    setCandyEarned(0)
    setDailyRewardExhausted(false)
    setStampLimitReached(false)
  }

  const openLevel = (level: number) => {
    resetReadingSession()
    setSelectedLevel(level)
    setWordIndex(0)
  }

  const closeLevel = () => {
    resetReadingSession()
    setSelectedLevel(undefined)
  }

  const listen = async () => {
    if (!entry || status === 'listening') return
    const request = readingRequest.current + 1
    readingRequest.current = request
    const readingEntry = entry
    setStatus('listening')
    try {
      await collectReading()
      if (request !== readingRequest.current) return
      const result = await completeWordReading(readingEntry, attempts)
      if (request !== readingRequest.current) return
      setStampReward(result.stamp)
      setCandyEarned(result.candyGranted ? result.candy.amount : 0)
      setDailyRewardExhausted(result.dailyRewardExhausted)
      setStampLimitReached(result.stampLimitReached)
      if (result.newlyMastered) await refreshProgress()
      if (request === readingRequest.current) setStatus('passed')
    } catch {
      if (request === readingRequest.current) setStatus('retry')
    }
  }

  const move = (direction: 1 | -1) => {
    resetReadingSession()
    setWordIndex((current) => Math.min(levelWords.length - 1, Math.max(0, current + direction)))
  }

  if (!selectedLevel) {
    return (
      <div className="words-page">
        <header className="section-heading">
          <div><span className="eyebrow">英语跟我读</span><h2>选择一颗学习星球</h2></div>
          <div className="star-count"><Star size={23} fill="currentColor" /> {progress.length}</div>
        </header>
        <div className="level-grid">
          {LEVELS.map((level) => {
            const words = wordsForLevel(level)
            const mastered = words.filter((word) => masteredIds.has(word.id)).length
            const unlocked = levelUnlocked(level)
            return (
              <button
                className={`level-tile ${unlocked ? '' : 'locked'}`}
                key={level}
                disabled={!unlocked}
                onClick={() => openLevel(level)}
              >
                <span className="level-number">{unlocked ? level : <Lock size={30} />}</span>
                <span><strong>第 {level} 关</strong><small>{unlocked ? `${mastered} / ${words.length} 颗星` : '完成上一关解锁'}</small></span>
                <div className="mini-progress"><span style={{ width: `${mastered / words.length * 100}%` }} /></div>
              </button>
            )
          })}
        </div>
      </div>
    )
  }

  return (
    <div className="word-learning">
      <div className="word-topline">
        <button className="icon-button bordered" onClick={closeLevel} aria-label="返回关卡">
          <ChevronLeft size={26} />
        </button>
        <div className="progress-track"><span style={{ width: `${(wordIndex + 1) / levelWords.length * 100}%` }} /></div>
        <span>{wordIndex + 1}/{levelWords.length}</span>
      </div>

      <article className="word-card">
        <div className="word-picture" role="img" aria-label={entry.imageAlt}>{entry.emoji}</div>
        <div className="word-copy">
          <h2>{entry.word}</h2>
          <button className="sound-button" onClick={play}><Volume2 size={30} /> 听一听</button>
        </div>
      </article>

      <section className="speaking-panel">
        {status === 'passed' ? (
          <div className="pass-message">
            <Check size={32} />
            <strong>
              {dailyRewardExhausted
                ? '今日英语奖励次数已用完，本次没有糖果或印章奖励'
                : candyEarned > 0
                  ? `读得真棒，本次获得 ${candyEarned} 颗糖果！`
                  : '读得真棒，这个单词今天已经奖励过了！'}
            </strong>
            {stampReward?.status === 'claimed' && (
              <div className="stamp-reward word-reward-stamp">
                <span className="stamp-avatar-frame result-frame">
                  <img
                    src={mediaAssetForStamp(stampReward.stampId)}
                    alt={`本次获得第 ${stampReward.stampId} 号英语印章`}
                  />
                </span>
                <span>
                  <strong>获得第 {stampReward.stampId} 号英语印章</strong>
                  <small>已加入印章收集册</small>
                </span>
              </div>
            )}
            {stampLimitReached && !dailyRewardExhausted && (
              <span className="word-stamp-result">今日英语印章次数已用完</span>
            )}
          </div>
        ) : (
          <>
            <p>
              {status === 'listening' ? '正在听你说...' :
                status === 'network' ? '现在没有网络，先听一听再跟读吧' :
                status === 'retry' ? '再试一次，慢慢说就好' : '听完后，按住节奏读一遍'}
            </p>
            <button className={`mic-button ${status === 'listening' ? 'listening' : ''}`} onClick={listen}>
              <Mic size={34} /> {status === 'listening' ? '正在收集' : '开始跟读'}
            </button>
          </>
        )}
      </section>

      <div className="word-navigation">
        <button className="icon-button bordered" disabled={wordIndex === 0} onClick={() => move(-1)} aria-label="上一个单词">
          <ChevronLeft size={28} />
        </button>
        <button
          className="button primary"
          disabled={status !== 'passed' && !masteredIds.has(entry.id)}
          onClick={() => wordIndex === levelWords.length - 1 ? closeLevel() : move(1)}
        >
          {wordIndex === levelWords.length - 1 ? '完成本关' : '下一个'} <ChevronRight size={22} />
        </button>
      </div>
    </div>
  )
}
