"use client";

export function SolarIllustration({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      role="img"
      className={`w-full h-auto ${className}`}
      viewBox="0 0 320 220"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="solarGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#026381" />
          <stop offset="100%" stopColor="#0C3D4C" />
        </linearGradient>
        <filter id="solarShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="8" flood-opacity="0.12" />
        </filter>
      </defs>
      <g filter="url(#solarShadow)">
        {/* Sun */}
        <circle cx="260" cy="45" r="20" fill="#F59E0B" />
        <path d="M260 25 L260 15" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        <path d="M260 75 L260 85" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        <path d="M240 45 L230 45" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        <path d="M280 45 L290 45" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        <path d="M247 32 L238 28" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        <path d="M273 32 L282 28" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        <path d="M247 58 L238 62" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
        <path d="M273 58 L282 62" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" opacity="0.7" />

        {/* House */}
        <path d="M200 140 L250 90 L300 140 V180 H200 Z" fill="#FFFFFF" stroke="#0C3D4C" strokeWidth="2" />
        <path d="M200 140 L250 115 L300 140" fill="none" stroke="#026381" strokeWidth="2" />

        {/* Solar panels on roof */}
        <rect x="215" y="100" width="30" height="12" rx="2" fill="#0C3D4C" />
        <rect x="255" y="100" width="30" height="12" rx="2" fill="#026381" />
        <rect x="215" y="114" width="30" height="6" rx="1" fill="#0C3D4C" opacity="0.6" />
        <rect x="255" y="114" width="30" height="6" rx="1" fill="#026381" opacity="0.6" />

        {/* Windows */}
        <rect x="210" y="155" width="30" height="34" rx="4" fill="#FFFFFF" stroke="#0C3D4C" strokeWidth="2" />
        <rect x="260" y="155" width="30" height="34" rx="4" fill="#FFFFFF" stroke="#0C3D4C" strokeWidth="2" />

        {/* Door */}
        <rect x="233" y="160" width="24" height="20" rx="4" fill="#FFFFFF" stroke="#0C3D4C" strokeWidth="2" />
        <circle cx="249" cy="170" r="2" fill="#0C3D4C" />

        {/* Grass */}
        <path d="M200 180 Q250 175 300 180 V220 H200 Z" fill="#10B981" opacity="0.3" />
      </g>
    </svg>
  );
}

export default SolarIllustration;
