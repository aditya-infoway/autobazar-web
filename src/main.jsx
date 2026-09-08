import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { initCapacitor } from './capacitor.js'
import './index.css'

initCapacitor()

function hideAppLoader() {
  const el = document.getElementById('app-loader')
  if (!el) return
  el.setAttribute('data-hide', '1')
  window.setTimeout(() => el.remove(), 260)
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

hideAppLoader()

