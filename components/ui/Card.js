"use client";

export function Card({ children, className, header, footer, padded = true }) {
  return (
    <div
      className={`
        rounded-2xl border border-[#E2E8F0] bg-white shadow-sm
        ${padded ? "p-5 sm:p-6" : "p-0"}
        ${className || ""}
      `}
    >
      {header && <div className="mb-4">{header}</div>}
      {children}
      {footer && <div className="mt-4 pt-4 border-t border-[#F1F5F9]">{footer}</div>}
    </div>
  );
}

export function StatCard({ title, value, change, changeType = "positive", icon, subtitle, color = "text-[#0C3D4C]" }) {
  const changeColor = changeType === "positive" ? "text-[#10B981]" : changeType === "negative" ? "text-[#EF4444]" : "text-[#6B7280]";
  return (
    <div className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <p className="text-xs font-medium text-[#6B7280] uppercase tracking-wider">{title}</p>
          <p className="mt-1 text-2xl font-bold text-[#0C3D4C]">{value}</p>
          {subtitle && <p className="text-xs text-[#6B7280]">{subtitle}</p>}
        </div>
        {icon && <div className={`p-2 rounded-lg bg-[#F1F5F9] ${color}`}>{icon}</div>}
      </div>
      {change && (
        <p className={`mt-2 text-xs font-medium flex items-center gap-1 ${changeColor}`}>
          {changeType === "positive" && <span style={{ display: "inline-block", width: 0, height: 0, borderLeft: "4px solid transparent", borderRight: "4px solid transparent", borderTop: "4px solid currentColor" }} />}
          {change}
        </p>
      )}
    </div>
  );
}

export default Card;
