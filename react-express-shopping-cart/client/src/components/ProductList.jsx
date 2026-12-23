import ProductCard from "./ProductCard";

export default function ProductList({ products, onAdd, loading }) {
  if (loading) return <p className="notice">Loading products…</p>;
  if (!products.length) return <p className="notice">No products found.</p>;
  return <div className="product-grid">
    {products.map(product => <ProductCard key={product.id} product={product} onAdd={onAdd} />)}
  </div>;
}