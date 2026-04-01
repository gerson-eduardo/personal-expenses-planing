import { readFileSync } from 'fs'
import type { Expense } from '../../expenses/types'
import type { RevenueItem } from '../../revenue/types'

const parseNumber = (value: string): number => {
  const cleaned = value.trim().replace(/[^0-9,.-]/g, '')
  if (!cleaned) return 0

  // Support Brazilian style: 1.234,56
  const normalized = cleaned
    .replace(/\./g, '')
    .replace(/,/g, '.')

  const parsed = Number(normalized)
  return Number.isNaN(parsed) ? 0 : parsed
}

export function parseExpensesCsv(csv: string): Expense[] {
  const lines = csv.split(/\r?\n/).map((line) => line.trim()).filter(Boolean)
  if (lines.length === 0) return []

  // skip header line
  const [header, ...dataLines] = lines

  return dataLines.map((line, index) => {
    const parts = line.split(';').map((cell) => cell.trim())
    const [descricao, categoria, precoRaw, anoRaw, mesRaw, diaRaw, pagamento, banco] = parts

    return {
      id: index + 1,
      descricao: descricao || 'N/A',
      categoria: categoria || 'outros',
      preco: parseNumber(precoRaw || '0'),
      ano: Number(anoRaw) || 0,
      mes: Number(mesRaw) || 0,
      dia: Number(diaRaw) || 0,
      pagamento: pagamento || 'unknown',
      banco: banco || 'unknown',
    }
  })
}

export function parseRevenueCsv(csv: string): RevenueItem[] {
  const lines = csv.split(/\r?\n/).map((line) => line.trim()).filter(Boolean)
  if (lines.length === 0) return []

  const [header, ...dataLines] = lines

  return dataLines.map((line, index) => {
    const parts = line.split(';').map((cell) => cell.trim())
    const [salarioRaw, bonusRaw, anoRaw, mesRaw] = parts

    return {
      id: index + 1,
      salario: parseNumber(salarioRaw || '0'),
      bonus: parseNumber(bonusRaw || '0'),
      ano: Number(anoRaw) || 0,
      mes: Number(mesRaw) || 0,
    }
  })
}

export function loadExpensesFromCsvPath(path: string): Expense[] {
  const csv = readFileSync(path, { encoding: 'utf-8' })
  return parseExpensesCsv(csv)
}

export function loadRevenueFromCsvPath(path: string): RevenueItem[] {
  const csv = readFileSync(path, { encoding: 'utf-8' })
  return parseRevenueCsv(csv)
}
