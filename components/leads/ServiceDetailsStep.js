"use client";

import { Input } from "../ui";
import { Select } from "../ui";
import { formatINR } from "./leadConstants";

export function ServiceDetailsStep({ productType, planRequired, plans, selectedPlan, handleSelectPlan, form, handleInput }) {
  return (
    <div className="space-y-4">
      {planRequired && (
        <div className="space-y-2">
          <h4 className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider">Select plan</h4>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {plans.map((plan) => {
              const isSelected = selectedPlan && (selectedPlan.id || selectedPlan.name) === (plan.id || plan.name);
              return (
                <button
                  key={plan.id || plan.name}
                  type="button"
                  onClick={() => handleSelectPlan(plan)}
                  className={`cursor-pointer rounded-xl border p-3 transition-colors hover:border-[#0C3D4C] ${isSelected ? "border-[#0C3D4C] bg-[#f0fafb]" : "border-transparent"}`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-semibold text-[#173558]">{plan.name}</span>
                    <span className="text-xs font-bold text-[#0C3D4C]">{formatINR(plan.price || 0)}</span>
                  </div>
                  <p className="text-[10px] text-slate-600">{plan.description || ""}</p>
                </button>
              );
            })}
          </div>
        </div>
      )}
      {productType === "solar" && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-[#374151]">Property type <span className="text-[#EF4444] ml-0.5">*</span></label>
            <Select id="lead-property-type" value={form.propertyType} onChange={(v) => handleInput("propertyType", typeof v === "string" ? v : v?.value || "")} options={[{ value: "owned", label: "Owned" }, { value: "rented", label: "Rented" }]} />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-[#374151]">Monthly electricity bill (\u20B9)</label>
            <Input type="number" value={form.monthlyBill} onChange={(e) => handleInput("monthlyBill", e.target.value)} placeholder="0" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-[#374151]">Roof area (sq ft)</label>
            <Input type="number" value={form.roofArea} onChange={(e) => handleInput("roofArea", e.target.value)} placeholder="0" />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-semibold text-[#374151]">System size (kW)</label>
            <Input type="number" step="0.1" value={form.systemSize} onChange={(e) => handleInput("systemSize", e.target.value)} placeholder="0" />
          </div>
        </div>
      )}
      {productType === "banking" && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <label className="text-sm font-semibold text-[#374151]">City <span className="text-[#EF4444] ml-0.5">*</span></label>
            <Input value={form.city} onChange={(e) => handleInput("city", e.target.value)} placeholder="City" />
          </div>
          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <label className="text-sm font-semibold text-[#374151]">Preference <span className="text-[#EF4444] ml-0.5">*</span></label>
            <Select id="lead-preference" value={form.preference} onChange={(v) => handleInput("preference", typeof v === "string" ? v : v?.value || "")} options={[{ value: "savings", label: "Savings account" }, { value: "demat", label: "Demat account" }, { value: "fd", label: "Fixed deposit" }]} />
          </div>
        </div>
      )}
      {productType === "payment" && (
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <label className="text-sm font-semibold text-[#374151]">Business name <span className="text-[#EF4444] ml-0.5">*</span></label>
            <Input value={form.businessName} onChange={(e) => handleInput("businessName", e.target.value)} placeholder="Business name" />
          </div>
          <div className="flex flex-col gap-1.5 sm:col-span-2">
            <label className="text-sm font-semibold text-[#374151]">Expected monthly volume (\u20B9) <span className="text-[#EF4444] ml-0.5">*</span></label>
            <Input type="number" value={form.monthlyVolume} onChange={(e) => handleInput("monthlyVolume", e.target.value)} placeholder="0" />
          </div>
        </div>
      )}
      {productType === "wifi" && (
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-[#374151]">Preferred installation time <span className="text-[#EF4444] ml-0.5">*</span></label>
          <Select id="lead-installation-time" value={form.installationTime} onChange={(v) => handleInput("installationTime", typeof v === "string" ? v : v?.value || "")} options={[{ value: "morning", label: "Morning (9am-12pm)" }, { value: "afternoon", label: "Afternoon (12pm-5pm)" }, { value: "evening", label: "Evening (5pm-8pm)" }]} />
        </div>
      )}
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-semibold text-[#374151]">Notes (optional)</label>
        <Input value={form.notes} onChange={(e) => handleInput("notes", e.target.value)} placeholder="Any special instructions" />
      </div>
    </div>
  );
}
