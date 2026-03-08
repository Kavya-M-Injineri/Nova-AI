from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr
import uvicorn
import datetime

app = FastAPI(title="Nova AI Backend")


# Enable CORS for the React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify the exact origin
    allow_methods=["*"],
    allow_headers=["*"],
)

class SignupRequest(BaseModel):
    email: EmailStr

@app.get("/")
async def root():
    return {"message": "Nova AI API is online", "version": "1.0.0"}


@app.post("/api/signup")
async def signup(request: SignupRequest):
    # Log the signup (simulated database)
    print(f"New Beta Signup: {request.email} at {datetime.datetime.now()}")
    return {"message": "Successfully joined the beta!", "email": request.email}

@app.get("/api/status")
async def get_status():
    return {
        "status": "operational",
        "agent_latency": "140ms",
        "active_nodes": 12,
        "last_update": datetime.datetime.now().isoformat()
    }

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8001)
