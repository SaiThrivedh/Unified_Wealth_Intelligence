"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { ApiError, authApi } from "@/lib/api";
import { portfolioHref, type AppRole } from "@/lib/nav";
import type { PublicUser } from "@/lib/types";

interface AuthContextValue {
  user: PublicUser | null;
  role: AppRole | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  setUser: (user: PublicUser | null) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);
const STORAGE_KEY = "wealth_user";

function readStoredUser(): PublicUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as PublicUser) : null;
  } catch {
    return null;
  }
}

function toAppRole(user: PublicUser): AppRole {
  return user.role === "ADMIN" ? "admin" : "investor";
}

export function AuthProvider({
  children,
  initialUser = null,
}: {
  children: ReactNode;
  initialUser?: PublicUser | null;
}) {
  const router = useRouter();
  const [user, setUser] = useState<PublicUser | null>(initialUser);
  const [loading, setLoading] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = readStoredUser();
    if (stored) setUser(stored);
    setHydrated(true);
  }, []);

  const updateUser = useCallback((next: PublicUser | null) => {
    setUser(next);
    if (next) {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } else {
      sessionStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  const login = useCallback(
    async (email: string, password: string) => {
      setLoading(true);
      try {
        const { user: loggedIn } = await authApi.login(email, password);
        updateUser(loggedIn);
        router.push(portfolioHref(toAppRole(loggedIn)));
      } finally {
        setLoading(false);
      }
    },
    [router, updateUser]
  );

  const logout = useCallback(async () => {
    setLoading(true);
    try {
      await authApi.logout();
    } catch (err) {
      if (!(err instanceof ApiError) || err.status !== 401) {
        throw err;
      }
    } finally {
      updateUser(null);
      setLoading(false);
      router.push("/login");
    }
  }, [router, updateUser]);

  const value = useMemo(
    () => ({
      user,
      role: user ? toAppRole(user) : null,
      loading: loading || !hydrated,
      login,
      logout,
      setUser: updateUser,
    }),
    [user, loading, hydrated, login, logout, updateUser]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
}
