"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { useUI } from "@/contexts/UIContext";
import {
  getSections,
  portfolioHref,
  profileHref,
  type AppRole,
} from "@/lib/nav";

function linkClass(active: boolean) {
  return `block rounded-md px-2 py-1.5 text-sm ${
    active
      ? "bg-blue-600 text-white"
      : "text-zinc-700 hover:bg-zinc-100"
  }`;
}

export default function Sidebar({ role }: { role: AppRole }) {
  const pathname = usePathname();
  const { sidebarOpen } = useUI();
  const { logout, loading } = useAuth();
  const portfolio = portfolioHref(role);
  const profile = profileHref(role);
  const sections = getSections(role);

  if (!sidebarOpen) return null;

  return (
    <aside className="flex w-56 shrink-0 flex-col border-r border-zinc-200 bg-white">
      <div className="border-b border-zinc-200 px-4 py-3">
        <span className="text-sm font-semibold text-zinc-900">Wealth</span>
      </div>

      <nav className="flex flex-1 flex-col overflow-y-auto p-2">
        <Link href={portfolio} className={linkClass(pathname === portfolio)}>
          Portfolio
        </Link>

        {sections.map((section) => (
          <div key={section.title} className="mt-4">
            <p className="mb-1 px-2 text-xs font-semibold uppercase tracking-wide text-zinc-400">
              {section.title}
            </p>
            <ul className="space-y-0.5">
              {section.items.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass(pathname === item.href)}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        <div className="mt-auto space-y-0.5 border-t border-zinc-200 pt-3">
          <Link href={profile} className={linkClass(pathname === profile)}>
            Profile
          </Link>
          <button
            type="button"
            onClick={() => logout()}
            disabled={loading}
            className="w-full rounded-md px-2 py-1.5 text-left text-sm text-zinc-700 hover:bg-zinc-100 disabled:opacity-50"
          >
            Logout
          </button>
        </div>
      </nav>
    </aside>
  );
}
