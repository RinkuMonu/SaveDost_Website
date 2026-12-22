"use client";

import { Input } from "../ui";
import { Select } from "../ui/Select";

export function WifiDetails({ form, handleInput, fieldErrors = {} }) {
  const callbackErr = String(form.preferredCallbackTime || "").trim().length === 0 ? "Please select a callback time." : null;
  return (
    <div className="space-y-4">
      <Input id="wifi-install-time" label="Preferred installation time" value={form.installationTime} onChange={(e) => handleInput("installationTime", e.target.value)} error={fieldErrors.installationTime} required placeholder="e.g. tomorrow morning" />
      <Select id="wifi-callback" label="Preferred callback time" value={form.preferredCallbackTime || ""} onChange={(v) => handleInput("preferredCallbackTime", v || "")} options={["Morning (9am-12pm)", "Afternoon (12pm-4pm)", "Evening (4pm-8pm)"].map((t) => ({ value: t, label: t }))} placeholder="Select callback time" error={callbackErr || fieldErrors.preferredCallbackTime} required />
      <div className="flex items-start gap-2">
        <input id="wifi-router" type="checkbox" checked={!!form.alreadyHaveRouter} onChange={(e) => handleInput("alreadyHaveRouter", e.target.checked)} className="mt-0.5 rounded text-[#0C3D4C] focus:ring-[#0C3D4C]" />
        <label htmlFor="wifi-router" className="text-sm text-slate-600 leading-relaxed">
          I already have a compatible Wi-Fi router (no new hardware needed).
        </label>
      </div>
      <Input id="wifi-notes" label="Additional notes (optional)" value={form.notes} onChange={(e) => handleInput("notes", e.target.value)} error={fieldErrors.notes} placeholder="Any access instructions or preferences…" />
    </div>
  );
}

export default WifiDetails;
