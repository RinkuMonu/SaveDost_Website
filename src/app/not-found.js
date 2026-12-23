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

            <svg viewBox="0 0 560 420" className="mx-auto h-auto w-full max-w-[520px]" role="img" aria-label="404 page not found illustration">
              <defs>
                <linearGradient id="nfCard" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0C3D4C" />
                  <stop offset="100%" stopColor="#018EDE" />
                </linearGradient>
                <linearGradient id="nfSoft" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#F8FCFE" />
                  <stop offset="100%" stopColor="#EAF4F7" />
                </linearGradient>
              </defs>

              <ellipse cx="280" cy="360" rx="210" ry="28" fill="#DCECEF" />
              <g>
                <text x="96" y="235" fontSize="170" fontWeight="800" fill="#E8F1F4" fontFamily="Arial, sans-serif">4</text>
                <text x="342" y="235" fontSize="170" fontWeight="800" fill="#E8F1F4" fontFamily="Arial, sans-serif">4</text>
              </g>

              <g transform="translate(210 120)">
                <circle cx="70" cy="70" r="74" fill="#F3FAFC" stroke="#CFE2E8" strokeWidth="3" />
                <circle cx="70" cy="70" r="56" fill="url(#nfSoft)" stroke="#BFD8E1" strokeWidth="3" />
                <path d="M34 78c10 16 24 24 36 24s26-8 36-24" fill="none" stroke="#8FB3BF" strokeWidth="4" strokeLinecap="round" />
                <circle cx="52" cy="58" r="5" fill="#5E7E8A" />
                <circle cx="88" cy="58" r="5" fill="#5E7E8A" />
                <path d="M46 42l16 6M94 42l-16 6" stroke="#7FA3AF" strokeWidth="3" strokeLinecap="round" />
                <circle cx="122" cy="122" r="18" fill="none" stroke="#018EDE" strokeWidth="6" />
                <path d="M136 136l28 28" stroke="#018EDE" strokeWidth="8" strokeLinecap="round" />
                <circle cx="122" cy="122" r="10" fill="#018EDE" fillOpacity="0.08" />
              </g>

              <g transform="translate(86 252)">
                <rect x="0" y="18" width="150" height="86" rx="16" fill="#FFFFFF" stroke="#D5E7EC" strokeWidth="2" />
                <rect x="12" y="30" width="126" height="18" rx="8" fill="#F1F8FA" />
                <rect x="20" y="62" width="58" height="28" rx="8" fill="url(#nfCard)" />
                <rect x="90" y="66" width="34" height="6" rx="3" fill="#C7DDE4" />
                <rect x="90" y="78" width="24" height="6" rx="3" fill="#D8E8EC" />
                <circle cx="132" cy="12" r="12" fill="#EAF8D9" />
                <path d="M127 12l4 4 8-9" fill="none" stroke="#6BAA2F" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </g>

              <g transform="translate(348 248)">
                <rect x="0" y="0" width="132" height="108" rx="18" fill="#FFFFFF" stroke="#D5E7EC" strokeWidth="2" />
                <path d="M24 34h84M24 54h54M24 74h40" stroke="#9CBBC6" strokeWidth="4" strokeLinecap="round" />
                <circle cx="102" cy="72" r="20" fill="#EAF7FB" stroke="#B9DCE7" strokeWidth="2" />
                <path d="M95 72h14M102 65v14" stroke="#018EDE" strokeWidth="3" strokeLinecap="round" />
              </g>

              <g>
                <circle cx="122" cy="128" r="10" fill="#8BCF57" fillOpacity="0.25" />
                <circle cx="456" cy="142" r="8" fill="#018EDE" fillOpacity="0.18" />
                <circle cx="438" cy="334" r="6" fill="#8BCF57" fillOpacity="0.25" />
                <path d="M430 90l10-10 10 10-10 10-10-10Z" fill="#018EDE" fillOpacity="0.12" />
              </g>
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
