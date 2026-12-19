import { useState, useEffect } from "react";

export default function BookingForm({ availableTimes, dispatch, submitForm }) {
  const today = new Date().toISOString().split("T")[0];

  const [formData, setFormData] = useState({
    date: today,
    time: availableTimes[0] || "17:00",
    guests: 2,
    occasion: "Birthday",
    seating: "Standard",
    fullName: "",
    email: "",
    notes: "",
  });

  const [touched, setTouched] = useState({});

  useEffect(() => {
    if (availableTimes.length > 0 && !availableTimes.includes(formData.time)) {
      setFormData((prev) => ({ ...prev, time: availableTimes[0] }));
    }
  }, [availableTimes, formData.time]);

  const errors = {
    date: !formData.date || formData.date < today ? "Please choose today or a future date." : "",
    time: !formData.time ? "Please select an available time slot." : "",
    guests:
      Number(formData.guests) < 1 || Number(formData.guests) > 10
        ? "Party size must be between 1 and 10 guests."
        : "",
    occasion: !formData.occasion ? "Please select an occasion." : "",
    fullName: formData.fullName.trim().length < 2 ? "Please enter your full name." : "",
    email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
      ? "Please enter a valid email address."
      : "",
  };

  const isFormValid = Object.values(errors).every((err) => err === "");

  const handleDateChange = (e) => {
    const newDate = e.target.value;
    setFormData((prev) => ({ ...prev, date: newDate }));
    dispatch({ type: "UPDATE_TIMES", date: newDate });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleBlur = (e) => {
    setTouched((prev) => ({ ...prev, [e.target.name]: true }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched({
      date: true,
      time: true,
      guests: true,
      occasion: true,
      fullName: true,
      email: true,
    });
    if (!isFormValid) return;

    submitForm({
      ...formData,
      guests: Number(formData.guests),
      confirmationCode: `LL-${Math.floor(100000 + Math.random() * 900000)}`,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="booking-form card" aria-label="Table Reservation Form" noValidate>
      <div className="form-group">
        <label htmlFor="res-date">Choose date *</label>
        <input
          type="date"
          id="res-date"
          name="date"
          value={formData.date}
          min={today}
          onChange={handleDateChange}
          onBlur={handleBlur}
          aria-invalid={Boolean(touched.date && errors.date)}
          required
        />
        {touched.date && errors.date && <span className="field-error" role="alert">{errors.date}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="res-time">Choose time *</label>
        <select
          id="res-time"
          name="time"
          value={formData.time}
          onChange={handleChange}
          onBlur={handleBlur}
          required
        >
          {availableTimes.map((slot) => (
            <option key={slot} value={slot}>
              {slot}
            </option>
          ))}
        </select>
        {touched.time && errors.time && <span className="field-error" role="alert">{errors.time}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="guests">Number of guests *</label>
          <input
            type="number"
            id="guests"
            name="guests"
            min="1"
            max="10"
            value={formData.guests}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(touched.guests && errors.guests)}
            required
          />
          {touched.guests && errors.guests && <span className="field-error" role="alert">{errors.guests}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="occasion">Occasion *</label>
          <select
            id="occasion"
            name="occasion"
            value={formData.occasion}
            onChange={handleChange}
            onBlur={handleBlur}
            required
          >
            <option value="Birthday">Birthday</option>
            <option value="Anniversary">Anniversary</option>
            <option value="Business Dinner">Business Dinner</option>
            <option value="Casual Dining">Casual Dining</option>
          </select>
        </div>
      </div>

      <fieldset className="form-group radio-fieldset">
        <legend>Seating preference</legend>
        <div className="radio-group">
          {["Standard", "Patio", "Booth"].map((option) => (
            <label key={option} className="radio-label">
              <input
                type="radio"
                name="seating"
                value={option}
                checked={formData.seating === option}
                onChange={handleChange}
              />
              {option}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="form-group">
        <label htmlFor="fullName">Full name *</label>
        <input
          type="text"
          id="fullName"
          name="fullName"
          placeholder="e.g. Jordan Taylor"
          value={formData.fullName}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={Boolean(touched.fullName && errors.fullName)}
          required
        />
        {touched.fullName && errors.fullName && <span className="field-error" role="alert">{errors.fullName}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="email">Email address *</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="jordan@example.com"
          value={formData.email}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={Boolean(touched.email && errors.email)}
          required
        />
        {touched.email && errors.email && <span className="field-error" role="alert">{errors.email}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="notes">Special requests (optional)</label>
        <textarea
          id="notes"
          name="notes"
          rows="2"
          placeholder="Allergies, high chair, or celebration notes..."
          value={formData.notes}
          onChange={handleChange}
        />
      </div>

      <button
        type="submit"
        className="btn-primary btn-block"
        disabled={!isFormValid}
        aria-label="On Click"
      >
        Make Your Reservation
      </button>
    </form>
  );
}
