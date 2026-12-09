"use client";

import Image from "next/image";

const OPERATOR_COLORS = {
  airtel: "#d2232a",
  jio: "#004aad",
  bsnl: "#008a00",
  vi: "#ed1f34",
  "vodafone idea": "#ed1f34",
  vodafone: "#ed1f34",
  idea: "#ed1f34",
  mtnl: "#0066cc",
  tata: "#004aad",
  loop: "#000000",
  uninor: "#008000",
  reliance: "#ff6600",
  telenor: "#e60000",
  videocon: "#008000",
  aircel: "#ff0000",
};

function sizeToPx(size) {
  if (typeof size === "number") return size;
  const s = String(size).toLowerCase();
  if (s === "sm") return 32;
  if (s === "md") return 48;
  if (s === "lg") return 64;
  if (s === "xl") return 80;
  return 48;
}

export default function OperatorLogo({ name, code, size = "md", className }) {
  const label = (code || name || "").toString().trim();
  const key = label.toLowerCase().replace(/\s+/g, " ");
  const color = OPERATOR_COLORS[key] || "#64748b";
  const initial = (label.charAt(0) || "?").toUpperCase();
  const px = sizeToPx(size);

  return (
    <span
      className={`flex shrink-0 items-center justify-center rounded-full overflow-hidden border bg-white text-white font-extrabold ${className || ""}`}
      style={{
        width: px,
        height: px,
        borderColor: color,
        backgroundColor: color,
        fontSize: Math.max(10, Math.round(px * 0.34)),
        lineHeight: "1",
      }}
      aria-label={label || "Operator"}
    >
      {initial}
    </span>
  );
}
