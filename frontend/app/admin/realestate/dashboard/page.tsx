"use client";

import AppShell from "@/components/AppShell";
import BarChartCard from "@/components/charts/BarChartCard";
import PieChartCard from "@/components/charts/PieChartCard";
import { PageStatus } from "@/components/PageStatus";
import { useApiData } from "@/hooks/useApiData";

const API_PATH = "/api/real-estate/admin/summary";

function num(v: unknown) {
  return Number(v) || 0;
}

export default function AdminRealestateDashboardPage() {
  const { data, loading, error } = useApiData<Record<string, unknown>[]>(API_PATH);
  const rows = Array.isArray(data) ? data : [];

  const profitBars = rows.map((r) => ({
    investor: String(r.investor_id ?? "—").slice(0, 8),
    profit: num(r.profit ?? r.total_profit),
  }));

  const valuePie = rows.map((r) => ({
    name: String(r.investor_id ?? "—").slice(0, 8),
    value: num(r.current_value),
  }));

  return (
    <AppShell role="admin" title="Real estate · Dashboard">
      <PageStatus loading={loading} error={error} />
      {!loading && !error && (
        <div className="grid gap-4 lg:grid-cols-2">
          <PieChartCard title="Value by investor" data={valuePie} />
          <BarChartCard title="Profit by investor" data={profitBars} xKey="investor" yKey="profit" />
        </div>
      )}
    </AppShell>
  );
}
