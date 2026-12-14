import { ABOUT_MEDIA } from "../config/mediaConfig";

export default function AboutSection() {
  return (
    <section id="about" className="section about-section" aria-labelledby="about-heading">
      <div className="container about-grid">
        <div className="about-media">
          <img
            src={ABOUT_MEDIA.image}
            alt={ABOUT_MEDIA.alt}
            width="1200"
            height="750"
            loading="lazy"
          />
        </div>
        <div className="about-copy">
          <p className="eyebrow">About Us</p>
          <h2 id="about-heading">Coimbatore&apos;s Neighbourhood Organic Shop</h2>
          <p>
            Thendral Organics is a small shop in Coimbatore selling millets, cold-pressed oils,
            spices and healthy snacks. Most customers order on WhatsApp; this site lets you browse
            and plan your basket first.
          </p>
          <p>
            Every product is sourced in small lots from regional farmers and traditional pressers
            so your family gets clean, everyday staples without compromise.
          </p>
        </div>
      </div>
    </section>
  );
}
