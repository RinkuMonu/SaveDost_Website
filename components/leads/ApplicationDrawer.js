"use client";

import { X } from "lucide-react";
import { StatusChip } from "./StatusChip";

export function ApplicationDrawer({ open, application, onClose, onCancel }) {
  if (!open || !application) return null;

  const ref = application.applicationReference || application.reference || application.id || "—";
  const status = application.status || "SUBMITTED";
  const canCancel = !["COMPLETED", "REJECTED", "CANCELLED"].includes(String(status).toUpperCase());

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40">
      <div className="flex h-full w-full max-w-md flex-col bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-[#E2E8F0] px-5 py-4">
          <div>
            <p className="text-xs font-medium text-[#6B7280]">Application Reference</p>
            <h3 className="font-mono text-sm font-semibold text-[#0C3D4C]">{ref}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#6B7280] hover:bg-[#F1F5F9] hover:text-[#0C3D4C]"
            aria-label="Close drawer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          <div className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
            <span className="text-sm font-medium text-[#374151]">Current Status</span>
            <StatusChip status={status} />
          </div>

          <div className="space-y-2 rounded-xl border border-[#E2E8F0] p-4 text-sm">
            {application.productType && (
              <div className="flex justify-between gap-2">
                <span className="text-[#6B7280]">Service</span>
                <span className="font-medium text-[#0C3D4C]">{application.productType}</span>
              </div>
            )}
            {application.fullName && (
              <div className="flex justify-between gap-2">
                <span className="text-[#6B7280]">Applicant</span>
                <span className="font-medium text-[#0C3D4C]">{application.fullName}</span>
              </div>
            )}
            {application.phone && (
              <div className="flex justify-between gap-2">
                <span className="text-[#6B7280]">Phone</span>
                <span className="font-medium text-[#0C3D4C]">{application.phone}</span>
              </div>
            )}
            {application.city && (
              <div className="flex justify-between gap-2">
                <span className="text-[#6B7280]">Location</span>
                <span className="font-medium text-[#0C3D4C]">
                  {[application.city, application.state, application.pincode].filter(Boolean).join(", ")}
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-end gap-2 border-t border-[#E2E8F0] px-5 py-4">
          {canCancel && onCancel && (
            <button
              type="button"
              onClick={() => onCancel(application)}
              className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-4 py-2 text-sm font-semibold text-[#B91C1C] hover:bg-[#FEE2E2]"
            >
              Cancel Application
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl bg-[#0C3D4C] px-4 py-2 text-sm font-semibold text-white hover:bg-[#082f3e]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default ApplicationDrawer;
