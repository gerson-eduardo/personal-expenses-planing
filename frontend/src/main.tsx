import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import './index.css'
import './i18n'
import Expenses from './features/expenses/pages/Expenses'
import Revenue from './features/revenue/pages/Revenue'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <div className="app-container">
        <nav className="main-nav">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
            Despesas
          </NavLink>
          <NavLink to="/revenue" className={({ isActive }) => (isActive ? 'active' : '')}>
            Receitas
          </NavLink>
        </nav>
        <Routes>
          <Route path="/" element={<Expenses />} />
          <Route path="/revenue" element={<Revenue />} />
        </Routes>
      </div>
    </BrowserRouter>
  </StrictMode>,
)