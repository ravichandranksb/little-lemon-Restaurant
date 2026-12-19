import BookingForm from "../components/BookingForm";

export default function BookingPage({ availableTimes, dispatch, submitForm }) {
  return (
    <section className="section-block" aria-label="Table Reservation">
      <div className="container">
        <div className="page-banner">
          <h1>Reserve a Table</h1>
          <p>Select your preferred date, time, and party size to book instantly at Little Lemon Chicago.</p>
        </div>

        <div className="split-grid booking-layout">
          <BookingForm
            availableTimes={availableTimes}
            dispatch={dispatch}
            submitForm={submitForm}
          />

          <aside className="card booking-info" aria-label="Why Book With Us">
            <h2>Why Book With Us?</h2>
            <ul className="checklist">
              <li>Instant real-time table confirmation</li>
              <li>Complimentary celebratory dessert for birthdays & anniversaries</li>
              <li>Flexible indoor dining room, booth, or seasonal patio seating</li>
              <li>Free cancellation or rescheduling up to 2 hours prior</li>
            </ul>
            <div className="info-box">
              <h3>Large Parties (10+ Guests)</h3>
              <p>
                Planning a private celebration or corporate dinner? Call our Chicago host desk at{" "}
                <strong>(312) 555-0198</strong> for custom group menus.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
