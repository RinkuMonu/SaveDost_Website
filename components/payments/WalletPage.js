"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  ArrowRight,
  Check,
  Copy,
  Eye,
  EyeOff,
  IdCard,
  RefreshCw,
  WalletCards,
} from "lucide-react";
import {
  Badge,
  Button,
  Card,
  Drawer,
  ErrorState,
  Input,
  PageHeader,
  Skeleton,
  Select,
  StatCard,
  StatusPill,
  ToastProvider,
} from "../ui";
import {
  formatMoney,
  formatPaymentDate,
  makeIdempotencyKey,
  mapPaymentError,
  paymentApi,
} from "./walletBillApi";

const PRESETS = [100, 500, 1000, 2000, 5000];

function SuccessIcon() {
  return (
    <svg
      className="w-12 h-12 text-[#10B981] mb-4"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M5 13l4 4L19 3"
      />
    </svg>
  );
}

function ErrorIcon() {
  return (
    <svg
      className="w-12 h-12 text-[#EF4444] mb-4"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M6 18L18 6M6 6l12 12"
      />
    </svg>
  );
}

function ReceiptIcon() {
  return (
    <svg className="w-5 h-5 text-[#0C3D4C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707L15.414 5.121a1 1 0 00-.707-.293L13 2H7a2 2 0 00-2 2v14a2 2 0 002 2z"
      />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg className="w-5 h-5 text-[#0C3D4C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
      />
    </svg>
  );
}

function WalletPage() {
  const [balanceAnimated, setBalanceAnimated] = useState(0);
  const [balanceHidden, setBalanceHidden] = useState(false);
  const [transactions, setTransactions] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [pageError, setPageError] = useState("");
  const [historyError, setHistoryError] = useState("");
  const [exporting, setExporting] = useState(false);
  const [duration, setDuration] = useState("30");
  const [statusFilter, setStatusFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({ pages: 1, total: 0 });
  const [refreshVersion, setRefreshVersion] = useState(0);

  const [kycStatus, setKycStatus] = useState("");
  const [kycMonthlyLimit, setKycMonthlyLimit] = useState(0);
  const [kycUsedThisMonth, setKycUsedThisMonth] = useState(0);

  const [showAddMoney, setShowAddMoney] = useState(false);
  const [addAmount, setAddAmount] = useState("");
  const [selectedPreset, setSelectedPreset] = useState(PRESETS[0]);
  const [topUpBusy, setTopUpBusy] = useState(false);
  const [topUpError, setTopUpError] = useState("");
  const [order, setOrder] = useState(null);
  const [paymentResult, setPaymentResult] = useState(null);
  const topUpLock = useRef(false);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerTxn, setDrawerTxn] = useState(null);

  const query = useMemo(() => {
    const params = new URLSearchParams({ page: String(page), limit: "20" });
    const from = duration === "all" ? "" : new Date(Date.now() - Number(duration) * 86400000).toISOString();
    if (from) params.set("from", from);
    if (statusFilter) params.set("status", statusFilter);
    if (typeFilter) params.set("type", typeFilter);
    if (search.trim()) params.set("search", search.trim());
    return params.toString();
  }, [duration, page, search, statusFilter, typeFilter]);

  const loadSummary = useCallback(async () => {
    setPageError("");
    try {
      const res = await paymentApi("wallet/summary");
      const data = res && res.data ? res.data : {};
      const bal = Number(data.balance || 0);
      setBalanceAnimated(bal);
      setBalanceAnimated(bal);
      if (data.monthlyLoaded != null) setKycUsedThisMonth(Number(data.monthlyLoaded));
    } catch (err) {
      setPageError(mapPaymentError(err));
    } finally {
    }
  }, []);

  const loadKycStatus = useCallback(async () => {
    try {
      const res = await paymentApi("kyc/status");
      const data = res && res.data ? res.data : {};
      setKycStatus(data.kycStatus || "none");
      const limits = data.limits || {};
      setKycMonthlyLimit(Number(limits.monthlyLoadLimit || 0));
    } catch {
      setKycStatus("none");
    }
  }, []);

  useEffect(() => {
    loadSummary();
    loadKycStatus();
  }, [loadSummary, loadKycStatus]);

  const loadHistory = useCallback(async () => {
    setHistoryLoading(true);
    setHistoryError("");
    try {
      const res = await paymentApi(`wallet/statement?${query}`);
      const data = Array.isArray(res && res.data) ? res.data : [];
      setTransactions(data);
      setPagination({ pages: res && res.pages ? Number(res.pages) : 1, total: res && res.total ? Number(res.total) : 0 });
    } catch (err) {
      setHistoryError(mapPaymentError(err));
      setTransactions([]);
    } finally {
      setHistoryLoading(false);
    }
  }, [query]);

  useEffect(() => {
    loadHistory();
  }, [loadHistory, refreshVersion]);

  const summary = useMemo(() => {
    let totalAdded = 0;
    let totalSpent = 0;
    let thisMonth = 0;
  const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
    transactions.forEach((t) => {
      const amt = Number(t.amount || 0);
      const isCredit = String(t.transaction_type || t.type || t.direction || "").toLowerCase().includes("credit") || String(t.transaction_type || t.type || t.direction || "").includes("in");
      const d = new Date(t.createdAt).getTime();
      if (isCredit) {
        totalAdded += amt;
        if (d >= monthStart) thisMonth += amt;
      } else {
        totalSpent += amt;
      }
    });
    return { totalAdded, totalSpent, thisMonth };
  }, [transactions]);

  const filtered = useMemo(() => {
    const q = String(search || "").toLowerCase();
    return transactions.filter((t) => {
      const matchesSearch =
        !q ||
        String(t.externalRef || "").toLowerCase().includes(q) ||
        String(t.description || "").toLowerCase().includes(q) ||
        String(t.reference || "").toLowerCase().includes(q);
      const matchesStatus = !statusFilter || String(t.status || "").toLowerCase() === statusFilter.toLowerCase();
      const matchesType = !typeFilter || String(t.transaction_type || t.type || "").toLowerCase() === typeFilter.toLowerCase();
      return matchesSearch && matchesStatus && matchesType;
    });
  }, [transactions, search, statusFilter, typeFilter]);

  const isCredit = (t) =>
    String(t.transaction_type || t.type || t.direction || "").toLowerCase().includes("credit") ||
    String(t.transaction_type || t.type || t.direction || "").includes("in");

  const handleCopy = async (text) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      /* ignore */
    }
  };

  const handleViewDetail = (t) => {
    setDrawerTxn(t);
    setDrawerOpen(true);
  };

  const handlePreset = (amt) => {
    setSelectedPreset(amt);
    setAddAmount(String(amt));
    setTopUpError("");
  };

  const handleAmountChange = (e) => {
    const v = e.target.value.replace(/[^0-9.]/g, "");
    setAddAmount(v);
    setSelectedPreset(null);
    setTopUpError("");
  };

  const amountVal = Number(addAmount || 0);
  const topUpTotal = amountVal;

  const createTopUp = async () => {
    if (!amountVal || amountVal <= 0) {
      setTopUpError("Enter a valid amount.");
      return;
    }
    if (topUpLock.current) return;
    topUpLock.current = true;
    setTopUpBusy(true);
    setTopUpError("");
    try {
      const res = await paymentApi("wallet/topup", {
        method: "POST",
        body: { amount: amountVal, idempotencyKey: makeIdempotencyKey("wallet-topup") },
      });
      const data = res && res.data ? res.data : {};
      setOrder(data);
      setPaymentResult(null);
      if (data.status === "success") {
        setPaymentResult("success");
        setRefreshVersion((v) => v + 1);
      } else if (data.status === "pending") {
        setPaymentResult("pending");
        startPolling();
      } else {
        setPaymentResult("failed");
        setTopUpError(data.message || "Add money failed.");
      }
    } catch (err) {
      setPaymentResult("failed");
      setTopUpError(mapPaymentError(err));
    } finally {
      topUpLock.current = false;
      setTopUpBusy(false);
    }
  };

  let pollTimer = null;
  const startPolling = () => {
    if (pollTimer) clearInterval(pollTimer);
    let polls = 0;
    pollTimer = setInterval(async () => {
      polls += 1;
      if (polls > 24) {
        clearInterval(pollTimer);
        pollTimer = null;
        setPaymentResult("failed");
        setTopUpError("Payment is taking longer than expected. Please check your statement.");
        return;
      }
      try {
        const ref = order && (order.externalRef || order.orderId || "");
        const res = await paymentApi(`wallet/topup/status/${encodeURIComponent(ref)}`, {
          method: "GET",
        });
        const data = res && res.data ? res.data : {};
        const st = String(data.status || "").toLowerCase();
        if (st === "success") {
          clearInterval(pollTimer);
          pollTimer = null;
          setPaymentResult("success");
          setRefreshVersion((v) => v + 1);
        } else if (st === "failed") {
          clearInterval(pollTimer);
          pollTimer = null;
          setPaymentResult("failed");
          setTopUpError(data.message || "Payment failed.");
        }
      } catch {
        // keep polling
      }
    }, 5000);
  };

  useEffect(() => {
    return () => {
      if (pollTimer) clearInterval(pollTimer);
    };
  }, [pollTimer]);

  const retryTopUp = () => {
    setPaymentResult(null);
    createTopUp();
  };

  const exportRows = async () => {
    setExporting(true);
    setHistoryError("");
    try {
      const params = new URLSearchParams(query);
      params.delete("page");
      params.delete("limit");
      const all = await paymentApi(`wallet/statement?${params.toString()}`);
      const rows = Array.isArray(all && all.data) ? all.data : [];
      const csv = [
        ["Date", "Reference", "Description", "Type", "Amount", "Status"],
        ...rows.map((t) => [
          formatPaymentDate(t.createdAt),
          t.externalRef || "",
          t.description || "",
          t.transaction_type || "",
          t.amount || "",
          t.status || "",
        ]),
      ]
        .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","))
        .join("\n");
      const blob = new Blob([csv], { type: "text/csv" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "wallet-statement.csv";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      setHistoryError(mapPaymentError(err));
    } finally {
      setExporting(false);
    }
  };

  const exportPdf = async () => {
    setExporting(true);
    setHistoryError("");
    try {
      const params = new URLSearchParams(query);
      params.delete("page");
      params.delete("limit");
      const all = await paymentApi(`wallet/statement?${params.toString()}`);
      const rows = Array.isArray(all && all.data) ? all.data : [];
      // Simple PDF via browser print
      const win = window.open("", "_blank");
      win.document.write(`
        <html><head><title>Wallet Statement</title>
        <style>body{font-family:system-ui,sans-serif;padding:20px;}table{width:100%;border-collapse:collapse}th,td{border:1px solid #ddd;padding:6px;text-align:left}th{background:#f4f4f4}</style></head>
        <body><h1>Wallet Statement</h1>
        <table><tr><th>Date</th><th>Reference</th><th>Description</th><th>Type</th><th>Amount</th><th>Status</th></tr>
        ${rows.map((t) => `<tr><td>${formatPaymentDate(t.createdAt)}</td><td>${t.externalRef || ""}</td><td>${t.description || ""}</td><td>${t.transaction_type || ""}</td><td>${t.amount || ""}</td><td>${t.status || ""}</td></tr>`).join("")}
        </table></body></html>`);
      win.document.close();
      win.print();
    } catch (err) {
      setHistoryError(mapPaymentError(err));
    } finally {
      setExporting(false);
    }
  };

  const transactionsPage = pagination.pages;

  return (
    <ToastProvider>
      <main className="min-h-screen bg-[#f1f8fa] px-4 py-6 sm:px-6 lg:px-8">
        <PageHeader
          title="My Wallet"
          subtitle="View your balance, add money securely, and review recent activity."
          actions={
            <div className="flex flex-col sm:flex-row gap-2">
              <Link href="/service-payment/bill-payments" className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-[#cfe5eb] bg-white px-4 text-sm font-semibold text-[#026381] hover:bg-[#f1fafb]">
                Pay a bill <ArrowRight size={14} />
              </Link>
            </div>
          }
        />

        {pageError ? (
          <ErrorState title="Unable to load wallet" description={pageError} onRetry={loadSummary} retryLabel="Retry" />
        ) : (
          <>
            <Card
              className="relative overflow-hidden rounded-[26px] bg-[linear-gradient(135deg,#0C3D4C_0%,#026381_100%)] text-white p-5 sm:p-7 shadow-[0_16px_40px_rgba(12,61,76,0.2)]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full animate-[shimmer_3s_infinite] pointer-events-none"></div>
              <div className="relative z-10 flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div className="flex flex-col">
                  <p className="text-sm font-medium text-white/75 uppercase tracking-wider">Available balance</p>
                  <div className="flex items-baseline gap-1 mt-2">
                    <span className="text-4xl font-extrabold sm:text-5xl">
                      {balanceHidden ? "\u2022\u2022\u2022\u2022\u2022\u2022" : formatMoney(balanceAnimated)}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setBalanceHidden((h) => !h)}
                    className="rounded-lg p-2 text-white/80 hover:bg-white/10 transition-colors"
                    aria-label={balanceHidden ? "Show balance" : "Hide balance"}
                  >
                    {balanceHidden ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                  </button>
                  <button
                    type="button"
                    onClick={loadSummary}
                    className="rounded-lg p-2 text-white/80 hover:bg-white/10 transition-colors"
                    aria-label="Refresh balance"
                  >
                    <RefreshCw className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </Card>

            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              <Button onClick={() => setShowAddMoney(true)} fullWidth variant="outline" icon={<WalletCards size={16} />}>
                Add money
              </Button>
              <Button asChild variant="outline" fullWidth icon={<Copy size={16} />}>
                <Link href="/wallet/statement">Statement</Link>
              </Button>
              <Button asChild variant="outline" fullWidth icon={<ArrowRight size={16} />}>
                <Link href="/service-payment/bill-payments">Pay a bill</Link>
              </Button>
            </div>

            {kycStatus && kycMonthlyLimit > 0 && (
              <Card className="mt-4 rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-sm sm:p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <IdCard size={18} className={kycStatus === "verified" ? "text-[#10B981]" : "text-[#F59E0B]"} />
                    <div>
                      <p className="text-sm font-semibold text-[#0C3D4C]">
                        {kycStatus.charAt(0).toUpperCase() + kycStatus.slice(1)} KYC
                      </p>
                      <p className="text-xs text-[#6B7280]">Monthly load limit {formatMoney(kycMonthlyLimit)}</p>
                    </div>
                  </div>
                  {kycStatus !== "verified" ? (
                    <Link href="/identity-checks" className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-[#F59E0B] bg-[#FFF7ED] px-3 py-1.5 text-xs font-bold text-[#92400E] hover:bg-[#FEF3C7]">
                      Complete KYC
                    </Link>
                  ) : (
                    <Badge variant="success">Verified</Badge>
                  )}
                </div>
                <div className="mt-4">
                  <div className="flex justify-between text-xs text-[#6B7280] mb-1">
                    <span>Used this month</span>
                    <span>{formatMoney(kycUsedThisMonth)}</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[#E2E8F0] overflow-hidden">
                    <div
                      className="h-full bg-[#0C3D4C] transition-all duration-700 ease-out"
                      style={{ width: kycMonthlyLimit > 0 ? Math.min(100, (kycUsedThisMonth / kycMonthlyLimit) * 100) : 0 }}
                    ></div>
                  </div>
                </div>
              </Card>
            )}

            <Card className="mt-4 rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-sm sm:p-6">
              <div className="grid gap-4 sm:grid-cols-3">
                <StatCard
                  title="Total added"
                  value={formatMoney(summary.totalAdded)}
                  change="+₹0 this month"
                  changeType="positive"
                  icon={<svg className="w-5 h-5 text-[#10B981]" fill="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0018 0z" /></svg>}
                />
                <StatCard
                  title="Total spent"
                  value={formatMoney(summary.totalSpent)}
                  change="-₹0 this month"
                  changeType="negative"
                  icon={<svg className="w-5 h-5 text-[#EF4444]" fill="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2zm15-4l2 2m0 0l-2-2m2 2l-2 2" /></svg>}
                />
                <StatCard
                  title="This month"
                  value={formatMoney(summary.thisMonth)}
                  icon={<svg className="w-5 h-5 text-[#0C3D4C]" fill="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>}
                />
              </div>
              <div className="mt-6">
                <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider mb-2">Activity trend</p>
                <svg className="w-full h-24" viewBox="0 0 64 32" role="img" aria-label="Activity trend">
                  <defs>
                    <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0C3D4C" />
                      <stop offset="100%" stopColor="#026381" />
                    </linearGradient>
                  </defs>
                  <polyline fill="none" stroke="url(#chartGrad)" strokeWidth="2" points="10,24 18,18 26,22 34,12 42,18 50,10 58,16" className="opacity-90" />
                  {[10, 18, 26, 34, 42, 50, 58].map((x, i) => (
                    <circle key={x} cx={x} cy={[24, 18, 22, 12, 18, 10, 16][i]} r="2" fill="#0C3D4C" />
                  ))}
                </svg>
              </div>
            </Card>
          </>
        )}

        <section className="mt-6">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <h2 className="text-xl font-extrabold text-[#0C3D4C]">Wallet statement</h2>
              <p className="mt-1 text-sm text-slate-600">{pagination.total} transaction{pagination.total === 1 ? "" : "s"} found</p>
            </div>
            <div className="flex flex-wrap items-end gap-2">
              <Select label="Duration" value={duration} onChange={(v) => { setDuration(v); setPage(1); }} options={[
                { value: "7", label: "Last 7 days" },
                { value: "30", label: "Last 30 days" },
                { value: "90", label: "Last 90 days" },
                { value: "365", label: "Last year" },
                { value: "all", label: "All time" },
              ]} />
              <Select label="Status" value={statusFilter} onChange={(v) => { setStatusFilter(v || ""); setPage(1); }} options={[
                { value: "", label: "All statuses" },
                { value: "success", label: "Successful" },
                { value: "pending", label: "Pending" },
                { value: "failed", label: "Failed" },
              ]} />
              <Select label="Type" value={typeFilter} onChange={(v) => { setTypeFilter(v || ""); setPage(1); }} options={[
                { value: "", label: "All types" },
                { value: "credit", label: "Money in" },
                { value: "debit", label: "Money out" },
              ]} />
              <Input id="stmt-search" label="Search" value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} placeholder="Reference, description" className="w-full sm:w-48" autoComplete="off" />
            </div>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#E2E8F0]">
                  <th className="pb-3 font-semibold text-[#6B7280]">Reference</th>
                  <th className="pb-3 font-semibold text-[#6B7280]">Description</th>
                  <th className="pb-3 font-semibold text-[#6B7280] text-right">Amount</th>
                  <th className="pb-3 font-semibold text-[#6B7280]">Status</th>
                  <th className="pb-3 font-semibold text-[#6B7280]">Date</th>
                  <th className="pb-3 font-semibold text-[#6B7280] text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9]">
                {historyLoading ? (
                  <tr><td colSpan={6} className="h-32 flex items-center justify-center text-slate-500 text-xs"><Skeleton width="200" height="10" rounded="full" /></td></tr>
                ) : filtered.length === 0 ? (
                  <tr><td colSpan={6} className="h-32 flex items-center justify-center text-slate-500 text-xs">No transactions match your filters.</td></tr>
                ) : (
                  filtered.map((t) => (
                    <tr key={t.externalRef || t._id || Math.random()} className="hover:bg-[#F8FAFC] group cursor-pointer" onClick={() => handleViewDetail(t)}>
                      <td className="py-4 text-[#374151] text-xs">{t.externalRef || "\u2014"}</td>
                      <td className="py-4 text-[#374151] text-xs">{t.description || "Wallet activity"}</td>
                      <td className="py-4 text-right text-[#374151] text-xs font-medium">{isCredit(t) ? "+" : "-"}{formatMoney(t.amount)}</td>
                      <td className="py-4"><StatusPill status={t.status || "pending"} /></td>
                      <td className="py-4 text-[#374151] text-xs">{formatPaymentDate(t.createdAt)}</td>
                      <td className="py-4 text-right">
                        <button type="button" onClick={(e) => { e.stopPropagation(); handleCopy(t.externalRef || ""); }} className="rounded-lg p-1.5 text-[#0C3D4C] hover:bg-[#F8FAFC]" title="Copy reference"><Copy className="w-4 h-4" /></button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          {historyError && (
            <ErrorState title="Unable to load statement" description={historyError} onRetry={loadHistory} retryLabel="Retry" />
          )}
          <div className="mt-4 flex items-center justify-between">
            <button type="button" disabled={page <= 1 || historyLoading || exporting} onClick={() => setPage((v) => Math.max(1, v - 1))} className="min-h-10 rounded-lg border border-[#d9edf2] px-3 text-sm font-semibold text-[#026381] disabled:opacity-50">Previous</button>
            <span className="text-xs text-slate-600">Page {page} of {transactionsPage}</span>
            <button type="button" disabled={page >= transactionsPage || historyLoading || exporting} onClick={() => setPage((v) => Math.min(transactionsPage, v + 1))} className="min-h-10 rounded-lg border border-[#d9edf2] px-3 text-sm font-semibold text-[#026381] disabled:opacity-50">Next</button>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" disabled={!transactions.length || exporting} onClick={exportRows} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#cfe5eb] px-3 text-xs font-semibold text-[#026381] disabled:opacity-50">
              {exporting ? <RefreshCw className="w-4 h-4 animate-spin" /> : <DownloadIcon />}{exporting ? " Preparing\u2026" : " Export CSV"}
            </button>
            <button type="button" disabled={!transactions.length || exporting} onClick={exportPdf} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#cfe5eb] px-3 text-xs font-semibold text-[#026381] disabled:opacity-50">
              {exporting ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ReceiptIcon />}{" Download PDF"}
            </button>
          </div>
        </section>
      </main>

      <Drawer open={showAddMoney} onClose={() => setShowAddMoney(false)} title="Add money to wallet" className="max-w-lg">
        <form onSubmit={(e) => { e.preventDefault(); createTopUp(); }} className="space-y-5">
          <div className="space-y-3">
            <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider">Amount</p>
            <div className="flex gap-2">
              {PRESETS.map((amt) => (
                <button key={amt} type="button" onClick={() => handlePreset(amt)} className={`flex-1 rounded-xl border px-3 py-2 text-sm font-medium transition-all ${selectedPreset === amt ? "border-[#0C3D4C] bg-[#EFF6FF] text-[#0C3D4C]" : "border-[#CBD5E1] bg-white text-[#374151] hover:border-[#0C3D4C]"}`}>
                  \u20B9{amt}
                </button>
              ))}
            </div>
            <Input id="topup-amount" label="Custom amount (\u20B9)" value={addAmount} onChange={handleAmountChange} placeholder="0" type="text" inputMode="decimal" autoComplete="off" error={topUpError ? topUpError : undefined} className={topUpError ? "border-[#EF4444]" : ""} />
            {topUpError && <p className="text-xs text-[#EF4444] font-medium">{topUpError}</p>}
            <div className="pt-2 border-t border-[#F1F5F9]">
              <div className="flex justify-between text-sm text-[#6B7280]"><span>Amount</span><span>{formatMoney(amountVal)}</span></div>
              <div className="flex justify-between text-sm text-[#6B7280]"><span>Charges</span><span>\u20B90</span></div>
              <div className="flex justify-between text-base font-bold text-[#0C3D4C] pt-1 border-t border-[#F1F5F9]"><span>Total</span><span>{formatMoney(topUpTotal)}</span></div>
            </div>
          </div>
          <button type="submit" disabled={topUpBusy || !amountVal || amountVal <= 0} className="w-full rounded-xl bg-[#0C3D4C] px-4 py-3 text-sm font-bold text-white hover:bg-[#0A3044] disabled:opacity-50 disabled:pointer-events-none transition-colors">
            {topUpBusy ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Check size={16} />}{" Continue securely"}
          </button>
          <p className="text-xs text-[#6B7280]">Your payment is processed securely. A receipt will be issued once the transaction completes.</p>
        </form>
      </Drawer>

      {order && paymentResult && (
        <Drawer open={true} onClose={() => { setOrder(null); setPaymentResult(null); setShowAddMoney(false); }} title={paymentResult === "success" ? "Payment successful" : paymentResult === "pending" ? "Payment in progress" : "Payment failed"} className="max-w-md">
          {paymentResult === "success" ? (
            <>
              <SuccessIcon />
              <h3 className="text-lg font-bold text-[#0C3D4C] text-center mb-1">\u20B9{amountVal} added to your wallet</h3>
              <p className="text-sm text-[#6B7280] text-center mb-4">Reference: {order.externalRef || order.orderId || "\u2014"}</p>
              <Button onClick={() => { setOrder(null); setPaymentResult(null); setShowAddMoney(false); setRefreshVersion((v) => v + 1); }} fullWidth>Done</Button>
            </>
          ) : paymentResult === "pending" ? (
            <>
              <RefreshCw className="w-12 h-12 text-[#0C3D4C] mb-4 animate-spin" />
              <h3 className="text-lg font-bold text-[#0C3D4C] text-center mb-1">We\u2019re processing your payment</h3>
              <p className="text-sm text-[#6B7280] text-center mb-4">Please wait while we confirm the transaction. You can check your statement for updates.</p>
              <Button onClick={() => { setOrder(null); setPaymentResult(null); setShowAddMoney(false); }} fullWidth>Go to statement</Button>
            </>
          ) : (
            <>
              <ErrorIcon />
              <h3 className="text-lg font-bold text-[#0C3D4C] text-center mb-1">Payment failed</h3>
              <p className="text-sm text-[#6B7280] text-center mb-4">{topUpError || "The transaction could not be completed."}</p>
              <div className="flex gap-2">
                <Button onClick={retryTopUp} fullWidth variant="outline">Try again</Button>
                <Button onClick={() => { setOrder(null); setPaymentResult(null); setShowAddMoney(false); }} fullWidth>Contact support</Button>
              </div>
            </>
          )}
        </Drawer>
      )}

      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} title="Transaction details" className="max-w-md">
        {drawerTxn && (
          <div className="space-y-4">
            <div className="flex items-center justify-between"><span className="text-sm text-[#6B7280]">Reference</span><span className="text-sm font-mono font-medium text-[#374151]">{drawerTxn.externalRef || "\u2014"}</span></div>
            <div className="flex items-center justify-between"><span className="text-sm text-[#6B7280]">Description</span><span className="text-sm font-medium text-[#374151]">{drawerTxn.description || "Wallet activity"}</span></div>
            <div className="flex items-center justify-between"><span className="text-sm text-[#6B7280]">Amount</span><span className={`text-sm font-medium ${isCredit(drawerTxn) ? "text-[#10B981]" : "text-[#EF4444]"}`}>{isCredit(drawerTxn) ? "+" : "-"}{formatMoney(drawerTxn.amount)}</span></div>
            <div className="flex items-center justify-between"><span className="text-sm text-[#6B7280]">Status</span><StatusPill status={drawerTxn.status || "pending"} /></div>
            <div className="flex items-center justify-between"><span className="text-sm text-[#6B7280]">Date</span><span className="text-sm font-medium text-[#374151]">{formatPaymentDate(drawerTxn.createdAt)}</span></div>
          </div>
        )}
      </Drawer>
    </ToastProvider>
  );
}

export default WalletPage;
