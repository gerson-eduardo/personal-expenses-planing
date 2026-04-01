import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import type { RevenueItem } from '../types'
import { initialRevenue } from '../data'
import '../../expenses/pages/Expenses.css'

export default function Revenue() {
  const { t } = useTranslation()
  const [revenueItems, setRevenueItems] = useState<RevenueItem[]>(initialRevenue)
  const [dialogOpen, setDialogOpen] = useState(false)
  const [newItem, setNewItem] = useState<Partial<RevenueItem>>({
    salario: 0,
    bonus: 0,
    ano: new Date().getFullYear(),
    mes: 1,
  })

  const openDialog = () => setDialogOpen(true)
  const closeDialog = () => setDialogOpen(false)

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()

    if (newItem.salario == null || newItem.bonus == null || newItem.ano == null || newItem.mes == null) return

    const nextId = Math.max(0, ...revenueItems.map((item) => item.id)) + 1
    setRevenueItems((prev) => [
      {
        id: nextId,
        salario: Number(newItem.salario),
        bonus: Number(newItem.bonus),
        ano: Number(newItem.ano),
        mes: Number(newItem.mes),
      },
      ...prev,
    ])

    setNewItem({ salario: 0, bonus: 0, ano: new Date().getFullYear(), mes: 1 })
    closeDialog()
  }

  return (
    <main className="expenses-page">
      <div className="top-row">
        <div>
          <h1>{t('salary')} & {t('bonus')}</h1>
          <p>{t('variableExpenses')}</p>
        </div>
        <button className="add-button" onClick={openDialog}>{t('add')}</button>
      </div>

      <div className="table-wrapper">
        <table className="expenses-table">
          <thead>
            <tr>
              <th>{t('salary')}</th>
              <th>{t('bonus')}</th>
              <th>{t('year')}</th>
              <th>{t('month')}</th>
            </tr>
          </thead>
          <tbody>
            {revenueItems.length === 0 ? (
              <tr>
                <td colSpan={4} className="empty-row">
                  {t('noExpenses')}
                </td>
              </tr>
            ) : (
              revenueItems.map((item) => (
                <tr key={item.id}>
                  <td>{item.salario.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</td>
                  <td>{item.bonus.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</td>
                  <td>{item.ano}</td>
                  <td>{String(item.mes).padStart(2, '0')}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {dialogOpen && (
        <div className="dialog-overlay" role="dialog" aria-modal="true">
          <div className="dialog-box">
            <h2>{t('add')} {t('salary')}</h2>
            <form className="dialog-form" onSubmit={handleSubmit}>
              <label>
                {t('salary')}
                <input
                  type="number"
                  value={newItem.salario ?? 0}
                  onChange={(e) => setNewItem({ ...newItem, salario: Number(e.target.value) })}
                  required
                />
              </label>

              <label>
                {t('bonus')}
                <input
                  type="number"
                  value={newItem.bonus ?? 0}
                  onChange={(e) => setNewItem({ ...newItem, bonus: Number(e.target.value) })}
                  required
                />
              </label>

              <label>
                {t('year')}
                <input
                  type="number"
                  value={newItem.ano ?? new Date().getFullYear()}
                  onChange={(e) => setNewItem({ ...newItem, ano: Number(e.target.value) })}
                  required
                />
              </label>

              <label>
                {t('month')}
                <input
                  type="number"
                  min={1}
                  max={12}
                  value={newItem.mes ?? 1}
                  onChange={(e) => setNewItem({ ...newItem, mes: Number(e.target.value) })}
                  required
                />
              </label>

              <div className="dialog-actions">
                <button type="button" onClick={closeDialog}>
                  {t('cancel')}
                </button>
                <button type="submit">{t('add')}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  )
}
