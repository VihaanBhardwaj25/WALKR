const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function inr(amount: number): string {
  return inrFormatter.format(Math.round(amount));
}

/** Metres to a kilometre string with two decimals, e.g. 1234 -> "1.23". */
export function km(metres: number): string {
  return (Math.max(0, metres) / 1000).toFixed(2);
}

/** Minutes-per-kilometre to "m:ss". Returns an en dash when the pace is not meaningful. */
export function pace(minPerKm: number | null): string {
  if (minPerKm === null || !Number.isFinite(minPerKm) || minPerKm <= 0 || minPerKm > 60) return "–";
  const whole = Math.floor(minPerKm);
  const secs = Math.round((minPerKm - whole) * 60);
  return secs === 60 ? `${whole + 1}:00` : `${whole}:${String(secs).padStart(2, "0")}`;
}

/** Seconds to "mm:ss" (or "h:mm:ss" past an hour). */
export function clock(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const mm = String(m).padStart(2, "0");
  const ss = String(sec).padStart(2, "0");
  return h > 0 ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

/** A simulated wall-clock time label, offset from a fixed walk start of 7:10 am. */
export function timeOfDay(offsetSeconds: number, startMinutes = 7 * 60 + 10): string {
  const total = startMinutes + Math.floor(offsetSeconds / 60);
  const h24 = Math.floor(total / 60) % 24;
  const m = total % 60;
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${h24 < 12 ? "am" : "pm"}`;
}
