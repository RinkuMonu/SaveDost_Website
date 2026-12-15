"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Input } from "../ui";
import { Button } from "../ui";
import { Select } from "../ui";
import { X } from "lucide-react";
import api from "../../lib/api";
import INDIAN_STATES from "./indianStates";

const PINCODE_REGEX = /^\d{6}$/;
const PHONE_REGEX = /^[6-9]\d{9}$/;

const DEFAULT_FORM = {
  name: "",
  phone: "",
  addressLine1: "",
  addressLine2: "",
  landmark: "",
  pincode: "",
  city: "",
  state: "",
  isDefault: false,
};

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

export function AddressForm({ value, onSave, onCancel, errors = {}, busy, mode = "add" }) {
  const [form, setForm] = useState({ ...DEFAULT_FORM, ...(value || {}) });
  const [submitError, setSubmitError] = useState("");
  const [touched, setTouched] = useState({});
  const [pincodeLoading, setPincodeLoading] = useState(false);
  const [stateOpen, setStateOpen] = useState(false);
  const [serverFieldErrors, setServerFieldErrors] = useState({});
  const pincodeTimerRef = useRef(null);

  const blurField = useCallback((key) => setTouched((t) => ({ ...t, [key]: true })), []);

  const isFieldInvalid = (key) => {
    if (!touched[key]) return false;
    const validationErrors = addressValidation(form);
    const serverErr = serverFieldErrors[key];
    return Boolean(validationErrors[key] || serverErr);
  };

  const fieldError = (key) => {
    if (!touched[key]) return "";
    return addressValidation(form)[key] || serverFieldErrors[key] || "";
  };

  useEffect(() => {
    if (errors && typeof errors === "object" && errors.details && errors.details.fields) {
      const fields = {};
      for (const [field, msg] of Object.entries(errors.details.fields)) {
        fields[field] = Array.isArray(msg) ? msg.join(", ") : String(msg);
      }
      setServerFieldErrors(fields);
      setSubmitError(errors.message || "Please fix the fields below.");
    } else if (errors && errors.message) {
      setSubmitError(errors.message);
    }
  }, [errors]);

  const handlePincodeChange = useCallback(async (val) => {
    setForm((prev) => ({ ...prev, pincode: val }));
    if (pincodeTimerRef.current) clearTimeout(pincodeTimerRef.current);
    if (!PINCODE_REGEX.test(val)) {
      setForm((prev) => ({ ...prev, city: "", state: "" }));
      return;
    }
    setPincodeLoading(true);
    pincodeTimerRef.current = setTimeout(async () => {
      try {
        const res = await api.courier.pincodeLookup(val);
        const data = res?.data || {};
        if (data.serviceable === false) {
          setForm((prev) => ({ ...prev, city: "", state: "" }));
          setPincodeLoading(false);
          return;
        }
        if (data.city) setForm((prev) => ({ ...prev, city: data.city }));
        if (data.state) setForm((prev) => ({ ...prev, state: data.state }));
      } catch {
        // never block manual entry
      } finally {
        setPincodeLoading(false);
      }
    }, 400);
  }, []);

  const handleSave = useCallback(async (event) => {
    event.preventDefault();
    setTouched({ name: true, phone: true, addressLine1: true, pincode: true, city: true, state: true });
    const validationErrors = addressValidation(form);
    if (Object.keys(validationErrors).length > 0 || Object.keys(serverFieldErrors).length > 0) {
      setServerFieldErrors(validationErrors);
      setSubmitError("Please fix the fields below.");
      return;
    }
    setSubmitError("");
    setServerFieldErrors({});
    try {
      await onSave(form);
    } catch (error) {
      setSubmitError(error?.message || "Could not save the address. Please try again.");
    }
  }, [form, onSave, serverFieldErrors]);

  return (
    <form onSubmit={handleSave} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-[#374151]">Full name <span className="text-[#EF4444] ml-0.5">*</span></label>
          <Input
            id="courier-address-name"
            autoComplete="off"
            value={form.name || ""}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            onBlur={() => blurField("name")}
            error={isFieldInvalid("name")}
            className={isFieldInvalid("name") ? "border-[#EF4444]" : ""}
          />
          {fieldError("name") && <p className="text-xs text-[#EF4444] font-medium">{fieldError("name")}</p>}
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-[#374151]">Mobile number <span className="text-[#EF4444] ml-0.5">*</span></label>
          <Input
            id="courier-address-phone"
            type="tel"
            inputMode="numeric"
            maxLength={10}
            autoComplete="off"
            value={form.phone || ""}
            onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, "") })}
            onBlur={() => blurField("phone")}
            error={isFieldInvalid("phone")}
            className={isFieldInvalid("phone") ? "border-[#EF4444]" : ""}
          />
          {fieldError("phone") && <p className="text-xs text-[#EF4444] font-medium">{fieldError("phone")}</p>}
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-semibold text-[#374151]">Address line 1 <span className="text-[#EF4444] ml-0.5">*</span></label>
        <Input
          id="courier-address-line1"
          autoComplete="off"
          value={form.addressLine1 || ""}
          onChange={(e) => setForm({ ...form, addressLine1: e.target.value })}
          onBlur={() => blurField("addressLine1")}
          error={isFieldInvalid("addressLine1")}
          className={isFieldInvalid("addressLine1") ? "border-[#EF4444]" : ""}
        />
        {fieldError("addressLine1") && <p className="text-xs text-[#EF4444] font-medium">{fieldError("addressLine1")}</p>}
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-semibold text-[#374151]">Address line 2 (flat, building, floor)</label>
        <Input
          id="courier-address-line2"
          placeholder="Optional"
          autoComplete="off"
          value={form.addressLine2 || ""}
          onChange={(e) => setForm({ ...form, addressLine2: e.target.value })}
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-semibold text-[#374151]">Landmark</label>
        <Input
          id="courier-address-landmark"
          placeholder="Optional"
          autoComplete="off"
          value={form.landmark || ""}
          onChange={(e) => setForm({ ...form, landmark: e.target.value })}
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-[#374151]">Pincode <span className="text-[#EF4444] ml-0.5">*</span></label>
          <div className="relative">
            <Input
              id="courier-address-pincode"
              type="tel"
              inputMode="numeric"
              maxLength={6}
              autoComplete="off"
              value={form.pincode || ""}
              onChange={(e) => handlePincodeChange(e.target.value.replace(/\D/g, ""))}
              onBlur={() => blurField("pincode")}
              error={isFieldInvalid("pincode")}
              className={`pr-10 ${isFieldInvalid("pincode") ? "border-[#EF4444]" : ""}`}
            />
            {pincodeLoading && (
              <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs animate-pulse text-[#0C3D4C]">⟳</span>
            )}
          </div>
          {fieldError("pincode") && <p className="text-xs text-[#EF4444] font-medium">{fieldError("pincode")}</p>}
          {!pincodeLoading && PINCODE_REGEX.test(form.pincode || "") && serverFieldErrors.pincode && (
            <p className="text-xs text-[#EF4444] font-medium">Delivery not available at this pincode.</p>
          )}
        </div>
        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label className="text-sm font-semibold text-[#374151]">City <span className="text-[#EF4444] ml-0.5">*</span></label>
          <Input
            id="courier-address-city"
            autoComplete="off"
            value={form.city || ""}
            onChange={(e) => setForm({ ...form, city: e.target.value })}
            onBlur={() => blurField("city")}
            error={isFieldInvalid("city")}
            className={isFieldInvalid("city") ? "border-[#EF4444]" : ""}
          />
          {fieldError("city") && <p className="text-xs text-[#EF4444] font-medium">{fieldError("city")}</p>}
        </div>
        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <label className="text-sm font-semibold text-[#374151]">State <span className="text-[#EF4444] ml-0.5">*</span></label>
          <div className="relative">
            <button
              type="button"
              onClick={() => setStateOpen((o) => !o)}
              disabled={busy}
              className={`w-full rounded-xl border px-4 py-2.5 text-sm text-[#111827] bg-white focus:outline-none focus:ring-2 focus:ring-[#0C3D4C]/50 transition-colors disabled:bg-[#F9FAFB] disabled:opacity-60 ${
                isFieldInvalid("state") ? "border-[#EF4444]" : "border-[#CBD5E1]"
              } ${stateOpen ? "border-[#0C3D4C] bg-[#f0fafb]" : ""}`}
            >
              <span className="truncate">{form.state || "Select state"}</span>
              <X className="w-4 h-4 text-[#6B7280] ml-auto" />
            </button>
            {stateOpen && (
              <div className="absolute z-50 mt-1 w-full rounded-xl border border-[#CBD5E1] bg-white shadow-xl max-h-[260px] overflow-y-auto">
                <Input
                  id="courier-state-search"
                  placeholder="Search state…"
                  autoComplete="off"
                  value=""
                  onChange={() => {}}
                  className="text-xs px-3 py-2 border-b border-[#F1F5F9]"
                />
                {INDIAN_STATES.filter((s) => s.toLowerCase().includes(form.state.toLowerCase())).map((state) => (
                  <button
                    key={state}
                    type="button"
                    onClick={() => {
                      setForm({ ...form, state });
                      setStateOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm whitespace-nowrap transition-colors hover:bg-[#F8FAFC]"
                  >
                    {state}
                  </button>
                ))}
              </div>
            )}
          </div>
          {fieldError("state") && <p className="text-xs text-[#EF4444] font-medium">{fieldError("state")}</p>}
        </div>
      </div>
      <label className="flex items-center gap-2 cursor-pointer">
        <input type="checkbox" className="native-choice" defaultChecked={form.isDefault !== false} onChange={(e) => setForm({ ...form, isDefault: e.target.checked })} />
        <span className="text-sm text-slate-600">Save this address for future shipments</span>
      </label>
      {submitError && !Object.keys(serverFieldErrors || {}).length && (
        <p className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-3 text-xs text-[#EF4444]">{submitError}</p>
      )}
      <div className="mt-4 flex flex-col sm:flex-row gap-2">
        <Button type="submit" disabled={busy} fullWidth={true} className="sm:w-auto">
          {busy ? <span className="flex items-center gap-2"><span className="animate-pulse inline-block w-3 h-3 rounded-full bg-current"></span> Saving</span> : mode === "edit" ? "Update address" : "Save address"}
        </Button>
        <button type="button" onClick={onCancel} disabled={busy} className="min-h-11 rounded-xl border border-[#CBD5E1] px-4 py-2.5 font-semibold text-[#0C3D4C] hover:bg-[#F8FAFC] disabled:opacity-50 sm:w-auto">Cancel</button>
      </div>
      <style jsx>{`
        input:-webkit-autofill,
        input:-webkit-autofill:hover,
        input:-webkit-autofill:focus,
        input:-webkit-autofill:active {
          -webkit-box-shadow: 0 0 0 30px #f8fafc inset !important;
          -webkit-text-fill-color: #111827 !important;
          caret-color: #0C3D4C !important;
        }
      `}</style>
    </form>
  );
}

export default AddressForm;
