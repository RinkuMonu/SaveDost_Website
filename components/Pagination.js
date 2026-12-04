"use client";

function pageRange(current, total) {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = new Set([1, total, current - 1, current, current + 1]);
  const out = [];
  let prev = 0;
  for (let i = 1; i <= total; i++) {
    if (!pages.has(i)) continue;
    if (prev && i - prev > 1) out.push("...");
    out.push(i);
    prev = i;
  }
  return out;
}

export default function Pagination({ page, totalPages, onPageChange, disabled = false }) {
  if (!totalPages || totalPages <= 1) return null;
  const current = Math.min(Math.max(1, page), totalPages);
  const pages = pageRange(current, totalPages);
  const btn = "inline-flex h-10 min-w-10 items-center justify-center rounded-xl border px-3 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-45";

  return (
    <nav aria-label="Pagination" className="w-full">
      <div className="hidden items-center justify-center gap-2 sm:flex">
        <button type="button" aria-label="Previous page" disabled={disabled || current <= 1} onClick={() => onPageChange(current - 1)} className={`${btn} border-[#cfe5eb] text-[#026381] hover:bg-[#f7fafb]`}>Previous</button>
        {pages.map((p, i) => p === "..." ? (
          <span key={`e-${i}`} className="px-1 text-slate-400">...</span>
        ) : (
          <button key={p} type="button" aria-label={`Page ${p}`} aria-current={p === current ? "page" : undefined} disabled={disabled} onClick={() => onPageChange(p)} className={`${btn} ${p === current ? "border-[#026381] bg-[#026381] text-white" : "border-[#cfe5eb] text-[#026381] hover:bg-[#f7fafb]"}`}>{p}</button>
        ))}
        <button type="button" aria-label="Next page" disabled={disabled || current >= totalPages} onClick={() => onPageChange(current + 1)} className={`${btn} border-[#cfe5eb] text-[#026381] hover:bg-[#f7fafb]`}>Next</button>
      </div>
      <div className="flex items-center justify-between gap-3 sm:hidden">
        <button type="button" aria-label="Previous page" disabled={disabled || current <= 1} onClick={() => onPageChange(current - 1)} className={`${btn} border-[#cfe5eb] text-[#026381] hover:bg-[#f7fafb]`}>Previous</button>
        <span className="text-sm font-medium text-slate-600">Page {current} of {totalPages}</span>
        <button type="button" aria-label="Next page" disabled={disabled || current >= totalPages} onClick={() => onPageChange(current + 1)} className={`${btn} border-[#cfe5eb] text-[#026381] hover:bg-[#f7fafb]`}>Next</button>
      </div>
    </nav>
  );
}
