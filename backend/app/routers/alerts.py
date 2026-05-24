from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import desc
from sqlmodel import Session, select

from app.database import get_session
from app.models import Alert, Machine
from app.schemas import AlertRead, AlertUpdate

router = APIRouter(prefix="/api/alerts", tags=["alerts"])


def alert_to_read(alert: Alert, machine_name: str | None) -> AlertRead:
    return AlertRead(
        id=alert.id,
        machine_id=alert.machine_id,
        machine_name=machine_name,
        type=alert.type,
        severity=alert.severity,
        message=alert.message,
        status=alert.status,
        timestamp=alert.timestamp,
    )


@router.get("", response_model=list[AlertRead])
def list_alerts(session: Session = Depends(get_session)) -> list[AlertRead]:
    alerts = session.exec(select(Alert).order_by(desc(Alert.timestamp))).all()
    machine_ids = {alert.machine_id for alert in alerts}
    machines = session.exec(select(Machine).where(Machine.id.in_(machine_ids))).all() if machine_ids else []
    names = {machine.id: machine.name for machine in machines}
    return [alert_to_read(alert, names.get(alert.machine_id)) for alert in alerts]


@router.put("/{alert_id}", response_model=AlertRead)
def update_alert(alert_id: int, payload: AlertUpdate, session: Session = Depends(get_session)) -> AlertRead:
    alert = session.get(Alert, alert_id)
    if alert is None:
        raise HTTPException(status_code=404, detail="Alert not found")

    alert.status = payload.status
    session.add(alert)
    session.commit()
    session.refresh(alert)
    machine = session.get(Machine, alert.machine_id)
    return alert_to_read(alert, machine.name if machine else None)
