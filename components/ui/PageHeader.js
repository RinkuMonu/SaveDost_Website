"use client";

import { ArrowLeft } from "lucide-react";
import { useEffect, useState } from "react";

export function PageHeader({ title, subtitle, breadcrumbs, actions, showBack = true }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="mb-6">
      {mounted && showBack && (
        <div className="flex items-center gap-2 mb-3">
          <button className="inline-flex items-center gap-2 text-sm font-medium text-[#0C3D4C] hover:text-[#0A3044] transition-colors" onClick={() => window.history.back()}>
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
        </div>
      )}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
        <div className="flex flex-col">
          {breadcrumbs && breadcrumbs.length > 0 && (
            <div className="flex items-center gap-1 text-[11px] font-medium text-[#6B7280] mb-1">
              <span className="flex items-center gap-1">
                <span className="text-[#0C3D4C]">Home</span>
                {breadcrumbs.map((b, i) => (
                  <span key={i} className="flex items-center gap-1">
                    <span className="text-[#0C3D4C]">/</span>
                    {b}
                  </span>
                ))}
              </span>
            </div>
          )}
          <h1 className="text-2xl font-bold text-[#0C3D4C] tracking-tight">{title}</h1>
          {subtitle && <p className="text-sm text-[#6B7280] mt-1">{subtitle}</p>}
        </div>
        {actions && <div className="flex items-center gap-2">{actions}</div>}
      </div>
    </div>
  );
}

export default PageHeader;
