from datetime import datetime, timezone
from enum import Enum
from typing import Optional

from sqlmodel import Field, Relationship, SQLModel


def utc_now() -> datetime:
    return datetime.now(timezone.utc)


class MachineStatus(str, Enum):
    normal = "normal"
    warning = "warning"
    critical = "critical"
    offline = "offline"


class MachineType(str, Enum):
    pump = "Pump"
    motor = "Motor"
    mixer = "Mixer"
    blower = "Blower"


class AlertSeverity(str, Enum):
    info = "info"
    warning = "warning"
    critical = "critical"


class AlertStatus(str, Enum):
    open = "open"
    acknowledged = "acknowledged"
    solved = "solved"


class Machine(SQLModel, table=True):
    __tablename__ = "machines"

    id: Optional[int] = Field(default=None, primary_key=True)
    name: str = Field(index=True, max_length=120)
    type: str = Field(max_length=40)
    location: str = Field(max_length=160)
    status: MachineStatus = Field(default=MachineStatus.normal, index=True)
    created_at: datetime = Field(default_factory=utc_now, index=True)

    sensor_readings: list["SensorReading"] = Relationship(back_populates="machine")
    alerts: list["Alert"] = Relationship(back_populates="machine")
    maintenance_logs: list["MaintenanceLog"] = Relationship(back_populates="machine")


class SensorReading(SQLModel, table=True):
    __tablename__ = "sensor_readings"

    id: Optional[int] = Field(default=None, primary_key=True)
    machine_id: int = Field(foreign_key="machines.id", index=True)
    temperature: float
    vibration: float
    runtime_hours: float
    machine_status: Optional[str] = Field(default=None, max_length=40)
    timestamp: datetime = Field(default_factory=utc_now, index=True)

    machine: Optional[Machine] = Relationship(back_populates="sensor_readings")


class Alert(SQLModel, table=True):
    __tablename__ = "alerts"

    id: Optional[int] = Field(default=None, primary_key=True)
    machine_id: int = Field(foreign_key="machines.id", index=True)
    type: str = Field(max_length=80, index=True)
    severity: AlertSeverity = Field(index=True)
    message: str = Field(max_length=500)
    status: AlertStatus = Field(default=AlertStatus.open, index=True)
    timestamp: datetime = Field(default_factory=utc_now, index=True)

    machine: Optional[Machine] = Relationship(back_populates="alerts")


class MaintenanceLog(SQLModel, table=True):
    __tablename__ = "maintenance_logs"

    id: Optional[int] = Field(default=None, primary_key=True)
    machine_id: int = Field(foreign_key="machines.id", index=True)
    description: str = Field(max_length=500)
    performed_by: str = Field(max_length=120)
    notes: Optional[str] = Field(default=None, max_length=1000)
    timestamp: datetime = Field(default_factory=utc_now, index=True)

    machine: Optional[Machine] = Relationship(back_populates="maintenance_logs")
