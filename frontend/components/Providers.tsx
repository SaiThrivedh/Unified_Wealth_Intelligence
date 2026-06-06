"use client";

import { AuthProvider } from "@/contexts/AuthContext";
import { UIProvider } from "@/contexts/UIContext";
import type { PublicUser } from "@/lib/types";

export default function Providers({
  children,
  initialUser = null,
}: {
  children: React.ReactNode;
  initialUser?: PublicUser | null;
}) {
  return (
    <AuthProvider initialUser={initialUser}>
      <UIProvider>{children}</UIProvider>
    </AuthProvider>
  );
}
