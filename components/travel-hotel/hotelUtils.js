"use client";

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function formatINR(value) {
  return inrFormatter.format(Number(value || 0));
}

export function todayISO() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

const TAX_RATE = 0.05;

export function getHotelPriceBreakup(pricePerNight, nights, rooms) {
  const price = Number(pricePerNight || 0);
  const nightCount = Math.max(0, Number(nights || 0));
  const roomCount = Math.max(0, Number(rooms || 0));
  const roomPrice = price * nightCount * roomCount;
  const taxesAndFees = Math.round(roomPrice * TAX_RATE * 100) / 100;
  const total = roomPrice + taxesAndFees;

  return {
    roomPrice,
    taxesAndFees,
    total,
    formatted: {
      roomPrice: formatINR(roomPrice),
      taxesAndFees: formatINR(taxesAndFees),
      total: formatINR(total),
    },
  };
}
