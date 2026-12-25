"use client";

export const todayISO = () => new Date().toISOString().slice(0, 10);

export function formatINR(value) {
  const n = Number(value || 0);
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(Number.isFinite(n) ? n : 0);
}

export function parseTimeToMinutes(t) {
  if (!t) return null;
  const s = String(t).trim();
  const m24 = s.match(/^(\d{1,2}):(\d{2})/);
  if (m24) return Number(m24[1]) * 60 + Number(m24[2]);
  const m12 = s.match(/^(\d{1,2}):(\d{2})\s*(AM|PM)/i);
  if (m12) {
    let h = Number(m12[1]) % 12;
    if (m12[3].toUpperCase() === "PM") h += 12;
    return h * 60 + Number(m12[2]);
  }
  return null;
}

export function timeBucket(t) {
  const mins = parseTimeToMinutes(t);
  if (mins == null) return "any";
  if (mins < 360) return "early";
  if (mins < 720) return "morning";
  if (mins < 1080) return "afternoon";
  return "evening";
}