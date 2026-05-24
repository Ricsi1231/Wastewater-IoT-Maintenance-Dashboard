from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import desc
from sqlmodel import Session, select

from app.database import get_session
from app.models import Alert, Machine, MaintenanceLog, SensorReading
from app.schemas import MachineCreate, MachineRead, MachineUpdate, MachineWithLatest, SensorReadingRead

router = APIRouter(prefix="/api/machines", tags=["machines"])


def machine_with_latest(machine: Machine, session: Session) -> MachineWithLatest:
    latest = session.exec(
        select(SensorReading)
        .where(SensorReading.machine_id == machine.id)
        .order_by(desc(SensorReading.timestamp))
        .limit(1)
    ).first()

    return MachineWithLatest(
        id=machine.id,
        name=machine.name,
        type=machine.type,
        location=machine.location,
        status=machine.status,
        created_at=machine.created_at,
        latest_temperature=latest.temperature if latest else None,
        latest_vibration=latest.vibration if latest else None,
        latest_runtime_hours=latest.runtime_hours if latest else None,
        last_update_time=latest.timestamp if latest else None,
    )


@router.get("", response_model=list[MachineWithLatest])
def list_machines(session: Session = Depends(get_session)) -> list[MachineWithLatest]:
    machines = session.exec(select(Machine).order_by(Machine.name)).all()
    return [machine_with_latest(machine, session) for machine in machines]


@router.post("", response_model=MachineRead, status_code=201)
def create_machine(payload: MachineCreate, session: Session = Depends(get_session)) -> Machine:
    machine = Machine.model_validate(payload)
    session.add(machine)
    session.commit()
    session.refresh(machine)
    return machine


@router.get("/{machine_id}", response_model=MachineWithLatest)
def get_machine(machine_id: int, session: Session = Depends(get_session)) -> MachineWithLatest:
    machine = session.get(Machine, machine_id)
    if machine is None:
        raise HTTPException(status_code=404, detail="Machine not found")
    return machine_with_latest(machine, session)


@router.put("/{machine_id}", response_model=MachineRead)
def update_machine(machine_id: int, payload: MachineUpdate, session: Session = Depends(get_session)) -> Machine:
    machine = session.get(Machine, machine_id)
    if machine is None:
        raise HTTPException(status_code=404, detail="Machine not found")

    for key, value in payload.model_dump(exclude_unset=True).items():
        setattr(machine, key, value)

    session.add(machine)
    session.commit()
    session.refresh(machine)
    return machine


@router.delete("/{machine_id}", status_code=204)
def delete_machine(machine_id: int, session: Session = Depends(get_session)) -> None:
    machine = session.get(Machine, machine_id)
    if machine is None:
        raise HTTPException(status_code=404, detail="Machine not found")
    for reading in session.exec(select(SensorReading).where(SensorReading.machine_id == machine_id)).all():
        session.delete(reading)
    for alert in session.exec(select(Alert).where(Alert.machine_id == machine_id)).all():
        session.delete(alert)
    for log in session.exec(select(MaintenanceLog).where(MaintenanceLog.machine_id == machine_id)).all():
        session.delete(log)
    session.delete(machine)
    session.commit()


@router.get("/{machine_id}/sensor-readings", response_model=list[SensorReadingRead])
def list_machine_readings(
    machine_id: int,
    limit: int = 100,
    session: Session = Depends(get_session),
) -> list[SensorReading]:
    if session.get(Machine, machine_id) is None:
        raise HTTPException(status_code=404, detail="Machine not found")

    return session.exec(
        select(SensorReading)
        .where(SensorReading.machine_id == machine_id)
        .order_by(desc(SensorReading.timestamp))
        .limit(limit)
    ).all()
