from typing import Annotated
from fastapi import APIRouter, Depends, HTTPException
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models.user import User
from app.modules.auth.schemas import LoginInput, RegisterInput, TokenResponse, UserRead
from app.modules.auth.service import authenticate, create_user, get_user_from_token, issue_token

router = APIRouter()
bearer_scheme = HTTPBearer(auto_error=False)

@router.post("/register", response_model=TokenResponse, status_code=201)
def register(payload: RegisterInput, db: Session = Depends(get_db)):
    user = create_user(db, name=payload.name, email=payload.email, password=payload.password)
    return TokenResponse(access_token=issue_token(user), user=user)

@router.post("/login", response_model=TokenResponse)
def login(payload: LoginInput, db: Session = Depends(get_db)):
    user = authenticate(db, email=payload.email, password=payload.password)
    return TokenResponse(access_token=issue_token(user), user=user)

def current_user(credentials: Annotated[HTTPAuthorizationCredentials | None, Depends(bearer_scheme)], db: Session = Depends(get_db)) -> User:
    if credentials is None:
        raise HTTPException(status_code=401, detail="Autenticação necessária.", headers={"WWW-Authenticate": "Bearer"})
    return get_user_from_token(db, credentials.credentials)

@router.get("/me", response_model=UserRead)
def me(user: Annotated[User, Depends(current_user)]):
    return user
