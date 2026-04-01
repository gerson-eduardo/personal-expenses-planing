import type { Expense } from './types.ts'

export const initialExpenses: Expense[] = [
  { id: 1, descricao: 'Aluguel', categoria: 'Moradia', preco: 1500.0, ano: 2026, mes: 4, dia: 1, pagamento: 'Débito', banco: 'Nubank' },
  { id: 2, descricao: 'Supermercado', categoria: 'Alimentação', preco: 450.25, ano: 2026, mes: 4, dia: 4, pagamento: 'Pix', banco: 'Itaú' },
  { id: 3, descricao: 'Internet', categoria: 'Utilidades', preco: 120.0, ano: 2026, mes: 4, dia: 5, pagamento: 'Cartão', banco: 'Bradesco' },
  { id: 4, descricao: 'Transporte', categoria: 'Mobilidade', preco: 95.5, ano: 2026, mes: 4, dia: 7, pagamento: 'Dinheiro', banco: 'N/A' },
]

export const categoryOptions = [
  'alimentacao',
  'agua',
  'luz',
  'internet',
  'telefone',
  'transporte',
  'cursos',
  'poupanca',
  'saude',
  'streaming',
  'jogo',
  'livross',
  'vestuario',
  'tecnologia',
  'casa',
  'outros',
  'moradia',
  'utilidades',
  'mobilidade',
]

export const paymentOptions = ['credito', 'debito', 'pix']
export const bankOptions = ['Itaú', 'Nubank']
