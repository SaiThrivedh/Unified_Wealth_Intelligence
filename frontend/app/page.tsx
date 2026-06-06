"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

export default function Home() {
  const { user, role, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      router.replace("/login");
    } else {
      router.replace(role === "admin" ? "/admin/portfolio" : "/investor/portfolio");
    }
  }, [user, role, router, loading]);

  return (
    <div className="flex min-h-screen items-center justify-center text-sm text-zinc-500">
      Redirecting…
    </div>
  );
}
