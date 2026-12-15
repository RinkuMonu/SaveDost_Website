"use client";

import { ShieldCheck } from "lucide-react";
import { formatINR } from "./leadConstants";

export function ProductHero({ product, onApplyClick }) {
  const title = product?.title || "Service";
  const subtitle = product?.subtitle || "Apply online and get expert partner support.";
  const cashback = product?.cashback;
  const ctaLabel = product?.ctaLabel || "Apply now";
  return (
    <div className="rounded-3xl bg-[linear-gradient(135deg,#026381_0%,#0C3D4C_100%)] text-white p-6 sm:p-8 shadow-lg">
      <div className="flex flex-col sm:flex-row sm:items-end gap-4">
        <div className="flex-1">
          {cashback && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#10B981]/20 px-3 py-1 text-[11px] font-bold text-[#10B981]">
              <ShieldCheck size={14} /> Cashback {formatINR(cashback)}
            </span>
          )}
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mt-2">{title}</h1>
          <p className="mt-2 text-sm text-white/90 leading-relaxed">{subtitle}</p>
        </div>
        <div className="flex items-center gap-3">
          <button type="button" onClick={onApplyClick} className="px-6 py-2.5 rounded-xl border border-white text-white font-semibold bg-white/10 hover:bg-white/20 transition-colors">
            {ctaLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductHero;
