import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router-dom'

import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'

import './styles/index.css'
import './styles/toystore.css'
import './styles/toystore-store.css'
import './styles/toystore-panels.css'
import './styles/toystore-tooltip.css'
import './styles/legacy/section-guide.css'
import './styles/toystore-responsive.css'

import { App } from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </StrictMode>,
)
