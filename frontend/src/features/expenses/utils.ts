import type { Expense } from './types'

export function getUniqueValues<T extends keyof Expense>(items: Expense[], key: T): string[] {
  const values = Array.from(new Set(items.map((expense) => String(expense[key]))))
  return values.sort()
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value)
}
