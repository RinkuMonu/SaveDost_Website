"use client";

import { Card } from "../ui";
import { formatINR, toArray } from "./leadConstants";

export function PlansList({ selectedSubType, plans, selectedPlan, handleSelectPlan }) {
  const items = toArray(plans);
  if (items.length === 0) {
    return (
      <div className="mt-6 rounded-xl border border-[#E2E8F0] bg-[#f8fafc] p-4 text-center">
        <p className="text-xs text-slate-600">Plans will be shared by our team on call.</p>
      </div>
    );
  }
  return (
    <div className="mt-6">
      <h3 className="text-sm font-bold text-[#0C3D4C] uppercase tracking-wider mb-3">Choose a plan</h3>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((plan) => {
          const id = plan.id || plan.name || plan.speed;
          const selected = selectedPlan && (selectedPlan.id || selectedPlan.name) === id;
          return (
            <Card
              key={id}
              className={`rounded-xl border p-4 transition-colors hover:border-[#0C3D4C] ${selected ? "border-[#0C3D4C] bg-[#f0fafb]" : "border-transparent"}`}
            >
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-sm font-semibold text-[#0C3D4C]">{plan.name || plan.speed || "Plan"}</h4>
                <span className="text-sm font-bold text-[#0C3D4C]">{plan.price ? formatINR(plan.price) : "—"}</span>
              </div>
              {plan.speed && <p className="text-xs text-slate-600 mb-1">{plan.speed}</p>}
              {plan.validity && <p className="text-xs text-slate-600 mb-1">{plan.validity}</p>}
              {toArray(plan.benefits).length > 0 && (
                <ul className="text-xs text-slate-500 list-disc list-inside space-y-0.5 mb-3">
                  {toArray(plan.benefits).map((b, j) => (
                    <li key={j}>{typeof b === "string" ? b : (b && b.title) || ""}</li>
                  ))}
                </ul>
              )}
              <button
                type="button"
                onClick={() => handleSelectPlan(plan)}
                className={`w-full rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${selected ? "bg-[#0C3D4C] text-white border-[#0C3D4C] hover:bg-[#0A3044]" : "border-[#CBD5E1] text-[#0C3D4C] hover:bg-[#F8FAFC]"}`}
              >
                {selected ? "Selected" : "Select"}
              </button>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

export default PlansList;
