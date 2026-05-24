import { Card, CardTitle } from "@/components/card";
import { api } from "@/lib/api";
import { formatDateTime } from "@/lib/format";
import { createMaintenanceLog } from "./actions";

export default async function MaintenancePage() {
  const [machines, logs] = await Promise.all([api.machines(), api.maintenanceLogs()]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-ink">Maintenance</h1>
        <p className="mt-1 text-sm text-muted">Maintenance history and new work records.</p>
      </div>

      <div className="grid gap-4 xl:grid-cols-[0.8fr_1.2fr]">
        <Card>
          <CardTitle>Create record</CardTitle>
          <form action={createMaintenanceLog} className="space-y-4">
            <label className="block text-sm">
              <span className="mb-1 block font-medium">Machine</span>
              <select className="w-full rounded border border-line px-3 py-2" name="machine_id" required>
                {machines.map((machine) => (
                  <option key={machine.id} value={machine.id}>
                    {machine.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-sm">
              <span className="mb-1 block font-medium">Description</span>
              <input
                className="w-full rounded border border-line px-3 py-2"
                name="description"
                placeholder="Pump 2 bearing replaced."
                required
              />
            </label>
            <label className="block text-sm">
              <span className="mb-1 block font-medium">Performed by</span>
              <input className="w-full rounded border border-line px-3 py-2" name="performed_by" required />
            </label>
            <label className="block text-sm">
              <span className="mb-1 block font-medium">Notes</span>
              <textarea className="min-h-24 w-full rounded border border-line px-3 py-2" name="notes" />
            </label>
            <button className="rounded bg-accent px-4 py-2 text-sm font-medium text-white" type="submit">
              Add maintenance record
            </button>
          </form>
        </Card>

        <Card>
          <CardTitle>Maintenance log</CardTitle>
          <div className="space-y-3">
            {logs.map((log) => (
              <div className="rounded border border-line p-3" key={log.id}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-medium">{log.description}</p>
                    <p className="mt-1 text-sm text-muted">
                      {log.machine_name} / {log.performed_by}
                    </p>
                  </div>
                  <p className="text-xs text-muted">{formatDateTime(log.timestamp)}</p>
                </div>
                {log.notes ? <p className="mt-2 text-sm text-muted">{log.notes}</p> : null}
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
