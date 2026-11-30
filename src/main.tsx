import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './app/App'
import { initPwaUpdates } from './services/pwa'
import './styles/global.css'

initPwaUpdates()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
