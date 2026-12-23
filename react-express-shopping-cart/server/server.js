import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 5000;
const DUMMYJSON_URL = "https://dummyjson.com/products";

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

let cart = []; // Demo storage: resets when the server restarts.

async function fetchProducts(path = "") {
  const response = await fetch(`${DUMMYJSON_URL}${path}`);
  if (!response.ok) throw new Error("Product service is unavailable");
  return response.json();
}

function handleError(res, error) {
  console.error(error);
  res.status(502).json({ message: "Could not retrieve product data right now." });
}

// Keep /search above /:id so Express does not treat "search" as an ID.
app.get("/products/search", async (req, res) => {
  const q = String(req.query.q || "").trim();
  if (!q) return res.status(400).json({ message: "Please provide a search query (?q=phone)." });
  try {
    const data = await fetchProducts(`/search?q=${encodeURIComponent(q)}`);
    res.json(data);
  } catch (error) { handleError(res, error); }
});

app.get("/products", async (_req, res) => {
  try {
    const data = await fetchProducts("?limit=100");
    res.json(data);
  } catch (error) { handleError(res, error); }
});

app.get("/products/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) return res.status(400).json({ message: "Invalid product ID." });
  try {
    const response = await fetch(`${DUMMYJSON_URL}/${id}`);
    if (response.status === 404) return res.status(404).json({ message: "Product not found." });
    if (!response.ok) throw new Error("Product service error");
    res.json(await response.json());
  } catch (error) { handleError(res, error); }
});

app.get("/cart", (_req, res) => {
  res.json({ items: cart, totalItems: cart.reduce((sum, item) => sum + item.quantity, 0) });
});

app.get("/cart/summary", (_req, res) => {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  res.json({ totalItems, subtotal: Number(subtotal.toFixed(2)) });
});

app.post("/cart", async (req, res) => {
  const productId = Number(req.body.productId);
  const quantity = Number(req.body.quantity ?? 1);
  if (!Number.isInteger(productId) || productId < 1 || !Number.isInteger(quantity) || quantity < 1) {
    return res.status(400).json({ message: "productId and quantity must be positive integers." });
  }
  try {
    const response = await fetch(`${DUMMYJSON_URL}/${productId}`);
    if (response.status === 404) return res.status(404).json({ message: "Product not found." });
    if (!response.ok) throw new Error("Product service error");
    const product = await response.json();
    const existing = cart.find(item => item.id === productId);
    if (existing) existing.quantity += quantity;
    else cart.push({
      id: product.id, title: product.title, price: product.price,
      thumbnail: product.thumbnail, quantity
    });
    res.status(201).json({ message: "Added to cart.", item: cart.find(item => item.id === productId) });
  } catch (error) { handleError(res, error); }
});

app.put("/cart/:id", (req, res) => {
  const id = Number(req.params.id);
  const quantity = Number(req.body.quantity);
  if (!Number.isInteger(quantity) || quantity < 1) {
    return res.status(400).json({ message: "Quantity must be a positive integer." });
  }
  const item = cart.find(entry => entry.id === id);
  if (!item) return res.status(404).json({ message: "Cart item not found." });
  item.quantity = quantity;
  res.json({ message: "Cart updated.", item });
});

app.delete("/cart/:id", (req, res) => {
  const id = Number(req.params.id);
  const before = cart.length;
  cart = cart.filter(item => item.id !== id);
  if (cart.length === before) return res.status(404).json({ message: "Cart item not found." });
  res.json({ message: "Item removed." });
});

app.delete("/cart", (_req, res) => {
  cart = [];
  res.json({ message: "Cart cleared." });
});

app.listen(PORT, () => console.log(`API server running at http://localhost:${PORT}`));