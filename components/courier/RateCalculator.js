"use client";

import { useState } from "react";
import { Search, Truck } from "lucide-react";
import api from "../../lib/api";
import { Button, Badge, Card, EmptyState, Input, Skeleton } from "../ui";
import { CourierErrorBox } from "./CourierErrorBox";

export default function RateCalculator({ onBookThisCourier }) {
  const [pickupPincode, setPickupPincode] = useState("");
  const [deliveryPincode, setDeliveryPincode] = useState("");
  const [weightKg, setWeightKg] = useState("");
  const [busy, setBusy] = useState(false);
  const [couriers, setCouriers] = useState([]);
  const [error, setError] = useState(null);

  const PINCODE_REGEX = /^\d{6}$/;

  const checkRates = async () => {
    setError("");
    setCouriers([]);
    if (!PINCODE_REGEX.test(pickupPincode)) { setError("Enter a valid 6-digit pickup pincode."); return; }
    if (!PINCODE_REGEX.test(deliveryPincode)) { setError("Enter a valid 6-digit delivery pincode."); return; }
    const weight = Number(weightKg);
    if (!weight || weight <= 0) { setError("Enter a valid weight greater than 0."); return; }
    setBusy(true);
    try {
      const res = await api.courier.serviceability({ pickupPincode, deliveryPincode, weightKg: weight, length: 10, breadth: 10, height: 10 });
      const data = res?.data || {};
      const list = Array.isArray(data) ? data : Array.isArray(data.couriers) ? data.couriers : [];
      setCouriers(list);
      if (!list.length) setError({ code: "NOT_SERVICEABLE", message: "Delivery is not available for this route. Please try different pincodes.", data: {} });
    } catch (err) {
      if (!err.status && !err.code) {
        setError({ code: "LOAD_ERROR", message: "Could not reach the server. Check your connection and try again.", data: {} });
      } else {
        setError(err);
      }
    } finally {
      setBusy(false);
    }
  };

  return (
    <Card className="flex min-w-0 flex-col gap-4">
      <div className="flex items-center gap-2">
        <Truck className="shrink-0 text-[#0C3D4C]" size={20} />
        <h3 className="font-semibold text-[#0C3D4C]">Rate calculator</h3>
      </div>
      <p className="text-sm text-[#6B7280]">Check which couriers serve your route and compare prices before booking.</p>
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-[#374151]">Pickup pincode <span className="text-[#EF4444] ml-0.5">*</span></label>
          <Input id="courier-calc-pickup" type="tel" inputMode="numeric" maxLength={6} value={pickupPincode} onChange={(e) => setPickupPincode(e.target.value.replace(/\D/g, ""))} placeholder="110001" />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-[#374151]">Delivery pincode <span className="text-[#EF4444] ml-0.5">*</span></label>
          <Input id="courier-calc-delivery" type="tel" inputMode="numeric" maxLength={6} value={deliveryPincode} onChange={(e) => setDeliveryPincode(e.target.value.replace(/\D/g, ""))} placeholder="400001" />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-[#374151]">Weight (kg) <span className="text-[#EF4444] ml-0.5">*</span></label>
          <Input id="courier-calc-weight" type="number" step="0.1" min="0.1" value={weightKg} onChange={(e) => setWeightKg(e.target.value)} inputMode="numeric" placeholder="0.5" />
        </div>
        <div className="flex items-end">
          <Button type="button" onClick={checkRates} disabled={busy} className="w-full py-2.5 whitespace-nowrap">
            {busy ? <span className="flex items-center gap-2"><span className="animate-pulse inline-block w-3 h-3 rounded-full bg-current"></span> Checking</span> : <span className="flex items-center gap-2"><Search size={16} /> Check rates</span>}
          </Button>
        </div>
      </div>
      {error && <CourierErrorBox title="Rate check failed" error={error} onRetry={checkRates} retryLabel="Retry" />}
      {couriers.length > 0 && (
        <div className="pt-2">
          <p className="text-sm font-semibold text-[#10B981]">Delivery available</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {couriers.map((c, idx) => {
              const price = Number(c.price || 0);
              const days = c.etaDays || 0;
              const minPrice = Math.min(...couriers.map((x) => Number(x.price || 0)));
              const minDays = Math.min(...couriers.map((x) => x.etaDays || 999));
              return (
                <Card key={`rate-${c.id || c.name || idx}`} padded={false} className="rounded-xl border p-3 text-center">
                  <p className="text-xs font-semibold text-[#173558]">{c.name || "Courier"}</p>
                  {price === minPrice && <Badge variant="success" className="text-[10px] px-2 mx-auto">Cheapest</Badge>}
                  {days === minDays && price !== minPrice && <Badge variant="info" className="text-[10px] px-2 mx-auto">Fastest</Badge>}
                  <p className="mt-1 font-extrabold text-[#0C3D4C]">\u20B9{price.toLocaleString("en-IN")}</p>
                  <p className="mt-1 text-xs text-[#6B7280]">{days} day{days !== 1 ? "s" : ""} ETA</p>
                  <button type="button" onClick={() => onBookThisCourier?.(c, pickupPincode, deliveryPincode, weightKg)} className="mt-3 w-full rounded-xl border border-[#0C3D4C] bg-[#0C3D4C] px-3 py-2 text-[11px] font-bold text-white hover:bg-[#0A3044] transition-colors">Book this courier</button>
                </Card>
              );
            })}
          </div>
        </div>
      )}
      {busy && !couriers.length && !error && <div className="h-32 flex items-center justify-center"><Skeleton width="40%" height="10" rounded="lg" /></div>}
    </Card>
  );
}
