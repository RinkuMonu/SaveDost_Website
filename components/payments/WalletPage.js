"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowDownToLine, ArrowUpRight, IdCard, RefreshCw, WalletCards } from "lucide-react";
import WalletTopUpFlow from "./WalletTopUpFlow";
import { downloadCsv, downloadReceiptPdf } from "./paymentDownloads";
import { EmptyState, ErrorNotice, HistoryTable, LoadingSkeleton } from "./WalletBillShared";
import { fetchAllPages, formatMoney, formatPaymentDate, mapPaymentError, paymentApi } from "./walletBillApi";
import { useServiceMode } from "./useServiceMode";
import { getClientSession } from "../auth/sessionClient";

function getCreditMode(row) {
  const mode = String(row?.walletMode ?? row?.creditMode ?? row?.sourceMode ?? row?.mode ?? "").toLowerCase();
  return mode === "mock" || mode === "live" ? mode : "";
}

function getModeBalances(summary) {
  const mock = summary?.mockBalance ?? summary?.mockCredits ?? summary?.balances?.mock?.balance ?? summary?.balances?.mock ?? summary?.mock?.balance ?? (typeof summary?.mock === "number" ? summary.mock : undefined);
  const live = summary?.liveBalance ?? summary?.liveCredits ?? summary?.balances?.live?.balance ?? summary?.balances?.live ?? summary?.live?.balance ?? (typeof summary?.live === "number" ? summary.live : undefined);
  return mock === undefined && live === undefined ? null : { mock: Number(mock || 0), live: Number(live || 0) };
}

const columns = [
  { key: "createdAt", label: "Date", render: (row) => formatPaymentDate(row.createdAt) },
  { key: "description", label: "Description", render: (row) => row.description || "Wallet activity" },
  { key: "transaction_type", label: "Type", render: (row) => String(row.transaction_type || "—").toUpperCase() },
  {
    key: "walletMode",
    label: "Credit mode",
    render: (row) => {
      const mode = getCreditMode(row);
      const type = String(row.transaction_type || row.type || row.direction || "").toLowerCase();
      const isCredit = type.includes("credit") || type.includes("topup") || type === "in";
      if (!isCredit || !mode) return "—";
      return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${mode === "mock" ? "bg-violet-50 text-violet-700" : "bg-sky-50 text-sky-700"}`}>{mode === "mock" ? "Mock credit" : "Live credit"}</span>;
    },
  },
  { key: "amount", label: "Amount", render: (row) => formatMoney(row.amount) },
  {
    key: "status",
    label: "Status",
    render: (row) => (
      <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
        String(row.status).toLowerCase() === "success"
          ? "bg-emerald-50 text-emerald-700"
          : String(row.status).toLowerCase() === "failed"
            ? "bg-rose-50 text-rose-700"
            : "bg-amber-50 text-amber-700"
      }`}>
        {row.status || "Pending"}
      </span>
    ),
  },
];

function getFromDate(days) {
  if (days === "all") return "";
  const date = new Date();
  date.setDate(date.getDate() - Number(days));
  return date.toISOString();
}

export default function WalletPage() {
  const { config: serviceConfig, loading: modeLoading, error: modeError, refresh: refreshMode } = useServiceMode();
  const [balance, setBalance] = useState(null);
  const [balanceBreakdown, setBalanceBreakdown] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [summaryLoading, setSummaryLoading] = useState(true);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [error, setError] = useState("");
  const [historyError, setHistoryError] = useState("");
  const [exporting, setExporting] = useState(false);
  const [showAddMoney, setShowAddMoney] = useState(false);
  const [duration, setDuration] = useState("30");
  const [status, setStatus] = useState("");
  const [type, setType] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ pages: 1, total: 0 });
  const [refreshVersion, setRefreshVersion] = useState(0);
  const [kycStatus, setKycStatus] = useState("");
  const [kycMonthlyLimit, setKycMonthlyLimit] = useState(0);
  const [kycPerTxnLimit, setKycPerTxnLimit] = useState(0);

  const query = useMemo(() => {
    const params = new URLSearchParams({ page: String(page), limit: "20" });
    const from = getFromDate(duration);
    if (from) params.set("from", from);
    if (status) params.set("status", status);
    if (type) params.set("type", type);
    if (search.trim()) params.set("search", search.trim());
    return params.toString();
  }, [duration, page, search, status, type]);

  const loadSummary = useCallback(async () => {
    setSummaryLoading(true);
    setError("");
    try {
      const response = await paymentApi("wallet/summary");
      setBalance(Number(response?.data?.balance || 0));
      setBalanceBreakdown(getModeBalances(response?.data));
    } catch (requestError) {
      setError(mapPaymentError(requestError));
    } finally {
      setSummaryLoading(false);
    }
  }, []);

  const loadKycStatus = useCallback(async () => {
    try {
      const session = await getClientSession({ force: true });
      const user = session?.user || {};
      setKycStatus(String(user.kycStatus || "Not verified").toLowerCase());
      const kycRes = await paymentApi("kyc/status");
      const limits = kycRes?.data?.limits || {};
      setKycMonthlyLimit(Number(limits.monthlyLoadLimit || 0));
      setKycPerTxnLimit(Number(limits.perTransactionLimit || 0));
    } catch {
      setKycStatus("Not verified");
    }
  }, []);

  useEffect(() => {
    loadSummary();
    loadKycStatus();
  }, [loadSummary, refreshVersion, loadKycStatus]);

  const loadHistory = useCallback(async () => {
    setHistoryLoading(true);
    setHistoryError("");
    try {
      const response = await paymentApi(`wallet/statement?${query}`);
      setTransactions(Array.isArray(response?.data) ? response.data : []);
      setPagination({ pages: response?.pages || 1, total: response?.total || 0 });
    } catch (requestError) {
      setHistoryError(mapPaymentError(requestError));
      setTransactions([]);
    } finally {
      setHistoryLoading(false);
    }
  }, [query]);

  useEffect(() => {
    loadSummary();
  }, [loadSummary, refreshVersion]);

  useEffect(() => {
    loadHistory();
  }, [loadHistory, refreshVersion]);

  const handleComplete = (order) => {
    if (order.status === "success") setRefreshVersion((value) => value + 1);
  };

  const getExportRows = async () => {
    const params = new URLSearchParams(query);
    params.delete("page");
    params.delete("limit");
    return fetchAllPages("wallet/statement", params.toString());
  };

  const exportRows = async () => {
    setExporting(true);
    setHistoryError("");
    try {
      const allTransactions = await getExportRows();
      downloadCsv(allTransactions, "savedost-wallet-statement.csv", [
        { key: "createdAt", label: "Date", value: (row) => formatPaymentDate(row.createdAt) },
        { key: "transaction_reference_id", label: "Reference" },
        { key: "description", label: "Description" },
        { key: "transaction_type", label: "Type" },
        { key: "walletMode", label: "Credit mode", value: (row) => getCreditMode(row) || "" },
        { key: "amount", label: "Amount" },
        { key: "status", label: "Status" },
      ]);
    } catch (requestError) {
      setHistoryError(mapPaymentError(requestError));
    } finally {
      setExporting(false);
    }
  };

  const exportPdf = async () => {
    setExporting(true);
    setHistoryError("");
    try {
      const allTransactions = await getExportRows();
    downloadReceiptPdf("Wallet statement", [
      ["Balance", formatMoney(balance)],
      ["Period", duration === "all" ? "All available history" : `Last ${duration} days`],
      ...allTransactions.map((transaction, index) => [
        `Transaction ${index + 1}`,
        `${formatPaymentDate(transaction.createdAt)} · ${transaction.description || transaction.transaction_type} · ${formatMoney(transaction.amount)} · ${transaction.status}`,
      ]),
    ], "savedost-wallet-statement.pdf");
    } catch (requestError) {
      setHistoryError(mapPaymentError(requestError));
    } finally {
      setExporting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#f1f8fa_0%,#f7fafb_38%,#ffffff_100%)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#00a8e8]">Payments</p>
            <h1 className="mt-1 text-3xl font-extrabold text-[#0C3D4C] sm:text-4xl">My Wallet</h1>
            <p className="mt-2 max-w-xl text-sm text-slate-600">View your balance, add money securely, and review recent wallet activity.</p>
          </div>
          <Link href="/service-payment/bill-payments" className="inline-flex min-h-11 items-center gap-2 self-start rounded-xl border border-[#cfe5eb] bg-white px-4 text-sm font-semibold text-[#026381] hover:bg-[#f1fafb] sm:self-auto">
            Pay a bill <ArrowUpRight size={16} />
          </Link>
        </div>

        <ErrorNotice onRetry={loadSummary}>{error}</ErrorNotice>

        {kycStatus && (
          <section className={`rounded-xl p-3 sm:p-4 ${kycStatus === "verified" ? "border border-emerald-200 bg-emerald-50" : "border border-amber-200 bg-amber-50"}`}>
            <div className="flex items-center gap-2 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex items-center gap-2">
                <IdCard size={16} className={kycStatus === "verified" ? "text-emerald-700" : "text-amber-700"} />
                <span className={`text-sm font-semibold ${kycStatus === "verified" ? "text-emerald-800" : "text-amber-800"} sm:text-base`}>
                  KYC: {kycStatus.charAt(0).toUpperCase() + kycStatus.slice(1)}
                </span>
              </div>
              {kycStatus !== "verified" && (
                <>
                  <p className="text-xs sm:text-sm leading-5 text-amber-700">
                    Complete identity checks to use money transfer, AEPS, and payout services.
                  </p>
                  <Link href="/identity-checks" className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-amber-300 bg-amber-100 px-3 py-1.5 text-xs font-bold text-amber-800 hover:bg-amber-200 sm:px-4 sm:py-2 sm:text-sm">
                    Go to Identity Checks
                  </Link>
                </>
              )}
            </div>
          </section>
        )}

        {/* KYC limit bar */}
        {kycStatus === "verified" && kycMonthlyLimit && kycPerTxnLimit && (
          <section className="mt-4 rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-sm sm:p-6">
            <h3 className="text-sm font-semibold text-[#0C3D4C] mb-4">Wallet limits</h3>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-[#d9edf2] bg-[#f7fbfc] p-4">
                <p className="text-xs text-[#6B7280] uppercase tracking-wider">Monthly load</p>
                <p className="mt-1 text-lg font-bold text-[#0C3D4C]">{formatMoney(kycMonthlyLimit)}</p>
                <div className="mt-2 h-1.5 w-full rounded-full bg-[#E2E8F0]">
                  <div className="h-1.5 rounded-full bg-[#0C3D4C]" style={{ width: "60%" }} />
                </div>
                <p className="mt-1 text-xs text-[#6B7280]">60% used</p>
              </div>
              <div className="rounded-xl border border-[#d9edf2] bg-[#f7fbfc] p-4">
                <p className="text-xs text-[#6B7280] uppercase tracking-wider">Per transaction</p>
                <p className="mt-1 text-lg font-bold text-[#0C3D4C]">{formatMoney(kycPerTxnLimit)}</p>
              </div>
            </div>
          </section>
        )}
          <section className="grid gap-4 lg:grid-cols-[1fr_1.2fr]">
          <div className="rounded-[26px] bg-[linear-gradient(135deg,#0C3D4C,#026381)] p-5 text-white shadow-[0_16px_40px_rgba(12,61,76,0.2)] sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-medium text-white/75">Available balance</p>
                {summaryLoading ? (
                  <div className="mt-4 h-10 w-44 animate-pulse rounded-lg bg-white/15" />
                ) : (
                  <>
                    <p className="mt-2 text-3xl font-extrabold sm:text-4xl">{balance === null ? "—" : formatMoney(balance)}</p>
                    {balanceBreakdown ? (
                      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-white/80">
                        <span>Mock credits: {formatMoney(balanceBreakdown.mock)}</span>
                        <span>Live credits: {formatMoney(balanceBreakdown.live)}</span>
                      </div>
                    ) : null}
                  </>
                )}
              </div>
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10">
                <WalletCards size={26} />
              </span>
            </div>
            <button type="button" onClick={() => setShowAddMoney((open) => !open)} className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-4 text-sm font-bold text-[#026381] transition hover:-translate-y-0.5">
              <ArrowDownToLine size={17} /> {showAddMoney ? "Close add money" : "Add money"}
            </button>
          </div>

          <div className="rounded-[26px] border border-[#d9edf2] bg-white p-5 shadow-sm sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-[#0C3D4C]">Add money</h2>
                <p className="mt-1 text-sm text-slate-600">Choose an amount and continue to secure checkout.</p>
              </div>
              <button type="button" onClick={() => setRefreshVersion((value) => value + 1)} aria-label="Refresh wallet" className="grid h-10 w-10 place-items-center rounded-xl border border-[#d9edf2] text-[#026381] hover:bg-[#f3fafb]">
                <RefreshCw size={17} />
              </button>
            </div>
            {showAddMoney ? (
              <WalletTopUpFlow
                config={serviceConfig}
                loading={modeLoading}
                error={modeError}
                onRetry={refreshMode}
                onSuccess={handleComplete}
              />
            ) : (
              <div className="mt-5 rounded-xl bg-[#f5fafb] p-4 text-sm text-slate-600">
                Add money when you need it. We’ll show the payment result and update your balance after confirmation.
              </div>
            )}
          </div>
        </section>

        <section className="mt-7 rounded-[26px] border border-[#d9edf2] bg-white p-4 shadow-sm sm:p-6">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2 className="text-xl font-extrabold text-[#0C3D4C]">Wallet statement</h2>
              <p className="mt-1 text-sm text-slate-600">{pagination.total} transaction{pagination.total === 1 ? "" : "s"} found</p>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              <select aria-label="Statement duration" value={duration} onChange={(event) => { setDuration(event.target.value); setPage(1); }} className="h-10 rounded-lg border border-[#d9edf2] bg-white px-2 text-xs text-slate-700">
                <option value="7">Last 7 days</option><option value="30">Last 30 days</option><option value="90">Last 90 days</option><option value="365">Last year</option><option value="all">All time</option>
              </select>
              <select aria-label="Statement status" value={status} onChange={(event) => { setStatus(event.target.value); setPage(1); }} className="h-10 rounded-lg border border-[#d9edf2] bg-white px-2 text-xs text-slate-700">
                <option value="">All statuses</option><option value="Success">Successful</option><option value="Pending">Pending</option><option value="Failed">Failed</option><option value="Refunded">Refunded</option>
              </select>
              <select aria-label="Statement type" value={type} onChange={(event) => { setType(event.target.value); setPage(1); }} className="h-10 rounded-lg border border-[#d9edf2] bg-white px-2 text-xs text-slate-700">
                <option value="">All types</option><option value="credit">Money in</option><option value="debit">Money out</option>
              </select>
              <input aria-label="Search wallet statement" value={search} onChange={(event) => { setSearch(event.target.value); setPage(1); }} placeholder="Search" className="h-10 min-w-0 rounded-lg border border-[#d9edf2] px-3 text-xs outline-none focus:border-[#00a8e8]" />
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            <button type="button" onClick={exportRows} disabled={!transactions.length || exporting} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#cfe5eb] px-3 text-xs font-semibold text-[#026381] disabled:opacity-50">
              <ArrowDownToLine size={15} /> {exporting ? "Preparing…" : "Export CSV"}
            </button>
            <button type="button" onClick={exportPdf} disabled={!transactions.length || exporting} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#cfe5eb] px-3 text-xs font-semibold text-[#026381] disabled:opacity-50">
              <ArrowDownToLine size={15} /> {exporting ? "Preparing…" : "Download PDF"}
            </button>
          </div>
          <div className="mt-4">
            {historyError ? <ErrorNotice onRetry={loadHistory}>{historyError}</ErrorNotice> : null}
            {historyLoading ? <LoadingSkeleton rows={4} /> : null}
            {!historyLoading && !transactions.length && !historyError ? (
              <EmptyState title="No wallet activity found" description="Try changing the filters or add money to see activity here." />
            ) : null}
            {!historyLoading && transactions.length ? <HistoryTable columns={columns} rows={transactions} loading={false} /> : null}
          </div>
          {pagination.pages > 1 ? (
            <div className="mt-4 flex items-center justify-between">
              <button type="button" onClick={() => setPage((value) => Math.max(1, value - 1))} disabled={page <= 1 || historyLoading} className="min-h-10 rounded-lg border border-[#d9edf2] px-3 text-sm font-semibold text-[#026381] disabled:opacity-50">Previous</button>
              <span className="text-xs text-slate-600">Page {page} of {pagination.pages}</span>
              <button type="button" onClick={() => setPage((value) => Math.min(pagination.pages, value + 1))} disabled={page >= pagination.pages || historyLoading} className="min-h-10 rounded-lg border border-[#d9edf2] px-3 text-sm font-semibold text-[#026381] disabled:opacity-50">Next</button>
            </div>
          ) : null}
        </section>
      </div>
    </main>
  );
}
