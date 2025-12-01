from pydantic import BaseModel
from typing import Optional

# Base schema for creating/updating a todo
class TodoBase(BaseModel):
    title: str
    description: Optional[str] = None
    completed: Optional[bool] = False

# Schema for creating a new todo
class TodoCreate(TodoBase):
    pass

# Schema for updating an existing todo
class TodoUpdate(BaseModel):
    title: str | None = None
    description: str | None = None
    completed: bool | None = None


# Schema for reading todo (including ID)
class TodoOut(TodoBase):
    id: int

    class Config:
        orm_mode = True
