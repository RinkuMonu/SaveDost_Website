"use client";

export function Tabs({ items, value, onValueChange, className }) {
  return (
    <div className={className || ""}>
      <div className="flex gap-1 border-b border-[#E2E8F0] mb-4">
        {items.map((item) => {
          const active = item.value === value;
          return (
            <button
              key={item.value}
              type="button"
              onClick={() => onValueChange(item.value)}
              className={`-mb-px border-b-2 px-5 py-3 text-sm font-medium transition-colors ${
                active
                  ? "border-[#0C3D4C] text-[#0C3D4C]"
                  : "border-transparent text-[#6B7280] hover:text-[#0C3D4C] hover:bg-[#F8FAFC]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      <div className="animate-fade-in">{items.find((i) => i.value === value)?.children}</div>
    </div>
  );
}

export default Tabs;
