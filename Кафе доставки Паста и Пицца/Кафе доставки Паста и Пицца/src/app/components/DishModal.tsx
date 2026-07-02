import { X, Plus, Minus, Flame, Leaf, Star, Sparkles } from "lucide-react";
import type { MenuItem } from "../data/menuData";

interface DishModalProps {
  item: MenuItem;
  quantity: number;
  onClose: () => void;
  onAdd: (item: MenuItem) => void;
  onRemove: (id: number) => void;
}

export function DishModal({ item, quantity, onClose, onAdd, onRemove }: DishModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-foreground/40 backdrop-blur-sm" />
      <div
        className="relative bg-card rounded-2xl overflow-hidden shadow-2xl max-w-lg w-full flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-56 bg-muted flex-shrink-0">
          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-card/80 backdrop-blur-sm flex items-center justify-center hover:bg-card transition-colors"
          >
            <X size={16} className="text-foreground" />
          </button>
          <div className="absolute top-3 left-3 flex gap-1.5">
            {item.popular && (
              <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs bg-primary text-primary-foreground" style={{ fontFamily: "'Lato', sans-serif" }}>
                <Star size={10} fill="currentColor" /> Хит продаж
              </span>
            )}
            {item.isNew && (
              <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-xs bg-accent text-accent-foreground" style={{ fontFamily: "'Lato', sans-serif" }}>
                <Sparkles size={10} /> Новинка
              </span>
            )}
          </div>
        </div>

        <div className="p-6">
          <div className="flex items-start justify-between gap-4 mb-3">
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.5rem", fontWeight: 700 }} className="text-foreground">
              {item.name}
            </h2>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.4rem", fontWeight: 700 }} className="text-primary flex-shrink-0">
              {item.price} ₽
            </span>
          </div>

          <p style={{ fontFamily: "'Lato', sans-serif" }} className="text-muted-foreground text-sm leading-relaxed mb-4">
            {item.description}
          </p>

          <div className="flex gap-2 mb-5">
            {item.tags.includes("острое") && (
              <span className="flex items-center gap-1 px-3 py-1 rounded-full text-sm bg-red-100 text-red-700" style={{ fontFamily: "'Lato', sans-serif" }}>
                <Flame size={13} /> Острое
              </span>
            )}
            {item.tags.includes("вегетарианское") && (
              <span className="flex items-center gap-1 px-3 py-1 rounded-full text-sm bg-green-100 text-green-700" style={{ fontFamily: "'Lato', sans-serif" }}>
                <Leaf size={13} /> Вегетарианское
              </span>
            )}
          </div>

          {quantity === 0 ? (
            <button
              onClick={() => onAdd(item)}
              className="w-full py-3 rounded-xl bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
              style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700 }}
            >
              Добавить в корзину — {item.price} ₽
            </button>
          ) : (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 bg-muted rounded-xl px-2 py-1">
                <button
                  onClick={() => onRemove(item.id)}
                  className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-secondary transition-colors"
                >
                  <Minus size={16} className="text-foreground" />
                </button>
                <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.1rem" }} className="text-foreground w-6 text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => onAdd(item)}
                  className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-secondary transition-colors"
                >
                  <Plus size={16} className="text-foreground" />
                </button>
              </div>
              <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.1rem" }} className="text-foreground">
                {item.price * quantity} ₽
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
