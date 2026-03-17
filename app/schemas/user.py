from pydantic import BaseModel
from typing import List

class User(BaseModel):
    usuario: str
    grupos: List[str]