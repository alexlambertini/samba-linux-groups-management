from pydantic import BaseModel
from typing import List

class Group(BaseModel):
    grupo: str
    gid: int
    usuarios: List[str]