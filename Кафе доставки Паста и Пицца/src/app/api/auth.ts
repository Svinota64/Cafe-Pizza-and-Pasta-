const API_BASE = "http://localhost:8000/api";

export interface AuthUser {
  id: number;
  name: string;
  surname: string;
  email: string;
}

interface TokenOut {
  access_token: string;
  token_type: string;
  user: AuthUser;
}

// Локальное хранилище как fallback когда бэкенд недоступен
const LOCAL_KEY = "pp_users";
const SESSION_KEY = "pp_session";

function getLocalUsers(): Record<string, { id: number; name: string; surname: string; email: string; password: string }> {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_KEY) || "{}");
  } catch {
    return {};
  }
}

export async function apiRegister(data: {
  name: string;
  surname: string;
  email: string;
  password: string;
}): Promise<AuthUser> {
  try {
    const res = await fetch(`${API_BASE}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || "Ошибка регистрации");
    }
    const json: TokenOut = await res.json();
    localStorage.setItem(SESSION_KEY, JSON.stringify({ token: json.access_token, user: json.user }));
    return json.user;
  } catch (e: unknown) {
    if (e instanceof Error && e.message !== "Ошибка регистрации" && !e.message.includes("email")) {
      // Бэкенд недоступен — используем localStorage
      const users = getLocalUsers();
      const emailLower = data.email.toLowerCase();
      if (users[emailLower]) throw new Error("Пользователь с таким email уже существует");
      const id = Date.now();
      users[emailLower] = { ...data, id, email: emailLower };
      localStorage.setItem(LOCAL_KEY, JSON.stringify(users));
      const user: AuthUser = { id, name: data.name, surname: data.surname, email: emailLower };
      localStorage.setItem(SESSION_KEY, JSON.stringify({ token: "local", user }));
      return user;
    }
    throw e;
  }
}

export async function apiLogin(data: { email: string; password: string }): Promise<AuthUser> {
  try {
    const res = await fetch(`${API_BASE}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || "Неверный email или пароль");
    }
    const json: TokenOut = await res.json();
    localStorage.setItem(SESSION_KEY, JSON.stringify({ token: json.access_token, user: json.user }));
    return json.user;
  } catch (e: unknown) {
    if (e instanceof Error && !e.message.includes("email") && !e.message.includes("пароль")) {
      // Бэкенд недоступен — проверяем localStorage
      const users = getLocalUsers();
      const emailLower = data.email.toLowerCase();
      const stored = users[emailLower];
      if (!stored || stored.password !== data.password) throw new Error("Неверный email или пароль");
      const user: AuthUser = { id: stored.id, name: stored.name, surname: stored.surname, email: stored.email };
      localStorage.setItem(SESSION_KEY, JSON.stringify({ token: "local", user }));
      return user;
    }
    throw e;
  }
}

export function getSavedSession(): AuthUser | null {
  try {
    const s = localStorage.getItem(SESSION_KEY);
    if (!s) return null;
    return JSON.parse(s).user as AuthUser;
  } catch {
    return null;
  }
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY);
}
