from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import desc
from sqlmodel import Session, select

from app.database import get_session
from app.models import Machine, MaintenanceLog, utc_now
from app.schemas import MaintenanceLogCreate, MaintenanceLogRead

router = APIRouter(prefix="/api/maintenance-logs", tags=["maintenance logs"])


def log_to_read(log: MaintenanceLog, machine_name: str | None) -> MaintenanceLogRead:
    return MaintenanceLogRead(
        id=log.id,
        machine_id=log.machine_id,
        machine_name=machine_name,
        description=log.description,
        performed_by=log.performed_by,
        notes=log.notes,
        timestamp=log.timestamp,
    )


@router.get("", response_model=list[MaintenanceLogRead])
def list_logs(session: Session = Depends(get_session)) -> list[MaintenanceLogRead]:
    logs = session.exec(select(MaintenanceLog).order_by(desc(MaintenanceLog.timestamp))).all()
    machine_ids = {log.machine_id for log in logs}
    machines = session.exec(select(Machine).where(Machine.id.in_(machine_ids))).all() if machine_ids else []
    names = {machine.id: machine.name for machine in machines}
    return [log_to_read(log, names.get(log.machine_id)) for log in logs]


@router.post("", response_model=MaintenanceLogRead, status_code=201)
def create_log(payload: MaintenanceLogCreate, session: Session = Depends(get_session)) -> MaintenanceLogRead:
    machine = session.get(Machine, payload.machine_id)
    if machine is None:
        raise HTTPException(status_code=404, detail="Machine not found")

    log = MaintenanceLog(
        machine_id=payload.machine_id,
        description=payload.description,
        performed_by=payload.performed_by,
        notes=payload.notes,
        timestamp=payload.timestamp or utc_now(),
    )
    session.add(log)
    session.commit()
    session.refresh(log)
    return log_to_read(log, machine.name)
