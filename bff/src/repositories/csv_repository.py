from pathlib import Path
from typing import List

from src.models.expense import ExpenseItem
from src.models.revenue import RevenueItem

BASE_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = BASE_DIR / 'data'
REVENUE_CSV = DATA_DIR / 'receita.csv'
EXPENSES_CSV = DATA_DIR / 'despesas.csv'

def parse_money(value: str) -> float:
    if value is None:
        return 0.0
    normalized = value.strip().replace('R$', '').replace('r$', '').replace('.', '').replace(',', '.').strip()
    try:
        return float(normalized) if normalized != '' else 0.0
    except ValueError:
        raise ValueError(f"Invalid money value: {value}")


def load_revenue_csv(path: Path = REVENUE_CSV) -> List[RevenueItem]:
    if not path.exists():
        return []

    lines = path.read_text(encoding='utf-8').splitlines()
    if not lines:
        return []

    items: List[RevenueItem] = []
    for idx, line in enumerate(lines[1:], start=1):
        if not line.strip():
            continue

        parts = [p.strip() for p in line.split(';')]
        if len(parts) < 4:
            continue

        salario_raw, bonus_raw, ano_raw, mes_raw = parts[:4]

        items.append(
            RevenueItem(
                id=idx,
                salario=parse_money(salario_raw),
                bonus=parse_money(bonus_raw),
                ano=int(ano_raw) if ano_raw.isdigit() else 0,
                mes=int(mes_raw) if mes_raw.isdigit() else 0,
            )
        )

    return items

def load_expenses_csv(path: Path = EXPENSES_CSV) -> List[ExpenseItem]:
    if not path.exists():
        return []

    lines = path.read_text(encoding='utf-8').splitlines()
    if not lines:
        return []

    items: List[ExpenseItem] = []
    for idx, line in enumerate(lines[1:], start=1):
        if not line.strip():
            continue

        parts = [p.strip() for p in line.split(';')]
        if len(parts) < 8:
            continue

        description, category, price_raw, year_raw, month_raw, day_raw, payment, bank = parts[:8]

        items.append(
            ExpenseItem(
                id=idx,
                descricao=description or '',
                categoria=category or '',
                preco=parse_money(price_raw),
                ano=int(year_raw) if year_raw.isdigit() else 0,
                mes=int(month_raw) if month_raw.isdigit() else 0,
                dia=int(day_raw) if day_raw.isdigit() else 0,
                pagamento=payment or '',
                banco=bank or '',
            )
        )

    return items
