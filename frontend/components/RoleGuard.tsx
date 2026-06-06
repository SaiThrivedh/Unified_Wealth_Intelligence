"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { portfolioHref, type AppRole } from "@/lib/nav";

export default function RoleGuard({
  role,
  children,
}: {
  role: AppRole;
  children: React.ReactNode;
}) {
  const { user, role: appRole, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace("/login");
      return;
    }
    if (appRole && appRole !== role) {
      router.replace(portfolioHref(appRole));
    }
  }, [user, appRole, role, router, loading]);

  if (loading || !user || appRole !== role) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-zinc-500">
        Loading…
      </div>
    );
  }

  return <>{children}</>;
}
