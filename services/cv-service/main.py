from fastapi import FastAPI, Depends, HTTPException, Header
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy import create_engine, event
from sqlalchemy.engine import Engine
from sqlalchemy.orm import sessionmaker, Session, selectinload
from models import Base, UserProfile, Experience, Education
from schemas import UserProfileResponse, UserProfileUpdate, ExperienceBase, ExperienceResponse
import os
import jwt

app = FastAPI(title="Belooga CV Service")
DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./cv_service.db")
JWT_SECRET = os.getenv("JWT_SECRET", "super-secret-key")

engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})

@event.listens_for(Engine, "connect")
def set_sqlite_pragma(dbapi_connection, connection_record):
    cursor = dbapi_connection.cursor()
    cursor.execute("PRAGMA journal_mode=WAL")
    cursor.execute("PRAGMA synchronous=NORMAL")
    cursor.execute("PRAGMA cache_size=-64000")
    cursor.close()

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base.metadata.create_all(bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# JWT Verification Dependency
security = HTTPBearer()

def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)) -> str:
    token = credentials.credentials
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=["HS256"])
        user_id = payload.get("sub")
        if user_id is None:
            raise HTTPException(status_code=401, detail="Invalid token")
        return user_id
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Invalid token")

@app.get("/me", response_model=UserProfileResponse)
def get_my_profile(user_id: str = Depends(get_current_user), db: Session = Depends(get_db)):
    profile = db.query(UserProfile)\
                .options(selectinload(UserProfile.experiences), selectinload(UserProfile.educations))\
                .filter(UserProfile.user_id == user_id).first()
    
    if not profile:
        profile = UserProfile(user_id=user_id, email=user_id, first_name="New", last_name="User", active=True)
        db.add(profile)
        db.commit()
        db.refresh(profile)
        
    return profile

@app.patch("/me", response_model=UserProfileResponse)
def update_my_profile(update_data: UserProfileUpdate, user_id: str = Depends(get_current_user), db: Session = Depends(get_db)):
    profile = db.query(UserProfile).filter(UserProfile.user_id == user_id).first()
    if not profile:
        raise HTTPException(status_code=404, detail="CV Profile not found")
        
    update_dict = update_data.model_dump(exclude_unset=True)
    for key, value in update_dict.items():
        setattr(profile, key, value)
        
    db.commit()
    db.refresh(profile)
    return profile

@app.post("/me/experience", response_model=ExperienceResponse)
def add_experience(exp: ExperienceBase, user_id: str = Depends(get_current_user), db: Session = Depends(get_db)):
    profile = db.query(UserProfile).filter(UserProfile.user_id == user_id).first()
    if not profile:
        raise HTTPException(status_code=404, detail="CV Profile not found")
    
    new_exp = Experience(**exp.model_dump(), profile_id=profile.id)
    db.add(new_exp)
    db.commit()
    db.refresh(new_exp)
    return new_exp

@app.delete("/me/experience/{exp_id}")
def delete_experience(exp_id: str, user_id: str = Depends(get_current_user), db: Session = Depends(get_db)):
    profile = db.query(UserProfile).filter(UserProfile.user_id == user_id).first()
    if not profile:
        raise HTTPException(status_code=404, detail="Profile not found")

    exp = db.query(Experience).filter(Experience.id == exp_id, Experience.profile_id == profile.id).first()
    if not exp:
        raise HTTPException(status_code=404, detail="Experience not found")
        
    db.delete(exp)
    db.commit()
    return {"status": "success"}
