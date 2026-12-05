"use client";

import { useEffect, useRef, useState } from "react";
import { Check, IndianRupee, X } from "lucide-react";

function useCountUp(target, active, duration = 800) {
  const [value, setValue] = useState(0);
  const raf = useRef(0);
  const fromRef = useRef(0);
  useEffect(() => {
    const end = Number(target || 0);
    if (!active) { fromRef.current = end; setValue(end); return; }
    const from = fromRef.current;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = Math.round(from + (end - from) * eased);
      setValue(next);
      if (t < 1) raf.current = requestAnimationFrame(tick);
      else fromRef.current = end;
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [target, active, duration]);
  return value;
}

function formatCount(n) {
  return Number(n || 0).toLocaleString("en-IN");
}
function formatINR(n) {
  return "\u20B9" + Number(n || 0).toLocaleString("en-IN");
}

function Wave({ tone, reducedMotion }) {
  const colors = {
    blue: ["#d9f1fb", "#8fd3ea"],
    green: ["#dcf7ea", "#8edcbc"],
    red: ["#fde3e3", "#f2a9a9"],
  };
  const [c1, c2] = colors[tone] || colors.blue;
  const id = `rh-wave-${tone}`;
  return (
    <div className="absolute inset-0" style={{ width: "180%", animation: reducedMotion ? "none" : "rhWaveSlide 7s linear infinite" }}>
      <svg className="absolute bottom-0 left-0 h-full w-1/2" viewBox="0 0 240 48" preserveAspectRatio="none">
        <defs>
          <linearGradient id={id} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={c1} stopOpacity="0.9" />
            <stop offset="100%" stopColor={c2} stopOpacity="0.55" />
          </linearGradient>
        </defs>
        <path d="M0 30 C 30 18, 50 18, 80 28 C 110 38, 130 40, 160 28 C 190 16, 210 16, 240 28 L 240 48 L 0 48 Z" fill={`url(#${id})`} />
      </svg>
      <svg className="absolute bottom-0 left-1/2 h-full w-1/2" viewBox="0 0 240 48" preserveAspectRatio="none">
        <path d="M0 30 C 30 18, 50 18, 80 28 C 110 38, 130 40, 160 28 C 190 16, 210 16, 240 28 L 240 48 L 0 48 Z" fill={`url(#${id})`} />
      </svg>
    </div>
  );
}

function Card({ label, display, loading, tone, icon, delay, reducedMotion, className = "" }) {
  const toneMap = {
    blue: { value: "text-[#026381]", iconBg: "bg-[#e6f4fa]", iconColor: "text-[#0a7ea5]" },
    green: { value: "text-[#179a63]", iconBg: "bg-[#1fb87a]", iconColor: "text-white" },
    red: { value: "text-[#e24b4b]", iconBg: "bg-[#ef5a5a]", iconColor: "text-white" },
  };
  const t = toneMap[tone] || toneMap.blue;
  const enterStyle = reducedMotion ? undefined : {
    animation: "rhCardIn 520ms cubic-bezier(.2,.8,.2,1) both",
    animationDelay: `${delay}ms`,
  };
  return (
    <div
      className={`rh-sum-card relative flex min-w-0 list-none flex-col overflow-visible rounded-[18px] border border-[#e6eef2] bg-white px-[14px] pb-[18px] pt-[14px] shadow-[0_2px_10px_rgba(15,40,55,0.04)] before:content-none after:content-none ${className}`}
      style={enterStyle}
    >
      <div className="relative z-[2] flex items-center gap-2 overflow-visible">
        <span
          className="relative grid h-[34px] w-[34px] shrink-0 place-items-center overflow-visible rounded-full"
          style={{ backgroundColor: tone === "blue" ? "#e6f4fa" : tone === "green" ? "#1fb87a" : "#ef5a5a", animation: reducedMotion ? undefined : "rhIconBounce 560ms cubic-bezier(.2,.8,.2,1) both", animationDelay: `${delay + 80}ms` }}
        >
          {tone === "green" && !reducedMotion ? (
            <span
              className="pointer-events-none absolute inset-0 z-0 rounded-full bg-emerald-400/28"
              style={{ animation: "rhPulseRing 3.2s ease-out infinite", transformOrigin: "center" }}
              aria-hidden="true"
            />
          ) : null}
          <span className={`relative z-[1] ${t.iconColor}`}>{icon}</span>
        </span>
        <p className="relative z-[2] m-0 block overflow-visible text-[13px] font-semibold leading-5 text-slate-500 whitespace-nowrap [text-overflow:clip] [word-break:normal] [overflow-wrap:normal] [hyphens:none]">
          {label}
        </p>
      </div>
      <div className="relative z-[2] mt-auto pt-3">
        {loading ? (
          <div className="h-9 w-full max-w-[132px] overflow-hidden rounded-lg bg-[#edf5f8]">
            <div className="h-full w-1/2 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.9),transparent)]" style={{ animation: reducedMotion ? "none" : "rhShimmer 1.4s ease-in-out infinite" }} />
          </div>
        ) : (
          <p className={`m-0 font-bold leading-none tracking-tight ${t.value}`} title={String(display)} style={{ fontSize: "clamp(20px,4.8vw,34px)" }}>
            <span className="block whitespace-nowrap">{display}</span>
          </p>
        )}
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-12 overflow-hidden rounded-b-[18px]" aria-hidden="true">
        <Wave tone={tone} reducedMotion={reducedMotion} />
      </div>
    </div>
  );
}

export default function RechargeHistorySummary({ summary, loading, error = "", reducedMotion = false }) {
  const amountTarget = summary?.totalAmount ?? summary?.totalSuccessfulAmount;
  const successTarget = summary?.successCount;
  const failedTarget = summary?.failedCount;
  const hasValue = (v) => v !== undefined && v !== null && v !== "" && !Number.isNaN(Number(v));
  const canCount = !loading && !error && hasValue(amountTarget) && hasValue(successTarget) && hasValue(failedTarget);
  const active = canCount && !reducedMotion;
  const amount = useCountUp(hasValue(amountTarget) ? amountTarget : 0, active, 800);
  const success = useCountUp(hasValue(successTarget) ? successTarget : 0, active, 800);
  const failed = useCountUp(hasValue(failedTarget) ? failedTarget : 0, active, 800);

  const amountValue = loading ? "" : !canCount ? "-" : formatINR(active ? amount : (amountTarget ?? 0));
  const successValue = loading ? "" : !canCount ? "-" : formatCount(active ? success : (successTarget ?? 0));
  const failedValue = loading ? "" : !canCount ? "-" : formatCount(active ? failed : (failedTarget ?? 0));

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-[minmax(150px,1.3fr)_minmax(150px,1.1fr)_minmax(125px,0.9fr)]">
      <style>{`
        @keyframes rhCardIn{from{opacity:0;transform:translateY(10px) scale(.95)}to{opacity:1;transform:translateY(0) scale(1)}}
        @keyframes rhIconBounce{0%{opacity:0;transform:scale(.5)}60%{transform:scale(1.14)}100%{opacity:1;transform:scale(1)}}
        @keyframes rhPulseRing{0%{transform:scale(1);opacity:.65}100%{transform:scale(1.4);opacity:0}}
        @keyframes rhWaveSlide{from{transform:translateX(0)}to{transform:translateX(-50%)}}
        @keyframes rhShimmer{from{transform:translateX(-120%)}to{transform:translateX(260%)}}
        .rh-sum-card{transition:transform 220ms ease, box-shadow 220ms ease;}
        @media (hover:hover) and (pointer:fine){
          .rh-sum-card:hover{transform:translateY(-4px);box-shadow:0 14px 28px rgba(15,40,55,0.12);}
        }
        @media (prefers-reduced-motion: reduce){
          .rh-sum-card,.rh-sum-card *{animation:none!important;transition:none!important;}
        }
      `}</style>
      <Card className="col-span-2 sm:col-span-1" label="Total amount" display={amountValue} loading={loading} tone="blue" delay={0} reducedMotion={reducedMotion}
        icon={<IndianRupee size={17} strokeWidth={2.2} aria-hidden="true" />} />
      <Card label="Successful" display={successValue} loading={loading} tone="green" delay={80} reducedMotion={reducedMotion}
        icon={<Check size={17} strokeWidth={2.4} aria-hidden="true" />} />
      <Card label="Failed" display={failedValue} loading={loading} tone="red" delay={160} reducedMotion={reducedMotion}
        icon={<X size={17} strokeWidth={2.4} aria-hidden="true" />} />
    </div>
  );
}
