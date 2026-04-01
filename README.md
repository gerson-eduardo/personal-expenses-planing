# About
Projeto de gerenciamento de despesas que utiliza dados cadastrados no google sheets para armazenamento e consulta de dados.

### Módulos

- Backend
Java 25 com Quarkus

- BFF
Python com FastAPI

- Frontend
React com TypeScript

- DB
Google Sheets

### Funcionalidades
- Consulta de despesas por mês, ano e total
- filtros de consulta
- Consulta de receita
- Cadastro de despesas
- Cadastro de receita

### Modelo

1 - Despesas

- descricao: str descrição da despesa
- categoria: str categoria da despesa
- preco: float preço da despesa
- ano: int ano da despesa
- mes: int mês da despesa
- dia: int dia da despesa
- pagamento: str tipo de pagamento
- banco: str banco

2 - Receita

- salario: float valor do salário
- bonus: float valor do bônus
- ano: int ano da receita
- mes: int mês da receita