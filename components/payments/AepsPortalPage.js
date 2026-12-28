
"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Download, Fingerprint, IdCard, ShieldCheck, ArrowRight,
  ArrowLeft, CheckCircle2, Clock, AlertTriangle, ChevronDown,
  Smartphone, Landmark, Wallet, ReceiptText, Users, LockKeyhole,
  BadgeCheck, Banknote, Activity, CircleDollarSign, RefreshCw,
  HandCoins, Building2, CreditCard, Eye, Zap, Headphones,
  ArrowUpRight, Check, Sparkles
} from "lucide-react";

import PaymentStatusScreen from "./PaymentStatusScreen";
import { ErrorNotice, HistoryTable, LoadingSkeleton } from "./WalletBillShared";
import { downloadCsv } from "./paymentDownloads";
import {
  clearIdempotencyKey, formatMoney, formatPaymentDate,
  isTerminalPaymentStatus, makeIdempotencyKey,
  mapPaymentError, paymentApi
} from "./walletBillApi";
import {
  Card, Field, FeaturePage, inputClass, buttonClass,
  secondaryButtonClass, ServiceModeNotice, StatusBadge,
  rowsInRange
} from "./PartTwoShared";
import { useServiceMode } from "./useServiceMode";

const actionLabels = {
  balance: "Balance enquiry",
  withdraw: "Cash withdrawal",
  "mini-statement": "Mini statement",
  "aadhaar-pay": "Aadhaar Pay",
};

const imageStyle =
  "h-full w-full object-cover transition-transform duration-700 group-hover:scale-105";

const questions = [
  {
    question: "What is AEPS banking?",
    answer:
      "Aadhaar Enabled Payment System (AEPS) is a bank-led payment system that enables eligible customers to access supported basic banking services using Aadhaar authentication through authorised banking channels."
  },
  {
    question: "What services are available through AEPS?",
    answer:
      "Depending on the participating bank and enabled service, AEPS can support balance enquiries, cash withdrawals, mini statements and Aadhaar Pay."
  },
  {
    question: "Is Aadhaar required for AEPS?",
    answer:
      "Aadhaar authentication is an essential part of AEPS transactions. Your Aadhaar must be appropriately linked with your bank account for eligible services."
  },
  {
    question: "Can I check my bank balance through AEPS?",
    answer:
      "Yes, an eligible customer can request a balance enquiry through a supported AEPS banking channel."
  },
  {
    question: "Is biometric authentication necessary?",
    answer:
      "AEPS transactions generally use biometric authentication through an authorised device and participating service provider."
  },
  {
    question: "What should I do if a transaction is pending?",
    answer:
      "Check the transaction status through the authorised service provider. Keep your transaction reference and avoid repeating the transaction until its outcome is clear."
  },
  {
    question: "Does this page provide live biometric banking?",
    answer:
      "This interface supports the configured service mode. Simulation mode is for testing only and does not perform real banking transactions or collect biometric data."
  }
];

const services = [
  {
    icon: Wallet,
    title: "Balance Enquiry",
    subtitle: "Check account balance",
    description:
      "Review the available balance of an eligible linked bank account through a supported AEPS service.",
    color: "bg-cyan-50 text-cyan-700",
    image:
      "https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?auto=format&fit=crop&w=900&q=85"
  },
  {
    icon: Banknote,
    title: "Cash Withdrawal",
    subtitle: "Access your money",
    description:
      "Eligible customers can request cash withdrawals through authorised AEPS banking channels.",
    color: "bg-emerald-50 text-emerald-700",
    image:
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=85"
  },
  {
    icon: ReceiptText,
    title: "Mini Statement",
    subtitle: "Review recent transactions",
    description:
      "Access a mini statement to review supported recent account transaction information.",
    color: "bg-violet-50 text-violet-700",
    image:
      "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=900&q=85"
  },
  {
    icon: Smartphone,
    title: "Aadhaar Pay",
    subtitle: "Aadhaar-enabled payments",
    description:
      "Explore Aadhaar-based payment acceptance through eligible participating banking services.",
    color: "bg-amber-50 text-amber-700",
    image:
      "https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?auto=format&fit=crop&w=900&q=85"
  }
];

function isKycRequired(error) {
  const data = error?.data || {};
  const code = String(data?.code || "").toUpperCase();
  const message = String(
    data?.message || error?.message || ""
  ).toUpperCase();

  return (
    code === "KYC_REQUIRED" ||
    message.includes("KYC_REQUIRED") ||
    message.includes("KYC REQUIRED")
  );
}

function isToday(value) {
  const date = new Date(value);

  if (!Number.isFinite(date.getTime())) return false;

  const now = new Date();

  return (
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate()
  );
}

function SectionLabel({ children, light = false }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[.15em] ${light
        ? "border border-white/20 bg-white/10 text-cyan-100"
        : "border border-[#cde8ed] bg-[#eaf7f9] text-[#087e9b]"
      }`}>
      <Sparkles size={13} />
      {children}
    </span>
  );
}

function SectionHeading({ label, title, description, light = false }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <SectionLabel light={light}>{label}</SectionLabel>

      <h2 className={`mt-5 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl ${light ? "text-white" : "text-[#0C3D4C]"
        }`}>
        {title}
      </h2>

      {description && (
        <p className={`mt-5 text-sm leading-8 sm:text-base ${light ? "text-slate-300" : "text-slate-600"
          }`}>
          {description}
        </p>
      )}
    </div>
  );
}

function ImageFrame({ src, alt, className = "" }) {
  return (
    <div className={`group relative overflow-hidden rounded-3xl bg-[#eaf4f6] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={imageStyle}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#062e3c]/35 via-transparent to-transparent opacity-70" />
    </div>
  );
}

export default function AepsPortalPage() {
  const { config, loading: modeLoading, error: modeError } =
    useServiceMode();

  const mode = config?.services?.aeps?.mode;
  const active = config?.services?.aeps?.active;
  const mock = mode === "mock" && active !== false;

  const [loading, setLoading] = useState(true);
  const [banks, setBanks] = useState([]);
  const [report, setReport] = useState([]);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState("");

  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [loginAadhaar, setLoginAadhaar] = useState("");

  const [sessionReady, setSessionReady] = useState(false);
  const [sessionMasked, setSessionMasked] = useState("");
  const [captureReady, setCaptureReady] = useState(false);

  const [action, setAction] = useState("balance");
  const [actionAadhaar, setActionAadhaar] = useState("");
  const [amount, setAmount] = useState("");
  const [bank, setBank] = useState("");
  const [testStatus, setTestStatus] = useState("success");
  const [result, setResult] = useState(null);

  const [reportType, setReportType] = useState("");
  const [reportStatus, setReportStatus] = useState("");
  const [reportDuration, setReportDuration] = useState("all");
  const [reportSearch, setReportSearch] = useState("");

  const [kycRequired, setKycRequired] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const actionLock = useRef(false);

  // Load original AEPS data and activity report.
  const loadData = useCallback(async () => {
    setError("");

    try {
      const [bankResponse, reportResponse] = await Promise.all([
        paymentApi("aeps/banks"),
        paymentApi("aeps/report"),
      ]);

      const availableBanks = Array.isArray(bankResponse?.data)
        ? bankResponse.data
        : [];

      const transactions = Array.isArray(reportResponse?.data)
        ? reportResponse.data
        : [];

      setBanks(availableBanks);
      setReport(transactions);

      if (!bank && availableBanks.length) {
        setBank(availableBanks[0]);
      }

      const todayLogin = transactions.find(
        item =>
          item.type === "login" &&
          item.status === "success" &&
          isToday(item.createdAt)
      );

      if (todayLogin) {
        setSessionReady(true);
        setSessionMasked(todayLogin.aadhaarMasked || "");
      }
    } catch (requestError) {
      if (isKycRequired(requestError)) {
        setKycRequired(true);
        setError("Complete KYC to use this service");
      } else {
        setKycRequired(false);
        setError(mapPaymentError(requestError));
      }
    } finally {
      setLoading(false);
    }
  }, [bank]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const runAction = async (label, actionFn) => {
    if (actionLock.current) return;

    actionLock.current = true;
    setBusy(label);
    setError("");
    setNotice("");

    try {
      await actionFn();
    } catch (requestError) {
      if (isKycRequired(requestError)) {
        setKycRequired(true);
        setError("Complete KYC to use this service");
      } else {
        setKycRequired(false);
        setError(mapPaymentError(requestError));
      }
    } finally {
      actionLock.current = false;
      setBusy("");
    }
  };

  // Existing OTP flow.
  const sendOtp = () => runAction("otp", async () => {
    const normalizedMobile = mobile.replace(/\D/g, "");

    if (!/^\d{10,15}$/.test(normalizedMobile)) {
      setError("Enter a valid mobile number.");
      return;
    }

    await paymentApi("auth/send-otp", {
      method: "POST",
      body: {
        mobile: normalizedMobile,
        purpose: "VERIFY"
      }
    });

    setOtpSent(true);
    setNotice(
      "OTP sent. Complete verification to unlock today's AEPS session."
    );
  });

  const verifyDailySession = () => runAction("login", async () => {
    const normalizedMobile = mobile.replace(/\D/g, "");

    if (!/^\d{6}$/.test(otp) || !/^\d{12}$/.test(loginAadhaar)) {
      setError(
        "Enter the 6-digit OTP and a valid 12-digit Aadhaar number."
      );
      return;
    }

    try {
      const verification = await paymentApi("auth/verify-otp", {
        method: "POST",
        body: {
          mobile: normalizedMobile,
          otp,
          purpose: "VERIFY"
        }
      });

      if (verification?.success === false) {
        setError("The OTP could not be verified.");
        return;
      }

      const response = await paymentApi("aeps/login", {
        method: "POST",
        body: { aadhaar: loginAadhaar }
      });

      setSessionReady(true);
      setSessionMasked(response?.data?.aadhaarMasked || "");
      setOtp("");
      setOtpSent(false);

      setNotice(
        "Daily AEPS session unlocked. Aadhaar is masked and has been cleared from this form."
      );

      await loadData();
    } finally {
      setLoginAadhaar("");
    }
  });

  const captureTestBiometric = () => {
    setCaptureReady(true);
    setNotice(
      "Biometric simulation is ready. No biometric data was collected or stored."
    );
  };

  // Existing AEPS transaction flow.
  const submitAeps = () => runAction("aeps", async () => {
    if (!sessionReady || !captureReady) {
      setError(
        "Complete daily verification and biometric capture first."
      );
      return;
    }

    const amountRequired = ["withdraw", "aadhaar-pay"].includes(action);

    if (
      !/^\d{12}$/.test(actionAadhaar) ||
      (
        amountRequired &&
        (!Number(amount) || Number(amount) <= 0)
      )
    ) {
      setError(
        amountRequired
          ? "Enter a valid Aadhaar number and amount."
          : "Enter a valid 12-digit Aadhaar number."
      );
      return;
    }

    const actionName = action;

    try {
      const response = await paymentApi(
        `aeps/simulate/${actionName}`,
        {
          method: "POST",
          body: {
            aadhaar: actionAadhaar,
            amount: Number(amount || 0),
            status: testStatus,
            idempotencyKey: makeIdempotencyKey(
              `aeps:${actionName}`
            ),
            bank,
          },
        }
      );

      const data = response?.data || {};

      if (
        isTerminalPaymentStatus(
          response?.status || data.status
        )
      ) {
        clearIdempotencyKey(`aeps:${actionName}`);
      }

      setResult({
        status: response?.status || data.status || "pending",
        amount: Number(data.amount || amount || 0),
        referenceId: data.externalRef || response?.externalRef,
        createdAt: data.createdAt || new Date().toISOString(),
      });

      setNotice("AEPS simulation recorded. No funds were debited.");
      setAmount("");

      await loadData();
    } finally {
      setActionAadhaar("");
    }
  });

  const checkStatus = () => runAction("status", async () => {
    const response = await paymentApi("aeps/report");

    const updatedReport = Array.isArray(response?.data)
      ? response.data
      : [];

    setReport(updatedReport);

    const updated = updatedReport.find(
      item => item.externalRef === result?.referenceId
    );

    if (updated) {
      setResult(current => ({
        ...current,
        status: updated.status
      }));
    }
  });

  // Existing report filtering and CSV export.
  const visibleReport = useMemo(
    () =>
      rowsInRange(report, reportDuration)
        .filter(row => !reportType || row.type === reportType)
        .filter(row => !reportStatus || row.status === reportStatus)
        .filter(
          row =>
            !reportSearch ||
            `${row.externalRef} ${row.aadhaarMasked} ${row.type}`
              .toLowerCase()
              .includes(reportSearch.toLowerCase())
        ),
    [
      report,
      reportDuration,
      reportType,
      reportStatus,
      reportSearch
    ]
  );

  const reportColumns = [
    { label: "Reference", key: "externalRef" },
    {
      label: "Action",
      render: row => row.type.replace(/_/g, " ")
    },
    { label: "Aadhaar", key: "aadhaarMasked" },
    {
      label: "Amount",
      render: row => formatMoney(row.amount)
    },
    {
      label: "Status",
      render: row => <StatusBadge status={row.status} />
    },
    {
      label: "Date",
      render: row => formatPaymentDate(row.createdAt)
    },
  ];

  const scrollToService = () => {
    document.getElementById("aeps-service-form")?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  };

  return (
    <FeaturePage
      title="AEPS Banking"
      description="Explore Aadhaar Enabled Payment System services, understand the banking process and manage supported AEPS activity."
    >

      {/* 1. HERO */}
      <section className="relative isolate overflow-hidden rounded-[28px] bg-[#0C3D4C] text-white">
        <div className="absolute inset-0 -z-10">
          <img
            src="https://images.unsplash.com/photo-1556740758-90de374c12ad?auto=format&fit=crop&w=1800&q=90"
            alt="Customer using digital banking services"
            className="h-full w-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#062d3b] via-[#0C3D4C]/95 to-[#0C3D4C]/65" />
        </div>

        <div className="grid items-center gap-10 px-6 py-14 sm:px-10 lg:grid-cols-[1.1fr_.9fr] lg:px-14 lg:py-20">

          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
            <SectionLabel light>AEPS Banking Services</SectionLabel>

            <h1 className="mt-7 max-w-3xl text-4xl font-extrabold leading-[1.12] sm:text-5xl lg:text-6xl">
              Banking Made More
              <span className="block text-[#8edce8]">
                Accessible With AEPS
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-sm leading-8 text-slate-200 sm:text-base">
              Explore Aadhaar Enabled Payment System services for
              eligible banking customers. Understand balance enquiries,
              cash withdrawals and other supported banking facilities
              through participating institutions.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={scrollToService}
                className="group flex items-center gap-3 rounded-xl bg-white px-6 py-4 font-bold text-[#0C3D4C] transition hover:-translate-y-1 hover:bg-[#dff6f9]"
              >
                Explore AEPS Services
                <ArrowRight
                  size={19}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>

              <Link
                href="#how-aeps-works"
                className="rounded-xl border border-white/30 px-6 py-4 font-bold transition hover:bg-white/10"
              >
                How It Works
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-200">
              <span className="flex items-center gap-2">
                <ShieldCheck size={18} className="text-[#8edce8]" />
                Security awareness
              </span>
              <span className="flex items-center gap-2">
                <Landmark size={18} className="text-[#8edce8]" />
                Bank-led system
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-5 rounded-full bg-cyan-300/10 blur-3xl" />

            <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur-sm">
              <img
                src="https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=1000&q=90"
                alt="Digital financial services on a smartphone"
                className="h-[320px] w-full rounded-2xl object-cover sm:h-[400px]"
              />

              <div className="absolute bottom-7 left-7 right-7 rounded-2xl border border-white/30 bg-white/95 p-5 text-[#0C3D4C] shadow-xl">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold text-slate-500">
                      Banking services
                    </p>
                    <p className="mt-1 text-lg font-extrabold">
                      AEPS Solutions
                    </p>
                  </div>
                  <span className="rounded-xl bg-[#e5f7f9] p-3 text-[#087e9b]">
                    <Fingerprint size={25} />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 border-t border-white/15 sm:grid-cols-4">
          {[
            ["04", "Banking services"],
            ["01", "Aadhaar identity"],
            ["01", "Bank account"],
            ["01", "Payment network"]
          ].map(([number, label]) => (
            <div
              key={label}
              className="border-r border-white/10 px-5 py-5 text-center last:border-0"
            >
              <p className="text-2xl font-extrabold text-[#8edce8]">
                {number}
              </p>
              <p className="mt-1 text-xs text-slate-300">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICE MODE AND KYC */}
      <div className="mt-6 space-y-3">
        {!modeLoading && modeError ? (
          <ErrorNotice>{modeError}</ErrorNotice>
        ) : null}

        {!modeLoading && mode ? (
          <ServiceModeNotice
            mode={mode}
            active={active}
            unavailableMessage={
              mode === "live"
                ? "Live AEPS is disabled until a supported local biometric-device adapter is supplied."
                : undefined
            }
          />
        ) : null}

        {kycRequired ? (
          <section className="rounded-xl border border-amber-200 bg-amber-50 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <IdCard size={18} className="text-amber-700" />
                <span className="font-semibold text-amber-800">
                  Complete KYC to use this service
                </span>
              </div>

              <Link
                href="/identity-checks"
                className="inline-flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-100 px-4 py-2 text-sm font-bold text-amber-800 hover:bg-amber-200"
              >
                Go to Identity Checks
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </section>
        ) : null}

        {notice ? (
          <p
            role="status"
            className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm font-semibold text-emerald-800"
          >
            {notice}
          </p>
        ) : null}

        <ErrorNotice onRetry={loadData}>{error}</ErrorNotice>
      </div>

      {/* 2. ABOUT AEPS */}
      <section className="py-16 sm:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-2">

          <div>
            <SectionLabel>About AEPS</SectionLabel>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-[#0C3D4C] sm:text-4xl">
              Understand Aadhaar Enabled Payment System
            </h2>

            <p className="mt-5 text-sm leading-8 text-slate-600 sm:text-base">
              AEPS is a bank-led payment system that allows eligible
              customers to access certain basic banking services using
              Aadhaar authentication through participating banking
              institutions and authorised channels.
            </p>

            <p className="mt-4 text-sm leading-8 text-slate-600">
              It provides an alternative way to access supported banking
              facilities without relying exclusively on traditional
              card-based transactions.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-[#dcebee] bg-[#f4fafb] p-5">
                <Fingerprint size={27} className="text-[#0789a6]" />
                <h3 className="mt-3 font-extrabold">Aadhaar-based</h3>
                <p className="mt-2 text-xs leading-6 text-slate-600">
                  Authentication through eligible banking channels.
                </p>
              </div>

              <div className="rounded-2xl border border-[#dcebee] bg-[#f4fafb] p-5">
                <Building2 size={27} className="text-[#0789a6]" />
                <h3 className="mt-3 font-extrabold">Bank-led</h3>
                <p className="mt-2 text-xs leading-6 text-slate-600">
                  Services supported by participating banks.
                </p>
              </div>
            </div>
          </div>

          <ImageFrame
            src="https://images.unsplash.com/photo-1556742111-a301076d9d18?auto=format&fit=crop&w=1200&q=90"
            alt="Customer using a modern banking payment terminal"
            className="h-[340px] sm:h-[470px]"
          />
        </div>
      </section>

      {/* 3. AEPS SERVICES */}
      <section className="rounded-[28px] bg-[#f0f8fa] px-5 py-16 sm:px-9 sm:py-20">
        <SectionHeading
          label="Our Banking Services"
          title="Explore the Banking Services Available Through AEPS"
          description="Understand the basic banking facilities that may be available through participating banks and authorised AEPS service providers."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {services.map((item, index) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="group overflow-hidden rounded-3xl border border-[#dcebee] bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className={imageStyle}
                  />

                  <span className="absolute left-4 top-4 rounded-xl bg-white/95 p-3 text-[#087e9b] shadow-sm">
                    <Icon size={23} />
                  </span>
                </div>

                <div className="p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#0789a6]">
                    {item.subtitle}
                  </p>

                  <h3 className="mt-2 text-xl font-extrabold text-[#0C3D4C]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {item.description}
                  </p>

                  <button
                    type="button"
                    onClick={() => {
                      const actionMap = {
                        "Balance Enquiry": "balance",
                        "Cash Withdrawal": "withdraw",
                        "Mini Statement": "mini-statement",
                        "Aadhaar Pay": "aadhaar-pay"
                      };

                      setAction(actionMap[item.title]);
                      scrollToService();
                    }}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-extrabold text-[#087e9b] transition group-hover:gap-3"
                  >
                    Explore service
                    <ArrowRight size={16} />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 4. HOW AEPS WORKS */}
      <section
        id="how-aeps-works"
        className="scroll-mt-24 py-16 sm:py-20"
      >
        <SectionHeading
          label="Simple Process"
          title="How Does AEPS Banking Work?"
          description="Understand the general journey involved in an Aadhaar-enabled banking request."
        />

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1fr_1.05fr]">
          <div className="group relative overflow-hidden rounded-3xl">
            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=90"
              alt="Customer interacting with digital technology"
              loading="lazy"
              className={`${imageStyle} min-h-[350px]`}
            />

            <div className="absolute bottom-5 left-5 rounded-2xl bg-white/95 p-4 text-[#0C3D4C]">
              <p className="font-extrabold">A guided banking experience</p>
              <p className="mt-1 text-xs text-slate-600">
                Understand each stage before proceeding.
              </p>
            </div>
          </div>

          <div className="relative space-y-7">
            <div className="absolute bottom-8 left-6 top-8 w-px bg-[#c8e4e9]" />

            {[
              [
                "01",
                Smartphone,
                "Select a banking service",
                "Choose an eligible service such as balance enquiry or cash withdrawal."
              ],
              [
                "02",
                IdCard,
                "Provide Aadhaar details",
                "Enter the required information through the authorised banking channel."
              ],
              [
                "03",
                Fingerprint,
                "Complete authentication",
                "The supported biometric authentication process is completed through an authorised device."
              ],
              [
                "04",
                CheckCircle2,
                "Review the transaction result",
                "Check the transaction status and retain the applicable reference."
              ]
            ].map(([number, Icon, title, description]) => (
              <div
                key={number}
                className="group relative flex gap-5"
              >
                <div className="z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#cde8ed] bg-white text-[#0789a6] shadow-sm transition group-hover:-translate-y-1 group-hover:bg-[#0C3D4C] group-hover:text-white">
                  <Icon size={22} />
                </div>

                <div className="rounded-2xl border border-transparent p-3 transition hover:border-[#dcebee] hover:bg-[#f4fafb]">
                  <span className="text-xs font-extrabold text-[#0789a6]">
                    STEP {number}
                  </span>
                  <h3 className="mt-1 font-extrabold text-[#0C3D4C]">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. ACCESSIBLE BANKING */}
      <section className="overflow-hidden rounded-[28px] bg-[#0C3D4C] text-white">
        <div className="grid items-center lg:grid-cols-2">

          <div className="px-7 py-12 sm:px-12 lg:px-14 lg:py-16">
            <SectionLabel light>Banking Access</SectionLabel>

            <h2 className="mt-6 text-3xl font-extrabold leading-tight sm:text-4xl">
              Making Basic Banking Services More Accessible
            </h2>

            <p className="mt-5 text-sm leading-8 text-slate-300">
              Aadhaar-enabled banking can help eligible customers
              access supported financial services through participating
              banks and authorised banking channels.
            </p>

            <p className="mt-4 text-sm leading-8 text-slate-300">
              The system is particularly relevant to assisted banking
              environments where customers may need support accessing
              everyday banking facilities.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {[
                [Users, "Customer convenience"],
                [Landmark, "Banking connectivity"],
                [Smartphone, "Digital access"],
                [ShieldCheck, "Authentication awareness"]
              ].map(([Icon, title]) => (
                <div key={title} className="flex items-center gap-3">
                  <span className="rounded-xl bg-white/10 p-3 text-[#8edce8]">
                    <Icon size={21} />
                  </span>
                  <span className="text-sm font-bold">{title}</span>
                </div>
              ))}
            </div>
          </div>

          <ImageFrame
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=90"
            alt="Modern retail service environment"
            className="h-[350px] rounded-none lg:h-full lg:min-h-[570px]"
          />
        </div>
      </section>

      {/* 6. BENEFITS */}
      <section className="py-16 sm:py-20">
        <SectionHeading
          label="Why AEPS"
          title="Understand the Benefits of Aadhaar-enabled Banking"
          description="Explore the key features of an Aadhaar-based banking system and how it supports access to eligible banking services."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            [
              Fingerprint,
              "Aadhaar-based authentication",
              "Uses Aadhaar authentication through participating banking channels."
            ],
            [
              Zap,
              "Convenient service access",
              "Provides access to supported banking services through eligible service points."
            ],
            [
              Landmark,
              "Bank-led infrastructure",
              "Operates through the participating banks and supported payment network."
            ],
            [
              Wallet,
              "Everyday banking",
              "Supports selected basic banking requirements, subject to eligibility."
            ],
            [
              ReceiptText,
              "Transaction references",
              "Provides transaction details that can help customers review payment outcomes."
            ],
            [
              Users,
              "Assisted banking",
              "Can support customers who prefer assistance at authorised banking service points."
            ]
          ].map(([Icon, title, description], index) => (
            <article
              key={title}
              className="group rounded-3xl border border-[#dcebee] bg-white p-7 transition-all duration-300 hover:-translate-y-2 hover:border-[#78bdca] hover:bg-[#f4fafb] hover:shadow-lg"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#eaf7f9] text-[#087e9b] transition group-hover:bg-[#0C3D4C] group-hover:text-white">
                <Icon size={26} />
              </div>

              <h3 className="mt-6 text-lg font-extrabold text-[#0C3D4C]">
                {title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-slate-600">
                {description}
              </p>

              <div className="mt-5 flex items-center gap-2 text-xs font-bold text-[#0789a6]">
                <Check size={15} />
                AEPS information
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 7. SECURITY */}
      <section className="overflow-hidden rounded-[28px] bg-[#eaf6f8]">
        <div className="grid items-center gap-10 px-6 py-14 sm:px-10 lg:grid-cols-2 lg:px-14 lg:py-20">

          <ImageFrame
            src="https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=90"
            alt="Digital security and online banking protection"
            className="h-[320px] sm:h-[450px]"
          />

          <div>
            <SectionLabel>Banking Safety</SectionLabel>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-[#0C3D4C] sm:text-4xl">
              Your Banking Information Deserves Careful Protection
            </h2>

            <p className="mt-5 text-sm leading-8 text-slate-600">
              Security awareness is important whenever you use
              Aadhaar-enabled banking services. Follow responsible
              banking practices and use only authorised service channels.
            </p>

            <div className="mt-8 space-y-5">
              {[
                [
                  LockKeyhole,
                  "Keep your OTP private",
                  "Never share OTPs, banking passwords or confidential authentication details."
                ],
                [
                  Fingerprint,
                  "Use authorised devices",
                  "Complete biometric authentication only through authorised banking channels."
                ],
                [
                  BadgeCheck,
                  "Check transaction details",
                  "Verify the service, amount and transaction status before proceeding."
                ],
                [
                  AlertTriangle,
                  "Report suspicious activity",
                  "Contact your bank immediately if you notice an unauthorised transaction."
                ]
              ].map(([Icon, title, description]) => (
                <div key={title} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#0789a6] shadow-sm">
                    <Icon size={22} />
                  </span>

                  <div>
                    <h3 className="font-extrabold text-[#0C3D4C]">
                      {title}
                    </h3>
                    <p className="mt-1 text-sm leading-7 text-slate-600">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 8. AEPS FUNCTIONAL SERVICE FORM */}
      <section
        id="aeps-service-form"
        className="scroll-mt-24 py-16 sm:py-20"
      >
        <SectionHeading
          label="AEPS Service Portal"
          title="Access Your AEPS Banking Services"
          description="Complete the required verification and review the available service options. The controls below follow your configured AEPS service mode."
        />

        {loading ? (
          <div className="mt-10">
            <Card>
              <LoadingSkeleton rows={5} />
            </Card>
          </div>
        ) : (
          <div className="mt-10 space-y-6">

            {/* OTP + BIOMETRIC */}
            <div className="grid gap-6 lg:grid-cols-2">

              <Card
                title="Daily OTP Verification"
                description="A fresh OTP check is required each day. Aadhaar is submitted only to complete this request."
              >
                {sessionReady ? (
                  <div className="flex items-center justify-between gap-3 rounded-xl bg-emerald-50 p-4">
                    <div>
                      <p className="font-bold text-emerald-900">
                        Today's session is ready
                      </p>
                      <p className="mt-1 text-sm text-emerald-800">
                        Aadhaar {sessionMasked || "masked"}
                      </p>
                    </div>
                    <StatusBadge status="verified" />
                  </div>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Mobile number">
                      <input
                        value={mobile}
                        onChange={event => setMobile(event.target.value)}
                        className={inputClass}
                        inputMode="tel"
                        autoComplete="tel"
                        maxLength={15}
                        disabled={!mock}
                        placeholder="Enter mobile number"
                      />
                    </Field>

                    {otpSent ? (
                      <Field label="6-digit OTP">
                        <input
                          value={otp}
                          onChange={event => setOtp(event.target.value)}
                          className={inputClass}
                          inputMode="numeric"
                          autoComplete="one-time-code"
                          maxLength={6}
                          disabled={!mock}
                          placeholder="Enter OTP"
                        />
                      </Field>
                    ) : null}

                    {otpSent ? (
                      <Field label="Aadhaar number">
                        <input
                          type="password"
                          value={loginAadhaar}
                          onChange={event =>
                            setLoginAadhaar(
                              event.target.value.replace(/\D/g, "").slice(0, 12)
                            )
                          }
                          className={inputClass}
                          inputMode="numeric"
                          autoComplete="off"
                          maxLength={12}
                          disabled={!mock}
                          placeholder="12-digit Aadhaar"
                        />
                      </Field>
                    ) : null}

                    <div className="flex items-end">
                      {otpSent ? (
                        <button
                          type="button"
                          onClick={verifyDailySession}
                          disabled={!mock || busy === "login"}
                          className={buttonClass}
                        >
                          <ShieldCheck size={16} />
                          {busy === "login" ? "Verifying..." : "Verify and continue"}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={sendOtp}
                          disabled={!mock || busy === "otp"}
                          className={buttonClass}
                        >
                          {busy === "otp" ? "Sending..." : "Send daily OTP"}
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </Card>

              <Card
                title="Biometric Capture"
                description="Simulation mode provides a capture control without collecting or storing fingerprint data."
              >
                {mock ? (
                  <div className="rounded-2xl border border-dashed border-[#b8d5dd] bg-[#f7fbfc] p-7 text-center">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e2f3f6] text-[#026381]">
                      <Fingerprint size={36} />
                    </div>

                    <h3 className="mt-4 font-extrabold text-[#0C3D4C]">
                      {captureReady
                        ? "Capture simulation ready"
                        : "Biometric simulation"}
                    </h3>

                    <p className="mt-2 text-sm leading-7 text-slate-600">
                      {captureReady
                        ? "Capture simulation is ready for one request."
                        : "Capture is simulated locally. No biometric data is collected."}
                    </p>

                    <button
                      type="button"
                      onClick={captureTestBiometric}
                      disabled={!sessionReady || busy === "aeps"}
                      className={`${buttonClass} mt-5`}
                    >
                      <Fingerprint size={17} />
                      Simulate capture
                    </button>
                  </div>
                ) : (
                  <div
                    role="alert"
                    className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900"
                  >
                    Live biometric actions are blocked until the local device adapter is configured and verified.
                  </div>
                )}
              </Card>
            </div>

            {/* AEPS ACTIONS */}
            <div className="grid items-start gap-6 lg:grid-cols-[.85fr_1.15fr]">

              <Card
                title="Select AEPS Service"
                description="Select a bank and choose the banking action you want to explore."
              >
                <div className="space-y-4">

                  <Field label="Select Bank">
                    <select
                      value={bank}
                      onChange={event => setBank(event.target.value)}
                      className={inputClass}
                      disabled={!mock}
                    >
                      {banks.map(name => (
                        <option key={name} value={name}>
                          {name}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field label="Banking Action">
                    <select
                      value={action}
                      onChange={event => {
                        setAction(event.target.value);
                        setAmount("");
                        setResult(null);
                      }}
                      className={inputClass}
                      disabled={!mock}
                    >
                      {Object.entries(actionLabels).map(([value, label]) => (
                        <option key={value} value={value}>
                          {label}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field
                    label="Aadhaar Number"
                    hint="Digits are cleared from this form after submission."
                  >
                    <input
                      type="password"
                      value={actionAadhaar}
                      onChange={event =>
                        setActionAadhaar(
                          event.target.value.replace(/\D/g, "").slice(0, 12)
                        )
                      }
                      className={inputClass}
                      inputMode="numeric"
                      autoComplete="off"
                      maxLength={12}
                      disabled={!mock}
                      placeholder="Enter 12-digit Aadhaar"
                    />
                  </Field>

                  {["withdraw", "aadhaar-pay"].includes(action) ? (
                    <Field label="Amount (INR)">
                      <input
                        type="number"
                        min="1"
                        max="100000"
                        step="0.01"
                        value={amount}
                        onChange={event => setAmount(event.target.value)}
                        className={inputClass}
                        disabled={!mock}
                        placeholder="Enter amount"
                      />
                    </Field>
                  ) : null}

                  {mock ? (
                    <Field label="Simulated Result">
                      <select
                        value={testStatus}
                        onChange={event => setTestStatus(event.target.value)}
                        className={inputClass}
                      >
                        <option value="success">Success</option>
                        <option value="pending">Pending</option>
                        <option value="failed">Failed</option>
                      </select>
                    </Field>
                  ) : null}

                  {mock ? (
                    <button
                      type="button"
                      onClick={submitAeps}
                      disabled={!sessionReady || !captureReady || busy === "aeps"}
                      className={buttonClass}
                    >
                      {busy === "aeps"
                        ? "Submitting..."
                        : `Simulate ${actionLabels[action]}`}
                      <ArrowRight size={17} />
                    </button>
                  ) : (
                    <p className="text-sm leading-7 text-slate-600">
                      Live AEPS actions are blocked until a supported device adapter is configured.
                    </p>
                  )}

                  <p className="rounded-xl bg-[#f4fafb] p-3 text-xs leading-6 text-slate-500">
                    Simulation mode only. No real banking transaction or funds debit is performed.
                  </p>
                </div>
              </Card>

              <div className="space-y-5">
                {result ? (
                  <PaymentStatusScreen
                    order={result}
                    title={`${actionLabels[action]} receipt`}
                    onCheckStatus={checkStatus}
                    checking={busy === "status"}
                  />
                ) : (
                  <div className="rounded-3xl border border-[#dcebee] bg-[#f4fafb] p-8">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#0789a6] shadow-sm">
                      <Activity size={28} />
                    </div>

                    <h3 className="mt-5 text-xl font-extrabold text-[#0C3D4C]">
                      Transaction Information
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-600">
                      After submitting a supported simulation request,
                      the transaction result and available reference
                      information will appear here.
                    </p>

                    <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-[#0789a6]">
                      <ShieldCheck size={17} />
                      Review the result before proceeding.
                    </div>
                  </div>
                )}

                <div className="rounded-3xl bg-[#0C3D4C] p-6 text-white">
                  <div className="flex items-center gap-3">
                    <ShieldCheck size={25} className="text-[#8edce8]" />
                    <h3 className="font-extrabold">Security Reminder</h3>
                  </div>

                  <p className="mt-3 text-sm leading-7 text-slate-300">
                    Never share your Aadhaar authentication details,
                    OTP or banking credentials with unauthorised persons.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 9. AEPS ACTIVITY REPORT - ORIGINAL FUNCTIONALITY PRESERVED */}
      <section
        id="aeps-activity-report"
        className="scroll-mt-24 rounded-[28px] bg-[#f0f8fa] px-5 py-12 sm:px-9 sm:py-16"
      >
        <div className="mb-8 flex flex-wrap items-center justify-between gap-5">
          <div>
            <SectionLabel>Transaction History</SectionLabel>

            <h2 className="mt-4 text-3xl font-extrabold text-[#0C3D4C]">
              AEPS Activity Report
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
              Review your AEPS activity, transaction references,
              statuses and available records. Aadhaar values remain masked.
            </p>
          </div>

          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#0789a6] shadow-sm">
            <Activity size={28} />
          </div>
        </div>

        {loading ? (
          <Card>
            <LoadingSkeleton rows={5} />
          </Card>
        ) : (
          <Card
            title="AEPS Transaction History"
            description="Filter, search and export your available AEPS records."
          >
            <div className="mb-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

              <Field label="Duration">
                <select
                  value={reportDuration}
                  onChange={event => setReportDuration(event.target.value)}
                  className={inputClass}
                >
                  <option value="all">All time</option>
                  <option value="7">Last 7 days</option>
                  <option value="30">Last 30 days</option>
                  <option value="90">Last 90 days</option>
                </select>
              </Field>

              <Field label="Action">
                <select
                  value={reportType}
                  onChange={event => setReportType(event.target.value)}
                  className={inputClass}
                >
                  <option value="">All actions</option>
                  <option value="login">Daily verification</option>
                  <option value="balance">Balance enquiry</option>
                  <option value="withdrawal">Cash withdrawal</option>
                  <option value="mini_statement">Mini statement</option>
                  <option value="aadhaar_pay">Aadhaar Pay</option>
                </select>
              </Field>

              <Field label="Status">
                <select
                  value={reportStatus}
                  onChange={event => setReportStatus(event.target.value)}
                  className={inputClass}
                >
                  <option value="">All statuses</option>
                  <option value="success">Success</option>
                  <option value="pending">Pending</option>
                  <option value="failed">Failed</option>
                </select>
              </Field>

              <Field label="Search">
                <input
                  value={reportSearch}
                  onChange={event => setReportSearch(event.target.value)}
                  className={inputClass}
                  placeholder="Reference or action"
                />
              </Field>

            </div>

            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-semibold text-slate-600">
                {visibleReport.length} records found
              </p>

              <button
                type="button"
                onClick={() =>
                  downloadCsv(
                    visibleReport,
                    "aeps-report.csv",
                    [
                      "externalRef",
                      "type",
                      "aadhaarMasked",
                      "amount",
                      "commission",
                      "status",
                      "createdAt"
                    ]
                  )
                }
                disabled={!visibleReport.length}
                className={secondaryButtonClass}
              >
                <Download size={16} />
                Export CSV
              </button>
            </div>

            <HistoryTable
              columns={reportColumns}
              rows={visibleReport}
              emptyTitle="No AEPS activity"
              emptyDescription="Enquiries and transactions will appear here."
            />
          </Card>
        )}
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-20">
        <SectionHeading
          label="Frequently Asked Questions"
          title="AEPS Banking – Common Questions"
          description="Find helpful information about Aadhaar Enabled Payment System and its supported banking services."
        />

        <div className="mx-auto mt-10 max-w-4xl divide-y divide-[#dcebee] border-y border-[#dcebee]">
          {questions.map((item, index) => (
            <div key={item.question} className="py-5">
              <button
                type="button"
                onClick={() =>
                  setOpenFaq(openFaq === index ? -1 : index)
                }
                aria-expanded={openFaq === index}
                className="flex w-full items-center justify-between gap-5 text-left"
              >
                <span className="font-extrabold text-[#0C3D4C]">
                  {item.question}
                </span>

                <ChevronDown
                  size={21}
                  className={`shrink-0 text-[#0789a6] transition-transform duration-300 ${openFaq === index ? "rotate-180" : ""
                    }`}
                />
              </button>

              {openFaq === index && (
                <p className="mt-4 max-w-3xl text-sm leading-8 text-slate-600">
                  {item.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="relative isolate overflow-hidden rounded-[28px] bg-[#0C3D4C] px-6 py-14 text-center text-white sm:px-12 sm:py-20">
        <div className="absolute inset-0 -z-10 opacity-15">
          <img
            src="https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=1500&q=85"
            alt=""
            className="h-full w-full object-cover"
          />
        </div>

        <div className="mx-auto max-w-3xl">
          <SectionLabel light>Explore AEPS Banking</SectionLabel>

          <h2 className="mt-6 text-3xl font-extrabold leading-tight sm:text-5xl">
            Discover Convenient Banking Services With finUnique
          </h2>

          <p className="mt-5 text-sm leading-8 text-slate-300 sm:text-base">
            Learn about Aadhaar-enabled banking, understand the available
            service options and review the applicable transaction information
            before proceeding through an authorised banking channel.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={scrollToService}
              className="flex items-center gap-2 rounded-xl bg-white px-7 py-4 font-bold text-[#0C3D4C] transition hover:-translate-y-1 hover:bg-[#e5f6f8]"
            >
              Explore AEPS Services
              <ArrowRight size={18} />
            </button>

            <Link
              href="/contact"
              className="flex items-center gap-2 rounded-xl border border-white/40 px-7 py-4 font-bold transition hover:bg-white/10"
            >
              <Headphones size={18} />
              Contact Support
            </Link>
          </div>
        </div>
      </section>

    </FeaturePage>
  );
}
