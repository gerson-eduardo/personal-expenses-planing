from fastapi import APIRouter, Depends, HTTPException, Query
from typing import List, Optional

from src.models.expense import ExpenseItem
from src.repositories.csv_repository import load_expenses_csv

router = APIRouter(prefix='/expenses', tags=['expenses'])


def get_expense_storage() -> List[ExpenseItem]:
    return load_expenses_csv()


@router.get('', response_model=List[ExpenseItem])
def list_expenses(
    year: Optional[int] = Query(None, ge=0),
    month: Optional[int] = Query(None, ge=1, le=12),
    storage: List[ExpenseItem] = Depends(get_expense_storage),
):
    result = storage

    if year is not None:
        result = [item for item in result if item.ano == year]

    if month is not None:
        if year is None:
            raise HTTPException(status_code=400, detail='year is required when using month filter')
        result = [item for item in result if item.mes == month]

    return result


@router.get('{year}', response_model=List[ExpenseItem])
def expenses_by_year(year: int, storage: List[ExpenseItem] = Depends(get_expense_storage)):
    return [item for item in storage if item.ano == year]


@router.get('{year}/{month}', response_model=List[ExpenseItem])
def expenses_by_year_month(year: int, month: int, storage: List[ExpenseItem] = Depends(get_expense_storage)):
    if month < 1 or month > 12:
        raise HTTPException(status_code=400, detail='month must be between 1 and 12')
    return [item for item in storage if item.ano == year and item.mes == month]
