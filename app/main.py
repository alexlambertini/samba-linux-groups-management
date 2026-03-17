from fastapi import FastAPI, Depends
from fastapi.security import OAuth2PasswordBearer
from app.routes import auth, users, groups

app = FastAPI(
    title="Samba + Linux Groups Management API",
    description="API para gerenciar usuários Samba e grupos Linux",
    version="1.0.0"
)

# Dependency
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="auth/login")

@app.get("/")
def read_root():
    return {
        "message": "Bem-vindo à API de Gerenciamento Samba + Grupos Linux",
        "docs": "/docs",
        "health": "/health"
    }

@app.get("/health")
def health_check():
    return {"status": "ok"}

# Incluir rotas
app.include_router(auth.router, prefix="/auth", tags=["Autenticação"])
app.include_router(users.router, prefix="/users", tags=["Usuários"])
app.include_router(groups.router, prefix="/groups", tags=["Grupos"])