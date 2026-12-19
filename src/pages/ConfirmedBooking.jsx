import { Link, useLocation } from "react-router-dom";

export default function ConfirmedBooking() {
  const { state } = useLocation();
  const booking = state?.booking;

  return (
    <section className="section-block" aria-label="Booking Confirmed">
      <div className="container narrow-container">
        <div className="card confirmation-card">
          <div className="success-badge" aria-hidden="true">✓</div>
          <h1>Booking Confirmed!</h1>
          <p>
            Thank you{booking?.fullName ? `, ${booking.fullName}` : ""}! Your reservation at Little Lemon
            Chicago is locked in.
          </p>

          {booking ? (
            <dl className="summary-list">
              <div>
                <dt>Confirmation Code</dt>
                <dd><strong>{booking.confirmationCode}</strong></dd>
              </div>
              <div>
                <dt>Date</dt>
                <dd>{booking.date}</dd>
              </div>
              <div>
                <dt>Time</dt>
                <dd>{booking.time}</dd>
              </div>
              <div>
                <dt>Party Size</dt>
                <dd>{booking.guests} {booking.guests === 1 ? "Guest" : "Guests"}</dd>
              </div>
              <div>
                <dt>Occasion</dt>
                <dd>{booking.occasion}</dd>
              </div>
              <div>
                <dt>Seating</dt>
                <dd>{booking.seating}</dd>
              </div>
              {booking.notes && (
                <div>
                  <dt>Special Requests</dt>
                  <dd>{booking.notes}</dd>
                </div>
              )}
            </dl>
          ) : (
            <p className="muted-note">
              Your table reservation has been recorded. Check your email for confirmation details.
            </p>
          )}

          <div className="hero-actions">
            <Link to="/" className="btn-primary">
              Return Home
            </Link>
            <Link to="/menu" className="btn-secondary">
              Preview the Menu
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
