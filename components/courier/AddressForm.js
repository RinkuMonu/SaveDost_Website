"use client";

import { useState } from "react";
import { Input } from "../ui";
import { Button } from "../ui";

const PINCODE_REGEX = /^\d{6}$/;
const PHONE_REGEX = /^[6-9]\d{9}$/;

export function addressValidation(values) {
  const errors = {};
  if (!String(values.name || "").trim()) errors.name = "Full name is required.";
  if (!PHONE_REGEX.test(String(values.phone || ""))) errors.phone = "Enter a valid 10-digit mobile number starting with 6-9.";
  if (!String(values.addressLine1 || "").trim()) errors.addressLine1 = "Address line 1 is required.";
  if (!PINCODE_REGEX.test(String(values.pincode || ""))) errors.pincode = "Enter a valid 6-digit pincode.";
  if (!String(values.city || "").trim()) errors.city = "City is required.";
  if (!String(values.state || "").trim()) errors.state = "State is required.";
  return errors;
}

export function AddressForm({ value, onSave, onCancel, errors, busy, mode = "add" }) {
  const [form, setForm] = useState(value || {});
  const [submitError, setSubmitError] = useState("");

  const handleSave = async (event) => {
    event.preventDefault();
    const validationErrors = addressValidation(form);
    if (Object.keys(validationErrors).length > 0) {
      setSubmitError("Please fix the fields marked below.");
      return;
    }
    setSubmitError("");
    try {
      await onSave(form);
    } catch (error) {
      setSubmitError(error?.message || "Could not save the address. Please try again.");
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-[#374151]">Full name <span className="text-[#EF4444] ml-0.5">*</span></label>
          <Input id="courier-address-name" value={form.name || ""} onChange={(e) => setForm({ ...form, name: e.target.value })} error={errors.name} autoComplete="off" />
          {errors.name && <p className="text-xs text-[#EF4444] font-medium">{errors.name}</p>}
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-[#374151]">Mobile number <span className="text-[#EF4444] ml-0.5">*</span></label>
          <Input id="courier-address-phone" type="tel" inputMode="numeric" maxLength={10} value={form.phone || ""} onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, "") })} error={errors.phone} autoComplete="off" />
          {errors.phone && <p className="text-xs text-[#EF4444] font-medium">{errors.phone}</p>}
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-semibold text-[#374151]">Address line 1 <span className="text-[#EF4444] ml-0.5">*</span></label>
        <Input id="courier-address-line1" value={form.addressLine1 || ""} onChange={(e) => setForm({ ...form, addressLine1: e.target.value })} error={errors.addressLine1} autoComplete="off" />
        {errors.addressLine1 && <p className="text-xs text-[#EF4444] font-medium">{errors.addressLine1}</p>}
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-semibold text-[#374151]">Address line 2 (flat, building, floor)</label>
        <Input id="courier-address-line2" placeholder="Optional" value={form.addressLine2 || ""} onChange={(e) => setForm({ ...form, addressLine2: e.target.value })} autoComplete="off" />
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-semibold text-[#374151]">Landmark</label>
        <Input id="courier-address-landmark" placeholder="Optional" value={form.landmark || ""} onChange={(e) => setForm({ ...form, landmark: e.target.value })} autoComplete="off" />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-[#374151]">Pincode <span className="text-[#EF4444] ml-0.5">*</span></label>
          <Input id="courier-address-pincode" type="tel" inputMode="numeric" maxLength={6} value={form.pincode || ""} onChange={(e) => setForm({ ...form, pincode: e.target.value.replace(/\D/g, "") })} error={errors.pincode} autoComplete="off" />
          {errors.pincode && <p className="text-xs text-[#EF4444] font-medium">{errors.pincode}</p>}
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-[#374151]">City <span className="text-[#EF4444] ml-0.5">*</span></label>
          <Input id="courier-address-city" value={form.city || ""} onChange={(e) => setForm({ ...form, city: e.target.value })} error={errors.city} autoComplete="off" />
          {errors.city && <p className="text-xs text-[#EF4444] font-medium">{errors.city}</p>}
        </div>
        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label className="text-sm font-semibold text-[#374151]">State <span className="text-[#EF4444] ml-0.5">*</span></label>
          <Input id="courier-address-state" value={form.state || ""} onChange={(e) => setForm({ ...form, state: e.target.value })} error={errors.state} autoComplete="off" />
          {errors.state && <p className="text-xs text-[#EF4444] font-medium">{errors.state}</p>}
        </div>
      </div>
      <label className="flex items-center gap-2 cursor-pointer">
        <input type="checkbox" className="native-choice" defaultChecked={form.saveAddress !== false} onChange={(e) => setForm({ ...form, saveAddress: e.target.checked })} />
        <span className="text-sm text-slate-600">Save this address for future shipments</span>
      </label>
      {submitError && <p className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-3 text-xs text-[#EF4444]">{submitError}</p>}
      <div className="mt-4 flex flex-col sm:flex-row gap-2">
        <Button type="submit" disabled={busy} fullWidth={true} className="sm:w-auto">
          {busy ? <span className="flex items-center gap-2"><span className="animate-pulse inline-block w-3 h-3 rounded-full bg-current"></span> Saving</span> : mode === "edit" ? "Update address" : "Save address"}
        </Button>
        <button type="button" onClick={onCancel} disabled={busy} className="min-h-11 rounded-xl border border-[#CBD5E1] px-4 font-semibold text-[#0C3D4C] hover:bg-[#F8FAFC] disabled:opacity-50 sm:w-auto">Cancel</button>
      </div>
    </form>
  );
}

export default AddressForm;
