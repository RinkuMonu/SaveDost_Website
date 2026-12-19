"use client";

import { Input } from "../ui";

export function AddressStep({
  form,
  handleInput,
  savedAddresses = [],
  handleUseSavedAddress,
  fieldErrors = {},
}) {
  return (
    <div className="space-y-4">
      {savedAddresses.length > 0 && (
        <div className="grid gap-2 sm:grid-cols-2">
          {savedAddresses.map((address) => (
            <button
              key={address._id || address.id || address.addressLine1}
              type="button"
              onClick={() => handleUseSavedAddress(address)}
              className="rounded-xl border border-[#E2E8F0] p-3 text-left text-xs text-slate-600 hover:border-[#0C3D4C]"
            >
              {address.addressLine1}
              {address.addressLine2 ? `, ${address.addressLine2}` : ""}
              {address.city ? `, ${address.city}` : ""}
              {address.pincode ? ` - ${address.pincode}` : ""}
            </button>
          ))}
        </div>
      )}
      <Input
        id="lead-address1"
        label="Address line 1"
        value={form.addressLine1}
        onChange={(event) => handleInput("addressLine1", event.target.value)}
        error={fieldErrors.addressLine1}
        required
        placeholder="House / shop name and street"
      />
      <Input
        id="lead-address2"
        label="Address line 2"
        value={form.addressLine2}
        onChange={(event) => handleInput("addressLine2", event.target.value)}
        error={fieldErrors.addressLine2}
        placeholder="Area or locality"
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          id="lead-landmark"
          label="Landmark"
          value={form.landmark}
          onChange={(event) => handleInput("landmark", event.target.value)}
          error={fieldErrors.landmark}
          placeholder="Nearby landmark"
        />
        <Input
          id="lead-pincode"
          label="Pincode"
          value={form.pincode}
          onChange={(event) => handleInput("pincode", event.target.value)}
          error={fieldErrors.pincode}
          required
          inputMode="numeric"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Input
          id="lead-city"
          label="City"
          value={form.city}
          onChange={(event) => handleInput("city", event.target.value)}
          error={fieldErrors.city}
          required
        />
        <Input
          id="lead-state"
          label="State"
          value={form.state}
          onChange={(event) => handleInput("state", event.target.value)}
          error={fieldErrors.state}
          required
        />
      </div>
    </div>
  );
}

export default AddressStep;
