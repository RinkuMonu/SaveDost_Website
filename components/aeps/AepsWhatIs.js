"use client";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export default function AepsWhatIs({ section }) {
  const [active, setActive] = useState("business");

  const isBusiness = active === "business";
  const points = isBusiness ? section.businessPoints : section.userPoints;
  const valueCard = isBusiness ? (
    <div
      className={`rounded-xl border p-6 shadow-sm transition-all duration-300 data-reveal ${
        isBusiness ? "border-[#0289ad] bg-[#f0fafb]" : "border-[#cfe5eb] bg-white opacity-60"
      }`}
    >
      <p className="text-sm font-bold text-[#026381] mb-2">{section.tabs[0].label}</p>
      <p className="text-sm leading-6 text-slate-600">{section.businessValue}</p>
    </div>
  ) : (
    <div
      className={`rounded-xl border p-6 shadow-sm transition-all duration-300 data-reveal ${
        !isBusiness ? "border-[#0289ad] bg-[#f0fafb]" : "border-[#cfe5eb] bg-white opacity-60"
      }`}
    >
      <p className="text-sm font-bold text-[#026381] mb-2">{section.tabs[1].label}</p>
      <p className="text-sm leading-6 text-slate-600">{section.userValue}</p>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <p className="text-xs font-extrabold uppercase tracking-[.18em] text-[#0289ad]">
          {section.eyebrow}
        </p>
        <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#0C3D4C] sm:text-3xl">
          {section.heading}
        </h2>
        <div className="flex gap-3 border border-[#d7e9ed] rounded-xl bg-white p-1 shadow-sm">
          {section.tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActive(tab.key)}
              role="tab"
              aria-selected={active === tab.key}
              className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-bold transition-all duration-300 ${
                active === tab.key
                  ? "bg-[#026381] text-white shadow-sm"
                  : "text-slate-600 hover:bg-[#f3f9fb]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-[#dcebed] bg-[#f7fbfc] p-6 data-reveal">
        <p className="text-xs font-black uppercase tracking-wider text-[#026381] mb-3">
          {isBusiness ? "Business advantages" : "User benefits"}
        </p>
        <ul className="space-y-3">
          {points.map((point, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <CheckCircle2
                size={16}
                className="mt-0.5 shrink-0 text-[#0289ad] flex-shrink-0"
                aria-hidden="true"
              />
              <p className="text-sm leading-6 text-slate-600">{point}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 data-stagger">{valueCard}</div>
    </div>
  );
}
