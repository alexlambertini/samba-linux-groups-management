from fastapi import APIRouter
from app.services.system import get_samba_users, map_users_with_groups, get_groups
from app.schemas.user import User
from typing import List

router = APIRouter()

@router.get("/", response_model=List[str])
def list_users():
    """Lista todos os usuários Samba"""
    return get_samba_users()

@router.get("/{username}/groups")
def user_groups(username: str):
    """Lista grupos de um usuário específico"""
    groups = get_groups()
    result = [g["grupo"] for g in groups if username in g["usuarios"]]
    return {"usuario": username, "grupos": result}

@router.get("/dashboard/users", response_model=List[User])
def dashboard_users():
    """Retorna usuários Samba com seus grupos (endpoint principal para frontend)"""
    return map_users_with_groups()

@router.get("/search")
def search(user: str = None, group: str = None):
    """Busca usuários por nome ou por grupo"""
    data = map_users_with_groups()

    if user:
        data = [u for u in data if user in u["usuario"]]

    if group:
        data = [u for u in data if group in u["grupos"]]

    return data