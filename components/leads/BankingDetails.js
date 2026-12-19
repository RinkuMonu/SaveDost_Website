"use client";

import { Input } from "../ui";
import { Select } from "../ui/Select";

export function BankingDetails({ form, handleInput, fieldErrors = {} }) {
  const serviceErr = String(form.serviceType || "").trim().length === 0 ? "Please select a service type." : null;
  const cityErr = String(form.city || "").trim().length === 0 ? "City is required." : null;
  const depositErr = form.serviceType === "Fixed deposit" && !form.depositRange ? "Please select a deposit range." : null;
  const callErr = String(form.preferredCallbackTime || "").trim().length === 0 ? "Please select a call time." : null;

  return (
    <div className="space-y-4">
      <Select id="bank-service" label="Service type" value={form.serviceType || ""} onChange={(v) => handleInput("serviceType", v || "")} options={["Savings account", "Demat account", "Fixed deposit"].map((t) => ({ value: t, label: t }))} placeholder="Select service type" error={serviceErr || fieldErrors.serviceType} required />
      <Input id="bank-city" label="City" value={form.city} onChange={(e) => handleInput("city", e.target.value)} error={cityErr || fieldErrors.city} required placeholder="e.g. Mumbai" />
      <Input id="bank-preferred" label="Preferred bank (optional)" value={form.preferredBank || ""} onChange={(e) => handleInput("preferredBank", e.target.value)} error={fieldErrors.preferredBank} placeholder="e.g. HDFC Bank" />
      {form.serviceType === "Fixed deposit" && (
        <Select id="bank-deposit" label="Expected deposit amount" value={form.depositRange || ""} onChange={(v) => handleInput("depositRange", v || "")} options={["Under 1 lakh", "1 to 5 lakh", "Above 5 lakh"].map((t) => ({ value: t, label: t }))} placeholder="Select range" error={depositErr || fieldErrors.depositRange} required />
      )}
      <Select id="bank-call" label="Best time to call" value={form.preferredCallbackTime || ""} onChange={(v) => handleInput("preferredCallbackTime", v || "")} options={["Morning (9am-12pm)", "Afternoon (12pm-4pm)", "Evening (4pm-8pm)"].map((t) => ({ value: t, label: t }))} placeholder="Select call time" error={callErr || fieldErrors.preferredCallbackTime} required />
      <Input id="bank-notes" label="Additional notes (optional)" value={form.notes} onChange={(e) => handleInput("notes", e.target.value)} error={fieldErrors.notes} placeholder="Any additional detailsGǪ" />
      <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3 mt-2">
        <p className="text-sm text-slate-600">We do not collect Aadhaar, PAN or bank details here. Our partner will ask for them securely.</p>
      </div>
    </div>
  );
}

export default BankingDetails;
