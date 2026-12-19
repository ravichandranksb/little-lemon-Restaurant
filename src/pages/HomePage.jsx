import { Link } from "react-router-dom";
import { MENU_ITEMS, TESTIMONIALS } from "../data/restaurantData";

export default function HomePage({ onAddToCart }) {
  const weeklySpecials = MENU_ITEMS.filter((item) => item.featured);

  return (
    <>
      <section className="hero-section" aria-label="Hero Banner">
        <div className="container hero-grid">
          <div className="hero-copy">
            <h1>Little Lemon</h1>
            <h2>Chicago</h2>
            <p>
              We are a family-owned Mediterranean restaurant, focused on traditional
              recipes served with a modern twist.
            </p>
            <div className="hero-actions">
              <Link to="/booking" className="btn-primary" role="button">
                Reserve a Table
              </Link>
              <Link to="/menu" className="btn-outline-light">
                Explore Menu
              </Link>
            </div>
          </div>
          <div className="hero-visual" aria-label="Featured Mediterranean Platter">
            <div className="visual-card">
              <span className="visual-tag">Chef's Selection</span>
              <h3>Mediterranean Mezze & Bruschetta</h3>
              <p>Prepared fresh daily with imported Kalamata olives, heirloom tomatoes, and cold-pressed olive oil.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-block" aria-label="Weekly Specials">
        <div className="container">
          <div className="section-header">
            <h2>This Week's Specials!</h2>
            <Link to="/menu" className="btn-primary">
              Full Online Menu
            </Link>
          </div>

          <div className="grid-3">
            {weeklySpecials.map((dish) => (
              <article key={dish.id} className="card dish-card">
                <div className="dish-banner" aria-hidden="true">
                  <span>{dish.category}</span>
                </div>
                <div className="card-body">
                  <div className="card-title-row">
                    <h3>{dish.name}</h3>
                    <span className="price">${dish.price.toFixed(2)}</span>
                  </div>
                  <p>{dish.description}</p>
                  <div className="card-footer-row">
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={() => onAddToCart(dish)}
                    >
                      + Order Delivery
                    </button>
                    <Link to="/order" className="text-link">
                      View Cart →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="testimonials-section section-block" aria-label="Customer Testimonials">
        <div className="container">
          <h2 className="center-heading">What Our Guests Say</h2>
          <div className="grid-3">
            {TESTIMONIALS.map((review) => (
              <article key={review.id} className="card testimonial-card">
                <p className="stars" aria-label={`${review.rating} out of 5 stars`}>
                  {"★".repeat(review.rating)}
                </p>
                <p className="quote">"{review.quote}"</p>
                <div className="reviewer-meta">
                  <strong>{review.name}</strong>
                  <span>{review.role}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block" aria-label="About Little Lemon Chicago">
        <div className="container split-grid">
          <div>
            <h2>Little Lemon</h2>
            <h3 className="subtitle-green">Chicago</h3>
            <p>
              Founded by brothers Mario and Adrian, Little Lemon brings authentic
              Mediterranean flavors to Chicago's West Loop using family recipes passed down
              through generations.
            </p>
            <p>
              Every dish balances bright citrus, aromatic herbs, and locally sourced Midwestern
              ingredients in a warm, welcoming neighborhood dining room.
            </p>
            <Link to="/about" className="btn-primary">
              Read Our Story
            </Link>
          </div>
          <div className="about-highlights card">
            <h3>Dining Highlights</h3>
            <ul className="checklist">
              <li>Scratch-made breads, dips, and pastries baked every morning</li>
              <li>Dedicated vegetarian, vegan, and gluten-free Mediterranean dishes</li>
              <li>Private group dining and celebratory table packages</li>
              <li>Convenient online reservations and same-day Chicago delivery</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
