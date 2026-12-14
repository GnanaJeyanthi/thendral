import { CATEGORY_CARDS } from "../config/mediaConfig";

export default function CategorySection({ activeCategory, onSelectCategory }) {
  return (
    <section id="categories" className="section categories-section" aria-labelledby="categories-heading">
      <div className="container">
        <div className="section-header">
          <p className="eyebrow">Curated Aisles</p>
          <h2 id="categories-heading">Shop by Category</h2>
          <p className="section-subtitle">
            Choose a category to jump straight to matching farm-fresh products.
          </p>
        </div>

        <div className="category-grid">
          {CATEGORY_CARDS.map((cat) => {
            const isActive = activeCategory === cat.name;
            return (
              <button
                key={cat.name}
                type="button"
                className={`category-card${isActive ? " is-active" : ""}`}
                onClick={() => onSelectCategory(cat.name)}
              >
                <div className="category-thumb">
                  <img
                    src={cat.image}
                    alt={cat.alt}
                    width="600"
                    height="400"
                    loading="lazy"
                  />
                </div>
                <div className="category-card-body">
                  <h3>{cat.name}</h3>
                  <p>{cat.subtitle}</p>
                  <span className="category-cta">Explore {cat.name} →</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
