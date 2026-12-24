"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import { Button, Card, EmptyState, Input, PageHeader, Skeleton, StatusPill } from "../ui";
import { downloadAuthenticatedFile, formatMoney, formatPaymentDate, mapPaymentError, paymentApi } from "./walletBillApi";

export default function BillHistory() {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [dateFilter, setDateFilter] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams();
      if (categoryFilter) params.set("category", categoryFilter);
      if (statusFilter) params.set("status", statusFilter);
      if (dateFilter) params.set("duration", dateFilter);
      if (search) params.set("search", search);
      params.set("page", String(page));
      params.set("limit", "20");
      const res = await paymentApi("bill-payments/history?" + params.toString());
      const data = Array.isArray(res && res.data) ? res.data : [];
      setRows(data);
      setPages(res && res.pages ? Number(res.pages) : 1);
    } catch (err) {
      setError(mapPaymentError(err));
    } finally {
      setLoading(false);
    }
  }, [categoryFilter, statusFilter, dateFilter, search, page]);

  useEffect(() => {
    load();
  }, [load]);

  const filtered = useMemo(() => {
    const q = String(search || "").toLowerCase();
    return rows.filter(function (r) {
      return String(r && r.category || "").toLowerCase().includes(q)
        || String(r && r.consumerNumber || "").toLowerCase().includes(q)
        || String(r && r.externalRef || "").toLowerCase().includes(q);
    });
  }, [rows, search]);

  const downloadReceipt = (id) => {
    downloadAuthenticatedFile("bill-payments/receipt/" + encodeURIComponent(id), "bill-receipt-" + id + ".pdf");
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <PageHeader title="Bill History" subtitle="View your bill payment history and download receipts." />
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} width="100%" height="140" rounded="xl" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-6">
        <PageHeader title="Bill History" subtitle="View your bill payment history and download receipts." />
        <div className="flex items-center justify-center py-20">
          <EmptyState title="Unable to load history" description={error} action={load} actionLabel="Try again" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Bill History"
        subtitle="View your bill payment history and download receipts."
        actions={
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280]" />
            <Input
              id="history-search"
              label=""
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search reference, consumer number, category"
              className="pl-10"
            />
          </div>
        }
      />

      <Card>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider">Category</span>
            <Input
              id="history-category"
              label=""
              value={categoryFilter}
              onChange={(e) => { setCategoryFilter(e.target.value); setPage(1); }}
              placeholder="All categories"
              className="w-full"
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider">Status</span>
            <Input
              id="history-status"
              label=""
              value={statusFilter}
              onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
              placeholder="All statuses"
              className="w-full"
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider">Duration</span>
            <Input
              id="history-duration"
              label=""
              value={dateFilter}
              onChange={(e) => { setDateFilter(e.target.value); setPage(1); }}
              placeholder="All time"
              className="w-full"
            />
          </div>
          <div className="flex items-end gap-2">
            <Button onClick={() => { setCategoryFilter(""); setStatusFilter(""); setDateFilter(""); setSearch(""); setPage(1); }} variant="outline" size="sm">
              Reset
            </Button>
          </div>
        </div>
      </Card>

      {filtered.length === 0 && (
        <EmptyState title="No bill payments found" description="Try adjusting your filters or search." />
      )}

      {filtered.length > 0 && (
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm rounded-xl border border-[#d7e9ed] bg-white shadow-sm">
              <thead>
                <tr className="border-b border-[#E2E8F0]">
                  <th className="pb-3 font-semibold text-[#6B7280]">Reference</th>
                  <th className="pb-3 font-semibold text-[#6B7280]">Category</th>
                  <th className="pb-3 font-semibold text-[#6B7280]">Consumer</th>
                  <th className="pb-3 font-semibold text-[#6B7280] text-right">Amount</th>
                  <th className="pb-3 font-semibold text-[#6B7280]">Status</th>
                  <th className="pb-3 font-semibold text-[#6B7280]">Date</th>
                  <th className="pb-3 font-semibold text-[#6B7280] text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9]">
                {filtered.map((row) => (
                  <tr key={row.externalRef || row._id} className="hover:bg-[#F8FAFC]">
                    <td className="py-4 text-[#374151] text-xs">{row.externalRef || "\u2014"}</td>
                    <td className="py-4 text-[#374151] text-xs">{row.category || "\u2014"}</td>
                    <td className="py-4 text-[#374151] text-xs">{row.consumerNumber || "\u2014"}</td>
                    <td className="py-4 text-right text-[#374151] text-xs font-medium">{formatMoney(row.amount)}</td>
                    <td className="py-4"><StatusPill status={row.status || "pending"} /></td>
                    <td className="py-4 text-[#374151] text-xs">{formatPaymentDate(row.createdAt)}</td>
                    <td className="py-4 text-right">
                      <Button size="sm" variant="outline" onClick={() => downloadReceipt(row.externalRef)}>
                        Receipt
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {pages > 1 && (
        <div className="flex items-center justify-between">
          <Button size="sm" variant="outline" disabled={page <= 1 || loading} onClick={() => setPage(page - 1)}>
            Previous
          </Button>
          <span className="text-xs text-[#6B7280]">Page {page} of {pages}</span>
          <Button size="sm" variant="outline" disabled={page >= pages || loading} onClick={() => setPage(page + 1)}>
            Next
          </Button>
        </div>
      )}
    </div>
  );
}
