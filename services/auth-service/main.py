from fastapi import FastAPI, HTTPException, Depends
from pydantic import BaseModel
import os
import jwt
import datetime
import bcrypt

app = FastAPI(title="Belooga Auth Migration")
JWT_SECRET = os.getenv("JWT_SECRET", "super-secret-key")

# Simulating a persistent Database for testing E2E Register -> Login flow.
# Storing passwords hashed by Bcrypt.
USER_DB = {
    # Pre-populate with admin, simulating bcrypt hash of a sha256 frontend hash.
    # We will just accept the payload as a string hash.
    "admin@belooga.com": {
        "password_hash": bcrypt.hashpw(b"admin_sha256_mock_hash", bcrypt.gensalt()).decode()
    }
}

class LoginData(BaseModel):
    email: str
    password: str  # This is expected to be a SHA-256 hash string from Frontend!

class RegisterData(BaseModel):
    email: str
    password: str  # Expected SHA-256 hash string from Frontend

class SocialLogin(BaseModel):
    provider_token: str

class ActivateData(BaseModel):
    code: str

@app.post("/register")
def register(payload: RegisterData):
    """Architecture Fix: Registration Endpoint with Db Hashing"""
    if payload.email in USER_DB:
        raise HTTPException(status_code=400, detail="Account already exists")
    
    # The Backend Specialist receives a SHA-256 hash. 
    # We double-hash it using Bcrypt with Salt to protect DB from rainbow tables!
    hashed_db_password = bcrypt.hashpw(payload.password.encode(), bcrypt.gensalt()).decode()
    
    USER_DB[payload.email] = {
        "password_hash": hashed_db_password
    }
    return {"status": "Success", "message": "Registered successfully"}

@app.post("/login")
def login(payload: LoginData):
    """Architecture Fix: Dynamic Double-Hash Login"""
    user = USER_DB.get(payload.email)
    if not user:
        raise HTTPException(status_code=401, detail="Email or password wrong")
    
    # Check if the Frontend SHA-256 hash matches the Bcrypt DB hash
    if not bcrypt.checkpw(payload.password.encode(), user["password_hash"].encode()):
        raise HTTPException(status_code=401, detail="Email or password wrong")

    # Access Token (1 hour TTL)
    access_token = jwt.encode({"sub": payload.email, "exp": datetime.datetime.utcnow() + datetime.timedelta(hours=1), "type": "access"}, JWT_SECRET, algorithm="HS256")
    # Refresh Token (10 days TTL)
    refresh_token = jwt.encode({"sub": payload.email, "exp": datetime.datetime.utcnow() + datetime.timedelta(days=10), "type": "refresh"}, JWT_SECRET, algorithm="HS256")
    
    return {
        "access_token": access_token, 
        "refresh_token": refresh_token,
        "token_type": "bearer", 
        "email": payload.email,
        "expires_in": 3600
    }

class RefreshData(BaseModel):
    refresh_token: str

@app.post("/refresh")
def refresh_token_endpoint(payload: RefreshData):
    try:
        data = jwt.decode(payload.refresh_token, JWT_SECRET, algorithms=["HS256"])
        if data.get("type") != "refresh":
            raise HTTPException(status_code=401, detail="Invalid token type")
        
        email = data.get("sub")
        # Issue new Access Token (1 hour)
        access_token = jwt.encode({"sub": email, "exp": datetime.datetime.utcnow() + datetime.timedelta(hours=1), "type": "access"}, JWT_SECRET, algorithm="HS256")
        # Issue new Refresh Token (10 days) to allow sliding session
        new_refresh_token = jwt.encode({"sub": email, "exp": datetime.datetime.utcnow() + datetime.timedelta(days=10), "type": "refresh"}, JWT_SECRET, algorithm="HS256")
        
        return {
            "access_token": access_token,
            "refresh_token": new_refresh_token,
            "token_type": "bearer",
            "expires_in": 3600
        }
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Refresh token expired")
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Invalid refresh token")


@app.post("/facebookLogin")
def facebook_login(payload: SocialLogin):
    return {"access_token": "mock_facebook_jwt", "status": "Success"}

@app.post("/googleLogin")
def google_login(payload: SocialLogin):
    return {"access_token": "mock_google_jwt", "status": "Success"}

@app.post("/activate")
def activate_account(payload: ActivateData):
    if payload.code == "12345":
        return {"status": "Activation Successful!"}
    raise HTTPException(400, "The activation code is invalid.")

@app.post("/resend-email")
def resend_email(email: str):
    return {"status": "Email resent successfully."}

@app.post("/reset-password")
def reset_password(email: str):
    return {"status": "Password reset link sent."}
