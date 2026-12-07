from fastapi import FastAPI, APIRouter, HTTPException
from pydantic import BaseModel
from datetime import datetime
from sklearn.preprocessing import StandardScaler, LabelEncoder
import numpy as np
from joblib import load
from bson import ObjectId

# Import MongoDB connection
from models.database import db  

app = FastAPI()

# Load Model + Scaler + Target Encoder
model = load('./models/dropout_best_model.joblib')
scaler = load('./models/scaler.joblib')
target_encoder = load('./models/target_encoder.joblib')

# ----------------------------------------------------
# IMPORTANT FEATURES (Same order as model training!)
# ----------------------------------------------------
from pydantic import BaseModel

class StudentData(BaseModel):
    Student_Id: str = '0'      # default value
    Teacher_Id: str = '0'        # default value
    Admin_Id: str = '0'         # default value
    age: int
    admission_grade: float
    previous_qualification: int
    application_mode: int
    marital_status: int
    debtor: int                         # 0 or 1
    tuition_fees_up_to_date: int        # 0 or 1
    scholarship_holder: int             # 0 or 1
    displaced: int                      # 0 or 1
    international_student: int          # 0 or 1
    curricular_units_1st_sem_enrolled: int
    curricular_units_1st_sem_approved: int
    curricular_units_1st_sem_grade: float
    curricular_units_2nd_sem_enrolled: int
    curricular_units_2nd_sem_approved: int



class PredictionResult(BaseModel):
    student_data: StudentData
    predicted_class: str
    prediction_timestamp: datetime


# ----------------------------------------------------
# PREPROCESSING — Matches model’s feature order exactly
# ----------------------------------------------------
def preprocess_data(student_data: StudentData):

    data = np.array([[

        student_data.age,
        student_data.admission_grade,
        student_data.previous_qualification,
        student_data.application_mode,
        student_data.marital_status,
        student_data.debtor,
        student_data.tuition_fees_up_to_date,
        student_data.scholarship_holder,
        student_data.displaced,
        student_data.international_student,
        student_data.curricular_units_1st_sem_enrolled,
        student_data.curricular_units_1st_sem_approved,
        student_data.curricular_units_1st_sem_grade,
        student_data.curricular_units_2nd_sem_enrolled,
        student_data.curricular_units_2nd_sem_approved

    ]])

    # Scale features
    scaled_data = scaler.transform(data)
    return scaled_data


# ----------------------------------------------------
# FASTAPI ROUTES
# ----------------------------------------------------
router = APIRouter()


def convert_dates(data: dict):
    for key, value in data.items():
        if isinstance(value, datetime):
            data[key] = value.isoformat()
    return data


# ----------------------------------------------------
# SAVE PREDICTION
# ----------------------------------------------------
@router.post("/prediction/")
async def save_prediction(student_data: StudentData):

    scaled_data = preprocess_data(student_data)
    prediction = model.predict(scaled_data)
    predicted_label = target_encoder.inverse_transform(prediction)[0]

    prediction_result = PredictionResult(
        student_data=student_data,
        predicted_class=predicted_label,
        prediction_timestamp=datetime.now()
    )

    prediction_dict = convert_dates(prediction_result.dict())
    result = await db.predictions.insert_one(prediction_dict)
    saved = await db.predictions.find_one({"_id": result.inserted_id})

    if not saved:
        raise HTTPException(status_code=500, detail="Prediction not saved")

    saved["_id"] = str(saved["_id"])
    return {
        "msg": "Prediction saved successfully",
        "prediction": saved
    }


# ----------------------------------------------------
# GET ALL PREDICTIONS
# ----------------------------------------------------
@router.get("/prediction/")
async def get_predictions():
    predictions = []
    async for p in db.predictions.find():
        p["_id"] = str(p["_id"])
        predictions.append(p)
    return {"Predictions": predictions}


# ----------------------------------------------------
# GET ONE PREDICTION BY ID
# ----------------------------------------------------
@router.get("/prediction/{id}")
async def get_prediction(id: str):

    prediction = await db.predictions.find_one({"_id": ObjectId(id)})

    if not prediction:
        raise HTTPException(status_code=404, detail="Prediction not found")

    prediction["_id"] = str(prediction["_id"])
    return {"prediction": prediction}


app.include_router(router)


@router.delete("/prediction/{id}")
async def delete_prediction(id: str):
    prediction = await db.predictions.find_one({"_id": ObjectId(id)})

    if not prediction:
        raise HTTPException(status_code=404, detail="Prediction not found")

    # Delete record
    await db.predictions.delete_one({"_id": ObjectId(id)})

    # Convert ObjectId to string before sending response
    prediction["_id"] = str(prediction["_id"])

    return {
        "msg": "Prediction deleted successfully",
        "prediction": prediction
    }
    