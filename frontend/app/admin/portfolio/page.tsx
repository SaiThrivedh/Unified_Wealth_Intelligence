"use client";

import { useEffect, useState } from "react";
import AppShell from "@/components/AppShell";
import BarChartCard from "@/components/charts/BarChartCard";
import PieChartCard from "@/components/charts/PieChartCard";
import { PageStatus } from "@/components/PageStatus";
import { api, ApiError } from "@/lib/api";

const EQUITY_SUMMARY = "/api/equity/admin/summary";
const FUNDS_SUMMARY = "/api/mutual-funds/admin/summary";
const REALESTATE_SUMMARY = "/api/real-estate/admin/summary";

function num(v: unknown) {
  return Number(v) || 0;
}

function sumField(rows: Record<string, unknown>[], key: string) {
  return rows.reduce((acc, row) => acc + num(row[key]), 0);
}

export default function AdminPortfolioPage() {
  const [equityRows, setEquityRows] = useState<Record<string, unknown>[]>([]);
  const [fundsRows, setFundsRows] = useState<Record<string, unknown>[]>([]);
  const [reRows, setReRows] = useState<Record<string, unknown>[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const [e, f, r] = await Promise.all([
          api<Record<string, unknown>[]>(EQUITY_SUMMARY),
          api<Record<string, unknown>[]>(FUNDS_SUMMARY),
          api<Record<string, unknown>[]>(REALESTATE_SUMMARY),
        ]);
        if (!cancelled) {
          setEquityRows(Array.isArray(e) ? e : []);
          setFundsRows(Array.isArray(f) ? f : []);
          setReRows(Array.isArray(r) ? r : []);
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
    { name: "Equity", value: sumField(equityRows, "current_value") },
    { name: "Funds", value: sumField(fundsRows, "current_value") },
    { name: "Real estate", value: sumField(reRows, "current_value") },
  ];

  const profitByClass = [
    { class: "Equity", profit: sumField(equityRows, "total_profit") },
    { class: "Funds", profit: sumField(fundsRows, "total_profit") },
    { class: "Real estate", profit: sumField(reRows, "total_profit") },
  ];

  return (
    <AppShell role="admin" title="Portfolio">
      <PageStatus loading={loading} error={error} />
      {!loading && !error && (
        <div className="grid gap-4 lg:grid-cols-2">
          <PieChartCard title="Platform allocation" data={allocation} />
          <BarChartCard
            title="Total profit by asset class"
            data={profitByClass}
            xKey="class"
            yKey="profit"
          />
        </div>
      )}
    </AppShell>
  );
}
