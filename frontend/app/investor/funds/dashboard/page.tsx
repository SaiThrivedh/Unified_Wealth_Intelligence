"use client";

import AppShell from "@/components/AppShell";
import BarChartCard from "@/components/charts/BarChartCard";
import PieChartCard from "@/components/charts/PieChartCard";
import { PageStatus } from "@/components/PageStatus";
import SummaryCards from "@/components/SummaryCards";
import { useApiData } from "@/hooks/useApiData";

const API_PATH = "/api/mutual-funds/dashboard";

type FundsDashboard = {
  holdings?: Record<string, unknown>[];
  sips?: Record<string, unknown>[];
  summary?: Record<string, unknown>;
};

function num(v: unknown) {
  return Number(v) || 0;
}

export default function InvestorFundsDashboardPage() {
  const { data, loading, error } = useApiData<FundsDashboard>(API_PATH);
  const holdings = data?.holdings ?? [];
  const summary = data?.summary ?? {};

  const valueBars = holdings.slice(0, 8).map((h) => ({
    scheme: String(h.scheme_name ?? h.scheme_code ?? "—"),
    value: num(h.current_value),
  }));

  const allocation = [
    { name: "Invested", value: num(summary.invested) },
    { name: "Current", value: num(summary.current_value) },
  ];

  return (
    <AppShell role="investor" title="Funds · Dashboard">
      <PageStatus loading={loading} error={error} />
      {!loading && !error && (
        <div className="space-y-4">
          <SummaryCards data={summary} />
          <div className="grid gap-4 lg:grid-cols-2">
            <PieChartCard title="Invested vs current" data={allocation} />
            <BarChartCard title="Fund values" data={valueBars} xKey="scheme" yKey="value" />
          </div>
        </div>
      )}
    </AppShell>
  );
}
