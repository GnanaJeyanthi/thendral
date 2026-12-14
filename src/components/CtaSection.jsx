import { PROMO_MEDIA } from "../config/mediaConfig";

export default function CtaSection() {
  return (
    <section className="section cta-section" aria-labelledby="cta-heading">
      <div className="container">
        <div className="cta-banner">
          <div className="cta-copy">
            <p className="eyebrow eyebrow-light">Start Your Basket</p>
            <h2 id="cta-heading">Bring Natural Goodness to Your Home</h2>
            <p>
              Explore fresh millets, wood-pressed oils, aromatic spices, and wholesome millet snacks
              prepared for everyday home cooking.
            </p>
            <a className="btn btn-cta-light" href="#products">Shop Now</a>
          </div>
          <div className="cta-media">
            <img
              src={PROMO_MEDIA.image}
              alt={PROMO_MEDIA.alt}
              width="1000"
              height="667"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
