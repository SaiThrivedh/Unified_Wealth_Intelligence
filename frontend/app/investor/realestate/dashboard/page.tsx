"use client";

import AppShell from "@/components/AppShell";
import BarChartCard from "@/components/charts/BarChartCard";
import PieChartCard from "@/components/charts/PieChartCard";
import { PageStatus } from "@/components/PageStatus";
import SummaryCards from "@/components/SummaryCards";
import { useApiData } from "@/hooks/useApiData";

const API_PATH = "/api/real-estate/dashboard";

type ReDashboard = {
  holdings?: Record<string, unknown>[];
  rentals?: Record<string, unknown>[];
  summary?: Record<string, unknown>;
};

function num(v: unknown) {
  return Number(v) || 0;
}

export default function InvestorRealestateDashboardPage() {
  const { data, loading, error } = useApiData<ReDashboard>(API_PATH);
  const holdings = data?.holdings ?? [];
  const rentals = data?.rentals ?? [];
  const summary = data?.summary ?? {};

  const profitBars = holdings.map((h) => ({
    property: String(h.property_name ?? "—"),
    profit: num(h.profit),
  }));

  const rentBars = rentals.map((r) => ({
    property: String(r.property_id ?? "—"),
    rent: num(r.monthly_rent),
  }));

  const allocation = [
    { name: "Invested", value: num(summary.invested) },
    { name: "Current", value: num(summary.current_value) },
  ];

  return (
    <AppShell role="investor" title="Real estate · Dashboard">
      <PageStatus loading={loading} error={error} />
      {!loading && !error && (
        <div className="space-y-4">
          <SummaryCards data={summary} />
          <div className="grid gap-4 lg:grid-cols-2">
            <PieChartCard title="Invested vs current" data={allocation} />
            <BarChartCard title="Property P/L" data={profitBars} xKey="property" yKey="profit" />
          </div>
          <BarChartCard title="Monthly rent" data={rentBars} xKey="property" yKey="rent" />
        </div>
      )}
    </AppShell>
  );
}
