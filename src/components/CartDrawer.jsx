import { useEffect } from "react";
import { FALLBACK_IMAGE, PRODUCT_IMAGES } from "../config/mediaConfig";

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  count,
  total,
  formatInr,
  onIncreaseQty,
  onDecreaseQty,
  onRemoveFromCart,
  onClearCart,
}) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <>
      <div className="drawer-backdrop" onClick={onClose} aria-hidden="true" />
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
      >
        <div className="drawer-header">
          <h2 id="cart-drawer-title">Your Basket ({count})</h2>
          <button
            type="button"
            className="drawer-close"
            onClick={onClose}
            aria-label="Close shopping cart"
          >
            ✕
          </button>
        </div>

        <div className="drawer-body">
          {cart.length === 0 ? (
            <div className="drawer-empty">
              <p>Your basket is empty.</p>
              <p className="drawer-empty-sub">
                Add millets, cold-pressed oils, spices, or snacks to start your order.
              </p>
              <a
                href="#products"
                className="btn btn-primary"
                onClick={onClose}
              >
                Browse Products
              </a>
            </div>
          ) : (
            <ul className="drawer-list">
              {cart.map((item) => (
                <li key={item.id} className="drawer-item">
                  <img
                    src={PRODUCT_IMAGES[item.id] || FALLBACK_IMAGE}
                    alt={item.name}
                    width="64"
                    height="48"
                  />
                  <div className="drawer-item-info">
                    <p className="drawer-item-name">{item.name}</p>
                    <p className="drawer-item-unit">{formatInr(item.price)} each</p>
                    <div className="drawer-item-actions">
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
                      <span className="drawer-item-sub">{formatInr(item.price * item.qty)}</span>
                      <button
                        type="button"
                        className="remove-btn"
                        onClick={() => onRemoveFromCart(item.id)}
                        aria-label={`Remove ${item.name}`}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className="drawer-footer">
            <div className="drawer-total-row">
              <span>Subtotal</span>
              <strong>{formatInr(total)}</strong>
            </div>
            <button
              type="button"
              className="btn btn-secondary btn-full"
              onClick={onClearCart}
            >
              Clear Basket
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
