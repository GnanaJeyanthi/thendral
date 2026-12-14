import { FALLBACK_IMAGE, PRODUCT_IMAGES } from "../config/mediaConfig";

export default function ProductCard({ product, formatInr, onAddToCart }) {
  const imageSrc = product.image || PRODUCT_IMAGES[product.id] || FALLBACK_IMAGE;

  return (
    <article className="card">
      <div className="card-media">
        <img
          src={imageSrc}
          alt={product.name}
          width="400"
          height="300"
          loading="lazy"
          onError={(e) => {
            if (!e.currentTarget.dataset.fallbackApplied) {
              e.currentTarget.dataset.fallbackApplied = "true";
              e.currentTarget.src = FALLBACK_IMAGE;
            }
          }}
        />
      </div>
      <div className="card-body">
        <p className="cat">{product.category}</p>
        <h3>{product.name}</h3>
        <p className="price">{formatInr(product.price)}</p>
        {!product.inStock && <p className="oos">Out of stock</p>}
        <button
          type="button"
          className="btn btn-primary card-btn"
          disabled={!product.inStock}
          onClick={() => onAddToCart(product)}
        >
          Add to cart
        </button>
      </div>
    </article>
  );
}
