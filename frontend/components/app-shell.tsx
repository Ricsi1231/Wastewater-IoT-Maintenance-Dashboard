"use client";

import { Activity, Bell, Calculator, Gauge, History, ListChecks, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

const navItems = [
  { href: "/", label: "Dashboard", icon: Gauge },
  { href: "/machines", label: "Machines", icon: Activity },
  { href: "/alerts", label: "Alerts", icon: Bell },
  { href: "/maintenance", label: "Maintenance", icon: History },
  { href: "/gas-estimation", label: "Gas Estimation", icon: Calculator },
  { href: "/settings", label: "Settings", icon: ListChecks },
];

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-surface">
      <aside className="fixed inset-y-0 left-0 z-10 hidden w-64 border-r border-line bg-ink text-white lg:block">
        <div className="border-b border-white/10 px-5 py-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded bg-accent">
              <Settings size={20} />
            </div>
            <div>
              <p className="text-sm font-semibold">Wastewater IoT</p>
              <p className="text-xs text-slate-300">Maintenance Dashboard</p>
            </div>
          </div>
        </div>
        <nav className="space-y-1 px-3 py-4">
          {navItems.map((item) => {
            const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            const Icon = item.icon;
            return (
              <Link
                className={`flex items-center gap-3 rounded px-3 py-2 text-sm ${
                  active ? "bg-white text-ink" : "text-slate-200 hover:bg-white/10"
                }`}
                href={item.href}
                key={item.href}
              >
                <Icon size={17} />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-10 border-b border-line bg-panel/95 px-4 py-3 backdrop-blur lg:hidden">
          <div className="flex items-center justify-between">
            <span className="font-semibold">Wastewater IoT</span>
            <nav className="flex gap-2 overflow-x-auto">
              {navItems.slice(0, 4).map((item) => (
                <Link className="rounded border border-line px-2 py-1 text-xs" href={item.href} key={item.href}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
