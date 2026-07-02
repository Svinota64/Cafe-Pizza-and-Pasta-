import { Plus, Flame, Leaf, Star, Sparkles } from "lucide-react";
import type { MenuItem } from "../data/menuData";

interface MenuCardProps {
  item: MenuItem;
  quantity: number;
  onAdd: (item: MenuItem) => void;
  onClick: (item: MenuItem) => void;
}

export function MenuCard({ item, quantity, onAdd, onClick }: MenuCardProps) {
  return (
    <div
      className="bg-card rounded-xl overflow-hidden shadow-sm border border-border hover:shadow-md transition-shadow duration-300 cursor-pointer group flex flex-col"
      onClick={() => onClick(item)}
    >
      <div className="relative overflow-hidden h-44 bg-muted">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-2 left-2 flex gap-1 flex-wrap">
          {item.popular && (
            <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs bg-primary text-primary-foreground" style={{ fontFamily: "'Lato', sans-serif" }}>
              <Star size={10} fill="currentColor" /> Хит
            </span>
          )}
          {item.isNew && (
            <span className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs bg-accent text-accent-foreground" style={{ fontFamily: "'Lato', sans-serif" }}>
              <Sparkles size={10} /> Новинка
            </span>
          )}
        </div>
        <div className="absolute top-2 right-2 flex gap-1 flex-col items-end">
          {item.tags.includes("острое") && (
            <span className="flex items-center gap-0.5 px-2 py-0.5 rounded-full text-xs bg-red-100 text-red-700">
              <Flame size={10} />
            </span>
          )}
          {item.tags.includes("вегетарианское") && (
            <span className="flex items-center gap-0.5 px-2 py-0.5 rounded-full text-xs bg-green-100 text-green-700">
              <Leaf size={10} />
            </span>
          )}
        </div>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <h3
          className="text-card-foreground mb-1 line-clamp-1"
          style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.05rem", fontWeight: 600 }}
        >
          {item.name}
        </h3>
        <p
          className="text-muted-foreground text-sm line-clamp-2 flex-1 mb-3"
          style={{ fontFamily: "'Lato', sans-serif" }}
        >
          {item.description}
        </p>
        <div className="flex items-center justify-between mt-auto">
          <span
            className="text-foreground"
            style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", fontWeight: 700 }}
          >
            {item.price} ₽
          </span>
          <div className="relative">
            {quantity > 0 && (
              <span className="absolute -top-2.5 -right-2.5 z-10 w-5 h-5 flex items-center justify-center rounded-full bg-accent text-accent-foreground text-xs"
                style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700 }}>
                {quantity}
              </span>
            )}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onAdd(item);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground hover:opacity-90 active:scale-95 transition-all duration-150"
              style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem", fontWeight: 700 }}
            >
              <Plus size={14} />
              В корзину
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
