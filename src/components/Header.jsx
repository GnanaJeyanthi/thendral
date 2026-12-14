import { useState } from "react";

export default function Header({ count, totalText, onOpenCart }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#top" onClick={() => setMenuOpen(false)}>
          <img src="./icon.svg" alt="" className="brand-mark" width="36" height="36" />
          <span>Thendral Organics</span>
        </a>

        <nav id="primary-nav" className={`main-nav${menuOpen ? " is-open" : ""}`} aria-label="Main">
          <a href="#top" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#categories" onClick={() => setMenuOpen(false)}>Categories</a>
          <a href="#products" onClick={() => setMenuOpen(false)}>Products</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>

        <div className="header-right">
          <button
            type="button"
            className="cart-trigger"
            onClick={() => {
              setMenuOpen(false);
              onOpenCart();
            }}
            aria-label={`Open shopping cart, ${count} items, total ${totalText}`}
            aria-live="polite"
          >
            <span className="cart-icon-wrap" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1" />
                <circle cx="20" cy="21" r="1" />
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
              </svg>
              <span id="cart-count" className="cart-badge">{count}</span>
            </span>
            <span id="cart-total" className="cart-total-text">{totalText}</span>
          </button>

          <button
            type="button"
            className="nav-toggle"
            aria-expanded={menuOpen}
            aria-controls="primary-nav"
            aria-label="Toggle navigation menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
