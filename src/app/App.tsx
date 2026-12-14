import { useEffect, useState } from 'react'
import { ArrowLeft, Check, ChevronUp, Music, RefreshCw, VolumeX } from 'lucide-react'
import HomePage from './HomePage'
import MathPage from '../features/math/MathPage'
import WordsPage from '../features/words/WordsPage'
import ParentPage from '../features/parent/ParentPage'
import StampsPage from '../features/stamps/StampsPage'
import SudokuPage from '../features/sudoku/SudokuPage'
import DressUpPage from '../features/dressup/DressUpPage'
import DollhousePage from '../features/dollhouse/DollhousePage'
import { getAppSettings } from '../services/db'
import { applyPwaUpdate, subscribePwaUpdate } from '../services/pwa'
import {
  BGM_TRACKS,
  getBgmState,
  initBgm,
  MAIN_BGM_OPTIONS,
  selectMainBgm,
  setBgmEnabled,
  setRouteBgm,
  subscribeBgm,
  toggleBgmMuted
} from '../services/bgm'

export default function App() {
  const getPath = () => window.location.hash.slice(1).replace(/\/+$/, '') || '/'
  const [path, setPath] = useState(getPath)
  const [updateReady, setUpdateReady] = useState(false)
  const [updating, setUpdating] = useState(false)
  const [bgmState, setBgmState] = useState(getBgmState)
  const [bgmMenuOpen, setBgmMenuOpen] = useState(false)

  useEffect(() => {
    const updatePath = () => setPath(getPath())
    window.addEventListener('hashchange', updatePath)
    return () => window.removeEventListener('hashchange', updatePath)
  }, [])

  useEffect(() => subscribePwaUpdate(setUpdateReady), [])

  useEffect(() => {
    initBgm()
    return subscribeBgm(setBgmState)
  }, [])

  useEffect(() => {
    setRouteBgm(path)
    setBgmMenuOpen(false)
  }, [path])

  useEffect(() => {
    void getAppSettings().then((settings) => {
      document.documentElement.classList.toggle('reduce-motion', settings.reducedMotion)
      setBgmEnabled(settings.soundEnabled)
    })
  }, [])

  const hideTopBar = path === '/' || path === '/dollhouse'

  return (
    <div className={`app-shell ${path === '/dollhouse' ? 'dollhouse-shell' : ''}`}>
      {!hideTopBar && (
        <header className="top-bar">
          <a className="icon-button" href="/#/" aria-label="返回首页">
            <ArrowLeft size={28} />
          </a>
          <span className="brand-small">星芽学习乐园</span>
          <span className="top-spacer" />
        </header>
      )}
      <main>
        {path === '/math' ? <MathPage /> :
          path === '/words' ? <WordsPage /> :
          path === '/parent' ? <ParentPage /> :
          path === '/stamps' ? <StampsPage /> :
          path === '/sudoku' ? <SudokuPage /> :
          path === '/dress-up' ? <DressUpPage /> :
          path === '/dollhouse' ? <DollhousePage /> :
          <HomePage />}
      </main>
      {bgmState.enabled && bgmState.track && (
        <div className="bgm-controls">
          {path === '/' && bgmMenuOpen && (
            <div className="bgm-picker-menu" role="menu" aria-label="选择背景音乐">
              {MAIN_BGM_OPTIONS.map((option, idx) => {
                const active = bgmState.mainTrack === option.id
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="menuitemradio"
                    aria-checked={active}
                    className={`bgm-picker-item ${active ? 'active' : ''}`}
                    onClick={() => {
                      selectMainBgm(option.id)
                      setBgmMenuOpen(false)
                    }}
                  >
                    <span>{idx + 1}. {option.label}</span>
                    {active && <Check size={15} />}
                  </button>
                )
              })}
            </div>
          )}
          <div className="bgm-controls-row">
            {path === '/' && (
              <button
                type="button"
                className="bgm-switch-btn"
                onClick={() => setBgmMenuOpen((open) => !open)}
                aria-expanded={bgmMenuOpen}
                aria-label="切换背景音乐"
              >
                <Music size={16} />
                <span>{BGM_TRACKS[bgmState.mainTrack].label}</span>
                <ChevronUp size={15} className={bgmMenuOpen ? 'rotated' : ''} />
              </button>
            )}
            <button
              type="button"
              className={`bgm-toggle-btn ${bgmState.muted ? 'muted' : ''}`}
              onClick={() => toggleBgmMuted()}
              title={bgmState.muted ? '开启背景音乐' : `背景音乐：${BGM_TRACKS[bgmState.track].label}（点击静音）`}
              aria-label={bgmState.muted ? '开启背景音乐' : `关闭背景音乐（当前：${BGM_TRACKS[bgmState.track].label}）`}
            >
              {bgmState.muted ? <VolumeX size={18} /> : <Music size={18} />}
            </button>
          </div>
        </div>
      )}
      {updateReady && (
        <div className="update-banner" role="status">
          <span>新版本已经准备好</span>
          <button
            disabled={updating}
            onClick={() => {
              setUpdating(true)
              void applyPwaUpdate()
            }}
          >
            <RefreshCw size={20} /> {updating ? '更新中...' : '更新'}
          </button>
        </div>
      )}
    </div>
  )
}
