from pydantic import BaseModel


class ExpenseItem(BaseModel):
    id: int
    descricao: str
    categoria: str
    preco: float
    ano: int
    mes: int
    dia: int
    pagamento: str
    banco: str
