"use client";

import { useEffect, useState } from "react";
import AppShell from "@/components/AppShell";
import BarChartCard from "@/components/charts/BarChartCard";
import PieChartCard from "@/components/charts/PieChartCard";
import { PageStatus } from "@/components/PageStatus";
import SummaryCards from "@/components/SummaryCards";
import { api, ApiError } from "@/lib/api";

const EQUITY_SUMMARY = "/api/equity/summary";
const FUNDS_SUMMARY = "/api/mutual-funds/summary";
const REALESTATE_SUMMARY = "/api/real-estate/summary";

function num(v: unknown) {
  return Number(v) || 0;
}

export default function InvestorPortfolioPage() {
  const [equity, setEquity] = useState<Record<string, unknown>>({});
  const [funds, setFunds] = useState<Record<string, unknown>>({});
  const [realestate, setRealestate] = useState<Record<string, unknown>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const [e, f, r] = await Promise.all([
          api<Record<string, unknown>>(EQUITY_SUMMARY),
          api<Record<string, unknown>>(FUNDS_SUMMARY),
          api<Record<string, unknown>>(REALESTATE_SUMMARY),
        ]);
        if (!cancelled) {
          setEquity(e);
          setFunds(f);
          setRealestate(r);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof ApiError ? err.message : "Failed to load");
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, []);

  const allocation = [
    { name: "Equity", value: num(equity.current_value) },
    { name: "Funds", value: num(funds.current_value) },
    { name: "Real estate", value: num(realestate.current_value) },
  ];

  const investedVsCurrent = [
    { name: "Equity", invested: num(equity.invested), current: num(equity.current_value) },
    { name: "Funds", invested: num(funds.invested), current: num(funds.current_value) },
    {
      name: "Real estate",
      invested: num(realestate.invested),
      current: num(realestate.current_value),
    },
  ].flatMap((row) => [
    { asset: `${row.name} invested`, amount: row.invested },
    { asset: `${row.name} current`, amount: row.current },
  ]);

  return (
    <AppShell role="investor" title="Portfolio">
      <PageStatus loading={loading} error={error} />
      {!loading && !error && (
        <div className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-2">
            <PieChartCard title="Allocation by asset class" data={allocation} />
            <BarChartCard
              title="Invested vs current value"
              data={investedVsCurrent}
              xKey="asset"
              yKey="amount"
            />
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase text-zinc-400">Equity</p>
              <SummaryCards data={equity} />
            </div>
            <div>
              <p className="mb-2 text-xs font-semibold uppercase text-zinc-400">Funds</p>
              <SummaryCards data={funds} />
            </div>
            <div>
              <p className="mb-2 text-xs font-semibold uppercase text-zinc-400">Real estate</p>
              <SummaryCards data={realestate} />
            </div>
          </div>
        </div>
      )}
    </AppShell>
  );
}
