import { Card } from "@/components/card";
import { StatusBadge } from "@/components/status-badge";
import { api } from "@/lib/api";
import { formatDateTime } from "@/lib/format";
import { updateAlertStatus } from "./actions";

export default async function AlertsPage() {
  const alerts = await api.alerts();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-ink">Alerts</h1>
        <p className="mt-1 text-sm text-muted">Rule-based warnings and critical states from sensor readings.</p>
      </div>

      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] border-collapse text-sm">
            <thead className="bg-slate-50 text-left text-xs uppercase text-muted">
              <tr>
                <th className="border-b border-line px-4 py-3">Machine</th>
                <th className="border-b border-line px-4 py-3">Type</th>
                <th className="border-b border-line px-4 py-3">Severity</th>
                <th className="border-b border-line px-4 py-3">Message</th>
                <th className="border-b border-line px-4 py-3">Status</th>
                <th className="border-b border-line px-4 py-3">Timestamp</th>
                <th className="border-b border-line px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {alerts.map((alert) => (
                <tr className="align-top hover:bg-slate-50" key={alert.id}>
                  <td className="border-b border-line px-4 py-3 font-medium">{alert.machine_name}</td>
                  <td className="border-b border-line px-4 py-3">{alert.type}</td>
                  <td className="border-b border-line px-4 py-3">
                    <StatusBadge value={alert.severity} />
                  </td>
                  <td className="max-w-sm border-b border-line px-4 py-3">{alert.message}</td>
                  <td className="border-b border-line px-4 py-3">
                    <StatusBadge value={alert.status} />
                  </td>
                  <td className="border-b border-line px-4 py-3">{formatDateTime(alert.timestamp)}</td>
                  <td className="border-b border-line px-4 py-3">
                    <form action={updateAlertStatus} className="flex gap-2">
                      <input name="id" type="hidden" value={alert.id} />
                      <select className="rounded border border-line px-2 py-1" defaultValue={alert.status} name="status">
                        <option value="open">open</option>
                        <option value="acknowledged">acknowledged</option>
                        <option value="solved">solved</option>
                      </select>
                      <button className="rounded bg-ink px-3 py-1 text-white" type="submit">
                        Save
                      </button>
                    </form>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
