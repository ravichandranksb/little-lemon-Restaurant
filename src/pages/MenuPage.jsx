import { useState } from "react";
import { Link } from "react-router-dom";
import { MENU_ITEMS } from "../data/restaurantData";

const CATEGORIES = ["All", "Appetizers", "Mains", "Desserts", "Drinks"];

export default function MenuPage({ onAddToCart }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [addedId, setAddedId] = useState(null);

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAdd = (item) => {
    onAddToCart(item);
    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 1200);
  };

  return (
    <section className="section-block" aria-label="Little Lemon Menu">
      <div className="container">
        <div className="page-banner">
          <h1>Our Mediterranean Menu</h1>
          <p>Freshly prepared daily in Chicago. Filter by course or add items directly to your online order.</p>
        </div>

        <div className="menu-controls">
          <div className="filter-pills" role="tablist" aria-label="Menu Categories">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category}
                className={selectedCategory === category ? "pill-btn active" : "pill-btn"}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <input
            type="search"
            className="search-input"
            placeholder="Search dishes or ingredients..."
            aria-label="Search menu dishes"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {filteredItems.length === 0 ? (
          <div className="card empty-state">
            <p>No dishes matched "{searchTerm}". Try clearing your filter.</p>
          </div>
        ) : (
          <div className="grid-2">
            {filteredItems.map((item) => (
              <article key={item.id} className="card menu-row-card">
                <div className="card-title-row">
                  <div>
                    <span className="category-tag">{item.category}</span>
                    <h3>{item.name}</h3>
                  </div>
                  <span className="price">${item.price.toFixed(2)}</span>
                </div>
                <p>{item.description}</p>
                <div className="menu-row-footer">
                  <div className="dietary-tags">
                    {item.dietary.map((tag) => (
                      <span key={tag} className="dietary-badge">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => handleAdd(item)}
                  >
                    {addedId === item.id ? "Added ✓" : "+ Add to Order"}
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="menu-cta-bar">
          <Link to="/booking" className="btn-primary">
            Reserve a Table
          </Link>
          <Link to="/order" className="btn-secondary">
            Proceed to Online Order
          </Link>
        </div>
      </div>
    </section>
  );
}
