"use client";

import { formatINR, maskPhone } from "./leadConstants";

export function ReviewStep({ pd, selectedSubType, selectedPlan, formatINR: fmtINR, maskPhone: mask, form, handleInput, fieldErrors = {} }) {
  const product = pd || {};
  const plan = selectedPlan || {};
  const currency = fmtINR || formatINR;
  const phoneMask = mask || maskPhone;
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 sm:p-5">
        <h3 className="text-sm font-bold text-[#0C3D4C] mb-3">Application summary</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between text-slate-600">
            <span>Service</span>
            <span className="font-medium text-[#111827]">{product.title || product.subType || "—"}</span>
          </div>
          {selectedSubType && (
            <div className="flex justify-between text-slate-600">
              <span>Provider / type</span>
              <span className="font-medium text-[#111827]">{selectedSubType}</span>
            </div>
          )}
          {plan && (
            <div className="flex justify-between text-slate-600">
              <span>Plan</span>
              <span className="font-medium text-[#111827]">{plan.name || plan.speed || "—"}</span>
            </div>
          )}
          <div className="flex justify-between text-slate-600">
            <span>Applicant</span>
            <span className="font-medium text-[#111827]">{form.name}</span>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>Mobile</span>
            <span className="font-medium text-[#111827]">{phoneMask(form.mobile)}</span>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>Email</span>
            <span className="font-medium text-[#111827]">{form.email || "—"}</span>
          </div>
          <div className="flex justify-between text-slate-600">
            <span>Address</span>
            <span className="font-medium text-[#111827]">{[form.addressLine1, form.addressLine2, form.landmark, form.city, form.state, form.pincode].filter(Boolean).join(", ")}</span>
          </div>
        </div>
      </div>
      <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4 sm:p-5">
        <div className="flex items-start gap-2">
          <input id="lead-consent" type="checkbox" checked={!!form.consentAccepted} onChange={(e) => handleInput("consentAccepted", e.target.checked)} className="mt-0.5 rounded text-[#0C3D4C] focus:ring-[#0C3D4C]" />
          <label htmlFor="lead-consent" className="text-sm text-slate-600 leading-relaxed">
            I consent to Finunique sharing my details with verified partners to process this application. I understand I will be contacted by a partner for confirmation.
          </label>
        </div>
        <p className="mt-2 text-xs text-[#6B7280]">No Aadhaar, PAN, bank or card details are requested at this stage.</p>
      </div>
      <button type="button" className="w-full rounded-xl border border-[#0C3D4C] bg-[#0C3D4C] px-5 py-3 font-bold text-white hover:bg-[#0A3044] transition-colors">
        Submit application
      </button>
    </div>
  );
}

export default ReviewStep;
