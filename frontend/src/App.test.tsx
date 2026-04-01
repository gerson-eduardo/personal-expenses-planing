/// <reference types="vitest" />
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

describe('App navigation and language switch', () => {
  it('shows header links and can switch to revenue page', async () => {
    render(<App />)

    const expensesLink = screen.getByRole('link', { name: /despesas/i })
    const revenueLink = screen.getByRole('link', { name: /receitas/i })

    expect(expensesLink).toBeInTheDocument()
    expect(revenueLink).toBeInTheDocument()

    await userEvent.click(revenueLink)
    expect(screen.getByRole('heading', { name: /salário\s*&\s*bônus/i })).toBeInTheDocument()
  })

  it('changes language via selector to English', async () => {
    render(<App />)

    const select = screen.getByLabelText(/Idioma/i)
    await userEvent.selectOptions(select, 'en')

    expect(screen.getByText(/Expenses/i)).toBeInTheDocument()
  })
})
