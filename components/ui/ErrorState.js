"use client";

import { RefreshCw } from "lucide-react";

export function ErrorState({ title, description, error, onRetry, retryLabel, className }) {
  return (
    <div className={`flex flex-col items-center justify-center py-12 text-center border border-[#FECACA] rounded-2xl bg-[#FEF2F2] ${className || ""}`}>
      <div className="p-3 rounded-full bg-[#FEE2E2] text-[#EF4444] mb-4">!</div>
      <h2 className="text-lg font-bold text-[#0C3D4C]">{title || "Something went wrong"}</h2>
      {description && <p className="mt-2 text-sm text-[#6B7280] max-w-xs">{description}</p>}
      {error && <p className="mt-2 text-xs text-[#EF4444] font-medium max-w-xs">{error}</p>}
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 inline-flex items-center gap-2 rounded-xl border border-[#0C3D4C] bg-[#0C3D4C] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0A3044] transition-colors"
        >
          {retryLabel || "Try again"} <RefreshCw className="w-4 h-4 ml-1 animate-spin" />
        </button>
      )}
    </div>
  );
}

export default ErrorState;
