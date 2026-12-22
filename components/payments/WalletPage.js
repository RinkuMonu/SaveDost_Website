"use client";

import PaymentAppModal from "./PaymentAppModal";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowDownLeft, ArrowDownToLine, ArrowRight, BarChart3, CalendarDays,
  Check, ChevronDown, Copy, Eye, EyeOff, FileDown, FileText, Inbox, Minus, Plus,
  RefreshCw, Search, ShieldCheck, WalletCards,
} from "lucide-react";
import { Button, Drawer, ErrorState, Input, Skeleton, StatusPill, ToastProvider } from "../ui";
import { fetchAllPages, formatPaymentDate, makeIdempotencyKey, mapPaymentError, paymentApi } from "./walletBillApi";

const PRESETS = [100, 500, 1000, 2000];
const formatINR = (amount) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(Number(amount) || 0);
const creditTxn = (txn) => String(txn.transaction_type || txn.type || txn.direction || "").toLowerCase().includes("credit");
const refOf = (txn) => txn.transaction_reference_id || txn.externalRef || txn.reference || txn._id || "—";

function WalletPage() {
  const [balance, setBalance] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [pageError, setPageError] = useState("");
  const [balanceHidden, setBalanceHidden] = useState(false);
  const [kyc, setKyc] = useState(null);
  const [duration, setDuration] = useState("30");
  const [statusFilter, setStatusFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [showAddMoney, setShowAddMoney] = useState(false);
  const [amount, setAmount] = useState("");
  const [selectedPreset, setSelectedPreset] = useState(PRESETS[0]);
  const [topUpBusy, setTopUpBusy] = useState(false);
  const [showPaymentApp, setShowPaymentApp] = useState(false);
  const [topUpError, setTopUpError] = useState("");
  const [topUpApiError, setTopUpApiError] = useState(null);
  const [topUpConfig, setTopUpConfig] = useState(null);
  const [paymentResult, setPaymentResult] = useState(null);
  const [order, setOrder] = useState(null);
  const [exporting, setExporting] = useState(false);
  const pollRef = useRef(null);
  const createLockRef = useRef(false);

  const loadWallet = useCallback(async (isRefresh = false) => {
    setPageError("");
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    try {
      const [summary, rows, kycResponse] = await Promise.all([
        paymentApi("wallet/summary"),
        fetchAllPages("wallet/statement", ""),
        paymentApi("kyc/status"),
      ]);
      setBalance(Number(summary?.data?.balance || 0));
      setTransactions(Array.isArray(rows) ? rows : []);
      setKyc(kycResponse?.data || null);
      try {
        const configResponse = await paymentApi("config/public");
        setTopUpConfig(configResponse?.data?.walletTopUp || null);
      } catch {
        setTopUpConfig(null);
      }
    } catch (error) {
      setPageError(mapPaymentError(error));
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => { loadWallet(); }, [loadWallet]);
  useEffect(() => {
    const refreshKyc = () => { loadWallet(true); };
    window.addEventListener("finunique:kyc-status-updated", refreshKyc);
    return () => window.removeEventListener("finunique:kyc-status-updated", refreshKyc);
  }, [loadWallet]);
  useEffect(() => () => { if (pollRef.current) clearInterval(pollRef.current); }, []);

  const filtered = useMemo(() => {
    const from = duration === "all" ? 0 : Date.now() - Number(duration) * 86400000;
    const needle = search.trim().toLowerCase();
    return transactions.filter((txn) => {
      const date = new Date(txn.createdAt || 0).getTime();
      const status = String(txn.status || "").toLowerCase();
      const type = String(txn.transaction_type || txn.type || "").toLowerCase();
      return date >= from
        && (!statusFilter || status === statusFilter)
        && (!typeFilter || type === typeFilter)
        && (!needle || [refOf(txn), txn.description].some((value) => String(value || "").toLowerCase().includes(needle)));
    }).sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
  }, [transactions, duration, statusFilter, typeFilter, search]);

  const totals = useMemo(() => {
    const monthStart = new Date(); monthStart.setDate(1); monthStart.setHours(0, 0, 0, 0);
    return transactions.reduce((result, txn) => {
      if (String(txn.status || "").toLowerCase() !== "success") return result;
      const value = Number(txn.amount || 0);
      const monthTxn = new Date(txn.createdAt || 0) >= monthStart;
      if (creditTxn(txn)) { result.added += value; if (monthTxn) result.monthAdded += value; }
      else { result.spent += value; if (monthTxn) result.monthSpent += value; }
      if (monthTxn) result.monthActivity += value;
      return result;
    }, { added: 0, spent: 0, monthAdded: 0, monthSpent: 0, monthActivity: 0 });
  }, [transactions]);

  const currentKycLimits = kyc?.limits?.[kyc?.level || "none"];
  const monthlyLimit = Number(currentKycLimits?.monthlyLoadLimit || 0);
  const usedThisMonth = totals.monthAdded;
  const verified = ["min", "full"].includes(String(kyc?.level || "").toLowerCase()) || String(kyc?.status || kyc?.kycStatus || "").toLowerCase() === "verified";
  const pageSize = 10;
  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const visibleRows = filtered.slice((page - 1) * pageSize, page * pageSize);
  useEffect(() => { setPage(1); }, [duration, statusFilter, typeFilter, search]);

  const createTopUp = async (event) => {
    event?.preventDefault();
    const numericAmount = Number(amount);
    const minimumAmount = Number(topUpConfig?.minimumAmount || 10);
    const maximumAmount = Number(topUpConfig?.maximumAmount || 2000);
    if (!Number.isSafeInteger(numericAmount) || numericAmount < minimumAmount || numericAmount > maximumAmount) { setTopUpError(`Enter a whole-rupee amount between ${formatINR(minimumAmount)} and ${formatINR(maximumAmount)}.`); return; }
    if (createLockRef.current) return;
    createLockRef.current = true;
    setTopUpBusy(true); setTopUpError(""); setTopUpApiError(null);
    try {
      const response = await paymentApi("wallet/topups", { method: "POST", body: { amount: numericAmount, idempotencyKey: makeIdempotencyKey("wallet-topup") } });
      const data = response?.data || {};
      setOrder(data);
      const status = String(data.status || "").toLowerCase();
      if (status === "success") { setPaymentResult("success"); await loadWallet(true); }
      else if (status === "failed") { setPaymentResult("failed"); setTopUpError(data.failureReason || data.message || "Payment failed."); }
      else if (status === "pending") {
        if (data.mode === "live" && data.checkoutAction && data.checkoutFields) {
          const action = new URL(data.checkoutAction);
          if (action.protocol !== "https:") throw new Error("Secure payment checkout is unavailable.");
          const checkoutForm = document.createElement("form");
          checkoutForm.method = "POST";
          checkoutForm.action = action.toString();
          Object.entries(data.checkoutFields).forEach(([name, value]) => {
            if (typeof value !== "string" && typeof value !== "number") return;
            const input = document.createElement("input");
            input.type = "hidden";
            input.name = name;
            input.value = String(value);
            checkoutForm.appendChild(input);
          });
          document.body.appendChild(checkoutForm);
          checkoutForm.submit();
          return;
        }
        setPaymentResult("pending");
        if (pollRef.current) clearInterval(pollRef.current);
        let attempts = 0;
        pollRef.current = setInterval(async () => {
          attempts += 1;
          if (attempts > 24) { clearInterval(pollRef.current); setTopUpError("Payment is still pending. Refresh status or check your statement."); return; }
          try {
            const ref = data.orderId;
            const result = await paymentApi(`wallet/topups/${encodeURIComponent(ref || "")}`);
            setTopUpApiError(null);
            const state = String(result?.data?.status || "").toLowerCase();
            if (["success", "failed"].includes(state)) {
              clearInterval(pollRef.current);
              setPaymentResult(state);
              if (state === "success") await loadWallet(true);
              else setTopUpError(result?.data?.failureReason || result?.data?.message || "Payment failed.");
            }
          } catch (statusError) { setTopUpApiError(statusError); }
        }, 5000);
      } else { setPaymentResult("pending"); }
    } catch (error) { setTopUpApiError(error); }
    finally { setTopUpBusy(false); createLockRef.current = false; }
  };

  const createTopUpApp = (event) => {
    event?.preventDefault();
    const value = Number(amount);
    const min = Number(topUpConfig?.minimumAmount || 10);
    const max = Number(topUpConfig?.maximumAmount || 2000);
    if (topUpBusy) return;
    if (!Number.isSafeInteger(value) || value < min || value > max) {
      setTopUpError(`Enter an amount between ${min} and ${max}.`);
      return;
    }
    setTopUpError("");
    setShowPaymentApp(true);
  };

  const retryTopUpStatus = async () => {
    if (!order?.orderId) return;
    setTopUpApiError(null);
    try {
      const response = await paymentApi(`wallet/topups/${encodeURIComponent(order.orderId)}`);
      const updated = response?.data || {};
      setOrder(updated);
      const status = String(updated.status || "").toLowerCase();
      if (status === "success") { setPaymentResult("success"); setTopUpError(""); await loadWallet(true); }
      else if (status === "failed") { setPaymentResult("failed"); setTopUpError(updated.failureReason || updated.message || "Payment failed."); }
      else { setPaymentResult("pending"); setTopUpError("Payment is still pending. Check again shortly."); }
    } catch (error) { setTopUpApiError(error); }
  };

  const exportCsv = () => {
    setExporting(true);
    try {
      const rows = [["Date", "Reference", "Description", "Type", "Amount", "Status"], ...filtered.map((txn) => [formatPaymentDate(txn.createdAt), refOf(txn), txn.description || "", txn.transaction_type || "", txn.amount || "", txn.status || ""])];
      const csv = rows.map((row) => row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")).join("\n");
      const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
      const anchor = document.createElement("a"); anchor.href = url; anchor.download = "wallet-statement.csv"; anchor.click(); URL.revokeObjectURL(url);
    } finally { setExporting(false); }
  };

  const exportPdf = () => window.print();
  const amountNumber = Number(amount || 0);
  const kycLabel = String(kyc?.status || kyc?.kycStatus || "unverified");
  const trendRows = transactions.filter((txn) => String(txn.status || "").toLowerCase() === "success");
  const chartDays = Array.from({ length: 14 }, (_, index) => {
    const day = new Date(); day.setDate(day.getDate() - (13 - index)); day.setHours(0, 0, 0, 0);
    const next = new Date(day); next.setDate(day.getDate() + 1);
    const sameDay = trendRows.filter((txn) => new Date(txn.createdAt) >= day && new Date(txn.createdAt) < next);
    return { label: day.toLocaleDateString("en-IN", { day: "numeric" }), added: sameDay.filter(creditTxn).reduce((sum, txn) => sum + Number(txn.amount || 0), 0), spent: sameDay.filter((txn) => !creditTxn(txn)).reduce((sum, txn) => sum + Number(txn.amount || 0), 0) };
  });
  const hasChartData = chartDays.some((day) => day.added || day.spent);

  return (
    <ToastProvider>
      <PaymentAppModal
        open={showPaymentApp}
        onClose={() => setShowPaymentApp(false)}
        service="Wallet Add Money"
      />
      <main className="wallet-shell min-h-screen bg-[#f4f9fc] px-4 py-6 pb-24 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-5">
          <header className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-[#087695] shadow-sm ring-1 ring-sky-100"><WalletCards size={30} /></span>
              <div><h1 className="text-2xl font-extrabold text-[#10294b] sm:text-3xl">My Wallet</h1><p className="text-sm text-slate-600">View your balance, add money securely, and review recent activity.</p></div>
            </div>
            <button onClick={() => loadWallet(true)} disabled={refreshing || loading} className="inline-flex min-h-12 items-center gap-2 rounded-full border border-sky-200 bg-white px-5 font-semibold text-[#08627f] hover:bg-sky-50 disabled:opacity-60"><RefreshCw size={18} className={refreshing ? "animate-spin" : ""} />Refresh</button>
          </header>

          {pageError ? <ErrorState title="Unable to load wallet" description={pageError} onRetry={() => loadWallet()} retryLabel="Retry" /> : <>
            <section className="grid gap-3 md:grid-cols-2 lg:grid-cols-[2.25fr_1fr_1fr_1fr]">
              <article className="wallet-card flex min-w-0 flex-col justify-between gap-5 rounded-3xl border border-sky-100 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg sm:flex-row sm:items-center sm:p-7">
                <div className="min-w-0"><div className="flex items-center gap-2"><span className="rounded-full bg-cyan-100 px-3 py-1 text-sm font-bold text-cyan-900">Available Balance</span><button className="grid h-9 w-9 place-items-center rounded-full bg-cyan-50 text-cyan-800" onClick={() => setBalanceHidden((hidden) => !hidden)} aria-label={balanceHidden ? "Show balance" : "Hide balance"}>{balanceHidden ? <EyeOff size={18} /> : <Eye size={18} />}</button></div><p className="mt-2 break-words text-4xl font-extrabold tracking-tight text-[#10294b] sm:text-5xl">{loading ? <Skeleton width="180" height="42" /> : balanceHidden ? "••••••" : formatINR(balance)}</p><p className="mt-2 text-slate-600">Your wallet balance</p></div>
                <div className="flex min-w-0 flex-col gap-3 border-t border-sky-100 pt-4 sm:min-w-[190px] sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0"><button onClick={() => setShowAddMoney(true)} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#05708b] px-5 font-bold text-white hover:bg-[#075a72]"><Plus size={21} />Add Money</button><button onClick={() => document.getElementById("wallet-statement")?.scrollIntoView({ behavior: "smooth" })} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#087695] px-5 font-bold text-[#075b78] hover:bg-sky-50"><FileText size={20} />Statement</button></div>
              </article>
              <MetricCard title="Total Added" value={totals.added} change={`+${formatINR(totals.monthAdded)} this month`} icon={<Plus />} tone="green" loading={loading} />
              <MetricCard title="Total Spent" value={totals.spent} change={`-${formatINR(totals.monthSpent)} this month`} icon={<Minus />} tone="pink" loading={loading} />
              <MetricCard title="This Month" value={totals.monthActivity} change="Monthly activity" icon={<CalendarDays />} tone="blue" loading={loading} />
            </section>

            {kyc && <section className="flex flex-col gap-5 rounded-3xl border border-sky-100 bg-gradient-to-r from-cyan-100 to-sky-50 p-5 sm:p-6 xl:flex-row xl:items-center">
              <div className="flex min-w-0 flex-1 items-center gap-4"><span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white text-[#087695]"><ShieldCheck size={32} /></span><div><div className="flex flex-wrap items-center gap-3"><h2 className="text-lg font-extrabold text-[#10294b]">KYC Status</h2><span className={`rounded-full px-4 py-1 text-sm font-bold ${verified ? "bg-green-100 text-green-800" : "bg-amber-100 text-amber-800"}`}>{verified ? "Verified" : kycLabel === "none" ? "Unverified" : kycLabel}</span></div><p className="mt-1 text-sm text-slate-700">Complete your KYC to increase your wallet limit{monthlyLimit > 0 ? ` up to ${formatINR(monthlyLimit)} per month.` : "."}</p></div></div>
              <div className="min-w-0 flex-1"><div className="mb-3 flex flex-wrap justify-between gap-2 text-sm text-[#173558]"><span>Monthly Limit: <b>{monthlyLimit > 0 ? formatINR(monthlyLimit) : "—"}</b></span><span>Used: <b>{formatINR(usedThisMonth)}</b></span></div><div className="h-4 overflow-hidden rounded-full border-2 border-white bg-slate-300"><div className="h-full rounded-full bg-[#0781a0]" style={{ width: `${monthlyLimit ? Math.min(100, usedThisMonth / monthlyLimit * 100) : 0}%` }} /></div></div>
              {verified ? <span className="inline-flex min-h-12 items-center justify-center rounded-full bg-green-100 px-5 font-bold text-green-800"><Check size={18} className="mr-2" />Verified</span> : <Link href="/identity-checks" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#05708b] px-6 font-bold text-white hover:bg-[#075a72]">Complete KYC <ArrowRight size={18} /></Link>}
            </section>}

            <section className="grid gap-5 lg:grid-cols-[2fr_3fr]">
              <article className="wallet-card min-w-0 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"><div className="flex flex-wrap items-start justify-between gap-3"><div className="flex items-center gap-3"><IconTile><BarChart3 size={23} /></IconTile><div><h2 className="text-xl font-extrabold text-[#10294b]">Activity Trend</h2><p className="text-sm text-slate-600">Money added vs money spent over time.</p></div></div><div className="flex gap-3 text-xs"><span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-emerald-600" />Money Added</span><span className="flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-full bg-rose-500" />Money Spent</span></div></div>
                {!hasChartData ? <div className="flex h-56 flex-col items-center justify-center text-center text-slate-600"><EmptyChart /><p className="mt-3">No activity yet</p></div> : <div className="mt-5 h-48 w-full"><svg viewBox="0 0 700 160" className="h-full w-full" role="img" aria-label="Daily wallet credits and debits for the last fourteen days"><line x1="0" y1="145" x2="700" y2="145" stroke="#dbe7ef" />{chartDays.map((day, index) => { const x = 14 + index * 49; const max = Math.max(1, ...chartDays.flatMap((item) => [item.added, item.spent])); const h1 = day.added / max * 115; const h2 = day.spent / max * 115; return <g key={`${day.label}-${index}`}><rect x={x} y={145 - h1} width="13" height={h1} rx="4" fill="#059669" /><rect x={x + 15} y={145 - h2} width="13" height={h2} rx="4" fill="#f43f5e" /></g>; })}</svg></div>}
              </article>

              <article id="wallet-statement" className="wallet-card min-w-0 scroll-mt-6 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"><div className="flex flex-wrap items-center justify-between gap-4"><div className="flex items-center gap-3"><IconTile><FileText size={23} /></IconTile><div><h2 className="text-xl font-extrabold text-[#10294b]">Wallet Statement</h2><p className="text-sm text-slate-600">Search and filter your transactions.</p></div></div><div className="flex flex-wrap gap-2"><button onClick={exportCsv} disabled={!filtered.length || exporting} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-sky-200 px-4 text-sm font-semibold text-[#075b78] disabled:opacity-50"><ArrowDownToLine size={17} />Export CSV</button><button onClick={exportPdf} disabled={!filtered.length || exporting} className="inline-flex min-h-11 items-center gap-2 rounded-full border border-sky-200 px-4 text-sm font-semibold text-[#075b78] disabled:opacity-50"><FileDown size={17} />Download PDF</button></div></div>
                <div className="mt-5 grid gap-2 sm:grid-cols-2 xl:grid-cols-4"><FilterSelect icon={<CalendarDays />} label="Duration" value={duration} onChange={setDuration} options={[["30", "Last 30 days"], ["7", "Last 7 days"], ["90", "Last 90 days"], ["365", "Last year"], ["all", "All time"]]} /><FilterSelect icon={<Check />} label="Status" value={statusFilter} onChange={setStatusFilter} options={[["", "All"], ["success", "Successful"], ["pending", "Pending"], ["failed", "Failed"], ["refunded", "Refunded"]]} /><FilterSelect icon={<ArrowDownLeft />} label="Type" value={typeFilter} onChange={setTypeFilter} options={[["", "All"], ["credit", "Money added"], ["debit", "Money spent"]]} /><label className="flex h-12 min-w-0 items-center gap-2 rounded-2xl border border-sky-200 px-3"><Search className="shrink-0 text-[#087695]" size={19} /><span className="min-w-0 flex-1"><span className="block text-[10px] text-slate-500">Search</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Reference, description..." className="w-full min-w-0 border-0 bg-transparent p-0 text-xs text-slate-800 outline-none placeholder:text-slate-500" /></span></label></div>
                <div className="mt-4 hidden grid-cols-[1.1fr_1.5fr_0.8fr_0.8fr_1fr_0.5fr] gap-2 rounded-xl bg-slate-50 px-3 py-3 text-xs font-bold text-slate-600 lg:grid"><span>Reference</span><span>Description</span><span className="text-right">Amount</span><span>Status</span><span>Date</span><span className="text-right">Action</span></div>
                {loading ? <div className="space-y-3 py-5">{[1, 2, 3].map((item) => <Skeleton key={item} width="100%" height="48" rounded="lg" />)}</div> : visibleRows.length === 0 ? <div className="flex min-h-28 flex-col items-center justify-center gap-2 text-sm font-semibold text-slate-600"><Inbox size={28} className="text-sky-600" />No transactions found</div> : <div className="divide-y divide-slate-100">{visibleRows.map((txn) => <div key={txn._id || refOf(txn)} className="grid gap-2 py-4 text-sm lg:grid-cols-[1.1fr_1.5fr_0.8fr_0.8fr_1fr_0.5fr] lg:items-center"><span className="truncate font-mono text-xs text-slate-600" title={refOf(txn)}>{refOf(txn)}</span><span className="min-w-0 break-words text-slate-800">{txn.description || "Wallet activity"}</span><span className={`lg:text-right font-semibold ${creditTxn(txn) ? "text-emerald-700" : "text-rose-700"}`}>{creditTxn(txn) ? "+" : "−"}{formatINR(txn.amount)}</span><span><StatusPill status={String(txn.status || "pending").toLowerCase()} /></span><span className="text-xs text-slate-600">{formatPaymentDate(txn.createdAt)}</span><span className="lg:text-right"><button className="inline-grid min-h-11 min-w-11 place-items-center rounded-lg text-[#087695] hover:bg-sky-50" title="Copy reference" aria-label="Copy reference" onClick={() => navigator.clipboard?.writeText(refOf(txn))}><Copy size={17} /></button></span></div>)}</div>}
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3"><button disabled={page <= 1 || loading} onClick={() => setPage((value) => Math.max(1, value - 1))} className="min-h-11 rounded-xl border border-sky-200 px-4 text-sm font-semibold text-[#075b78] disabled:opacity-40">Previous</button><span className="text-sm text-slate-600">Page {page} of {pages}</span><button disabled={page >= pages || loading} onClick={() => setPage((value) => Math.min(pages, value + 1))} className="min-h-11 rounded-xl border border-sky-200 px-4 text-sm font-semibold text-[#075b78] disabled:opacity-40">Next</button></div>
              </article>
            </section>
          </>}
        </div>
      </main>

      <Drawer open={showAddMoney} onClose={() => setShowAddMoney(false)} title="Add money to wallet" className="max-w-lg">
        {topUpApiError ? <div className="mb-4"><ErrorState title={topUpApiError?.data?.code === "SERVICE_NOT_CONFIGURED" ? "Add money is being set up. Please try again later" : "Could not start add money"} description={topUpApiError?.data?.message || topUpApiError?.message || mapPaymentError(topUpApiError)} error={[topUpApiError?.data?.code, topUpApiError?.data?.requestId].filter(Boolean).join(" · ")} onRetry={() => createTopUpApp()} retryLabel="Try again" /><button type="button" onClick={() => setTopUpApiError(null)} className="mt-2 w-full text-sm font-semibold text-slate-600">Dismiss</button></div> : null}
        {topUpConfig?.active === false ? <p role="status" className="mb-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">{"Website payments are unavailable. Continue in the finUnique app."}</p> : null}
        <form onSubmit={createTopUpApp} className="space-y-5"><div><p className="mb-3 text-sm font-semibold text-slate-700">Amount</p><div className="flex flex-wrap gap-2">{PRESETS.filter((preset) => preset >= Number(topUpConfig?.minimumAmount || 10) && preset <= Number(topUpConfig?.maximumAmount || 2000)).map((preset) => <button key={preset} type="button" onClick={() => { setSelectedPreset(preset); setAmount(String(preset)); setTopUpError(""); setTopUpApiError(null); }} className={`min-h-11 flex-1 basis-[30%] rounded-xl border px-3 text-sm font-semibold ${selectedPreset === preset ? "border-[#087695] bg-sky-50 text-[#075b78]" : "border-slate-200 text-slate-700"}`}>{formatINR(preset)}</button>)}</div><Input id="topup-amount" label="Custom amount" value={amount} onChange={(event) => { setAmount(event.target.value.replace(/[^0-9.]/g, "")); setSelectedPreset(null); setTopUpError(""); setTopUpApiError(null); }} placeholder="0" inputMode="decimal" className="mt-4" />{topUpError && <p className="mt-2 text-sm text-rose-600">{topUpError}</p>}</div><div className="flex justify-between border-t pt-4 font-bold"><span>Total</span><span>{formatINR(amountNumber)}</span></div><Button type="submit" disabled={topUpBusy || !Number.isFinite(amountNumber) || amountNumber <= 0} fullWidth>{topUpBusy ? <RefreshCw size={17} className="animate-spin" /> : <Check size={17} />} Continue securely</Button></form>
      </Drawer>
      {paymentResult && <Drawer open onClose={() => { setPaymentResult(null); setOrder(null); setTopUpError(""); setTopUpApiError(null); }} title={paymentResult === "success" ? "Payment successful" : paymentResult === "pending" ? "Payment in progress" : "Payment failed"} className="max-w-md"><div className="space-y-4 text-center">{topUpApiError ? <ErrorState title={topUpApiError?.data?.code === "SERVICE_NOT_CONFIGURED" ? "Add money is being set up. Please try again later" : "Payment status unavailable"} description={topUpApiError?.data?.message || topUpApiError?.message || mapPaymentError(topUpApiError)} error={[topUpApiError?.data?.code, topUpApiError?.data?.requestId].filter(Boolean).join(" · ")} onRetry={retryTopUpStatus} /> : null}<p className="text-slate-700">{paymentResult === "success" ? `${formatINR(amountNumber)} added to your wallet.` : paymentResult === "pending" ? topUpError || "We are confirming your payment. Check your statement for updates." : topUpError || "Payment failed."}</p>{order && <p className="break-all text-xs text-slate-500">Reference: {order.externalRef || order.orderId || "—"}</p>}<Button fullWidth onClick={() => { setPaymentResult(null); setOrder(null); setShowAddMoney(false); setTopUpError(""); setTopUpApiError(null); }}>Done</Button></div></Drawer>}
      <style jsx global>{`@keyframes walletFade { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } } .wallet-shell { animation: walletFade .35s ease-out both; } @media (prefers-reduced-motion: reduce) { .wallet-shell, .wallet-card { animation: none !important; transition: none !important; } } @media print { .wallet-shell header, .wallet-shell button { display: none !important; } }`}</style>
    </ToastProvider>
  );
}

function IconTile({ children }) { return <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-sky-50 text-[#087695]">{children}</span>; }

function MetricCard({ title, value, change, icon, tone, loading }) {
  const styles = { green: "bg-emerald-50 text-emerald-700", pink: "bg-rose-50 text-rose-700", blue: "bg-sky-50 text-sky-800" };
  return <article className={`wallet-card relative min-w-0 overflow-hidden rounded-3xl border border-slate-100 p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg ${styles[tone]}`}><div className="relative z-10 flex items-center gap-3"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white/80">{icon}</span><div className="min-w-0"><h2 className="text-sm font-semibold text-slate-700">{title}</h2><p className="mt-1 break-words text-2xl font-extrabold text-[#10294b]">{loading ? <Skeleton width="110" height="28" /> : formatINR(value)}</p></div></div><p className="relative z-10 mt-2 text-xs font-medium">{change}</p><svg className="absolute bottom-0 left-0 h-12 w-full opacity-40" viewBox="0 0 300 45" preserveAspectRatio="none" aria-hidden="true"><path d="M0 30 C45 4 76 45 130 25 S220 8 300 25 V45 H0Z" fill="currentColor" opacity=".18" /></svg></article>;
}

function FilterSelect({ icon, label, value, onChange, options }) {
  return <label className="relative flex h-12 min-w-0 items-center gap-2 rounded-2xl border border-sky-200 px-3"><span className="text-[#087695]">{icon}</span><span className="min-w-0 flex-1"><span className="block text-[10px] text-slate-500">{label}</span><select value={value} onChange={(event) => onChange(event.target.value)} className="w-full appearance-none truncate border-0 bg-transparent p-0 pr-5 text-xs font-medium text-slate-800 outline-none">{options.map(([optionValue, text]) => <option key={optionValue || "all"} value={optionValue}>{text}</option>)}</select></span><ChevronDown size={15} className="pointer-events-none absolute right-3 text-[#075b78]" /></label>;
}

function EmptyChart() { return <svg width="144" height="100" viewBox="0 0 144 100" aria-hidden="true"><ellipse cx="70" cy="87" rx="58" ry="8" fill="#dff3fb" /><rect x="28" y="50" width="14" height="34" rx="5" fill="#61b7d6" /><rect x="49" y="36" width="14" height="48" rx="5" fill="#61b7d6" /><rect x="70" y="23" width="14" height="61" rx="5" fill="#61b7d6" /><circle cx="99" cy="60" r="18" fill="white" stroke="#087695" strokeWidth="5" /><path d="m112 73 12 12" stroke="#087695" strokeWidth="6" strokeLinecap="round" /></svg>; }

export default WalletPage;
