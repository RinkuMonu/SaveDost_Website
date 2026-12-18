"use client";

import { Check, ShieldCheck, Zap, Target, LifeBuoy, RefreshCw } from "lucide-react";
import { Card } from "../ui";
import { normalizeBenefit, toArray } from "./leadConstants";

const BENEFIT_ICONS = [<Check size={18} className="text-[#0C3D4C]" />, <ShieldCheck size={18} className="text-[#0C3D4C]" />, <Zap size={18} className="text-[#0C3D4C]" />, <Target size={18} className="text-[#0C3D4C]" />, <LifeBuoy size={18} className="text-[#0C3D4C]" />, <RefreshCw size={18} className="text-[#0C3D4C]" />];

export function BenefitsGrid({ benefits }) {
  const items = toArray(benefits).map(normalizeBenefit);
  if (items.length === 0) return null;
  return (
    <section className="mt-8 bg-white rounded-3xl border border-[#E2E8F0] shadow-sm overflow-hidden">
      <div className="px-6 sm:px-8 py-5 border-b border-[#F1F5F9] bg-[#F8FAFC]">
        <h3 className="text-sm font-bold text-[#0C3D4C] uppercase tracking-wider">Why choose us</h3>
      </div>
      <div className="grid gap-4 p-4 sm:p-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.map((b, i) => (
          <Card key={i} className="rounded-xl border-transparent p-5 transition-all duration-200 hover:border-[#0C3D4C] hover:shadow-md group">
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
