import { render, screen, fireEvent } from "@testing-library/react";
import { describe, test, expect, vi } from "vitest";
import BookingForm from "../components/BookingForm";
import { initializeTimes, updateTimes } from "../App";

describe("Little Lemon Booking System", () => {
  test("renders static BookingForm labels correctly", () => {
    render(
      <BookingForm
        availableTimes={["17:00", "18:00"]}
        dispatch={vi.fn()}
        submitForm={vi.fn()}
      />
    );

    expect(screen.getByLabelText(/Choose date/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Choose time/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Number of guests/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Occasion/i)).toBeInTheDocument();
  });

  test("initializeTimes returns a non-empty array of time slots", () => {
    const times = initializeTimes();
    expect(Array.isArray(times)).toBe(true);
    expect(times.length).toBeGreaterThan(0);
  });

  test("updateTimes returns updated time slots on UPDATE_TIMES action", () => {
    const initialState = ["17:00", "18:00"];
    const nextState = updateTimes(initialState, {
      type: "UPDATE_TIMES",
      date: "2026-12-25",
    });
    expect(Array.isArray(nextState)).toBe(true);
    expect(nextState.length).toBeGreaterThan(0);
  });

  test("validates required inputs and submits when form is valid", () => {
    const handleSubmit = vi.fn();
    render(
      <BookingForm
        availableTimes={["17:00", "18:00"]}
        dispatch={vi.fn()}
        submitForm={handleSubmit}
      />
    );

    const submitButton = screen.getByRole("button", { name: /On Click/i });
    expect(submitButton).toBeDisabled();

    fireEvent.change(screen.getByLabelText(/Full name/i), {
      target: { value: "Jordan Taylor" },
    });
    fireEvent.change(screen.getByLabelText(/Email address/i), {
      target: { value: "jordan@example.com" },
    });

    expect(submitButton).not.toBeDisabled();
    fireEvent.click(submitButton);
    expect(handleSubmit).toHaveBeenCalledTimes(1);
  });
});
