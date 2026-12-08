from fastapi import APIRouter, HTTPException
from models.user import User, SignupUser, LoginUser

from models.Notification import Notifications
from models.database import db
from utils.security import hash_password, verify_password
from utils.email import send_email   # <-- VERY IMPORTANT
from datetime import datetime, timedelta
import random
from bson import ObjectId

router = APIRouter()


# ────────────────────────────────────────────────
# SIGNUP
# ────────────────────────────────────────────────
@router.post("/signup")
async def signup(user: SignupUser):
    existing_user = await db.users.find_one({"email": user.email})
    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    user_dict = user.dict()
    user_dict["password"] = hash_password(user_dict["password"])

    result = await db.users.insert_one(user_dict)

    return {
        "msg": "User created successfully",
        "user_id": str(result.inserted_id)
    }

# ────────────────────────────────────────────────
# LOGIN
# ────────────────────────────────────────────────
@router.post("/login")
async def login(user: LoginUser):
    db_user = await db.users.find_one({"email": user.email})
    
    if not db_user:
        raise HTTPException(status_code=404, detail="No account found with this email. Please register first!")


    if not verify_password(user.password, db_user["password"]):
        raise HTTPException(status_code=401, detail="Invalid email or password")

    return {
        "id": str(db_user.get("_id")),
        "msg": f"Welcome {db_user['name']}!",
        "category": db_user.get("category"),
        "status": db_user.get("status", 0),
        "name": db_user.get("name"),
        "role": db_user.get("role", 2),
        "age": db_user.get("age", 0)
    }


# ────────────────────────────────────────────────
# FORGOT PASSWORD - SEND OTP
# ────────────────────────────────────────────────
@router.post("/forgot-password")
async def forgot_password(data: dict):
    email = data.get("email")

    if not email:
        raise HTTPException(status_code=400, detail="Email is required")

    user = await db.users.find_one({"email": email})

    if not user:
        raise HTTPException(status_code=400, detail="No email found. Register first!")

    otp = str(random.randint(100000, 999999))
    expiry = datetime.utcnow() + timedelta(minutes=5)

    await db.users.update_one(
        {"email": email},
        {"$set": {
            "resetCode": otp,
            "resetCodeExpires": expiry,
            "emailVerified": False
        }}
    )

    otp_html = f"""
        <h3>Email Verification</h3>
        <p>Your OTP is: <strong>{otp}</strong></p>
        <p>This OTP will expire in 5 minutes.</p>
    """

    await send_email(email, "Verify Your Email", otp_html)

    print("OTP sent:", otp)

    return {"message": "OTP sent successfully"}


# ────────────────────────────────────────────────
# VERIFY OTP
# ────────────────────────────────────────────────
@router.post("/verify-otp")
async def verify_otp(data: dict):
    otp = data.get("otp")

    if not otp:
        raise HTTPException(status_code=400, detail="OTP is required")

    user = await db.users.find_one({"resetCode": otp})

    if not user:
        raise HTTPException(status_code=400, detail="Invalid OTP")

    if user["resetCodeExpires"] < datetime.utcnow():
        raise HTTPException(status_code=400, detail="OTP expired")

    await db.users.update_one(
        {"_id": user["_id"]},
        {
            "$set": {"emailVerified": True},
            "$unset": {
                "resetCode": "",
                "resetCodeExpires": ""
            }
        }
    )

    return {"message": "OTP verified successfully"}


# ────────────────────────────────────────────────
# RESET PASSWORD
# ────────────────────────────────────────────────
@router.post("/reset-password")
async def reset_password(data: dict):
    email = data.get("email")
    new_password = data.get("password")

    if not email or not new_password:
        raise HTTPException(status_code=400, detail="Email and password are required")

    user = await db.users.find_one({"email": email})

    if not user:
        raise HTTPException(status_code=400, detail="No email found. Register first!")

    if not user.get("emailVerified", False):
        raise HTTPException(status_code=400, detail="OTP not verified. Verify first.")

    hashed_pw = hash_password(new_password)

    await db.users.update_one(
        {"email": email},
        {
            "$set": {"password": hashed_pw},
            "$unset": {
                "resetCode": "",
                "resetCodeExpires": "",
                "emailVerified": ""
            }
        }
    )

    return {"message": "Password reset successfully"}

@router.post("/Notification")
async def create_notification(notification: Notifications):
    notification_dict = notification.model_dump()

    result = await db.notification.insert_one(notification_dict)
    new_notification = await db.notification.find_one({"_id": result.inserted_id})

    if not new_notification:
        raise HTTPException(status_code=500, detail="Notification was not saved")

    new_notification["_id"] = str(new_notification["_id"])

    return {
        "msg": "Notification Added Successfully",
        "Notification": new_notification
    }


# -----------------------------
# GET ALL NOTIFICATIONS (DESC)
# -----------------------------
@router.get("/Notifications")
async def get_notifications():
    notifications = await db.notification.find().sort("Current_Date", -1).to_list(1000)

    for n in notifications:
        n["_id"] = str(n["_id"])

    return {"Notifications": notifications}

@router.delete("/Notifications/{id}")
async def delete_notification(id: str):
    notifications = await db.notification.find_one({"_id": ObjectId(id)})

    if not notifications:
        raise HTTPException(status_code=404, detail="Notification not found")

    await db.notification.delete_one({"_id": ObjectId(id)})

    return {"msg": "Notification deleted successfully"}


@router.get("/users")
async def get_all_users():
    users = await db.users.find().to_list(1000)

    for user in users:
        user["_id"] = str(user["_id"])

    return {"users": users}

@router.delete("/users/{id}")
async def delete_user(id: str):
    user = await db.users.find_one({"_id": ObjectId(id)})

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    await db.users.delete_one({"_id": ObjectId(id)})

    return {"msg": "User deleted successfully"}
