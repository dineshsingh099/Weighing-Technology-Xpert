from fastapi import APIRouter, Depends, status
from sqlalchemy.orm import Session

from src.controllers.userController import login, register
from src.db.connection import get_db
from src.middlewares.auth import is_authenticated
from src.models.userModel import UserModel
from src.schemas.userSchema import LoginSchema, UserResponseSchema, UserSchema

user_router = APIRouter(prefix="/user", tags=["User"])


@user_router.post(
    "/register",
    response_model=UserResponseSchema,
    status_code=status.HTTP_201_CREATED,
)
def register_user(body: UserSchema, db: Session = Depends(get_db)):
    return register(body, db)


@user_router.post(
    "/login",
    status_code=status.HTTP_200_OK,
)
def login_user(body: LoginSchema, db: Session = Depends(get_db)):
    return login(body, db)


@user_router.get(
    "/is_auth",
    status_code=status.HTTP_200_OK,
    response_model=UserResponseSchema,
)
def is_auth(user: UserModel = Depends(is_authenticated)):
    return user
