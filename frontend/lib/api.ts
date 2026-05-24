import type { Alert, AlertStatus, Machine, MaintenanceLog, SensorReading } from "@/types";

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";

async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options?.headers ?? {}),
    },
    cache: "no-store",
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(detail || `Request failed with ${response.status}`);
  }

  if (response.status === 204) {
    return undefined as T;
  }

  return response.json() as Promise<T>;
}

export const api = {
  machines: () => request<Machine[]>("/api/machines"),
  machine: (id: number) => request<Machine>(`/api/machines/${id}`),
  sensorReadings: (machineId: number) =>
    request<SensorReading[]>(`/api/machines/${machineId}/sensor-readings?limit=100`),
  alerts: () => request<Alert[]>("/api/alerts"),
  updateAlert: (id: number, status: AlertStatus) =>
    request<Alert>(`/api/alerts/${id}`, {
      method: "PUT",
      body: JSON.stringify({ status }),
    }),
  maintenanceLogs: () => request<MaintenanceLog[]>("/api/maintenance-logs"),
  createMaintenanceLog: (payload: {
    machine_id: number;
    description: string;
    performed_by: string;
    notes?: string;
  }) =>
    request<MaintenanceLog>("/api/maintenance-logs", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  estimateGas: (payload: { sludge_amount: number; gas_yield_factor: number }) =>
    request<{ sludge_amount: number; gas_yield_factor: number; estimated_gas: number }>("/api/gas-estimation", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};
