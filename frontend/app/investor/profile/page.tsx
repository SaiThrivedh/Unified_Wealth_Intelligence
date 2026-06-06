"use client";

import AppShell from "@/components/AppShell";
import { useAuth } from "@/contexts/AuthContext";

export default function InvestorProfilePage() {
  const { user } = useAuth();

  return (
    <AppShell role="investor" title="Profile">
      {user && (
        <dl className="max-w-md space-y-3 rounded-lg border border-zinc-200 bg-white p-4 text-sm">
          <div>
            <dt className="text-zinc-400">Name</dt>
            <dd className="font-medium text-zinc-900">{user.full_name}</dd>
          </div>
          <div>
            <dt className="text-zinc-400">Email</dt>
            <dd className="font-medium text-zinc-900">{user.email}</dd>
          </div>
          <div>
            <dt className="text-zinc-400">Role</dt>
            <dd className="font-medium text-zinc-900">{user.role}</dd>
          </div>
          <div>
            <dt className="text-zinc-400">User ID</dt>
            <dd className="font-mono text-xs text-zinc-700">{user.user_id}</dd>
          </div>
        </dl>
      )}
    </AppShell>
  );
}
