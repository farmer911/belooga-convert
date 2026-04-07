from pydantic import BaseModel, ConfigDict, Field
from typing import List, Optional
from datetime import datetime

class ExperienceBase(BaseModel):
    title: str
    company_name: str
    location: Optional[str] = None
    country: Optional[str] = None
    from_date_month: Optional[str] = None
    from_date_year: Optional[int] = None
    to_date_month: Optional[str] = None
    to_date_year: Optional[int] = None
    currently_work_here: bool = False
    description: Optional[str] = None
    sort_order: int = 0

class EducationBase(BaseModel):
    school_name: str
    degree: str
    sort_order: int = 0

class ExperienceResponse(ExperienceBase):
    id: str
    profile_id: str
    model_config = ConfigDict(from_attributes=True)

class EducationResponse(EducationBase):
    id: str
    profile_id: str
    model_config = ConfigDict(from_attributes=True)

class UserProfileUpdate(BaseModel):
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    location: Optional[str] = None
    phone: Optional[str] = None
    title: Optional[str] = None
    about: Optional[str] = None
    employment_status: Optional[str] = None
    seeking_status: Optional[str] = None

class UserProfileResponse(BaseModel):
    id: str
    user_id: str
    email: Optional[str] = None
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    location: Optional[str] = None
    phone: Optional[str] = None
    title: Optional[str] = None
    about: Optional[str] = None
    employment_status: Optional[str] = None
    seeking_status: Optional[str] = None
    image_url: Optional[str] = None
    resume_url: Optional[str] = None
    video_url: Optional[str] = None
    cover_image_url: Optional[str] = None
    active: bool
    experiences: List[ExperienceResponse] = []
    educations: List[EducationResponse] = []
    
    model_config = ConfigDict(from_attributes=True)
