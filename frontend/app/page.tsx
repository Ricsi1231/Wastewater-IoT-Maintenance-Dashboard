import Link from "next/link";
import { AlertTriangle, Activity, Gauge, Thermometer } from "lucide-react";

import { Card, CardTitle } from "@/components/card";
import { SensorLineChart } from "@/components/charts";
import { StatusBadge } from "@/components/status-badge";
import { api } from "@/lib/api";
import { formatDateTime, formatNumber } from "@/lib/format";

export default async function DashboardPage() {
  const [machines, alerts] = await Promise.all([api.machines(), api.alerts()]);
  const activeAlerts = alerts.filter((alert) => alert.status !== "solved");
  const criticalAlerts = activeAlerts.filter((alert) => alert.severity === "critical");
  const chartMachine = machines[0];
  const readings = chartMachine ? await api.sensorReadings(chartMachine.id) : [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-ink">Dashboard</h1>
        <p className="mt-1 text-sm text-muted">Current equipment condition and recent sensor activity.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardTitle>Total machines</CardTitle>
          <div className="flex items-end justify-between">
            <p className="text-3xl font-semibold">{machines.length}</p>
            <Gauge className="text-accent" />
          </div>
        </Card>
        <Card>
          <CardTitle>Active alerts</CardTitle>
          <div className="flex items-end justify-between">
            <p className="text-3xl font-semibold">{activeAlerts.length}</p>
            <AlertTriangle className="text-warning" />
          </div>
        </Card>
        <Card>
          <CardTitle>Critical alerts</CardTitle>
          <div className="flex items-end justify-between">
            <p className="text-3xl font-semibold">{criticalAlerts.length}</p>
            <AlertTriangle className="text-danger" />
          </div>
        </Card>
        <Card>
          <CardTitle>Avg temperature</CardTitle>
          <div className="flex items-end justify-between">
            <p className="text-3xl font-semibold">
              {formatNumber(
                machines.reduce((sum, machine) => sum + (machine.latest_temperature ?? 0), 0) /
                  Math.max(machines.filter((machine) => machine.latest_temperature != null).length, 1),
              )}
              <span className="text-base text-muted"> C</span>
            </p>
            <Thermometer className="text-accent" />
          </div>
        </Card>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.3fr_0.7fr]">
        <Card>
          <CardTitle>Machine status</CardTitle>
          <div className="grid gap-3 md:grid-cols-2">
            {machines.map((machine) => (
              <Link
                className="rounded-md border border-line p-3 transition hover:border-accent"
                href={`/machines/${machine.id}`}
                key={machine.id}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-medium">{machine.name}</p>
                    <p className="text-sm text-muted">
                      {machine.type} / {machine.location}
                    </p>
                  </div>
                  <StatusBadge value={machine.status} />
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                  <div>
                    <p className="text-muted">Temperature</p>
                    <p className="font-semibold">{formatNumber(machine.latest_temperature)} C</p>
                  </div>
                  <div>
                    <p className="text-muted">Vibration</p>
                    <p className="font-semibold">{formatNumber(machine.latest_vibration)} mm/s</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Card>

        <Card>
          <CardTitle>Recent alerts</CardTitle>
          <div className="space-y-3">
            {alerts.slice(0, 5).map((alert) => (
              <div className="rounded border border-line p-3" key={alert.id}>
                <div className="flex items-center justify-between gap-3">
                  <p className="font-medium">{alert.machine_name}</p>
                  <StatusBadge value={alert.severity} />
                </div>
                <p className="mt-2 text-sm text-muted">{alert.message}</p>
                <p className="mt-2 text-xs text-muted">{formatDateTime(alert.timestamp)}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card>
        <CardTitle>Recent trend {chartMachine ? `for ${chartMachine.name}` : ""}</CardTitle>
        <div className="mb-3 flex items-center gap-2 text-sm text-muted">
          <Activity size={16} />
          Temperature trend from latest seeded readings
        </div>
        <SensorLineChart color="#0f766e" dataKey="temperature" readings={readings} unit=" C" />
      </Card>
    </div>
  );
}
