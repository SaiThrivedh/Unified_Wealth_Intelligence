"use client";

import AppShell from "@/components/AppShell";
import DataTable from "@/components/DataTable";
import { PageStatus } from "@/components/PageStatus";
import { useApiData } from "@/hooks/useApiData";

const API_PATH = "/api/mutual-funds/transactions";

export default function investorfundstransactionsPage() {
  const { data, loading, error } = useApiData<unknown>(API_PATH);
  const rows = Array.isArray(data) ? (data as Record<string, unknown>[]) : [];

  return (
    <AppShell role="investor" title="Funds · Transactions">
      <PageStatus loading={loading} error={error} />
      {!loading && !error && <DataTable rows={rows} />}
    </AppShell>
  );
}
