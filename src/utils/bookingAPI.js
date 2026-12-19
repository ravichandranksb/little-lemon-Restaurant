const DEFAULT_TIMES = ["17:00", "18:00", "19:00", "20:00", "21:00", "22:00"];

export function fetchAvailableTimes(date) {
  if (typeof window !== "undefined" && typeof window.fetchAPI === "function") {
    const result = window.fetchAPI(date);
    if (Array.isArray(result) && result.length > 0) {
      return result;
    }
  }
  return DEFAULT_TIMES;
}

export function submitReservation(formData) {
  if (typeof window !== "undefined" && typeof window.submitAPI === "function") {
    return Boolean(window.submitAPI(formData));
  }
  return true;
}
