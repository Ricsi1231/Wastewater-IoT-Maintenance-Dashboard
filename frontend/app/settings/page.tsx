import { Card, CardTitle } from "@/components/card";

const thresholds = [
  ["Temperature warning", "> 80 C"],
  ["Temperature critical", "> 95 C"],
  ["Vibration warning", "> 5.0 mm/s"],
  ["Vibration critical", "> 8.0 mm/s"],
  ["MQTT topic", "wastewater/machine/{machine_id}/sensors"],
];

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-ink">Settings</h1>
        <p className="mt-1 text-sm text-muted">MVP configuration reference for alerting and MQTT integration.</p>
      </div>

      <Card className="max-w-3xl">
        <CardTitle>Alert and integration defaults</CardTitle>
        <dl className="divide-y divide-line">
          {thresholds.map(([label, value]) => (
            <div className="grid gap-2 py-3 sm:grid-cols-[220px_1fr]" key={label}>
              <dt className="text-sm font-medium">{label}</dt>
              <dd className="font-mono text-sm text-muted">{value}</dd>
            </div>
          ))}
        </dl>
      </Card>
    </div>
  );
}
