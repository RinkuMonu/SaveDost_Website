"use client";

import { StatusChip } from "./StatusChip";

const STATUS_FLOW = ["SUBMITTED", "VERIFIED", "SENT_TO_PARTNER", "IN_PROGRESS", "SCHEDULED", "COMPLETED", "REJECTED", "CANCELLED"];

const STATUS_LABELS = {
  SUBMITTED: "Submitted",
  VERIFIED: "Verified",
  SENT_TO_PARTNER: "Sent to Partner",
  IN_PROGRESS: "In Progress",
  SCHEDULED: "Scheduled",
  COMPLETED: "Completed",
  REJECTED: "Rejected",
  CANCELLED: "Cancelled",
};

export function StatusTimeline({ statusHistory, currentStatus }) {
  const currentIdx = STATUS_FLOW.indexOf(String(currentStatus || "SUBMITTED"));
  return (
    <section className="mt-4">
      <h3 className="text-xs font-bold text-[#6B7280] uppercase tracking-wider mb-3">Status timeline</h3>
      <div className="relative pl-6">
        <div className="absolute inset-0 w-px left-2 bg-[#E2E8F0]" />
        {STATUS_FLOW.map((status, i) => {
          const event = (statusHistory || []).find((e) => String(e.status || "").toUpperCase() === status);
          const isCurrent = i === currentIdx;
          const isCompleted = i < currentIdx;
          const dateTime = event ? new Date(event.at || event.createdAt || event.timestamp) : null;
          return (
            <div key={status} className="relative mb-8 last:mb-0">
              <div className={`absolute left-0 top-2 h-3 w-3 rounded-full border-2 z-10 flex items-center justify-center ${isCompleted ? "bg-[#10B981] border-[#10B981] text-white" : isCurrent ? "bg-[#0C3D4C] border-[#0C3D4C] text-white animate-pulse" : "bg-[#F1F5F9] border-[#E2E8F0] text-[#9CA3AF]"}`}>
                <span className="text-[10px] font-bold">{i + 1}</span>
              </div>
              <div className={`mt-1 text-sm ${isCurrent || isCompleted ? "font-bold text-[#0C3D4C]" : "text-slate-400"}`}>
                {STATUS_LABELS[status]}
              </div>
              {event && dateTime && !isNaN(dateTime.getTime()) && (
                <div className="text-[11px] text-[#6B7280] mt-1">
                  {dateTime.toLocaleDateString()} {dateTime.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </div>
              )}
              {event?.note && (
                <div className="mt-1 text-[11px] text-[#6B7280]">{event.note}</div>
              )}
              {event?.reason && (
                <div className="mt-1 text-[11px] text-[#DC2626]">Reason: {event.reason}</div>
              )}
              {!event && !isCurrent && !isCompleted && <span className="text-[11px] text-[#9CA3AF] mt-1">Awaiting update</span>}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default StatusTimeline;
