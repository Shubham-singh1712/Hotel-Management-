export function getApiBase(): string {
  const raw = import.meta.env.VITE_API_URL;
  if (raw && String(raw).trim()) {
    return String(raw).replace(/\/$/, "");
  }
  return "";
}

export type HealthResponse = {
  status: string;
  service?: string;
  time?: string;
};

export type DbHealthResponse = {
  status: string;
  database?: string;
  error?: string;
  time?: string;
};

export type UserPublic = {
  id: number;
  email: string;
  full_name: string;
  created_at?: string | null;
};

export type TokenResponse = {
  access_token: string;
  token_type: string;
};

async function parseJson<T>(res: Response): Promise<T> {
  const text = await res.text();
  if (!text) return {} as T;
  return JSON.parse(text) as T;
}

export async function fetchHealth(): Promise<{ ok: boolean; data?: HealthResponse; error?: string }> {
  const base = getApiBase();
  try {
    const res = await fetch(`${base}/api/health`, { method: "GET" });
    const data = await parseJson<HealthResponse>(res);
    if (!res.ok) return { ok: false, error: `HTTP ${res.status}` };
    return { ok: true, data };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Network error" };
  }
}

export async function fetchDbHealth(): Promise<{ ok: boolean; data?: DbHealthResponse; error?: string }> {
  const base = getApiBase();
  try {
    const res = await fetch(`${base}/api/health/db`, { method: "GET" });
    const data = await parseJson<DbHealthResponse>(res);
    if (!res.ok) return { ok: false, error: `HTTP ${res.status}` };
    const dbOk = data.status === "ok" && data.database === "connected";
    return { ok: dbOk, data, error: dbOk ? undefined : data.error ?? "Database not connected" };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Network error" };
  }
}

export async function registerUser(body: {
  email: string;
  password: string;
  full_name: string;
}): Promise<{ ok: true; user: UserPublic } | { ok: false; detail: string }> {
  const base = getApiBase();
  const res = await fetch(`${base}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await parseJson<UserPublic & { detail?: unknown }>(res);
  if (!res.ok) {
    const detail =
      typeof data.detail === "string"
        ? data.detail
        : Array.isArray(data.detail)
          ? data.detail.map((d: { msg?: string }) => d.msg).filter(Boolean).join(", ")
          : "Registration failed";
    return { ok: false, detail };
  }
  return { ok: true, user: data as UserPublic };
}

export async function loginUser(body: {
  email: string;
  password: string;
}): Promise<{ ok: true; token: string } | { ok: false; detail: string }> {
  const base = getApiBase();
  const res = await fetch(`${base}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await parseJson<TokenResponse & { detail?: string }>(res);
  if (!res.ok) {
    return { ok: false, detail: data.detail ?? "Login failed" };
  }
  return { ok: true, token: data.access_token };
}

export async function fetchMe(token: string): Promise<{ ok: true; user: UserPublic } | { ok: false; detail: string }> {
  const base = getApiBase();
  const res = await fetch(`${base}/api/auth/me`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await parseJson<UserPublic & { detail?: string }>(res);
  if (!res.ok) {
    return { ok: false, detail: data.detail ?? "Unauthorized" };
  }
  return { ok: true, user: data as UserPublic };
}
