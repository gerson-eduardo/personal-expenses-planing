import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import './Expenses.css'
import type { Expense } from '../types'
import { initialExpenses, categoryOptions, paymentOptions, bankOptions } from '../data'
import { getUniqueValues } from '../utils'
import { getCategoryLabel, getPaymentLabel } from '../i18nHelpers'
import ExpensesTable from '../components/ExpensesTable'
import ExpensesFilters from '../components/ExpensesFilters'
import AddExpenseModal from '../components/AddExpenseModal'

function Expenses() {
  const { t } = useTranslation()
  const [expenses, setExpenses] = useState<Expense[]>(initialExpenses)
  const [filterYear, setFilterYear] = useState('')
  const [filterMonth, setFilterMonth] = useState('')
  const [filterCategory, setFilterCategory] = useState('')
  const [searchText, setSearchText] = useState('')
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [newExpense, setNewExpense] = useState<Partial<Expense>>({
    descricao: '',
    categoria: '',
    preco: 0,
    ano: new Date().getFullYear(),
    mes: 1,
    dia: 1,
    pagamento: '',
    banco: '',
  })

  const filteredExpenses = expenses.filter((expense) => {
    const matchesYear = !filterYear || String(expense.ano) === filterYear
    const matchesMonth = !filterMonth || String(expense.mes) === filterMonth
    const matchesCategory = !filterCategory || expense.categoria === filterCategory

    const searchLower = searchText.trim().toLowerCase()
    const matchesSearch =
      !searchLower ||
      [expense.descricao, expense.categoria, expense.pagamento, expense.banco, expense.ano.toString(), expense.mes.toString()]
        .join(' ')
        .toLowerCase()
        .includes(searchLower)

    return matchesYear && matchesMonth && matchesCategory && matchesSearch
  })

  const years = getUniqueValues(expenses, 'ano')
  const months = getUniqueValues(expenses, 'mes')
  const categories = getUniqueValues(expenses, 'categoria')

  const resetNewExpense = () => {
    setNewExpense({
      descricao: '',
      categoria: '',
      preco: 0,
      ano: new Date().getFullYear(),
      mes: 1,
      dia: 1,
      pagamento: '',
      banco: '',
    })
  }

  const handleAddExpense = (event: React.FormEvent) => {
    event.preventDefault()

    if (!newExpense.descricao || !newExpense.categoria || !newExpense.pagamento || !newExpense.banco) {
      alert(t('requiredFields'))
      return
    }

    const nextId = Math.max(0, ...expenses.map((item) => item.id)) + 1
    const expense: Expense = {
      id: nextId,
      descricao: newExpense.descricao,
      categoria: newExpense.categoria,
      preco: Number(newExpense.preco),
      ano: Number(newExpense.ano),
      mes: Number(newExpense.mes),
      dia: Number(newExpense.dia),
      pagamento: newExpense.pagamento,
      banco: newExpense.banco,
    }

    setExpenses((prev) => [expense, ...prev])
    setIsDialogOpen(false)
    resetNewExpense()
  }

  return (
    <main className="expenses-page">
      <div className="top-row">
        <div>
          <h1>{t('expenses')}</h1>
          <p>{t('variableExpenses')} de exemplo</p>
        </div>
        <button className="add-button" onClick={() => setIsDialogOpen(true)}>{t('addExpense')}</button>
      </div>

      <ExpensesFilters
        years={years}
        months={months}
        categories={categories}
        filterYear={filterYear}
        filterMonth={filterMonth}
        filterCategory={filterCategory}
        searchText={searchText}
        onSearchTextChange={setSearchText}
        onFilterYearChange={setFilterYear}
        onFilterMonthChange={setFilterMonth}
        onFilterCategoryChange={setFilterCategory}
        t={t}
        getCategoryLabel={(category) => getCategoryLabel(t, category)}
      />

      <ExpensesTable
        expenses={filteredExpenses}
        t={t}
        getCategoryLabel={(category) => getCategoryLabel(t, category)}
        getPaymentLabel={(payment) => getPaymentLabel(t, payment)}
      />

      <AddExpenseModal
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        expense={newExpense}
        setExpense={setNewExpense}
        onSubmit={handleAddExpense}
        t={t}
        categoryOptions={categoryOptions}
        paymentOptions={paymentOptions}
        bankOptions={bankOptions}
      />
    </main>
  )
}

export default Expenses
