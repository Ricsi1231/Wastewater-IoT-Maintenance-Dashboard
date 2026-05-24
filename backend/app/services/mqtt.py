import json
import re

from fastapi import HTTPException
from sqlmodel import Session

from app.schemas import IngestionResult, SensorReadingCreate
from app.services.ingestion import ingest_sensor_reading


TOPIC_PATTERN = re.compile(r"^wastewater/machine/(?P<machine_id>\d+)/sensors$")


def handle_sensor_topic(topic: str, payload: str, session: Session) -> IngestionResult:
    match = TOPIC_PATTERN.match(topic)
    if not match:
        raise HTTPException(status_code=400, detail="Unsupported MQTT topic")

    try:
        data = json.loads(payload)
    except json.JSONDecodeError as exc:
        raise HTTPException(status_code=400, detail="Invalid JSON payload") from exc

    data["machineId"] = int(match.group("machine_id"))
    sensor_payload = SensorReadingCreate.model_validate(data)
    return ingest_sensor_reading(sensor_payload, session)
