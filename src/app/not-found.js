import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <main className="relative overflow-hidden bg-[#f7fbfd]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-10 h-56 w-56 rounded-full bg-[#018EDE]/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-[#8ac954]/10 blur-3xl" />
      </div>

      <div className="relative mx-auto grid min-h-[calc(100vh-140px)] w-full max-w-7xl items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:gap-6 lg:px-8 lg:py-16">
        <div className="mx-auto w-full max-w-xl">
          <div className="relative rounded-[32px] border border-[#dcecef] bg-white/70 p-5 shadow-[0_18px_50px_rgba(12,61,76,0.08)] backdrop-blur-sm sm:p-8">
            <div className="absolute -left-3 top-8 hidden rounded-2xl border border-[#dcecef] bg-white px-4 py-3 shadow-md sm:block">
              <p className="text-[10px] font-bold tracking-[0.18em] text-[#6b8a95]">ERROR</p>
              <p className="text-lg font-extrabold text-[#0C3D4C]">404</p>
            </div>

            <svg viewBox="0 0 620 460" className="mx-auto h-auto w-full max-w-[540px]" role="img" aria-label="404 page not found illustration">
              <defs>
                <linearGradient id="nfBg" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F4FBFE" />
                  <stop offset="100%" stopColor="#E7F2F6" />
                </linearGradient>
                <linearGradient id="nfCardA" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0D5168" />
                  <stop offset="100%" stopColor="#018EDE" />
                </linearGradient>
                <linearGradient id="nfCardB" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#8ED8F2" />
                  <stop offset="100%" stopColor="#4FB4DA" />
                </linearGradient>
                <linearGradient id="nfCoin" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#C9EC8F" />
                  <stop offset="100%" stopColor="#7CB84A" />
                </linearGradient>
                <linearGradient id="nfScreen" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#EDF6F9" />
                </linearGradient>
                <filter id="nfShadow" x="-10%" y="-10%" width="140%" height="150%">
                  <feDropShadow dx="0" dy="14" stdDeviation="10" floodColor="#0C3D4C" floodOpacity="0.12" />
                </filter>
                <filter id="nfSoftShadow" x="-10%" y="-10%" width="140%" height="160%">
                  <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#0C3D4C" floodOpacity="0.10" />
                </filter>
              </defs>

              {/* ground */}
              <ellipse cx="310" cy="392" rx="235" ry="30" fill="#D9EAEF" />
              <ellipse cx="310" cy="392" rx="170" ry="18" fill="#C9DDE5" fillOpacity="0.55" />

              {/* background 404 */}
              <text x="78" y="255" fontSize="190" fontWeight="800" fill="#E3EEF2" fontFamily="Arial Black, Arial, sans-serif">4</text>
              <text x="372" y="255" fontSize="190" fontWeight="800" fill="#E3EEF2" fontFamily="Arial Black, Arial, sans-serif">4</text>

              {/* decorative blobs */}
              <circle cx="118" cy="118" r="14" fill="#018EDE" fillOpacity="0.10" />
              <circle cx="506" cy="128" r="10" fill="#8BCF57" fillOpacity="0.18" />
              <circle cx="470" cy="340" r="8" fill="#018EDE" fillOpacity="0.12" />
              <path d="M520 92l10-10 10 10-10 10-10-10Z" fill="#8BCF57" fillOpacity="0.22" />
              <path d="M86 320l8-8 8 8-8 8-8-8Z" fill="#018EDE" fillOpacity="0.10" />

              {/* floating card back */}
              <g filter="url(#nfSoftShadow)" transform="rotate(-10 235 170)">
                <rect x="150" y="132" width="170" height="104" rx="16" fill="url(#nfCardB)" />
                <rect x="150" y="132" width="170" height="104" rx="16" fill="none" stroke="#FFFFFF" strokeOpacity="0.45" />
                <rect x="168" y="154" width="36" height="26" rx="6" fill="#F3FBFD" fillOpacity="0.55" />
                <text x="168" y="214" fontSize="11" fill="#F1FAFD" fontFamily="Arial, sans-serif" fontWeight="700" letterSpacing="2">FINUNIQUE</text>
                <circle cx="292" cy="206" r="12" fill="#FFFFFF" fillOpacity="0.28" />
                <circle cx="304" cy="206" r="12" fill="#FFFFFF" fillOpacity="0.18" />
              </g>

              {/* main phone/mock window */}
              <g filter="url(#nfShadow)">
                <rect x="214" y="96" width="192" height="250" rx="28" fill="url(#nfScreen)" stroke="#D3E5EB" strokeWidth="2.5" />
                <rect x="226" y="122" width="168" height="170" rx="16" fill="#F6FBFD" stroke="#E1EDF1" />
                <rect x="286" y="106" width="48" height="6" rx="3" fill="#D3E2E8" />
                {/* browser dots */}
                <circle cx="244" cy="136" r="4" fill="#F87171" fillOpacity="0.85" />
                <circle cx="256" cy="136" r="4" fill="#FBBF24" fillOpacity="0.85" />
                <circle cx="268" cy="136" r="4" fill="#34D399" fillOpacity="0.85" />
                <line x1="226" y1="148" x2="394" y2="148" stroke="#E3ECEF" />
                {/* 404 inside screen */}
                <text x="310" y="205" textAnchor="middle" fontSize="62" fontWeight="800" fill="#0C3D4C" fontFamily="Arial Black, Arial, sans-serif">404</text>
                <text x="310" y="228" textAnchor="middle" fontSize="11" fill="#7A97A3" fontFamily="Arial, sans-serif" letterSpacing="1.5">PAGE NOT FOUND</text>
                {/* magnifier */}
                <circle cx="334" cy="258" r="18" fill="#EAF7FB" stroke="#018EDE" strokeWidth="3.5" />
                <circle cx="334" cy="258" r="10" fill="#018EDE" fillOpacity="0.08" />
                <path d="M347 271l14 14" stroke="#018EDE" strokeWidth="4.5" strokeLinecap="round" />
                <path d="M255 258h48M255 272h30" stroke="#C8DBE2" strokeWidth="4" strokeLinecap="round" />
              </g>

              {/* front payment card */}
              <g filter="url(#nfSoftShadow)" transform="rotate(8 390 300)">
                <rect x="318" y="272" width="176" height="108" rx="16" fill="url(#nfCardA)" />
                <rect x="318" y="272" width="176" height="108" rx="16" fill="none" stroke="#FFFFFF" strokeOpacity="0.18" />
                <rect x="340" y="296" width="38" height="28" rx="7" fill="#CFEFF8" fillOpacity="0.85" />
                <path d="M340 310h38M359 296v28" stroke="#8CBFCC" strokeWidth="1.2" />
                <text x="340" y="352" fontSize="10" fill="#D8F0F7" fontFamily="Arial, sans-serif" letterSpacing="2">SECURE PAY</text>
                <text x="448" y="353" textAnchor="end" fontSize="13" fill="#FFFFFF" fontFamily="Arial, sans-serif" fontWeight="700">fU</text>
                <path d="M454 308c6 0 10 4 10 10s-4 10-10 10" fill="none" stroke="#D8F0F7" strokeOpacity="0.8" strokeWidth="2" strokeLinecap="round" />
                <path d="M460 304c8 0 14 6 14 14s-6 14-14 14" fill="none" stroke="#D8F0F7" strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" />
              </g>

              {/* coin stack */}
              <g filter="url(#nfSoftShadow)">
                <ellipse cx="170" cy="332" rx="44" ry="14" fill="#6FA842" />
                <rect x="126" y="306" width="88" height="26" fill="#86C256" />
                <ellipse cx="170" cy="306" rx="44" ry="14" fill="url(#nfCoin)" />
                <ellipse cx="170" cy="306" rx="30" ry="8" fill="none" stroke="#F2FBE3" strokeOpacity="0.7" strokeWidth="2" />
                <text x="170" y="310" textAnchor="middle" fontSize="13" fontWeight="800" fill="#4E7E2D" fontFamily="Arial, sans-serif">₹</text>
                <ellipse cx="146" cy="286" rx="34" ry="11" fill="#75AF46" />
                <rect x="112" y="268" width="68" height="18" fill="#93CC61" />
                <ellipse cx="146" cy="268" rx="34" ry="11" fill="#C3E88A" />
                <ellipse cx="146" cy="268" rx="22" ry="6" fill="none" stroke="#F2FBE3" strokeOpacity="0.75" strokeWidth="1.8" />
                <text x="146" y="272" textAnchor="middle" fontSize="10" fontWeight="800" fill="#5A8A34" fontFamily="Arial, sans-serif">₹</text>
              </g>

              {/* floating shield/check badge */}
              <g filter="url(#nfSoftShadow)">
                <circle cx="456" cy="170" r="30" fill="#FFFFFF" stroke="#D8E9EE" strokeWidth="2" />
                <circle cx="456" cy="170" r="22" fill="#ECF8DF" />
                <path d="M456 154l14 5v10c0 10-6 16-14 19-8-3-14-9-14-19v-10l14-5Z" fill="#7CB84A" />
                <path d="M450 171l4 4 9-10" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
              </g>

              {/* small transaction bubble */}
              <g filter="url(#nfSoftShadow)">
                <rect x="96" y="206" width="96" height="54" rx="14" fill="#FFFFFF" stroke="#D8E9EE" strokeWidth="2" />
                <circle cx="118" cy="233" r="10" fill="#EAF7FB" />
                <path d="M114 233l3 3 6-7" stroke="#018EDE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                <text x="134" y="229" fontSize="9" fill="#7A96A1" fontFamily="Arial, sans-serif">Payment</text>
                <text x="134" y="244" fontSize="11" fontWeight="700" fill="#0C3D4C" fontFamily="Arial, sans-serif">Success</text>
              </g>

              {/* floating dots / motion */}
              <circle cx="152" cy="146" r="5" fill="#8BCF57" fillOpacity="0.55" />
              <circle cx="500" cy="286" r="5" fill="#018EDE" fillOpacity="0.35" />
              <path d="M548 248c10 0 18 8 18 18" fill="none" stroke="#A9CAD6" strokeWidth="2.5" strokeLinecap="round" />
              <path d="M72 250c0-10 8-18 18-18" fill="none" stroke="#A9CAD6" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </div>
        </div>

        <div className="mx-auto w-full max-w-xl text-center lg:text-left">
          <p className="inline-flex items-center rounded-full border border-[#cfe3e9] bg-white px-4 py-2 text-xs font-bold tracking-[0.2em] text-[#026381] shadow-sm">
            404 ERROR
          </p>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-[#0C3D4C] sm:text-5xl lg:text-6xl">
            Oops! Page <span className="text-[#018EDE]">Not Found</span>
          </h1>

          <p className="mx-auto mt-5 max-w-lg text-base leading-7 text-slate-600 sm:text-lg lg:mx-0">
            The page you are looking for might have been removed, had its name changed,
            or is temporarily unavailable. Let&apos;s get you back to a safe place.
          </p>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Link
              href="/"
              className="inline-flex min-w-[170px] items-center justify-center gap-2 rounded-xl bg-[#026381] px-6 py-3.5 text-sm font-bold text-white shadow-[0_10px_24px_rgba(2,99,129,0.22)] transition hover:-translate-y-0.5 hover:bg-[#0C3D4C]"
            >
              <Home size={17} />
              Back to Home
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-w-[170px] items-center justify-center gap-2 rounded-xl border border-[#bcd9e1] bg-white px-6 py-3.5 text-sm font-bold text-[#026381] transition hover:-translate-y-0.5 hover:bg-[#eef9fb]"
            >
              <ArrowLeft size={17} />
              Contact Support
            </Link>
          </div>

          <p className="mt-8 text-sm text-slate-500">
            Need help? Visit our <Link href="/contact" className="font-semibold text-[#018EDE] underline decoration-[#9fd3ea] underline-offset-4">Contact</Link> page.
          </p>
        </div>
      </div>
    </main>
  );
}
