import { X, Plus, Minus, ShoppingBag, Trash2 } from "lucide-react";
import type { CartItem } from "../App";

interface CartSidebarProps {
  items: CartItem[];
  onClose: () => void;
  onAdd: (id: number) => void;
  onRemove: (id: number) => void;
  onDelete: (id: number) => void;
  onCheckout: () => void;
}

export function CartSidebar({ items, onClose, onAdd, onRemove, onDelete, onCheckout }: CartSidebarProps) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="fixed inset-0 z-50 flex" onClick={onClose}>
      <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm" />
      <div
        className="relative ml-auto h-full w-full max-w-sm bg-card shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between p-5 border-b border-border">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} className="text-primary" />
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.2rem" }} className="text-foreground">
              Корзина
            </h2>
            <span className="ml-1 px-2 py-0.5 rounded-full bg-primary text-primary-foreground text-xs" style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700 }}>
              {count}
            </span>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-muted transition-colors">
            <X size={18} className="text-muted-foreground" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 p-8 text-center">
            <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center">
              <ShoppingBag size={36} className="text-muted-foreground" />
            </div>
            <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem" }} className="text-foreground">
              Корзина пуста
            </p>
            <p style={{ fontFamily: "'Lato', sans-serif" }} className="text-muted-foreground text-sm">
              Добавьте блюда из меню, чтобы оформить заказ
            </p>
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
              style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700 }}
            >
              Перейти в меню
            </button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {items.map((item) => (
                <div key={item.id} className="flex gap-3 bg-muted rounded-xl p-3">
                  <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 bg-secondary">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4
                      className="text-foreground truncate"
                      style={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: "0.9rem" }}
                    >
                      {item.name}
                    </h4>
                    <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem" }} className="text-primary font-medium mt-0.5">
                      {item.price} ₽ × {item.quantity} = {item.price * item.quantity} ₽
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex items-center gap-2 bg-card rounded-lg px-1.5 py-0.5">
                        <button
                          onClick={() => onRemove(item.id)}
                          className="w-6 h-6 flex items-center justify-center rounded hover:bg-muted transition-colors"
                        >
                          <Minus size={12} />
                        </button>
                        <span style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, fontSize: "0.85rem" }} className="w-4 text-center text-foreground">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onAdd(item.id)}
                          className="w-6 h-6 flex items-center justify-center rounded hover:bg-muted transition-colors"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                      <button
                        onClick={() => onDelete(item.id)}
                        className="p-1 rounded hover:bg-red-100 hover:text-red-600 transition-colors text-muted-foreground"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-5 border-t border-border space-y-3">
              <div className="flex items-center justify-between">
                <span style={{ fontFamily: "'Lato', sans-serif" }} className="text-muted-foreground">
                  Итого ({count} блюд):
                </span>
                <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.2rem" }} className="text-foreground">
                  {total} ₽
                </span>
              </div>
              <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.78rem" }} className="text-muted-foreground">
                Минимальная сумма заказа — 500 ₽ · Доставка от 150 ₽
              </p>
              <button
                onClick={onCheckout}
                disabled={total < 500}
                className="w-full py-3.5 rounded-xl bg-primary text-primary-foreground hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
                style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700 }}
              >
                Оформить заказ
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
