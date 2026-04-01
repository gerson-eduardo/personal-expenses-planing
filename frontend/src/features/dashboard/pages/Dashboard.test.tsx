/// <reference types="vitest" />
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { readFileSync } from 'fs'
import { join } from 'path'
import Dashboard from './Dashboard'
import { parseExpensesCsv, parseRevenueCsv } from '../dataLoader'

describe('Dashboard page', () => {
  it('renders dashboard title and charts', () => {
    render(<Dashboard />)

    expect(screen.getByRole('heading', { name: /dashboard|painel/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /revenue x expenses|receita x despesas/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /expenses by category|despesas por categoria/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /monthly expense by category|despesa mensal por categoria/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /credit card bill|fatura do cartão de crédito/i })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /expense list|lista de despesas/i })).toBeInTheDocument()
  })

  it('can load user CSV data and render actual rows', () => {
    const expensesCsv = readFileSync(join(process.cwd(), '../data/despesas.csv'), 'utf8')
    const revenueCsv = readFileSync(join(process.cwd(), '../data/receita.csv'), 'utf8')

    const expenses = parseExpensesCsv(expensesCsv)
    const revenue = parseRevenueCsv(revenueCsv)

    render(<Dashboard expenses={expenses} revenue={revenue} />)

    expect(screen.getByRole('heading', { name: /dashboard|painel/i })).toBeInTheDocument()
    expect(screen.getByText(/guarda roupa 9\/12/i)).toBeInTheDocument()
    expect(screen.getAllByRole('row').length).toBeGreaterThan(1)
  })
})
