export default function SummaryCards({
  data,
}: {
  data: Record<string, unknown>;
}) {
  const entries = Object.entries(data);
  if (!entries.length) {
    return <p className="text-sm text-zinc-500">No summary data</p>;
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {entries.map(([key, value]) => (
        <div
          key={key}
          className="rounded-lg border border-zinc-200 bg-white p-4"
        >
          <p className="text-xs font-medium uppercase text-zinc-400">{key}</p>
          <p className="mt-1 text-lg font-semibold text-zinc-900">
            {value === null || value === undefined ? "—" : String(value)}
          </p>
        </div>
      ))}
    </div>
  );
}
