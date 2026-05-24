"use client";

export default function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="rounded-md border border-red-200 bg-red-50 p-4 text-red-800">
      <h1 className="font-semibold">Unable to load dashboard data</h1>
      <p className="mt-2 text-sm">{error.message}</p>
      <button className="mt-4 rounded bg-red-700 px-3 py-2 text-sm text-white" onClick={reset} type="button">
        Retry
      </button>
    </div>
  );
}
