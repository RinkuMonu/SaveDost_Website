"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CarFront,
  CircleDollarSign,
  CreditCard,
  Droplets,
  Flame,
  GraduationCap,
  Heart,
  Lightbulb,
  ReceiptText,
  Search,
  ShieldCheck,
  Smartphone,
  TrainFront,
  Tv,
  WalletCards,
} from "lucide-react";
import Checkout from "./Checkout";
import PaymentStatusScreen from "./PaymentStatusScreen";
import { downloadCsv } from "./paymentDownloads";
import { ConfirmDialog, EmptyState, ErrorNotice, HistoryTable, LoadingSkeleton } from "./WalletBillShared";
import { fetchAllPages, formatMoney, formatPaymentDate, mapPaymentError, paymentApi } from "./walletBillApi";

const categoryIcons = [
  [/(electricity|meter)/i, Lightbulb],
  [/(water)/i, Droplets],
  [/(gas)/i, Flame],
  [/(broadband|landline)/i, Building2],
  [/(mobile)/i, Smartphone],
  [/(dth|cable)/i, Tv],
  [/(fastag|vehicle|fleet)/i, CarFront],
  [/(insurance|health|hospital)/i, ShieldCheck],
  [/(education)/i, GraduationCap],
  [/(credit card|loan|emi)/i, CreditCard],
  [/(donation)/i, Heart],
  [/(train|ncmc|ev recharge)/i, TrainFront],
  [/(wallet|repayment)/i, WalletCards],
  [/(tax|fee|subscription|rental|deposit)/i, CircleDollarSign],
];

function categoryIcon(name) {
  const found = categoryIcons.find(([pattern]) => pattern.test(name));
  return found ? found[1] : ReceiptText;
}

function validateBillerInputs(fields, values) {
  for (const field of fields || []) {
    const value = String(values[field.key] || "").trim();
    if (!value) return `${field.label} is required.`;
    if (field.regex) {
      try {
        if (!new RegExp(field.regex).test(value)) return `Enter a valid ${field.label.toLowerCase()}.`;
      } catch {
        return "This biller’s input form is unavailable right now.";
      }
    }
  }
  return "";
}

function StatusBadge({ status }) {
  const value = String(status || "pending").toLowerCase();
  const tone = value === "success" ? "bg-emerald-50 text-emerald-700" : value === "failed" ? "bg-rose-50 text-rose-700" : "bg-amber-50 text-amber-800";
  const label = value === "success" ? "Successful" : value === "failed" ? "Failed" : "Pending";
  return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${tone}`}>{label}</span>;
}

export default function BillPaymentsPage() {
  const [tab, setTab] = useState("pay");
  const [stage, setStage] = useState("categories");
  const [categories, setCategories] = useState([]);
  const [categoryQuery, setCategoryQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [billers, setBillers] = useState([]);
  const [availableStates, setAvailableStates] = useState([]);
  const [billerQuery, setBillerQuery] = useState("");
  const [stateFilter, setStateFilter] = useState("");
  const [selectedBiller, setSelectedBiller] = useState(null);
  const [inputValues, setInputValues] = useState({});
  const [bill, setBill] = useState(null);
  const [amount, setAmount] = useState("");
  const [rows, setRows] = useState([]);
  const [pastBillers, setPastBillers] = useState([]);
  const [savedBillers, setSavedBillers] = useState([]);
  const [savedLoading, setSavedLoading] = useState(false);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [billersLoading, setBillersLoading] = useState(false);
  const [fetchBusy, setFetchBusy] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [historyBusy, setHistoryBusy] = useState(false);
  const [historyExporting, setHistoryExporting] = useState(false);
  const [error, setError] = useState("");
  const [historyError, setHistoryError] = useState("");
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [duration, setDuration] = useState("30");
  const [statusFilter, setStatusFilter] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [billerFilter, setBillerFilter] = useState("");
  const [historySearch, setHistorySearch] = useState("");
  const [repeatPayment, setRepeatPayment] = useState(null);
  const [repeatBusy, setRepeatBusy] = useState(false);
  const [result, setResult] = useState(null);
  const [resumeReference, setResumeReference] = useState("");
  const requestLock = useRef(false);

  const filteredCategories = useMemo(() => categories.filter((category) =>
    String(category.name || category).toLowerCase().includes(categoryQuery.trim().toLowerCase())
  ), [categories, categoryQuery]);
  const filteredBillers = useMemo(() => billers.filter((biller) =>
    biller.name.toLowerCase().includes(billerQuery.trim().toLowerCase()) &&
    (!stateFilter || biller.state === stateFilter)
  ), [billers, billerQuery, stateFilter]);

  const buildHistoryQuery = useCallback((page, limit) => {
    const params = new URLSearchParams({ page: String(page), limit: String(limit) });
    if (duration !== "all") params.set("duration", duration);
    if (statusFilter) params.set("status", statusFilter);
    if (categoryFilter) params.set("category", categoryFilter);
    if (billerFilter) params.set("biller", billerFilter);
    if (historySearch.trim()) params.set("search", historySearch.trim());
    return params.toString();
  }, [billerFilter, categoryFilter, duration, historySearch, statusFilter]);

  const loadCategories = useCallback(async () => {
    setCategoriesLoading(true);
    setError("");
    try {
      const response = await paymentApi("bill-payments/categories");
      setCategories(Array.isArray(response?.data) ? response.data : []);
    } catch (requestError) {
      setError(mapPaymentError(requestError));
      setCategories([]);
    } finally {
      setCategoriesLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reference = new URLSearchParams(window.location.search).get("order_id");
    if (reference) {
      setResumeReference(reference);
      setStage("checkout");
    }
  }, []);

  const loadBillers = useCallback(async (category, search = "", state = "") => {
    setBillersLoading(true);
    setError("");
    try {
      const params = new URLSearchParams();
      if (category) params.set("category", category);
      if (search.trim()) params.set("search", search.trim());
      if (state) params.set("state", state);
      const response = await paymentApi(`bill-payments/billers?${params}`);
      const data = Array.isArray(response?.data) ? response.data : [];
      setBillers(data);
      if (!search.trim() && !state) {
        setAvailableStates([...new Set(data.map((biller) => biller.state).filter(Boolean))].sort());
      }
    } catch (requestError) {
      setError(mapPaymentError(requestError));
      setBillers([]);
    } finally {
      setBillersLoading(false);
    }
  }, []);

  useEffect(() => {
    if (tab !== "past") return undefined;
    let active = true;
    const loadHistory = async () => {
      setHistoryLoading(true);
      setHistoryError("");
      const params = buildHistoryQuery(pagination.page, 10);
      try {
        const [historyResponse, billerResponse] = await Promise.all([
          paymentApi(`bill-payments/history?${params}`),
          paymentApi("bill-payments/billers"),
        ]);
        if (!active) return;
        setRows(Array.isArray(historyResponse?.data) ? historyResponse.data : []);
        setPastBillers(Array.isArray(billerResponse?.data) ? billerResponse.data : []);
        const pages = Math.max(1, Math.ceil(Number(historyResponse?.total || 0) / Number(historyResponse?.limit || 10)));
        setPagination((current) => ({ ...current, pages, total: historyResponse?.total || 0 }));
      } catch (requestError) {
        if (!active) return;
        setHistoryError(mapPaymentError(requestError));
        setRows([]);
      } finally {
        if (active) setHistoryLoading(false);
      }
    };
    loadHistory();
    return () => { active = false; };
  }, [buildHistoryQuery, historyBusy, pagination.page, tab]);

  useEffect(() => {
    if (tab !== "saved") return undefined;
    let active = true;
    setSavedLoading(true);
    paymentApi("bill-payments/saved-billers")
      .then((response) => { if (active) setSavedBillers(Array.isArray(response?.data) ? response.data : []); })
      .catch((requestError) => { if (active) setError(mapPaymentError(requestError)); })
      .finally(() => { if (active) setSavedLoading(false); });
    return () => { active = false; };
  }, [tab]);

  const chooseCategory = async (category) => {
    setSelectedCategory(category);
    setBillerQuery("");
    setStateFilter("");
    await loadBillers(category.name || category);
    setStage("billers");
  };

  const chooseBiller = (biller) => {
    setSelectedBiller(biller);
    setInputValues({});
    setBill(null);
    setAmount("");
    setError("");
    setStage("form");
  };

  const fetchBill = async (event) => {
    event.preventDefault();
    if (requestLock.current || fetchBusy) return;
    const inputError = validateBillerInputs(selectedBiller?.inputFields, inputValues);
    if (inputError) {
      setError(inputError);
      return;
    }
    requestLock.current = true;
    setFetchBusy(true);
    setError("");
    const fields = selectedBiller?.inputFields || [];
    const consumerNumber = inputValues[fields[0]?.key] || Object.values(inputValues)[0] || "";
    try {
      const response = await paymentApi("bill-payments/fetch", {
        method: "POST",
        body: { billerId: selectedBiller._id, consumerNumber, billInputs: inputValues },
      });
      const fetchedBill = response?.data;
      setBill({ ...fetchedBill, consumerNumber });
      setAmount(String(fetchedBill?.amount || ""));
      setStage("bill");
    } catch (requestError) {
      setError(mapPaymentError(requestError));
    } finally {
      setFetchBusy(false);
      requestLock.current = false;
    }
  };

  const paymentDetails = useMemo(() => ({
    billerId: selectedBiller?._id,
    consumerNumber: bill?.consumerNumber || "",
    billNumber: bill?.billNumber || "",
    fetchId: bill?.fetchId || "",
    billInputs: inputValues,
  }), [bill, inputValues, selectedBiller]);

  const onPaymentComplete = (completedOrder) => {
    setResult({
      ...completedOrder,
      billNumber: completedOrder.billNumber || bill?.billNumber || "",
      amount: completedOrder.amount || amount,
    });
    setStage("result");
    setHistoryBusy((value) => !value);
  };

  const loadSavedBiller = async (biller) => {
    setTab("pay");
    setSelectedCategory({ name: biller.category });
    setSelectedBiller(null);
    setBill(null);
    setStage("billers");
    await loadBillers(biller.category);
  };

  const exportHistory = async () => {
    const billerNames = new Map(pastBillers.map((biller) => [String(biller._id), biller.name]));
    setHistoryExporting(true);
    setHistoryError("");
    try {
      const query = buildHistoryQuery(1, 100);
      const allRows = await fetchAllPages("bill-payments/history", query);
      downloadCsv(allRows, "savedost-bill-payments.csv", [
        { key: "createdAt", label: "Date", value: (row) => formatPaymentDate(row.createdAt) },
        { key: "category", label: "Category" },
        { key: "biller", label: "Biller", value: (row) => billerNames.get(String(row.biller)) || "" },
        { key: "consumerNumber", label: "Customer number" },
        { key: "billNumber", label: "Bill number" },
        { key: "amount", label: "Amount" },
        { key: "status", label: "Status" },
        { key: "externalRef", label: "Reference" },
      ]);
    } catch (requestError) {
      setHistoryError(mapPaymentError(requestError));
    } finally {
      setHistoryExporting(false);
    }
  };

  const repeatConfirmed = async () => {
    if (!repeatPayment || requestLock.current) return;
    requestLock.current = true;
    setRepeatBusy(true);
    setError("");
    try {
      const response = await paymentApi(`bill-payments/billers/${encodeURIComponent(repeatPayment.biller)}`);
      const biller = response?.data;
      if (!biller?._id) throw new Error("Biller information is unavailable.");
      const fields = biller.inputFields || [];
      setTab("pay");
      setSelectedCategory({ name: biller.category });
      setSelectedBiller(biller);
      setInputValues({
        ...(repeatPayment.billInputs || {}),
        ...(fields[0]?.key ? { [fields[0].key]: repeatPayment.consumerNumber || "" } : {}),
      });
      setBill(null);
      setStage("form");
      setRepeatPayment(null);
    } catch (requestError) {
      setError(mapPaymentError(requestError));
    } finally {
      setRepeatBusy(false);
      requestLock.current = false;
    }
  };

  const billerNames = useMemo(() => new Map(pastBillers.map((biller) => [String(biller._id), biller.name])), [pastBillers]);
  const historyColumns = [
    { key: "createdAt", label: "Date", render: (row) => formatPaymentDate(row.createdAt) },
    { key: "category", label: "Category" },
    { key: "biller", label: "Biller", render: (row) => billerNames.get(String(row.biller)) || "—" },
    { key: "consumerNumber", label: "Account" },
    { key: "amount", label: "Amount", render: (row) => formatMoney(row.amount) },
    { key: "status", label: "Status", render: (row) => <StatusBadge status={row.status} /> },
    {
      key: "repeat",
      label: "Action",
      render: (row) => (
        <button type="button" onClick={() => setRepeatPayment(row)} className="min-h-9 rounded-lg border border-[#cfe5eb] px-3 text-xs font-bold text-[#026381] hover:bg-[#eff9fb]">
          Repeat
        </button>
      ),
    },
  ];

  const tabs = [["pay", "Pay a bill"], ["past", "Past payments"], ["saved", "Saved billers"]];

  return (
    <main className="min-h-screen bg-[linear-gradient(180deg,#f1f8fa_0%,#f7fafb_36%,#ffffff_100%)] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <header className="mb-6">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#00a8e8]">Payments</p>
          <h1 className="mt-1 text-3xl font-extrabold text-[#0C3D4C] sm:text-4xl">Bill payments</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">Find a category, choose a biller, fetch your bill, and review the details before paying.</p>
        </header>

        <div className="mb-5 flex gap-2 overflow-x-auto border-b border-[#d9edf2]" role="tablist" aria-label="Bill payments">
          {tabs.map(([key, label]) => (
            <button key={key} type="button" role="tab" aria-selected={tab === key} onClick={() => { setTab(key); setError(""); }} className={`min-h-11 shrink-0 border-b-2 px-4 text-sm font-bold transition ${tab === key ? "border-[#00a8e8] text-[#026381]" : "border-transparent text-slate-500 hover:text-[#026381]"}`}>
              {label}
            </button>
          ))}
        </div>

        {error ? <div className="mb-4"><ErrorNotice onRetry={tab === "pay" ? loadCategories : undefined}>{error}</ErrorNotice></div> : null}

        {tab === "pay" ? (
          <section className="rounded-[26px] border border-[#d9edf2] bg-white p-4 shadow-sm sm:p-6">
            {stage === "categories" ? (
              <>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <h2 className="text-xl font-extrabold text-[#0C3D4C]">Choose a bill category</h2>
                    <p className="mt-1 text-sm text-slate-600">{categories.length} categories available</p>
                  </div>
                  <label className="relative block w-full sm:max-w-xs">
                    <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input value={categoryQuery} onChange={(event) => setCategoryQuery(event.target.value)} placeholder="Search categories" className="h-11 w-full rounded-xl border border-[#d9edf2] pl-9 pr-3 text-sm outline-none focus:border-[#00a8e8]" />
                  </label>
                </div>
                <div className="mt-5">
                  {categoriesLoading ? <LoadingSkeleton rows={5} /> : null}
                  {!categoriesLoading && !categories.length && !error ? <EmptyState title="No categories available" description="Bill categories could not be loaded yet." action={<button type="button" onClick={loadCategories} className="mt-4 rounded-lg bg-[#026381] px-4 py-2 text-sm font-bold text-white">Reload</button>} /> : null}
                  {!categoriesLoading && categories.length && !filteredCategories.length ? <EmptyState title="No matching categories" description="Try another search." /> : null}
                  {!categoriesLoading && filteredCategories.length ? (
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                      {filteredCategories.map((category) => {
                        const name = category.name || category;
                        const Icon = categoryIcon(name);
                        return (
                          <button key={category._id || name} type="button" onClick={() => chooseCategory(category)} className="group flex min-h-[92px] items-center gap-3 rounded-2xl border border-[#d9edf2] bg-white p-4 text-left transition hover:-translate-y-0.5 hover:border-[#8dcbd8] hover:shadow-md">
                            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#eaf7fa] text-[#026381]"><Icon size={22} /></span>
                            <span className="min-w-0 flex-1 text-sm font-bold text-[#0C3D4C]">{name}</span>
                            <ArrowRight size={17} className="shrink-0 text-[#6e9aa5] transition group-hover:translate-x-1" />
                          </button>
                        );
                      })}
                    </div>
                  ) : null}
                </div>
              </>
            ) : null}

            {stage === "billers" ? (
              <>
                <button type="button" onClick={() => setStage("categories")} className="mb-4 inline-flex min-h-9 items-center gap-1 text-sm font-semibold text-[#026381]"><ArrowLeft size={16} /> Categories</button>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <h2 className="text-xl font-extrabold text-[#0C3D4C]">{selectedCategory?.name || "Choose a biller"}</h2>
                    <p className="mt-1 text-sm text-slate-600">Select the biller for your account.</p>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    <label className="relative">
                      <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input value={billerQuery} onChange={(event) => { const value = event.target.value; setBillerQuery(value); loadBillers(selectedCategory?.name || selectedCategory, value, stateFilter); }} placeholder="Search billers" className="h-11 w-full rounded-xl border border-[#d9edf2] pl-9 pr-3 text-sm outline-none focus:border-[#00a8e8]" />
                    </label>
                    <select aria-label="Filter by state" value={stateFilter} onChange={(event) => { setStateFilter(event.target.value); loadBillers(selectedCategory?.name || selectedCategory, billerQuery, event.target.value); }} className="h-11 rounded-xl border border-[#d9edf2] bg-white px-3 text-sm text-slate-700">
                      <option value="">All states</option>{availableStates.map((state) => <option key={state} value={state}>{state}</option>)}
                    </select>
                  </div>
                </div>
                <div className="mt-5">
                  {billersLoading ? <LoadingSkeleton rows={4} /> : null}
                  {!billersLoading && !filteredBillers.length && !error ? <EmptyState title="No billers found" description="Try changing the search or state filter." /> : null}
                  {!billersLoading && filteredBillers.length ? (
                    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                      {filteredBillers.map((biller) => (
                        <button key={biller._id} type="button" onClick={() => chooseBiller(biller)} className="flex min-h-[94px] items-center gap-3 rounded-2xl border border-[#d9edf2] p-4 text-left transition hover:border-[#8dcbd8] hover:bg-[#f7fbfc]">
                          <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#eaf7fa] text-[#026381]"><Building2 size={20} /></span>
                          <span className="min-w-0 flex-1">
                            <span className="block font-bold text-[#0C3D4C]">{biller.name}</span>
                            <span className="mt-1 block text-xs text-slate-500">{biller.state || "Available"}</span>
                          </span>
                          <ArrowRight size={16} className="text-[#6e9aa5]" />
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>
              </>
            ) : null}

            {stage === "form" && selectedBiller ? (
              <>
                <button type="button" onClick={() => setStage("billers")} className="mb-4 inline-flex min-h-9 items-center gap-1 text-sm font-semibold text-[#026381]"><ArrowLeft size={16} /> Billers</button>
                <div className="mx-auto max-w-xl rounded-2xl border border-[#d9edf2] p-5 sm:p-7">
                  <h2 className="text-xl font-extrabold text-[#0C3D4C]">{selectedBiller.name}</h2>
                  <p className="mt-1 text-sm text-slate-600">Enter the account details requested for this biller.</p>
                  <form onSubmit={fetchBill} className="mt-5 space-y-4">
                    {(selectedBiller.inputFields || []).map((field) => (
                      <label key={field.key} className="block text-sm font-medium text-slate-600">
                        {field.label}
                        <input value={inputValues[field.key] || ""} onChange={(event) => setInputValues((values) => ({ ...values, [field.key]: event.target.value }))} autoComplete="off" className="mt-1.5 h-12 w-full rounded-xl border border-[#cfe5eb] bg-[#f7fafb] px-4 text-sm text-slate-900 outline-none focus:border-[#00a8e8] focus:ring-2 focus:ring-[#00a8e8]/15" />
                      </label>
                    ))}
                    {error ? <ErrorNotice>{error}</ErrorNotice> : null}
                    <button type="submit" disabled={fetchBusy} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#00a8e8] to-[#026381] px-4 text-sm font-bold text-white disabled:opacity-60">
                      {fetchBusy ? "Fetching bill…" : "Fetch bill"}
                    </button>
                  </form>
                </div>
              </>
            ) : null}

            {stage === "bill" && bill ? (
              <div className="mx-auto max-w-xl">
                <button type="button" onClick={() => setStage("form")} className="mb-4 inline-flex min-h-9 items-center gap-1 text-sm font-semibold text-[#026381]"><ArrowLeft size={16} /> Edit details</button>
                <div className="rounded-2xl border border-[#d9edf2] bg-[#f7fbfc] p-5 sm:p-7">
                  <p className="text-xs font-bold uppercase tracking-wide text-[#026381]">Bill details</p>
                  <h2 className="mt-1 text-xl font-extrabold text-[#0C3D4C]">{selectedBiller?.name}</h2>
                  <dl className="mt-5 space-y-3 rounded-xl bg-white p-4 text-sm">
                    <div className="flex justify-between gap-3"><dt className="text-slate-500">Customer name</dt><dd className="text-right font-semibold text-[#0C3D4C]">{bill.customerName || "—"}</dd></div>
                    <div className="flex justify-between gap-3"><dt className="text-slate-500">Bill number</dt><dd className="text-right font-semibold text-[#0C3D4C]">{bill.billNumber || "—"}</dd></div>
                    <div className="flex justify-between gap-3"><dt className="text-slate-500">Due date</dt><dd className="text-right font-semibold text-[#0C3D4C]">{formatPaymentDate(bill.dueDate)}</dd></div>
                    <div className="flex justify-between gap-3"><dt className="text-slate-500">Fetched amount</dt><dd className="text-right font-bold text-[#0C3D4C]">{formatMoney(bill.amount)}</dd></div>
                  </dl>
                  <label className="mt-4 block text-sm font-medium text-slate-600">
                    Payment amount
                    <input value={amount} onChange={(event) => setAmount(event.target.value)} type="number" min={selectedBiller?.minAmount || 1} max={bill.amount} step="0.01" disabled={!selectedBiller?.supportsPartialPay} className="mt-1.5 h-12 w-full rounded-xl border border-[#cfe5eb] bg-white px-4 text-sm text-slate-900 outline-none focus:border-[#00a8e8] disabled:bg-slate-100" />
                  </label>
                  {error ? <div className="mt-4"><ErrorNotice>{error}</ErrorNotice></div> : null}
                  <button type="button" onClick={() => { if (Number(amount) >= (selectedBiller?.minAmount || 1) && Number(amount) <= Number(bill.amount)) setStage("checkout"); else setError("Enter an amount within the biller’s payment limit."); }} className="mt-4 min-h-12 w-full rounded-xl bg-gradient-to-r from-[#00a8e8] to-[#026381] px-4 text-sm font-bold text-white">
                    Continue to checkout · {formatMoney(amount)}
                  </button>
                </div>
              </div>
            ) : null}

            {stage === "checkout" ? (
              <div className="mx-auto max-w-2xl">
                {!resumeReference ? <button type="button" onClick={() => setStage("bill")} className="mb-4 inline-flex min-h-9 items-center gap-1 text-sm font-semibold text-[#026381]"><ArrowLeft size={16} /> Bill details</button> : null}
                <Checkout kind="bill_payment" amount={amount || 0} billDetails={paymentDetails} resumeReference={resumeReference} onComplete={onPaymentComplete} />
              </div>
            ) : null}

            {stage === "result" && result ? (
              <div className="mx-auto max-w-2xl space-y-4">
                <PaymentStatusScreen order={result} title="Bill payment" />
                <div className="flex flex-col gap-2 sm:flex-row">
                  <button type="button" onClick={() => { setResult(null); setResumeReference(""); setStage("categories"); }} className="min-h-11 rounded-xl bg-[#026381] px-4 text-sm font-bold text-white">Pay another bill</button>
                  <button type="button" onClick={() => { setTab("past"); setStage("categories"); }} className="min-h-11 rounded-xl border border-[#cfe5eb] px-4 text-sm font-bold text-[#026381]">View past payments</button>
                </div>
              </div>
            ) : null}
          </section>
        ) : null}

        {tab === "past" ? (
          <section className="rounded-[26px] border border-[#d9edf2] bg-white p-4 shadow-sm sm:p-6">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h2 className="text-xl font-extrabold text-[#0C3D4C]">Past payments</h2>
                <p className="mt-1 text-sm text-slate-600">{pagination.total} payments</p>
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
                <select aria-label="Payment duration" value={duration} onChange={(event) => { setDuration(event.target.value); setPagination((value) => ({ ...value, page: 1 })); }} className="h-10 rounded-lg border border-[#d9edf2] bg-white px-2 text-xs">
                  <option value="7">Last 7 days</option><option value="30">Last 30 days</option><option value="90">Last 90 days</option><option value="365">Last year</option><option value="all">All time</option>
                </select>
                <select aria-label="Payment status" value={statusFilter} onChange={(event) => { setStatusFilter(event.target.value); setPagination((value) => ({ ...value, page: 1 })); }} className="h-10 rounded-lg border border-[#d9edf2] bg-white px-2 text-xs">
                  <option value="">All statuses</option><option value="success">Successful</option><option value="pending">Pending</option><option value="failed">Failed</option><option value="refunded">Refunded</option>
                </select>
                <select aria-label="Payment category" value={categoryFilter} onChange={(event) => { setCategoryFilter(event.target.value); setPagination((value) => ({ ...value, page: 1 })); }} className="h-10 rounded-lg border border-[#d9edf2] bg-white px-2 text-xs">
                  <option value="">All categories</option>{categories.map((category) => <option key={category._id || category.name} value={category.name || category}>{category.name || category}</option>)}
                </select>
                <select aria-label="Payment biller" value={billerFilter} onChange={(event) => { setBillerFilter(event.target.value); setPagination((value) => ({ ...value, page: 1 })); }} className="h-10 rounded-lg border border-[#d9edf2] bg-white px-2 text-xs">
                  <option value="">All billers</option>{pastBillers.map((biller) => <option key={biller._id} value={biller._id}>{biller.name}</option>)}
                </select>
                <input aria-label="Search payments" value={historySearch} onChange={(event) => { setHistorySearch(event.target.value); setPagination((value) => ({ ...value, page: 1 })); }} placeholder="Search" className="h-10 rounded-lg border border-[#d9edf2] px-3 text-xs outline-none focus:border-[#00a8e8]" />
                <button type="button" onClick={exportHistory} disabled={!rows.length || historyExporting} className="min-h-10 rounded-lg border border-[#cfe5eb] px-3 text-xs font-bold text-[#026381] disabled:opacity-50">{historyExporting ? "Preparing…" : "Export CSV"}</button>
              </div>
            </div>
            {historyError ? <div className="mt-4"><ErrorNotice>{historyError}</ErrorNotice></div> : null}
            <div className="mt-5">
              {historyLoading ? <LoadingSkeleton rows={4} /> : null}
              {!historyLoading && rows.length ? <HistoryTable columns={historyColumns} rows={rows} loading={false} /> : null}
              {!historyLoading && !rows.length && !historyError ? <EmptyState title="No past payments" description="Completed bill payments will appear here. You can change the filters to search further back." /> : null}
            </div>
            {pagination.pages > 1 ? (
              <div className="mt-4 flex items-center justify-between">
                <button type="button" disabled={pagination.page <= 1 || historyLoading} onClick={() => setPagination((value) => ({ ...value, page: Math.max(1, value.page - 1) }))} className="min-h-10 rounded-lg border border-[#d9edf2] px-3 text-sm font-semibold text-[#026381] disabled:opacity-50">Previous</button>
                <span className="text-xs text-slate-600">Page {pagination.page} of {pagination.pages}</span>
                <button type="button" disabled={pagination.page >= pagination.pages || historyLoading} onClick={() => setPagination((value) => ({ ...value, page: Math.min(value.pages, value.page + 1) }))} className="min-h-10 rounded-lg border border-[#d9edf2] px-3 text-sm font-semibold text-[#026381] disabled:opacity-50">Next</button>
              </div>
            ) : null}
          </section>
        ) : null}

        {tab === "saved" ? (
          <section className="rounded-[26px] border border-[#d9edf2] bg-white p-4 shadow-sm sm:p-6">
            <h2 className="text-xl font-extrabold text-[#0C3D4C]">Saved billers</h2>
            <p className="mt-1 text-sm text-slate-600">Billers you’ve paid before are listed here.</p>
            <div className="mt-5">
              {savedLoading ? <LoadingSkeleton rows={3} /> : null}
              {!savedLoading && savedBillers.length ? (
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {savedBillers.map((biller) => (
                    <article key={biller._id} className="flex items-center gap-3 rounded-2xl border border-[#d9edf2] p-4">
                      <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#eaf7fa] text-[#026381]"><Building2 size={20} /></span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-bold text-[#0C3D4C]">{biller.name}</p>
                        <p className="mt-1 text-xs text-slate-500">{biller.category}</p>
                      </div>
                      <button type="button" onClick={() => loadSavedBiller(biller)} className="min-h-9 rounded-lg bg-[#026381] px-3 text-xs font-bold text-white">Pay</button>
                    </article>
                  ))}
                </div>
              ) : null}
              {!savedLoading && !savedBillers.length ? <EmptyState title="No saved billers yet" description="Billers you pay will be available here for quicker access." /> : null}
            </div>
          </section>
        ) : null}
      </div>

      <ConfirmDialog
        open={Boolean(repeatPayment)}
        title="Repeat this bill?"
        description={repeatPayment ? `We’ll fetch the latest bill for account ${repeatPayment.consumerNumber || ""}. You can review the amount and choose how to pay before continuing.` : ""}
        confirmLabel="Fetch current bill"
        busy={repeatBusy}
        onCancel={() => !repeatBusy && setRepeatPayment(null)}
        onConfirm={repeatConfirmed}
      />
    </main>
  );
}
