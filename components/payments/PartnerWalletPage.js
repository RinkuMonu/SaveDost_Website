"use client";

import { useCallback, useEffect, useState } from "react";
import { Wallet } from "lucide-react";
import WalletTopUpFlow from "./WalletTopUpFlow";
import {
  fetchAllPages,
  formatPaymentDate,
  paymentApi,
  mapPaymentError,
} from "./walletBillApi";

const TABS = [
  ["wm", "Wallet Summary"],
  ["ws", "Wallet Settlement"],
  ["dm", "Deposit Money"],
  ["wr", "Withdraw Request"],
  ["ba", "Balance Alert"],
  ["wt", "Wallet Transfer"],
];

const METHODS = [
  "Virtual A/c",
  "Bank Deposit",
  "QR Code",
  "Credit Card",
  "Credit Card Paytm",
  "Wallet",
  "Internet Banking",
];

const blue = "bg-[#026381] hover:bg-[#0C3D4C] text-white";
const panel = "rounded-[4px] bg-white p-6 shadow-[0_2px_6px_#00000026]";
const input = "h-12 w-full rounded-[5px] border border-[#bcbcbc] bg-white px-4 text-sm outline-none focus:border-[#026381] shadow-sm";
const button = `${blue} rounded-full px-8 py-3 text-sm font-semibold shadow-sm disabled:cursor-not-allowed disabled:opacity-50`;

const ref = (t) => t.transaction_reference_id || t.externalRef || t.reference || t._id || "—";
const money = (v) => v == null ? "—" : new Intl.NumberFormat("en-IN", {
  style: "currency", currency: "INR"
}).format(v);

function DataTable({ columns, rows = [], latest, message }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[800px] border-collapse text-center text-sm rounded-xl border border-[#d7e9ed] bg-white shadow-sm">
        <thead className="bg-[#e7e7e7] text-black">
          <tr>
            {columns.map((c) => (
              <th key={c} className="border-b border-[#cccccc] px-4 py-5 font-semibold">{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="border-b border-gray-200 bg-white px-4 py-6 text-center text-sm text-gray-600">
                No transactions found
              </td>
            </tr>
          ) : (
            rows.map((r, i) => (
              <tr key={i} className="border-b border-gray-200 bg-white">
                {r.map((v, j) => <td key={j} className="px-4 py-4">{v ?? "—"}</td>)}
              </tr>
            ))
          )}
        </tbody>
      </table>
      {message && <p role="status" className="bg-white px-4 py-3 text-sm text-gray-600">{message}</p>}
      {latest && (
        <button onClick={latest} className="w-full bg-white py-5 font-semibold text-[#026381]">
          View Latest Transactions
        </button>
      )}
    </div>
  );
}

function RadioOptions({ options, value, onChange, name }) {
  return (
    <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
      {options.map((item) => (
        <label key={item} className="flex cursor-pointer items-center gap-2 text-[15px]">
          <input type="radio" name={name} checked={value === item}
            onChange={() => onChange(item)}
            className="h-4 w-4 accent-[#026381]" />
          <span className={value === item ? "text-[#026381]" : "text-[#999999]"}>{item}</span>
        </label>
      ))}
    </div>
  );
}

function NotAvailableNotice() {
  return (
    <div className="bg-white rounded-[4px] p-10 shadow-[0_2px_6px_#00000026] text-center">
      <p className="text-gray-600 text-sm">This option is not available right now.</p>
    </div>
  );
}

export default function PartnerWalletPage() {
  const [tab, setTab] = useState("wm");
  const [mode, setMode] = useState("IMPS");
  const [deposit, setDeposit] = useState("Virtual A/c");
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [config, setConfig] = useState(null);
  const [configLoading, setConfigLoading] = useState(true);
  const [configError, setConfigError] = useState("");
  const [search, setSearch] = useState("");
  const [query, setQuery] = useState("");

  const [summary, setSummary] = useState(null);
  const [summaryLoading, setSummaryLoading] = useState(false);
  const [summaryError, setSummaryError] = useState("");

  useEffect(() => {
    const sync = () => {
      const value = new URLSearchParams(window.location.search).get("tab");
      setTab(TABS.some(([key]) => key === value) ? value : "wm");
    };
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const selectTab = (key) => {
    setTab(key);
    const url = new URL(window.location.href);
    url.searchParams.set("tab", key);
    window.history.replaceState(null, "", url);
  };

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const data = await fetchAllPages("wallet/statement", "");
      setRows(Array.isArray(data) ? data : []);
    } catch (err) {
      setRows([]);
      setError(mapPaymentError(err));
    } finally {
      setLoading(false);
    }
  }, []);

  const loadConfig = useCallback(async () => {
    setConfigLoading(true);
    setConfigError("");
    try {
      const response = await paymentApi("config/public");
      setConfig(response?.data || null);
    } catch (err) {
      setConfigError(mapPaymentError(err));
    } finally {
      setConfigLoading(false);
    }
  }, []);

  const loadSummary = useCallback(async () => {
    setSummaryLoading(true);
    setSummaryError("");
    setSummary(null);
    try {
      const response = await paymentApi("wallet/summary");
      setSummary(response?.data || null);
    } catch (err) {
      setSummaryError(mapPaymentError(err));
    } finally {
      setSummaryLoading(false);
    }
  }, []);

  useEffect(() => { load(); loadConfig(); loadSummary(); }, [load, loadConfig, loadSummary]);

  const summaryRows = rows.map((t) => [
    ref(t), money(t.amount),
    formatPaymentDate(t.createdAt),
    t.payment_mode || "—",
    t.status || "—",
    t.verificationStatus || "—",
    t.transaction_type || "—",
    t.description || "—",
    "—",
    t.remarks || "—",
  ]);

  const pending = rows.filter((t) =>
    String(t.description || "").toLowerCase().startsWith("wallet top-up") &&
    String(t.status || "").toLowerCase() === "pending" &&
    (!query || String(ref(t)).toLowerCase().includes(query.toLowerCase()))
  );

  const balanceValue = summary?.data?.balance ?? summary?.balance ?? 0;
  const rewardWallet = summary?.data?.rewardWallet ?? summary?.rewardWallet ?? 0;
  const settlementBalance = summary?.data?.settlementBalance ?? summary?.settlementBalance ?? 0;
  const walletMode = summary?.data?.mode ?? summary?.mode ?? "—";

  return (
    <main className="min-h-screen bg-[#f2f2f2] text-[#0C3D4C]">
      <header className="border-b border-gray-200 bg-white px-[4.5%] py-6 shadow-sm">
        <div className="flex items-center gap-2">
          <Wallet size={25} fill="currentColor" className="text-black" />
          <div>
            <h1 className="text-[23px] font-bold leading-tight">My Wallet</h1>
            <div className="mt-1 h-[2px] w-11 bg-[#00A8E8]" />
          </div>
        </div>
      </header>

      <div className="mx-auto w-[91%] space-y-6 py-6">
        <div className="flex overflow-x-auto bg-white shadow-[0_2px_6px_#00000030]" role="tablist" aria-label="Wallet sections">
          {TABS.map(([key, label]) => (
            <button key={key} role="tab"
              aria-selected={tab === key}
              aria-controls="wallet-panel"
              onClick={() => selectTab(key)}
              className={`min-h-[58px] min-w-[165px] flex-1 whitespace-nowrap border-r border-gray-300 px-4 text-[15px] tracking-wide ${tab === key ? "border-b-[3px] border-b-[#00A8E8]" : "border-b-[3px] border-b-transparent"}`}>
              {label}
            </button>
          ))}
        </div>

        <div id="wallet-panel" role="tabpanel" className="space-y-6">
          {tab === "wm" && (
            <>
              <div className={`${panel} grid gap-6 md:grid-cols-2`}>
                <div className="bg-[#e7e7e7] p-6 rounded-[4px]">
                  <p className="text-xs font-semibold text-gray-600 uppercase">Available Balance</p>
                  <p className="mt-2 text-[24px] font-bold text-[#0C3D4C]">{money(balanceValue)}</p>
                </div>
                <div className="bg-[#e7e7e7] p-6 rounded-[4px]">
                  <p className="text-xs font-semibold text-gray-600 uppercase">Reward Wallet</p>
                  <p className="mt-2 text-[24px] font-bold text-[#0C3D4C]">{money(rewardWallet)}</p>
                </div>
                <div className="bg-[#e7e7e7] p-6 rounded-[4px]">
                  <p className="text-xs font-semibold text-gray-600 uppercase">Settlement Balance</p>
                  <p className="mt-2 text-[24px] font-bold text-[#0C3D4C]">{money(settlementBalance)}</p>
                </div>
                <div className="bg-[#e7e7e7] p-6 rounded-[4px]">
                  <p className="text-xs font-semibold text-gray-600 uppercase">Mode</p>
                  <p className="mt-2 text-[14px] font-semibold text-[#026381]">{walletMode}</p>
                </div>
              </div>
              <DataTable
                columns={["Transaction ID","Amount","Date","Paymode","Status","Verification Status","Txn Type","Comments","Complain","Remarks"]}
                rows={summaryRows}
                message={loading ? "Loading transactions..." : summaryError ? summaryError : error || ""}
                latest={() => { setQuery(""); setSearch(""); load(); loadSummary(); }}
              />
              {(error || summaryError) && <button className={button} onClick={() => { load(); loadSummary(); }}>Retry</button>}
            </>
          )}

          {tab === "ws" && (
            <NotAvailableNotice />
          )}

          {tab === "dm" && (
            <>
              <div className={`${panel} py-10`}>
                <RadioOptions options={METHODS} value={deposit} onChange={setDeposit} name="deposit-mode" />
                {deposit === "Virtual A/c" && (
                  <div className="mt-10 space-y-4 px-5 text-sm font-semibold text-[#026381]">
                    <p>Transfer money only after your registered bank account and virtual account have been verified.</p>
                    <p>Virtual account details are not configured yet.</p>
                  </div>
                )}
                {deposit !== "Virtual A/c" && (
                  <div className="mt-6">
                    {["Credit Card","Internet Banking","QR Code"].includes(deposit) ? (
                      <>
                        <p className="text-sm text-gray-600">
                          Available payment methods will be shown by the payment provider at checkout.
                        </p>
                        {config?.walletTopUp?.mode === "live" ? (
                          <WalletTopUpFlow config={config}
                            loading={configLoading} error={configError}
                            onRetry={loadConfig} onSuccess={load} />
                        ) : (
                          <p className="mt-3 text-sm text-gray-600">Secure checkout is currently unavailable.</p>
                        )}
                      </>
                    ) : (
                      <p className="text-sm text-gray-600">This deposit method is not configured yet.</p>
                    )}
                  </div>
                )}
              </div>

              {deposit === "Virtual A/c" && (
                <div className={`${panel} space-y-4 py-10 text-sm`}>
                  <h2 className="font-bold">How to add money using a virtual account?</h2>
                  <p><b>Step 1</b> – Log in to your internet banking account.</p>
                  <p><b>Step 2</b> – Add the verified beneficiary details provided by finUnique.</p>
                  <div className="ml-8 grid max-w-2xl grid-cols-2 gap-4">
                    <span>Beneficiary Name</span><span>Not configured</span>
                    <span>E-Collection Account Number</span><span>Not configured</span>
                    <span>IFSC Code</span><span>Not configured</span>
                    <span>Bank</span><span>Not configured</span>
                  </div>
                  <p><b>Step 3</b> – Transfer funds only once the account details are confirmed.</p>
                  <p><b>Step 4</b> – Wallet balance will update after payment confirmation.</p>
                </div>
              )}

              <div className="bg-white shadow-md">
                <h2 className="p-5 text-lg font-bold text-[#026381]">Pending PG Transactions</h2>
                <form onSubmit={(e) => {e.preventDefault(); setQuery(search.trim());}} className="flex gap-5 bg-[#e7e7e7] p-3">
                  <input className={input} value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by Transaction Id" />
                  <button className={button}>SEARCH</button>
                </form>
                <DataTable
                  columns={["Amount","Transaction ID","Date","Paymode","Check Status","Complain","Verification Status"]}
                  rows={pending.map((t) => [money(t.amount), ref(t), formatPaymentDate(t.createdAt), t.payment_mode, t.status, "—", t.verificationStatus || "—"])}
                  message={loading ? "Loading..." : error || ""}
                  latest={() => {setQuery(""); setSearch(""); load();}}
                />
              </div>
            </>
          )}

          {tab === "wr" && (
            <NotAvailableNotice />
          )}

          {tab === "ba" && (
            <NotAvailableNotice />
          )}

          {tab === "wt" && (
            <NotAvailableNotice />
          )}
        </div>
      </div>
    </main>
  );
}
