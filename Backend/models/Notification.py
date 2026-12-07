from pydantic import BaseModel, Field
from datetime import datetime

class Notifications(BaseModel):
    user_id: str = "" 
    category: str
    message: str
    teacher_id: str = ""   # ← added default empty
    Current_Date: datetime = Field(default_factory=datetime.utcnow)

    model_config = {
        "from_attributes": True
    }
