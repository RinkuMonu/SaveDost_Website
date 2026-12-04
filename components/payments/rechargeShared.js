"use client";

export const POLL_INTERVAL_MS = 5000;
export const POLL_MAX_MS = 120000;

export function formatINR(v) {
  const n = Number(v || 0);
  if (!Number.isFinite(n)) return "₹0";
  return "₹" + n.toLocaleString("en-IN");
}

export function formatDate(d) {
  if (!d) return "";
  const dt = new Date(d);
  if (Number.isNaN(dt.getTime())) return "";
  return dt.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

export function genIdempotencyKey() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
  return "idem-" + Date.now() + "-" + Math.random().toString(36).slice(2, 10);
}

export function toErrorMessage(value, fallback = "Request failed") {
  if (typeof value === "string" && value.trim()) return value;
  if (value && typeof value === "object") {
    if (typeof value.message === "string" && value.message.trim()) return value.message;
    if (typeof value.error === "string" && value.error.trim()) return value.error;
    if (Array.isArray(value.errors)) {
      const msgs = value.errors.map((e) => (typeof e === "string" ? e : e?.message)).filter(Boolean);
      if (msgs.length) return msgs.join(", ");
    }
  }
  return fallback;
}

export async function apiFetch(path, options = {}) {
  const { body, headers: optHeaders, ...rest } = options;
  const hasBody = body !== undefined;
  const isPlainObject = hasBody && typeof body === "object" && body !== null && !Array.isArray(body) && !(body instanceof FormData) && !(body instanceof Blob) && !(body instanceof ArrayBuffer) && !(body instanceof URLSearchParams);
  const res = await fetch(path, {
    credentials: "include",
    cache: "no-store",
    ...rest,
    headers: { Accept: "application/json", ...(isPlainObject ? { "Content-Type": "application/json" } : {}), ...(optHeaders || {}) },
    ...(hasBody ? { body: isPlainObject ? JSON.stringify(body) : body } : {}),
  });
  const text = await res.text();
  let data; try { data = text ? JSON.parse(text) : {}; } catch { data = { message: text || "Request failed" }; }
  if (!res.ok) { const err = new Error(toErrorMessage(data?.message || data?.error || data, "Request failed")); err.status = res.status; err.data = data; throw err; }
  return data;
}

export const statusTone = {
  success: "text-emerald-700 bg-emerald-50 border-emerald-200", Success: "text-emerald-700 bg-emerald-50 border-emerald-200",
  failed: "text-red-700 bg-red-50 border-red-200", Failed: "text-red-700 bg-red-50 border-red-200",
  refunded: "text-red-700 bg-red-50 border-red-200", Refunded: "text-red-700 bg-red-50 border-red-200",
  pending: "text-amber-700 bg-amber-50 border-amber-200", Pending: "text-amber-700 bg-amber-50 border-amber-200",
  initiated: "text-amber-700 bg-amber-50 border-amber-200",
};

export function normalizeList(payload, keys = []) {
  for (const key of keys) {
    const v = key.split(".").reduce((acc, k) => (acc && acc[k] !== undefined ? acc[k] : undefined), payload);
    if (Array.isArray(v)) return v;
  }
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload?.data)) return payload.data;
  return [];
}

export const MOBILE_OPERATOR_ORDER = ["Jio", "Airtel", "VI", "BSNL"];
export const DTH_OPERATOR_ORDER = ["Airtel D2H", "Videocon D2H", "TATA Sky", "Dish TV", "Sun TV"];

export function sortOperatorsByGuide(list, type) {
  const order = type === "dth" ? DTH_OPERATOR_ORDER : MOBILE_OPERATOR_ORDER;
  const rank = new Map(order.map((name, i) => [name.toLowerCase(), i]));
  return [...list].sort((a, b) => {
    const an = String(a?.name || a?.label || "").toLowerCase();
    const bn = String(b?.name || b?.label || "").toLowerCase();
    const ra = rank.has(an) ? rank.get(an) : 999;
    const rb = rank.has(bn) ? rank.get(bn) : 999;
    if (ra !== rb) return ra - rb;
    return an.localeCompare(bn);
  });
}

export function getVerifyRef(type) {
  if (typeof window === "undefined") return "";
  const sp = new URLSearchParams(window.location.search);
  return sp.get("verifyRef") || sessionStorage.getItem(`recharge_verify_${type}`) || "";
}
export function setVerifyRef(type, ref) {
  if (typeof window === "undefined") return;
  if (ref) sessionStorage.setItem(`recharge_verify_${type}`, ref);
  else sessionStorage.removeItem(`recharge_verify_${type}`);
}
