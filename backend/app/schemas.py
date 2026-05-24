from datetime import datetime
from typing import Optional

from pydantic import BaseModel, ConfigDict, Field

from app.models import AlertSeverity, AlertStatus, MachineStatus


class MachineBase(BaseModel):
    name: str = Field(min_length=1, max_length=120)
    type: str = Field(min_length=1, max_length=40)
    location: str = Field(min_length=1, max_length=160)
    status: MachineStatus = MachineStatus.normal


class MachineCreate(MachineBase):
    pass


class MachineUpdate(BaseModel):
    name: Optional[str] = Field(default=None, min_length=1, max_length=120)
    type: Optional[str] = Field(default=None, min_length=1, max_length=40)
    location: Optional[str] = Field(default=None, min_length=1, max_length=160)
    status: Optional[MachineStatus] = None


class MachineRead(MachineBase):
    id: int
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class MachineWithLatest(MachineRead):
    latest_temperature: Optional[float] = None
    latest_vibration: Optional[float] = None
    latest_runtime_hours: Optional[float] = None
    last_update_time: Optional[datetime] = None


class SensorReadingCreate(BaseModel):
    machine_id: int = Field(alias="machineId")
    temperature: float
    vibration: float
    runtime_hours: float = Field(alias="runtimeHours")
    machine_status: Optional[str] = Field(default=None, alias="machineStatus")
    timestamp: Optional[datetime] = None

    model_config = ConfigDict(populate_by_name=True)


class SensorReadingRead(BaseModel):
    id: int
    machine_id: int
    temperature: float
    vibration: float
    runtime_hours: float
    machine_status: Optional[str]
    timestamp: datetime

    model_config = ConfigDict(from_attributes=True)


class AlertRead(BaseModel):
    id: int
    machine_id: int
    machine_name: Optional[str] = None
    type: str
    severity: AlertSeverity
    message: str
    status: AlertStatus
    timestamp: datetime

    model_config = ConfigDict(from_attributes=True)


class AlertUpdate(BaseModel):
    status: AlertStatus


class MaintenanceLogCreate(BaseModel):
    machine_id: int
    description: str = Field(min_length=1, max_length=500)
    performed_by: str = Field(min_length=1, max_length=120)
    notes: Optional[str] = Field(default=None, max_length=1000)
    timestamp: Optional[datetime] = None


class MaintenanceLogRead(BaseModel):
    id: int
    machine_id: int
    machine_name: Optional[str] = None
    description: str
    performed_by: str
    notes: Optional[str]
    timestamp: datetime

    model_config = ConfigDict(from_attributes=True)


class GasEstimationRequest(BaseModel):
    sludge_amount: float = Field(ge=0)
    gas_yield_factor: float = Field(default=0.08, ge=0)


class GasEstimationResponse(BaseModel):
    sludge_amount: float
    gas_yield_factor: float
    estimated_gas: float


class IngestionResult(BaseModel):
    reading: SensorReadingRead
    alerts: list[AlertRead]
