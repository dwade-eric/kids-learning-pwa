import { useEffect, useMemo, useRef, useState } from 'react'
import { Check, ChevronLeft, ChevronRight, Headphones, Lock, MessageSquareText, Mic, Music, Sparkles, Star, Volume2 } from 'lucide-react'
import { db, getAppSettings } from '../../services/db'
import { LEVELS, wordsForLevel } from '../../data/words'
import { SENTENCES_PER_ROUND } from '../../data/sentences'
import { SONGS } from '../../data/songs'
import { PHONICS_ROUND_SIZE } from '../../data/phonics'
import { LISTENING_ROUND_SIZE } from '../../data/listening'
import { speakWord } from '../../services/speech'
import { mediaAssetForStamp } from '../../assets/mediaAssets'
import type { AppSettings, WordProgress } from '../../types'
import type { StampReward } from '../../types'
import { collectReading, completeWordReading } from './readingService'
import SentenceReadingView from './SentenceReadingView'
import SongsView from './SongsView'
import PhonicsSpellingView from './PhonicsSpellingView'
import ListeningDetectiveView from './ListeningDetectiveView'

export default function WordsPage() {
  const [progress, setProgress] = useState<WordProgress[]>([])
  const [mode, setMode] = useState<'menu' | 'words' | 'sentences' | 'songs' | 'phonics' | 'listening'>('menu')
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

  if (mode === 'sentences') {
    return (
      <SentenceReadingView
        soundEnabled={settings?.soundEnabled ?? true}
        onExit={() => setMode('menu')}
      />
    )
  }

  if (mode === 'songs') {
    return (
      <SongsView
        soundEnabled={settings?.soundEnabled ?? true}
        onExit={() => setMode('menu')}
      />
    )
  }

  if (mode === 'phonics') {
    return (
      <PhonicsSpellingView
        soundEnabled={settings?.soundEnabled ?? true}
        onExit={() => setMode('menu')}
      />
    )
  }

  if (mode === 'listening') {
    return (
      <ListeningDetectiveView
        soundEnabled={settings?.soundEnabled ?? true}
        onExit={() => setMode('menu')}
      />
    )
  }

  if (mode === 'menu') {
    return (
      <div className="start-page words-menu-page">
        <h2>英语跟我读</h2>
        <p>选择想要练习的模式，听说读写全面进步！</p>
        <div className="words-mode-grid">
          <div className="math-mode-card">
            <div className="start-visual words-visual">🍎 <span>ABC</span></div>
            <h3>单词跟读</h3>
            <p>分关看图听音跟读，已点亮 {progress.length} 颗单词星</p>
            <button className="button primary large" onClick={() => setMode('words')}>
              <Mic size={22} /> 进入单词跟读
            </button>
          </div>
          <div className="math-mode-card phonics-card">
            <div className="start-visual phonics-visual words-visual">🔤 <span>拼词</span></div>
            <h3>自然拼读 & 字母拼词</h3>
            <p>每轮 {PHONICS_ROUND_SIZE} 词：自然拼读填空 + 字母拼写工坊</p>
            <button className="button primary large" onClick={() => setMode('phonics')}>
              <Sparkles size={22} /> 进入拼词工坊
            </button>
          </div>
          <div className="math-mode-card listening-card">
            <div className="start-visual listening-visual words-visual">🕵️ <span>听力</span></div>
            <h3>听力小侦探</h3>
            <p>每轮 {LISTENING_ROUND_SIZE} 题：纯英文盲听抓关键词找画面</p>
            <button className="button primary large" onClick={() => setMode('listening')}>
              <Headphones size={22} /> 开始听音破案
            </button>
          </div>
          <div className="math-mode-card mul-div">
            <div className="start-visual mul-div words-visual">💬 <span>7 句</span></div>
            <h3>英语句子跟读</h3>
            <p>每轮 {SENTENCES_PER_ROUND} 个日常句子，录音准确才能通过</p>
            <button className="button primary large" onClick={() => setMode('sentences')}>
              <MessageSquareText size={22} /> 进入句子跟读
            </button>
          </div>
          <div className="math-mode-card songs-card">
            <div className="start-visual songs-visual words-visual">🎵 <span>{SONGS.length} 首</span></div>
            <h3>英语歌曲跟读</h3>
            <p>精选 {SONGS.length} 首启蒙儿歌，全部解锁自由跟读</p>
            <button className="button primary large" onClick={() => setMode('songs')}>
              <Music size={22} /> 进入歌曲跟读
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (!selectedLevel) {
    const levelCards = LEVELS.map((level) => {
      const words = wordsForLevel(level)
      const mastered = words.filter((word) => masteredIds.has(word.id)).length
      const unlocked = levelUnlocked(level)
      const completed = unlocked && mastered === words.length
      return { level, words, mastered, unlocked, completed }
    })

    // Put the current frontier level (unlocked & not yet completed) first,
    // followed by completed levels (most recent first), then locked levels ascending.
    const sortedLevelCards = [...levelCards].sort((a, b) => {
      const rank = (card: typeof a) => {
        if (card.unlocked && !card.completed) return 0
        if (card.completed) return 1
        return 2
      }
      const rankDiff = rank(a) - rank(b)
      if (rankDiff !== 0) return rankDiff
      if (a.completed && b.completed) return b.level - a.level
      return a.level - b.level
    })

    return (
      <div className="words-page">
        <header className="section-heading">
          <div className="words-level-header">
            <button className="icon-button bordered" onClick={() => setMode('menu')} aria-label="返回模式选择">
              <ChevronLeft size={26} />
            </button>
            <div><span className="eyebrow">单词跟读 · 共 {LEVELS.length} 关</span><h2>选择一颗学习星球</h2></div>
          </div>
          <div className="star-count"><Star size={23} fill="currentColor" /> {progress.length}</div>
        </header>
        <div className="level-grid">
          {sortedLevelCards.map(({ level, words, mastered, unlocked, completed }) => {
            const isCurrent = unlocked && !completed
            return (
              <button
                className={`level-tile ${unlocked ? '' : 'locked'} ${isCurrent ? 'current' : ''}`}
                key={level}
                disabled={!unlocked}
                onClick={() => openLevel(level)}
              >
                <span className="level-number">{unlocked ? level : <Lock size={30} />}</span>
                <span>
                  <strong>第 {level} 关{isCurrent ? ' · 待闯关' : ''}</strong>
                  <small>{unlocked ? `${mastered} / ${words.length} 颗星` : '完成上一关解锁'}</small>
                </span>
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
