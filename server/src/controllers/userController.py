from fastapi import HTTPException, status, Request
from pwdlib import PasswordHash
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from src.models.userModel import UserModel
from src.schemas.userSchema import UserSchema, LoginSchema
import jwt
from jwt.exceptions import InvalidTokenError

from src.config.settings import settings
from datetime import datetime, timedelta, timezone

password_hash = PasswordHash.recommended()

def get_password_hash(password: str) -> str:
    return password_hash.hash(password)

def verify_password(plain_password: str, hashed_password: str):
    return password_hash.verify(plain_password, hashed_password)

def register(body: UserSchema, db: Session):
    if db.query(UserModel).filter(UserModel.email == body.email).first():
        raise HTTPException(status.HTTP_409_CONFLICT, detail="User already exists")

    if db.query(UserModel).filter(UserModel.phone == body.phone).first():
        raise HTTPException(status.HTTP_409_CONFLICT, detail="Phone number already exists")

    new_user = UserModel(
        name=body.name,
        company_name=body.company_name,
        email=body.email,
        phone=body.phone,
        hashed_password=get_password_hash(body.password),
    )

    db.add(new_user)
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(status.HTTP_409_CONFLICT, detail="User already exists")

    db.refresh(new_user)
    return new_user


def login(body: LoginSchema, db: Session):

    user = db.query(UserModel).filter(UserModel.email == body.email).first()

    if not user:
        raise HTTPException(status.HTTP_404_NOT_FOUND, detail="User not found")

    try:
        is_valid = verify_password(body.password, user.hashed_password)
    except Exception:
        is_valid = False

    if not is_valid:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, detail="Incorrect password")

    exp_time = datetime.now(timezone.utc) + timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)

    token = jwt.encode(
        {"_id": user.id, "exp": exp_time.timestamp()},
        settings.SECRET_KEY,
        algorithm=settings.ALGORITHM,
    )

    return {"token": token}


def is_authenticated(request: Request, db: Session):
    try:
        token = request.headers.get("Authorization")
        if not token:
            raise HTTPException(status.HTTP_401_UNAUTHORIZED, detail="you are unauthorized")

        token = token.split(" ")[-1]

        data = jwt.decode(token, settings.SECRET_KEY, algorithms=[settings.ALGORITHM])

        user_id = data.get("_id")

        user = db.query(UserModel).filter(UserModel.id == user_id).first()

        if not user:
            raise HTTPException(status.HTTP_401_UNAUTHORIZED, detail="unauthorized")

        return user

    except InvalidTokenError:
        raise HTTPException(status.HTTP_401_UNAUTHORIZED, detail="unauthorized")