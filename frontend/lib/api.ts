const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "";

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

export async function api<T>(
  path: string,
  init?: RequestInit
): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    ...init,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
  });

  const body = await res.json().catch(() => ({}));

  if (!res.ok) {
    const message =
      typeof body?.message === "string" ? body.message : res.statusText;
    throw new ApiError(message || "Request failed", res.status);
  }

  return body as T;
}

export const authApi = {
  login: (email: string, password: string) =>
    api<{ user: import("./types").PublicUser }>("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),
  logout: () =>
    api<{ message: string }>("/api/auth/logout", { method: "POST" }),
};
