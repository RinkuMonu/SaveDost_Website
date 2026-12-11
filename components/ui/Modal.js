"use client";

import { X } from "lucide-react";
import { useEffect, useState } from "react";

export function Modal({ open, onClose, title, children, className }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    if (open) setMounted(true);
    else setMounted(false);
  }, [open]);

  if (!open || !mounted) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="fixed inset-0 bg-[#000]/50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      <div
        className={`relative w-full max-w-lg mx-4 rounded-2xl border border-[#E2E8F0] bg-white shadow-2xl transform transition-all duration-300 max-h-[90vh] overflow-y-auto animate-in ${className || ""}`}
        role="document"
      >
        <div className="flex items-center justify-between p-5 border-b border-[#F1F5F9]">
          <h2 id="modal-title" className="text-lg font-bold text-[#0C3D4C]">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-[#6B7280] hover:bg-[#F1F5F9] transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

export default Modal;
