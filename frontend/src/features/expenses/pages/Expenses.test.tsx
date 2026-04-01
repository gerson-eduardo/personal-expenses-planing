/// <reference types="vitest" />
import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Expenses from './Expenses'

describe('Expenses component', () => {
  it('renders heading and initial expenses', () => {
    render(<Expenses />)

    expect(screen.getByRole('heading', { name: /despesas/i })).toBeInTheDocument()
    expect(screen.getByText(/aluguel/i)).toBeInTheDocument()
    expect(screen.getByText(/supermercado/i)).toBeInTheDocument()
    expect(screen.getByText(/internet/i)).toBeInTheDocument()
  })

  it('filters expenses by search text', async () => {
    render(<Expenses />)

    const searchInput = screen.getByPlaceholderText(/descrição/i)
    await userEvent.type(searchInput, 'Aluguel')

    expect(screen.getByText(/aluguel/i)).toBeInTheDocument()
    expect(screen.queryByText(/supermercado/i)).not.toBeInTheDocument()
  })

  it('opens modal and adds a new expense', async () => {
    render(<Expenses />)

    const addButton = screen.getByRole('button', { name: /adicionar despesa/i })
    await userEvent.click(addButton)

    const dialog = screen.getByRole('dialog')
    const dialogUtils = within(dialog)

    const descriptionInput = dialogUtils.getByLabelText(/descrição/i)
    const categorySelect = dialogUtils.getByLabelText(/categoria/i)
    const priceInput = dialogUtils.getByLabelText(/preço/i)
    const yearInput = dialogUtils.getByLabelText(/ano/i)
    const monthInput = dialogUtils.getByLabelText(/mês/i)
    const dayInput = dialogUtils.getByLabelText(/dia/i)
    const paymentSelect = dialogUtils.getByLabelText(/pagamento/i)
    const bankSelect = dialogUtils.getByLabelText(/banco/i)

    await userEvent.type(descriptionInput, 'Teste automático')
    await userEvent.selectOptions(categorySelect, 'moradia')
    await userEvent.clear(priceInput)
    await userEvent.type(priceInput, '200')
    await userEvent.clear(yearInput)
    await userEvent.type(yearInput, '2026')
    await userEvent.clear(monthInput)
    await userEvent.type(monthInput, '4')
    await userEvent.clear(dayInput)
    await userEvent.type(dayInput, '10')
    await userEvent.selectOptions(paymentSelect, 'pix')
    await userEvent.selectOptions(bankSelect, 'Itaú')

    const submitButton = dialogUtils.getByRole('button', { name: /adicionar$/i })
    await userEvent.click(submitButton)

    expect(screen.getByText(/teste automático/i)).toBeInTheDocument()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
})
