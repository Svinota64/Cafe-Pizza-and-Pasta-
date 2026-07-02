import { useState, useMemo, useEffect } from "react";
import { ShoppingBag, Search, SlidersHorizontal, X, User, LogOut, ChevronDown, Flame, Leaf, Star } from "lucide-react";
import { menuItems, categories, type MenuItem, type Category } from "./data/menuData";
import { MenuCard } from "./components/MenuCard";
import { DishModal } from "./components/DishModal";
import { CartSidebar } from "./components/CartSidebar";
import { CheckoutPage } from "./components/CheckoutPage";
import { ConfirmationPage } from "./components/ConfirmationPage";
import { RegistrationModal } from "./components/RegistrationModal";
import { LoginModal } from "./components/LoginModal";
import { getSavedSession, clearSession, type AuthUser } from "./api/auth";

export interface CartItem extends MenuItem {
  quantity: number;
}

type SortOption = "default" | "price_asc" | "price_desc" | "popular" | "new";
type View = "menu" | "checkout" | "confirmation";

function generateOrderId() {
  return String(Math.floor(10000 + Math.random() * 90000));
}

export default function App() {
  const [view, setView] = useState<View>("menu");
  const [activeCategory, setActiveCategory] = useState<Category | "Все">("Все");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState<SortOption>("default");
  const [filterVeg, setFilterVeg] = useState(false);
  const [filterSpicy, setFilterSpicy] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [showRegister, setShowRegister] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    const saved = getSavedSession();
    if (saved) setUser(saved);
  }, []);
  const [orderData, setOrderData] = useState<{ name: string; phone: string; address: string; time: string } | null>(null);
  const [orderId, setOrderId] = useState<string>("");
  const [orderTotal, setOrderTotal] = useState<number>(0);

  const cartCount = cart.reduce((s, i) => s + i.quantity, 0);
  const cartTotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);

  const filtered = useMemo(() => {
    let list = menuItems;
    if (activeCategory !== "Все") list = list.filter((i) => i.category === activeCategory);
    if (search.trim()) list = list.filter((i) => i.name.toLowerCase().includes(search.toLowerCase()) || i.description.toLowerCase().includes(search.toLowerCase()));
    if (filterVeg) list = list.filter((i) => i.tags.includes("вегетарианское"));
    if (filterSpicy) list = list.filter((i) => i.tags.includes("острое"));
    switch (sort) {
      case "price_asc": return [...list].sort((a, b) => a.price - b.price);
      case "price_desc": return [...list].sort((a, b) => b.price - a.price);
      case "popular": return [...list].sort((a, b) => (b.popular ? 1 : 0) - (a.popular ? 1 : 0));
      case "new": return [...list].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
      default: return list;
    }
  }, [activeCategory, search, filterVeg, filterSpicy, sort]);

  function addToCart(item: MenuItem) {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) return prev.map((i) => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { ...item, quantity: 1 }];
    });
  }

  function removeFromCart(id: number) {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === id);
      if (existing && existing.quantity === 1) return prev.filter((i) => i.id !== id);
      return prev.map((i) => i.id === id ? { ...i, quantity: i.quantity - 1 } : i);
    });
  }

  function deleteFromCart(id: number) {
    setCart((prev) => prev.filter((i) => i.id !== id));
  }

  function getQuantity(id: number) {
    return cart.find((i) => i.id === id)?.quantity ?? 0;
  }

  function handleCheckout(data: { name: string; phone: string; address: string; time: string }) {
    const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
    const total = subtotal + (subtotal >= 1500 ? 0 : 150);
    const id = generateOrderId();
    setOrderId(id);
    setOrderData(data);
    setOrderTotal(total);
    setCart([]);
    setView("confirmation");
  }

  if (view === "checkout") {
    return (
      <CheckoutPage
        items={cart}
        user={user}
        onBack={() => setView("menu")}
        onConfirm={handleCheckout}
      />
    );
  }

  if (view === "confirmation" && orderData) {
    return (
      <ConfirmationPage
        orderId={orderId}
        orderData={orderData}
        total={orderTotal}
        onNewOrder={() => { setView("menu"); setOrderData(null); }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-card/95 backdrop-blur-md border-b border-border">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 flex-shrink-0">
            <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center text-primary-foreground" style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1rem" }}>
              🍕
            </div>
            <div>
              <h1 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.05rem", lineHeight: 1.1 }} className="text-foreground hidden sm:block">
                Pizza & Pasta
              </h1>
              <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.68rem" }} className="text-muted-foreground hidden sm:block">
                Итальянская кухня с доставкой
              </p>
            </div>
          </div>

          <div className="flex-1 max-w-sm hidden md:block">
            <div className="relative">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Найти блюдо..."
                className="w-full pl-9 pr-4 py-2 rounded-xl bg-muted border border-border outline-none focus:border-primary transition-colors text-sm"
                style={{ fontFamily: "'Lato', sans-serif" }}
              />
              {search && (
                <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  <X size={13} />
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {user ? (
              <div className="hidden sm:flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                  <User size={14} className="text-primary" />
                </div>
                <span style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem", fontWeight: 700 }} className="text-foreground hidden lg:block">
                  {user.name}
                </span>
                <button
                  onClick={() => { clearSession(); setUser(null); }}
                  className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground"
                  title="Выйти"
                >
                  <LogOut size={14} />
                </button>
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <button
                  onClick={() => { setShowLogin(true); setShowRegister(false); }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border hover:bg-muted transition-colors"
                  style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem", fontWeight: 700 }}
                >
                  <User size={14} />
                  Войти
                </button>
                <button
                  onClick={() => { setShowRegister(true); setShowLogin(false); }}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-secondary border border-border hover:bg-muted transition-colors"
                  style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem", fontWeight: 700 }}
                >
                  Регистрация
                </button>
              </div>
            )}

            <button
              onClick={() => setCartOpen(true)}
              className="relative flex items-center gap-2 px-3 py-2 rounded-xl bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
              style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, fontSize: "0.85rem" }}
            >
              <ShoppingBag size={16} />
              <span className="hidden sm:inline">{cartTotal > 0 ? `${cartTotal} ₽` : "Корзина"}</span>
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-accent text-accent-foreground text-xs flex items-center justify-center" style={{ fontWeight: 700 }}>
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <div className="relative overflow-hidden bg-foreground" style={{ height: "340px" }}>
        <img
          src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1400&h=500&fit=crop&auto=format"
          alt="Итальянский ресторан"
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 via-foreground/40 to-transparent" />
        <div className="relative max-w-6xl mx-auto px-4 h-full flex flex-col justify-center">
          <p
            style={{ fontFamily: "'Lato', sans-serif", fontWeight: 300, fontSize: "0.9rem", letterSpacing: "0.15em" }}
            className="text-primary-foreground/70 uppercase mb-2"
          >
            Доставка итальянской кухни
          </p>
          <h2
            style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "clamp(2rem, 5vw, 3rem)", lineHeight: 1.15 }}
            className="text-primary-foreground mb-4 max-w-lg"
          >
            Вкус Италии —<br />
            <em>прямо к вашей двери</em>
          </h2>
          <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.95rem" }} className="text-primary-foreground/75 max-w-md mb-6">
            Свежая паста, ароматная пицца, нежные десерты. Готовим как в Риме, доставляем за 40 минут.
          </p>
          <div className="flex items-center gap-6">
            {[
              { val: "40 мин", label: "Доставка" },
              { val: "500 ₽", label: "Минимум" },
              { val: "150 ₽", label: "Доставка от" },
            ].map(({ val, label }) => (
              <div key={label}>
                <p style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.2rem" }} className="text-primary-foreground">{val}</p>
                <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.78rem" }} className="text-primary-foreground/60">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile search */}
      <div className="md:hidden px-4 pt-4">
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Найти блюдо..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-card border border-border outline-none focus:border-primary transition-colors"
            style={{ fontFamily: "'Lato', sans-serif" }}
          />
          {search && (
            <button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              <X size={13} />
            </button>
          )}
        </div>
      </div>

      {/* Category tabs + filters */}
      <div className="max-w-6xl mx-auto px-4 pt-6 pb-2">
        <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none">
          {(["Все", ...categories] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat as Category | "Все")}
              className={`flex-shrink-0 px-4 py-2 rounded-xl border transition-all ${
                activeCategory === cat
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card border-border text-foreground hover:border-primary/40"
              }`}
              style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, fontSize: "0.88rem" }}
            >
              {cat}
            </button>
          ))}

          <div className="ml-auto flex-shrink-0 flex items-center gap-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border transition-all ${showFilters ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border text-foreground hover:border-primary/40"}`}
              style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, fontSize: "0.85rem" }}
            >
              <SlidersHorizontal size={14} />
              Фильтры
            </button>
          </div>
        </div>

        {showFilters && (
          <div className="mt-3 p-4 bg-card rounded-xl border border-border flex flex-wrap gap-3 items-center">
            <button
              onClick={() => setFilterVeg(!filterVeg)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border transition-all ${filterVeg ? "bg-green-100 border-green-400 text-green-800" : "bg-muted border-border text-muted-foreground hover:border-green-300"}`}
              style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, fontSize: "0.85rem" }}
            >
              <Leaf size={14} /> Вегетарианское
            </button>
            <button
              onClick={() => setFilterSpicy(!filterSpicy)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border transition-all ${filterSpicy ? "bg-red-100 border-red-400 text-red-800" : "bg-muted border-border text-muted-foreground hover:border-red-300"}`}
              style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, fontSize: "0.85rem" }}
            >
              <Flame size={14} /> Острое
            </button>
            <button
              onClick={() => {
                const opts: SortOption[] = ["default", "price_asc", "price_desc", "popular", "new"];
                const labels = ["По умолчанию", "Дешевле", "Дороже", "Популярные", "Новинки"];
                const idx = opts.indexOf(sort);
                setSort(opts[(idx + 1) % opts.length]);
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border bg-muted text-muted-foreground hover:border-primary/40 transition-all"
              style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, fontSize: "0.85rem" }}
            >
              <Star size={14} />
              {sort === "default" && "По умолчанию"}
              {sort === "price_asc" && "Дешевле"}
              {sort === "price_desc" && "Дороже"}
              {sort === "popular" && "Популярные"}
              {sort === "new" && "Новинки"}
              <ChevronDown size={12} />
            </button>
          </div>
        )}
      </div>

      {/* Menu grid */}
      <main className="max-w-6xl mx-auto px-4 pb-16 pt-4">
        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.3rem" }} className="text-muted-foreground mb-2">
              Ничего не найдено
            </p>
            <p style={{ fontFamily: "'Lato', sans-serif" }} className="text-muted-foreground/70 text-sm">
              Попробуйте изменить фильтры или поисковый запрос
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((item) => (
              <MenuCard
                key={item.id}
                item={item}
                quantity={getQuantity(item.id)}
                onAdd={addToCart}
                onClick={setSelectedItem}
              />
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card">
        <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col sm:flex-row sm:justify-between gap-6">
          <div>
            <h3 style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: "1.1rem" }} className="text-foreground mb-2">
              Pizza & Pasta
            </h3>
            <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem" }} className="text-muted-foreground">
              Доставка итальянской кухни — готовим с душой, доставляем с заботой.
            </p>
          </div>
          <div>
            <h4 style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, fontSize: "0.85rem" }} className="text-foreground mb-2">
              Режим работы
            </h4>
            <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem" }} className="text-muted-foreground">
              Ежедневно с 11:00 до 22:00
            </p>
          </div>
          <div>
            <h4 style={{ fontFamily: "'Lato', sans-serif", fontWeight: 700, fontSize: "0.85rem" }} className="text-foreground mb-2">
              Контакты
            </h4>
            <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem" }} className="text-muted-foreground">
              +7 (495) 123-45-67
            </p>
            <p style={{ fontFamily: "'Lato', sans-serif", fontSize: "0.85rem" }} className="text-muted-foreground">
              info@pasta-pizza.ru
            </p>
          </div>
        </div>
      </footer>

      {/* Overlays */}
      {selectedItem && (
        <DishModal
          item={selectedItem}
          quantity={getQuantity(selectedItem.id)}
          onClose={() => setSelectedItem(null)}
          onAdd={addToCart}
          onRemove={removeFromCart}
        />
      )}

      {cartOpen && (
        <CartSidebar
          items={cart}
          onClose={() => setCartOpen(false)}
          onAdd={(id) => { const item = menuItems.find((i) => i.id === id); if (item) addToCart(item); }}
          onRemove={removeFromCart}
          onDelete={deleteFromCart}
          onCheckout={() => { setCartOpen(false); setView("checkout"); }}
        />
      )}

      {showRegister && (
        <RegistrationModal
          onClose={() => setShowRegister(false)}
          onSuccess={(u) => { setUser(u); setShowRegister(false); }}
          onSwitchToLogin={() => { setShowRegister(false); setShowLogin(true); }}
        />
      )}

      {showLogin && (
        <LoginModal
          onClose={() => setShowLogin(false)}
          onSuccess={(u) => { setUser(u); setShowLogin(false); }}
          onSwitchToRegister={() => { setShowLogin(false); setShowRegister(true); }}
        />
      )}
    </div>
  );
}
