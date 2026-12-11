"use client";

import { ArrowLeft } from "lucide-react";

export function EmptyState({ title, description, action, actionLabel, icon, className }) {
  return (
    <div className={`flex flex-col items-center justify-center py-12 text-center ${className || ""}`}>
      {icon && <div className="p-3 rounded-xl bg-[#F1F5F9] text-[#0C3D4C] mb-4">{icon}</div>}
      <h2 className="text-lg font-bold text-[#0C3D4C]">{title}</h2>
      {description && <p className="mt-2 text-sm text-[#6B7280] max-w-xs">{description}</p>}
      {action && actionLabel && (
        <button
          type="button"
          onClick={action}
          className="mt-4 inline-flex items-center gap-2 rounded-xl border border-[#0C3D4C] bg-[#0C3D4C] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0A3044] transition-colors"
        >
          {actionLabel} {actionLabel === "Go back" && <ArrowLeft className="w-4 h-4 ml-1" />}
        </button>
      )}
    </div>
  );
}

export default EmptyState;
