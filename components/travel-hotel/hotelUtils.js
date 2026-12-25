"use client";

import { formatINR } from "../travel-bus/busUtils";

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

export { formatINR };
