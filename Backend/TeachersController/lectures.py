from fastapi import APIRouter, HTTPException
from models.leacture import Lecture, LectureCompletion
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
@router.post("/Leacture/")
async def create_leacture(leacture: Lecture):
    lecture_dict = leacture.model_dump()
    lecture_dict = convert_dates(lecture_dict)

    result = await db.leactures.insert_one(lecture_dict)
    new_lecture = await db.leactures.find_one({"_id": result.inserted_id})

    if not new_lecture:
        raise HTTPException(status_code=500, detail="Lecture was not saved")

    new_lecture["_id"] = str(new_lecture["_id"])

    return {
        "msg": "Lecture created successfully",
        "lecture": new_lecture
    }


# -------------------------------
# GET ALL LECTURES
# -------------------------------
@router.get("/Leacture/")
async def get_leactures():
    lectures = []
    async for lec in db.leactures.find():
        lec["_id"] = str(lec["_id"])
        lectures.append(lec)

    return {"Lectures": lectures}


# -------------------------------
# GET ONE LECTURE
# -------------------------------
@router.get("/Leacture/{id}")
async def get_leacture(id: str):
    leacture = await db.leactures.find_one({"_id": ObjectId(id)})
    if not leacture:
        raise HTTPException(status_code=404, detail="Lecture not found")
    
    # Convert ObjectId to string for JSON
    leacture["_id"] = str(leacture["_id"])
    return {"lecture": leacture}  # return the lecture correctly

# UPDATE LECTURE
@router.put("/Lecture/{id}")
async def update_lecture(id: str, updated_lecture: Lecture):
    updated_dict = updated_lecture.model_dump()
    updated_dict = convert_dates(updated_dict)

    result = await db.leactures.update_one(
        {"_id": ObjectId(id)},
        {"$set": updated_dict}
    )

    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Lecture not found")

    # get updated lecture
    lecture = await db.leactures.find_one({"_id": ObjectId(id)})
    lecture["_id"] = str(lecture["_id"])

    return {"msg": "Lecture updated successfully", "lecture": lecture}

# DELETE LECTURE
@router.delete("/Lecture/{id}")
async def delete_lecture(id: str):
    lecture = await db.leactures.find_one({"_id": ObjectId(id)})

    if not lecture:
        raise HTTPException(status_code=404, detail="Lecture not found")

    await db.leactures.delete_one({"_id": ObjectId(id)})

    return {"msg": "Lecture deleted successfully"}



@router.get("/Leacture/complete/")
async def complete_lecture_get():
    lecture = []
    async for lec in db.lectures_completion.find():
        lec["_id"] = str(lec["_id"])
        lecture.append(lec)

    return {"Completed": lecture}


# -------------------------------
# GET ONE LECTURE
# -------------------------------


@router.post("/Leacture/complete/")
async def complete_lecture_post(data: LectureCompletion):
    completion_dict = data.model_dump()

    # Convert datetime to ISO format for JSON storage
    if isinstance(completion_dict["Completed_At"], datetime):
        completion_dict["Completed_At"] = completion_dict["Completed_At"].isoformat()

    # Insert into DB
    result = await db.lectures_completion.insert_one(completion_dict)
    new_completion = await db.lectures_completion.find_one({"_id": result.inserted_id})

    if not new_completion:
        raise HTTPException(status_code=500, detail="Completion record not saved")

    new_completion["_id"] = str(new_completion["_id"])

    return {
        "msg": "Lecture marked as completed",
        "completion": new_completion
    }