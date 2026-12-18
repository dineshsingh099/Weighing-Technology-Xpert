from fastapi import FastAPI
from src.config.settings import settings
from src.db.connection import Base, engine
from src.routes.userRoutes import user_router

Base.metadata.create_all(bind=engine)

app = FastAPI()

app.include_router(user_router)

@app.get("/")
async def read_root():
    return {"Hello": "World"}
