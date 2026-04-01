import { useState } from 'react'
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import Expenses from './features/expenses/pages/Expenses'
import Revenue from './features/revenue/pages/Revenue'
import Dashboard from './features/dashboard/pages/Dashboard'

export default function App() {
  const { i18n } = useTranslation()
  const [language, setLanguage] = useState(i18n.language ?? 'pt')

  const changeLanguage = (lng: string) => {
    void i18n.changeLanguage(lng)
    setLanguage(lng)
  }

  return (
    <BrowserRouter>
      <div className="app-container">
        <header className="main-header">
          <nav className="main-nav">
            <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
              Dashboard
            </NavLink>
            <NavLink to="/expenses" className={({ isActive }) => (isActive ? 'active' : '')}>
              Despesas
            </NavLink>
            <NavLink to="/revenue" className={({ isActive }) => (isActive ? 'active' : '')}>
              Receitas
            </NavLink>
          </nav>

          <div className="locale-switcher">
            <label htmlFor="language-select">Idioma:</label>
            <select
              id="language-select"
              value={language}
              onChange={(e) => changeLanguage(e.target.value)}
            >
              <option value="pt">Português</option>
              <option value="en">English</option>
            </select>
          </div>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/expenses" element={<Expenses />} />
            <Route path="/revenue" element={<Revenue />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}
