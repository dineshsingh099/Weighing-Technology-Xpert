from pathlib import Path
from dotenv import load_dotenv
import os


ENV_PATH = Path(__file__).resolve().parents[2] / ".env"
load_dotenv(ENV_PATH, override=True)

class Settings:
    HOST: str = os.getenv("HOST")
    PORT: int = int(os.getenv("PORT"))
    DB_URL: str = os.getenv("DB_URL")

settings = Settings()