from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class StatusCheckCreate(BaseModel):
    client_name: str

# Portfolio Models
class ContactForm(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    message: str
    status: str = "new"  # new, read, responded
    created_at: datetime = Field(default_factory=datetime.utcnow)

class ContactFormCreate(BaseModel):
    name: str
    email: EmailStr
    message: str

class PersonalInfo(BaseModel):
    name: str
    title: str
    tagline: str
    description: str
    email: EmailStr
    linkedin: str
    github: str
    location: str
    image: str

class Experience(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    company: str
    location: str
    duration: str
    type: str
    achievements: List[str]
    technologies: List[str]
    order: int = 0

class Project(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    category: str
    description: str
    technologies: List[str]
    image: str
    github: str
    demo: str
    featured: bool = False
    order: int = 0

class Skill(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    category: str
    items: List[str]
    level: int
    order: int = 0

class Publication(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    journal: str
    date: str
    description: str

class Achievement(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    organization: str
    date: str
    description: str

class Education(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    degree: str
    institution: str
    duration: str
    gpa: str
    coursework: List[str]

class PageVisit(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    page: str
    user_agent: Optional[str] = None
    timestamp: datetime = Field(default_factory=datetime.utcnow)

# Add your routes to the router instead of directly to app
@api_router.get("/")
async def root():
    return {"message": "Portfolio API is running"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.dict()
    status_obj = StatusCheck(**status_dict)
    _ = await db.status_checks.insert_one(status_obj.dict())
    return status_obj

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find().to_list(1000)
    return [StatusCheck(**status_check) for status_check in status_checks]

# Contact Form Endpoints
@api_router.post("/contact", response_model=ContactForm)
async def submit_contact_form(contact_data: ContactFormCreate):
    contact_dict = contact_data.dict()
    contact_obj = ContactForm(**contact_dict)
    result = await db.contact_forms.insert_one(contact_obj.dict())
    logger.info(f"Contact form submitted by {contact_data.name} ({contact_data.email})")
    return contact_obj

@api_router.get("/contact", response_model=List[ContactForm])
async def get_contact_forms():
    contacts = await db.contact_forms.find().sort("created_at", -1).to_list(1000)
    return [ContactForm(**contact) for contact in contacts]

# Personal Info Endpoints
@api_router.get("/profile")
async def get_profile():
    profile = await db.personal_info.find_one()
    if not profile:
        # Return default profile from mock data
        default_profile = {
            "name": "Ritika Sisodiya",
            "title": "AI & Data Engineer", 
            "tagline": "Transforming Data into Intelligent Solutions",
            "description": "Passionate AI-Data enthusiast with 2+ years of professional experience, building intelligent systems that help companies make data-driven, AI-powered decisions.",
            "email": "sisodiyaa.ritikaa@gmail.com",
            "linkedin": "https://www.linkedin.com/in/ritikaa-s",
            "github": "https://github.com/ritika-s05",
            "location": "California, USA",
            "image": "https://customer-assets.emergentagent.com/job_analytics-craft/artifacts/ffhuuwzv_WhatsApp%20Image%202025-10-15%20at%2021.17.02.jpeg"
        }
        await db.personal_info.insert_one(default_profile)
        return default_profile
    return profile

# Experience Endpoints  
@api_router.get("/experience", response_model=List[Experience])
async def get_experience():
    experiences = await db.experience.find().sort("order", 1).to_list(1000)
    return [Experience(**exp) for exp in experiences]

# Projects Endpoints
@api_router.get("/projects", response_model=List[Project])
async def get_projects():
    projects = await db.projects.find().sort("order", 1).to_list(1000)
    return [Project(**project) for project in projects]

@api_router.get("/projects/featured", response_model=List[Project])
async def get_featured_projects():
    projects = await db.projects.find({"featured": True}).sort("order", 1).to_list(1000)
    return [Project(**project) for project in projects]

# Skills Endpoints
@api_router.get("/skills", response_model=List[Skill])
async def get_skills():
    skills = await db.skills.find().sort("order", 1).to_list(1000)
    return [Skill(**skill) for skill in skills]

# Publications Endpoints
@api_router.get("/publications", response_model=List[Publication])
async def get_publications():
    publications = await db.publications.find().to_list(1000)
    return [Publication(**pub) for pub in publications]

# Achievements Endpoints
@api_router.get("/achievements", response_model=List[Achievement])
async def get_achievements():
    achievements = await db.achievements.find().to_list(1000)
    return [Achievement(**ach) for ach in achievements]

# Education Endpoints
@api_router.get("/education", response_model=List[Education])
async def get_education():
    education = await db.education.find().to_list(1000)
    return [Education(**edu) for edu in education]

# Analytics Endpoints
@api_router.post("/analytics/visit")
async def track_page_visit(visit_data: PageVisit):
    result = await db.page_visits.insert_one(visit_data.dict())
    return {"success": True, "message": "Visit tracked"}

@api_router.get("/analytics/summary")
async def get_analytics_summary():
    total_visits = await db.page_visits.count_documents({})
    total_contacts = await db.contact_forms.count_documents({})
    
    # Get visits by page
    pipeline = [
        {"$group": {"_id": "$page", "count": {"$sum": 1}}},
        {"$sort": {"count": -1}}
    ]
    visits_by_page = await db.page_visits.aggregate(pipeline).to_list(1000)
    
    return {
        "total_visits": total_visits,
        "total_contacts": total_contacts,
        "visits_by_page": visits_by_page
    }

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
