import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Expenses from './features/expenses/Expenses'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <div className="app-container">
      <Expenses />
    </div>
  </StrictMode>,
)
