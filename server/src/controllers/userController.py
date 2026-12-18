from datetime import datetime, timedelta, timezone

import jwt
from fastapi import HTTPException, status
from pwdlib import PasswordHash
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from src.config.settings import settings
from src.models.userModel import UserModel
from src.schemas.userSchema import LoginSchema, UserSchema

password_hash = PasswordHash.recommended()
DUMMY_HASH = password_hash.hash("dummy-password-for-timing")


def get_password_hash(password: str) -> str:
    return password_hash.hash(password)


def verify_password(plain_password: str, hashed_password: str) -> bool:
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
    invalid = HTTPException(status.HTTP_401_UNAUTHORIZED, detail="Invalid email or password")

    user = db.query(UserModel).filter(UserModel.email == body.email).first()
    if not user:
        verify_password(body.password, DUMMY_HASH)
        raise invalid

    try:
        is_valid = verify_password(body.password, user.hashed_password)
    except Exception:
        is_valid = False

    if not is_valid:
        raise invalid

    expires_at = datetime.now(timezone.utc) + timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)

    token = jwt.encode(
        {"_id": user.id, "exp": expires_at},
        settings.SECRET_KEY,
        algorithm=settings.ALGORITHM,
    )

    return {"token": token}
