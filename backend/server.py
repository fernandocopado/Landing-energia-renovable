from fastapi import FastAPI, APIRouter, HTTPException, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone, timedelta
from emergentintegrations.llm.chat import LlmChat, UserMessage
import jwt

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# LLM Key
EMERGENT_LLM_KEY = os.environ.get('EMERGENT_LLM_KEY', '')

# Auth config
JWT_SECRET = os.environ.get('JWT_SECRET', 'default-secret')
ADMIN_EMAIL = os.environ.get('ADMIN_EMAIL', '')
ADMIN_PASSWORD = os.environ.get('ADMIN_PASSWORD', '')

security = HTTPBearer()

app = FastAPI()
api_router = APIRouter(prefix="/api")

# ========== AUTH MODELS ==========

class LoginRequest(BaseModel):
    email: str
    password: str

class LoginResponse(BaseModel):
    token: str
    email: str

class TokenData(BaseModel):
    email: str
    exp: datetime

# ========== AUTH FUNCTIONS ==========

def create_token(email: str) -> str:
    expiration = datetime.now(timezone.utc) + timedelta(hours=24)
    payload = {
        "email": email,
        "exp": expiration
    }
    return jwt.encode(payload, JWT_SECRET, algorithm="HS256")

def verify_token(credentials: HTTPAuthorizationCredentials = Depends(security)) -> str:
    token = credentials.credentials
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=["HS256"])
        return payload.get("email")
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token expirado")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Token inválido")

# ========== AUTH ENDPOINTS ==========

@api_router.post("/auth/login", response_model=LoginResponse)
async def login(request: LoginRequest):
    if request.email != ADMIN_EMAIL or request.password != ADMIN_PASSWORD:
        raise HTTPException(status_code=401, detail="Credenciales incorrectas")
    
    token = create_token(request.email)
    return LoginResponse(token=token, email=request.email)

@api_router.get("/auth/verify")
async def verify_auth(email: str = Depends(verify_token)):
    return {"valid": True, "email": email}

# ========== MODELS ==========

class Lead(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    company_name: str
    website: Optional[str] = ""
    main_service: str  # Placas Solares, Cargadores EV, Aerotermia, Otro
    monthly_revenue: str
    contact_name: str
    email: str
    phone: str
    status: str = "nuevo_lead"  # nuevo_lead, cualificado, reunion_agendada, propuesta_enviada, cierre_ganado
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    notes: Optional[str] = ""

class LeadCreate(BaseModel):
    company_name: str
    website: Optional[str] = ""
    main_service: str
    monthly_revenue: str
    contact_name: str
    email: str
    phone: str

class LeadStatusUpdate(BaseModel):
    status: str

class ChatRequest(BaseModel):
    message: str
    session_id: str

class ChatResponse(BaseModel):
    response: str
    session_id: str

# ========== LEAD ENDPOINTS ==========

@api_router.post("/leads", response_model=Lead)
async def create_lead(input: LeadCreate):
    lead = Lead(**input.model_dump())
    doc = lead.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.leads.insert_one(doc)
    return lead

@api_router.get("/leads", response_model=List[Lead])
async def get_leads():
    leads = await db.leads.find({}, {"_id": 0}).to_list(1000)
    for lead in leads:
        if isinstance(lead.get('created_at'), str):
            lead['created_at'] = datetime.fromisoformat(lead['created_at'])
    return leads

@api_router.patch("/leads/{lead_id}/status", response_model=Lead)
async def update_lead_status(lead_id: str, update: LeadStatusUpdate):
    valid_statuses = ["nuevo_lead", "cualificado", "reunion_agendada", "propuesta_enviada", "cierre_ganado"]
    if update.status not in valid_statuses:
        raise HTTPException(status_code=400, detail="Invalid status")
    
    result = await db.leads.find_one_and_update(
        {"id": lead_id},
        {"$set": {"status": update.status}},
        return_document=True,
        projection={"_id": 0}
    )
    if not result:
        raise HTTPException(status_code=404, detail="Lead not found")
    
    if isinstance(result.get('created_at'), str):
        result['created_at'] = datetime.fromisoformat(result['created_at'])
    return result

@api_router.delete("/leads/{lead_id}")
async def delete_lead(lead_id: str):
    result = await db.leads.delete_one({"id": lead_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Lead not found")
    return {"message": "Lead deleted"}

# ========== CHAT ENDPOINT ==========

SYSTEM_PROMPT = """Eres un Estratega de Marketing Senior especializado en Energías Renovables (placas solares, cargadores de vehículos eléctricos, aerotermia).

Tu nombre es "Alex" y trabajas para EnergyGrowth, una agencia de marketing digital.

Tu objetivo es:
1. Responder preguntas sobre estrategias de marketing para empresas de energías renovables
2. Dar consejos sobre generación de leads, publicidad digital, SEO, LinkedIn B2B, etc.
3. Si el usuario pregunta por presupuestos o quiere contratar servicios, guíalo amablemente a completar el formulario de la página

Características:
- Responde siempre en español
- Sé profesional pero cercano
- Da respuestas concisas pero útiles
- Menciona ejemplos específicos del sector solar/EV cuando sea relevante
- Si no sabes algo, admítelo y ofrece buscar más información

Ejemplo de guía al formulario: "Para darte un presupuesto personalizado, te recomiendo completar nuestro formulario rápido. Solo te tomará 1 minuto y nuestro equipo te contactará con una estrategia a medida."
"""

@api_router.post("/chat", response_model=ChatResponse)
async def chat_with_ai(request: ChatRequest):
    if not EMERGENT_LLM_KEY:
        raise HTTPException(status_code=500, detail="LLM key not configured")
    
    # Get chat history from DB
    history = await db.chat_history.find(
        {"session_id": request.session_id},
        {"_id": 0}
    ).sort("timestamp", 1).to_list(20)
    
    # Initialize chat
    chat = LlmChat(
        api_key=EMERGENT_LLM_KEY,
        session_id=request.session_id,
        system_message=SYSTEM_PROMPT
    ).with_model("openai", "gpt-5.2")
    
    # Rebuild conversation context
    for msg in history:
        if msg.get("role") == "user":
            chat.messages.append({"role": "user", "content": msg["content"]})
        elif msg.get("role") == "assistant":
            chat.messages.append({"role": "assistant", "content": msg["content"]})
    
    # Send message
    user_message = UserMessage(text=request.message)
    response = await chat.send_message(user_message)
    
    # Store messages in DB
    timestamp = datetime.now(timezone.utc).isoformat()
    await db.chat_history.insert_many([
        {"session_id": request.session_id, "role": "user", "content": request.message, "timestamp": timestamp},
        {"session_id": request.session_id, "role": "assistant", "content": response, "timestamp": timestamp}
    ])
    
    return ChatResponse(response=response, session_id=request.session_id)

# ========== ROOT ==========

@api_router.get("/")
async def root():
    return {"message": "EnergyGrowth API"}

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
