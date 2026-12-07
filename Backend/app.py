from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from AdminController.techers import router as teacher_router
from UserController.user import router as user_router
from TeachersController.lectures import router as leacture_router
from UserController.Feedback import router as feedback_router
from Prediction.Predictions import router as predict_router

app = FastAPI()

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://127.0.0.1:5173",
        "http://localhost:5173",
        "http://localhost:3000"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# API routers
app.include_router(teacher_router, prefix="/api", tags=["Teacher"])
app.include_router(user_router, prefix="/api", tags=["User"])
app.include_router(leacture_router, prefix="/api/Teachers", tags=["Leacture"])
app.include_router(feedback_router, prefix="/api", tags=["Feedbacks"])
app.include_router(predict_router, prefix="/api", tags=["Predictions"])
