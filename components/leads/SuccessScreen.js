"use client";

import { StatusChip } from "./StatusChip";
import { ClipboardCopy } from "../courier/ClipboardCopy";

export function SuccessScreen({ bookingSuccess, onTrack, onApplyAnother }) {
  const data = bookingSuccess || {};
  const reference = data.applicationReference || data.reference || data.id || "—";
  const status = data.status || "SUBMITTED";
  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-[#E2E8F0] bg-[#F0FDF4] p-6 sm:p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#10B981]/10 text-[#15803d]">
          <svg className="w-7 h-7" fill="none" stroke="#15803d" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg>
        </div>
        <h3 className="mt-4 text-lg font-bold text-[#0C3D4C]">Application submitted</h3>
        <p className="mt-1 text-sm text-[#6B7280]">Your application has been received. A partner will contact you shortly.</p>
        <div className="mt-5 flex items-center justify-center gap-2">
          <span className="text-xs font-mono text-[#111827] bg-white/60 px-3 py-1.5 rounded-xl border border-[#10B981]/30">{reference}</span>
          <ClipboardCopy value={String(reference)} />
        </div>
        <div className="mt-4 inline-flex items-center gap-1">
          <StatusChip status={status} />
        </div>
      </div>
      <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
        <h3 className="text-sm font-bold text-[#0C3D4C] mb-3">What happens next</h3>
        <ol className="text-sm text-slate-600 space-y-2 list-decimal list-inside">
          <li>Our team verifies your details and serviceability.</li>
          <li>A verified partner will call you to confirm the appointment.</li>
          <li>Installation is completed and you can track status here.</li>
        </ol>
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        <button type="button" onClick={onTrack} className="flex-1 rounded-xl border border-[#0C3D4C] bg-[#0C3D4C] px-5 py-3 font-bold text-white hover:bg-[#0A3044] transition-colors">
          Track application
        </button>
        <button type="button" onClick={onApplyAnother} className="flex-1 rounded-xl border border-[#CBD5E1] bg-white px-5 py-3 font-bold text-[#0C3D4C] hover:bg-[#F8FAFC] transition-colors">
          Apply for another
        </button>
      </div>
    </div>
  );
}

export default SuccessScreen;
