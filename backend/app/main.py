from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlmodel import Session

from app.config import settings
from app.database import create_db_and_tables, engine
from app.routers import alerts, gas, machines, maintenance, sensor_readings
from app.seed import seed_demo_data


@asynccontextmanager
async def lifespan(app: FastAPI):
    create_db_and_tables()
    with Session(engine) as session:
        seed_demo_data(session)
    yield


app = FastAPI(title="Wastewater Treatment IoT Maintenance API", version="0.1.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(machines.router)
app.include_router(sensor_readings.router)
app.include_router(alerts.router)
app.include_router(maintenance.router)
app.include_router(gas.router)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}
