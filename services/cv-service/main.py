from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, Session, selectinload
from .models import Base, UserProfile, Experience, Education
from .schemas import UserProfileResponse, ExperienceBase
import os

app = FastAPI(title="Belooga CV Service")
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./cv_service.db")

engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base.metadata.create_all(bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/cv/{user_id}", response_model=UserProfileResponse)
def get_cv_profile(user_id: str, db: Session = Depends(get_db)):
    # Legacy Bug Fix: Using selectinload to eagerly fetch relationships in 1 query instead of N+1
    profile = db.query(UserProfile)\
                .options(selectinload(UserProfile.experiences), selectinload(UserProfile.educations))\
                .filter(UserProfile.user_id == user_id).first()
    if not profile:
        raise HTTPException(status_code=404, detail="CV Profile not found")
    return profile

@app.post("/cv/{user_id}/experience")
def add_experience(user_id: str, exp: ExperienceBase, db: Session = Depends(get_db)):
    profile = db.query(UserProfile).filter(UserProfile.user_id == user_id).first()
    if not profile:
        profile = UserProfile(user_id=user_id, full_name="New User")
        db.add(profile)
        db.commit()
        db.refresh(profile)
    
    new_exp = Experience(**exp.model_dump(), profile_id=profile.id)
    db.add(new_exp)
    db.commit()
    return {"status": "success", "id": new_exp.id}

@app.put("/cv/experience/{exp_id}/sort")
def reorder_experience(exp_id: int, sort_order: int, db: Session = Depends(get_db)):
    exp = db.query(Experience).filter(Experience.id == exp_id).first()
    if not exp:
        raise HTTPException(status_code=404, detail="Experience not found")
    exp.sort_order = sort_order
    db.commit()
    return {"status": "success"}
