export type MachineStatus = "normal" | "warning" | "critical" | "offline";
export type AlertSeverity = "info" | "warning" | "critical";
export type AlertStatus = "open" | "acknowledged" | "solved";

export interface Machine {
  id: number;
  name: string;
  type: string;
  location: string;
  status: MachineStatus;
  created_at: string;
  latest_temperature?: number | null;
  latest_vibration?: number | null;
  latest_runtime_hours?: number | null;
  last_update_time?: string | null;
}

export interface SensorReading {
  id: number;
  machine_id: number;
  temperature: number;
  vibration: number;
  runtime_hours: number;
  machine_status?: string | null;
  timestamp: string;
}

export interface Alert {
  id: number;
  machine_id: number;
  machine_name?: string | null;
  type: string;
  severity: AlertSeverity;
  message: string;
  status: AlertStatus;
  timestamp: string;
}

export interface MaintenanceLog {
  id: number;
  machine_id: number;
  machine_name?: string | null;
  description: string;
  performed_by: string;
  notes?: string | null;
  timestamp: string;
}
