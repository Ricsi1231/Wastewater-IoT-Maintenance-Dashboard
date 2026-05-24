from app.config import settings
from app.models import Alert, AlertSeverity, MachineStatus, SensorReading


def evaluate_sensor_alerts(reading: SensorReading) -> list[Alert]:
    alerts: list[Alert] = []

    if reading.temperature > settings.temperature_critical_threshold:
        alerts.append(
            Alert(
                machine_id=reading.machine_id,
                type="temperature",
                severity=AlertSeverity.critical,
                message=f"Temperature is critical at {reading.temperature:.1f} C.",
                timestamp=reading.timestamp,
            )
        )
    elif reading.temperature > settings.temperature_warning_threshold:
        alerts.append(
            Alert(
                machine_id=reading.machine_id,
                type="temperature",
                severity=AlertSeverity.warning,
                message=f"Temperature is elevated at {reading.temperature:.1f} C.",
                timestamp=reading.timestamp,
            )
        )

    if reading.vibration > settings.vibration_critical_threshold:
        alerts.append(
            Alert(
                machine_id=reading.machine_id,
                type="vibration",
                severity=AlertSeverity.critical,
                message=f"Vibration is critical at {reading.vibration:.1f} mm/s.",
                timestamp=reading.timestamp,
            )
        )
    elif reading.vibration > settings.vibration_warning_threshold:
        alerts.append(
            Alert(
                machine_id=reading.machine_id,
                type="vibration",
                severity=AlertSeverity.warning,
                message=f"Vibration is elevated at {reading.vibration:.1f} mm/s.",
                timestamp=reading.timestamp,
            )
        )

    return alerts


def status_from_alerts(alerts: list[Alert]) -> MachineStatus:
    if any(alert.severity == AlertSeverity.critical for alert in alerts):
        return MachineStatus.critical
    if any(alert.severity == AlertSeverity.warning for alert in alerts):
        return MachineStatus.warning
    return MachineStatus.normal
