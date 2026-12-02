"use client";

import { formatTrainINR } from "../travel-train/trainUtils";

const TAX_RATE = 0.05;

export function getFlightPriceBreakup(farePerPassenger, passengers) {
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
