"use client";

import { Check, ShieldCheck, Zap, Target } from "lucide-react";
import { Card } from "../ui";
import { normalizeBenefit, toArray } from "./leadConstants";

const BENEFIT_ICONS = [<Check size={18} className="text-[#0C3D4C]" />, <ShieldCheck size={18} className="text-[#0C3D4C]" />, <Zap size={18} className="text-[#0C3D4C]" />, <Target size={18} className="text-[#0C3D4C]" />];

export function BenefitsGrid({ benefits }) {
  const items = toArray(benefits).map(normalizeBenefit);
  if (items.length === 0) return null;
  return (
    <section className="mt-10">
      <h3 className="section-heading">Why choose us</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((b, i) => (
          <Card key={i} className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 shadow-sm hover:shadow-md transition-all duration-200 group">
            <div className="flex items-center gap-2 mb-3">
              {BENEFIT_ICONS[i % BENEFIT_ICONS.length]}
              <span className="text-xs font-bold text-[#0C3D4C] uppercase tracking-wider">{b.title}</span>
            </div>
            {b.description && <p className="text-sm text-slate-600 leading-relaxed">{b.description}</p>}
          </Card>
        ))}
      </div>
    </section>
  );
}

export default BenefitsGrid;
