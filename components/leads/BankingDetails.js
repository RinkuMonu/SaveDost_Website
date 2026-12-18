"use client";

import { Input } from "../ui";

export default function BankingDetails({ form = {}, handleInput, fieldErrors = {} }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Input
        label="Business / Shop Name"
        name="businessName"
        value={form.businessName || ""}
        onChange={(e) => handleInput?.("businessName", e.target.value)}
        error={fieldErrors.businessName}
        placeholder="Enter business or shop name"
      />
      <Input
        label="Preferred Account / Service Type"
        name="serviceType"
        value={form.serviceType || ""}
        onChange={(e) => handleInput?.("serviceType", e.target.value)}
        error={fieldErrors.serviceType}
        placeholder="e.g. Current Account, AEPS, Micro ATM"
      />
      <Input
        label="Monthly Transaction Volume (Approx.)"
        name="monthlyVolume"
        value={form.monthlyVolume || ""}
        onChange={(e) => handleInput?.("monthlyVolume", e.target.value)}
        error={fieldErrors.monthlyVolume}
        placeholder="e.g. ₹1,00,000"
      />
      <Input
        label="Preferred Bank (Optional)"
        name="preferredBank"
        value={form.preferredBank || ""}
        onChange={(e) => handleInput?.("preferredBank", e.target.value)}
        error={fieldErrors.preferredBank}
        placeholder="Any preferred bank"
      />
    </div>
  );
}
