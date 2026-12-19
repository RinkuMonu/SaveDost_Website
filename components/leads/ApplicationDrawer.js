
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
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
      setDrawerError(null);

      const id = application.id || application._id;
      if (id) {
        loadLead(id);
      }
    }

    if (!open) {
      openRef.current = false;
      setDrawerData(null);
      setCancelOpen(false);
      setDrawerError(null);
    }
  }, [open, application, loadLead]);

  const handleCancel = async () => {
    const id = drawerData?.id || drawerData?._id || application?.id || application?._id;
    if (!id) return;

    setCancelBusy(true);

    try {
      await api.leads.cancelLead(id);
      setCancelOpen(false);
      onClose();
      onCancel?.(drawerData || application);
    } catch (err) {
      setDrawerError(err?.message || "Failed to cancel application.");
    } finally {
      setCancelBusy(false);
    }
  };

  const app = drawerData || application;

  if (!open || !app) return null;

  const reference =
    app.applicationReference || app.reference || app.id || app._id || "—";

  const status = app.status || "SUBMITTED";

  const isCancelable = CANCELABLE_STATUS.includes(
    String(status).toUpperCase()
  );

  const applicant = app.applicant || {};

  const applicantName = applicant.name || app.fullName;
  const applicantMobile = applicant.mobile || app.phone;
  const applicantEmail = applicant.email || app.email;

  const address = app.address || {
    city: app.city,
    state: app.state,
    pincode: app.pincode,
  };

  const cashback =
    app.cashbackAmount != null && app.cashbackAmount > 0
      ? app.cashbackAmount
      : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

      <div
        className="relative mx-4 mb-4 flex max-h-[90vh] w-full max-w-2xl flex-col gap-6 overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:mx-0 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-[#0C3D4C]">
              Application Details
            </h2>
            <p className="mt-1 text-xs text-[#6B7280]">
              Reference: {reference}
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="rounded-lg p-2 text-[#6B7280] hover:bg-[#F1F5F9]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex items-center gap-2">
          <span className="break-all font-mono text-sm font-bold text-[#0C3D4C]">
            {reference}
          </span>
          <ClipboardCopy value={String(reference)} />
        </div>

        {loading && !drawerData && (
          <div className="space-y-3 py-4">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-20 animate-pulse rounded-xl bg-[#E2E8F0]"
              />
            ))}
          </div>
        )}

        {drawerError && (
          <div className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-4">
            <p className="text-sm text-[#B91C1C]">{drawerError}</p>
          </div>
        )}

        {!loading && !drawerError && (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="mb-1 text-xs uppercase tracking-wider text-[#6B7280]">
                  Status
                </p>
                <StatusChip status={status} />
              </div>

              <div>
                <p className="mb-1 text-xs uppercase tracking-wider text-[#6B7280]">
                  Service
                </p>
                <p className="text-sm text-slate-600">
                  {app.productType || "—"}
                </p>
              </div>

              <div>
                <p className="mb-1 text-xs uppercase tracking-wider text-[#6B7280]">
                  Sub-type
                </p>
                <p className="text-sm text-slate-600">
                  {app.subType || "—"}
                </p>
              </div>

              {app.partnerReference && (
                <div>
                  <p className="mb-1 text-xs uppercase tracking-wider text-[#6B7280]">
                    Partner reference
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="break-all text-sm text-slate-600">
                      {app.partnerReference}
                    </span>
                    <ClipboardCopy value={String(app.partnerReference)} />
                  </div>
                </div>
              )}

              {cashback != null && (
                <div>
                  <p className="mb-1 text-xs uppercase tracking-wider text-[#6B7280]">
                    Cashback
                  </p>
                  <p className="text-sm font-semibold text-[#10B981]">
                    +
                    {new Intl.NumberFormat("en-IN", {
                      style: "currency",
                      currency: "INR",
                    }).format(cashback)}
                  </p>
                </div>
              )}
            </div>

            <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
              <p className="mb-3 text-xs uppercase tracking-wider text-[#6B7280]">
                Applicant details
              </p>

              <div className="grid gap-3 text-sm sm:grid-cols-2">
                <div>
                  <span className="block text-xs text-[#6B7280]">Name</span>
                  <span className="text-slate-600">
                    {applicantName || "—"}
                  </span>
                </div>

                <div>
                  <span className="block text-xs text-[#6B7280]">Mobile</span>
                  <span className="font-mono text-slate-600">
                    {applicantMobile
                      ? maskPhone(String(applicantMobile))
                      : "—"}
                  </span>
                </div>

                <div className="sm:col-span-2">
                  <span className="block text-xs text-[#6B7280]">Email</span>
                  <span className="break-all text-slate-600">
                    {applicantEmail || "—"}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-4">
              <p className="mb-2 text-xs uppercase tracking-wider text-[#6B7280]">
                Address
              </p>

              <p className="text-sm text-slate-600">
                {[
                  address?.addressLine1,
                  address?.addressLine2,
                  address?.landmark,
                  address?.city,
                  address?.state,
                  address?.pincode,
                ]
                  .filter(Boolean)
                  .join(", ") || "—"}
              </p>
            </div>

            <StatusTimeline
              statusHistory={app.statusHistory}
              currentStatus={status}
            />

            <div className="flex flex-wrap gap-3">
              {isCancelable && (
                <Button
                  type="button"
                  onClick={() => setCancelOpen(true)}
                  variant="outline"
                >
                  Cancel application
                </Button>
              )}

              <a
                href="/contact"
                className="flex items-center justify-center rounded-xl border border-[#0C3D4C] px-4 py-2 font-semibold text-[#0C3D4C] transition-colors hover:bg-[#0C3D4C] hover:text-white"
              >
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
