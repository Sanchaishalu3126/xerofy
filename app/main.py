import hashlib
import os
import secrets
from datetime import datetime, timedelta, timezone
from typing import Optional

from fastapi import Depends, FastAPI, HTTPException, Request, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from jose import JWTError, jwt
from dotenv import load_dotenv
from pydantic import BaseModel, Field
from sqlalchemy import Column, DateTime, ForeignKey, Integer, String, Text, create_engine, func, select
from sqlalchemy.orm import DeclarativeBase, Session, sessionmaker

load_dotenv()
SECRET_KEY = os.getenv("XEROFY_SECRET_KEY", "development-secret-change-me")
ALGORITHM = "HS256"
ACCESS_TOKEN_MINUTES = 60 * 24 * 7
DATABASE_URL = os.getenv("XEROFY_DATABASE_URL", "sqlite:///./xerofy.db")
ADMIN_MOBILE = os.getenv("XEROFY_ADMIN_MOBILE", "9999999999")
ADMIN_PASSWORD = os.getenv("XEROFY_ADMIN_PASSWORD", "change-admin-password")

connect_args = {"check_same_thread": False} if DATABASE_URL.startswith("sqlite") else {}
engine = create_engine(DATABASE_URL, connect_args=connect_args)
SessionLocal = sessionmaker(bind=engine, expire_on_commit=False)


class Base(DeclarativeBase):
    pass


class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True)
    full_name = Column(String(120), nullable=False)
    mobile = Column(String(10), unique=True, index=True, nullable=False)
    password_hash = Column(String(256), nullable=False)
    role = Column(String(20), nullable=False, default="customer")
    created_at = Column(DateTime(timezone=True), nullable=False, default=lambda: datetime.now(timezone.utc))


class Profile(Base):
    __tablename__ = "profiles"
    user_id = Column(Integer, ForeignKey("users.id"), primary_key=True)
    email = Column(String(255), nullable=True)
    address = Column(Text, nullable=True)
    city = Column(String(120), nullable=True)
    updated_at = Column(DateTime(timezone=True), nullable=False, default=lambda: datetime.now(timezone.utc))


class ContactMessage(Base):
    __tablename__ = "contact_messages"
    id = Column(Integer, primary_key=True)
    name = Column(String(120), nullable=False)
    mobile = Column(String(10), nullable=True)
    email = Column(String(255), nullable=True)
    message = Column(Text, nullable=False)
    status = Column(String(20), nullable=False, default="new")
    created_at = Column(DateTime(timezone=True), nullable=False, default=lambda: datetime.now(timezone.utc))


class AnalyticsEvent(Base):
    __tablename__ = "analytics_events"
    id = Column(Integer, primary_key=True)
    event_name = Column(String(80), nullable=False, index=True)
    page = Column(String(120), nullable=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    metadata_json = Column(Text, nullable=True)
    created_at = Column(DateTime(timezone=True), nullable=False, default=lambda: datetime.now(timezone.utc))


Base.metadata.create_all(engine)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


def hash_password(password: str) -> str:
    salt = secrets.token_hex(16)
    digest = hashlib.scrypt(password.encode(), salt=salt.encode(), n=2**14, r=8, p=1).hex()
    return f"scrypt:{salt}:{digest}"


def verify_password(password: str, stored: str) -> bool:
    try:
        algorithm, salt, digest = stored.split(":", 2)
        if algorithm != "scrypt":
            return False
        candidate = hashlib.scrypt(password.encode(), salt=salt.encode(), n=2**14, r=8, p=1).hex()
        return secrets.compare_digest(candidate, digest)
    except (ValueError, TypeError):
        return False


def create_token(user_id: int, role: str) -> str:
    payload = {"sub": str(user_id), "role": role, "exp": datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_MINUTES)}
    return jwt.encode(payload, SECRET_KEY, algorithm=ALGORITHM)


def current_user(request: Request, db: Session = Depends(get_db)) -> User:
    authorization = request.headers.get("Authorization", "")
    if not authorization.startswith("Bearer "):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Authentication required")
    try:
        payload = jwt.decode(authorization[7:], SECRET_KEY, algorithms=[ALGORITHM])
        user_id = int(payload["sub"])
    except (JWTError, KeyError, ValueError):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid or expired token")
    user = db.get(User, user_id)
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="User no longer exists")
    return user


def admin_user(user: User = Depends(current_user)) -> User:
    if user.role != "admin":
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Admin access required")
    return user


class RegisterInput(BaseModel):
    full_name: str = Field(min_length=2, max_length=120)
    mobile: str = Field(pattern=r"^\d{10}$")
    password: str = Field(min_length=4, max_length=128)


class LoginInput(BaseModel):
    mobile: str = Field(pattern=r"^\d{10}$")
    password: str = Field(min_length=1, max_length=128)


class ProfileInput(BaseModel):
    email: Optional[str] = Field(default=None, max_length=255)
    address: Optional[str] = Field(default=None, max_length=2000)
    city: Optional[str] = Field(default=None, max_length=120)


class ContactInput(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    mobile: Optional[str] = Field(default=None, pattern=r"^\d{10}$")
    email: Optional[str] = Field(default=None, max_length=255)
    message: str = Field(min_length=5, max_length=5000)


class EventInput(BaseModel):
    event_name: str = Field(min_length=1, max_length=80)
    page: Optional[str] = Field(default=None, max_length=120)
    metadata_json: Optional[str] = Field(default=None, max_length=5000)


def seed_admin(db: Session):
    admin = db.scalar(select(User).where(User.mobile == ADMIN_MOBILE))
    if not admin:
        db.add(User(full_name="XEROFY Admin", mobile=ADMIN_MOBILE, password_hash=hash_password(ADMIN_PASSWORD), role="admin"))
        db.commit()


def seed_demo_customer(db: Session):
    demo = db.scalar(select(User).where(User.mobile == "9123456780"))
    if not demo:
        db.add(User(full_name="Aarav Sharma", mobile="9123456780", password_hash=hash_password("demo123"), role="customer"))
        db.commit()


with SessionLocal() as seed_db:
    seed_admin(seed_db)
    seed_demo_customer(seed_db)


app = FastAPI(title="XEROFY API", version="1.0.0")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_credentials=False, allow_methods=["*"], allow_headers=["*"])


@app.get("/api/health")
def health():
    return {"status": "ok"}


@app.post("/api/auth/register")
def register(data: RegisterInput, db: Session = Depends(get_db)):
    if db.scalar(select(User).where(User.mobile == data.mobile)):
        raise HTTPException(status_code=409, detail="A user with this mobile number already exists")
    user = User(full_name=data.full_name, mobile=data.mobile, password_hash=hash_password(data.password), role="customer")
    db.add(user)
    db.commit()
    db.refresh(user)
    db.add(Profile(user_id=user.id))
    db.commit()
    return {"token": create_token(user.id, user.role), "user": {"id": user.id, "full_name": user.full_name, "mobile": user.mobile, "role": user.role}}


@app.post("/api/auth/login")
def login(data: LoginInput, db: Session = Depends(get_db)):
    user = db.scalar(select(User).where(User.mobile == data.mobile))
    if not user or not verify_password(data.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid mobile number or password")
    return {"token": create_token(user.id, user.role), "user": {"id": user.id, "full_name": user.full_name, "mobile": user.mobile, "role": user.role}}


@app.get("/api/profile")
def get_profile(user: User = Depends(current_user), db: Session = Depends(get_db)):
    profile = db.get(Profile, user.id)
    return {"user": {"id": user.id, "full_name": user.full_name, "mobile": user.mobile}, "profile": {"email": profile.email if profile else None, "address": profile.address if profile else None, "city": profile.city if profile else None}}


@app.put("/api/profile")
def update_profile(data: ProfileInput, user: User = Depends(current_user), db: Session = Depends(get_db)):
    profile = db.get(Profile, user.id)
    if not profile:
        profile = Profile(user_id=user.id)
        db.add(profile)
    profile.email = data.email
    profile.address = data.address
    profile.city = data.city
    profile.updated_at = datetime.now(timezone.utc)
    db.commit()
    return {"status": "saved"}


@app.post("/api/contact")
def contact(data: ContactInput, db: Session = Depends(get_db)):
    db.add(ContactMessage(name=data.name, mobile=data.mobile, email=data.email, message=data.message))
    db.commit()
    return {"status": "received"}


@app.post("/api/events")
def event(data: EventInput, request: Request, db: Session = Depends(get_db)):
    user_id = None
    authorization = request.headers.get("Authorization", "")
    if authorization.startswith("Bearer "):
        try:
            payload = jwt.decode(authorization[7:], SECRET_KEY, algorithms=[ALGORITHM])
            user_id = int(payload["sub"])
        except (JWTError, KeyError, ValueError):
            pass
    db.add(AnalyticsEvent(event_name=data.event_name, page=data.page, user_id=user_id, metadata_json=data.metadata_json))
    db.commit()
    return {"status": "recorded"}


@app.get("/api/admin/stats")
def admin_stats(_: User = Depends(admin_user), db: Session = Depends(get_db)):
    return {
        "users": db.scalar(select(func.count(User.id)).where(User.role == "customer")) or 0,
        "contacts": db.scalar(select(func.count(ContactMessage.id))) or 0,
        "new_contacts": db.scalar(select(func.count(ContactMessage.id)).where(ContactMessage.status == "new")) or 0,
        "events": db.scalar(select(func.count(AnalyticsEvent.id))) or 0,
    }


@app.get("/api/admin/users")
def admin_users(_: User = Depends(admin_user), db: Session = Depends(get_db)):
    users = db.scalars(select(User).where(User.role == "customer").order_by(User.created_at.desc())).all()
    return [{"id": u.id, "full_name": u.full_name, "mobile": u.mobile, "created_at": u.created_at.isoformat()} for u in users]


@app.get("/api/admin/contacts")
def admin_contacts(_: User = Depends(admin_user), db: Session = Depends(get_db)):
    messages = db.scalars(select(ContactMessage).order_by(ContactMessage.created_at.desc())).all()
    return [{"id": m.id, "name": m.name, "mobile": m.mobile, "email": m.email, "message": m.message, "status": m.status, "created_at": m.created_at.isoformat()} for m in messages]


@app.patch("/api/admin/contacts/{message_id}")
def update_contact(message_id: int, status_value: str, _: User = Depends(admin_user), db: Session = Depends(get_db)):
    message = db.get(ContactMessage, message_id)
    if not message:
        raise HTTPException(status_code=404, detail="Contact message not found")
    if status_value not in {"new", "read", "closed"}:
        raise HTTPException(status_code=400, detail="Invalid status")
    message.status = status_value
    db.commit()
    return {"status": "saved"}


ROOT = os.path.dirname(os.path.dirname(__file__))


@app.get("/")
def index():
    return FileResponse(os.path.join(ROOT, "index.html"))


@app.get("/admin")
def admin():
    return FileResponse(os.path.join(ROOT, "admin.html"))


@app.get("/guest.html")
def guest():
    return FileResponse(os.path.join(ROOT, "guest.html"))


@app.get("/style.css")
def style():
    return FileResponse(os.path.join(ROOT, "style.css"), media_type="text/css")


@app.get("/script.js")
def script():
    return FileResponse(os.path.join(ROOT, "script.js"), media_type="application/javascript")
