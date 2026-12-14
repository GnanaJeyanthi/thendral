export default function CartSection({
  cart,
  total,
  formatInr,
  onIncreaseQty,
  onDecreaseQty,
  onRemoveFromCart,
}) {
  if (cart.length === 0) return null;

  return (
    <section id="cart" className="section cart-section" aria-label="Your cart">
      <div className="container">
        <div className="cart-box">
          <div className="cart-box-header">
            <h2>Your cart</h2>
            <span className="cart-box-total">Total: {formatInr(total)}</span>
          </div>
          <ul>
            {cart.map((item) => (
              <li key={item.id}>
                <div className="cart-item-title">
                  <span>{item.name}</span>
                  <small>{formatInr(item.price)} each</small>
                </div>
                <div className="cart-qty-controls">
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => onDecreaseQty(item.id)}
                    aria-label={`Decrease quantity of ${item.name}`}
                  >
                    −
                  </button>
                  <span className="qty-count">{item.qty}</span>
                  <button
                    type="button"
                    className="qty-btn"
                    onClick={() => onIncreaseQty(item.id)}
                    aria-label={`Increase quantity of ${item.name}`}
                  >
                    +
                  </button>
                </div>
                <span className="cart-line-total">{formatInr(item.price * item.qty)}</span>
                <button
                  type="button"
                  className="remove-btn"
                  onClick={() => onRemoveFromCart(item.id)}
                  aria-label={`Remove ${item.name}`}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
