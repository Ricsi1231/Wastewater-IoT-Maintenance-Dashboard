import type { AlertSeverity, AlertStatus, MachineStatus } from "@/types";

type BadgeValue = MachineStatus | AlertSeverity | AlertStatus;

const styles: Record<string, string> = {
  normal: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  info: "bg-sky-50 text-sky-700 ring-sky-200",
  warning: "bg-amber-50 text-amber-800 ring-amber-200",
  critical: "bg-red-50 text-red-700 ring-red-200",
  offline: "bg-slate-100 text-slate-700 ring-slate-200",
  open: "bg-red-50 text-red-700 ring-red-200",
  acknowledged: "bg-blue-50 text-blue-700 ring-blue-200",
  solved: "bg-emerald-50 text-emerald-700 ring-emerald-200",
};

export function StatusBadge({ value }: { value: BadgeValue }) {
  return (
    <span className={`inline-flex items-center rounded px-2 py-1 text-xs font-medium ring-1 ${styles[value]}`}>
      {value}
    </span>
  );
}
