import { HERO_MEDIA } from "../config/mediaConfig";

export default function HeroSection() {
  return (
    <section className="hero-section">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Coimbatore&apos;s Natural Pantry</p>
          <h1>Grain, Oil and Spice from Nature&apos;s Best Farms</h1>
          <p className="hero-lead">
            Wholesome unpolished millets, traditional wood-pressed oils, aromatic spices, and
            everyday snacks naturally sourced from trusted local farms.
          </p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#products">Shop Now</a>
            <a className="btn btn-secondary" href="#categories">Explore Products</a>
          </div>
          <ul className="hero-highlights" aria-label="Store highlights">
            <li>Unpolished Millets</li>
            <li>Cold-Pressed Oils</li>
            <li>Farm-Direct Spices</li>
          </ul>
        </div>

        <div className="hero-media-card">
          <img
            src={HERO_MEDIA.image}
            alt={HERO_MEDIA.alt}
            width="1600"
            height="900"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
