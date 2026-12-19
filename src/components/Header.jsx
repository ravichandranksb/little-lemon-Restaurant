import { useState } from "react";
import { NavLink, Link } from "react-router-dom";

const NAV_ITEMS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/menu", label: "Menu" },
  { to: "/booking", label: "Reservations" },
  { to: "/order", label: "Order Online" },
  { to: "/login", label: "Login" },
];

export default function Header({ cartCount = 0, user = null }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand-logo" aria-label="Little Lemon Home" onClick={() => setMenuOpen(false)}>
          <span className="lemon-badge" aria-hidden="true">🍋</span>
          <span className="brand-text">LITTLE LEMON</span>
        </Link>

        <button
          type="button"
          className="mobile-menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label="Toggle navigation menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav id="primary-navigation" aria-label="Primary Navigation" className={menuOpen ? "nav-open" : ""}>
          <ul className="nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label === "Login" && user ? `Hi, ${user.name.split(" ")[0]}` : item.label}
                  {item.label === "Order Online" && cartCount > 0 && (
                    <span className="cart-pill" aria-label={`${cartCount} items in cart`}>
                      {cartCount}
                    </span>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
