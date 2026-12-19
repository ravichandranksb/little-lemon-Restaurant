import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="brand-logo">
            <span className="lemon-badge" aria-hidden="true">🍋</span>
            <span className="brand-text">LITTLE LEMON</span>
          </div>
          <p>Authentic Mediterranean recipes served with a modern Chicago twist.</p>
          <p className="copyright">© {new Date().getFullYear()} Little Lemon Restaurant. All rights reserved.</p>
        </div>

        <nav aria-label="Doormat Navigation">
          <h4>Doormat Navigation</h4>
          <ul className="footer-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/menu">Menu</Link></li>
            <li><Link to="/booking">Reservations</Link></li>
            <li><Link to="/order">Order Online</Link></li>
            <li><Link to="/login">Login</Link></li>
          </ul>
        </nav>

        <section aria-label="Contact Information">
          <h4>Contact</h4>
          <ul className="footer-links">
            <li>123 W Madison St, Chicago, IL 60602</li>
            <li>(312) 555-0198</li>
            <li>hello@littlelemon.example.com</li>
            <li>Tue–Sun: 11:30 AM – 10:30 PM</li>
          </ul>
        </section>

        <section aria-label="Social Media">
          <h4>Connect</h4>
          <ul className="footer-links">
            <li><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a></li>
            <li><a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a></li>
            <li><a href="https://x.com" target="_blank" rel="noreferrer">X (Twitter)</a></li>
          </ul>
        </section>
      </div>
    </footer>
  );
}
