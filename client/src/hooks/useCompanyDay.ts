import { useEffect, useState } from "react";
import { todayInCompanyTz } from "../utils/attendance";

/**
 * Today's date (YYYY-MM-DD) in the company timezone, as state.
 * The clock is read in the state initialiser and in an effect, never during render, and
 * the value refreshes every minute so a page left open rolls over at midnight.
 */
export function useCompanyDay(): string {
  const [day, setDay] = useState(() => todayInCompanyTz());

  useEffect(() => {
    const id = setInterval(() => setDay(todayInCompanyTz()), 60_000);
    return () => clearInterval(id);
  }, []);

  return day;
}

/** Pure calendar arithmetic on a "YYYY-MM-DD" string: shiftDay("2026-11-01", -1) === "2026-10-31". */
export function shiftDay(day: string, delta: number): string {
  const [y, m, d] = day.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d + delta)).toISOString().slice(0, 10);
}
