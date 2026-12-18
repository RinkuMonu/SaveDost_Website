"use client";

import Image from "next/image";
import useTilt3d from "../useTilt3d";

function MobileArtwork() {
  return (
    <svg viewBox="0 0 320 320" className="h-full w-full" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="mBody" x1="110" y1="30" x2="220" y2="290" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffffff" /><stop offset="1" stopColor="#dff3f8" />
        </linearGradient>
        <linearGradient id="mScreen" x1="120" y1="55" x2="210" y2="255" gradientUnits="userSpaceOnUse">
          <stop stopColor="#026381" /><stop offset="1" stopColor="#00a8e8" />
        </linearGradient>
        <linearGradient id="mCoin" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#ffe08a" /><stop offset="1" stopColor="#f0b429" />
        </linearGradient>
      </defs>
      <ellipse cx="160" cy="286" rx="78" ry="14" fill="#0C3D4C" opacity="0.08" />
      <rect x="102" y="30" width="116" height="232" rx="28" fill="url(#mBody)" stroke="#9eddea" strokeWidth="3" />
      <rect x="112" y="42" width="96" height="208" rx="20" fill="url(#mScreen)" />
      <rect x="142" y="50" width="36" height="6" rx="3" fill="#ffffff" opacity="0.45" />
      <circle cx="160" cy="142" r="34" fill="#ffffff" opacity="0.14" />
      <path d="M145 142l10 10 20-22" stroke="#82c950" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <text x="160" y="198" textAnchor="middle" fill="#ffffff" fontSize="18" fontWeight="700" fontFamily="Arial, sans-serif">₹</text>
      <rect x="130" y="212" width="60" height="18" rx="9" fill="#82c950" opacity="0.95" />
      <text x="160" y="225" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="700" fontFamily="Arial, sans-serif">SUCCESS</text>
      <g opacity="0.95">
        <path d="M64 102c12-12 30-12 42 0" stroke="#00a8e8" strokeWidth="5" strokeLinecap="round" />
        <path d="M72 110c8-8 18-8 26 0" stroke="#00a8e8" strokeWidth="5" strokeLinecap="round" />
        <circle cx="85" cy="120" r="4" fill="#00a8e8" />
      </g>
    </svg>
  );
}

function DthArtwork() {
  return (
    <svg viewBox="0 0 320 320" className="h-full w-full" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="dTv" x1="60" y1="60" x2="260" y2="220" gradientUnits="userSpaceOnUse">
          <stop stopColor="#0C3D4C" /><stop offset="1" stopColor="#026381" />
        </linearGradient>
        <linearGradient id="dBox" x1="120" y1="220" x2="200" y2="260" gradientUnits="userSpaceOnUse">
          <stop stopColor="#ffffff" /><stop offset="1" stopColor="#dff3f8" />
        </linearGradient>
      </defs>
      <ellipse cx="160" cy="286" rx="90" ry="14" fill="#0C3D4C" opacity="0.08" />
      <rect x="48" y="58" width="224" height="138" rx="14" fill="url(#dTv)" stroke="#00a8e8" strokeWidth="3" />
      <rect x="58" y="68" width="204" height="118" rx="8" fill="#083848" />
      <path d="M58 160c34-18 74-28 120-28 34 0 64 5 84 13v31H58z" fill="#00a8e8" opacity="0.18" />
      <circle cx="160" cy="127" r="28" fill="#ffffff" opacity="0.12" />
      <path d="M148 127l8 8 16-18" stroke="#82c950" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="140" y="196" width="40" height="20" rx="4" fill="#9eddea" />
      <rect x="112" y="216" width="96" height="10" rx="5" fill="#9eddea" />
      <rect x="108" y="232" width="104" height="34" rx="10" fill="url(#dBox)" stroke="#9eddea" strokeWidth="2" />
      <circle cx="128" cy="249" r="4" fill="#82c950" />
      <rect x="142" y="246" width="24" height="6" rx="3" fill="#026381" opacity="0.25" />
      <rect x="172" y="246" width="24" height="6" rx="3" fill="#026381" opacity="0.25" />
      <g stroke="#00a8e8" strokeLinecap="round">
        <path d="M242 88c20 10 32 28 32 48" strokeWidth="4" />
        <path d="M252 98c13 7 20 19 20 33" strokeWidth="4" />
        <path d="M246 136l18 18" strokeWidth="4" />
        <path d="M232 130c0-14 11-25 25-25 4 0 8 1 11 3l-33 33c-2-3-3-7-3-11z" fill="#dff3f8" strokeWidth="3" />
      </g>
    </svg>
  );
}

function CoinLayer({ type }) {
  return (
    <div className={`recharge-3d-layer recharge-3d-coin ${type === "dth" ? "is-dth" : ""}`}>
      <div className="recharge-3d-coin-inner">
        <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true">
          <defs><linearGradient id={`coin-${type}`} x1="0" y1="0" x2="1" y2="1"><stop stopColor="#ffe9a3"/><stop offset="1" stopColor="#efb320"/></linearGradient></defs>
          <circle cx="32" cy="32" r="28" fill={`url(#coin-${type})`} stroke="#fff4c7" strokeWidth="3" />
          <circle cx="32" cy="32" r="22" fill="none" stroke="#d99400" strokeWidth="2" opacity="0.45" />
          <text x="32" y="39" textAnchor="middle" fill="#8a5a00" fontSize="28" fontWeight="800" fontFamily="Arial, sans-serif">₹</text>
        </svg>
      </div>
    </div>
  );
}

function SignalLayer({ type }) {
  const Icon = type === "dth" ? (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true"><rect x="10" y="16" width="44" height="28" rx="6" fill="#ffffff" stroke="#9eddea" strokeWidth="3"/><rect x="14" y="20" width="36" height="20" rx="3" fill="#026381"/><path d="M24 30l5 5 11-11" stroke="#82c950" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/></svg>
  ) : (
    <svg viewBox="0 0 64 64" className="h-full w-full" aria-hidden="true"><circle cx="32" cy="32" r="26" fill="#ffffff" stroke="#9eddea" strokeWidth="3"/><path d="M20 38c7-7 17-7 24 0" stroke="#00a8e8" strokeWidth="4" strokeLinecap="round"/><path d="M25 33c4-4 10-4 14 0" stroke="#00a8e8" strokeWidth="4" strokeLinecap="round"/><circle cx="32" cy="41" r="2.8" fill="#00a8e8"/></svg>
  );
  return <div className={`recharge-3d-layer recharge-3d-signal ${type === "dth" ? "is-dth" : ""}`}>{Icon}</div>;
}

function CheckLayer() {
  return (
    <div className="recharge-3d-layer recharge-3d-check" aria-hidden="true">
      <svg viewBox="0 0 64 64" className="h-full w-full"><circle cx="32" cy="32" r="26" fill="#82c950"/><circle cx="32" cy="32" r="26" fill="none" stroke="#ffffff" strokeOpacity="0.45" strokeWidth="4"/><path d="M20 33l8 8 16-17" stroke="#ffffff" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
    </div>
  );
}

export default function Recharge3DScene({ type = "mobile" }) {
  const { wrapRef, tiltRef, glareRef, shadowRef, hovering, canHover, reduced, handlers } = useTilt3d({
    maxRotateX: 8,
    maxRotateY: 10,
    hoverScale: 1.02,
  });
  const showSway = !canHover && !reduced;
  const showIdle = canHover && !reduced && !hovering;
  const label = type === "dth" ? "DTH" : "MOBILE";

  return (
    <div className="recharge-3d-root" ref={wrapRef} {...handlers}>
      <div className={`recharge-3d-tilt ${showSway ? "is-sway" : ""} ${showIdle ? "is-idle" : ""} ${reduced ? "is-reduced" : ""}`}>
        <span ref={shadowRef} className="recharge-3d-shadow" aria-hidden="true" />
        <div ref={tiltRef} className="recharge-3d-inner">
          <div className="recharge-3d-scene">
            <div className="recharge-3d-layer recharge-3d-device">{type === "dth" ? <DthArtwork /> : <MobileArtwork />}</div>
            <CoinLayer type={type} />
            <SignalLayer type={type} />
            <CheckLayer />
            <div className="recharge-3d-layer recharge-3d-logo" aria-hidden="true">
              <div className="recharge-3d-logo-badge">
                <Image src="/image/finunique logo without text.png" alt="finUnique" width={346} height={405} className="h-10 w-auto object-contain" />
              </div>
            </div>
            <div className="recharge-3d-layer recharge-3d-pill"><span>{label}</span></div>
          </div>
          <span ref={glareRef} className="recharge-3d-glare" aria-hidden="true" />
        </div>
      </div>
      <style jsx>{`
        .recharge-3d-root { width: min(100%, 360px); perspective: 1000px; }
        .recharge-3d-tilt { position: relative; transform-style: preserve-3d; opacity: 0; transform: scale(0.96); animation: recharge-enter 700ms cubic-bezier(.2,.8,.2,1) forwards; }
        .recharge-3d-shadow { position:absolute; inset:14% 12% 8% 12%; border-radius:32px; background:rgba(12,61,76,.22); filter:blur(24px); opacity:.16; transform:translate3d(0,10px,-30px); transition:transform 500ms ease-out,opacity 500ms ease-out; pointer-events:none; will-change:transform,opacity; }
        .recharge-3d-inner { position:relative; aspect-ratio:1/1; width:100%; transform-style:preserve-3d; will-change:transform; border-radius:32px; }
        .recharge-3d-scene { position:absolute; inset:0; transform-style:preserve-3d; }
        .recharge-3d-layer { position:absolute; transform-style:preserve-3d; pointer-events:none; }
        .recharge-3d-device { inset:6% 10% 8% 10%; transform:translateZ(20px); filter:drop-shadow(0 20px 30px rgba(12,61,76,.18)); }
        .recharge-3d-coin { top:10%; right:10%; width:74px; height:74px; transform:translateZ(72px); }
        .recharge-3d-coin.is-dth { top:8%; right:14%; }
        .recharge-3d-coin-inner { width:100%; height:100%; transform-style:preserve-3d; filter:drop-shadow(0 12px 18px rgba(194,122,18,.28)); }
        .recharge-3d-signal { left:8%; top:18%; width:68px; height:68px; transform:translateZ(56px); filter:drop-shadow(0 12px 18px rgba(12,61,76,.12)); }
        .recharge-3d-signal.is-dth { left:6%; top:16%; width:72px; height:72px; }
        .recharge-3d-check { right:12%; bottom:18%; width:58px; height:58px; transform:translateZ(88px); filter:drop-shadow(0 12px 18px rgba(130,201,80,.28)); }
        .recharge-3d-logo { left:50%; bottom:6%; width:74px; height:74px; margin-left:-37px; transform:translateZ(48px); }
        .recharge-3d-logo-badge { display:grid; place-items:center; width:100%; height:100%; border-radius:24px; background:linear-gradient(145deg,#ffffff,#dff5fb); border:1px solid #9eddea; box-shadow:0 16px 30px rgba(2,99,129,.16), inset 0 1px 0 rgba(255,255,255,.9); }
        .recharge-3d-pill { left:50%; bottom:-2%; transform:translateX(-50%) translateZ(64px); }
        .recharge-3d-pill span { display:inline-flex; align-items:center; border-radius:999px; border:1px solid rgba(255,255,255,.85); background:rgba(255,255,255,.78); padding:7px 14px; font-size:10px; font-weight:800; letter-spacing:.16em; color:#026381; box-shadow:0 8px 24px rgba(12,61,76,.08); backdrop-filter:blur(10px); }
        .recharge-3d-glare { position:absolute; inset:4%; border-radius:30px; pointer-events:none; opacity:0; transition:opacity 280ms ease-out; mix-blend-mode:screen; }
        .recharge-3d-tilt.is-idle .recharge-3d-device { animation: recharge-float-a 7s ease-in-out infinite; }
        .recharge-3d-tilt.is-idle .recharge-3d-coin-inner { animation: recharge-float-b 6s ease-in-out infinite, recharge-spin 8s linear infinite; }
        .recharge-3d-tilt.is-idle .recharge-3d-signal { animation: recharge-float-c 7.5s ease-in-out infinite; }
        .recharge-3d-tilt.is-idle .recharge-3d-check { animation: recharge-float-b 6.8s ease-in-out infinite; }
        .recharge-3d-tilt.is-idle .recharge-3d-logo { animation: recharge-float-c 8s ease-in-out infinite; }
        .recharge-3d-tilt.is-sway .recharge-3d-inner { animation: recharge-sway 8s ease-in-out infinite; }
        .recharge-3d-tilt.is-sway .recharge-3d-coin-inner { animation: recharge-spin 8s linear infinite; }
        @keyframes recharge-enter { from { opacity:0; transform:scale(.96); } to { opacity:1; transform:scale(1); } }
        @keyframes recharge-float-a { 0%,100% { transform:translateZ(20px) translateY(0); } 50% { transform:translateZ(20px) translateY(-8px); } }
        @keyframes recharge-float-b { 0%,100% { transform:translateY(0) rotateZ(0deg); } 50% { transform:translateY(-10px) rotateZ(4deg); } }
        @keyframes recharge-float-c { 0%,100% { transform:translateY(0) translateX(0); } 50% { transform:translateY(-7px) translateX(3px); } }
        @keyframes recharge-spin { from { transform:rotateY(0deg); } to { transform:rotateY(360deg); } }
        @keyframes recharge-sway { 0%,100% { transform:rotateY(-6deg) rotateX(0deg); } 50% { transform:rotateY(6deg) rotateX(1.5deg); } }
        @media (max-width: 420px) {
          .recharge-3d-root { width:min(100%,300px); }
          .recharge-3d-coin { width:62px; height:62px; right:8%; }
          .recharge-3d-signal { width:58px; height:58px; left:6%; }
          .recharge-3d-check { width:50px; height:50px; right:10%; }
          .recharge-3d-logo { width:64px; height:64px; margin-left:-32px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .recharge-3d-tilt { animation:none !important; opacity:1; transform:none; }
          .recharge-3d-tilt.is-idle .recharge-3d-device, .recharge-3d-tilt.is-idle .recharge-3d-coin-inner, .recharge-3d-tilt.is-idle .recharge-3d-signal, .recharge-3d-tilt.is-idle .recharge-3d-check, .recharge-3d-tilt.is-idle .recharge-3d-logo, .recharge-3d-tilt.is-sway .recharge-3d-inner, .recharge-3d-tilt.is-sway .recharge-3d-coin-inner { animation:none !important; }
          .recharge-3d-glare, .recharge-3d-shadow { transition:none !important; }
        }
      `}</style>
    </div>
  );
}
