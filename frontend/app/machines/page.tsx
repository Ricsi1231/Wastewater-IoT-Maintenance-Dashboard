import Link from "next/link";

import { Card, CardTitle } from "@/components/card";
import { StatusBadge } from "@/components/status-badge";
import { api } from "@/lib/api";
import { formatDateTime, formatNumber } from "@/lib/format";
import { createMachine } from "./actions";

export default async function MachinesPage() {
  const machines = await api.machines();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-ink">Machines</h1>
        <p className="mt-1 text-sm text-muted">All monitored rotating equipment and latest readings.</p>
      </div>

      <Card>
        <CardTitle>Add machine</CardTitle>
        <form action={createMachine} className="grid gap-3 md:grid-cols-[1fr_150px_1fr_140px_auto]">
          <input className="rounded border border-line px-3 py-2 text-sm" name="name" placeholder="Pump 3" required />
          <select className="rounded border border-line px-3 py-2 text-sm" name="type" required>
            <option value="Pump">Pump</option>
            <option value="Motor">Motor</option>
            <option value="Mixer">Mixer</option>
            <option value="Blower">Blower</option>
          </select>
          <input className="rounded border border-line px-3 py-2 text-sm" name="location" placeholder="Line C" required />
          <select className="rounded border border-line px-3 py-2 text-sm" name="status" required>
            <option value="normal">normal</option>
            <option value="warning">warning</option>
            <option value="critical">critical</option>
            <option value="offline">offline</option>
          </select>
          <button className="rounded bg-accent px-4 py-2 text-sm font-medium text-white" type="submit">
            Add
          </button>
        </form>
      </Card>

      <Card className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[820px] border-collapse text-sm">
            <thead className="bg-slate-50 text-left text-xs uppercase text-muted">
              <tr>
                <th className="border-b border-line px-4 py-3">Machine</th>
                <th className="border-b border-line px-4 py-3">Type</th>
                <th className="border-b border-line px-4 py-3">Location</th>
                <th className="border-b border-line px-4 py-3">Status</th>
                <th className="border-b border-line px-4 py-3">Temperature</th>
                <th className="border-b border-line px-4 py-3">Vibration</th>
                <th className="border-b border-line px-4 py-3">Last update</th>
              </tr>
            </thead>
            <tbody>
              {machines.map((machine) => (
                <tr className="hover:bg-slate-50" key={machine.id}>
                  <td className="border-b border-line px-4 py-3">
                    <Link className="font-medium text-accent hover:underline" href={`/machines/${machine.id}`}>
                      {machine.name}
                    </Link>
                  </td>
                  <td className="border-b border-line px-4 py-3">{machine.type}</td>
                  <td className="border-b border-line px-4 py-3">{machine.location}</td>
                  <td className="border-b border-line px-4 py-3">
                    <StatusBadge value={machine.status} />
                  </td>
                  <td className="border-b border-line px-4 py-3">{formatNumber(machine.latest_temperature)} C</td>
                  <td className="border-b border-line px-4 py-3">{formatNumber(machine.latest_vibration)} mm/s</td>
                  <td className="border-b border-line px-4 py-3">{formatDateTime(machine.last_update_time)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
