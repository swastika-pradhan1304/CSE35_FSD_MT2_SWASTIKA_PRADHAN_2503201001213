import { useCallback, useEffect, useState } from "react";
import * as api from "./api";
import SearchBar from "./components/SearchBar";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

export default function App() {
  const [products, setProducts] = useState([]);
  const [items, setItems] = useState([]);
  const [summary, setSummary] = useState({ totalItems: 0, subtotal: 0 });
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const refreshCart = useCallback(async () => {
    const [cartData, summaryData] = await Promise.all([api.getCart(), api.getSummary()]);
    setItems(cartData.items);
    setSummary(summaryData);
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const data = await api.getProducts();
        setProducts(data.products || []);
        await refreshCart();
      } catch (error) { setMessage(error.message); }
      finally { setLoading(false); }
    })();
  }, [refreshCart]);

  async function run(action, successMessage) {
    try { await action(); await refreshCart(); setMessage(successMessage); }
    catch (error) { setMessage(error.message); }
  }

  async function handleSearch(event) {
    event.preventDefault();
    if (!query.trim()) return loadAll();
    setLoading(true); setMessage("");
    try {
      const data = await api.searchProducts(query.trim());
      setProducts(data.products || []);
    } catch (error) { setMessage(error.message); }
    finally { setLoading(false); }
  }

  async function loadAll() {
    setQuery(""); setLoading(true);
    try { const data = await api.getProducts(); setProducts(data.products || []); }
    catch (error) { setMessage(error.message); }
    finally { setLoading(false); }
  }

  return <div className="app-shell">
    <header className="topbar"><a className="brand" href="#" onClick={e => { e.preventDefault(); loadAll(); }}>ShopEase</a>
      <span>Simple shopping, made easy</span><a href="#cart" className="cart-link">Cart ({summary.totalItems || 0})</a>
    </header>
    <main>
      <section className="hero"><div><p className="eyebrow">DISCOVER SOMETHING GREAT</p><h1>Find your next<br />favourite thing.</h1><p>Browse products and add what you love to your cart.</p></div></section>
      <div className="content-layout">
        <section className="catalog"><div className="section-heading"><div><p className="eyebrow">THE COLLECTION</p><h2>Products</h2></div><span>{products.length} products</span></div>
          <SearchBar value={query} onChange={setQuery} onSubmit={handleSearch} onClear={loadAll} />
          {message && <p className="message" role="status">{message}</p>}
          <ProductList products={products} onAdd={id => run(() => api.addToCart(id), "Added to cart.")} loading={loading} />
        </section>
        <div id="cart"><Cart items={items} summary={summary}
          onQuantity={(id, quantity) => run(() => api.updateQuantity(id, quantity), "Cart updated.")}
          onRemove={id => run(() => api.removeFromCart(id), "Item removed.")}
          onClear={() => run(() => api.clearCart(), "Cart cleared.")} /></div>
      </div>
    </main>
    <footer>Demo store · Product data provided by DummyJSON</footer>
  </div>;
}