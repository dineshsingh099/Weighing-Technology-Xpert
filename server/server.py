import uvicorn

from src.config.settings import settings
from src.db.connection import Base, engine

Base.metadata.create_all(bind=engine)

if __name__ == "__main__":
    uvicorn.run("src.main:app", host=settings.HOST, port=settings.PORT, reload=True)