from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional

class UserCreate(BaseModel):
    user_name: str
    user_email: EmailStr
    password: str

class UserLogin(BaseModel):
    user_email: EmailStr
    password: str

class UserResponse(BaseModel):
    user_id: str
    user_name: str
    user_email: str
    created_on: datetime
    last_update: datetime
    
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class NoteCreate(BaseModel):
    note_title: str
    note_content: str

class NoteUpdate(BaseModel):
    note_title: Optional[str] = None
    note_content: Optional[str] = None

class NoteResponse(BaseModel):
    note_id: str
    note_title: str
    note_content: str
    created_on: datetime
    last_update: datetime
    user_id: str
    
    class Config:
        from_attributes = True
