"use client";

export function StepIndicator({ steps, activeStep, className }) {
  return (
    <div className={`flex items-center justify-between ${className || ""}`}>
      {steps.map((step, i) => {
        const isActive = i === activeStep;
        const isCompleted = i < activeStep;
        return (
          <div key={i} className="flex flex-col items-center gap-2 relative z-10">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
              isCompleted
                ? "bg-[#0C3D4C] text-white border-2 border-[#0C3D4C]"
                : isActive
                  ? "bg-[#EFF6FF] text-[#0C3D4C] border-2 border-[#0C3D4C]"
                  : "bg-[#F1F5F9] text-[#9CA3AF] border-2 border-[#E2E8F0]"
            }`}>
              {isCompleted ? "✓" : i + 1}
            </div>
            <p className="text-xs font-medium text-center text-[#374151] max-w-[80px]">
              {step}
            </p>
            {i < steps.length - 1 && (
              <div className={`absolute top-4 left-1/2 -translate-x-1/2 h-1 w-8 ${isCompleted ? "bg-[#0C3D4C]" : "bg-[#E2E8F0]"}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default StepIndicator;
