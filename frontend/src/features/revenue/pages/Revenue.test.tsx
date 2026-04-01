/// <reference types="vitest" />
import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Revenue from './Revenue'

describe('Revenue component', () => {
  it('renders page title and initial data', () => {
    render(<Revenue />)

    expect(screen.getByRole('heading', { name: /salário & bônus/i })).toBeInTheDocument()
    expect(screen.getByText(/R\$\s*8\.000,00/)).toBeInTheDocument()
    expect(screen.getByText(/R\$\s*7\.500,00/)).toBeInTheDocument()
  })

  it('opens add modal and inserts a new revenue row', async () => {
    render(<Revenue />)

    const addButton = screen.getByRole('button', { name: /adicionar/i })
    await userEvent.click(addButton)

    const dialog = screen.getByRole('dialog')
    expect(dialog).toBeInTheDocument()

    const dialogUtils = within(dialog)

    const salaryInput = dialogUtils.getByLabelText(/salário/i)
    const bonusInput = dialogUtils.getByLabelText(/bônus/i)
    const yearInput = dialogUtils.getByLabelText(/ano/i)
    const monthInput = dialogUtils.getByLabelText(/mês/i)

    await userEvent.clear(salaryInput)
    await userEvent.type(salaryInput, '10000')
    await userEvent.clear(bonusInput)
    await userEvent.type(bonusInput, '500')
    await userEvent.clear(yearInput)
    await userEvent.type(yearInput, '2026')
    await userEvent.clear(monthInput)
    await userEvent.type(monthInput, '5')

    const submitBtn = dialogUtils.getByRole('button', { name: /adicionar$/i })
    await userEvent.click(submitBtn)

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(screen.getByText(/R\$\s*10\.000,00/)).toBeInTheDocument()
    expect(screen.getByText(/R\$\s*500,00/)).toBeInTheDocument()
  })
})
