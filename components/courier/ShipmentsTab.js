"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Plus, RefreshCw, Truck } from "lucide-react";
import api from "../../lib/api";
import { formatMoney, formatPaymentDate } from "../payments/walletBillApi";
import { Button, Card, ConfirmDialog, EmptyState, Input, Select, Skeleton, StatusPill } from "../ui";

export default function ShipmentsTab({ onTrackAwb, onBookAgain }) {
  const [shipments, setShipments] = useState([]);
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [pages, setPages] = useState(1);
  const [refreshing, setRefreshing] = useState(false);
  const [cancelBusyId, setCancelBusyId] = useState(null);
  const [dialog, setDialog] = useState(null);
  const [refundNotice, setRefundNotice] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.courier.getShipments({ page, status: statusFilter || undefined, search: search || undefined });
      const raw = res?.data;
      const list = Array.isArray(raw) ? raw : Array.isArray(raw?.data) ? raw.data : [];
      const total = Number(raw?.total ?? 0);
      const limit = Number(raw?.limit ?? 10);
      const pageCount = Number(raw?.pages) || (limit > 0 ? Math.max(1, Math.ceil(total / limit)) : 1);
      setShipments(list);
      setPages(Math.max(1, pageCount));
    } catch {
      setShipments([]);
      setPages(1);
    } finally {
      setLoading(false);
    }
  }, [page, statusFilter, search]);

  useEffect(() => { load(); }, [load]);
  useEffect(() => { setPage(1); }, [statusFilter, search]);

  const handleCancel = async (shipment) => {
    const id = shipment.id || shipment._id;
    if (!id) return;
    setCancelBusyId(id);
    try {
      await api.courier.cancelShipment(id);
      const refund = shipment.refund ?? shipment.amount ?? shipment.price ?? 0;
      setRefundNotice(`Refund of ${formatMoney(refund)} initiated to your wallet.`);
      setDialog(null);
      await load();
    } catch {
      setDialog(null);
    } finally {
      setCancelBusyId(null);
    }
  };

  const handleDownloadLabel = async (shipment) => {
    const id = shipment.id || shipment._id;
    const awb = shipment.awb || shipment.trackingNumber || id || "shipment";
    if (!id) return;
    try {
      await api.courier.downloadLabel(id, `label-${awb}.pdf`);
    } catch {}
  };

  const visible = useMemo(() => {
    const q = String(search || "").toLowerCase();
    const st = String(statusFilter || "").toLowerCase();
    return shipments.filter((s) => (!st || String(s.status || "").toLowerCase() === st) && (!q || [s.awb, s.trackingNumber, s.courier, s.courierName, s.pickupPincode, s.deliveryPincode].some((v) => String(v || "").toLowerCase().includes(q))));
  }, [shipments, statusFilter, search]);

  const rowActions = (shipment) => (
    <div className="flex flex-wrap gap-1 lg:justify-end text-right">
      <button type="button" onClick={() => onTrackAwb(shipment.awb || shipment.trackingNumber)} className="min-h-8 px-2 py-1 text-[11px] font-semibold text-[#0C3D4C] hover:bg-[#EFF6FF] rounded-lg transition-colors">Track</button>
      <button type="button" onClick={() => handleDownloadLabel(shipment)} className="min-h-8 px-2 py-1 text-[11px] font-semibold text-[#0C3D4C] hover:bg-[#EFF6FF] rounded-lg transition-colors">Label</button>
      <button type="button" onClick={() => setDialog({ id: shipment.id || shipment._id, awb: shipment.awb || shipment.trackingNumber, shipment })} className="min-h-8 px-2 py-1 text-[11px] font-semibold text-[#DC2626] hover:bg-[#FEF2F2] rounded-lg transition-colors">Cancel</button>
      <button type="button" onClick={() => onBookAgain(shipment)} className="min-h-8 px-2 py-1 text-[11px] font-semibold text-[#0C3D4C] hover:bg-[#EFF6FF] rounded-lg transition-colors">Book again</button>
    </div>
  );

  return (
    <Card className="flex min-w-0 flex-col gap-4">
      <div className="flex items-center gap-2">
        <Truck className="shrink-0 text-[#0C3D4C]" size={20} />
        <h3 className="font-semibold text-[#0C3D4C]">My shipments</h3>
      </div>
      {loading && !shipments.length ? (
        <div className="space-y-3">{[1, 2, 3].map((i) => <Skeleton key={i} width="100%" height="56" rounded="xl" />)}</div>
      ) : null}
      {refreshing && shipments.length ? <Skeleton width="120" height="10" rounded="lg" className="mt-2" /> : null}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <Input id="courier-shipments-search" label="Search AWB" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="AWB number" className="sm:w-64" />
          <Select id="courier-shipments-status" label="Status" value={statusFilter} onChange={setStatusFilter} options={[["", "All"], ["booked", "Booked"], ["picked_up", "Picked up"], ["in_transit", "In transit"], ["out_for_delivery", "Out for delivery"], ["delivered", "Delivered"], ["cancelled", "Cancelled"]]} />
        </div>
        <button type="button" onClick={load} disabled={refreshing || loading} className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-[#0C3D4C] bg-[#0C3D4C] px-4 text-xs font-semibold text-white hover:bg-[#0A3044] disabled:opacity-50">
          <RefreshCw size={16} className={refreshing ? "animate-spin" : ""} /> Refresh
        </button>
      </div>
      {visible.length === 0 ? <EmptyState title="No shipments found" description="Book your first parcel to see it here." icon={<Plus className="text-[#0C3D4C]" size={22} />} /> : null}
      <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white">
        <div className="hidden lg:grid lg:grid-cols-[1.5fr_1.25fr_1.25fr_1fr_0.9fr_0.8fr_1.1fr] gap-2 border-b border-[#F1F5F9] bg-[#F3F9FA] px-4 py-3 text-xs font-bold text-[#416673] uppercase tracking-wider">
          <span>Date</span><span>AWB</span><span>Route</span><span>Courier</span><span className="text-right">Amount</span><span className="text-right">Status</span><span className="text-right">Actions</span>
        </div>
        <div className="divide-y divide-[#F1F5F9]">
          {visible.map((shipment) => {
            const id = shipment.id || shipment._id;
            const awb = shipment.awb || shipment.trackingNumber || id || "—";
            const route = `${shipment.pickupPincode || "—"} \u2192 ${shipment.deliveryPincode || "—"}`;
            return (
              <div key={id} className="lg:grid lg:grid-cols-[1.5fr_1.25fr_1.25fr_1fr_0.9fr_0.8fr_1.1fr] gap-2 border-b border-[#F1F5F9] px-4 py-4 text-sm sm:items-center">
                <span className="text-xs font-mono text-slate-600">{formatPaymentDate(shipment.createdAt)}</span>
                <span className="font-mono text-xs text-[#173558] break-all">{awb}</span>
                <span className="text-xs text-slate-600 break-words">{route}</span>
                <span className="text-xs text-slate-600">{shipment.courierName || shipment.courier || "—"}</span>
                <span className="text-xs font-semibold text-right">\u20B9{Number(shipment.amount || shipment.price || 0).toLocaleString("en-IN")}</span>
                <span className="text-right"><StatusPill status={String(shipment.status || "pending").toLowerCase()} /></span>
                <span className="text-right">{rowActions(shipment)}</span>
              </div>
            );
          })}
        </div>
      </div>
      <div className="border-t border-[#F1F5F9] px-4 py-3 flex items-center justify-between">
        <span className="text-xs text-slate-600">Page {page} of {pages}</span>
        <div className="flex gap-2">
          <button disabled={page <= 1 || loading} onClick={() => setPage((p) => Math.max(1, p - 1))} className="min-h-9 rounded-xl border border-[#CBD5E1] px-3 text-xs font-semibold text-[#0C3D4C] disabled:opacity-40">Prev</button>
          <button disabled={page >= pages || loading} onClick={() => setPage((p) => Math.min(pages, p + 1))} className="min-h-9 rounded-xl border border-[#CBD5E1] px-3 text-xs font-semibold text-[#0C3D4C] disabled:opacity-40">Next</button>
        </div>
      </div>
      <div className="lg:hidden mt-4 space-y-3">
        {visible.map((shipment) => {
          const id = shipment.id || shipment._id;
          const awb = shipment.awb || shipment.trackingNumber || id || "—";
          return (
            <Card key={id} padded={false} className="rounded-xl border border-[#E2E8F0] p-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-xs text-[#6B7280] uppercase tracking-wider">AWB {awb}</p>
                  <p className="font-semibold text-[#173558]">{routeLabel(shipment)}</p>
                  <p className="mt-1 text-xs text-slate-600">{formatPaymentDate(shipment.createdAt)}</p>
                </div>
                <StatusPill status={String(shipment.status || "pending").toLowerCase()} className="font-bold" />
              </div>
              <div className="mt-3 grid gap-2 sm:grid-cols-2 text-xs">
                <div><span className="block text-[#6B7280]">Courier</span><span className="text-slate-600">{shipment.courierName || shipment.courier || "—"}</span></div>
                <div><span className="block text-[#6B7280]">Amount</span><span className="font-semibold text-right">\u20B9{Number(shipment.amount || shipment.price || 0).toLocaleString("en-IN")}</span></div>
              </div>
              <div className="mt-3 flex gap-2">
                <button type="button" onClick={() => onTrackAwb(awb)} className="flex-1 min-h-9 rounded-xl border border-[#0C3D4C] bg-[#0C3D4C] text-[11px] font-bold text-white">Track</button>
                <button type="button" onClick={() => handleDownloadLabel(shipment)} className="min-h-9 rounded-xl border border-[#CBD5E1] px-3 text-[11px] font-semibold text-[#0C3D4C] hover:bg-[#F8FAFC]">Label</button>
                <button type="button" onClick={() => setDialog({ id, awb, shipment })} className="min-h-9 rounded-xl border border-[#CBD5E1] px-3 text-[11px] font-semibold text-[#DC2626] hover:bg-[#FEF2F2]">Cancel</button>
                <button type="button" onClick={() => onBookAgain(shipment)} className="min-h-9 rounded-xl border border-[#CBD5E1] px-3 text-[11px] font-semibold text-[#0C3D4C] hover:bg-[#F8FAFC]">Book again</button>
              </div>
            </Card>
          );
        })}
      </div>
      {refundNotice && <div className="mt-3 rounded-xl border border-[#E2E8F0] bg-[#ECFDF5] p-3 text-sm text-[#10B981]">{refundNotice}</div>}
      {dialog && (
        <ConfirmDialog open={!!dialog} title="Cancel shipment?" description={`Cancel AWB ${dialog.awb}? The paid amount will be refunded to your wallet.`} confirmLabel="Cancel shipment" cancelLabel="No, keep it" loading={cancelBusyId === dialog.id} onConfirm={() => handleCancel(dialog.shipment)} onCancel={() => setDialog(null)} />
      )}
    </Card>
  );
}

function routeLabel(shipment) {
  return `${shipment.pickupPincode || "—"} \u2192 ${shipment.deliveryPincode || "—"}`;
}
