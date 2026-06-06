"use client";

import AppShell from "@/components/AppShell";
import DataTable from "@/components/DataTable";
import { PageStatus } from "@/components/PageStatus";
import SummaryCards from "@/components/SummaryCards";
import { useApiData } from "@/hooks/useApiData";

const API_PATH = "/api/mutual-funds/summary";

export default function investorfundssummaryPage() {
  const { data, loading, error } = useApiData<unknown>(API_PATH);
  const record =
    data && typeof data === "object" && !Array.isArray(data)
      ? (data as Record<string, unknown>)
      : {};
  const rows = Array.isArray(data) ? (data as Record<string, unknown>[]) : [];

  return (
    <AppShell role="investor" title="Funds · Summary">
      <PageStatus loading={loading} error={error} />
      {!loading && !error && Object.keys(record).length > 0 && (
        <SummaryCards data={record} />
      )}
      {!loading && !error && rows.length > 0 && <DataTable rows={rows} />}
    </AppShell>
  );
}
