from pydantic import BaseModel, Field
from typing import Optional
from datetime import date, time


class Lecture(BaseModel):
    
    Title: str
    Subject: str
    Description: Optional[str] = None
    Link: str

    # Link to Teacher
    Teacher_ID: str
    Teacher_Name: Optional[str] = None
    Teacher_Email: Optional[str] = None
    Category: Optional[str] = None   # e.g. Math / Science / English

    # Optional lecture status
    

    model_config = {
        "from_attributes": True
    }


from datetime import datetime

class LectureCompletion(BaseModel):
    User_ID: str
    User_Name: str
    Teacher_ID: str
    Lecture_ID: str
    Completed_At: datetime = datetime.utcnow()

    model_config = {
        "from_attributes": True
    }


