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

function Card({ label, value, display, loading, tone, icon: Icon, iconBg, animate }) {
  return (
    <div className="rounded-2xl border border-[#dceef2] bg-white/90 p-4 shadow-sm backdrop-blur">
      <div className="flex items-center gap-2.5">
        <span className={`grid h-8 w-8 place-items-center rounded-full ${iconBg} ${animate ? "rh-icon-pop" : ""}`} style={animate ? { animation: "rhIconPop .45s cubic-bezier(.2,.8,.2,1) both" } : undefined}>
          <Icon size={15} aria-hidden="true" />
        </span>
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">{label}</p>
      </div>
      {loading ? <div className="mt-3 h-8 w-28 animate-pulse rounded-lg bg-[#e8f3f7]" /> : <p className={`mt-2 text-2xl font-extrabold ${tone}`}>{display ?? value}</p>}
    </div>
  );
}

export default function RechargeHistorySummary({ summary, loading, reducedMotion = false }) {
  const active = !loading && !reducedMotion;
  const amount = useCountUp(summary?.totalSuccessfulAmount ?? 0, active);
  const success = useCountUp(summary?.successCount ?? 0, active);
  const failed = useCountUp(summary?.failedCount ?? 0, active);
  const animate = !loading;
  return (
    <div className="grid gap-3 sm:grid-cols-3">
      <style>{`@keyframes rhIconPop{0%{opacity:0;transform:scale(.5)}70%{transform:scale(1.12)}100%{opacity:1;transform:scale(1)}}`}</style>
      <Card label="Total recharge amount" value={formatCountINR(summary?.totalSuccessfulAmount ?? 0)} display={formatCountINR(active ? amount : (summary?.totalSuccessfulAmount ?? 0))} loading={loading} tone="text-[#026381]" icon={IndianRupee} iconBg="bg-[#e8f6fa] text-[#026381]" animate={animate} />
      <Card label="Successful" value={summary?.successCount ?? 0} display={active ? success : (summary?.successCount ?? 0)} loading={loading} tone="text-emerald-700" icon={CheckCircle2} iconBg="bg-emerald-50 text-emerald-600" animate={animate} />
      <Card label="Failed" value={summary?.failedCount ?? 0} display={active ? failed : (summary?.failedCount ?? 0)} loading={loading} tone="text-red-600" icon={XCircle} iconBg="bg-red-50 text-red-500" animate={animate} />
    </div>
  );
}
