"use client";

import { Input } from "../ui";
import { AlertTriangle, Package } from "lucide-react";

export function parcelValidation(values, declarationAccepted) {
  const errors = {};
  const weight = Number(values.weightKg);
  if (!values.weightKg || !Number.isFinite(weight) || weight <= 0) errors.weightKg = "Enter a valid weight greater than 0.";
  const length = Number(values.length);
  if (!values.length || !Number.isFinite(length) || length <= 0) errors.length = "Enter a valid length greater than 0.";
  const breadth = Number(values.breadth);
  if (!values.breadth || !Number.isFinite(breadth) || breadth <= 0) errors.breadth = "Enter a valid breadth greater than 0.";
  const height = Number(values.height);
  if (!values.height || !Number.isFinite(height) || height <= 0) errors.height = "Enter a valid height greater than 0.";
  if (!String(values.contents || "").trim()) errors.contents = "Please describe the parcel contents.";
  const declaredValue = Number(values.declaredValue);
  if (!values.declaredValue || !Number.isFinite(declaredValue) || declaredValue < 0) errors.declaredValue = "Enter a valid declared value.";
  if (!declarationAccepted) errors.declaration = "You must accept the prohibited-items declaration.";
  return errors;
}

export default function ParcelStep({ parcel, errors, onChange, declarationAccepted, onToggleDeclaration }) {
  const weightKg = Number(parcel.weightKg || 0);
  const length = Number(parcel.length || 0);
  const breadth = Number(parcel.breadth || 0);
  const height = Number(parcel.height || 0);
  const volumetric = Number.isFinite(weightKg) && Number.isFinite(length) && Number.isFinite(breadth) && Number.isFinite(height) && length > 0 && breadth > 0 && height > 0 ? (length * breadth * height) / 5000 : null;
  const billableHint = volumetric != null && weightKg > 0 ? Math.max(weightKg, volumetric) : null;

  const validate = () => {
    const next = parcelValidation(parcel, declarationAccepted);
    setLocalErrors(next);
    return Object.keys(next).length === 0;
  };

  return (
    <Card className="flex min-w-0 flex-col gap-5">
      <div className="flex items-center gap-2">
        <Package className="shrink-0 text-[#0C3D4C]" size={20} />
        <h3 className="font-semibold text-[#0C3D4C]">Parcel details</h3>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-[#374151]">Weight (kg) <span className="text-[#EF4444] ml-0.5">*</span></label>
          <Input id="courier-parcel-weight" type="number" step="0.01" min="0" value={parcel.weightKg || ""} onChange={(e) => onChange({ weightKg: e.target.value })} error={errors.weightKg} inputMode="decimal" />
          {errors.weightKg && <p className="text-xs text-[#EF4444] font-medium">{errors.weightKg}</p>}
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-[#374151]">Length (cm) <span className="text-[#EF4444] ml-0.5">*</span></label>
          <Input id="courier-parcel-length" type="number" step="0.1" min="0" value={parcel.length || ""} onChange={(e) => onChange({ length: e.target.value })} error={errors.length} inputMode="decimal" />
          {errors.length && <p className="text-xs text-[#EF4444] font-medium">{errors.length}</p>}
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-[#374151]">Breadth (cm) <span className="text-[#EF4444] ml-0.5">*</span></label>
          <Input id="courier-parcel-breadth" type="number" step="0.1" min="0" value={parcel.breadth || ""} onChange={(e) => onChange({ breadth: e.target.value })} error={errors.breadth} inputMode="decimal" />
          {errors.breadth && <p className="text-xs text-[#EF4444] font-medium">{errors.breadth}</p>}
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-[#374151]">Height (cm) <span className="text-[#EF4444] ml-0.5">*</span></label>
          <Input id="courier-parcel-height" type="number" step="0.1" min="0" value={parcel.height || ""} onChange={(e) => onChange({ height: e.target.value })} error={errors.height} inputMode="decimal" />
          {errors.height && <p className="text-xs text-[#EF4444] font-medium">{errors.height}</p>}
        </div>
        <div className="flex flex-col gap-1.5 lg:col-span-2">
          <label className="text-sm font-semibold text-[#374151]">Contents <span className="text-[#EF4444] ml-0.5">*</span></label>
          <Input id="courier-parcel-contents" value={parcel.contents || ""} onChange={(e) => onChange({ contents: e.target.value })} error={errors.contents} placeholder="e.g. Books, clothes, documents" autoComplete="off" />
          {errors.contents && <p className="text-xs text-[#EF4444] font-medium">{errors.contents}</p>}
        </div>
        <div className="flex flex-col gap-1.5 lg:col-span-2">
          <label className="text-sm font-semibold text-[#374151]">Declared value (\u20B9) <span className="text-[#EF4444] ml-0.5">*</span></label>
          <Input id="courier-parcel-value" type="number" step="1" min="0" value={parcel.declaredValue || ""} onChange={(e) => onChange({ declaredValue: e.target.value })} error={errors.declaredValue} inputMode="decimal" />
          {errors.declaredValue && <p className="text-xs text-[#EF4444] font-medium">{errors.declaredValue}</p>}
        </div>
      </div>
      {volumetric != null && (
        <div className="rounded-xl border border-[#E2E8F0] bg-[#f8fafc] p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="shrink-0 mt-1 text-[#0C3D4C]" size={18} />
            <div className="flex-1">
              <p className="text-sm font-semibold text-[#173558]">Volumetric weight hint</p>
              <p className="mt-1 text-sm text-[#6B7280]">Volumetric weight = (Length \u00D7 Breadth \u00D7 Height) \u00F7 5000 = <b>{volumetric.toFixed(2)} kg</b>. Couriers charge on the higher of actual or volumetric weight. Estimated billable weight: <b>{billableHint ? billableHint.toFixed(2) : "—"} kg</b>.</p>
            </div>
          </div>
        </div>
      )}
      <div className="rounded-xl border border-[#E2E8F0] bg-[#f8fafc] p-4">
        <div className="flex items-start gap-3">
          <div className="shrink-0 mt-1.5"><input type="checkbox" checked={declarationAccepted} onChange={onToggleDeclaration} className="native-choice" /></div>
          <div className="flex-1">
            <label className="cursor-pointer text-sm font-semibold text-[#173558] leading-relaxed">I confirm this parcel does not contain prohibited items (cash, jewellery, hazardous or illegal goods, firearms, perishables, or restricted items). <span className="text-[#EF4444]">*</span></label>
            <p className="mt-1 text-xs text-[#6B7280]">False declaration may lead to seizure and cancellation without refund.</p>
          </div>
        </div>
        {errors.declaration && <p className="mt-3 text-xs text-[#EF4444] font-medium">{errors.declaration}</p>}
      </div>
    </Card>
  );
}
