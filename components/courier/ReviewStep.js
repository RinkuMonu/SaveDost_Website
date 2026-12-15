"use client";

import { useCallback, useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Lock, WalletCards, ShieldCheck } from "lucide-react";
import { Badge, Button, Card } from "../ui";

function maskPhone(value) {
  const s = String(value || "");
  return s.length <= 4 ? s : `XXXXXX${s.slice(-4)}`;
}

function formatINR(amount) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(Number(amount) || 0);
}

export default function ReviewStep({
  pickupAddress,
  deliveryAddress,
  parcel,
  selectedCourier,
  walletBalance,
  walletLoading,
  kyc,
  kycLoading,
  bookingBusy,
  onPay,
  rateChangeConfirm,
  onConfirmRate,
  onCancelRate,
}) {
  const verified = ["min", "full"].includes(String(kyc?.level || "").toLowerCase()) || String(kyc?.status || kyc?.kycStatus || "").toLowerCase() === "verified";
  const balance = Number(walletBalance || 0);
  const price = Number(selectedCourier?.price || 0);
  const weightKg = Number(parcel.weightKg || 0);
  const insufficient = balance < price && price > 0;
  const kycRequired = !verified;
  const rateChanged = Boolean(rateChangeConfirm);

  const handlePay = useCallback(() => {
    onPay(rateChanged);
  }, [onPay, rateChanged]);

  const summary = useMemo(() => [
    { label: "Pickup", value: pickupAddress ? `${pickupAddress.name || "—"} · ${maskPhone(pickupAddress.phone)}` : "—" },
    { label: "Delivery", value: deliveryAddress ? `${deliveryAddress.name || "—"} · ${maskPhone(deliveryAddress.phone)}` : "—" },
    { label: "Parcel", value: `${weightKg.toFixed(2)} kg · ${parcel.contents || "—"}` },
    { label: "Courier", value: selectedCourier?.name || "—" },
    { label: "Amount", value: formatINR(price) },
  ], [pickupAddress, deliveryAddress, weightKg, parcel.contents, selectedCourier?.name, price]);

  return (
    <Card className="flex min-w-0 flex-col gap-4">
      <div className="flex items-center gap-2">
        <WalletCards className="shrink-0 text-[#0C3D4C]" size={20} />
        <h3 className="font-semibold text-[#0C3D4C]">Review and pay</h3>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {summary.map((item) => (
          <div key={item.label} className="rounded-xl border border-[#E2E8F0] bg-[#f8fafc] p-4">
            <p className="text-xs text-[#6B7280] uppercase tracking-wider">{item.label}</p>
            <p className="mt-1 font-semibold text-[#173558] break-words">{item.value}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <Card padded={false} className="rounded-xl border border-[#E2E8F0] bg-white p-4">
          <div className="flex items-center gap-2">
            <div className={`h-8 w-8 shrink-0 rounded-full flex items-center justify-center ${verified ? "bg-[#ECFDF5] text-[#10B981]" : "bg-[#FFFBEB] text-[#D97706]"}`}>
              {verified ? <ShieldCheck size={16} /> : <Lock size={16} />}
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-[#173558]">KYC status</p>
              <p className="text-xs text-[#6B7280]">{verified ? "Verified" : "KYC not completed"}</p>
            </div>
          </div>
        </Card>
        <Card padded={false} className="rounded-xl border border-[#E2E8F0] bg-white p-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 shrink-0 rounded-full flex items-center justify-center bg-[#ECFDF5] text-[#10B981]">
              <WalletCards size={16} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-[#173558]">Wallet balance</p>
              <p className="text-xs text-[#6B7280]">{walletLoading ? "—" : formatINR(balance)}</p>
            </div>
          </div>
        </Card>
      </div>
      {walletLoading || kycLoading ? (
        <div className="h-32 flex items-center justify-center rounded-xl border-2 border-dashed border-[#CBD5E1]">Loading…</div>
      ) : kycRequired ? (
        <Card className="rounded-xl border border-[#FFFBEB] bg-[#FFFDF2] p-4">
          <div className="flex items-start gap-3">
            <Lock className="shrink-0 mt-1 text-[#D97706]" size={18} />
            <div className="flex-1">
              <p className="text-sm font-bold text-[#0C3D4C]">KYC required to book</p>
              <p className="mt-1 text-sm text-[#6B7280]">Complete your KYC before you can book a shipment.</p>
              <Link href="/identity-checks" className="mt-3 inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-[#0C3D4C] bg-[#0C3D4C] px-5 font-bold text-white text-sm hover:bg-[#0A3044]">Complete KYC <ArrowRight size={16} /></Link>
            </div>
          </div>
        </Card>
      ) : insufficient ? (
        <Card className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-4">
          <div className="flex items-start gap-3">
            <div className="shrink-0 mt-1 text-[#EF4444]">!</div>
            <div className="flex-1">
              <p className="text-sm font-bold text-[#0C3D4C]">Insufficient balance</p>
              <p className="mt-1 text-sm text-[#6B7280]">You need <b>{formatINR(price)}</b> but your wallet balance is <b>{formatINR(balance)}</b>.</p>
              <Link href="/wallet" className="mt-3 inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border border-[#0C3D4C] bg-[#0C3D4C] px-5 font-bold text-white text-sm hover:bg-[#0A3044]">Add money <ArrowRight size={16} /></Link>
            </div>
          </div>
        </Card>
      ) : rateChanged ? (
        <Card className="rounded-xl border border-[#FFFBEB] bg-[#FFFDF2] p-4">
          <div className="flex items-start gap-3">
            <div className="shrink-0 mt-1 text-[#D97706]">!</div>
            <div className="flex-1">
              <p className="text-sm font-bold text-[#0C3D4C]">The courier rate has changed</p>
              <p className="mt-1 text-sm text-[#6B7280]">New price: <b>{formatINR(rateChangeConfirm?.newPrice || price)}</b>. Confirm to book at the new price.</p>
              <div className="mt-3 flex gap-2">
                <Button onClick={onConfirmRate} disabled={bookingBusy} className="text-xs px-4 py-1.5">Confirm and book</Button>
                <button type="button" onClick={onCancelRate} className="min-h-10 rounded-xl border border-[#CBD5E1] px-3 text-xs font-semibold text-[#6B7280] hover:bg-[#F8FAFC] disabled:opacity-50">Cancel</button>
              </div>
            </div>
          </div>
        </Card>
      ) : (
        <div className="pt-1">
          <Button type="button" onClick={handlePay} disabled={bookingBusy || insufficient || price <= 0} fullWidth className="text-sm">
            {bookingBusy ? <span className="flex items-center gap-2">Booking <span className="animate-pulse inline-block w-3 h-3 rounded-full bg-current"></span></span> : `Pay from wallet and book \u2026 ${formatINR(price)}`}
          </Button>
          <p className="mt-2 text-xs text-[#6B7280]">Amount will be deducted from your wallet. Idempotency key is used per attempt to prevent double booking.</p>
        </div>
      )}
    </Card>
  );
}
