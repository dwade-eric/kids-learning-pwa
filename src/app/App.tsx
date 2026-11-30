import { useEffect, useState } from 'react'
import { ArrowLeft, RefreshCw } from 'lucide-react'
import HomePage from './HomePage'
import MathPage from '../features/math/MathPage'
import WordsPage from '../features/words/WordsPage'
import ParentPage from '../features/parent/ParentPage'
import StampsPage from '../features/stamps/StampsPage'
import SudokuPage from '../features/sudoku/SudokuPage'
import DressUpPage from '../features/dressup/DressUpPage'
import { getAppSettings } from '../services/db'

export default function App() {
  const getPath = () => window.location.hash.slice(1).replace(/\/+$/, '') || '/'
  const [path, setPath] = useState(getPath)
  const [updateReady, setUpdateReady] = useState(false)

  useEffect(() => {
    const updatePath = () => setPath(getPath())
    window.addEventListener('hashchange', updatePath)
    return () => window.removeEventListener('hashchange', updatePath)
  }, [])

  useEffect(() => {
    const listener = () => setUpdateReady(true)
    window.addEventListener('pwa-update-ready', listener)
    return () => window.removeEventListener('pwa-update-ready', listener)
  }, [])

  useEffect(() => {
    void getAppSettings().then((settings) => {
      document.documentElement.classList.toggle('reduce-motion', settings.reducedMotion)
    })
  }, [])

  return (
    <div className="app-shell">
      {path !== '/' && (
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
          <HomePage />}
      </main>
      {updateReady && (
        <div className="update-banner" role="status">
          <span>新版本已经准备好</span>
          <button onClick={() => window.location.reload()}>
            <RefreshCw size={20} /> 更新
          </button>
        </div>
      )}
    </div>
  )
}
