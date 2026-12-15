"use client";

import { STATUS_CONFIG, statusLabel, statusColour } from "./leadConstants";

export function StatusChip({ status }) {
  const key = String(status || "").toUpperCase();
  const cfg = STATUS_CONFIG[key] || { label: status || "—", colour: "#6b7280" };
  const isMuted = cfg.colour === "#6b7280";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${isMuted ? "border-[#94a3b8] text-[#475569]" : "border-[#CBD5E1] text-[#0C3D4C]"}`}
      style={{ borderColor: cfg.colour, color: cfg.colour }}
    >
      {cfg.label}
    </span>
  );
}

export default StatusChip;
