from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import engine, Base
from app.routers import auth_routes, task_routes

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Intern Assignment API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_routes.router)
app.include_router(task_routes.router)

@app.get("/")
def read_root():
    return {"message": "Welcome to the Intern Assignment API"}
