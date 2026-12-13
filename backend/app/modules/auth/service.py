from datetime import datetime, timedelta, timezone
import jwt
from pwdlib import PasswordHash
from sqlalchemy import select
from sqlalchemy.exc import IntegrityError
from sqlalchemy.orm import Session
from fastapi import HTTPException, status
from app.core.config import settings
from app.models.user import User

password_hash = PasswordHash.recommended()
DUMMY_HASH = password_hash.hash("not-a-real-password")

def _secret() -> str:
    if not settings.jwt_secret_key or len(settings.jwt_secret_key) < 32:
        raise HTTPException(status_code=503, detail="Autenticação indisponível: configure JWT_SECRET_KEY com pelo menos 32 caracteres aleatórios.")
    return settings.jwt_secret_key

def create_user(db: Session, *, name: str, email: str, password: str) -> User:
    _secret()
    if db.scalar(select(User).where(User.email == email)):
        raise HTTPException(status_code=409, detail="Este e-mail já possui uma conta.")
    user = User(name=name, email=email, password_hash=password_hash.hash(password))
    db.add(user)
    try:
        db.commit()
    except IntegrityError:
        db.rollback()
        raise HTTPException(status_code=409, detail="Este e-mail já possui uma conta.")
    db.refresh(user)
    return user

def authenticate(db: Session, *, email: str, password: str) -> User:
    user = db.scalar(select(User).where(User.email == email))
    valid = password_hash.verify(password, user.password_hash if user else DUMMY_HASH)
    if not user or not valid or not user.is_active:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="E-mail ou senha incorretos.")
    return user

def issue_token(user: User) -> str:
    now = datetime.now(timezone.utc)
    payload = {"sub": str(user.id), "iat": now, "exp": now + timedelta(minutes=settings.jwt_access_token_minutes)}
    return jwt.encode(payload, _secret(), algorithm="HS256")

def get_user_from_token(db: Session, token: str) -> User:
    try:
        payload = jwt.decode(token, _secret(), algorithms=["HS256"])
        user_id = int(payload["sub"])
    except (jwt.InvalidTokenError, KeyError, TypeError, ValueError):
        raise HTTPException(status_code=401, detail="Sessão inválida ou expirada.")
    user = db.get(User, user_id)
    if not user or not user.is_active:
        raise HTTPException(status_code=401, detail="Conta não encontrada ou inativa.")
    return user
