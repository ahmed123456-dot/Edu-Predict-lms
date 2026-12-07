from pydantic import BaseModel, Field
from datetime import datetime

class Feedback(BaseModel):
    Student_ID: str
    Student_Name: str
    category: str
    feedback: str
    Current_Date: datetime = Field(default_factory=datetime.utcnow)

    model_config = {
        "from_attributes": True
    }
