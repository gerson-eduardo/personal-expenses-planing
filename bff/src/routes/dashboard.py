from fastapi import APIRouter, Depends, HTTPException, Query
from typing import List, Optional

from src.models.dashboard import CategoryValue, CreditCardBill, RevenueVsExpensesPoint
from src.models.expense import ExpenseItem
from src.models.revenue import RevenueItem
from src.repositories.csv_repository import load_expenses_csv, load_revenue_csv

router = APIRouter(prefix='/dashboard', tags=['dashboard'])


def get_expense_storage() -> List[ExpenseItem]:
    return load_expenses_csv()


def get_revenue_storage() -> List[RevenueItem]:
    return load_revenue_csv()


def aggregate_revenue_vs_expenses(expenses: List[ExpenseItem], revenue: List[RevenueItem], year: int) -> List[RevenueVsExpensesPoint]:
    monthly_expenses = {i: 0.0 for i in range(1, 13)}
    monthly_revenue = {i: 0.0 for i in range(1, 13)}

    for e in expenses:
        if e.ano == year and 1 <= e.mes <= 12:
            monthly_expenses[e.mes] += e.preco

    for r in revenue:
        if r.ano == year and 1 <= r.mes <= 12:
            monthly_revenue[r.mes] += r.salario + r.bonus

    return [
        RevenueVsExpensesPoint(
            mes=str(m).zfill(2),
            expenses=monthly_expenses[m],
            revenue=monthly_revenue[m],
        )
        for m in range(1, 13)
    ]


def aggregate_expenses_by_category(expenses: List[ExpenseItem], year: int) -> List[CategoryValue]:
    totals = {}
    for e in expenses:
        if e.ano == year:
            totals[e.categoria] = totals.get(e.categoria, 0) + e.preco
    return [CategoryValue(categoria=k, value=v) for k, v in sorted(totals.items(), key=lambda item: item[1], reverse=True)]


def monthly_expenses_by_category(expenses: List[ExpenseItem], year: int, month: int) -> List[CategoryValue]:
    totals = {}
    for e in expenses:
        if e.ano == year and e.mes == month:
            totals[e.categoria] = totals.get(e.categoria, 0) + e.preco
    return [CategoryValue(categoria=k, value=v) for k, v in sorted(totals.items(), key=lambda item: item[1], reverse=True)]


def credit_card_bill_by_bank(expenses: List[ExpenseItem], year: int, month: int) -> List[CreditCardBill]:
    totals = {}
    for e in expenses:
        if e.ano == year and e.mes == month and 'credito' in e.pagamento.lower():
            totals[e.banco] = totals.get(e.banco, 0) + e.preco
    return [CreditCardBill(bank=k, value=v) for k, v in sorted(totals.items(), key=lambda item: item[1], reverse=True)]


@router.get('/revenue-vs-expenses', response_model=List[RevenueVsExpensesPoint])
def dashboard_revenue_vs_expenses(
    year: int = Query(..., ge=0),
    expenses: List[ExpenseItem] = Depends(get_expense_storage),
    revenue: List[RevenueItem] = Depends(get_revenue_storage),
):
    return aggregate_revenue_vs_expenses(expenses, revenue, year)


@router.get('/expenses-by-category', response_model=List[CategoryValue])
def dashboard_expenses_by_category(
    year: int = Query(..., ge=0),
    expenses: List[ExpenseItem] = Depends(get_expense_storage),
):
    return aggregate_expenses_by_category(expenses, year)


@router.get('/monthly-expenses-by-category', response_model=List[CategoryValue])
def dashboard_monthly_expenses_by_category(
    year: int = Query(..., ge=0),
    month: int = Query(..., ge=1, le=12),
    expenses: List[ExpenseItem] = Depends(get_expense_storage),
):
    return monthly_expenses_by_category(expenses, year, month)


@router.get('/credit-card-bill', response_model=List[CreditCardBill])
def dashboard_credit_card_bill(
    year: int = Query(..., ge=0),
    month: int = Query(..., ge=1, le=12),
    expenses: List[ExpenseItem] = Depends(get_expense_storage),
):
    return credit_card_bill_by_bank(expenses, year, month)


@router.get('/expense-list', response_model=List[ExpenseItem])
def dashboard_expense_list(
    year: int = Query(..., ge=0),
    month: int = Query(..., ge=1, le=12),
    expenses: List[ExpenseItem] = Depends(get_expense_storage),
):
    return sorted(
        [e for e in expenses if e.ano == year and e.mes == month],
        key=lambda e: (-e.dia, -e.preco),
    )
