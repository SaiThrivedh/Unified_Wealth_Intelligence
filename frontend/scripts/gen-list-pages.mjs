import fs from "fs";
import path from "path";

const root = path.join(import.meta.dirname, "..");

const investor = [
  ["equity", "holdings", "/api/equity/holdings", "Equity · Holdings"],
  ["equity", "transactions", "/api/equity/transactions", "Equity · Transactions"],
  ["equity", "watchlist", "/api/equity/watchlist", "Equity · Watchlist"],
  ["equity", "summary", "/api/equity/summary", "Equity · Summary", true],
  ["funds", "holdings", "/api/mutual-funds/holdings", "Funds · Holdings"],
  ["funds", "transactions", "/api/mutual-funds/transactions", "Funds · Transactions"],
  ["funds", "sips", "/api/mutual-funds/sips", "Funds · SIPs"],
  ["funds", "summary", "/api/mutual-funds/summary", "Funds · Summary", true],
  ["realestate", "holdings", "/api/real-estate/holdings", "Real estate · Holdings"],
  ["realestate", "rentals", "/api/real-estate/rentals", "Real estate · Rentals"],
  ["realestate", "transactions", "/api/real-estate/transactions", "Real estate · Transactions"],
  ["realestate", "summary", "/api/real-estate/summary", "Real estate · Summary", true],
];

const admin = [
  ["equity", "holdings", "/api/equity/admin/holdings", "Equity · Holdings"],
  ["equity", "transactions", "/api/equity/admin/transactions", "Equity · Transactions"],
  ["equity", "watchlist", "/api/equity/admin/watchlist", "Equity · Watchlist"],
  ["equity", "summary", "/api/equity/admin/summary", "Equity · Summary"],
  ["funds", "holdings", "/api/mutual-funds/admin/holdings", "Funds · Holdings"],
  ["funds", "transactions", "/api/mutual-funds/admin/transactions", "Funds · Transactions"],
  ["funds", "sips", "/api/mutual-funds/admin/sips", "Funds · SIPs"],
  ["funds", "summary", "/api/mutual-funds/admin/summary", "Funds · Summary"],
  ["realestate", "holdings", "/api/real-estate/admin/holdings", "Real estate · Holdings"],
  ["realestate", "rentals", "/api/real-estate/admin/rentals", "Real estate · Rentals"],
  ["realestate", "transactions", "/api/real-estate/admin/transactions", "Real estate · Transactions"],
  ["realestate", "summary", "/api/real-estate/admin/summary", "Real estate · Summary"],
];

function body(role, mod, page, api, title, isSummary) {
  const name = `${role}${mod}${page}`.replace(/[^a-z]/gi, "");
  const content = isSummary
    ? `  const record =
    data && typeof data === "object" && !Array.isArray(data)
      ? (data as Record<string, unknown>)
      : {};
  const rows = Array.isArray(data) ? (data as Record<string, unknown>[]) : [];`
    : `  const rows = Array.isArray(data) ? (data as Record<string, unknown>[]) : [];`;

  const render = isSummary
    ? `      {!loading && !error && Object.keys(record).length > 0 && (
        <SummaryCards data={record} />
      )}
      {!loading && !error && rows.length > 0 && <DataTable rows={rows} />}`
    : `      {!loading && !error && <DataTable rows={rows} />}`;

  const summaryImport = isSummary
    ? `import SummaryCards from "@/components/SummaryCards";\n`
    : "";

  return `"use client";

import AppShell from "@/components/AppShell";
import DataTable from "@/components/DataTable";
import { PageStatus } from "@/components/PageStatus";
${summaryImport}import { useApiData } from "@/hooks/useApiData";

const API_PATH = "${api}";

export default function ${name}Page() {
  const { data, loading, error } = useApiData<unknown>(API_PATH);
${content}

  return (
    <AppShell role="${role}" title="${title}">
      <PageStatus loading={loading} error={error} />
${render}
    </AppShell>
  );
}
`;
}

for (const [mod, page, api, title, isSummary] of investor) {
  const dir = path.join(root, "app", "investor", mod, page);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(
    path.join(dir, "page.tsx"),
    body("investor", mod, page, api, title, isSummary)
  );
}

for (const [mod, page, api, title] of admin) {
  const dir = path.join(root, "app", "admin", mod, page);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "page.tsx"), body("admin", mod, page, api, title, false));
}

console.log("Generated list pages");
