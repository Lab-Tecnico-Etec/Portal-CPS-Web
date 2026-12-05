import getpass
import re

from sqlalchemy import select

from app.database import Base, SessionLocal, engine
from app.models import User
from app.security import hash_password

EMAIL_PATTERN = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")


def main() -> None:
    Base.metadata.create_all(bind=engine)
    email = input("E-mail do primeiro administrador: ").strip().lower()
    if not EMAIL_PATTERN.match(email):
        raise SystemExit("E-mail inválido.")
    password = getpass.getpass("Senha (mínimo 12 caracteres): ")
    confirmation = getpass.getpass("Confirme a senha: ")
    if len(password) < 12 or password != confirmation:
        raise SystemExit("Senha inválida ou confirmação diferente.")

    with SessionLocal() as db:
        if db.scalar(select(User).where(User.email == email)):
            raise SystemExit("Já existe um usuário com esse e-mail.")
        db.add(User(email=email, password_hash=hash_password(password), role="admin"))
        db.commit()
    print("Administrador criado. Guarde a senha em um gerenciador seguro.")


if __name__ == "__main__":
    main()
