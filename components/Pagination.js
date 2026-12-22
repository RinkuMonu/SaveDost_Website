"use client";

export default function Pagination({ page = 1, totalPages = 1, disabled = false, onPageChange }) {
  const safeTotal = Math.max(1, Number(totalPages) || 1);
  const safePage = Math.min(safeTotal, Math.max(1, Number(page) || 1));

  const change = (next) => {
    if (!disabled && next >= 1 && next <= safeTotal) onPageChange(next);
  };

  return (
    <nav aria-label="Pagination" className="flex items-center gap-2">
      <button
        type="button"
        aria-label="Previous page"
        disabled={disabled || safePage <= 1}
        onClick={() => change(safePage - 1)}
        className="min-h-11 rounded-xl border border-[#cfe3e8] bg-white px-4 text-sm font-bold text-[#0C3D4C] disabled:cursor-not-allowed disabled:opacity-50"
      >
        Prev
      </button>
      <span className="min-w-24 text-center text-sm font-bold text-[#0C3D4C]">
        Page {safePage} of {safeTotal}
      </span>
      <button
        type="button"
        aria-label="Next page"
        disabled={disabled || safePage >= safeTotal}
        onClick={() => change(safePage + 1)}
        className="min-h-11 rounded-xl border border-[#cfe3e8] bg-white px-4 text-sm font-bold text-[#0C3D4C] disabled:cursor-not-allowed disabled:opacity-50"
      >
        Next
      </button>
    </nav>
  );
}
