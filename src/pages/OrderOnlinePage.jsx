import { useState } from "react";
import { Link } from "react-router-dom";
import { MENU_ITEMS } from "../data/restaurantData";

export default function OrderOnlinePage({ cart, onAddToCart, onUpdateQuantity, onClearCart }) {
  const [orderType, setOrderType] = useState("Delivery");
  const [address, setAddress] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = orderType === "Delivery" && subtotal > 0 ? 4.99 : 0;
  const tax = subtotal * 0.1025;
  const total = subtotal + deliveryFee + tax;

  const handleCheckout = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;
    setOrderPlaced(true);
    onClearCart();
  };

  return (
    <section className="section-block" aria-label="Order Online">
      <div className="container">
        <div className="page-banner">
          <h1>Order Online</h1>
          <p>Fresh Mediterranean dishes prepared to order for Chicago delivery or West Loop pickup.</p>
        </div>

        {orderPlaced && (
          <div className="card confirmation-banner" role="status">
            <h2>Order Received! 🍋</h2>
            <p>
              Our kitchen has started preparing your {orderType.toLowerCase()} order. Estimated time: 30–40 minutes.
            </p>
            <button type="button" className="btn-secondary" onClick={() => setOrderPlaced(false)}>
              Start Another Order
            </button>
          </div>
        )}

        <div className="split-grid order-layout">
          <div>
            <h2>Quick Add Favorites</h2>
            <div className="stack-list">
              {MENU_ITEMS.slice(0, 5).map((item) => (
                <article key={item.id} className="card compact-item">
                  <div>
                    <h3>{item.name}</h3>
                    <p>{item.description}</p>
                    <span className="price">${item.price.toFixed(2)}</span>
                  </div>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => {
                      setOrderPlaced(false);
                      onAddToCart(item);
                    }}
                  >
                    + Add
                  </button>
                </article>
              ))}
            </div>
          </div>

          <aside className="card cart-panel" aria-label="Your Order Cart">
            <h2>Your Order</h2>

            <div className="filter-pills">
              {["Delivery", "Pickup"].map((mode) => (
                <button
                  key={mode}
                  type="button"
                  className={orderType === mode ? "pill-btn active" : "pill-btn"}
                  onClick={() => setOrderType(mode)}
                >
                  {mode}
                </button>
              ))}
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <p>Your cart is empty.</p>
                <Link to="/menu" className="text-link">Browse full menu →</Link>
              </div>
            ) : (
              <form onSubmit={handleCheckout}>
                <ul className="cart-list">
                  {cart.map((item) => (
                    <li key={item.id} className="cart-row">
                      <div>
                        <strong>{item.name}</strong>
                        <span>${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                      <div className="qty-controls">
                        <button
                          type="button"
                          aria-label={`Decrease ${item.name}`}
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        >
                          −
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          type="button"
                          aria-label={`Increase ${item.name}`}
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                {orderType === "Delivery" && (
                  <div className="form-group">
                    <label htmlFor="delivery-address">Chicago Delivery Address *</label>
                    <input
                      id="delivery-address"
                      type="text"
                      placeholder="e.g. 450 W Randolph St, Apt 4B"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      required
                    />
                  </div>
                )}

                <div className="totals-box">
                  <div><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
                  <div><span>{orderType} Fee</span><span>${deliveryFee.toFixed(2)}</span></div>
                  <div><span>Chicago Tax</span><span>${tax.toFixed(2)}</span></div>
                  <div className="grand-total"><strong>Total</strong><strong>${total.toFixed(2)}</strong></div>
                </div>

                <button type="submit" className="btn-primary btn-block">
                  Place {orderType} Order
                </button>
              </form>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
