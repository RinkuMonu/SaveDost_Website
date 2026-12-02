"use client";

export const BUS_API = "/api/bus";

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

export function normalizeCities(payload) {
  const root = payload?.data ?? payload?.result ?? payload ?? [];
  const list = Array.isArray(root) ? root : Array.isArray(root?.cities) ? root.cities : Array.isArray(root?.data) ? root.data : [];
  return list.map((c, i) => {
    const id = c.id ?? c.city_id ?? c.source_id ?? c.destination_id ?? c.code ?? c.value ?? i;
    const name = c.name ?? c.city_name ?? c.city ?? c.label ?? c.text ?? String(id);
    return { id: String(id), name: String(name), raw: c };
  }).filter((c) => c.id && c.name);
}

export function normalizeTrips(payload) {
  const root = payload?.data ?? payload?.result ?? payload ?? [];
  const list = Array.isArray(root) ? root : Array.isArray(root?.availableTrips) ? root.availableTrips : Array.isArray(root?.available_trips) ? root.available_trips : Array.isArray(root?.trips) ? root.trips : Array.isArray(root?.data) ? root.data : [];
  return list.map((t, i) => {
    const id = t.id ?? t.trip_id ?? t.availableTripId ?? t.bus_id ?? i;
    const travels = t.travels ?? t.travels_name ?? t.operator ?? t.bus_name ?? t.name ?? "Bus Operator";
    const busType = t.busType ?? t.bus_type ?? t.type ?? t.coach_type ?? "";
    const dep = t.departureTime ?? t.departure_time ?? t.departure ?? t.boarding_time ?? "";
    const arr = t.arrivalTime ?? t.arrival_time ?? t.arrival ?? t.dropping_time ?? "";
    const duration = t.duration ?? t.travel_time ?? t.duration_time ?? "";
    const seats = Number(t.availableSeats ?? t.available_seats ?? t.seats_available ?? t.seats ?? 0);
    const fare = Number(t.fare ?? t.price ?? t.min_fare ?? t.fares?.[0] ?? t.fareDetails?.[0]?.totalFare ?? 0);
    const rating = t.rating ?? t.operator_rating ?? null;
    return { id: String(id), travels: String(travels), busType: String(busType), departureTime: String(dep), arrivalTime: String(arr), duration: String(duration), availableSeats: Number.isFinite(seats) ? seats : 0, fare: Number.isFinite(fare) ? fare : 0, rating, raw: t };
  });
}

export function normalizeTripDetails(payload) {
  const root = payload?.data ?? payload?.result ?? payload ?? {};
  const seatsRaw = Array.isArray(root?.seats) ? root.seats : Array.isArray(root?.seatLayout) ? root.seatLayout : Array.isArray(root?.seat_layout) ? root.seat_layout : Array.isArray(root?.data?.seats) ? root.data.seats : [];
  const boarding = Array.isArray(root?.boardingPoints) ? root.boardingPoints : Array.isArray(root?.boarding_points) ? root.boarding_points : Array.isArray(root?.boardingTimes) ? root.boardingTimes : [];
  const dropping = Array.isArray(root?.droppingPoints) ? root.droppingPoints : Array.isArray(root?.dropping_points) ? root.dropping_points : Array.isArray(root?.droppingTimes) ? root.droppingTimes : [];
  const seats = seatsRaw.map((s, i) => {
    const name = s.name ?? s.seatName ?? s.seat_name ?? s.seatNumber ?? s.number ?? `S${i + 1}`;
    const available = s.available ?? s.isAvailable ?? s.availableSeat ?? (s.seat_status ? String(s.seat_status).toLowerCase() === "available" : true);
    const fare = Number(s.fare ?? s.price ?? s.amount ?? s.baseFare ?? 0);
    const type = s.seatType ?? s.seat_type ?? s.type ?? s.berth ?? "";
    const deck = s.deck ?? s.deckType ?? s.zIndex ?? "";
    const row = Number(s.row ?? s.rowIndex ?? 0);
    const col = Number(s.column ?? s.colIndex ?? s.columnIndex ?? 0);
    return { name: String(name), available: Boolean(available), fare: Number.isFinite(fare) ? fare : 0, type: String(type), deck: String(deck), row, col, raw: s };
  });
  const normPoints = (arr) => arr.map((p, i) => ({ id: String(p.id ?? p.bpId ?? p.dpId ?? p.point_id ?? p.boarding_point_id ?? p.dropping_point_id ?? i), location: String(p.location ?? p.name ?? p.point ?? p.landmark ?? p.address ?? "Point"), time: String(p.time ?? p.departureTime ?? p.arrivalTime ?? ""), raw: p })).filter((p) => p.id);
  return { raw: root, seats, boardingPoints: normPoints(boarding), droppingPoints: normPoints(dropping) };
}

export async function busApi(path, options = {}) {
  const res = await fetch(`${BUS_API}/${path}`, {
    method: options.method || "POST",
    credentials: "include",
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    body: options.body ? JSON.stringify(options.body) : undefined,
    cache: "no-store",
  });
  const text = await res.text();
  let data;
  try { data = text ? JSON.parse(text) : {}; } catch { data = { message: text }; }
  if (!res.ok || data?.success === false) {
    const err = new Error(data?.message || data?.error || "Request failed");
    err.status = res.status;
    err.data = data;
    throw err;
  }
  return data;
}