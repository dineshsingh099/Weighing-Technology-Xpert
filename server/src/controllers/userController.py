from fastapi import HTTPException, status
from pwdlib import PasswordHash
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session

from src.models.userModel import UserModel
from src.schemas.userSchema import UserSchema

password_hash = PasswordHash.recommended()


def get_password_hash(password: str) -> str:
    return password_hash.hash(password)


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
