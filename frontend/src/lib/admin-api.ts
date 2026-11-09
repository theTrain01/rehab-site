const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("admin_token");
}

export function setToken(token: string) {
  localStorage.setItem("admin_token", token);
}

export function removeToken() {
  localStorage.removeItem("admin_token");
  localStorage.removeItem("admin_user");
}

export function getUser() {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem("admin_user");
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

export function setUser(user: unknown) {
  localStorage.setItem("admin_user", JSON.stringify(user));
}

export async function adminFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const token = getToken();
  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(init?.headers || {}),
    },
  });

  if (res.status === 401) {
    // Токен истёк или недействителен — разлогиниваем
    removeToken();
    if (typeof window !== "undefined") {
      window.location.href = "/admin/login";
    }
    throw new Error("Unauthorized");
  }

  if (!res.ok) {
    const error = await res.json().catch(() => ({ error: "Ошибка сервера" }));
    throw new Error(error.error || `HTTP ${res.status}`);
  }

  // Если ответ пустой (204) — вернуть пустой объект
  const text = await res.text();
  return text ? JSON.parse(text) : ({} as T);
}

// --- Авторизация ---

export interface LoginResponse {
  token: string;
  user: { name: string; email: string; role: string };
}

export async function login(email: string, password: string): Promise<LoginResponse> {
  const res = await fetch(`${API_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ error: "Ошибка входа" }));
    throw new Error(error.error || "Неверный email или пароль");
  }

  const data: LoginResponse = await res.json();
  setToken(data.token);
  setUser(data.user);
  return data;
}

export function logout() {
  removeToken();
  window.location.href = "/admin/login";
}