"use client";

import { ChevronRight } from "lucide-react";
import { toArray } from "./leadConstants";

const DEFAULT_STEPS = ["Apply", "We verify", "Partner contacts you", "Done"];

export function HowItWorks({ steps = DEFAULT_STEPS }) {
  const items = toArray(steps);
  return (
    <div className="mt-6">
      <h3 className="text-sm font-bold text-[#0C3D4C] uppercase tracking-wider mb-3">How it works</h3>
      <div className="flex flex-wrap gap-2">
        {items.map((stepText, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold ${i === 0 ? "bg-[#0C3D4C] text-white" : "bg-[#f0fafb] text-[#0C3D4C]"}`}>
              {i + 1}
            </div>
            <span className="text-sm text-slate-600">{stepText}</span>
            {i < items.length - 1 && <ChevronRight size={14} className="text-[#0C3D4C]" />}
          </div>
        ))}
      </div>
    </div>
  );
}

export default HowItWorks;
