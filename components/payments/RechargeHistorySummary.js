"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, IndianRupee, XCircle } from "lucide-react";

function useCountUp(target, active, duration = 800) {
  const [value, setValue] = useState(0);
  const raf = useRef(0);
  useEffect(() => {
    const end = Number(target || 0);
    if (!active) { setValue(end); return; }
    const start = performance.now();
    const from = 0;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(Math.round(from + (end - from) * eased));
      if (t < 1) raf.current = requestAnimationFrame(tick);
    };
    setValue(0);
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [target, active, duration]);
  return value;
}

function formatCountINR(n) {
  const num = Number(n || 0);
  return "\u20B9" + num.toLocaleString("en-IN");
}

function amountSizeClass(text) {
  const len = String(text || "").length;
  if (len > 11) return "text-[18px] leading-6 sm:text-[22px]";
  if (len > 8) return "text-[20px] leading-6 sm:text-[24px]";
  return "text-[22px] leading-7 sm:text-[26px]";
}

function Card({ label, display, loading, tone, icon: Icon, iconBg, animate, className = "" }) {
  const valueText = String(display ?? "");
  return (
    <div className={`min-w-0 h-full rounded-2xl border border-[#dceef2] bg-white/95 p-3 sm:p-4 shadow-sm backdrop-blur flex flex-col ${className}`}>
      <div className="flex items-start gap-2 sm:gap-2.5 min-w-0">
        <span className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full ${iconBg}`} style={animate ? { animation: "rhIconPop .45s cubic-bezier(.2,.8,.2,1) both" } : undefined}>
          <Icon size={15} aria-hidden="true" />
        </span>
        <p className="min-w-0 flex-1 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.02em] text-slate-500 leading-4 break-words">{label}</p>
      </div>
      {loading ? (
        <div className="mt-3 h-7 w-full max-w-[96px] animate-pulse rounded-lg bg-[#e8f3f7]" />
      ) : (
        <p className={`mt-auto pt-3 font-extrabold tracking-tight ${tone} ${amountSizeClass(valueText)}`} title={valueText}>
          <span className="block break-words [overflow-wrap:anywhere]">{valueText}</span>
        </p>
      )}
    </div>
  );
}

export default function RechargeHistorySummary({ summary, loading, reducedMotion = false }) {
  const active = !loading && !reducedMotion;
  const amount = useCountUp(summary?.totalSuccessfulAmount ?? 0, active);
  const success = useCountUp(summary?.successCount ?? 0, active);
  const failed = useCountUp(summary?.failedCount ?? 0, active);
  const animate = !loading && !reducedMotion;
  const amountValue = formatCountINR(active ? amount : (summary?.totalSuccessfulAmount ?? 0));
  const successValue = active ? success : (summary?.successCount ?? 0);
  const failedValue = active ? failed : (summary?.failedCount ?? 0);
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      <style>{`@keyframes rhIconPop{0%{opacity:0;transform:scale(.5)}70%{transform:scale(1.12)}100%{opacity:1;transform:scale(1)}}`}</style>
      <Card className="col-span-2 sm:col-span-1" label="Total amount" display={amountValue} loading={loading} tone="text-[#026381]" icon={IndianRupee} iconBg="bg-[#e8f6fa] text-[#026381]" animate={animate} />
      <Card label="Successful" display={successValue} loading={loading} tone="text-emerald-700" icon={CheckCircle2} iconBg="bg-emerald-50 text-emerald-600" animate={animate} />
      <Card label="Failed" display={failedValue} loading={loading} tone="text-red-600" icon={XCircle} iconBg="bg-red-50 text-red-500" animate={animate} />
    </div>
  );
}
