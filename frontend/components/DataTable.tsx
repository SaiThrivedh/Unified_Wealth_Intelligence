function cell(value: unknown) {
  if (value === null || value === undefined) return "—";
  if (typeof value === "object") return JSON.stringify(value);
  return String(value);
}

export default function DataTable({ rows }: { rows: Record<string, unknown>[] }) {
  if (!rows.length) {
    return <p className="text-sm text-zinc-500">No records</p>;
  }

  const keys = Array.from(
    new Set(rows.flatMap((row) => Object.keys(row)))
  );

  return (
    <div className="overflow-auto rounded-lg border border-zinc-200 bg-white">
      <table className="min-w-full text-left text-sm">
        <thead className="border-b border-zinc-200 bg-zinc-50">
          <tr>
            {keys.map((key) => (
              <th key={key} className="px-3 py-2 font-medium text-zinc-600">
                {key}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-zinc-100 last:border-0">
              {keys.map((key) => (
                <td key={key} className="px-3 py-2 text-zinc-800">
                  {cell(row[key])}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
