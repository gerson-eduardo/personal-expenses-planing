import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './i18n'
import Expenses from './features/expenses/pages/Expenses'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <div className="app-container">
      <Expenses />
    </div>
  </StrictMode>,
)