"use client";

import { useCallback, useEffect, useState } from "react";
import { Wallet, User, Mail, IndianRupee, PlusCircle } from "lucide-react";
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
      <table className="w-full min-w-[800px] border-collapse text-center text-sm">
        <thead className="bg-[#e7e7e7] text-black">
          <tr>
            {columns.map((c) => (
              <th key={c} className="border-b border-[#cccccc] px-4 py-5 font-semibold">{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className="border-b border-gray-200 bg-white">
              {r.map((v, j) => <td key={j} className="px-4 py-4">{v ?? "—"}</td>)}
            </tr>
          ))}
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

  useEffect(() => { load(); loadConfig(); }, [load, loadConfig]);

  const summary = rows.map((t) => [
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
              <DataTable
                columns={["Transaction ID","Amount","Date","Paymode","Status","Verification Status","Txn Type","Comments","Complain","Remarks"]}
                rows={summary}
                message={loading ? "Loading transactions..." : error ? error : ""}
              />
              {error && <button className={button} onClick={load}>Retry</button>}
            </>
          )}

          {tab === "ws" && (
            <>
              <div className={`${panel} flex flex-wrap items-center justify-between gap-4 py-10`}>
                <RadioOptions options={["IMPS","NEFT"]} value={mode} onChange={setMode} name="settlement-mode" />
                <button className={button} disabled title="Settlement integration pending">Bank Details</button>
              </div>

              <div className="pt-5">
                <DataTable columns={["A/c No","Name","Bank","IFSC Code","Amount","Delete Account","Action"]} />
                <button disabled className="mt-2 ml-auto block text-[#026381]" aria-label="Add bank account">
                  <PlusCircle size={22} />
                </button>
              </div>

              <div className="bg-white shadow-md">
                <div className="flex gap-5 bg-[#e7e7e7] p-3">
                  <input disabled className={input} placeholder="Search by Transaction Id" />
                  <button disabled className={button}>SEARCH</button>
                </div>
                <DataTable columns={["Transaction ID","Date","Amount","Bank RRN","Payment Mode","Status","Bank","A/c No","Remarks","Receipt","Complain","Check Status"]}
                  message="Wallet settlement integration is pending." />
                <button disabled className="w-full py-5 font-semibold text-[#026381]">View Latest Transactions</button>
              </div>
            </>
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
            <DataTable columns={["No.","Transaction ID","Date","Amount","Comments","Remarks","Action"]}
              message="Withdrawal request integration is pending." />
          )}

          {tab === "ba" && (
            <div className={`${panel} relative pb-14 pt-12`}>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="relative">
                  <IndianRupee size={16} className="absolute left-4 top-4 text-gray-500" />
                  <input aria-label="Minimum balance amount" type="number" min="0" className={`${input} pl-10`} />
                </div>
                <div className="relative">
                  <Mail size={16} className="absolute left-4 top-4 text-gray-500" />
                  <input type="email" aria-label="Email address" placeholder="Enter Email Address" className={`${input} pl-10`} />
                </div>
              </div>
              <p className="mt-3 text-center text-xs text-gray-500">Balance alert API integration pending.</p>
              <div className="absolute -bottom-5 left-1/2 -translate-x-1/2">
                <button disabled className={`${button} min-h-14`}>UPDATE</button>
              </div>
            </div>
          )}

          {tab === "wt" && (
            <>
              <div className={`${panel} relative pb-14 pt-9`}>
                <div className="grid gap-6 md:grid-cols-[2fr_1fr]">
                  <div className="relative">
                    <User size={16} className="absolute left-4 top-4 text-[#026381]" />
                    <input aria-label="Recipient mobile or email" placeholder="Search By Mobile/Email" className={`${input} pl-10`} />
                  </div>
                  <div className="relative">
                    <IndianRupee size={16} className="absolute left-4 top-4 text-gray-500" />
                    <input type="number" min="1" step="0.01" aria-label="Transfer amount" placeholder="Transfer Amount" className={`${input} pl-10`} />
                  </div>
                </div>
                <p className="mt-3 text-center text-xs text-gray-500">Wallet transfer API integration pending.</p>
                <div className="absolute -bottom-5 left-1/2 -translate-x-1/2">
                  <button disabled className={`${button} min-h-14`}>VERIFY</button>
                </div>
              </div>
              <div className="pt-5">
                <div className="bg-white shadow-md">
                  <DataTable columns={["Transaction ID","Amount","Date","Comp Code","Mobile Number","Payment Mode","RRN NO","Remarks"]} />
                  <button disabled className="w-full py-5 font-semibold text-[#026381]">View Latest Transactions</button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
