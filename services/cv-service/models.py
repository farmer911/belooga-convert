from sqlalchemy import Column, Integer, String, Boolean, ForeignKey, DateTime
from sqlalchemy.orm import relationship, declarative_base
import datetime

Base = declarative_base()

class UserProfile(Base):
    __tablename__ = "user_profiles"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(String, unique=True, index=True) # ID from Auth JWT
    full_name = Column(String)
    title = Column(String)
    active = Column(Boolean, default=True)
    
    # Preventing N+1: Use selectinload on endpoints
    experiences = relationship("Experience", back_populates="profile", order_by="desc(Experience.sort_order)")
    educations = relationship("Education", back_populates="profile", order_by="desc(Education.sort_order)")

class Experience(Base):
    __tablename__ = "experiences"
    id = Column(Integer, primary_key=True, index=True)
    profile_id = Column(Integer, ForeignKey("user_profiles.id"))
    company_name = Column(String, nullable=False)
    role = Column(String, nullable=False)
    start_date = Column(DateTime)
    end_date = Column(DateTime, nullable=True)
    description = Column(String)
    sort_order = Column(Integer, default=0) # Crucial for Drag and Drop
    
    profile = relationship("UserProfile", back_populates="experiences")

class Education(Base):
    __tablename__ = "educations"
    id = Column(Integer, primary_key=True, index=True)
    profile_id = Column(Integer, ForeignKey("user_profiles.id"))
    school_name = Column(String, nullable=False)
    degree = Column(String, nullable=False)
    sort_order = Column(Integer, default=0) # Crucial for Drag and Drop
    
    profile = relationship("UserProfile", back_populates="educations")
