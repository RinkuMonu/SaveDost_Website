"use client";

import Link from "next/link";
import PaymentAppModal from "./PaymentAppModal";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  ArrowRight,
  ChevronRight,
  Copy,
  RefreshCw,
  Search,
  Wallet,
  Clock,
  Bell,
  Plus,
} from "lucide-react";
import {
  Badge,
  Button,
  Card,
  EmptyState,
  ErrorState,
  Input,
  PageHeader,
  Skeleton,
} from "../ui";
import {
  formatMoney,
  makeIdempotencyKey,
  mapPaymentError,
  paymentApi,
} from "./walletBillApi";

/* ---------- Inline SVG icon components ---------- */
function PowerIcon() {
  return (
    <svg className="w-5 h-5 text-[#0C3D4C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 0114.146 1.646a9 9 0 000 12.708A9 9 0 0120.354 15.354z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
    </svg>
  );
}
function MobileIcon() {
  return (
    <svg className="w-5 h-5 text-[#0C3D4C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 011 1.716D7.846 9.148 6 10.296V12a2 2 0 002 2h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 01-2 2z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17v2a2 2 0 01-2 2H7a2 2 0 01-2-2V9a2 2 0 012-2h2l3 3 3-3h2a2 2 0 012 2z"></path>
    </svg>
  );
}
function TVIcon() {
  return (
    <svg className="w-5 h-5 text-[#0C3D4C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2 12h20M12 2v20m-7-3h14m0 0H2m0 12V2m0 0v20"></path>
    </svg>
  );
}
function BroadbandIcon() {
  return (
    <svg className="w-5 h-5 text-[#0C3D4C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
    </svg>
  );
}
function FastagIcon() {
  return (
    <svg className="w-5 h-5 text-[#0C3D4C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.335-1.857M7 20H2v-2a3 3 0 005.356-1.857M7 20v-2c0-.656-.126-1.283.335-1.857m0 0a5.002 5.002 0 019.238 0M17 20H3m12 0c0-.656-.126-1.283.335-1.857m0 0a5.002 5.002 0 019.238 0m-9.238 0a3 3 0 01-5.356-1.857M7 20v-2c0-.656-.126-1.283-.335-1.857m0 0a3 3 0 005.356-1.857m0 0a5.002 5.002 0 01-9.238 0"></path>
    </svg>
  );
}
function GasIcon() {
  return (
    <svg className="w-5 h-5 text-[#0C3D4C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18v-6m0 0v-6m0 6a3 3 0 110-6m0 6a3 3 0 100-6m0 6v3a3 3 0 110-6v3zm-9-6a3 3 0 100-6m0 6v3a3 3 0 01-3 3H6a3 3 0 01-3-3v-3m12-6H9m12 0v3a3 3 0 01-3 3h-3a3 3 0 01-3-3V6m12 6a3 3 0 100-6m0 6v3a3 3 0 003 3h3a3 3 0 003-3v-3m-9 6a3 3 0 100-6m0 6v3a3 3 0 013 3h3a3 3 0 003-3v-3m-9-6v-3a3 3 0 00-3-3H6a3 3 0 00-3 3v3m12-6h-3a3 3 0 00-3 3v3a3 3 0 003 3h3a3 3 0 003-3z"></path>
    </svg>
  );
}
function WaterIcon() {
  return (
    <svg className="w-5 h-5 text-[#0C3D4C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z"></path>
    </svg>
  );
}
function CreditCardIcon() {
  return (
    <svg className="w-5 h-5 text-[#0C3D4C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 3"></path>
    </svg>
  );
}
function LoanIcon() {
  return (
    <svg className="w-5 h-5 text-[#0C3D4C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
    </svg>
  );
}
function DefaultIcon() {
  return (
    <svg className="w-5 h-5 text-[#0C3D4C]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
    </svg>
  );
}

const CATEGORY_ICONS = {
  electricity: PowerIcon,
  mobile: MobileIcon,
  dth: TVIcon,
  broadband: BroadbandIcon,
  fastag: FastagIcon,
  gas: GasIcon,
  water: WaterIcon,
  creditcard: CreditCardIcon,
  loanemi: LoanIcon,
};

function getIcon(name) {
  const key = String(name || "").toLowerCase().replace(/[^a-z]/g, "");
  const Comp = CATEGORY_ICONS[key] || DefaultIcon;
  return <Comp />;
}

const POPULAR = ["Electricity", "Mobile Postpaid", "DTH", "Broadband", "FASTag", "Gas", "Water", "Credit Card", "Loan EMI"];

/* ---------- Illustrations ---------- */
function EmptyIllustration() {
  return (
    <svg className="w-16 h-16 text-[#CBD5E1] mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
    </svg>
  );
}
function SuccessIllustration() {
  return (
    <svg className="w-14 h-14 text-[#10B981] mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 3"></path>
    </svg>
  );
}
function ErrorIllustration() {
  return (
    <svg className="w-14 h-14 text-[#EF4444] mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"></path>
    </svg>
  );
}

const SKELETON_CARDS = Array.from({ length: 8 });

function ShortfallMsg(err) {
  const msg = String(err?.message || "");
  const m = msg.match(/shortfall of ([^\.]+)/i);
  if (m) return `Insufficient balance. Shortfall: ${m[1]}.`;
  if (msg.toLowerCase().includes("insufficient")) return "Insufficient wallet balance. Please add money.";
  return msg || "Payment could not be completed.";
}

function friendlyError(err) {
  const msg = String(err?.message || "");
  const code = String(err?.code || "");
  if (code === "SERVICE_NOT_CONFIGURED" || msg.includes("being set up")) return "This service is being set up. Please try again later.";
  if (code === "KYC_REQUIRED" || msg.includes("KYC")) return "Complete KYC to continue.";
  if (code === "INSUFFICIENT_BALANCE" || msg.toLowerCase().includes("insufficient")) return ShortfallMsg(err);
  if (msg.toLowerCase().includes("network") || msg.toLowerCase().includes("connection")) return "Check your connection. Please try again.";
  return msg || "Something went wrong.";
}

export default function BillPaymentsPage() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pageError, setPageError] = useState("");
  const [categoryQuery, setCategoryQuery] = useState("");
  const [billers, setBillers] = useState([]);
  const [billersLoading, setBillersLoading] = useState(false);
  const prefetchTimeout = useRef(null);
  const appCategoryRequest = useRef(0);

  /* ---------- Bill flow state ---------- */
  const [stage, setStage] = useState("categories");
  const [selectedBiller, setSelectedBiller] = useState(null);
  const [consumerNumber, setConsumerNumber] = useState("");
  const [formValues, setFormValues] = useState({});
  const [fieldErrors, setFieldErrors] = useState({});
  const [fetchResult, setFetchResult] = useState(null);
  const [payBusy, setPayBusy] = useState(false);
  const [showPaymentApp, setShowPaymentApp] = useState(false);
  const [payError, setPayError] = useState("");
  const pollTimer = useRef(null);
  const [paymentResult, setPaymentResult] = useState(null);

  /* ---------- Loaders ---------- */
  const loadCategories = useCallback(async () => {
    try {
      const cached = typeof sessionStorage !== "undefined" ? sessionStorage.getItem("savedost:bill:categories") : null;
      if (cached) {
        const list = JSON.parse(cached);
        setCategories(Array.isArray(list) && list.length
          ? list : POPULAR.map(name => ({ name })));
        setLoading(false);
        return;
      }
      const res = await fetch("/api/backend/bill-payments/categories", {
            credentials: "include"
        }).then(r => r.ok ? r.json() : { data: [] });
      const data = Array.isArray(res && res.data) ? res.data : [];
      if (typeof sessionStorage !== "undefined") {
        sessionStorage.setItem("savedost:bill:categories", JSON.stringify(data));
        sessionStorage.setItem("savedost:bill:categories:ts", String(Date.now()));
      }
      setCategories(data.length ? data : POPULAR.map(name => ({ name })));
    } catch {
      setCategories(POPULAR.map(name => ({ name })));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  /* ---------- Prefetch ---------- */
  const prefetchBillers = useCallback((cat) => {
    if (prefetchTimeout.current) clearTimeout(prefetchTimeout.current);
    prefetchTimeout.current = setTimeout(async () => {
      try {
        const res = await paymentApi("bill-payments/billers?category=" + encodeURIComponent(cat));
        const data = Array.isArray(res && res.data) ? res.data : [];
        setBillers(data);
      } catch {
        /* ignore prefetch failures */
      } finally {
        setBillersLoading(false);
      }
    }, 150);
  }, []);

  const cancelPrefetch = useCallback(() => {
    if (prefetchTimeout.current) clearTimeout(prefetchTimeout.current);
  }, []);

  const filtered = useMemo(() => {
    const q = String(categoryQuery || "").toLowerCase();
    return categories.filter(function (c) {
      return String(c && c.name || "").toLowerCase().includes(q);
    });
  }, [categories, categoryQuery]);


  /* FINUNIQUE_PUBLIC_BILL_HANDOFF */

  const openAppCategory = async (category) => {
    const request = ++appCategoryRequest.current;
    const cat = typeof category === "string"
      ? { name: category } : category;

    if (!cat?.name) return;

    setSelectedBiller(cat);
    setConsumerNumber("");
    setFormValues({});
    setFieldErrors({});
    setPayError("");
    setFetchResult(null);
    setBillers([]);
    setBillersLoading(true);
    setStage("billers");

    try {
      const response = await fetch(
        "/api/backend/bill-payments/billers?category=" +
        encodeURIComponent(cat.name),
        { credentials: "include" }
      );

      const result = response.ok
        ? await response.json() : null;

      if (request !== appCategoryRequest.current) return;

      if (Array.isArray(result?.data) && result.data.length) {
        setBillers(result.data);
        return;
      }
    } catch {
      if (request !== appCategoryRequest.current) return;
    } finally {
      if (request === appCategoryRequest.current)
        setBillersLoading(false);
    }

    setSelectedBiller({
      name: cat.name,
      appCategoryOnly: true,
      inputFields: [{
        key: "providerName",
        label: "Biller / Provider",
        placeholder: "Enter biller name"
      }]
    });

    setStage("details");
  };

  const sendFetchApp = () => {
    const errors = validateForm(selectedBiller?.inputFields || []);

    if (!consumerNumber.trim()) {
      errors.consumerNumber = "Enter your customer or account number.";
    }

    if (Object.keys(errors).length) {
      setFieldErrors(errors);
      return;
    }

    setFieldErrors({});
    setPayError("");
    setStage("app-review");
  };

  /* ---------- Bill flow actions ---------- */
  const handleFormChange = (key, value) => {
    setFormValues((prev) => ({ ...prev, [key]: value }));
    setFieldErrors((prev) => ({ ...prev, [key]: "" }));
  };

  const validateForm = (inputFields) => {
    const errors = {};
    for (const field of inputFields || []) {
      const value = String(formValues[field.key] || "").trim();
      if (!value) {
        errors[field.key] = `${field.label} is required.`;
        continue;
      }
      if (field.regex) {
        try {
          if (!new RegExp(field.regex).test(value)) {
            errors[field.key] = `Enter a valid ${field.label.toLowerCase()}.`;
          }
        } catch {
          errors[field.key] = `This field's input form is unavailable right now.`;
        }
      }
      if (field.min != null && value.length < field.min) {
        errors[field.key] = `${field.label} must be at least ${field.min} characters.`;
      }
      if (field.max != null && value.length > field.max) {
        errors[field.key] = `${field.label} must be at most ${field.max} characters.`;
      }
    }
    return errors;
  };

  const handleConsumerChange = (e) => {
    setConsumerNumber(e.target.value.replace(/\s/g, ""));
    setFieldErrors({});
  };

  const sendFetch = async () => {
    const inputFields = selectedBiller?.inputFields || [];
    const errors = validateForm(inputFields);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }
    setPayBusy(true);
    setPayError("");
    try {
      const res = await paymentApi("bill-payments/fetch", {
        method: "POST",
        body: { billerId: selectedBiller._id || selectedBiller.id, consumerNumber: consumerNumber.trim() },
      });
      const data = res && res.data ? res.data : {};
      setFetchResult(data);
      setStage("fetch");
    } catch (err) {
      setPayError(friendlyError(err));
    } finally {
      setPayBusy(false);
    }
  };

  const payBill = async () => {
    if (!fetchResult) return;
    setPayBusy(true);
    setPayError("");
    try {
      const res = await paymentApi("bill-payments/pay", {
        method: "POST",
        body: {
          billerId: selectedBiller._id || selectedBiller.id,
          consumerNumber: consumerNumber.trim(),
          amount: fetchResult.amount,
          fetchId: fetchResult.fetchId,
          idempotencyKey: makeIdempotencyKey("bill-pay"),
        },
      });
      const data = res && res.data ? res.data : {};
      if (data.status === "success") {
        setPaymentResult("success");
        setStage("result");
      } else if (data.status === "pending") {
        setPaymentResult("pending");
        startPolling(data.externalRef);
      } else {
        setPaymentResult("failed");
        setPayError(data.message || "Bill payment failed.");
      }
    } catch (err) {
      setPaymentResult("failed");
      setPayError(mapPaymentError(err));
    } finally {
      setPayBusy(false);
    }
  };

  const startPolling = (externalRef) => {
    if (pollTimer.current) clearInterval(pollTimer.current);
    let polls = 0;
    pollTimer.current = setInterval(async () => {
      polls += 1;
      if (polls > 24) {
        clearInterval(pollTimer.current);
        setPaymentResult("failed");
        setPayError("Payment is taking longer than expected. Please check your statement.");
        return;
      }
      try {
        const res = await paymentApi("bill-payments/status/" + encodeURIComponent(externalRef), { method: "GET" });
        const data = res && res.data ? res.data : {};
        const st = String(data.status || "").toLowerCase();
        if (st === "success") {
          clearInterval(pollTimer.current);
          setPaymentResult("success");
        } else if (st === "failed") {
          clearInterval(pollTimer.current);
          setPaymentResult("failed");
          setPayError(data.message || "Payment failed.");
        }
      } catch {
        /* keep polling */
      }
    }, 5000);
  };

  useEffect(() => {
    return () => {
      if (pollTimer.current) clearInterval(pollTimer.current);
    };
  }, [pollTimer]);

  return (
    <div className="billPaymentsPage bg-[#f1f8fa] px-4 py-6 sm:px-6 lg:px-8">
        {/* ================= CATEGORY PAGE ================= */}
        {stage === "categories" && (
          <>
            <PageHeader
              title="Bill Payments"
              subtitle="Fetch and pay your household bills."
              actions={
                <div className="flex flex-col sm:flex-row gap-2">
                  <Link href="/wallet/statement" className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-[#cfe5eb] bg-white px-4 text-sm font-semibold text-[#026381] hover:bg-[#f1fafb]">
                    Bill history <ArrowRight size={14} />
                  </Link>
                </div>
              }
            />

            {pageError ? (
              <ErrorState title="Unable to load categories" description={pageError} onRetry={loadCategories} retryLabel="Try again" />
            ) : null}

            {/* Hero search */}
            <Card className="relative overflow-hidden rounded-[26px] bg-[linear-gradient(135deg,#0C3D4C_0%,#026381_100%)] text-white p-5 sm:p-7 shadow-[0_16px_40px_rgba(12,61,76,0.2)]">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full animate-[shimmer_3s_infinite] pointer-events-none"></div>
              <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex flex-col">
                  <p className="text-sm font-medium text-white/75 uppercase tracking-wider">Choose a biller</p>
                  <h1 className="mt-1 text-2xl font-bold text-white sm:text-3xl">Pay your bills in a few taps</h1>
                  <p className="mt-2 text-sm text-white/90 max-w-md">Electricity, water, gas, DTH, broadband, FASTag, credit card, loan EMI and more.</p>
                </div>
                <div className="relative w-full sm:w-96">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/60" />
                  <Input
                    id="category-search"
                    label=""
                    value={categoryQuery}
                    onChange={(e) => setCategoryQuery(e.target.value)}
                    placeholder="Search biller or category"
                    className="pl-10 bg-white/10 border-white/20 text-white placeholder-white/60 focus:border-white focus:ring-white"
                    autoComplete="off"
                  />
                  {categoryQuery.trim() && (
                    <button
                      type="button"
                      onClick={() => setCategoryQuery("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60 hover:text-white"
                    >
                      <span className="sr-only">Clear</span>
                      <span className="w-4 h-4">✕</span>
                    </button>
                  )}
                </div>
              </div>
            </Card>

            {/* Quick features row */}
            <Card className="mt-4 rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-sm sm:p-6">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="flex items-center gap-3 cursor-pointer hover:bg-[#f1fafb] rounded-lg p-3 transition-colors">
                  <Wallet className="w-5 h-5 text-[#0C3D4C]" />
                  <div>
                    <p className="text-sm font-semibold text-[#0C3D4C]">Saved billers</p>
                    <p className="text-xs text-[#6B7280]">Pay again in one tap</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#CBD5E1]" />
                </div>
                <div className="flex items-center gap-3 cursor-pointer hover:bg-[#f1fafb] rounded-lg p-3 transition-colors">
                  <Clock className="w-5 h-5 text-[#0C3D4C]" />
                  <div>
                    <p className="text-sm font-semibold text-[#0C3D4C]">Recent bills</p>
                    <p className="text-xs text-[#6B7280]">Pay again in one tap</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#CBD5E1]" />
                </div>
                <div className="flex items-center gap-3 cursor-pointer hover:bg-[#f1fafb] rounded-lg p-3 transition-colors">
                  <Bell className="w-5 h-5 text-[#0C3D4C]" />
                  <div>
                    <p className="text-sm font-semibold text-[#0C3D4C]">Due-soon reminders</p>
                    <p className="text-xs text-[#6B7280]">Bills due within 7 days</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#CBD5E1]" />
                </div>
                <div className="flex items-center gap-3 cursor-pointer hover:bg-[#f1fafb] rounded-lg p-3 transition-colors">
                  <Plus className="w-5 h-5 text-[#0C3D4C]" />
                  <div>
                    <p className="text-sm font-semibold text-[#0C3D4C]">Repeat last payment</p>
                    <p className="text-xs text-[#6B7280]">Pay the same biller again</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#CBD5E1]" />
                </div>
              </div>
            </Card>

            {/* Popular */}
            <section className="mt-4">
              <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider mb-3">Popular</p>
              <div className="flex gap-2 sm:flex-wrap">
                {POPULAR.map((name) => {
                  const cat = categories.find(function (c) { return c.name === name; });
                  return (
                    <Button
                      key={name}
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        openAppCategory(cat || name);
                      }}
                      className="whitespace-nowrap"
                    >
                      {name}
                    </Button>
                  );
                })}
              </div>
            </section>

            {/* All categories grid */}
            <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
              {loading ? (
                SKELETON_CARDS.map((_, i) => (
                  <Skeleton key={i} width="100%" height="140" rounded="xl" />
                ))
              ) : filtered.length === 0 ? (
                <div className="col-span-full">
                  <EmptyState title="No categories found" description="Try adjusting your search" icon={<EmptyIllustration />} />
                </div>
              ) : (
                filtered.map((cat) => (
                  <Card
                    key={cat.name}
                    padded={false}
                    className="cursor-pointer hover:shadow-md transition-shadow group border-2 border-transparent hover:border-[#0C3D4C] hover:rounded-2xl"
                    onClick={() => openAppCategory(cat)}
                  >
                    <div className="p-5 sm:p-6">
                      <div className="flex items-center justify-between mb-3">
                        <div className="p-3 rounded-xl bg-[#F1F5F9] text-[#0C3D4C]">
                          {getIcon(cat.name)}
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#CBD5E1] group-hover:text-[#0C3D4C] transition-transform duration-200 group-hover:translate-x-1" />
                      </div>
                      <p className="font-semibold text-[#111827] leading-tight">{cat.name}</p>
                      <p className="text-xs text-[#6B7280] mt-1">{cat.state || "All states"}</p>
                    </div>
                  </Card>
                ))
              )}
            </div>
          </>
        )}

        {/* ================= BILLER LIST ================= */}
        {stage === "billers" && selectedBiller && (
          <>
            <PageHeader title={selectedBiller.name} subtitle="Choose this biller to pay your bill." />
            {pageError ? (
              <ErrorState title="Unable to load billers" description={pageError} onRetry={loadCategories} retryLabel="Try again" />
            ) : null}
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6">
              {billersLoading ? (
                <div className="col-span-full flex items-center justify-center py-10">
                  <Skeleton width="200" height="140" rounded="xl" />
                </div>
              ) : billers.length === 0 ? (
                <div className="col-span-full">
                  <EmptyState title="No billers found" description={`No billers available for ${selectedBiller.name}.`} icon={<EmptyIllustration />} />
                </div>
              ) : (
                billers.map((biller) => (
                  <Card key={biller.code || biller.name} padded={false} className="cursor-pointer hover:shadow-md transition-shadow"
        onClick={() => {
          setSelectedBiller(biller);
          setConsumerNumber("");
          setFormValues({});
          setFieldErrors({});
          setStage("details");
        }}>
                    <div className="p-5 sm:p-6">
                      <div className="flex items-start justify-between mb-3">
                        <div className="p-3 rounded-xl bg-[#F1F5F9] text-[#0C3D4C]">
                          {getIcon(biller.name)}
                        </div>
                        <ArrowRight className="w-4 h-4 text-[#CBD5E1]" />
                      </div>
                      <h3 className="font-semibold text-[#111827]">{biller.name}</h3>
                      <p className="mt-1 text-xs text-[#6B7280]">{biller.state || ""}</p>
                      <div className="mt-3 flex items-center justify-between">
                        <span className="text-sm font-medium text-[#0C3D4C]">{biller.minAmount != null ? "\u20B9" + biller.minAmount : "\u2014"}</span>
                        <span className="text-sm font-medium text-[#0C3D4C]">{biller.maxAmount != null ? "\u20B9" + biller.maxAmount : "\u2014"}</span>
                      </div>
                    </div>
                  </Card>
                ))
              )}
            </div>
          </>
        )}

        {/* ================= DETAILS (input fields) ================= */}
        {stage === "details" && selectedBiller && (
          <>
            <PageHeader title={selectedBiller.name} subtitle="Enter details before continuing in the finUnique app." />
            {pageError ? (
              <ErrorState title="Unable to load biller" description={pageError} onRetry={loadCategories} retryLabel="Try again" />
            ) : null}
            <Card title="Bill details" className="mt-4 rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-sm sm:p-6">
              <form onSubmit={(e) => { e.preventDefault(); sendFetchApp(); }} className="space-y-4">
                <Input
                  id="consumer-number"
                  label="Customer / Account Number"
                  value={consumerNumber}
                  onChange={handleConsumerChange}
                  placeholder="Enter customer or account number"
                  error={fieldErrors.consumerNumber}
                  autoComplete="off"
                />
                {(selectedBiller.inputFields || []).map((field) => (
                  <div key={field.key}>
                    <Input
                      id={"field-" + field.key}
                      label={field.label || field.key}
                      value={formValues[field.key] || ""}
                      onChange={(e) => handleFormChange(field.key, e.target.value)}
                      placeholder={field.placeholder || ""}
                      error={fieldErrors[field.key]}
                      autoComplete="off"
                    />
                    {fieldErrors[field.key] && <p className="text-xs text-[#EF4444] font-medium mt-1">{fieldErrors[field.key]}</p>}
                  </div>
                ))}
                <div className="flex items-center justify-between mt-6">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setStage("categories")}
                    disabled={payBusy}
                  >
                    Back
                  </Button>
                  <Button type="submit" disabled={payBusy || !consumerNumber.trim()} fullWidth>
                    {payBusy ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ArrowRight size={16} />}{" Review details"}
                  </Button>
                </div>
              </form>
            </Card>
            {payError ? (
              <ErrorState title="Could not review details" description={payError} onRetry={sendFetchApp} retryLabel="Retry" />
            ) : null}
          </>
        )}

        {stage === "app-review" && selectedBiller && (
          <>
            <PageHeader
              title="Confirm bill"
              subtitle="Review your details before continuing."
            />

            <Card className="mt-4 rounded-xl p-5">
              <p className="font-semibold">
                {selectedBiller.appCategoryOnly
                  ? formValues.providerName
                  : selectedBiller.name}
              </p>

              <p className="mt-2">
                Account: ****{consumerNumber.trim().slice(-4)}
              </p>

              <p className="mt-4 text-sm text-slate-600">
                Bill amount and due date will be verified in the finUnique app.
                Enter your details again there. No website payment is initiated.
              </p>

              <div className="mt-6 flex justify-between gap-3">
                <Button type="button" variant="outline"
                  onClick={() => setStage("details")}>
                  Change details
                </Button>

                <Button type="button"
                  onClick={() => setShowPaymentApp(true)}>
                  Pay Now
                </Button>
              </div>
            </Card>
          </>
        )}

        {/* ================= FETCH RESULT ================= */}
        {stage === "fetch" && fetchResult && (
          <>
            <PageHeader title="Confirm bill" subtitle="Review the details before paying." />
            {payError ? (
              <ErrorState title="Could not fetch bill" description={payError} onRetry={sendFetch} retryLabel="Retry" />
            ) : null}
            <Card className="mt-4 rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-sm sm:p-6">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div>
                  <p className="text-xs text-[#6B7280]">Customer name</p>
                  <p className="font-semibold text-[#0C3D4C]">{fetchResult.customerName || "—"}</p>
                </div>
                <div>
                  <p className="text-xs text-[#6B7280]">Bill number</p>
                  <p className="font-semibold text-[#374151] text-mono">{fetchResult.billNumber || "—"}</p>
                </div>
                <div>
                  <p className="text-xs text-[#6B7280]">Amount</p>
                  <p className="font-bold text-[#0C3D4C]">\u20B9{formatMoney(fetchResult.amount)}</p>
                </div>
                <div>
                  <p className="text-xs text-[#6B7280]">Due date</p>
                  <p className="font-semibold text-[#EF4444]">
                    <Badge variant="warning">{new Date(fetchResult.dueDate).toLocaleDateString()}</Badge>
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#6B7280]">Biller</p>
                  <p className="font-semibold text-[#374151]">{selectedBiller?.name || "—"}</p>
                </div>
                <div>
                  <p className="text-xs text-[#6B7280]">Pay now</p>
                  <p className="font-bold text-[#0C3D4C]">\u20B9{formatMoney(fetchResult.amount)}</p>
                </div>
              </div>
              <div className="mt-6 flex items-center justify-between">
                <Button variant="outline" onClick={() => setStage("details")} disabled={payBusy}>
                  Change details
                </Button>
                <Button type="button" onClick={() => { if (fetchResult) setShowPaymentApp(true); }} disabled={payBusy} className="w-full sm:w-auto">
                  {payBusy ? <RefreshCw className="w-4 h-4 animate-spin" /> : <ArrowRight size={16} />}{" Pay now"}
                </Button>
              </div>
            </Card>
          </>
        )}

        {/* ================= RESULT ================= */}
        {stage === "result" && (
          <>
            <PageHeader title="Payment result" subtitle={paymentResult === "success" ? "Your bill has been paid." : paymentResult === "pending" ? "Your payment is being processed." : "Your payment could not be completed."} />
            {paymentResult === "success" && (
              <Card className="mt-4 rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-sm text-center">
                {SuccessIllustration()}
                <h2 className="text-2xl font-bold text-[#0C3D4C]">Bill paid successfully</h2>
                <p className="mt-2 text-sm text-[#6B7280]">
                  Your bill payment of <span className="font-bold">\u20B9{formatMoney(fetchResult.amount)}</span> has been completed.
                </p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-lg border border-[#E2E8F0] p-4">
                    <p className="text-xs text-[#6B7280]">Reference</p>
                    <p className="font-mono text-sm text-[#374151]">{fetchResult.externalRef || "—"}</p>
                  </div>
                  <div className="rounded-lg border border-[#E2E8F0] p-4">
                    <p className="text-xs text-[#6B7280]">Receipt code</p>
                    <p className="font-mono text-sm text-[#374151]">{fetchResult.receiptCode || "—"}</p>
                  </div>
                </div>
                <div className="mt-6 flex flex-col sm:flex-row gap-2">
                  <Button onClick={() => { setStage("categories"); setFetchResult(null); setPaymentResult(null); }} fullWidth>
                    Pay another bill
                  </Button>
                  <Button variant="outline" onClick={() => { /* download receipt */ }} fullWidth>
                    Download receipt <Copy size={16} />
                  </Button>
                </div>
              </Card>
            )}
            {paymentResult === "pending" && (
              <Card className="mt-4 rounded-xl border border-[#E2E8F0] bg-white p-6 shadow-sm text-center">
                <RefreshCw className="w-12 h-12 text-[#0C3D4C] mb-4 animate-spin" />
                <h2 className="text-2xl font-bold text-[#0C3D4C]">Payment in progress</h2>
                <p className="mt-2 text-sm text-[#6B7280]">We\u2019re confirming your payment. Please wait while we check the status.</p>
                <div className="mt-6">
                  <Button variant="outline" onClick={() => { setStage("categories"); setFetchResult(null); setPaymentResult(null); }} fullWidth>
                    Go to categories
                  </Button>
                </div>
              </Card>
            )}
            {paymentResult === "failed" && (
              <Card className="mt-4 rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-6 shadow-sm text-center">
                {ErrorIllustration()}
                <h2 className="text-2xl font-bold text-[#0C3D4C]">Payment failed</h2>
                <p className="mt-2 text-sm text-[#6B7280]">{payError || "The payment could not be completed."}</p>
                <div className="mt-6 flex flex-col sm:flex-row gap-2">
                  <Button onClick={() => { if (fetchResult) setShowPaymentApp(true); }} fullWidth>Try again</Button>
                  <Button variant="outline" onClick={() => { setStage("categories"); setFetchResult(null); setPaymentResult(null); setPayError(""); }} fullWidth>
                    Cancel
                  </Button>
                </div>
              </Card>
            )}
          </>
        )}

        {/* Business Utility Bill Payment Solution (BBPS / Bharat Connect) */}
        <section className="mt-10 border-t border-[#E2E8F0] pt-8">
          <div className="mb-5">
            <Badge variant="outline" className="mb-2 border-[#0C3D4C]/20 text-[#0C3D4C]">
              Business Utility Solution
            </Badge>
            <h2 className="text-xl font-bold text-[#0C3D4C] sm:text-2xl">
              Utility Bill Payment Solution for Businesses
            </h2>
            <p className="mt-1 text-sm text-[#6B7280]">
              Streamline recurring corporate utility expenses—electricity, water, gas, broadband, FASTag, and municipal taxes—through BBPS / Bharat Connect.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Card className="rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
              <h3 className="text-base font-semibold text-[#0C3D4C]">Unified Dashboard & Automation</h3>
              <p className="mt-1.5 text-sm text-[#6B7280]">
                Manage, track, and clear recurring utility expenditures across branches and offices from a single corporate interface.
              </p>
            </Card>
            <Card className="rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
              <h3 className="text-base font-semibold text-[#0C3D4C]">BBPS / Bharat Connect Interoperability</h3>
              <p className="mt-1.5 text-sm text-[#6B7280]">
                Centralized, secure biller network with real-time bill fetch, instant payment confirmation, and automated reconciliation.
              </p>
            </Card>
            <Card className="rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
              <h3 className="text-base font-semibold text-[#0C3D4C]">API & ERP Integration</h3>
              <p className="mt-1.5 text-sm text-[#6B7280]">
                Embed or automate utility bill payment workflows directly into your existing ERP, accounting, or internal software systems.
              </p>
            </Card>
            <Card className="rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
              <h3 className="text-base font-semibold text-[#0C3D4C]">Expense & Cash Flow Management</h3>
              <p className="mt-1.5 text-sm text-[#6B7280]">
                Eliminate administrative friction, avoid late-payment penalties, and maintain clear digital receipts for auditing and tax compliance.
              </p>
            </Card>
          </div>
        </section>

        {/* Supported Bill Categories & FAQs */}
        <section className="mt-10 space-y-8 border-t border-[#E2E8F0] pt-8">
          <div>
            <h2 className="text-xl font-bold text-[#0C3D4C] sm:text-2xl">
              Supported Utility &amp; Bill Categories
            </h2>
            <p className="mt-1 text-sm text-[#6B7280]">
              Pay all your household and business bills in one place via Bharat Connect (BBPS).
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {[
                "Electricity Bills",
                "Water Supply",
                "Piped Gas & LPG",
                "Broadband & Landline",
                "DTH Recharge",
                "FASTag Recharge",
                "Loan EMI",
                "Credit Card Bills",
                "Municipal Taxes",
                "Insurance Premiums",
              ].map((cat) => (
                <div
                  key={cat}
                  className="rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm font-medium text-[#0C3D4C] shadow-sm"
                >
                  {cat}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#0C3D4C] sm:text-2xl">
              Bill Payment FAQs
            </h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {[
                {
                  q: "How do I fetch and pay my bill on finUnique?",
                  a: "Select your bill category and biller, enter your consumer or account number to fetch the due amount, and pay via UPI, card, or wallet.",
                },
                {
                  q: "Are bill payments processed through BBPS?",
                  a: "Yes, finUnique uses the Bharat Bill Payment System (Bharat Connect) for secure, instant bill fetch and confirmation.",
                },
                {
                  q: "Where can I see my past bill receipts?",
                  a: "Click on 'Bill history' at the top right of this page to view and download all your past payment receipts.",
                },
                {
                  q: "What if a bill payment is pending?",
                  a: "Pending transactions are automatically reconciled with the biller, and you receive an instant status update once confirmed.",
                },
              ].map((faq) => (
                <Card key={faq.q} className="rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
                  <h3 className="text-sm font-semibold text-[#0C3D4C]">{faq.q}</h3>
                  <p className="mt-1.5 text-xs text-[#6B7280]">{faq.a}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

      <PaymentAppModal
        open={showPaymentApp}
        onClose={() => setShowPaymentApp(false)}
        service="Bill Payment"
      />
      </div>
    );
  }
