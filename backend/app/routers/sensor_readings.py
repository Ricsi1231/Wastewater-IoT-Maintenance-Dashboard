from fastapi import APIRouter, Depends
from sqlmodel import Session

from app.database import get_session
from app.schemas import IngestionResult, SensorReadingCreate
from app.services.ingestion import ingest_sensor_reading

router = APIRouter(prefix="/api/sensor-readings", tags=["sensor readings"])


@router.post("", response_model=IngestionResult, status_code=201)
def create_sensor_reading(payload: SensorReadingCreate, session: Session = Depends(get_session)) -> IngestionResult:
    return ingest_sensor_reading(payload, session)
