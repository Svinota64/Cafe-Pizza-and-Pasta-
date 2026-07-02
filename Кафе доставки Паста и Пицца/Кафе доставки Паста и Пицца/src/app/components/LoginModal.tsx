import { X, LogIn } from "lucide-react";
import { useState } from "react";
import { apiLogin, type AuthUser } from "../api/auth";

interface LoginModalProps {
  onClose: () => void;
  onSuccess: (user: AuthUser) => void;
  onSwitchToRegister: () => void;
}

export function LoginModal({ onClose, onSuccess, onSwitchToRegister }: LoginModalProps) {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  function validate() {
    const e: Record<string, string> = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Введите корректный email";
    if (!form.password) e.password = "Введите пароль";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setServerError("");
    try {
      const user = await apiLogin({ email: form.email, password: form.password });
      onSuccess(user);
    } catch (err: unknown) {
      setServerError(err instanceof Error ? err.message : "Ошибка входа");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm" />
      <div
        className="relative bg-card rounded-2xl shadow-2xl max-w-sm w-full overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-2 bg-primary w-full" />
        <div className="p-7">
          <button onClick={onClose} className="absolute top-5 right-5 p-1.5 rounded-lg hover:bg-muted transition-colors">
            <X size={18} className="text-muted-foreground" />
          </button>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <LogIn size={20} className="text-primary" />
            </div>
            <div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.3rem" }} className="text-foreground">
                Вход
              </h2>
              <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem" }} className="text-muted-foreground">
                Войдите в свой аккаунт
              </p>
            </div>
          </div>

          {serverError && (
            <div className="mb-4 px-4 py-3 rounded-xl bg-destructive/10 border border-destructive/20">
              <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem" }} className="text-destructive">{serverError}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem", fontWeight: 700 }} className="text-foreground block mb-1.5">
                Email
              </label>
              <input
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="antonio@example.com"
                className={`w-full px-4 py-2.5 rounded-xl bg-muted border transition-colors outline-none focus:border-primary ${errors.email ? "border-destructive" : "border-border"}`}
                style={{ fontFamily: "'Lato', sans-serif" }}
              />
              {errors.email && <p className="text-destructive text-xs mt-1" style={{ fontFamily: "'Lato', sans-serif" }}>{errors.email}</p>}
            </div>

            <div>
              <label style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem", fontWeight: 700 }} className="text-foreground block mb-1.5">
                Пароль
              </label>
              <input
                type="password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                placeholder="Ваш пароль"
                className={`w-full px-4 py-2.5 rounded-xl bg-muted border transition-colors outline-none focus:border-primary ${errors.password ? "border-destructive" : "border-border"}`}
                style={{ fontFamily: "'Lato', sans-serif" }}
              />
              {errors.password && <p className="text-destructive text-xs mt-1" style={{ fontFamily: "'Lato', sans-serif" }}>{errors.password}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-primary text-primary-foreground hover:opacity-90 disabled:opacity-60 transition-opacity"
              style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700 }}
            >
              {loading ? "Вход..." : "Войти"}
            </button>
          </form>

          <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem" }} className="text-center text-muted-foreground mt-4">
            Нет аккаунта?{" "}
            <button
              onClick={onSwitchToRegister}
              className="text-primary font-bold hover:underline"
            >
              Зарегистрироваться
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
