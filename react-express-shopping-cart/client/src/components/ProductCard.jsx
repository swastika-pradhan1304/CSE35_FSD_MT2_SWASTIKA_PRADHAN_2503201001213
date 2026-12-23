export default function ProductCard({ product, onAdd }) {
  return <article className="product-card">
    <img src={product.thumbnail} alt={product.title} loading="lazy" />
    <div className="product-info">
      <span className="category">{product.category}</span>
      <h3>{product.title}</h3>
      <p className="rating">★ {product.rating ?? "—"}</p>
      <div className="product-bottom"><strong>${Number(product.price).toFixed(2)}</strong>
        <button onClick={() => onAdd(product.id)}>Add to cart</button></div>
    </div>
  </article>;
}