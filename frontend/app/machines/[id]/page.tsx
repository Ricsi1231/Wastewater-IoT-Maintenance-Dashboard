import { notFound } from "next/navigation";

import { Card, CardTitle } from "@/components/card";
import { SensorLineChart } from "@/components/charts";
import { StatusBadge } from "@/components/status-badge";
import { api } from "@/lib/api";
import { formatDateTime, formatNumber } from "@/lib/format";

export default async function MachineDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const machineId = Number(id);
  if (!Number.isInteger(machineId)) {
    notFound();
  }

  const [machine, readings, alerts, logs] = await Promise.all([
    api.machine(machineId),
    api.sensorReadings(machineId),
    api.alerts(),
    api.maintenanceLogs(),
  ]);
  const machineAlerts = alerts.filter((alert) => alert.machine_id === machineId);
  const machineLogs = logs.filter((log) => log.machine_id === machineId);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-ink">{machine.name}</h1>
          <p className="mt-1 text-sm text-muted">
            {machine.type} / {machine.location}
          </p>
        </div>
        <StatusBadge value={machine.status} />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardTitle>Temperature</CardTitle>
          <p className="text-3xl font-semibold">{formatNumber(machine.latest_temperature)} C</p>
        </Card>
        <Card>
          <CardTitle>Vibration</CardTitle>
          <p className="text-3xl font-semibold">{formatNumber(machine.latest_vibration)} mm/s</p>
        </Card>
        <Card>
          <CardTitle>Runtime</CardTitle>
          <p className="text-3xl font-semibold">{formatNumber(machine.latest_runtime_hours, 0)} h</p>
          <p className="mt-2 text-xs text-muted">{formatDateTime(machine.last_update_time)}</p>
        </Card>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <Card>
          <CardTitle>Temperature history</CardTitle>
          <SensorLineChart color="#0f766e" dataKey="temperature" readings={readings} unit=" C" />
        </Card>
        <Card>
          <CardTitle>Vibration history</CardTitle>
          <SensorLineChart color="#b54708" dataKey="vibration" readings={readings} unit=" mm/s" />
        </Card>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <Card>
          <CardTitle>Alert history</CardTitle>
          <div className="space-y-3">
            {machineAlerts.length === 0 ? <p className="text-sm text-muted">No alerts recorded.</p> : null}
            {machineAlerts.slice(0, 6).map((alert) => (
              <div className="rounded border border-line p-3" key={alert.id}>
                <div className="flex items-center justify-between">
                  <p className="font-medium">{alert.type}</p>
                  <StatusBadge value={alert.severity} />
                </div>
                <p className="mt-2 text-sm text-muted">{alert.message}</p>
                <p className="mt-2 text-xs text-muted">{formatDateTime(alert.timestamp)}</p>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <CardTitle>Maintenance history</CardTitle>
          <div className="space-y-3">
            {machineLogs.length === 0 ? <p className="text-sm text-muted">No maintenance logs recorded.</p> : null}
            {machineLogs.slice(0, 6).map((log) => (
              <div className="rounded border border-line p-3" key={log.id}>
                <p className="font-medium">{log.description}</p>
                <p className="mt-1 text-sm text-muted">By {log.performed_by}</p>
                {log.notes ? <p className="mt-2 text-sm text-muted">{log.notes}</p> : null}
                <p className="mt-2 text-xs text-muted">{formatDateTime(log.timestamp)}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
