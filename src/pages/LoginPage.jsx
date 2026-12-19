import { useState } from "react";
import { Link } from "react-router-dom";

export default function LoginPage({ user, onLogin, onLogout }) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) return;
    onLogin({
      name: isRegister && name.trim() ? name.trim() : email.split("@")[0],
      email,
    });
  };

  if (user) {
    return (
      <section className="section-block" aria-label="Account Profile">
        <div className="container narrow-container">
          <div className="card confirmation-card">
            <h1>Welcome back, {user.name}!</h1>
            <p>Signed in as <strong>{user.email}</strong></p>
            <p className="muted-note">
              Your Little Lemon rewards profile is active for table reservations and online orders.
            </p>
            <div className="hero-actions">
              <Link to="/booking" className="btn-primary">
                Reserve a Table
              </Link>
              <button type="button" className="btn-secondary" onClick={onLogout}>
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section-block" aria-label="Guest Login">
      <div className="container narrow-container">
        <div className="card">
          <h1>{isRegister ? "Create a Little Lemon Account" : "Sign In to Little Lemon"}</h1>
          <p>Access saved reservations, faster checkout, and Mediterranean loyalty rewards.</p>

          <form onSubmit={handleSubmit} className="booking-form">
            {isRegister && (
              <div className="form-group">
                <label htmlFor="login-name">Full Name</label>
                <input
                  id="login-name"
                  type="text"
                  placeholder="Jordan Taylor"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            )}

            <div className="form-group">
              <label htmlFor="login-email">Email Address</label>
              <input
                id="login-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="login-password">Password</label>
              <input
                id="login-password"
                type="password"
                placeholder="••••••••"
                minLength="6"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn-primary btn-block">
              {isRegister ? "Create Account" : "Sign In"}
            </button>
          </form>

          <p className="auth-switch">
            {isRegister ? "Already have an account?" : "New to Little Lemon?"}{" "}
            <button
              type="button"
              className="link-button"
              onClick={() => setIsRegister((prev) => !prev)}
            >
              {isRegister ? "Sign in instead" : "Create an account"}
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}
