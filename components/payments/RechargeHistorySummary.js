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

function Card({ label, display, loading, tone, icon: Icon, iconBg, animate, className = "" }) {
  const valueText = String(display ?? "");
  return (
    <div className={`min-w-0 h-full rounded-2xl border border-[#dceef2] bg-white/95 p-4 shadow-sm backdrop-blur flex flex-col list-none ${className}`}>
      <div className="flex items-center gap-3 min-w-0">
        <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full ${iconBg}`} style={animate ? { animation: "rhIconPop .45s cubic-bezier(.2,.8,.2,1) both" } : undefined}>
          <Icon size={16} aria-hidden="true" />
        </span>
        <p className="min-w-0 text-[13px] sm:text-[14px] font-semibold text-slate-500 leading-5 whitespace-nowrap [word-break:normal] [overflow-wrap:normal] [hyphens:none]">{label}</p>
      </div>
      {loading ? (
        <div className="mt-3 h-8 w-full max-w-[110px] animate-pulse rounded-lg bg-[#e8f3f7]" />
      ) : (
        <p className={`mt-auto pt-3 font-bold leading-none tracking-tight ${tone}`} title={valueText} style={{ fontSize: "clamp(20px, 2.8vw, 32px)" }}>
          <span className="block whitespace-nowrap">{valueText}</span>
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
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-[1.4fr_1fr_1fr]">
      <style>{`@keyframes rhIconPop{0%{opacity:0;transform:scale(.5)}70%{transform:scale(1.12)}100%{opacity:1;transform:scale(1)}}`}</style>
      <Card className="col-span-2 sm:col-span-1" label="Total amount" display={amountValue} loading={loading} tone="text-[#026381]" icon={IndianRupee} iconBg="bg-[#e8f6fa] text-[#026381]" animate={animate} />
      <Card label="Successful" display={successValue} loading={loading} tone="text-emerald-700" icon={CheckCircle2} iconBg="bg-emerald-50 text-emerald-600" animate={animate} />
      <Card label="Failed" display={failedValue} loading={loading} tone="text-red-600" icon={XCircle} iconBg="bg-red-50 text-red-500" animate={animate} />
    </div>
  );
}
