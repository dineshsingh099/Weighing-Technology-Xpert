from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from src.controllers.userController import register
from src.db.connection import get_db
from src.schemas.userSchema import UserResponseSchema, UserSchema

user_router = APIRouter(prefix="/user", tags=["User"])


@user_router.post(
    "/register",
    response_model=UserResponseSchema,
    status_code=status.HTTP_201_CREATED,
)
def register_user(body: UserSchema, db: Session = Depends(get_db)):
    return register(body, db)
