"use client";

export function Skeleton({ className, width = "100%", height = "16px", rounded = "full" }) {
  return (
    <div
      className={`animate-pulse rounded-${rounded} bg-[#E2E8F0] ${className || ""}`}
      style={{ width, height }}
    />
  );
}

export function SkeletonText({ lines = 3, className }) {
  return (
    <div className={`flex flex-col gap-3 ${className || ""}`}>
      {[...Array(lines)].map((_, i) => (
        <Skeleton key={i} width={i === lines - 1 ? "60%" : "100%"} height="14px" rounded="sm" />
      ))}
    </div>
  );
}

export default Skeleton;
