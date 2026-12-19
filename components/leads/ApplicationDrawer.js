"use client";

import { Drawer } from "../ui";
import { StatusTimeline } from "./StatusTimeline";
import { StatusChip } from "./StatusChip";

export function ApplicationDrawer({ open, application, onClose, onCancel }) {
  if (!application) {
    return (
      <Drawer open={open} onClose={onClose} title="Application details">
        <p className="text-sm text-slate-600">No application selected.</p>
      </Drawer>
    );
  }

  const status = String(application.status || "SUBMITTED").toUpperCase();
  const cancellable = !["COMPLETED", "CANCELLED", "REJECTED"].includes(status);

  return (
    <Drawer open={open} onClose={onClose} title="Application details">
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Reference</p>
            <p className="mt-1 font-mono text-sm font-bold text-[#0C3D4C]">
              {application.applicationReference || application.reference || application.id || "—"}
            </p>
          </div>
          <StatusChip status={status} />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-[#E2E8F0] p-4">
            <p className="text-xs text-slate-500">Service</p>
            <p className="mt-1 text-sm font-bold text-[#0C3D4C]">
              {application.productLabel || application.productType || "—"}
            </p>
          </div>
          <div className="rounded-xl border border-[#E2E8F0] p-4">
            <p className="text-xs text-slate-500">Submitted</p>
            <p className="mt-1 text-sm font-bold text-[#0C3D4C]">
              {application.createdAt ? new Date(application.createdAt).toLocaleString() : "—"}
            </p>
          </div>
        </div>
        <StatusTimeline
          statusHistory={application.statusHistory || application.timeline || []}
          currentStatus={status}
        />
        {cancellable && (
          <button
            type="button"
            onClick={() => onCancel(application.id)}
            className="min-h-11 w-full rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-sm font-bold text-red-700"
          >
            Cancel application
          </button>
        )}
      </div>
    </Drawer>
  );
}

export default ApplicationDrawer;
