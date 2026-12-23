const API = "http://localhost:5000";

async function request(path, options = {}) {
  const response = await fetch(`${API}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...options.headers }
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.message || "Something went wrong");
  return data;
}

// Every browser request goes to Express, never directly to DummyJSON.
export const getProducts = () => request("/products");
export const searchProducts = q => request(`/products/search?q=${encodeURIComponent(q)}`);
export const getCart = () => request("/cart");
export const getSummary = () => request("/cart/summary");
export const addToCart = productId => request("/cart", {
  method: "POST", body: JSON.stringify({ productId, quantity: 1 })
});
export const updateQuantity = (id, quantity) => request(`/cart/${id}`, {
  method: "PUT", body: JSON.stringify({ quantity })
});
export const removeFromCart = id => request(`/cart/${id}`, { method: "DELETE" });
export const clearCart = () => request("/cart", { method: "DELETE" });