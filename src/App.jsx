import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import VideoSection from "./components/VideoSection";
import CategorySection from "./components/CategorySection";
import ProductSection from "./components/ProductSection";
import CartSection from "./components/CartSection";
import CartDrawer from "./components/CartDrawer";
import WhyChooseUs from "./components/WhyChooseUs";
import CtaSection from "./components/CtaSection";
import AboutSection from "./components/AboutSection";
import Footer from "./components/Footer";

const CATEGORIES = ["All", "Millets", "Oils", "Spices", "Snacks"];
const inr = (n) => n.toLocaleString("en-IN", { style: "currency", currency: "INR" });

export default function App() {
  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("Loading products…");
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState([]); // [{id, name, price, qty}]
  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("./products.json");
        if (!res.ok) throw new Error(res.status);
        setProducts(await res.json());
        setStatus("");
      } catch {
        setStatus("Sorry, products could not be loaded. Please refresh.");
      }
    })();
  }, []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter(
      (p) => (category === "All" || p.category === category) && p.name.toLowerCase().includes(q)
    );
  }, [products, category, query]);

  const addToCart = (p) => {
    if (!p || !p.inStock) return;
    setCart((c) =>
      c.some((i) => i.id === p.id)
        ? c.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i))
        : [...c, { id: p.id, name: p.name, price: p.price, qty: 1 }]
    );
  };

  const increaseQty = (id) =>
    setCart((c) => c.map((i) => (i.id === id ? { ...i, qty: i.qty + 1 } : i)));

  const decreaseQty = (id) =>
    setCart((c) =>
      c.flatMap((i) => {
        if (i.id !== id) return [i];
        return i.qty > 1 ? [{ ...i, qty: i.qty - 1 }] : [];
      })
    );

  const removeFromCart = (id) => setCart((c) => c.filter((i) => i.id !== id));
  const clearCart = () => setCart([]);

  const handleCategorySelect = (cat) => {
    setCategory(cat);
    const el = document.getElementById("products");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const count = cart.reduce((s, i) => s + i.qty, 0);
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);

  return (
    <>
      <Header
        count={count}
        totalText={inr(total)}
        onOpenCart={() => setCartOpen(true)}
      />

      <main id="top">
        <HeroSection />
        <VideoSection />
        <CategorySection activeCategory={category} onSelectCategory={handleCategorySelect} />
        <ProductSection
          categories={CATEGORIES}
          category={category}
          onCategoryChange={setCategory}
          query={query}
          onQueryChange={setQuery}
          status={status}
          products={products}
          visible={visible}
          formatInr={inr}
          onAddToCart={addToCart}
        />
        <CartSection
          cart={cart}
          total={total}
          formatInr={inr}
          onIncreaseQty={increaseQty}
          onDecreaseQty={decreaseQty}
          onRemoveFromCart={removeFromCart}
        />
        <WhyChooseUs />
        <CtaSection />
        <AboutSection />
      </main>

      <Footer />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        count={count}
        total={total}
        formatInr={inr}
        onIncreaseQty={increaseQty}
        onDecreaseQty={decreaseQty}
        onRemoveFromCart={removeFromCart}
        onClearCart={clearCart}
      />
    </>
  );
}
