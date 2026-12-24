"use client";
import { useState } from "react";

export default function AepsTabs({ tabs }) {
  const [active, setActive] = useState(tabs[0].key);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-3 border border-[#d7e9ed] rounded-xl bg-white p-1 shadow-sm">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActive(tab.key)}
            role="tab"
            aria-selected={active === tab.key}
            className={`flex-1 rounded-lg px-4 py-2.5 text-sm font-bold transition ${
              active === tab.key
                ? "bg-[#026381] text-white shadow-sm"
                : "text-slate-600 hover:bg-[#f3f9fb]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div
        className={`grid gap-4 md:grid-cols-2 ${active === "business" ? "" : "hidden"}`}
        data-reveal
      >
        <div className="rounded-xl border border-[#dcebed] bg-[#f7fbfc] p-6">
          <p className="text-sm font-bold text-[#0C3D4C]">{tabs[0].label}</p>
        </div>
        <div className="hidden" />
      </div>
      <div className={`grid gap-4 md:grid-cols-2 ${active === "user" ? "" : "hidden"}`} data-reveal>
        <div className="hidden" />
        <div className="rounded-xl border border-[#dcebed] bg-[#f7fbfc] p-6">
          <p className="text-sm font-bold text-[#0C3D4C]">{tabs[1].label}</p>
        </div>
      </div>
    </div>
  );
}
