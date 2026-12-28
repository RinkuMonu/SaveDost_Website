"use client";

import { useState } from "react";
import { AlertCircle, LoaderCircle, ReceiptText, X } from "lucide-react";

export function ErrorNotice({ children, onRetry }) {
  if (!children) return null;
  return (
    <div role="alert" className="flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
      <AlertCircle size={18} className="mt-0.5 shrink-0" />
      <div className="flex-1">{children}</div>
      {onRetry ? (
        <button type="button" onClick={onRetry} className="shrink-0 font-semibold underline">
          Try again
        </button>
      ) : null}
    </div>
  );
}

export function LoadingSkeleton({ rows = 3 }) {
  return (
    <div aria-label="Loading" className="space-y-3">
      {Array.from({ length: rows }, (_, index) => (
        <div key={index} className="h-16 animate-pulse rounded-xl bg-[#e8f1f3]" />
      ))}
    </div>
  );
}

export function EmptyState({ title, description, action }) {
  return (
    <div className="rounded-2xl border border-dashed border-[#b8d5dd] bg-[#f7fbfc] px-5 py-10 text-center">
      <ReceiptText size={30} className="mx-auto text-[#4f8a9a]" />
      <h3 className="mt-3 font-bold text-[#0C3D4C]">{title}</h3>
      <p className="mx-auto mt-1 max-w-md text-sm text-slate-600">{description}</p>
      {action}
    </div>
  );
}

export function HistoryTable({ columns, rows, loading, emptyTitle, emptyDescription, rowKey }) {
  if (loading) return <LoadingSkeleton rows={4} />;
  if (!rows.length) {
    return (
      <EmptyState
        title={emptyTitle || "Nothing to show yet"}
        description={emptyDescription || "Your activity will appear here when available."}
      />
    );
  }
  return (
    <div className="overflow-x-auto rounded-2xl border border-[#d9edf2] bg-white">
      <table className="w-full min-w-[650px] border-collapse text-left text-sm rounded-xl border border-[#d7e9ed] bg-white shadow-sm">
        <thead className="bg-[#f3f9fa] text-xs uppercase tracking-wide text-[#416673]">
          <tr>
            {columns.map((column) => (
              <th key={column.label} className="px-4 py-3 font-semibold">
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#e7f0f2]">
          {rows.map((row, index) => (
            <tr key={rowKey ? rowKey(row) : row._id || row.id || index} className="text-[#24444f]">
              {columns.map((column) => (
                <td key={column.label} className="px-4 py-3 align-middle">
                  {column.render ? column.render(row) : row[column.key] ?? "—"}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ConfirmDialog({ open, title, description, children, confirmLabel, busy, onCancel, onConfirm }) {
  if (!open) return null;
  return (
    <div
      className="fixed inset-0 z-[1200] flex items-center justify-center bg-slate-950/50 p-4"
      role="presentation"
      onMouseDown={(event) => event.target === event.currentTarget && !busy && onCancel()}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl sm:p-6"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 id="confirm-dialog-title" className="text-lg font-bold text-[#0C3D4C]">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
            {children ? <div className="mt-4">{children}</div> : null}
          </div>
          <button type="button" onClick={onCancel} disabled={busy} aria-label="Close dialog" className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-50">
            <X size={18} />
          </button>
        </div>
        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button type="button" onClick={onCancel} disabled={busy} className="min-h-11 rounded-xl border border-[#cfe5eb] px-4 text-sm font-semibold text-[#026381] disabled:opacity-50">
            Cancel
          </button>
          <button type="button" onClick={onConfirm} disabled={busy} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00a8e8] to-[#026381] px-4 text-sm font-bold text-white disabled:opacity-60">
            {busy ? <LoaderCircle size={16} className="animate-spin" /> : null}
            {busy ? "Please wait…" : confirmLabel || "Confirm"}
          </button>
        </div>
      </section>
    </div>
  );
}
