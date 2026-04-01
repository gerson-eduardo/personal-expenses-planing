from pydantic import BaseModel


class RevenueVsExpensesPoint(BaseModel):
    mes: str
    expenses: float
    revenue: float


class CategoryValue(BaseModel):
    categoria: str
    value: float


class CreditCardBill(BaseModel):
    bank: str
    value: float
