import jwt
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from jwt.exceptions import InvalidTokenError
from sqlalchemy.orm import Session

from src.config.settings import settings
from src.db.connection import get_db
from src.models.userModel import UserModel

bearer_scheme = HTTPBearer(auto_error=False)


def is_authenticated(
    creds: HTTPAuthorizationCredentials | None = Depends(bearer_scheme),
    db: Session = Depends(get_db),
) -> UserModel:
    unauthorized = HTTPException(status.HTTP_401_UNAUTHORIZED, detail="Unauthorized")

    if not creds:
        raise unauthorized

    try:
        data = jwt.decode(
            creds.credentials,
            settings.SECRET_KEY,
            algorithms=[settings.ALGORITHM],
            options={"require": ["exp"]},
        )
    except InvalidTokenError:
        raise unauthorized

    user_id = data.get("_id")
    if user_id is None:
        raise unauthorized

    user = db.query(UserModel).filter(UserModel.id == user_id).first()
    if not user:
        raise unauthorized

    return user
