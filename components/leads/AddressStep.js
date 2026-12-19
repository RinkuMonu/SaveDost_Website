
"use client";

import { Input } from "../ui";
import { Select } from "../ui/Select";
import { pincodeMessage } from "./leadValidation";
import { INDIAN_STATES } from "./leadConstants";

export function AddressStep({
  form = {},
  handleInput,
  savedAddresses = [],
  handleUseSavedAddress,
  fieldErrors = {},
}) {
  const addressErr = pincodeMessage(form.pincode || "");
  const cityErr = String(form.city || "").trim().length === 0
    ? "City is required."
    : null;
  const stateErr = String(form.state || "").trim().length === 0
    ? "State is required."
    : null;
  const line1Err = String(form.addressLine1 || "").trim().length === 0
    ? "Address line 1 is required."
    : null;

  return (
    <div className="space-y-4">
      {Array.isArray(savedAddresses) && savedAddresses.length > 0 && (
        <div className="mt-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3">
          <p className="mb-2 text-xs font-semibold text-[#0C3D4C]">
            Saved addresses
          </p>

          <div className="space-y-2">
            {savedAddresses.map((addr, idx) => (
              <button
                key={addr.id || addr.pincode + addr.city || idx}
                type="button"
                onClick={() => handleUseSavedAddress?.(addr)}
                className="flex w-full items-center justify-between rounded-xl border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#374151] transition-colors hover:bg-[#F1F5F9]"
              >
                <span>
                  {[
                    addr.addressLine1,
                    addr.city,
                    addr.state,
                    addr.pincode,
                  ].filter(Boolean).join(", ") || addr.label || `Address ${idx + 1}`}
                </span>
                <span className="text-[10px] text-[#6B7280]">Use</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <Input
        id="lead-line1"
        label="Address Line 1"
        value={form.addressLine1 || ""}
        onChange={(e) => handleInput?.("addressLine1", e.target.value)}
        error={line1Err || fieldErrors.addressLine1}
        required
        placeholder="House / Flat / Shop No., Building"
      />

      <Input
        id="lead-line2"
        label="Address Line 2 (Optional)"
        value={form.addressLine2 || ""}
        onChange={(e) => handleInput?.("addressLine2", e.target.value)}
        error={fieldErrors.addressLine2}
        placeholder="Street, Area"
      />

      <Input
        id="lead-landmark"
        label="Landmark (Optional)"
        value={form.landmark || ""}
        onChange={(e) => handleInput?.("landmark", e.target.value)}
        error={fieldErrors.landmark}
        placeholder="Nearby landmark"
      />

      <Input
        id="lead-pincode"
        label="Pincode"
        type="text"
        value={form.pincode || ""}
        onChange={(e) => handleInput?.("pincode", e.target.value)}
        error={addressErr || fieldErrors.pincode}
        required
        placeholder="6-digit pincode"
        maxLength={6}
      />

      <Input
        id="lead-city"
        label="City"
        value={form.city || ""}
        onChange={(e) => handleInput?.("city", e.target.value)}
        error={cityErr || fieldErrors.city}
        required
        placeholder="City"
      />

      <Select
        id="lead-state"
        label="State"
        value={form.state || ""}
        onChange={(v) => handleInput?.("state", v || "")}
        options={INDIAN_STATES.map((s) => ({
          value: s,
          label: s,
        }))}
        placeholder="Select state"
        error={stateErr || fieldErrors.state}
        required
      />
    </div>
  );
}

export default AddressStep;
