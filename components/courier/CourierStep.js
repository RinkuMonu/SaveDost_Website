"use client";

import { useMemo } from "react";
import { ArrowRight, ChevronDown, Truck } from "lucide-react";
import { Badge, Button, Card, EmptyState, ErrorState, Skeleton } from "../ui";

function formatETA(days, dateLabel) {
  return `Estimated delivery: ${days} day${days !== 1 ? "s" : ""} ${dateLabel ? `· by ${dateLabel}` : ""}`;
}

export default function CourierStep({ couriers, loading, error, selectedCourier, onSelect, sortBy, onSortChange, onRetry }) {
  const sorted = useMemo(() => {
    const list = [...(couriers || [])];
    if (sortBy === "speed") list.sort((a, b) => (a.etaDays || 999) - (b.etaDays || 999) || Number(a.price || 0) - Number(b.price || 0));
    else list.sort((a, b) => Number(a.price || 0) - Number(b.price || 0) || (a.etaDays || 999) - (b.etaDays || 999));
    if (!list.length) return list;
    const minPrice = Math.min(...list.map((c) => Number(c.price || 0)));
    const minDays = Math.min(...list.map((c) => c.etaDays || 999));
    return list.map((c) => ({ ...c, cheapest: Number(c.price || 0) === minPrice, fastest: (c.etaDays || 999) === minDays }));
  }, [couriers, sortBy]);

  const today = new Date();
  const etaLabel = (days) => {
    const d = new Date(today); d.setDate(d.getDate() + Number(days || 0));
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  };

  if (loading) {
    return (
      <div className="space-y-3">{[1, 2, 3].map((i) => (
        <Card key={i} padded={false} className="min-w-0">
          <div className="p-5 sm:p-6 flex flex-col gap-4">
            <Skeleton width="32%" height="10" rounded="lg" />
            <Skeleton width="48%" height="14" rounded="lg" />
            <div className="flex gap-3"><Skeleton width="40%" height="10" rounded="lg" /><Skeleton width="20%" height="10" rounded="lg" /></div>
            <Skeleton width="100%" height="10" rounded="lg" />
          </div>
        </Card>
      ))}</div>
    );
  }

  if (error) {
    return <ErrorState title="Unable to load couriers" description={error} onRetry={onRetry} retryLabel="Retry" />;
  }

  if (!sorted.length) {
    return <EmptyState title="No couriers available for this route" description="Try different pincodes or parcel details." icon={<Truck className="text-[#0C3D4C]" size={24} />} />;
  }

  return (
    <Card className="flex min-w-0 flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-semibold text-[#0C3D4C]">Choose a courier</h3>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={() => onSortChange("price")} className={`text-xs px-3 py-1.5 ${sortBy === "price" ? "bg-[#0C3D4C] text-white" : ""}`}><ChevronDown size={14} /> Sort by price</Button>
          <Button variant="outline" size="sm" onClick={() => onSortChange("speed")} className={`text-xs px-3 py-1.5 ${sortBy === "speed" ? "bg-[#0C3D4C] text-white" : ""}`}><Truck size={14} /> Sort by speed</Button>
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {sorted.map((courier, idx) => {
          const price = Number(courier.price || 0);
          const days = courier.etaDays || 0;
          return (
            <Card key={`courier-${courier.id || courier._id || courier.name || idx}`} padded={false} className={`cursor-pointer rounded-2xl border px-4 py-4 transition-colors hover:border-[#0C3D4C] hover:shadow-md ${selectedCourier && (selectedCourier.id || selectedCourier._id) === (courier.id || courier._id) ? "border-[#0C3D4C] bg-[#f0fafb]" : "border-transparent"}`} onClick={() => onSelect(courier)} role="option" aria-selected={Boolean(selectedCourier && (selectedCourier.id || selectedCourier._id) === (courier.id || courier._id))}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-[#173558]">{courier.name || "Courier"}</p>
                    {courier.cheapest && <Badge variant="success" className="text-[10px] px-2">Cheapest</Badge>}
                    {courier.fastest && !courier.cheapest && <Badge variant="info" className="text-[10px] px-2">Fastest</Badge>}
                  </div>
                  <p className="mt-1 text-xs text-[#6B7280]">{formatETA(days, etaLabel(days))}</p>
                </div>
                <div className="text-right">
                  <p className="font-extrabold text-[#0C3D4C]">\u20B9{price.toLocaleString("en-IN")}</p>
                  <p className="text-[10px] text-[#6B7280]">Final rate</p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[#F1F5F9] pt-3">
                <span className="text-xs text-[#6B7280]">Select to proceed</span>
                <ArrowRight className="w-4 h-4 text-[#0C3D4C]" />
              </div>
            </Card>
          );
        })}
      </div>
    </Card>
  );
}
