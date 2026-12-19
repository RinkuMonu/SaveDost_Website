"use client";

export function PaymentIllustration({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      role="img"
      className={`w-full h-auto ${className}`}
      viewBox="0 0 320 220"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="payGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#026381" />
          <stop offset="100%" stopColor="#0C3D4C" />
        </linearGradient>
        <filter id="payShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="8" flood-opacity="0.12" />
        </filter>
      </defs>
      <g filter="url(#payShadow)">
        {/* QR soundbox */}
        <rect
          x="118"
          y="38"
          width="84"
          height="92"
          rx="18"
          fill="#FFFFFF"
          stroke="#0C3D4C"
          strokeWidth="2"
        />
        <rect x="128" y="48" width="64" height="38" rx="10" fill="#E3F3F6" />
        <rect x="136" y="56" width="48" height="22" rx="5" fill="#FFFFFF" stroke="#9DCBD8" />
        {[0, 1, 2, 3, 4].map((dot) => (
          <circle key={dot} cx={146 + dot * 8} cy="67" r="2.2" fill="#026381" />
        ))}
        <circle cx="160" cy="105" r="10" fill="#026381" />
        <circle cx="160" cy="105" r="5" fill="#84D5EB" />
        <rect x="138" y="116" width="44" height="5" rx="2.5" fill="#D4E8ED" />

        {/* POS machine */}
        <rect
          x="200"
          y="110"
          width="80"
          height="80"
          rx="12"
          fill="#FFFFFF"
          stroke="#0C3D4C"
          strokeWidth="2"
        />
        <rect x="210" y="120" width="60" height="40" rx="6" fill="#E2E8F0" />
        <rect x="220" y="130" width="12" height="8" rx="2" fill="#0C3D4C" />
        <circle cx="250" cy="165" r="4" fill="#EF4444" />
        <circle cx="270" cy="165" r="4" fill="#10B981" />
        <rect x="220" y="170" width="12" height="4" rx="2" fill="#026381" />

        {/* QR code */}
        <rect
          x="60"
          y="100"
          width="50"
          height="50"
          rx="6"
          fill="#FFFFFF"
          stroke="#0C3D4C"
          strokeWidth="2"
        />
        <rect x="66" y="106" width="12" height="12" fill="#0C3D4C" />
        <rect x="122" y="106" width="12" height="12" fill="#0C3D4C" />
        <rect x="66" y="138" width="12" height="12" fill="#0C3D4C" />
        <rect x="78" y="112" width="6" height="6" fill="#0C3D4C" />
        <rect x="94" y="112" width="6" height="6" fill="#0C3D4C" />
        <rect x="78" y="128" width="6" height="6" fill="#0C3D4C" />
        <rect x="94" y="128" width="6" height="6" fill="#0C3D4C" />
        <rect x="86" y="120" width="6" height="6" fill="#0C3D4C" />
        <text x="85" y="162" fontSize="10" fill="#6B7280" textAnchor="middle">
          Scan to pay
        </text>

        {/* Payment link card */}
        <rect x="120" y="130" width="60" height="50" rx="8" fill="#026381" />
        <rect x="128" y="138" width="12" height="6" rx="2" fill="#FFFFFF" opacity="0.3" />
        <rect x="128" y="148" width="20" height="6" rx="2" fill="#FFFFFF" opacity="0.3" />
        <rect x="128" y="158" width="14" height="6" rx="2" fill="#FFFFFF" opacity="0.3" />
        <path
          d="M150 162 L158 166 L166 158"
          stroke="#10B981"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Grass / ground */}
        <path d="M200 190 Q250 188 300 190 V220 H200 Z" fill="#10B981" opacity="0.3" />
      </g>
    </svg>
  );
}

export default PaymentIllustration;
