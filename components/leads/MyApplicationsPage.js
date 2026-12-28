"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import api from "../../lib/api";
import { getClientSession } from "../auth/sessionClient";
import { Button, Card, EmptyState, Skeleton, useToast } from "../ui";
import { LeadFriendlyErrorBox } from "./LeadFriendlyError";
import { StatusChip } from "./StatusChip";
import { ApplicationDrawer } from "./ApplicationDrawer";

const STATUS_OPTIONS = [
  "SUBMITTED",
  "VERIFIED",
  "SENT_TO_PARTNER",
  "IN_PROGRESS",
  "SCHEDULED",
  "COMPLETED",
  "REJECTED",
  "CANCELLED",
];
const PRODUCT_OPTIONS = ["WIFI", "SOLAR", "BANKING", "PAYMENT_SOLUTIONS"];

const PRODUCT_LABELS = {
  WIFI: "Wi-Fi Connection",
  SOLAR: "Solar Installation",
  BANKING: "Banking Services",
  PAYMENT_SOLUTIONS: "Payment Solutions",
};

const UTILITY_LOGIN_URL =
  process.env.NEXT_PUBLIC_UTILITY_LOGIN_URL ||
  "https://utility.finuniques.in/login";

export default function MyApplicationsPage() {
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [applications, setApplications] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedApp, setSelectedApp] = useState(null);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [filterProduct, setFilterProduct] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [search, setSearch] = useState("");
  const [total, setTotal] = useState(0);
  const [session, setSession] = useState(null);
  const searchDebounceRef = useRef(null);

  useEffect(() => {
    let active = true;
    getClientSession().then((s) => {
      if (!active) return;
      setSession(s);
    });
    return () => {
      active = false;
    };
  }, []);

  const loadApplications = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.leads.getLeads({
        page,
        limit,
        productType: filterProduct || undefined,
        status: filterStatus || undefined,
        search: search || undefined,
      });
      const data = res?.data || res || {};
      setApplications(Array.isArray(data) ? data : data.items || data.leads || []);
      setTotal(Array.isArray(data) ? data.length : data.total || data.count || 0);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  }, [page, limit, filterProduct, filterStatus, search]);

  useEffect(() => {
    if (session === null) return;
    if (!session?.authenticated) {
      window.location.assign(UTILITY_LOGIN_URL);
      return;
    }
    loadApplications();
  }, [session, loadApplications]);

  const handleSearchChange = useCallback(
    (value) => {
      setSearch(value);
      setPage(1);
      if (searchDebounceRef.current) clearTimeout(searchDebounceRef.current);
      searchDebounceRef.current = setTimeout(() => {
        loadApplications();
      }, 400);
    },
    [loadApplications]
  );

  useEffect(() => {
    return () => {
      if (searchDebounceRef.current) clearTimeout(searchDebounceRef.current);
    };
  }, []);

  const handleCancel = async (id) => {
    if (!window.confirm("Cancel this application?")) return;
    try {
      await api.leads.cancelLead(id);
      toast("Cancelled", "Application cancelled successfully.");
      loadApplications();
    } catch (err) {
      toast("Error", err.message || "Failed to cancel application.");
    }
  };

  const handleCancelFromDrawer = useCallback(() => {
    loadApplications();
  }, [loadApplications]);

  const dateLabel = (app) => {
    try {
      return new Date(app.createdAt || app.updatedAt).toLocaleDateString();
    } catch {
      return "—";
    }
  };

  const cashbackLabel = (app) => {
    const cb = app.cashbackAmount;
    if (cb != null && cb > 0) {
      return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(cb);
    }
    return "—";
  };

  if (session === null) {
    return (
      <div className="min-h-screen bg-[#f1f8fa] p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-4xl">
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} width="100%" height="56" rounded="xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (error && applications.length === 0) {
    return (
      <div className="min-h-screen bg-[#f1f8fa] p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-3xl">
          <LeadFriendlyErrorBox
            title="Unable to load applications"
            error={error}
            onRetry={loadApplications}
            retryLabel="Try again"
          />
        </div>
      </div>
    );
  }

  if (applications.length === 0) {
    return (
      <div className="min-h-screen bg-[#f1f8fa] p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-2xl">
          <EmptyState
            title="No applications yet"
            description="You haven't submitted any service applications."
            actionLabel="Browse services"
            actionHref="/wifi"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f1f8fa] p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-4xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
          <div>
            <h1 className="text-2xl font-extrabold text-[#0C3D4C]">My Applications</h1>
            <p className="text-sm text-slate-600">Track your service applications</p>
          </div>
          <div className="flex gap-2">
            <Button onClick={loadApplications} size="sm">
              Refresh
            </Button>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-4 mb-6">
          <select
            className="rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0C3D4C]"
            value={filterProduct}
            onChange={(e) => {
              setFilterProduct(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All services</option>
            {PRODUCT_OPTIONS.map((p) => (
              <option key={p} value={p}>
                {PRODUCT_LABELS[p]}
              </option>
            ))}
          </select>
          <select
            className="rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0C3D4C]"
            value={filterStatus}
            onChange={(e) => {
              setFilterStatus(e.target.value);
              setPage(1);
            }}
          >
            <option value="">All statuses</option>
            {STATUS_OPTIONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <input
            className="rounded-xl border border-[#E2E8F0] bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#0C3D4C]"
            placeholder="Search reference…"
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
          />
          <Button
            onClick={() => {
              setFilterProduct("");
              setFilterStatus("");
              setSearch("");
              setPage(1);
            }}
            size="sm"
            variant="outline"
          >
            Clear
          </Button>
        </div>

        {typeof window !== "undefined" && window.innerWidth < 768 ? (
          <div className="space-y-3">
            {applications.map((app) => (
              <Card key={app.id || app.reference} className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <p className="text-xs font-mono font-bold text-[#0C3D4C]">
                      {app.reference || app.id || "—"}
                    </p>
                    <p className="text-sm text-slate-600">
                      {PRODUCT_LABELS[app.productType] || app.productType || "—"}
                    </p>
                  </div>
                  <StatusChip status={app.status} />
                </div>
                <div className="flex justify-between items-center text-xs text-slate-500 mb-3">
                  <span>{dateLabel(app)}</span>
                  <span>Cashback: {cashbackLabel(app)}</span>
                </div>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    onClick={() => {
                      setSelectedApp(app);
                      setDrawerOpen(true);
                    }}
                    size="sm"
                  >
                    View
                  </Button>
                  {(app.status === "SUBMITTED" || app.status === "VERIFIED") && (
                    <Button
                      type="button"
                      onClick={() => handleCancel(app.id || app.reference)}
                      size="sm"
                      variant="outline"
                    >
                      Cancel
                    </Button>
                  )}
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse rounded-xl border border-[#d7e9ed] bg-white shadow-sm">
              <thead>
                <tr className="border-b border-[#E2E8F0] text-xs text-[#6B7280]">
                  <th className="pb-3 font-semibold">Date</th>
                  <th className="pb-3 font-semibold">Reference</th>
                  <th className="pb-3 font-semibold">Service</th>
                  <th className="pb-3 font-semibold">Status</th>
                  <th className="pb-3 font-semibold">Cashback</th>
                  <th className="pb-3 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {applications.map((app) => (
                  <tr
                    key={app.id || app.reference}
                    className="hover:bg-[#F8FAFC] transition-colors"
                  >
                    <td className="py-3 text-xs text-slate-500">{dateLabel(app)}</td>
                    <td className="py-3">
                      <span className="font-mono text-xs text-slate-600">
                        {app.reference || app.id || "—"}
                      </span>
                    </td>
                    <td className="py-3 text-sm text-slate-600">
                      {PRODUCT_LABELS[app.productType] || app.productType || "—"}
                    </td>
                    <td className="py-3">
                      <StatusChip status={app.status} />
                    </td>
                    <td className="py-3 text-xs text-slate-500">{cashbackLabel(app)}</td>
                    <td className="py-3 text-right">
                      <Button
                        type="button"
                        onClick={() => {
                          setSelectedApp(app);
                          setDrawerOpen(true);
                        }}
                        size="sm"
                      >
                        View
                      </Button>
                      {(app.status === "SUBMITTED" || app.status === "VERIFIED") && (
                        <Button
                          type="button"
                          onClick={() => handleCancel(app.id || app.reference)}
                          size="sm"
                          variant="outline"
                        >
                          Cancel
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <div className="mt-6 flex items-center justify-between">
          <p className="text-xs text-slate-600">
            Showing {applications.length} of {total} applications
          </p>
          <div className="flex gap-2">
            <Button
              type="button"
              disabled={page === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              size="sm"
            >
              Prev
            </Button>
            <Button
              type="button"
              disabled={page * limit >= total}
              onClick={() => setPage((p) => p + 1)}
              size="sm"
            >
              Next
            </Button>
          </div>
        </div>

        <ApplicationDrawer
          open={drawerOpen}
          application={selectedApp}
          onClose={() => setDrawerOpen(false)}
          onCancel={handleCancelFromDrawer}
        />
      </div>
    </div>
  );
}
