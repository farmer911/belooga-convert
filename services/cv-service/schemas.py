from pydantic import BaseModel, ConfigDict
from typing import List, Optional
from datetime import datetime

class ExperienceBase(BaseModel):
    company_name: str
    role: str
    start_date: Optional[datetime] = None
    end_date: Optional[datetime] = None
    description: Optional[str] = None
    sort_order: int = 0

class EducationBase(BaseModel):
    school_name: str
    degree: str
    sort_order: int = 0

class ExperienceResponse(ExperienceBase):
    id: int
    model_config = ConfigDict(from_attributes=True)

class EducationResponse(EducationBase):
    id: int
    model_config = ConfigDict(from_attributes=True)

class UserProfileResponse(BaseModel):
    id: int
    user_id: str
    full_name: Optional[str] = None
    title: Optional[str] = None
    active: bool
    experiences: List[ExperienceResponse] = []
    educations: List[EducationResponse] = []
    
    model_config = ConfigDict(from_attributes=True)
