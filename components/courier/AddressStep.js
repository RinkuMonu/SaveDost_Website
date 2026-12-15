"use client";

import { useCallback, useRef, useState } from "react";
import { Plus, X, Truck } from "lucide-react";
import { Button, Card, EmptyState, Skeleton } from "../ui";
import { AddressForm } from "./AddressForm";

function maskPhone(value) {
  const s = String(value || "");
  return s.length <= 4 ? s : `XXXXXX${s.slice(-4)}`;
}

const EMPTY_ERRORS = {};

function addressLine(address) {
  return [address?.addressLine1, address?.addressLine2, address?.landmark].filter(Boolean).join(", ") || "—";
}

function AddressSelector({ title, kind, address, onSelect, addresses, loading, busy, onAdd, onSwap }) {
  const [adding, setAdding] = useState(false);
  const selectedRef = useRef(null);

  const handleSelect = useCallback((addressItem) => {
    setAdding(false);
    selectedRef.current = addressItem.id || addressItem._id;
    onSelect(addressItem);
  }, [kind, onSelect]);

  return (
    <Card className="flex min-w-0 flex-col gap-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 shrink-0 rounded-full border border-[#0C3D4C] bg-[#026381] flex items-center justify-center text-white text-xs font-bold">{kind === "pickup" ? "P" : "D"}</div>
          <h3 className="font-semibold text-[#0C3D4C]">{title}</h3>
        </div>
        {address && onSwap && (
          <button type="button" onClick={() => onSwap(kind)} disabled={busy} className="min-h-8 rounded-xl border border-[#CBD5E1] px-2 text-[10px] font-semibold text-[#0C3D4C] hover:bg-[#F8FAFC] disabled:opacity-50">Swap</button>
        )}
      </div>
      {loading ? (
        <div className="space-y-3">{[1, 2].map((i) => <Skeleton key={i} width="100%" height="56" rounded="xl" />)}</div>
      ) : addresses.length === 0 ? (
        <EmptyState title="No saved addresses" description="Add an address to continue." icon={<Truck className="text-[#0C3D4C]" size={18} />} />
      ) : (
        <div className="space-y-2">
          {addresses.map((addressItem, idx) => {
            const checked = selectedRef.current === (addressItem.id || addressItem._id) || (address && addressItem.id === address.id);
            return (
              <button key={`addr-${addressItem.id || addressItem._id || idx}`} type="button" onClick={() => handleSelect(addressItem)} className="w-full flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-colors hover:bg-[#f0fafb] focus:outline-none focus:ring-2 focus:ring-[#0C3D4C] focus:border-transparent disabled:opacity-50" disabled={busy} aria-checked={checked}>
                <div className="flex items-center gap-3">
                  <input type="radio" name={`courier-address-${kind}`} checked={checked} onChange={() => handleSelect(addressItem)} readOnly className="native-choice" />
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-[#173558] truncate">{addressItem.name || "Unnamed address"}</p>
                    <p className="text-xs text-[#6B7280] truncate" title={addressLine(addressItem)}>{addressLine(addressItem)}</p>
                    <p className="mt-0.5 text-xs font-mono text-slate-600">{addressItem.pincode || ""}, {addressItem.city || ""}, {addressItem.state || ""}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="text-xs font-mono text-[#6B7280]">{maskPhone(addressItem.phone)}</span>
                  {addressItem.isDefault && <span className="inline-flex items-center gap-1 rounded-full border border-[#0C3D4C] bg-[#026381]/10 px-2 py-0.5 text-[10px] font-bold text-[#026381]">Default</span>}
                </div>
              </button>
            );
          })}
        </div>
      )}
      <button type="button" onClick={() => setAdding(true)} disabled={busy} className={`inline-flex min-h-10 items-center gap-2 rounded-xl border px-3 text-xs font-semibold transition-colors ${busy ? "border-[#CBD5E1] text-slate-400 disabled:opacity-50" : "border-[#0C3D4C] text-[#026381] hover:bg-[#026381] hover:text-white"}`}>
        {adding ? (<><X size={16} /> Cancel</>) : (<><Plus size={16} /> Add new {kind} address</>)}
      </button>
      {adding && (
        <div className="mt-3 pt-3 border-t border-[#F1F5F9]">
          <AddressForm mode="add" busy={busy} onCancel={() => setAdding(false)} onSave={async (form) => {
            setAdding(false);
            onAdd(kind, form);
          }} errors={EMPTY_ERRORS} />
        </div>
      )}
    </Card>
  );
}

export default function AddressStep({ savedAddresses, addressesLoading, addressesBusy, pickupAddress, deliveryAddress, onSelectPickup, onSelectDelivery, onAddAddress }) {
  const handleSwap = useCallback((kind) => {
    if (kind === "pickup") {
      onSelectPickup(deliveryAddress || null);
    } else {
      onSelectDelivery(pickupAddress || null);
    }
  }, [deliveryAddress, onSelectPickup, pickupAddress, onSelectDelivery]);

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <AddressSelector title="Pickup address" kind="pickup" address={pickupAddress} addresses={savedAddresses} loading={addressesLoading} busy={addressesBusy} onSelect={onSelectPickup} onAdd={onAddAddress} onSwap={handleSwap} />
      <AddressSelector title="Delivery address" kind="delivery" address={deliveryAddress} addresses={savedAddresses} loading={addressesLoading} busy={addressesBusy} onSelect={onSelectDelivery} onAdd={onAddAddress} onSwap={handleSwap} />
    </div>
  );
}
