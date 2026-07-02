import { ArrowLeft, Clock, MapPin, Phone, User, Banknote } from "lucide-react";
import { useState } from "react";
import type { CartItem } from "../App";
import type { AuthUser } from "../api/auth";

interface CheckoutPageProps {
  items: CartItem[];
  user: AuthUser | null;
  onBack: () => void;
  onConfirm: (orderData: { name: string; phone: string; address: string; time: string }) => void;
}

const timeSlots = [
  "Как можно скорее",
  "12:00 – 12:30",
  "12:30 – 13:00",
  "13:00 – 13:30",
  "13:30 – 14:00",
  "14:00 – 14:30",
  "14:30 – 15:00",
  "15:00 – 15:30",
  "15:30 – 16:00",
  "16:00 – 16:30",
  "16:30 – 17:00",
  "17:00 – 17:30",
  "17:30 – 18:00",
  "18:00 – 18:30",
  "18:30 – 19:00",
  "19:00 – 19:30",
  "19:30 – 20:00",
  "20:00 – 20:30",
  "20:30 – 21:00",
];

export function CheckoutPage({ items, user, onBack, onConfirm }: CheckoutPageProps) {
  const [form, setForm] = useState({
    name: user ? `${user.name} ${user.surname}` : "",
    phone: "",
    address: "",
    time: "Как можно скорее",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
  const deliveryCost = subtotal >= 1500 ? 0 : 150;
  const total = subtotal + deliveryCost;

  function validate() {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Введите имя";
    if (!/^\+?[0-9]{10,12}$/.test(form.phone.replace(/[\s\-()]/g, "")))
      e.phone = "Введите корректный номер телефона";
    if (form.address.trim().length < 5) e.address = "Введите адрес доставки";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (validate()) onConfirm(form);
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-5xl mx-auto px-4 py-8">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
          style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700 }}
        >
          <ArrowLeft size={18} />
          Вернуться к меню
        </button>

        <h1
          style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "2rem" }}
          className="text-foreground mb-8"
        >
          Оформление заказа
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          <form onSubmit={handleSubmit} className="lg:col-span-3 space-y-6">
            <div className="bg-card rounded-2xl p-6 border border-border">
              <h2
                className="flex items-center gap-2 text-foreground mb-5"
                style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: "1.1rem" }}
              >
                <User size={18} className="text-primary" />
                Контактные данные
              </h2>
              <div className="space-y-4">
                <div>
                  <label style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem", fontWeight: 700 }} className="text-foreground block mb-1.5">
                    Имя
                  </label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Ваше имя"
                    className={`w-full px-4 py-2.5 rounded-xl bg-muted border transition-colors outline-none focus:border-primary ${errors.name ? "border-destructive" : "border-border"}`}
                    style={{ fontFamily: "'Lato', sans-serif" }}
                  />
                  {errors.name && <p className="text-destructive text-xs mt-1" style={{ fontFamily: "'Lato', sans-serif" }}>{errors.name}</p>}
                </div>
                <div>
                  <label style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem", fontWeight: 700 }} className="text-foreground block mb-1.5">
                    <Phone size={13} className="inline mr-1" />
                    Телефон
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+7 (999) 000-00-00"
                    className={`w-full px-4 py-2.5 rounded-xl bg-muted border transition-colors outline-none focus:border-primary ${errors.phone ? "border-destructive" : "border-border"}`}
                    style={{ fontFamily: "'Lato', sans-serif" }}
                  />
                  {errors.phone && <p className="text-destructive text-xs mt-1" style={{ fontFamily: "'Lato', sans-serif" }}>{errors.phone}</p>}
                </div>
              </div>
            </div>

            <div className="bg-card rounded-2xl p-6 border border-border">
              <h2
                className="flex items-center gap-2 text-foreground mb-5"
                style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: "1.1rem" }}
              >
                <MapPin size={18} className="text-primary" />
                Адрес доставки
              </h2>
              <div>
                <label style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem", fontWeight: 700 }} className="text-foreground block mb-1.5">
                  Адрес
                </label>
                <input
                  type="text"
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  placeholder="ул. Арбат, д. 1, кв. 10"
                  className={`w-full px-4 py-2.5 rounded-xl bg-muted border transition-colors outline-none focus:border-primary ${errors.address ? "border-destructive" : "border-border"}`}
                  style={{ fontFamily: "'Lato', sans-serif" }}
                />
                {errors.address && <p className="text-destructive text-xs mt-1" style={{ fontFamily: "'Lato', sans-serif" }}>{errors.address}</p>}
              </div>
            </div>

            <div className="bg-card rounded-2xl p-6 border border-border">
              <h2
                className="flex items-center gap-2 text-foreground mb-5"
                style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: "1.1rem" }}
              >
                <Clock size={18} className="text-primary" />
                Время доставки
              </h2>
              <select
                value={form.time}
                onChange={(e) => setForm({ ...form, time: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-muted border border-border outline-none focus:border-primary transition-colors"
                style={{ fontFamily: "'Lato', sans-serif" }}
              >
                {timeSlots.map((slot) => (
                  <option key={slot} value={slot}>{slot}</option>
                ))}
              </select>
            </div>

            <div className="bg-card rounded-2xl p-6 border border-border">
              <h2
                className="flex items-center gap-2 text-foreground mb-4"
                style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: "1.1rem" }}
              >
                <Banknote size={18} className="text-primary" />
                Способ оплаты
              </h2>
              <div className="flex items-center gap-3 px-4 py-3 rounded-xl border-2 border-primary bg-primary/5">
                <div className="w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                </div>
                <span style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700 }} className="text-foreground">
                  Наличными при получении
                </span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
              style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, fontSize: "1rem" }}
            >
              Подтвердить заказ на {total} ₽
            </button>
          </form>

          <div className="lg:col-span-2">
            <div className="bg-card rounded-2xl p-6 border border-border sticky top-6">
              <h2
                style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.1rem" }}
                className="text-foreground mb-4"
              >
                Ваш заказ
              </h2>
              <div className="space-y-3 mb-5">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 bg-muted">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <p style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, fontSize: "0.85rem" }} className="text-foreground">
                          {item.name}
                        </p>
                        <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.78rem" }} className="text-muted-foreground">
                          {item.quantity} × {item.price} ₽
                        </p>
                      </div>
                    </div>
                    <span style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, fontSize: "0.9rem" }} className="text-foreground flex-shrink-0">
                      {item.price * item.quantity} ₽
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-border pt-4 space-y-2">
                <div className="flex justify-between">
                  <span style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.9rem" }} className="text-muted-foreground">Сумма заказа</span>
                  <span style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700 }} className="text-foreground">{subtotal} ₽</span>
                </div>
                <div className="flex justify-between">
                  <span style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.9rem" }} className="text-muted-foreground">Доставка</span>
                  <span style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700 }} className={deliveryCost === 0 ? "text-accent" : "text-foreground"}>
                    {deliveryCost === 0 ? "Бесплатно" : `${deliveryCost} ₽`}
                  </span>
                </div>
                {deliveryCost > 0 && (
                  <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.78rem" }} className="text-muted-foreground">
                    Бесплатная доставка от 1 500 ₽
                  </p>
                )}
                <div className="flex justify-between pt-2 border-t border-border">
                  <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }} className="text-foreground">Итого</span>
                  <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.2rem" }} className="text-primary">{total} ₽</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
