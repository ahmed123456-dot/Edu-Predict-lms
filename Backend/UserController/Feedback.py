from fastapi import APIRouter, HTTPException
from models.Feedback import Feedback
from models.database import db
from bson import ObjectId
from datetime import datetime

router = APIRouter()

def convert_dates(data: dict):
    for key, value in data.items():
        if isinstance(value, datetime):
            data[key] = value.isoformat()
    return data


# -------------------------------
# CREATE LECTURE
# -------------------------------
@router.post("/Feedback")
async def create_feedback(feedback: Feedback):
    feedback_dict = feedback.model_dump()
    feedback_dict = convert_dates(feedback_dict)

    result = await db.feedback.insert_one(feedback_dict)
    new_feedback = await db.feedback.find_one({"_id": result.inserted_id})

    if not new_feedback:
        raise HTTPException(status_code=500, detail="Feedback was not saved")

    new_feedback["_id"] = str(new_feedback["_id"])

    return {
        "msg": "Feedback Send successfully",
        "Feedback": new_feedback
    }


# -------------------------------
# GET ALL LECTURES
# -------------------------------
@router.get("/Feedback")
async def get_Feedback():
    feedback = []
    async for fed in db.feedback.find():
        fed["_id"] = str(fed["_id"])
        feedback.append(fed)

    return {"Feedbacks": feedback}


# # -------------------------------
# # GET ONE LECTURE
# # -------------------------------
# @router.get("/Leacture/{id}")
# async def get_leacture(id: str):
#     leacture = await db.leactures.find_one({"_id": ObjectId(id)})
#     if not leacture:
#         raise HTTPException(status_code=404, detail="Lecture not found")
    
#     # Convert ObjectId to string for JSON
#     leacture["_id"] = str(leacture["_id"])
#     return {"lecture": leacture}  # return the lecture correctly

# # UPDATE LECTURE
@router.put("/Feedback/{id}")
async def update_Feedback(id: str, updated_Feedback: Feedback):
    updated_dict = updated_Feedback.model_dump()
    updated_dict = convert_dates(updated_dict)

    result = await db.feedback.update_one(
        {"_id": ObjectId(id)},
        {"$set": updated_dict}
    )

    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Feedback not found")

    # get updated lecture
    feedback = await db.feedback.find_one({"_id": ObjectId(id)})
    feedback["_id"] = str(feedback["_id"])

    return {"msg": "Feedback updated successfully", "Feedback": feedback}

# # DELETE LECTURE
@router.delete("/Feedback/{id}")
async def delete_Feedback(id: str):
    feedback = await db.feedback.find_one({"_id": ObjectId(id)})

    if not feedback:
        raise HTTPException(status_code=404, detail="Feedback not found")

    await db.feedback.delete_one({"_id": ObjectId(id)})

    return {"msg": "Feedback deleted successfully"}


