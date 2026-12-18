"use client";

const STEPS = ["Details", "Address", "Service", "Review"];

export function StepIndicator({ step }) {
  const total = 4;
  const progress = Math.round(((step - 1) / Math.max(total - 1, 1)) * 100);
  return (
    <div className="w-full rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-1">
      <div className="h-2 rounded-lg bg-[#0C3D4C] transition-all duration-300" style={{ width: `${progress}%` }} />
      <div className="flex mt-3 justify-between text-xs">
        {STEPS.map((label, i) => {
          const active = i === step - 1;
          const done = i < step - 1;
          return (
            <div key={i} className="flex flex-col items-center gap-1">
              <span
                className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold border transition-colors ${done ? "bg-[#0C3D4C] text-white border-[#0C3D4C]" : active ? "border-[#0C3D4C] text-[#0C3D4C]" : "border-[#CBD5E1] text-[#94a3b8]"}`}
              >
                {done ? "✓" : i + 1}
              </span>
              <span className={`text-[10px] font-medium ${done || active ? "text-[#0C3D4C]" : "text-[#64748b]"}`}>{label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default StepIndicator;
