from fastapi import APIRouter, HTTPException
from models.model import Teacher
from models.database import db
from bson import ObjectId
from AdminController.teachers_serializers import teacher_serializer, teachers_serializer
from datetime import datetime
from pydantic import BaseModel, EmailStr

router = APIRouter()

# Helper: convert date fields to datetime
def convert_dates(teacher_dict):
    if "Start_Date" in teacher_dict and teacher_dict["Start_Date"]:
        if isinstance(teacher_dict["Start_Date"], datetime):
            pass  # already datetime
        else:
            teacher_dict["Start_Date"] = datetime.combine(teacher_dict["Start_Date"], datetime.min.time())
    if "End_Date" in teacher_dict and teacher_dict["End_Date"]:
        if isinstance(teacher_dict["End_Date"], datetime):
            pass
        else:
            teacher_dict["End_Date"] = datetime.combine(teacher_dict["End_Date"], datetime.min.time())
    return teacher_dict

# CREATE TEACHER
@router.post("/teachers/")
async def create_teacher(teacher: Teacher):

    teacher_dict = teacher.model_dump()
    teacher_dict = convert_dates(teacher_dict)

    # 1️⃣ Email already exists
    email_exists = await db.teachers.find_one({"Email": teacher.Email})
    if email_exists:
        return {
            "msg": "Email already exists. Teacher not created."
        }

    # 2️⃣ Category already exists
    category_exists = await db.teachers.find_one({"Category": teacher.Category})
    if category_exists:
        return {
            "msg": "Category already exists. Teacher not created."
        }

    # 3️⃣ Status already exists
    status_exists = await db.teachers.find_one({"Status": teacher.Status})
    if status_exists:
        return {
            "msg": "Status already exists. Teacher not created."
        }

    # 4️⃣ Insert only if all checks pass
    result = await db.teachers.insert_one(teacher_dict)
    new_teacher = await db.teachers.find_one({"_id": result.inserted_id})

    return {
        "msg": "Teacher created successfully",
        "teacher": teacher_serializer(new_teacher)
    }
# Login Route
# Login Schema
class TeacherLoginSchema(BaseModel):
    Email: EmailStr
    password: str

@router.post("/teachers/login/")
async def teacher_login(data: TeacherLoginSchema):
    # Find teacher by email
    db_teacher = await db.teachers.find_one({"Email": data.Email})
    if not db_teacher:
        raise HTTPException(status_code=401, detail="Invalid email or password")

    # Plain text password check
    if data.password != db_teacher["password"]:
        raise HTTPException(status_code=401, detail="Invalid email or password")

    # Convert DB teacher → Pydantic model → dict
    teacher_data = teacher_serializer(db_teacher)

    # Remove password from response
    teacher_data.pop("password", None)

    # Session data (according to your Teacher Model)
    session = {
        "msg": f"Welcome Teacher {teacher_data.get('Name')}!",
        "id": teacher_data.get("id"),
        "Name": teacher_data.get("Name"),
        "Email": teacher_data.get("Email"),
        "Category": teacher_data.get("Category"),
        "Description": teacher_data.get("Description"),
        "Status": teacher_data.get("Status", ""),
        "Start_Date": teacher_data.get("Start_Date"),
        "End_Date": teacher_data.get("End_Date"),
        "role": teacher_data.get("role"),
    }

    return {"msg": "Login successful", "session": session}
  
# GET ALL TEACHERS
@router.get("/teachers/")
async def get_teachers():
    teachers = []
    async for t in db.teachers.find():
        teachers.append(t)
    return {"teachers": teachers_serializer(teachers)}

# GET ONE TEACHER
@router.get("/teachers/{id}")
async def get_teacher(id: str):
    teacher = await db.teachers.find_one({"_id": ObjectId(id)})
    if not teacher:
        raise HTTPException(status_code=404, detail="Teacher not found")
    return teacher_serializer(teacher)

# UPDATE TEACHER
class TeacherStatusUpdate(BaseModel):
    Status: str
    Description: str

@router.put("/teachers/{id}")
async def update_teacher(id: str, update: TeacherStatusUpdate):
    updated_dict = update.model_dump()

    result = await db.teachers.update_one(
        {"_id": ObjectId(id)},
        {"$set": updated_dict}
    )

    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Teacher not found")

    teacher = await db.teachers.find_one({"_id": ObjectId(id)})
    return {
        "msg": "Teacher updated successfully",
        "teacher": teacher_serializer(teacher)
    }

@router.delete("/teachers/{id}")
async def delete_teacher(id: str):
    teacher = await db.teachers.find_one({"_id": ObjectId(id)})
    if not teacher:
        raise HTTPException(status_code=404, detail="Teacher not found")
    await db.teachers.delete_one({"_id": ObjectId(id)})
    return {"msg": "Teacher deleted successfully", "teacher": teacher_serializer(teacher)}
