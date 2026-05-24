from datetime import timedelta

from sqlmodel import Session, select

from app.models import Alert, AlertSeverity, Machine, MachineStatus, MaintenanceLog, SensorReading, utc_now


def seed_demo_data(session: Session) -> None:
    existing = session.exec(select(Machine)).first()
    if existing:
        return

    machines = [
        Machine(name="Pump 1", type="Pump", location="Line A", status=MachineStatus.normal),
        Machine(name="Pump 2", type="Pump", location="Line B", status=MachineStatus.warning),
        Machine(name="Motor 1", type="Motor", location="Sludge Mixer", status=MachineStatus.normal),
        Machine(name="Blower 1", type="Blower", location="Aeration Tank", status=MachineStatus.critical),
    ]
    session.add_all(machines)
    session.commit()
    for machine in machines:
        session.refresh(machine)

    now = utc_now()
    for index, machine in enumerate(machines):
        for hours_back in range(12, -1, -2):
            temperature = 56 + index * 7 + (12 - hours_back) * 0.9
            vibration = 2.2 + index * 0.9 + (12 - hours_back) * 0.15
            if machine.name == "Blower 1" and hours_back <= 2:
                temperature += 20
                vibration += 3.0
            session.add(
                SensorReading(
                    machine_id=machine.id,
                    temperature=round(temperature, 1),
                    vibration=round(vibration, 1),
                    runtime_hours=1200 + index * 180 + (12 - hours_back),
                    timestamp=now - timedelta(hours=hours_back),
                )
            )

    session.add_all(
        [
            Alert(
                machine_id=machines[1].id,
                type="vibration",
                severity=AlertSeverity.warning,
                message="Vibration is elevated at 5.8 mm/s.",
                timestamp=now - timedelta(hours=3),
            ),
            Alert(
                machine_id=machines[3].id,
                type="temperature",
                severity=AlertSeverity.critical,
                message="Temperature is critical at 97.2 C.",
                timestamp=now - timedelta(hours=1),
            ),
        ]
    )
    session.add_all(
        [
            MaintenanceLog(
                machine_id=machines[0].id,
                description="Pump 1 seal inspected.",
                performed_by="Maintenance Team A",
                notes="No leak detected.",
                timestamp=now - timedelta(days=2),
            ),
            MaintenanceLog(
                machine_id=machines[2].id,
                description="Motor 1 cleaned and inspected.",
                performed_by="Maintenance Team B",
                notes="Scheduled cleaning completed.",
                timestamp=now - timedelta(days=1, hours=4),
            ),
        ]
    )
    session.commit()
