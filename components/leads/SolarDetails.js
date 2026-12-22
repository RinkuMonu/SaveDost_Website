"use client";

import { Input } from "../ui";
import { Select } from "../ui/Select";

export function SolarDetails({ form, handleInput, fieldErrors = {} }) {
  const billErr = String(form.monthlyBill || "").trim().length === 0 ? "Monthly electricity bill is required." : null;
  const areaErr = String(form.roofArea || form.systemSize || "").trim().length === 0 ? "Roof area or system size is required." : null;
  const ownershipErr = String(form.propertyType || "").trim().length === 0 ? "Please select property type." : null;
  const visitErr = String(form.preferredCallbackTime || "").trim().length === 0 ? "Please select a visit time." : null;

  return (
    <div className="space-y-4">
      <Select id="solar-property" label="Property type" value={form.propertyType || ""} onChange={(v) => handleInput("propertyType", v || "")} options={["Home rooftop", "Society", "Commercial"].map((t) => ({ value: t, label: t }))} placeholder="Select property type" error={ownershipErr || fieldErrors.propertyType} required />
      <Input id="solar-bill" label="Monthly electricity bill (₹)" type="number" value={form.monthlyBill} onChange={(e) => handleInput("monthlyBill", e.target.value)} error={billErr || fieldErrors.monthlyBill} required placeholder="e.g. 2500" />
      <div className="flex items-start gap-2">
        <input id="solar-area-type" type="radio" checked={form.areaType === "area"} onChange={() => handleInput("areaType", "area")} className="mt-0.5 rounded text-[#0C3D4C] focus:ring-[#0C3D4C]" />
        <label htmlFor="solar-area-type" className="text-sm text-slate-600 leading-relaxed cursor-pointer">Roof area in sq ft</label>
        <input id="solar-kw-type" type="radio" checked={form.areaType === "kw"} onChange={() => handleInput("areaType", "kw")} className="mt-0.5 rounded text-[#0C3D4C] focus:ring-[#0C3D4C]" />
        <label htmlFor="solar-kw-type" className="text-sm text-slate-600 leading-relaxed cursor-pointer">Desired system size in kW</label>
      </div>
      <Input id="solar-area" label={form.areaType === "kw" ? "Desired system size (kW)" : "Approximate roof area (sq ft)"} type="number" value={form.areaType === "kw" ? form.systemSize : form.roofArea} onChange={(e) => handleInput(form.areaType === "kw" ? "systemSize" : "roofArea", e.target.value)} error={areaErr || fieldErrors.roofArea || fieldErrors.systemSize} required placeholder={form.areaType === "kw" ? "e.g. 5" : "e.g. 300"} />
      <Select id="solar-visit" label="Best time for a site visit" value={form.preferredCallbackTime || ""} onChange={(v) => handleInput("preferredCallbackTime", v || "")} options={["Morning (9am-12pm)", "Afternoon (12pm-4pm)", "Evening (4pm-8pm)"].map((t) => ({ value: t, label: t }))} placeholder="Select visit time" error={visitErr || fieldErrors.preferredCallbackTime} required />
      <Input id="solar-notes" label="Additional notes (optional)" value={form.notes} onChange={(e) => handleInput("notes", e.target.value)} error={fieldErrors.notes} placeholder="Any access instructions or preferences…" />
    </div>
  );
}

export default SolarDetails;
