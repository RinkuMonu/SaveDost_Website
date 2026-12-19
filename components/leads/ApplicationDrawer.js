"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import api from "../../lib/api";
import { Button } from "../ui";
import { ClipboardCopy } from "../courier/ClipboardCopy";
import { ConfirmDialog } from "../ui/ConfirmDialog";
import { StatusChip } from "./StatusChip";
import { StatusTimeline } from "./StatusTimeline";
import { maskPhone } from "./leadConstants";

const CANCELABLE_STATUS = ["SUBMITTED", "VERIFIED"];

export function ApplicationDrawer({ open, application, onClose, onCancel }) {
  const [drawerData, setDrawerData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [drawerError, setDrawerError] = useState(null);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [cancelBusy, setCancelBusy] = useState(false);
  const openRef = useRef(false);

  const loadLead = useCallback(async (id) => {
    setLoading(true);
    setDrawerError(null);
    try {
      const res = await api.leads.getLead(id);
      const data = res?.data || res || null;
      setDrawerData(data);
    } catch (err) {
      setDrawerError(err?.message || "Failed to load application details.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (open && application && !openRef.current) {
      openRef.current = true;
      setDrawerData(application);
      if (application.id) {
        loadLead(application.id);
      }
    }
    if (!open) {
      openRef.current = false;
      setCancelOpen(false);
    }
  }, [open, application, loadLead]);

  const handleCancel = async () => {
    if (!drawerData?.id) return;
    setCancelBusy(true);
    try {
      await api.leads.cancelLead(drawerData.id);
      setCancelOpen(false);
      onClose();
      onCancel?.();
    } catch (err) {
      setCancelBusy(false);
      setDrawerError(err?.message || "Failed to cancel application.");
    } finally {
      setCancelBusy(false);
    }
  };

  const app = drawerData || application;
  if (!open || !app) return null;

  const isCancelable = CANCELABLE_STATUS.includes(String(app.status || "").toUpperCase());
  const cashback = app.cashbackAmount != null && app.cashbackAmount > 0 ? app.cashbackAmount : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={(e) => e.stopPropagation()} />
      <div className="relative w-full max-w-2xl bg-white rounded-t-3xl shadow-2xl p-6 sm:p-8 flex flex-col gap-6 mx-4 sm:mx-0 mb-4" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-2">
          <h2 className="text-xl font-extrabold text-[#0C3D4C]">Application Details</h2>
          <Button type="button" variant="outline" onClick={onClose} size="sm">Close</Button>
        </div>

        {loading && !drawerData && (
          <div className="space-y-3 py-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-20 rounded-xl bg-[#E2E8F0] animate-pulse" />
            ))}
          </div>
        )}

        {!loading && drawerError && (
          <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-4">
            <p className="text-sm text-[#6B7280]">{drawerError}</p>
          </div>
        )}

        {!loading && !drawerError && (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs text-[#6B7280] uppercase tracking-wider mb-1">Reference</p>
                <div className="flex items-center gap-2 mb-4">
                  <span className="font-mono font-bold text-[#0C3D4C] break-all">{app.reference || app.id || "—"}</span>
                  <ClipboardCopy value={String(app.reference || app.id || "")} />
                </div>
              </div>
              <div>
                <p className="text-xs text-[#6B7280] uppercase tracking-wider mb-1">Status</p>
                <StatusChip status={app.status} />
              </div>
              <div>
                <p className="text-xs text-[#6B7280] uppercase tracking-wider mb-1">Service</p>
                <p className="text-sm text-slate-600">{app.productType || "—"}</p>
              </div>
              <div>
                <p className="text-xs text-[#6B7280] uppercase tracking-wider mb-1">Sub-type</p>
                <p className="text-sm text-slate-600">{app.subType || "—"}</p>
              </div>
              {app.partnerReference && (
                <div>
                  <p className="text-xs text-[#6B7280] uppercase tracking-wider mb-1">Partner reference</p>
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-slate-600 break-all">{app.partnerReference}</span>
                    <ClipboardCopy value={String(app.partnerReference)} />
                  </div>
                </div>
              )}
              {cashback != null && (
                <div>
                  <p className="text-xs text-[#6B7280] uppercase tracking-wider mb-1">Cashback</p>
                  <p className="text-sm font-semibold text-[#10B981]">+{new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(cashback)}</p>
                </div>
              )}
            </div>

            <div className="bg-[#F8FAFC] rounded-xl border border-[#E2E8F0] p-4">
              <p className="text-xs text-[#6B7280] uppercase tracking-wider mb-2">Applicant details</p>
              <div className="grid gap-2 sm:grid-cols-2 text-sm">
                <div>
                  <span className="block text-xs text-[#6B7280]">Name</span>
                  <span className="text-slate-600">{app.applicant?.name || "—"}</span>
                </div>
                <div>
                  <span className="block text-xs text-[#6B7280]">Mobile</span>
                  <span className="text-sm text-slate-600 font-mono">{maskPhone(app.applicant?.mobile || "")}</span>
                </div>
                <div className="col-span-2">
                  <span className="block text-xs text-[#6B7280]">Email</span>
                  <span className="text-slate-600">{app.applicant?.email || "—"}</span>
                </div>
              </div>
            </div>

            <div className="bg-[#F8FAFC] rounded-xl border border-[#E2E8F0] p-4">
              <p className="text-xs text-[#6B7280] uppercase tracking-wider mb-2">Address</p>
              <p className="text-sm text-slate-600">{[
                app.address?.addressLine1,
                app.address?.addressLine2,
                app.address?.landmark,
                app.address?.city,
                app.address?.state,
                app.address?.pincode,
              ].filter(Boolean).join(", ") || "—"}</p>
            </div>

            <StatusTimeline statusHistory={app.statusHistory} currentStatus={app.status} />

            <div className="flex gap-3">
              {isCancelable && (
                <Button type="button" onClick={() => setCancelOpen(true)} variant="outline">
                  Cancel application
                </Button>
              )}
              <a href="/contact" className="flex items-center justify-center gap-2 px-4 py-2 rounded-xl border border-[#0C3D4C] text-[#0C3D4C] font-semibold hover:bg-[#0C3D4C] hover:text-white transition-colors">
                Contact support
              </a>
            </div>
          </>
        )}
      </div>

      <ConfirmDialog
        open={cancelOpen}
        title="Cancel application?"
        description="Are you sure you want to cancel this application?"
        confirmLabel="Cancel"
        cancelLabel="No, keep it"
        loading={cancelBusy}
        onConfirm={handleCancel}
        onCancel={() => setCancelOpen(false)}
      />
    </div>
  );
}

export default ApplicationDrawer;
