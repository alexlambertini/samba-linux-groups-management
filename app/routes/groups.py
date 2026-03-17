from fastapi import APIRouter, HTTPException
from app.services.system import get_groups
from app.schemas.group import Group
from typing import List

router = APIRouter()

@router.get("/", response_model=List[Group])
def list_groups():
    """Lista todos os grupos do sistema"""
    return get_groups()

@router.get("/{name}", response_model=Group)
def get_group(name: str):
    """Busca um grupo específico por nome"""
    groups = get_groups()
    for g in groups:
        if g["grupo"] == name:
            return g
    raise HTTPException(status_code=404, detail="Grupo não encontrado")