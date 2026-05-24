from fastapi import HTTPException
from sqlmodel import Session

from app.models import Machine, SensorReading, utc_now
from app.schemas import AlertRead, IngestionResult, SensorReadingCreate, SensorReadingRead
from app.services.alerts import evaluate_sensor_alerts, status_from_alerts


def ingest_sensor_reading(payload: SensorReadingCreate, session: Session) -> IngestionResult:
    machine = session.get(Machine, payload.machine_id)
    if machine is None:
        raise HTTPException(status_code=404, detail="Machine not found")

    reading = SensorReading(
        machine_id=payload.machine_id,
        temperature=payload.temperature,
        vibration=payload.vibration,
        runtime_hours=payload.runtime_hours,
        machine_status=payload.machine_status,
        timestamp=payload.timestamp or utc_now(),
    )
    session.add(reading)
    session.flush()

    alerts = evaluate_sensor_alerts(reading)
    for alert in alerts:
        session.add(alert)

    machine.status = status_from_alerts(alerts)
    session.add(machine)
    session.commit()
    session.refresh(reading)

    for alert in alerts:
        session.refresh(alert)

    return IngestionResult(
        reading=SensorReadingRead.model_validate(reading),
        alerts=[
            AlertRead(
                id=alert.id,
                machine_id=alert.machine_id,
                machine_name=machine.name,
                type=alert.type,
                severity=alert.severity,
                message=alert.message,
                status=alert.status,
                timestamp=alert.timestamp,
            )
            for alert in alerts
        ],
    )
