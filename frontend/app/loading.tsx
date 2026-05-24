export default function LoadingPage() {
  return (
    <div className="space-y-4">
      <div className="h-8 w-64 animate-pulse rounded bg-slate-200" />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {[1, 2, 3, 4].map((item) => (
          <div className="h-32 animate-pulse rounded-md bg-slate-200" key={item} />
        ))}
      </div>
      <div className="h-96 animate-pulse rounded-md bg-slate-200" />
    </div>
  );
}
