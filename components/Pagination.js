"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({ page, totalPages, disabled, onPageChange }) {
  const current = Math.max(1, Math.min(page || 1, totalPages || 1));
  const total = Math.max(1, totalPages || 1);
  const isDisabled = disabled === true;

  const goPrev = () => { if (isDisabled || current <= 1) return; onPageChange(current - 1); };
  const goNext = () => { if (isDisabled || current >= total) return; onPageChange(current + 1); };
  const goPage = (p) => { if (isDisabled || p < 1 || p > total || p === current) return; onPageChange(p); };

  const visiblePages = [];
  const maxVisible = 5;
  let start = Math.max(1, current - Math.floor(maxVisible / 2));
  let end = Math.min(total, start + maxVisible - 1);
  if (end - start + 1 < maxVisible) { start = Math.max(1, end - maxVisible + 1); }

  for (let i = start; i <= end; i++) visiblePages.push(i);

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-2">
      <button
        type="button"
        aria-label="Previous page"
        disabled={isDisabled || current <= 1}
        onClick={goPrev}
        className="pg-btn inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#cfe5eb] bg-white text-sm font-semibold text-[#026381] transition disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#f7fafb] active:scale-[0.97]"
      >
        <ChevronLeft size={16} />
      </button>
      {visiblePages.length > 0 && visiblePages[0] > 1 && (
        <button type="button" onClick={() => goPage(1)} disabled={isDisabled} className="pg-btn inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#cfe5eb] bg-white text-sm font-semibold text-slate-600 transition disabled:opacity-50 hover:bg-[#f7fafb] active:scale-[0.97]">1</button>
      )}
      {visiblePages.length > 0 && visiblePages[0] > 2 && (
        <span className="px-2 text-xs text-slate-400">…</span>
      )}
      {visiblePages.map((p) => (
        <button
          key={p}
          type="button"
          aria-label={`Page ${p}`}
          disabled={isDisabled}
          onClick={() => goPage(p)}
          className={`pg-btn inline-flex h-10 w-10 items-center justify-center rounded-xl border text-sm font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.97] ${p === current ? "border-[#00a8e8] bg-[#00a8e8] text-white" : "border-[#cfe5eb] bg-white text-slate-600 hover:bg-[#f7fafb]"}`}
        >
          {p}
        </button>
      ))}
      {visiblePages.length > 0 && visiblePages[visiblePages.length - 1] < total - 1 && (
        <span className="px-2 text-xs text-slate-400">…</span>
      )}
      {visiblePages.length > 0 && visiblePages[visiblePages.length - 1] < total && (
        <button type="button" onClick={() => goPage(total)} disabled={isDisabled} className="pg-btn inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#cfe5eb] bg-white text-sm font-semibold text-slate-600 transition disabled:opacity-50 hover:bg-[#f7fafb] active:scale-[0.97]">{total}</button>
      )}
      <button
        type="button"
        aria-label="Next page"
        disabled={isDisabled || current >= total}
        onClick={goNext}
        className="pg-btn inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#cfe5eb] bg-white text-sm font-semibold text-[#026381] transition disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#f7fafb] active:scale-[0.97]"
      >
        <ChevronRight size={16} />
      </button>
    </nav>
  );
}
