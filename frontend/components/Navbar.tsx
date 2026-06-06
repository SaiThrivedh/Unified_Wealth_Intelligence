"use client";

import { useUI } from "@/contexts/UIContext";

export default function Navbar({ title }: { title: string }) {
  const { toggleSidebar } = useUI();

  return (
    <header className="flex h-14 shrink-0 items-center gap-3 border-b border-zinc-200 bg-white px-4">
      <button
        type="button"
        onClick={toggleSidebar}
        className="rounded-md border border-zinc-200 px-2 py-1 text-sm text-zinc-600 hover:bg-zinc-50"
        aria-label="Toggle sidebar"
      >
        ☰
      </button>
      <h1 className="text-sm font-semibold text-zinc-900">{title}</h1>
    </header>
  );
}
