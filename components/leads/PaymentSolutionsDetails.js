"use client";

import { Input } from "../ui";
import { Select } from "../ui/Select";

export function PaymentSolutionsDetails({ form, handleInput, fieldErrors = {} }) {
  const solutionErr =
    String(form.solutionType || "").trim().length === 0 ? "Please select a solution type." : null;
  const businessErr =
    String(form.businessName || "").trim().length === 0 ? "Business name is required." : null;
  const typeErr =
    String(form.businessType || "").trim().length === 0 ? "Please select a business type." : null;
  const volumeErr =
    String(form.monthlyVolume || "").trim().length === 0 ? "Please select monthly volume." : null;
  const callErr =
    String(form.preferredCallbackTime || "").trim().length === 0
      ? "Please select a call time."
      : null;
  const linkErr =
    form.solutionType === "Payment gateway" && String(form.websiteLink || "").trim().length === 0
      ? "Website or app link is required for payment gateway."
      : null;

  return (
    <div className="space-y-4">
      <Select
        id="pay-solution"
        label="Solution type"
        value={form.solutionType || ""}
        onChange={(v) => handleInput("solutionType", v || "")}
        options={["QR", "Soundbox", "POS machine", "Payment link", "Payment gateway"].map((t) => ({
          value: t,
          label: t,
        }))}
        placeholder="Select solution type"
        error={solutionErr || fieldErrors.solutionType}
        required
      />
      <Input
        id="pay-business"
        label="Business name"
        value={form.businessName}
        onChange={(e) => handleInput("businessName", e.target.value)}
        error={businessErr || fieldErrors.businessName}
        required
        placeholder="e.g. My Store"
      />
      <Select
        id="pay-btype"
        label="Business type"
        value={form.businessType || ""}
        onChange={(v) => handleInput("businessType", v || "")}
        options={["Shop", "Restaurant", "Online store", "Service provider", "Other"].map((t) => ({
          value: t,
          label: t,
        }))}
        placeholder="Select business type"
        error={typeErr || fieldErrors.businessType}
        required
      />
      <Select
        id="pay-volume"
        label="Expected monthly volume"
        value={form.monthlyVolume || ""}
        onChange={(v) => handleInput("monthlyVolume", v || "")}
        options={["Under 1 lakh", "1 to 5 lakh", "5 to 25 lakh", "Above 25 lakh"].map((t) => ({
          value: t,
          label: t,
        }))}
        placeholder="Select volume range"
        error={volumeErr || fieldErrors.monthlyVolume}
        required
      />
      {form.solutionType === "Payment gateway" && (
        <Input
          id="pay-link"
          label="Website or app link"
          type="url"
          value={form.websiteLink || ""}
          onChange={(e) => handleInput("websiteLink", e.target.value)}
          error={linkErr || fieldErrors.websiteLink}
          placeholder="https://example.com"
        />
      )}
      <Select
        id="pay-call"
        label="Best time to call"
        value={form.preferredCallbackTime || ""}
        onChange={(v) => handleInput("preferredCallbackTime", v || "")}
        options={["Morning (9am-12pm)", "Afternoon (12pm-4pm)", "Evening (4pm-8pm)"].map((t) => ({
          value: t,
          label: t,
        }))}
        placeholder="Select call time"
        error={callErr || fieldErrors.preferredCallbackTime}
        required
      />
      <Input
        id="pay-notes"
        label="Additional notes (optional)"
        value={form.notes}
        onChange={(e) => handleInput("notes", e.target.value)}
        error={fieldErrors.notes}
        placeholder="Any additional details…"
      />
    </div>
  );
}

export default PaymentSolutionsDetails;
