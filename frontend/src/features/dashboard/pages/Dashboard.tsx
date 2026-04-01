import { useMemo, useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts'
import type { Expense } from '../../expenses/types'
import type { RevenueItem } from '../../revenue/types'
import { initialExpenses } from '../../expenses/data'
import { initialRevenue } from '../../revenue/data'

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#AA336A']

interface DashboardProps {
  expenses?: Expense[]
  revenue?: RevenueItem[]
}

function aggregateExpensesByCategory(expenses: Expense[]) {
  const map = new Map<string, number>()
  for (const item of expenses) {
    map.set(item.categoria, (map.get(item.categoria) ?? 0) + item.preco)
  }
  return Array.from(map, ([categoria, value]) => ({ categoria, value })).sort((a, b) => b.value - a.value)
}

function aggregateMonthlyExpenses(expenses: Expense[], year: number) {
  const result = Array.from({ length: 12 }, (_, i) => ({ mes: String(i + 1).padStart(2, '0'), expenses: 0 }))
  for (const item of expenses) {
    if (item.ano === year) {
      const idx = item.mes - 1
      result[idx].expenses += item.preco
    }
  }
  return result
}

function aggregateMonthlyRevenue(revenue: RevenueItem[], year: number) {
  const result = Array.from({ length: 12 }, (_, i) => ({ mes: String(i + 1).padStart(2, '0'), revenue: 0 }))
  for (const item of revenue) {
    if (item.ano === year) {
      const idx = item.mes - 1
      result[idx].revenue += item.salario + item.bonus
    }
  }
  return result
}

function expensesByCategoryForMonth(expenses: Expense[], year: number, month: number) {
  const map = new Map<string, number>()
  const costCenter = expenses.filter((item) => item.ano === year && item.mes === month)
  for (const item of costCenter) {
    map.set(item.categoria, (map.get(item.categoria) ?? 0) + item.preco)
  }
  return Array.from(map, ([categoria, value]) => ({ categoria, value })).sort((a, b) => b.value - a.value)
}

function creditCardBillByBank(expenses: Expense[], year: number, month: number) {
  const map = new Map<string, number>()
  const filtered = expenses.filter(
    (item) => item.ano === year && item.mes === month && item.pagamento.toLowerCase().includes('cart')
  )
  for (const item of filtered) {
    map.set(item.banco, (map.get(item.banco) ?? 0) + item.preco)
  }
  return Array.from(map, ([bank, value]) => ({ bank, value }))
}

export default function Dashboard({ expenses = initialExpenses, revenue = initialRevenue }: DashboardProps) {
  const { t } = useTranslation()
  const [selectedYear, setSelectedYear] = useState<number>(2026)
  const [selectedMonth, setSelectedMonth] = useState<number>(4)

  const years = useMemo(() => {
    const y = new Set<number>()
    expenses.forEach((item) => y.add(item.ano))
    revenue.forEach((item) => y.add(item.ano))
    return Array.from(y).sort((a, b) => b - a)
  }, [expenses, revenue])

  const months = useMemo(() => Array.from({ length: 12 }, (_, i) => i + 1), [])

  const monthlyComparative = useMemo(() => {
    const expenseSeries = aggregateMonthlyExpenses(initialExpenses, selectedYear)
    const revenueSeries = aggregateMonthlyRevenue(initialRevenue, selectedYear)
    return expenseSeries.map((item) => ({
      mes: item.mes,
      expenses: item.expenses,
      revenue: revenueSeries.find((r) => r.mes === item.mes)?.revenue ?? 0,
    }))
  }, [selectedYear])

  const yearlyCategory = useMemo(() => aggregateExpensesByCategory(expenses.filter((item) => item.ano === selectedYear)), [expenses, selectedYear])

  const monthlyCategory = useMemo(() => expensesByCategoryForMonth(expenses, selectedYear, selectedMonth), [expenses, selectedYear, selectedMonth])

  const cardioCredit = useMemo(() => creditCardBillByBank(expenses, selectedYear, selectedMonth), [expenses, selectedYear, selectedMonth])

  const expenseList = useMemo(
    () =>
      expenses
        .filter((item) => item.ano === selectedYear && item.mes === selectedMonth)
        .sort((a, b) => b.dia - a.dia || b.preco - a.preco),
    [expenses, selectedYear, selectedMonth]
  )

  return (
    <main className="expenses-page">
      <div className="top-row">
        <h1>{t('dashboard')}</h1>
        <div className="filters">
          <div className="filter-group">
            <label htmlFor="year">{t('year')}</label>
            <select id="year" value={selectedYear} onChange={(e) => setSelectedYear(Number(e.target.value))}>
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>
          <div className="filter-group">
            <label htmlFor="month">{t('month')}</label>
            <select id="month" value={selectedMonth} onChange={(e) => setSelectedMonth(Number(e.target.value))}>
              {months.map((month) => (
                <option key={month} value={month}>
                  {String(month).padStart(2, '0')}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <section style={{ display: 'grid', gap: '24px' }}>
        <div style={{ minHeight: 340, background: 'var(--card)', padding: 16, borderRadius: 10 }}>
          <h2>{t('revenueVsExpenses') || 'Revenue x Expenses'}</h2>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={monthlyComparative} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="mes" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="revenue" name={t('revenue')} fill="#0088FE" />
              <Line type="monotone" dataKey="expenses" name={t('expenses')} stroke="#FF8042" strokeWidth={3} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={{ minHeight: 340, background: 'var(--card)', padding: 16, borderRadius: 10 }}>
          <h2>{t('expensesByCategory') || 'Expenses by category'}</h2>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={yearlyCategory} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="categoria" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" name={t('expenses')} fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
          <div style={{ background: 'var(--card)', padding: 16, borderRadius: 10 }}>
            <h2>{t('monthlyExpensesByCategory') || 'Monthly expense by category'}</h2>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={monthlyCategory} margin={{ top: 10, right: 16, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="categoria" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" name={t('expenses')} fill="#00C49F" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div style={{ background: 'var(--card)', padding: 16, borderRadius: 10 }}>
            <h2>{t('creditCardBill')}</h2>
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie data={cardioCredit} dataKey="value" nameKey="bank" innerRadius={50} outerRadius={95} label>
                  {cardioCredit.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div style={{ background: 'var(--card)', padding: 16, borderRadius: 10 }}>
          <h2>{t('expenseList')}</h2>
          <div className="table-wrapper">
            <table className="expenses-table">
              <thead>
                <tr>
                  <th>{t('day')}</th>
                  <th>{t('description')}</th>
                  <th>{t('category')}</th>
                  <th>{t('price')}</th>
                  <th>{t('payment')}</th>
                  <th>{t('bank')}</th>
                </tr>
              </thead>
              <tbody>
                {expenseList.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="empty-row">
                      {t('noExpenses')}
                    </td>
                  </tr>
                ) : (
                  expenseList.map((item) => (
                    <tr key={item.id}>
                      <td>{String(item.dia).padStart(2, '0')}</td>
                      <td>{item.descricao}</td>
                      <td>{item.categoria}</td>
                      <td>{item.preco.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</td>
                      <td>{item.pagamento}</td>
                      <td>{item.banco}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  )
}
