"use client";

import { useMemo, useState } from "react";

import { Card, CardTitle } from "@/components/card";

export function GasEstimationForm() {
  const [sludgeAmount, setSludgeAmount] = useState(500);
  const [gasYieldFactor, setGasYieldFactor] = useState(0.08);
  const estimatedGas = useMemo(() => sludgeAmount * gasYieldFactor, [gasYieldFactor, sludgeAmount]);

  return (
    <Card className="max-w-2xl">
      <CardTitle>Gas production estimate</CardTitle>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1 block font-medium">Sludge amount kg</span>
          <input
            className="w-full rounded border border-line px-3 py-2"
            min="0"
            onChange={(event) => setSludgeAmount(Number(event.target.value))}
            type="number"
            value={sludgeAmount}
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1 block font-medium">Gas yield factor m3/kg</span>
          <input
            className="w-full rounded border border-line px-3 py-2"
            min="0"
            onChange={(event) => setGasYieldFactor(Number(event.target.value))}
            step="0.01"
            type="number"
            value={gasYieldFactor}
          />
        </label>
      </div>
      <div className="mt-6 rounded-md border border-line bg-slate-50 p-4">
        <p className="text-sm text-muted">Estimated gas production</p>
        <p className="mt-1 text-3xl font-semibold">{estimatedGas.toFixed(1)} m3</p>
      </div>
    </Card>
  );
}
