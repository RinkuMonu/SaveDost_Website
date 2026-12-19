"use client";

import { Input } from "../ui";
import { Select } from "../ui/Select";

export function BankingDetails({ form, handleInput, fieldErrors = {} }) {
  const callbackErr =
    String(form.preferredCallbackTime || "").trim().length === 0
      ? "Please select a call time."
      : null;

  return (
    <div className="space-y-4">
      <Input
        id="bank-business"
        label="Business or applicant name"
        value={form.businessName}
        onChange={(event) => handleInput("businessName", event.target.value)}
        error={fieldErrors.businessName}
        required
      />
      <Select
        id="bank-call"
        label="Best time to call"
        value={form.preferredCallbackTime || ""}
        onChange={(value) => handleInput("preferredCallbackTime", value || "")}
        options={["Morning (9am-12pm)", "Afternoon (12pm-4pm)", "Evening (4pm-8pm)"].map(
          (value) => ({ value, label: value })
        )}
        placeholder="Select call time"
        error={callbackErr || fieldErrors.preferredCallbackTime}
        required
      />
      <Input
        id="bank-notes"
        label="Additional notes (optional)"
        value={form.notes}
        onChange={(event) => handleInput("notes", event.target.value)}
        error={fieldErrors.notes}
        placeholder="Any additional details..."
      />
    </div>
  );
}

export default BankingDetails;
