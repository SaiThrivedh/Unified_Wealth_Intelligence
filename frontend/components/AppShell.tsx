"use client";

import Navbar from "@/components/Navbar";
import Sidebar from "@/components/Sidebar";
import type { AppRole } from "@/lib/nav";

export default function AppShell({
  role,
  title,
  children,
}: {
  role: AppRole;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-zinc-50">
      <Sidebar role={role} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Navbar title={title} />
        <main className="flex-1 overflow-auto p-4">{children}</main>
      </div>
    </div>
  );
}
