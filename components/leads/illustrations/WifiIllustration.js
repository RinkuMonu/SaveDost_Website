"use client";

export function WifiIllustration({ className = "" }) {
  return (
    <svg
      aria-hidden="true"
      role="img"
      className={`w-full h-auto ${className}`}
      viewBox="0 0 320 220"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="wifiGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#026381" />
          <stop offset="100%" stopColor="#0C3D4C" />
        </linearGradient>
        <filter id="wifiShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="8" flood-opacity="0.12" />
        </filter>
      </defs>
      <g filter="url(#wifiShadow)">
        {/* House */}
        <path d="M200 140 L250 90 L300 140 V180 H200 Z" fill="#E2E8F0" stroke="#0C3D4C" strokeWidth="2" />
        <path d="M200 140 L250 110 L300 140" fill="none" stroke="#026381" strokeWidth="2" />
        <rect x="220" y="150" width="28" height="30" rx="4" fill="#FFFFFF" stroke="#0C3D4C" strokeWidth="2" />
        <rect x="260" y="150" width="28" height="30" rx="4" fill="#FFFFFF" stroke="#0C3D4C" strokeWidth="2" />

        {/* WiFi router */}
        <rect x="20" y="130" width="70" height="70" rx="12" fill="#FFFFFF" stroke="#0C3D4C" strokeWidth="2" />
        <rect x="30" y="140" width="50" height="6" rx="3" fill="#026381" />
        <rect x="30" y="152" width="40" height="6" rx="3" fill="#0C3D4C" />
        <rect x="30" y="164" width="30" height="6" rx="3" fill="#026381" />
        <circle cx="55" cy="165" r="8" fill="#0C3D4C" />

        {/* Phone */}
        <path d="M100 130 Q100 125 105 125 L140 125 Q145 125 145 130 L145 170 Q145 175 140 175 L105 175 Q100 175 100 170 Z" fill="#FFFFFF" stroke="#0C3D4C" strokeWidth="2" />
        <rect x="108" y="134" width="24" height="8" rx="2" fill="#0C3D4C" />
        <rect x="108" y="146" width="16" height="4" rx="2" fill="#026381" />

        {/* Wifi waves */}
        <path d="M190 130 Q200 115 210 130" fill="none" stroke="#026381" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
        <path d="M180 130 Q200 105 220 130" fill="none" stroke="#0C3D4C" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
        <path d="M170 130 Q200 90 230 130" fill="none" stroke="#026381" strokeWidth="2.5" strokeLinecap="round" opacity="0.4" />
      </g>
    </svg>
  );
}

export default WifiIllustration;
