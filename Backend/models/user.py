from typing import Optional
from pydantic import BaseModel, EmailStr, Field, validator
from datetime import datetime


# ────────────────────────────────────────────────
# USER BASE MODEL (Shared fields)
# ────────────────────────────────────────────────
class UserBase(BaseModel):
    name: str = Field(..., min_length=3, max_length=50)
    email: EmailStr
    age: int = Field(..., ge=18, le=30)
    category: str
    role: int = Field(default=0)  # 0=user, 1=admin, 2=teacher, etc.
    status: int = Field(default=0)  # 0=active, 1=inactive

    @validator("category")
    def validate_category(cls, v):
        if not v or v.strip() == "":
            raise ValueError("Category is required")
        return v


# ────────────────────────────────────────────────
# SIGNUP MODEL
# ────────────────────────────────────────────────
class SignupUser(UserBase):
    password: str = Field(..., min_length=6, max_length=72)


# ────────────────────────────────────────────────
# LOGIN MODEL
# ────────────────────────────────────────────────
class LoginUser(BaseModel):
    email: EmailStr
    password: str


# ────────────────────────────────────────────────
# FULL DATABASE USER MODEL 
# (Used internally when reading from DB)
# ────────────────────────────────────────────────
class User(UserBase):
    id: Optional[str] = None
    password: str = Field(..., min_length=6, max_length=72)

    # OTP fields
    resetCode: Optional[str] = None
    resetCodeExpires: Optional[datetime] = None
    emailVerified: Optional[bool] = False
