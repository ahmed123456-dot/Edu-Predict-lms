from pydantic import BaseModel, Field
from typing import Optional
from datetime import date

class Teacher(BaseModel):
    id: Optional[str] = None
    Name: str
    Email: str
    Category: str
    Description: str
    password: str = Field(min_length=6, max_length=12)
    Status: Optional[str] = None
    Start_Date: Optional[date] = None
    End_Date: Optional[date] = None
    role: int = Field(default=2) 

    model_config = {
        "from_attributes": True
    }
