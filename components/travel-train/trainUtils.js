"use client";

import { formatINR } from "../travel-bus/busUtils";

const TAX_RATE = 0.05;

export function formatTrainINR(value) {
  const n = Number(value || 0);
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Number.isFinite(n) ? n : 0);
}

export function getTrainPriceBreakup(farePerPassenger, passengers) {
  const fare = Number(farePerPassenger || 0);
  const count = Math.max(0, Number(passengers || 0));
  const baseFare = fare * count;
  const taxesAndFees = Math.round(baseFare * TAX_RATE * 100) / 100;
  const total = baseFare + taxesAndFees;

  return {
    baseFare,
    taxesAndFees,
    total,
    formatted: {
      baseFare: formatTrainINR(baseFare),
      taxesAndFees: formatTrainINR(taxesAndFees),
      total: formatTrainINR(total),
    },
  };
}

export { formatINR };
