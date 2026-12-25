"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Search, ChevronDown } from "lucide-react";

export default function CitySelect({ label, value, onChange, cities, loading, placeholder, error, timeoutMessage, onRetry }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [menuStyle, setMenuStyle] = useState(null);
  const rootRef = useRef(null);
  const buttonRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    const onDoc = (e) => {
      const t = e.target;
      if (rootRef.current?.contains(t) || menuRef.current?.contains(t)) return;
      setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  useEffect(() => {
    if (!open) return;
    const update = () => {
      const rect = buttonRef.current?.getBoundingClientRect();
      if (!rect) return;
      setMenuStyle({
        position: "fixed",
        top: rect.bottom + 4,
        left: rect.left,
        width: rect.width,
        zIndex: 1000,
      });
    };
    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
    };
  }, [open]);

  const filtered = cities.filter((c) => c.name.toLowerCase().includes(q.toLowerCase())).slice(0, 40);

  return (
    <label className="block relative" ref={rootRef}>
      <span className="mb-1.5 block text-xs font-medium text-slate-500">{label}</span>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`flex w-full items-center justify-between rounded-xl border bg-[#f7fafb] px-4 py-3 text-left transition ${error ? "border-red-300" : "border-[#d8e7ec] focus-within:border-[#00a8e8]"}`}
      >
        <span className={`truncate text-sm font-semibold ${value ? "text-[#111827]" : "text-slate-400"}`}>{value?.name || placeholder}</span>
        <ChevronDown size={16} className="shrink-0 text-slate-400" />
      </button>
      {open && menuStyle && typeof document !== "undefined" && createPortal(
        <div
          ref={menuRef}
          style={menuStyle}
          className="rounded-xl border border-[#d8e7ec] bg-white shadow-[0_14px_35px_rgba(12,61,76,0.12)]"
        >
          <div className="flex items-center gap-2 border-b border-slate-100 px-3 py-2">
            <Search size={14} className="text-slate-400" />
            <input
              autoFocus
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search city..."
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>
          <div className="max-h-56 overflow-y-auto py-1">
            {loading && !timeoutMessage ? (
              <p className="px-3 py-3 text-xs text-slate-500">Loading cities...</p>
            ) : timeoutMessage ? (
              <div className="px-3 py-3">
                <p className="text-xs text-slate-500">{timeoutMessage}</p>
                {onRetry ? (
                  <button
                    type="button"
                    onClick={(ev) => { ev.stopPropagation(); onRetry(); }}
                    className="mt-2 w-fit underline underline-offset-4 text-xs text-[#00a8e8] hover:text-[#026381]"
                  >
                    Retry
                  </button>
                ) : null}
              </div>
            ) : filtered.length === 0 ? (
              <p className="px-3 py-3 text-xs text-slate-500">No cities available</p>
            ) : filtered.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => { onChange(c); setOpen(false); setQ(""); }}
                  className={`block w-full px-3 py-2.5 text-left text-sm hover:bg-[#f0fafc] ${value?.id === c.id ? "bg-[#e8f6fa] font-semibold text-[#026381]" : "text-slate-700"}`}
                >
                  {c.name}
                </button>
              ))}
          </div>
        </div>,
        document.body
      )}
      {error && <p className="mt-1 text-[11px] text-red-600">{error}</p>}
    </label>
  );
}