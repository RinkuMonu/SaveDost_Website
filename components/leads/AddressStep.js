"use client";

import { Input } from "../ui";

export function AddressStep({
  form = {},
  handleInput,
  savedAddresses = [],
  handleUseSavedAddress,
  fieldErrors = {},
}) {
  return (
    <div className="space-y-4">
      {Array.isArray(savedAddresses) && savedAddresses.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-medium text-[#6B7280]">Saved addresses</p>
          <div className="flex flex-wrap gap-2">
            {savedAddresses.map((addr, idx) => (
              <button
                key={addr.id || idx}
                type="button"
                onClick={() => handleUseSavedAddress?.(addr)}
                className="rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-medium text-[#0C3D4C] hover:bg-[#EEF2F6]"
              >
                {addr.label || addr.addressLine1 || `Address ${idx + 1}`}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Input
            label="Address Line 1"
            name="addressLine1"
            value={form.addressLine1 || ""}
            onChange={(e) => handleInput?.("addressLine1", e.target.value)}
            error={fieldErrors.addressLine1}
            placeholder="House / Flat / Shop No., Building"
          />
        </div>
        <div className="sm:col-span-2">
          <Input
            label="Address Line 2 (Optional)"
            name="addressLine2"
            value={form.addressLine2 || ""}
            onChange={(e) => handleInput?.("addressLine2", e.target.value)}
            error={fieldErrors.addressLine2}
            placeholder="Street, Area, Landmark"
          />
        </div>
        <Input
          label="City"
          name="city"
          value={form.city || ""}
          onChange={(e) => handleInput?.("city", e.target.value)}
          error={fieldErrors.city}
          placeholder="City"
        />
        <Input
          label="State"
          name="state"
          value={form.state || ""}
          onChange={(e) => handleInput?.("state", e.target.value)}
          error={fieldErrors.state}
          placeholder="State"
        />
        <Input
          label="Pincode"
          name="pincode"
          value={form.pincode || ""}
          onChange={(e) => handleInput?.("pincode", e.target.value)}
          error={fieldErrors.pincode}
          placeholder="6-digit pincode"
          maxLength={6}
        />
      </div>
    </div>
  );
}

export default AddressStep;
