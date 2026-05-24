import { GasEstimationForm } from "./gas-form";

export default function GasEstimationPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-ink">Gas Estimation</h1>
        <p className="mt-1 text-sm text-muted">Simple sludge amount and gas yield factor calculation.</p>
      </div>
      <GasEstimationForm />
    </div>
  );
}
