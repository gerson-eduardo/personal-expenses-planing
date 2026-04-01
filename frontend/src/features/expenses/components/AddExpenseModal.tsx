import type { Expense } from '../types'
import type { TFunction } from 'i18next'

type AddExpenseModalProps = {
  isOpen: boolean
  onClose: () => void
  expense: Partial<Expense>
  setExpense: (expense: Partial<Expense>) => void
  onSubmit: (event: React.FormEvent) => void
  t: TFunction
  categoryOptions: string[]
  paymentOptions: string[]
  bankOptions: string[]
}

export default function AddExpenseModal({
  isOpen,
  onClose,
  expense,
  setExpense,
  onSubmit,
  t,
  categoryOptions,
  paymentOptions,
  bankOptions,
}: AddExpenseModalProps) {
  if (!isOpen) return null

  return (
    <div className="dialog-overlay" role="dialog" aria-modal="true">
      <div className="dialog-box">
        <h2>{t('addExpense')}</h2>
        <form onSubmit={onSubmit} className="dialog-form">
          <label>
            {t('description')}
            <input
              value={expense.descricao || ''}
              onChange={(e) => setExpense({ ...expense, descricao: e.target.value })}
              required
            />
          </label>

          <label>
            {t('category')}
            <select
              value={expense.categoria || ''}
              onChange={(e) => setExpense({ ...expense, categoria: e.target.value })}
              required
            >
              <option value="" disabled>
                {t('selectCategory')}
              </option>
              {categoryOptions.map((category) => (
                <option key={category} value={category}>
                  {t(`categories.${category}`)}
                </option>
              ))}
            </select>
          </label>

          <label>
            {t('price')}
            <input
              type="number"
              step="0.01"
              value={expense.preco ?? 0}
              onChange={(e) => setExpense({ ...expense, preco: Number(e.target.value) })}
              required
            />
          </label>

          <label>
            {t('year')}
            <input
              type="number"
              value={expense.ano ?? new Date().getFullYear()}
              onChange={(e) => setExpense({ ...expense, ano: Number(e.target.value) })}
              required
            />
          </label>

          <label>
            {t('month')}
            <input
              type="number"
              min={1}
              max={12}
              value={expense.mes ?? 1}
              onChange={(e) => setExpense({ ...expense, mes: Number(e.target.value) })}
              required
            />
          </label>

          <label>
            {t('day')}
            <input
              type="number"
              min={1}
              max={31}
              value={expense.dia ?? 1}
              onChange={(e) => setExpense({ ...expense, dia: Number(e.target.value) })}
              required
            />
          </label>

          <label>
            {t('payment')}
            <select
              value={expense.pagamento || ''}
              onChange={(e) => setExpense({ ...expense, pagamento: e.target.value })}
              required
            >
              <option value="" disabled>
                {t('selectPayment')}
              </option>
              {paymentOptions.map((payment) => (
                <option key={payment} value={payment}>
                  {t(`payments.${payment}`)}
                </option>
              ))}
            </select>
          </label>

          <label>
            {t('bank')}
            <select
              value={expense.banco || ''}
              onChange={(e) => setExpense({ ...expense, banco: e.target.value })}
              required
            >
              <option value="" disabled>
                {t('selectBank')}
              </option>
              {bankOptions.map((bank) => (
                <option key={bank} value={bank}>
                  {bank}
                </option>
              ))}
            </select>
          </label>

          <div className="dialog-actions">
            <button type="button" onClick={() => { onClose(); }}>
              {t('cancel')}
            </button>
            <button type="submit">{t('add')}</button>
          </div>
        </form>
      </div>
    </div>
  )
}
