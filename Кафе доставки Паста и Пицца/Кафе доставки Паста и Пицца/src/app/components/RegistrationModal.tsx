import { X, UserPlus } from "lucide-react";
import { useState } from "react";
import { apiRegister, type AuthUser } from "../api/auth";

interface RegistrationModalProps {
  onClose: () => void;
  onSuccess: (user: AuthUser) => void;
  onSwitchToLogin: () => void;
}

export function RegistrationModal({ onClose, onSuccess, onSwitchToLogin }: RegistrationModalProps) {
  const [form, setForm] = useState({ name: "", surname: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState("");

  function validate() {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Введите имя";
    if (!form.surname.trim()) e.surname = "Введите фамилию";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Введите корректный email";
    if (form.password.length < 6) e.password = "Минимум 6 символов";
    if (form.password !== form.confirm) e.confirm = "Пароли не совпадают";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setServerError("");
    try {
      const user = await apiRegister({
        name: form.name,
        surname: form.surname,
        email: form.email,
        password: form.password,
      });
      onSuccess(user);
    } catch (err: unknown) {
      setServerError(err instanceof Error ? err.message : "Ошибка регистрации");
    } finally {
      setLoading(false);
    }
  }

  const field = (key: keyof typeof form, label: string, type = "text", placeholder = "") => (
    <div>
      <label style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem", fontWeight: 700 }} className="text-foreground block mb-1.5">
        {label}
      </label>
      <input
        type={type}
        value={form[key]}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        placeholder={placeholder}
        className={`w-full px-4 py-2.5 rounded-xl bg-muted border transition-colors outline-none focus:border-primary ${errors[key] ? "border-destructive" : "border-border"}`}
        style={{ fontFamily: "'Lato', sans-serif" }}
      />
      {errors[key] && <p className="text-destructive text-xs mt-1" style={{ fontFamily: "'Lato', sans-serif" }}>{errors[key]}</p>}
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm" />
      <div
        className="relative bg-card rounded-2xl shadow-2xl max-w-md w-full overflow-hidden max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-2 bg-primary w-full" />
        <div className="p-7">
          <button onClick={onClose} className="absolute top-5 right-5 p-1.5 rounded-lg hover:bg-muted transition-colors">
            <X size={18} className="text-muted-foreground" />
          </button>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <UserPlus size={20} className="text-primary" />
            </div>
            <div>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.3rem" }} className="text-foreground">
                Регистрация
              </h2>
              <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem" }} className="text-muted-foreground">
                Создайте аккаунт для быстрого заказа
              </p>
            </div>
          </div>

          {serverError && (
            <div className="mb-4 px-4 py-3 rounded-xl bg-destructive/10 border border-destructive/20">
              <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem" }} className="text-destructive">{serverError}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              {field("name", "Имя", "text", "Антонио")}
              {field("surname", "Фамилия", "text", "Романо")}
            </div>
            {field("email", "Email", "email", "antonio@example.com")}
            {field("password", "Пароль", "password", "Не менее 6 символов")}
            {field("confirm", "Повторите пароль", "password", "Повторите пароль")}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl bg-primary text-primary-foreground hover:opacity-90 disabled:opacity-60 transition-opacity mt-2"
              style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700 }}
            >
              {loading ? "Регистрация..." : "Зарегистрироваться"}
            </button>
          </form>

          <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem" }} className="text-center text-muted-foreground mt-4">
            Уже есть аккаунт?{" "}
            <button
              onClick={onSwitchToLogin}
              className="text-primary font-bold hover:underline"
            >
              Войти
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
