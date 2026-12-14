import { useEffect, useState } from 'react'
import { ArrowLeft, Music, RefreshCw, VolumeX } from 'lucide-react'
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
      {bgmState.enabled && (
        <button
          type="button"
          className={`bgm-toggle-btn ${bgmState.muted ? 'muted' : ''}`}
          onClick={() => toggleBgmMuted()}
          title={bgmState.muted ? '开启背景音乐' : `背景音乐：${BGM_TRACKS[bgmState.track].label}（点击静音）`}
          aria-label={bgmState.muted ? '开启背景音乐' : `关闭背景音乐（当前：${BGM_TRACKS[bgmState.track].label}）`}
        >
          {bgmState.muted ? <VolumeX size={18} /> : <Music size={18} />}
        </button>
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
