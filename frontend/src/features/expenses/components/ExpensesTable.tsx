import type { Expense } from '../types'
import { formatCurrency } from '../utils'
import type { TFunction } from 'i18next'

type ExpensesTableProps = {
  expenses: Expense[]
  t: TFunction
  getCategoryLabel: (category: string) => string
  getPaymentLabel: (payment: string) => string
}

export default function ExpensesTable({ expenses, t, getCategoryLabel, getPaymentLabel }: ExpensesTableProps) {
  return (
    <div className="table-wrapper">
      <table className="expenses-table">
        <thead>
          <tr>
            <th>{t('description')}</th>
            <th>{t('category')}</th>
            <th>{t('price')} (BRL)</th>
            <th>{t('year')}</th>
            <th>{t('month')}</th>
            <th>{t('day')}</th>
            <th>{t('payment')}</th>
            <th>{t('bank')}</th>
          </tr>
        </thead>
        <tbody>
          {expenses.length === 0 ? (
            <tr>
              <td colSpan={8} className="empty-row">
                {t('noExpenses')}
              </td>
            </tr>
          ) : (
            expenses.map((expense) => (
              <tr key={expense.id}>
                <td className="truncate" title={expense.descricao}>{expense.descricao}</td>
                <td className="truncate" title={getCategoryLabel(expense.categoria)}>{getCategoryLabel(expense.categoria)}</td>
                <td>{formatCurrency(expense.preco)}</td>
                <td>{expense.ano}</td>
                <td>{String(expense.mes).padStart(2, '0')}</td>
                <td>{String(expense.dia).padStart(2, '0')}</td>
                <td className="truncate" title={getPaymentLabel(expense.pagamento)}>{getPaymentLabel(expense.pagamento)}</td>
                <td className="truncate" title={expense.banco}>{expense.banco}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}
