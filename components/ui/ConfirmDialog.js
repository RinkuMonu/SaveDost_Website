"use client";

import { useEffect, useState } from "react";

export function ConfirmDialog({ open, title, description, confirmLabel, cancelLabel, onConfirm, onCancel, loading }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(open), [open]);

  if (!open || !mounted) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="fixed inset-0 bg-[#000]/50 backdrop-blur-sm"
        onClick={onCancel}
      />
      <div className="relative w-full max-w-md mx-4 rounded-2xl border border-[#E2E8F0] bg-white shadow-2xl">
        <div className="p-5 border-b border-[#F1F5F9]">
          <h2 className="text-lg font-bold text-[#0C3D4C]">{title}</h2>
          <p className="mt-1 text-sm text-[#6B7280]">{description}</p>
        </div>
        <div className="p-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading}
            className="px-4 py-2 rounded-xl text-sm font-medium text-[#6B7280] hover:bg-[#F1F5F9] transition-colors disabled:opacity-50"
          >
            {cancelLabel || "Cancel"}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className="px-5 py-2 rounded-xl bg-[#0C3D4C] text-white text-sm font-medium hover:bg-[#0A3044] transition-colors disabled:opacity-50 disabled:pointer-events-none"
          >
            {loading ? "Processing..." : confirmLabel || "Confirm"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDialog;
