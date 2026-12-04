"use client";

import Image from "next/image";
import { operatorInitials, operatorColor } from "./rechargeShared";

const OPERATOR_LOGOS = {
  airtel: "/recharge/r3.png",
  bsnl: "/recharge/r6.png",
  jio: "/recharge/r4.png",
  vi: "/recharge/r2.png",
  "vi prepaid": "/recharge/r2.png",
  "vi postpaid": "/recharge/r2.png",
  vodafone: "/recharge/r2.png",
  "vodafone idea": "/recharge/r2.png",
};

function normalizeOperatorKey(value) {
  return String(value || "").trim().toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

export function getOperatorLogo(nameOrCode) {
  const key = normalizeOperatorKey(nameOrCode);
  if (!key) return "";
  if (OPERATOR_LOGOS[key]) return OPERATOR_LOGOS[key];
  if (key.includes("airtel")) return OPERATOR_LOGOS.airtel;
  if (key.includes("bsnl")) return OPERATOR_LOGOS.bsnl;
  if (key.includes("jio") || key.includes("reliance")) return OPERATOR_LOGOS.jio;
  if (key === "vi" || key.includes("vodafone") || key.includes("idea")) return OPERATOR_LOGOS.vi;
  return "";
}

export default function OperatorLogo({ name = "", code = "", size = "md", className = "", animate = false }) {
  const label = String(name || code || "Operator");
  const logo = getOperatorLogo(code) || getOperatorLogo(name);
  const px = typeof size === "number" ? size : size === "sm" ? 40 : size === "lg" ? 80 : 56;
  const textSize = px <= 40 ? "text-[10px]" : px >= 72 ? "text-xl" : "text-sm";
  const pad = px <= 40 ? "p-1.5" : px >= 72 ? "p-2" : "p-2";
  return (
    <span
      className={`relative inline-grid shrink-0 place-items-center overflow-hidden rounded-full border border-[#dceef2] bg-white shadow-[0_2px_8px_rgba(12,61,76,0.08)] transition-transform duration-200 ease-out ${className}`}
      style={{ width: px, height: px }}
      aria-label={logo ? label : undefined}
      role={logo ? "img" : undefined}
      title={label}
    >
      {logo ? (
        <Image
          src={logo}
          alt={label}
          width={px}
          height={px}
          loading="lazy" decoding="async"
          className={`h-full w-full rounded-full bg-white object-contain ${pad}`}
          style={animate ? { animation: "rhLogoIn .32s ease both" } : undefined}
        />
      ) : (
        <span
          className={`grid h-full w-full place-items-center rounded-full font-extrabold text-white ${textSize}`}
          style={{ backgroundColor: operatorColor(label) }}
          title={label}
        >
          {operatorInitials(label)}
        </span>
      )}
    </span>
  );
}
