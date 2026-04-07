from sqlalchemy import Column, Integer, String, Boolean, ForeignKey, DateTime, Text
from sqlalchemy.orm import relationship, declarative_base
import datetime
import uuid

Base = declarative_base()

class TimestampMixin:
    created_at = Column(DateTime(timezone=True), default=datetime.datetime.utcnow)
    updated_at = Column(DateTime(timezone=True), default=datetime.datetime.utcnow, onupdate=datetime.datetime.utcnow)

class UserProfile(Base, TimestampMixin):
    __tablename__ = "user_profiles"
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()), index=True)
    user_id = Column(String, unique=True, index=True) # ID from Auth JWT
    email = Column(String)
    first_name = Column(String)
    last_name = Column(String)
    location = Column(String)
    phone = Column(String)
    title = Column(String) # job_title
    about = Column(Text)
    
    employment_status = Column(String)
    seeking_status = Column(String)
    
    image_url = Column(String)
    resume_url = Column(String)
    video_url = Column(String)
    cover_image_url = Column(String)
    
    active = Column(Boolean, default=True)
    
    # Preventing N+1: Use selectinload on endpoints
    experiences = relationship("Experience", back_populates="profile", order_by="desc(Experience.sort_order)", cascade="all, delete-orphan")
    educations = relationship("Education", back_populates="profile", order_by="desc(Education.sort_order)", cascade="all, delete-orphan")

class Experience(Base, TimestampMixin):
    __tablename__ = "experiences"
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()), index=True)
    profile_id = Column(String, ForeignKey("user_profiles.id", ondelete="CASCADE"), index=True)
    
    title = Column(String, nullable=False)
    company_name = Column(String, nullable=False)
    location = Column(String)
    country = Column(String)
    
    from_date_month = Column(String)
    from_date_year = Column(Integer)
    to_date_month = Column(String, nullable=True)
    to_date_year = Column(Integer, nullable=True)
    currently_work_here = Column(Boolean, default=False)
    
    description = Column(Text, nullable=True)
    sort_order = Column(Integer, default=0) # Crucial for Drag and Drop
    
    profile = relationship("UserProfile", back_populates="experiences")

class Education(Base, TimestampMixin):
    __tablename__ = "educations"
    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()), index=True)
    profile_id = Column(String, ForeignKey("user_profiles.id", ondelete="CASCADE"), index=True)
    school_name = Column(String, nullable=False)
    degree = Column(String, nullable=False)
    sort_order = Column(Integer, default=0) # Crucial for Drag and Drop
    
    profile = relationship("UserProfile", back_populates="educations")
