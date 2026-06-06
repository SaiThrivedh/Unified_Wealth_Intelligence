"use client";

import AppShell from "@/components/AppShell";
import BarChartCard from "@/components/charts/BarChartCard";
import PieChartCard from "@/components/charts/PieChartCard";
import { PageStatus } from "@/components/PageStatus";
import SummaryCards from "@/components/SummaryCards";
import { useApiData } from "@/hooks/useApiData";

const API_PATH = "/api/equity/dashboard";

type EquityDashboard = {
  holdings?: Record<string, unknown>[];
  transactions?: Record<string, unknown>[];
  summary?: Record<string, unknown>;
};

function num(v: unknown) {
  return Number(v) || 0;
}

export default function InvestorEquityDashboardPage() {
  const { data, loading, error } = useApiData<EquityDashboard>(API_PATH);
  const holdings = data?.holdings ?? [];
  const summary = data?.summary ?? {};

  const profitBars = holdings.map((h) => ({
    symbol: String(h.stock_symbol ?? "—"),
    profit: num(h.profit),
  }));

  const allocation = [
    { name: "Invested", value: num(summary.invested) },
    { name: "Current", value: num(summary.current_value) },
  ];

  return (
    <AppShell role="investor" title="Equity · Dashboard">
      <PageStatus loading={loading} error={error} />
      {!loading && !error && (
        <div className="space-y-4">
          <SummaryCards data={summary} />
          <div className="grid gap-4 lg:grid-cols-2">
            <PieChartCard title="Invested vs current" data={allocation} />
            <BarChartCard title="P/L by holding" data={profitBars} xKey="symbol" yKey="profit" />
          </div>
        </div>
      )}
    </AppShell>
  );
}
