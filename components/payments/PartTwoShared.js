"use client";

import { AlertTriangle, ShieldCheck } from "lucide-react";

export function FeaturePage({ title, description, children }) {
  return (
    <div className="featurePage min-h-[65vh] bg-[#f4fafb] px-4 py-8 sm:px-6 sm:py-10">
      <div className="mx-auto max-w-7xl">
        <header className="mb-6">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#0284a8]">
            Payment services
          </p>
          <h1 className="mt-2 text-2xl font-extrabold text-[#0C3D4C] sm:text-3xl">{title}</h1>
          {description ? <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">{description}</p> : null}
        </header>
        <div className="space-y-5">{children}</div>
      </div>
    </div>
  );
}

export function ServiceModeNotice({ mode, active, unavailableMessage }) {
  if (!mode) return null;
  const unavailable = active === false || Boolean(unavailableMessage);
  return (
    <div
      role={unavailable ? "alert" : "status"}
      className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
        unavailable
          ? "border-amber-200 bg-amber-50 text-amber-900"
          : mode === "mock"
            ? "border-sky-200 bg-sky-50 text-sky-900"
            : "border-emerald-200 bg-emerald-50 text-emerald-900"
      }`}
    >
      {unavailable ? <AlertTriangle size={18} className="mt-0.5 shrink-0" /> : <ShieldCheck size={18} className="mt-0.5 shrink-0" />}
      <div>
        <p className="font-bold">
          {unavailable
            ? "Service currently unavailable"
            : mode === "mock"
              ? "Simulation mode"
              : "Live service"}
        </p>
        <p className="mt-1 leading-5">
          {unavailableMessage
            || (active === false
              ? "This service is temporarily disabled."
              : mode === "mock"
                ? "Actions on this screen are simulations and do not send money."
                : "Requests are processed by the configured live service. Review every detail before confirming.")}
        </p>
      </div>
    </div>
  );
}

export function Tabs({ items, value, onChange }) {
  return (
    <div className="flex gap-2 overflow-x-auto border-b border-[#d9edf2]" role="tablist">
      {items.map((item) => (
        <button
          key={item.value}
          type="button"
          role="tab"
          aria-selected={value === item.value}
          onClick={() => onChange(item.value)}
          className={`min-h-11 shrink-0 border-b-2 px-3 text-sm font-bold transition ${
            value === item.value
              ? "border-[#00a8e8] text-[#026381]"
              : "border-transparent text-slate-500 hover:text-[#026381]"
          }`}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

export function Card({ title, description, action, children, className = "" }) {
  return (
    <section className={`rounded-2xl border border-[#d9edf2] bg-white p-4 shadow-sm sm:p-6 ${className}`}>
      {title || description || action ? (
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            {title ? <h2 className="text-lg font-extrabold text-[#0C3D4C]">{title}</h2> : null}
            {description ? <p className="mt-1 text-sm leading-5 text-slate-600">{description}</p> : null}
          </div>
          {action}
        </div>
      ) : null}
      {children}
    </section>
  );
}

export function Field({ label, children, hint, className = "" }) {
  return (
    <label className={`block text-sm font-semibold text-[#24444f] ${className}`}>
      <span>{label}</span>
      {children}
      {hint ? <span className="mt-1 block text-xs font-normal text-slate-500">{hint}</span> : null}
    </label>
  );
}

export const inputClass =
  "mt-1.5 min-h-11 w-full rounded-xl border border-[#cfe5eb] bg-white px-3 py-2 text-sm text-[#0C3D4C] outline-none transition placeholder:text-slate-400 focus:border-[#00a8e8] focus:ring-2 focus:ring-[#00a8e8]/15 disabled:bg-slate-100";

export const buttonClass =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00a8e8] to-[#026381] px-4 py-2 text-sm font-bold text-white transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-55";

export const secondaryButtonClass =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#cfe5eb] bg-white px-4 py-2 text-sm font-bold text-[#026381] transition hover:bg-[#f3f9fa] disabled:cursor-not-allowed disabled:opacity-55";

export function StatusBadge({ status }) {
  const normalized = String(status || "pending").toLowerCase();
  const tone = ["success", "paid", "completed", "verified", "confirmed"].includes(normalized)
    ? "bg-emerald-100 text-emerald-800"
    : ["failed", "expired", "refunded", "cancelled"].includes(normalized)
      ? "bg-rose-100 text-rose-800"
      : "bg-amber-100 text-amber-900";
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-bold capitalize ${tone}`}>{normalized.replace(/_/g, " ")}</span>;
}

export function maskValue(value, visible = 4) {
  const text = String(value || "").replace(/\s/g, "");
  if (!text) return "—";
  return `${"•".repeat(Math.max(4, text.length - visible))}${text.slice(-visible)}`;
}

export function rowsInRange(rows, duration, dateField = "createdAt") {
  if (!duration || duration === "all") return rows;
  const days = Number(duration);
  if (!Number.isFinite(days)) return rows;
  const since = Date.now() - days * 86400000;
  return rows.filter((row) => {
    const date = new Date(row[dateField]).getTime();
    return Number.isFinite(date) && date >= since;
  });
}
