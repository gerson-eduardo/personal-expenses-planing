from fastapi import FastAPI

from src.routes.dashboard import router as dashboard_router
from src.routes.expenses import router as expenses_router
from src.routes.revenue import router as revenue_router

app = FastAPI(title='Personal Expenses BFF', version='1.0.0')

app.include_router(revenue_router)
app.include_router(expenses_router)
app.include_router(dashboard_router)

@app.get('/health')
def health_check():
    return {'status': 'ok'}

def main():
    import uvicorn

    uvicorn.run('main:app', host='0.0.0.0', port=3000, log_level='info', reload=False)

if __name__ == '__main__':
    main()