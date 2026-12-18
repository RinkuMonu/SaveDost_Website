"use client";

import { ShieldCheck, CheckCircle2, Phone, ArrowRight } from "lucide-react";
import { formatINR } from "./leadConstants";
import { getIllustrationForType } from "./illustrations";

export function ProductHero({ product, onApplyClick, onHowItWorksClick }) {
  const title = product?.title || "Service";
  const tagline = product?.subtitle || product?.title || "Apply online and get expert partner support.";
  const description = product?.description || "Get connected with trusted partners for fast, reliable service at your doorstep.";
  const cashback = product?.cashback;
  const ctaLabel = product?.ctaLabel || "Apply now";
  const IllustrationComp = getIllustrationForType(product?.type);

  const trustChips = [
    { icon: <ShieldCheck size={14} className="text-[#10B981]" />, label: "Secure and private" },
    { icon: <CheckCircle2 size={14} className="text-[#0C3D4C]" />, label: "Partner verified" },
    { icon: <Phone size={14} className="text-[#026381]" />, label: "Track in My Applications" },
  ];

  return (
    <section
      className="relative rounded-3xl bg-gradient-to-br from-[#026381] to-[#0C3D4C] text-white p-6 sm:p-8 shadow-xl overflow-hidden"
    >
      {/* Decorative soft shapes */}
      <div className="absolute -top-12 -right-12 w-64 h-64 bg-[#026381]/20 rounded-full blur-3xl" />
      <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-[#0C3D4C]/20 rounded-full blur-2xl" />

      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center gap-8">
        <div className="flex-1 space-y-5">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold text-white">
              <ArrowRight size={12} /> {ctaLabel}
            </span>
            {cashback && Number(cashback) > 0 && (
              <span className="inline-flex items-center gap-1 rounded-full bg-[#10B981]/20 px-3 py-1 text-[11px] font-bold text-[#10B981]">
                <ShieldCheck size={12} /> Cashback {formatINR(cashback)}
              </span>
            )}
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">{tagline}</h1>
          <p className="text-sm text-white/90 leading-relaxed max-w-lg">{description}</p>
          <div className="flex flex-wrap gap-2">
            {trustChips.map((chip, i) => (
              <div
                key={i}
                className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-xs text-white/90 border border-white/10 backdrop-blur-sm"
              >
                {chip.icon}
                <span>{chip.label}</span>
              </div>
            ))}
          </div>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={onApplyClick}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white text-[#0C3D4C] font-bold shadow-lg hover:bg-[#F1F5F9] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
            >
              {ctaLabel}
            </button>
            <button
              type="button"
              onClick={onHowItWorksClick}
              className="w-full sm:w-auto px-6 py-3 rounded-xl border border-white/30 text-white font-semibold hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              How it works
            </button>
          </div>
        </div>
        <div className="flex-1 flex justify-center sm:justify-end">
          <IllustrationComp className="w-full max-w-[320px] sm:max-w-[360px] opacity-95" />
        </div>
      </div>
    </section>
  );
}

export default ProductHero;
