from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.database.db import Base, engine
from app.models import models
from app.api.routes import router

Base.metadata.create_all(bind=engine)
app=FastAPI(title=settings.app_name,version="1.0.0",description="Understand Anything API")
app.add_middleware(CORSMiddleware,allow_origins=[settings.frontend_url,"https://understandsanything.vercel.app"],allow_credentials=True,allow_methods=["GET","POST","PUT","DELETE"],allow_headers=["Authorization","Content-Type"])
app.include_router(router)
@app.get("/")
def root(): return {"message":"Understand Anything API","docs":"/docs"}
