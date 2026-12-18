"use client";

export function BankIllustration({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      role="img"
      className={`w-full h-auto ${className}`}
      viewBox="0 0 320 220"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="bankGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#026381" />
          <stop offset="100%" stopColor="#0C3D4C" />
        </linearGradient>
        <filter id="bankShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="8" flood-opacity="0.12" />
        </filter>
      </defs>
      <g filter="url(#bankShadow)">
        {/* Bank building */}
        <path d="M200 100 L250 60 L300 100 V170 H200 Z" fill="#FFFFFF" stroke="#0C3D4C" strokeWidth="2" />
        <path d="M200 100 L250 80 L300 100" fill="none" stroke="#026381" strokeWidth="2" />
        <rect x="210" y="120" width="30" height="40" rx="4" fill="#FFFFFF" stroke="#0C3D4C" strokeWidth="2" />
        <rect x="260" y="120" width="30" height="40" rx="4" fill="#FFFFFF" stroke="#0C3D4C" strokeWidth="2" />
        <rect x="210" y="126" width="22" height="8" rx="2" fill="#E2E8F0" />
        <rect x="210" y="140" width="22" height="6" rx="2" fill="#E2E8F0" />
        <rect x="260" y="126" width="22" height="8" rx="2" fill="#E2E8F0" />
        <rect x="260" y="140" width="22" height="6" rx="2" fill="#E2E8F0" />
        <path d="M220 100 L220 112" stroke="#0C3D4C" strokeWidth="2" />
        <path d="M280 100 L280 112" stroke="#0C3D4C" strokeWidth="2" />

        {/* Coin */}
        <circle cx="70" cy="130" r="22" fill="#F59E0B" stroke="#0C3D4C" strokeWidth="2" />
        <circle cx="70" cy="130" r="16" fill="none" stroke="#0C3D4C" strokeWidth="1.5" opacity="0.6" />
        <rect x="56" y="124" width="28" height="6" rx="2" fill="#0C3D4C" />
        <rect x="56" y="136" width="20" height="6" rx="2" fill="#0C3D4C" />

        {/* Shield */}
        <path d="M90 160 Q90 150 100 150 Q110 150 110 160 L110 180 Q100 195 90 180 Z" fill="#0C3D4C" stroke="#026381" strokeWidth="2" />
        <path d="M100 155 Q100 165 100 170" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        <path d="M95 165 Q100 170 105 165" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />

        {/* Grass */}
        <path d="M200 170 Q250 168 300 170 V220 H200 Z" fill="#10B981" opacity="0.3" />
      </g>
    </svg>
  );
}

export default BankIllustration;
