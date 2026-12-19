"use client";

import { CreditCard } from "lucide-react";
import { Card } from "../ui";
import { formatINR, toArray } from "./leadConstants";

export function PlansList({ selectedSubType, plans, selectedPlan, handleSelectPlan }) {
  const items = toArray(plans);
  if (items.length === 0) {
    return (
      <section className="mt-8 bg-[#F8FAFC] rounded-3xl border border-[#E2E8F0] shadow-sm">
        <div className="px-6 sm:px-8 py-8 text-center">
          <div className="w-12 h-12 rounded-xl bg-[#026381]/10 flex items-center justify-center mx-auto mb-4">
            <CreditCard size={24} className="text-[#026381]" />
          </div>
          <h3 className="text-lg font-bold text-[#173558] mb-2">Plans shared on call</h3>
          <p className="text-slate-600 text-sm leading-relaxed max-w-md mx-auto">
            Our partner will share plans and prices when they call you. You can still apply now.
          </p>
        </div>
      </section>
    );
  }
  return (
    <section className="mt-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold text-[#0C3D4C] uppercase tracking-wider">Choose a plan</h3>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((plan) => {
          const id = plan.id || plan.name || plan.speed;
          const selected = selectedPlan && (selectedPlan.id || selectedPlan.name) === id;
          return (
            <Card
              key={id}
              className={`rounded-xl border p-4 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${selected ? "border-[#0C3D4C] bg-[#EFF7F8]" : "border-transparent bg-white hover:border-[#CBD5E1]"}`}
            >
              <div className="flex justify-between items-start mb-2">
                <h4 className="text-sm font-semibold text-[#173558]">{plan.name || plan.speed || "Plan"}</h4>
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
    </section>
  );
}

export default PlansList;
