from fastapi import FastAPI, HTTPException, Depends
from sqlalchemy import create_engine, Column, String, Float, Integer, ForeignKey, Enum
from sqlalchemy.orm import sessionmaker, declarative_base
from pydantic import BaseModel
import os
import enum

app = FastAPI(title="Belooga Billing Core")

SQLALCHEMY_DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://beloga_admin:password123@postgres/beloga_db")
engine = create_engine(SQLALCHEMY_DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

class EscrowStatus(str, enum.Enum):
    HELD = "HELD"
    RELEASED = "RELEASED" # Fully satisfied
    REFUNDED = "REFUNDED" # Unsatisfied

class Transaction(Base):
    __tablename__ = "transactions"
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(String, index=True)
    expert_id = Column(String)
    amount = Column(Float)
    status = Column(Enum(EscrowStatus), default=EscrowStatus.HELD)
    wallet_type = Column(String) # ESCROW vs WITHDRAWABLE

Base.metadata.create_all(bind=engine)

def get_db():
    db = SessionLocal()
    try: yield db
    finally: db.close()

class EscrowAction(BaseModel):
    transaction_id: int
    user_id: str

@app.post("/escrow/deposit")
def deposit_to_escrow(payload: EscrowAction, db = Depends(get_db)):
    # Simulates credit card charge locking into ESCROW
    tx = Transaction(user_id=payload.user_id, expert_id="expert_123", amount=100.0, status=EscrowStatus.HELD, wallet_type="ESCROW")
    db.add(tx)
    db.commit()
    return {"status": "Escrow Held", "transaction_id": tx.id}

@app.post("/escrow/release")
def release_escrow_satisfied(payload: EscrowAction, db = Depends(get_db)):
    # Expert did a great job. 100% of the User's Escrow is evaluated.
    tx = db.query(Transaction).filter_by(id=payload.transaction_id, status=EscrowStatus.HELD).first()
    if not tx: raise HTTPException(404, "Transaction not found or already processed")
    
    # Platform Rules: 15% system fee, 5% server fee, 80% to expert
    system_fee = tx.amount * 0.15
    server_fee = tx.amount * 0.05
    expert_payout = tx.amount * 0.80

    tx.status = EscrowStatus.RELEASED
    # (Mock logic): db.add(Transaction(expert_id=tx.expert_id, amount=expert_payout, wallet_type="WITHDRAWABLE"))
    db.commit()
    return {"status": "Released", "expert_cut": expert_payout, "platform_fee": system_fee + server_fee}

@app.post("/escrow/refund")
def release_escrow_unsatisfied(payload: EscrowAction, db = Depends(get_db)):
    # Dispute Case! 
    tx = db.query(Transaction).filter_by(id=payload.transaction_id, status=EscrowStatus.HELD).first()
    if not tx: raise HTTPException(404, "Transaction not found or already processed")
    
    # 50% back to User, 20% system holds forever, 30% to Expert for their wasted time
    user_refund = tx.amount * 0.50
    system_fee = tx.amount * 0.20
    expert_payout = tx.amount * 0.30

    tx.status = EscrowStatus.REFUNDED
    db.commit()
    return {"status": "Dispute Settled", "user_refund": user_refund, "expert_cut": expert_payout}
