import { useReducer, useState } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import MenuPage from "./pages/MenuPage";
import BookingPage from "./pages/BookingPage";
import ConfirmedBooking from "./pages/ConfirmedBooking";
import OrderOnlinePage from "./pages/OrderOnlinePage";
import LoginPage from "./pages/LoginPage";
import { fetchAvailableTimes, submitReservation } from "./utils/bookingAPI";

export function initializeTimes() {
  return fetchAvailableTimes(new Date());
}

export function updateTimes(state, action) {
  if (action.type === "UPDATE_TIMES" && action.date) {
    return fetchAvailableTimes(new Date(action.date));
  }
  return state;
}

function AppContent() {
  const [availableTimes, dispatch] = useReducer(updateTimes, [], initializeTimes);
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const handleAddToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((entry) => entry.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (id, nextQty) => {
    if (nextQty <= 0) {
      setCart((prev) => prev.filter((item) => item.id !== id));
    } else {
      setCart((prev) =>
        prev.map((item) => (item.id === id ? { ...item, quantity: nextQty } : item))
      );
    }
  };

  const submitForm = (formData) => {
    const success = submitReservation(formData);
    if (success) {
      navigate("/confirmed", { state: { booking: formData } });
    }
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="app-shell">
      <Header cartCount={cartCount} user={user} />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage onAddToCart={handleAddToCart} />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/menu" element={<MenuPage onAddToCart={handleAddToCart} />} />
          <Route
            path="/booking"
            element={
              <BookingPage
                availableTimes={availableTimes}
                dispatch={dispatch}
                submitForm={submitForm}
              />
            }
          />
          <Route path="/confirmed" element={<ConfirmedBooking />} />
          <Route
            path="/order"
            element={
              <OrderOnlinePage
                cart={cart}
                onAddToCart={handleAddToCart}
                onUpdateQuantity={handleUpdateQuantity}
                onClearCart={() => setCart([])}
              />
            }
          />
          <Route
            path="/login"
            element={
              <LoginPage
                user={user}
                onLogin={(userData) => setUser(userData)}
                onLogout={() => setUser(null)}
              />
            }
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
