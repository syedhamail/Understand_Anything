from pydantic import BaseModel, EmailStr, Field
class Credentials(BaseModel): email: EmailStr; password: str = Field(min_length=8, max_length=128)
class SettingsUpdate(BaseModel): language: str = Field(default="English", max_length=40); mode: str = Field(default="Normal", max_length=30); theme: str = Field(default="dark", max_length=20); store_images: bool = False
class FollowUp(BaseModel): analysis_id: int; guest_id: str | None = None; question: str = Field(min_length=1, max_length=2000); mode: str = "Normal"; language: str = "English"
