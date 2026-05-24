from sqlmodel import Session, SQLModel, create_engine

from app.models import AlertSeverity, Machine, MachineStatus
from app.schemas import GasEstimationRequest, SensorReadingCreate
from app.routers.gas import estimate_gas
from app.services.ingestion import ingest_sensor_reading
from app.services.mqtt import handle_sensor_topic


def make_session() -> Session:
    engine = create_engine("sqlite:///:memory:")
    SQLModel.metadata.create_all(engine)
    return Session(engine)


def test_ingestion_creates_critical_alerts() -> None:
    session = make_session()
    machine = Machine(name="Pump Test", type="Pump", location="Line Test", status=MachineStatus.normal)
    session.add(machine)
    session.commit()
    session.refresh(machine)

    result = ingest_sensor_reading(
        SensorReadingCreate(machineId=machine.id, temperature=98.0, vibration=8.4, runtimeHours=1400),
        session,
    )

    assert result.reading.temperature == 98.0
    assert {alert.severity for alert in result.alerts} == {AlertSeverity.critical}
    assert len(result.alerts) == 2
    assert session.get(Machine, machine.id).status == MachineStatus.critical


def test_mqtt_handler_uses_topic_machine_id() -> None:
    session = make_session()
    machine = Machine(name="Blower Test", type="Blower", location="Tank Test", status=MachineStatus.normal)
    session.add(machine)
    session.commit()
    session.refresh(machine)

    result = handle_sensor_topic(
        f"wastewater/machine/{machine.id}/sensors",
        '{"temperature": 70, "vibration": 3.2, "runtimeHours": 500}',
        session,
    )

    assert result.reading.machine_id == machine.id
    assert result.alerts == []


def test_gas_estimation() -> None:
    result = estimate_gas(GasEstimationRequest(sludge_amount=500, gas_yield_factor=0.08))

    assert result.estimated_gas == 40
