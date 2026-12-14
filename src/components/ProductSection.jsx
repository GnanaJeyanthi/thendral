import ProductCard from "./ProductCard";

export default function ProductSection({
  categories,
  category,
  onCategoryChange,
  query,
  onQueryChange,
  status,
  products,
  visible,
  formatInr,
  onAddToCart,
}) {
  return (
    <section id="products" className="section products-section" aria-labelledby="products-heading">
      <div className="container">
        <div className="section-header">
          <p className="eyebrow">Fresh Stock</p>
          <h2 id="products-heading">Our Organic Products</h2>
          <p className="section-subtitle">
            Browse unpolished grains, cold-pressed oils, spices, and traditional snacks.
          </p>
        </div>

        <div className="controls">
          <div className="search-group">
            <label htmlFor="search-input">Search products</label>
            <input
              id="search-input"
              type="search"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              placeholder="e.g. millet"
            />
          </div>

          <div className="filter-group">
            <span className="filter-label">Category</span>
            <div id="filter-buttons" role="group" aria-label="Filter by category">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={category === cat}
                  onClick={() => onCategoryChange(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p id="status" role="status">{status}</p>
        <p id="result-count" aria-live="polite">
          Showing {visible.length} of {products.length} products
        </p>

        <div id="product-grid">
          {!status && visible.length === 0 && (
            <p className="empty">No products match your search.</p>
          )}
          {visible.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              formatInr={formatInr}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
