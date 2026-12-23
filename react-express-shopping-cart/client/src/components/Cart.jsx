export default function Cart({ items, summary, onQuantity, onRemove, onClear }) {
  return <aside className="cart-panel">
    <div className="cart-heading"><h2>Your cart</h2><span>{summary.totalItems || 0} items</span></div>
    {items.length === 0 ? <p className="empty">Your cart is empty. Add a product to get started.</p> :
      <>
        <div className="cart-items">{items.map(item => <div className="cart-item" key={item.id}>
          <img src={item.thumbnail} alt="" />
          <div className="cart-item-info"><strong>{item.title}</strong><small>${Number(item.price).toFixed(2)} each</small>
            <div className="quantity"><button aria-label={`Decrease ${item.title}`} disabled={item.quantity <= 1} onClick={() => onQuantity(item.id, item.quantity - 1)}>−</button>
              <span>{item.quantity}</span>
              <button aria-label={`Increase ${item.title}`} onClick={() => onQuantity(item.id, item.quantity + 1)}>+</button>
              <button className="remove" onClick={() => onRemove(item.id)}>Remove</button>
            </div>
          </div>
          <b>${(item.price * item.quantity).toFixed(2)}</b>
        </div>)}</div>
        <div className="cart-total"><span>Subtotal</span><strong>${Number(summary.subtotal || 0).toFixed(2)}</strong></div>
        <button className="clear-button" onClick={onClear}>Clear cart</button>
      </>}
  </aside>;
}