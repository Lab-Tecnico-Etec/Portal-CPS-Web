from typing import Annotated
from fastapi import APIRouter, Depends
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models.user import User
from app.modules.auth.schemas import LoginInput, RegisterInput, TokenResponse, UserRead
from app.modules.auth.service import authenticate, create_user, get_user_from_token, issue_token

router = APIRouter()
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/v1/auth/login")

@router.post("/register", response_model=TokenResponse, status_code=201)
def register(payload: RegisterInput, db: Session = Depends(get_db)):
    user = create_user(db, name=payload.name, email=payload.email, password=payload.password)
    return TokenResponse(access_token=issue_token(user), user=user)

@router.post("/login", response_model=TokenResponse)
def login(payload: LoginInput, db: Session = Depends(get_db)):
    user = authenticate(db, email=payload.email, password=payload.password)
    return TokenResponse(access_token=issue_token(user), user=user)

def current_user(token: Annotated[str, Depends(oauth2_scheme)], db: Session = Depends(get_db)) -> User:
    return get_user_from_token(db, token)

@router.get("/me", response_model=UserRead)
def me(user: Annotated[User, Depends(current_user)]):
    return user
