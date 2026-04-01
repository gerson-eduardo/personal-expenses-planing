from pydantic import BaseModel

class RevenueItem(BaseModel):
    id: int
    salario: float
    bonus: float
    ano: int
    mes: int