import { CheckCircle, Clock, MapPin, Phone, ArrowLeft, ShoppingBag } from "lucide-react";

interface ConfirmationPageProps {
  orderId: string;
  orderData: { name: string; phone: string; address: string; time: string };
  total: number;
  onNewOrder: () => void;
}

const statusSteps = [
  { label: "Заказ принят", done: true },
  { label: "Готовим", done: false },
  { label: "В пути", done: false },
  { label: "Доставлен", done: false },
];

export function ConfirmationPage({ orderId, orderData, total, onNewOrder }: ConfirmationPageProps) {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="max-w-lg w-full">
        <div className="bg-card rounded-2xl border border-border overflow-hidden shadow-lg">
          <div className="bg-primary px-8 py-10 text-center">
            <div className="w-20 h-20 rounded-full bg-primary-foreground/20 flex items-center justify-center mx-auto mb-4">
              <CheckCircle size={40} className="text-primary-foreground" />
            </div>
            <h1
              style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.8rem" }}
              className="text-primary-foreground mb-2"
            >
              Заказ оформлен!
            </h1>
            <p style={{ fontFamily: "'Lato', sans-serif" }} className="text-primary-foreground/80">
              Спасибо, {orderData.name.split(" ")[0]}! Ждём вас снова
            </p>
          </div>

          <div className="p-8 space-y-6">
            <div className="text-center">
              <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem" }} className="text-muted-foreground mb-1">
                Номер заказа
              </p>
              <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.6rem" }} className="text-foreground">
                #{orderId}
              </p>
            </div>

            <div>
              <h2
                style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: "1rem" }}
                className="text-foreground mb-4"
              >
                Статус заказа
              </h2>
              <div className="flex items-center justify-between gap-1">
                {statusSteps.map((step, i) => (
                  <div key={step.label} className="flex flex-col items-center flex-1">
                    <div className={`w-7 h-7 rounded-full flex items-center justify-center mb-1.5 ${step.done ? "bg-primary" : "bg-muted border-2 border-border"}`}>
                      {step.done && <CheckCircle size={14} className="text-primary-foreground" />}
                    </div>
                    {i < statusSteps.length - 1 && (
                      <div className={`absolute h-0.5 w-full ${step.done ? "bg-primary" : "bg-border"}`} style={{ display: "none" }} />
                    )}
                    <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.72rem" }} className={`text-center ${step.done ? "text-primary font-bold" : "text-muted-foreground"}`}>
                      {step.label}
                    </p>
                  </div>
                ))}
              </div>
              <div className="relative mt-2 mb-4">
                <div className="h-1 bg-muted rounded-full" />
                <div className="h-1 bg-primary rounded-full absolute top-0 left-0 w-[12%]" />
              </div>
            </div>

            <div className="bg-muted rounded-xl p-5 space-y-3">
              <div className="flex items-start gap-3">
                <Phone size={16} className="text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.8rem", fontWeight: 700 }} className="text-muted-foreground">Телефон</p>
                  <p style={{ fontFamily: "'Lato', sans-serif" }} className="text-foreground">{orderData.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.8rem", fontWeight: 700 }} className="text-muted-foreground">Адрес доставки</p>
                  <p style={{ fontFamily: "'Lato', sans-serif" }} className="text-foreground">{orderData.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={16} className="text-primary mt-0.5 flex-shrink-0" />
                <div>
                  <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.8rem", fontWeight: 700 }} className="text-muted-foreground">Время доставки</p>
                  <p style={{ fontFamily: "'Lato', sans-serif" }} className="text-foreground">{orderData.time}</p>
                </div>
              </div>
              <div className="border-t border-border pt-3 flex justify-between items-center">
                <p style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700 }} className="text-muted-foreground">Итого</p>
                <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.2rem" }} className="text-foreground">{total} ₽</p>
              </div>
            </div>

            <div className="bg-accent/10 border border-accent/20 rounded-xl p-4">
              <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem" }} className="text-accent text-center">
                🍕 Наш курьер позвонит вам за 10 минут до прибытия. Средний срок доставки — 40–60 минут.
              </p>
            </div>

            <button
              onClick={onNewOrder}
              className="w-full py-3.5 rounded-xl border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors flex items-center justify-center gap-2"
              style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700 }}
            >
              <ShoppingBag size={18} />
              Сделать новый заказ
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
