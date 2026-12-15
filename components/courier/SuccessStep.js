"use client";

import { Copy, FileDown, Truck } from "lucide-react";
import { Button, Card } from "../ui";

function formatINR(amount) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(Number(amount) || 0);
}

export default function SuccessStep({ booking, onCopyAWB, onDownloadLabel, onTrackShipment, onBookAgain }) {
  const awb = booking?.awb || booking?.trackingNumber || booking?.shipmentId || "—";
  const courier = booking?.courierName || booking?.courier || "—";
  const price = booking?.amount || booking?.price || 0;
  const pickup = booking?.pickupAddress || {};
  return (
    <Card className="flex min-w-0 flex-col gap-4 items-center text-center sm:text-left">
      <div className="flex items-center justify-center gap-2 rounded-full bg-[#ECFDF5] text-[#10B981] p-3 sm:p-4">
        <Truck size={28} />
      </div>
      <h2 className="text-2xl font-extrabold text-[#0C3D4C]">Booked successfully</h2>
      <p className="text-sm text-[#6B7280]">Your parcel has been booked. Save the AWB number to track your shipment.</p>
      <div className="w-full flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3 rounded-xl border border-[#E2E8F0] bg-white p-3 sm:p-4">
          <span className="text-xs text-[#6B7280] uppercase tracking-wider">AWB Number</span>
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold text-[#0C3D4C] break-all">{awb}</span>
            <button type="button" onClick={onCopyAWB} className="rounded-lg p-2 text-[#6B7280] hover:bg-[#F1F5F9] transition-colors" aria-label="Copy AWB">
              <Copy size={18} />
            </button>
          </div>
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white p-3 sm:p-4">
          <span className="text-xs text-[#6B7280] uppercase tracking-wider">Courier</span>
          <span className="font-semibold text-[#173558]">{courier}</span>
        </div>
        <div className="flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white p-3 sm:p-4">
          <span className="text-xs text-[#6B7280] uppercase tracking-wider">Amount</span>
          <span className="font-semibold text-[#173558]">{formatINR(price)}</span>
        </div>
      </div>
      {pickup && (
        <div className="w-full rounded-xl border border-[#E2E8F0] bg-[#f8fafc] p-4 sm:p-6">
          <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider mb-3">Pickup info</p>
          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 text-sm">
            <div><span className="block text-xs text-[#6B7280]">Name</span><span className="font-semibold text-[#173558]">{pickup.name || "—"}</span></div>
            <div><span className="block text-xs text-[#6B7280]">Phone</span><span className="font-mono text-xs text-[#173558]">{pickup.phone ? `XXXXXX${String(pickup.phone).slice(-4)}` : "—"}</span></div>
            <div><span className="block text-xs text-[#6B7280]">Location</span><span className="font-semibold text-[#173558] break-words">{[pickup.addressLine1, pickup.city, pickup.pincode].filter(Boolean).join(", ") || "—"}</span></div>
          </div>
        </div>
      )}
      <div className="w-full flex flex-col sm:flex-row gap-2">
        <Button onClick={onDownloadLabel} disabled={!booking?.id && !booking?._id && !awb || awb === "—"} className="w-full sm:w-auto">
          <FileDown size={16} /> Download label
        </Button>
        <Button variant="outline" onClick={onTrackShipment} className="w-full sm:w-auto">Track shipment</Button>
        <Button variant="ghost" onClick={onBookAgain} className="w-full sm:w-auto">Book another</Button>
      </div>
    </Card>
  );
}
