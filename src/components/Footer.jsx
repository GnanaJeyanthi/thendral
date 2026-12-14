export default function Footer() {
  return (
    <footer id="contact" className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand-col">
          <div className="footer-brand-head">
            <img src="./icon.svg" alt="" width="34" height="34" />
            <span className="footer-brand">Thendral Organics</span>
          </div>
          <p>
            Naturally sourced millets, cold-pressed oils, aromatic spices, and traditional snacks
            from Coimbatore&apos;s local farms.
          </p>
        </div>

        <div className="footer-col">
          <h3>Quick Links</h3>
          <ul className="footer-links">
            <li><a href="#top">Home</a></li>
            <li><a href="#categories">Categories</a></li>
            <li><a href="#products">Products</a></li>
            <li><a href="#about">About Us</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Visit &amp; Order</h3>
          <p>12, Gandhipuram, Coimbatore – 641012</p>
          <p>
            WhatsApp:{" "}
            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
              98765 43210
            </a>
          </p>
          <p>Mon – Sat, 8:30 AM – 8:30 PM</p>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© 2026 Thendral Organics</p>
          <p>Coimbatore&apos;s Neighbourhood Organic Pantry</p>
        </div>
      </div>
    </footer>
  );
}
