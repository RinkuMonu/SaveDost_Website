"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft, ReceiptText, Search, RefreshCw,
  Download, ShieldCheck, Loader2, CircleAlert,
} from "lucide-react";
import { getClientSession } from "../auth/sessionClient";
import {
  paymentApi,
  downloadAuthenticatedFile,
  formatMoney,
  formatPaymentDate,
  mapPaymentError,
} from "./walletBillApi";

const LOGIN_URL =
  process.env.NEXT_PUBLIC_UTILITY_LOGIN_URL ||
  "https://utility.finuniques.in/login";

const EMPTY_FILTERS = {
  search: "",
  category: "",
  status: "",
  duration: "",
};

const buttonStyle =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-[#026381] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0C3D4C] disabled:cursor-not-allowed disabled:opacity-50";

const outlineStyle =
  "inline-flex items-center justify-center gap-2 rounded-xl border border-[#C9E3E9] bg-white px-4 py-3 text-sm font-semibold text-[#0C3D4C] transition hover:bg-[#EAF7F9] disabled:opacity-50";

const inputStyle =
  "w-full rounded-xl border border-[#C9E3E9] bg-white px-4 py-3 text-sm text-[#0C3D4C] outline-none focus:border-[#00A8E8] focus:ring-2 focus:ring-[#00A8E8]/15";

function StatusBadge({ status }) {
  const label = String(status || "Unknown");
  const value = label.toLowerCase();

  const color = ["paid", "success", "completed", "complete"].includes(value)
    ? "bg-emerald-50 text-emerald-700"
    : ["failed", "declined", "cancelled", "canceled", "expired"].includes(value)
    ? "bg-red-50 text-red-700"
    : ["pending", "processing"].includes(value)
    ? "bg-amber-50 text-amber-700"
    : "bg-slate-100 text-slate-700";

  return (
    <span className={"inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize " + color}>
      {label}
    </span>
  );
}

export default function BillHistory() {
  const [rows, setRows] = useState([]);
  const [phase, setPhase] = useState("loading");
  const [error, setError] = useState("");
  const [receiptError, setReceiptError] = useState("");
  const [downloading, setDownloading] = useState("");
  const [draft, setDraft] = useState(EMPTY_FILTERS);
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [revision, setRevision] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    async function loadHistory() {
      setPhase("loading");
      setError("");
      setRows([]);

      try {
        const session = await getClientSession({ force: true });
        if (!active) return;

        if (!session?.authenticated) {
          setPhase("guest");
          return;
        }

        const params = new URLSearchParams();

        Object.entries(filters).forEach(([key, value]) => {
          if (value.trim()) params.set(key, value.trim());
        });

        params.set("page", String(page));
        params.set("limit", "20");

        const response = await paymentApi(
          "bill-payments/history?" + params.toString(),
          { signal: controller.signal }
        );

        if (!active) return;

        if (response?.success === false || !Array.isArray(response?.data)) {
          throw new Error("INVALID_HISTORY_RESPONSE");
        }

        const count = Number(
          response.pages ||
          Math.ceil(Number(response.total || 0) / 20) ||
          1
        );

        const pageCount = Number.isFinite(count)
          ? Math.max(1, Math.floor(count))
          : 1;

        if (page > pageCount) {
          setPage(pageCount);
          return;
        }

        setRows(response.data.filter(
          (row) => row && typeof row === "object"
        ));
        setPages(pageCount);
        setPhase("ready");
      } catch (err) {
        if (!active) return;

        if (Number(err?.status) === 401) {
          setPhase("guest");
          return;
        }

        setError(
          err?.message === "INVALID_HISTORY_RESPONSE"
            ? "The history service returned an unexpected response. Please try again."
            : mapPaymentError(err)
        );
        setPhase("error");
      }
    }

    loadHistory();

    return () => {
      active = false;
      controller.abort();
    };
  }, [filters, page, revision]);

  function refresh() {
    setRevision((previous) => previous + 1);
  }

  function resetFilters() {
    setDraft({ ...EMPTY_FILTERS });
    setFilters({ ...EMPTY_FILTERS });
    setPage(1);
  }

  async function downloadReceipt(reference) {
    if (!reference || downloading) return;

    setDownloading(reference);
    setReceiptError("");

    try {
      await downloadAuthenticatedFile(
        "bill-payments/receipt/" + encodeURIComponent(reference),
        "bill-receipt-" + reference + ".pdf"
      );
    } catch (err) {
      setReceiptError(mapPaymentError(err));
    } finally {
      setDownloading("");
    }
  }

  const hasFilters = Object.values(filters).some(Boolean);

  return (
    <section className="min-h-[65vh] bg-[#F3F9FB] py-8 sm:py-12">
      <div className="mx-auto max-w-7xl space-y-6 px-4 sm:px-6 lg:px-8">

        <button
          type="button"
          onClick={() => {
            if (window.history.length > 1) window.history.back();
            else window.location.assign("/service-payment/bill-payments");
          }}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#026381] hover:underline"
        >
          <ArrowLeft size={18} /> Back
        </button>

        <div className="overflow-hidden rounded-[26px] bg-gradient-to-br from-[#0C3D4C] to-[#026381] p-7 text-white sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl font-bold sm:text-4xl">
                Bill Payment History
              </h1>
              <p className="mt-3 max-w-xl text-sm leading-7 text-[#D9F2F8] sm:text-base">
                Track utility payments, review transaction status and download available receipts in one place.
              </p>
            </div>
            <div className="rounded-2xl border border-white/20 bg-white/10 p-5">
              <ReceiptText size={42} strokeWidth={1.5} />
            </div>
          </div>
        </div>

        {phase === "loading" && (
          <div role="status" className="rounded-[24px] border border-[#D7E9ED] bg-white px-6 py-20 text-center">
            <Loader2 className="mx-auto animate-spin text-[#026381]" size={36} />
            <h2 className="mt-5 text-xl font-bold text-[#0C3D4C]">
              Loading bill history
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Checking your session and payment records.
            </p>
          </div>
        )}

        {phase === "guest" && (
          <div className="rounded-[24px] border border-[#D7E9ED] bg-white p-8 text-center shadow-sm sm:p-14">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#EAF7F9] text-[#026381]">
              <ShieldCheck size={38} strokeWidth={1.7} />
            </div>
            <h2 className="mt-6 text-2xl font-bold text-[#0C3D4C]">
              Sign in to view your bill history
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-slate-600">
              Access your previous utility payments, check their status and download receipts by signing in to your FinUnique account.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <a href={LOGIN_URL} className={buttonStyle}>
                Sign In
              </a>
              <Link href="/service-payment/bill-payments" className={outlineStyle}>
                Explore Bill Payments
              </Link>
            </div>
          </div>
        )}

        {phase === "error" && (
          <div role="alert" className="rounded-[24px] border border-[#D7E9ED] bg-white p-10 text-center">
            <CircleAlert className="mx-auto text-[#026381]" size={38} />
            <h2 className="mt-4 text-xl font-bold text-[#0C3D4C]">
              Unable to load bill history
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-slate-600">
              {error}
            </p>
            <button type="button" onClick={refresh} className={"mt-6 " + buttonStyle}>
              <RefreshCw size={16} /> Try Again
            </button>
          </div>
        )}

        {phase === "ready" && (
          <>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                setPage(1);
                setFilters({ ...draft });
              }}
              className="rounded-[24px] border border-[#D7E9ED] bg-white p-5 shadow-sm sm:p-7"
            >
              <h2 className="text-xl font-bold text-[#0C3D4C]">
                Find your payments
              </h2>

              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

                {[
                  ["search", "Search", "Reference or consumer number"],
                  ["category", "Category", "All categories"],
                  ["status", "Payment status", "All statuses"],
                  ["duration", "Duration", "All time"],
                ].map(([key, label, placeholder]) => (
                  <label key={key} className="space-y-2">
                    <span className="block text-sm font-semibold text-[#0C3D4C]">
                      {label}
                    </span>
                    <input
                      type="text"
                      value={draft[key]}
                      placeholder={placeholder}
                      className={inputStyle}
                      onChange={(event) => {
                        setDraft((previous) => ({
                          ...previous,
                          [key]: event.target.value,
                        }));
                      }}
                    />
                  </label>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap gap-3">
                <button type="submit" className={buttonStyle}>
                  <Search size={16} /> Search Payments
                </button>
                <button type="button" onClick={resetFilters} className={outlineStyle}>
                  Reset Filters
                </button>
                <button type="button" onClick={refresh} className={outlineStyle}>
                  <RefreshCw size={16} /> Refresh
                </button>
              </div>
            </form>

            {receiptError && (
              <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                {receiptError}
              </p>
            )}

            {rows.length === 0 ? (
              <div className="rounded-[24px] border border-[#D7E9ED] bg-white p-8 text-center sm:p-14">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#EAF7F9] text-[#026381]">
                  <ReceiptText size={38} strokeWidth={1.7} />
                </div>
                <h2 className="mt-5 text-2xl font-bold text-[#0C3D4C]">
                  {hasFilters ? "No matching payments" : "No bill payments yet"}
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  {hasFilters
                    ? "Try changing your search or removing the filters."
                    : "Your available bill payment records will appear here after you make a payment."}
                </p>

                {hasFilters ? (
                  <button type="button" onClick={resetFilters} className={"mt-6 " + buttonStyle}>
                    Clear Filters
                  </button>
                ) : (
                  <Link href="/service-payment/bill-payments" className={"mt-6 " + buttonStyle}>
                    Explore Bill Payments
                  </Link>
                )}
              </div>
            ) : (
              <div className="overflow-hidden rounded-[24px] border border-[#D7E9ED] bg-white shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 p-6">
                  <h2 className="text-xl font-bold text-[#0C3D4C]">
                    Your transactions
                  </h2>
                  <span className="text-sm text-slate-600">
                    {rows.length} records on this page
                  </span>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[940px] text-left text-sm">
                    <thead className="bg-[#0C3D4C] text-white">
                      <tr>
                        {["Reference", "Service / Provider", "Consumer", "Amount", "Status", "Date", "Receipt"].map((heading) => (
                          <th key={heading} className="whitespace-nowrap px-5 py-4 font-semibold">
                            {heading}
                          </th>
                        ))}
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-[#D7E9ED]">
                      {rows.map((row, index) => {
                        const reference = String(row.externalRef || "");
                        const provider = row.providerName || row.billerName;

                        return (
                          <tr key={row._id || reference || index} className="transition hover:bg-[#F3F9FB]">
                            <td className="px-5 py-5 text-xs font-medium text-[#0C3D4C]">
                              {reference || "—"}
                            </td>
                            <td className="px-5 py-5">
                              <p className="font-semibold text-[#0C3D4C]">
                                {row.category || "—"}
                              </p>
                              {typeof provider === "string" && (
                                <p className="mt-1 text-xs text-slate-600">
                                  {provider}
                                </p>
                              )}
                            </td>
                            <td className="px-5 py-5 text-slate-600">
                              {row.consumerNumber || "—"}
                            </td>
                            <td className="whitespace-nowrap px-5 py-5 font-semibold text-[#0C3D4C]">
                              {row.amount != null && Number.isFinite(Number(row.amount))
                                ? formatMoney(row.amount)
                                : "—"}
                            </td>
                            <td className="px-5 py-5">
                              <StatusBadge status={row.status} />
                            </td>
                            <td className="whitespace-nowrap px-5 py-5 text-xs text-slate-600">
                              {formatPaymentDate(row.createdAt)}
                            </td>
                            <td className="px-5 py-5">
                              {reference ? (
                                <button
                                  type="button"
                                  disabled={Boolean(downloading)}
                                  onClick={() => downloadReceipt(reference)}
                                  className="inline-flex items-center gap-2 rounded-lg border border-[#C9E3E9] px-3 py-2 text-xs font-semibold text-[#026381] hover:bg-[#EAF7F9] disabled:opacity-50"
                                >
                                  {downloading === reference ? (
                                    <Loader2 size={14} className="animate-spin" />
                                  ) : (
                                    <Download size={14} />
                                  )}
                                  Receipt
                                </button>
                              ) : (
                                <span className="text-xs text-slate-500">
                                  Unavailable
                                </span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {pages > 1 && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#D7E9ED] bg-white p-4">
                <button
                  type="button"
                  disabled={page <= 1}
                  onClick={() => setPage((previous) => previous - 1)}
                  className={outlineStyle}
                >
                  Previous
                </button>
                <span className="text-sm font-medium text-[#0C3D4C]">
                  Page {page} of {pages}
                </span>
                <button
                  type="button"
                  disabled={page >= pages}
                  onClick={() => setPage((previous) => previous + 1)}
                  className={outlineStyle}
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
