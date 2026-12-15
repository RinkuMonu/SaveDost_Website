"use client";

import { Card } from "../ui";
import { normalizeBenefit, toArray } from "./leadConstants";

export function BenefitsGrid({ benefits }) {
  const items = toArray(benefits).map(normalizeBenefit);
  if (items.length === 0) return null;
  return (
    <div className="mt-6">
      <h3 className="text-sm font-bold text-[#0C3D4C] uppercase tracking-wider mb-3">Why choose us</h3>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((b, i) => (
          <Card key={i} className="rounded-xl border p-4">
            <h4 className="text-sm font-semibold text-[#0C3D4C]">{b.title}</h4>
            <p className="mt-1 text-xs text-slate-600">{b.description}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default BenefitsGrid;
