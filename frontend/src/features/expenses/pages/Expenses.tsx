import './Expenses.css'

type Expense = {
  id: number
  descricao: string
  categoria: string
  preco: number
  ano: number
  mes: number
  dia: number
  pagamento: string
  banco: string
}

const mockExpenses: Expense[] = [
  { id: 1, descricao: 'Aluguel', categoria: 'Moradia', preco: 1500.0, ano: 2026, mes: 4, dia: 1, pagamento: 'Débito', banco: 'Nubank' },
  { id: 2, descricao: 'Supermercado', categoria: 'Alimentação', preco: 450.25, ano: 2026, mes: 4, dia: 4, pagamento: 'Pix', banco: 'Itaú' },
  { id: 3, descricao: 'Internet', categoria: 'Utilidades', preco: 120.0, ano: 2026, mes: 4, dia: 5, pagamento: 'Cartão', banco: 'Bradesco' },
  { id: 4, descricao: 'Transporte', categoria: 'Mobilidade', preco: 95.5, ano: 2026, mes: 4, dia: 7, pagamento: 'Dinheiro', banco: 'N/A' },
]

function Expenses() {
  return (
    <main className="expenses-page">
      <h1>Despesas</h1>
      <p>Exibição fictícia usando dados de exemplo</p>

      <div className="table-wrapper">
        <table className="expenses-table">
          <thead>
            <tr>
              <th>Descrição</th>
              <th>Categoria</th>
              <th>Preço (R$)</th>
              <th>Ano</th>
              <th>Mês</th>
              <th>Dia</th>
              <th>Pagamento</th>
              <th>Banco</th>
            </tr>
          </thead>
          <tbody>
            {mockExpenses.map((expense) => (
              <tr key={expense.id}>
                <td>{expense.descricao}</td>
                <td>{expense.categoria}</td>
                <td>{expense.preco.toFixed(2)}</td>
                <td>{expense.ano}</td>
                <td>{expense.mes.toString().padStart(2, '0')}</td>
                <td>{expense.dia.toString().padStart(2, '0')}</td>
                <td>{expense.pagamento}</td>
                <td>{expense.banco}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  )
}

export default Expenses
