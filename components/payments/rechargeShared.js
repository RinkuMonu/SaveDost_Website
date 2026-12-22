"use client";

import { isPublicAppPath } from "../../lib/publicAppRoute";

import { getClientSession } from "../auth/sessionClient";
import { isIdempotencyKeyError } from "./walletBillApi";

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
  return dt.toLocaleString("en-IN", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", hour12: true });
}

export function formatDateParts(d) {
  if (!d) return { date: "-", time: "" };
  const dt = new Date(d);
  if (Number.isNaN(dt.getTime())) return { date: "-", time: "" };
  return {
    date: dt.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" }),
    time: dt.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true }),
  };
}

export function formatRechargeNumber(value, type = "mobile") {
  const raw = String(value || "").trim();
  const digits = raw.replace(/\D/g, "");
  const t = String(type || "").toLowerCase();
  if (t === "mobile") {
    if (digits.length === 10) return `+91 ${digits}`;
    if (digits.length === 12 && digits.startsWith("91")) return `+91 ${digits.slice(2)}`;
  }
  return raw || digits || "-";
}

export function maskRechargeNumber(value, type = "mobile") {
  return formatRechargeNumber(value, type);
}

export function maskNumber(value) {
  const raw = String(value ?? "").trim();
  return raw || "-";
}

export function operatorInitials(name = "") {
  const parts = String(name || "").trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "OP";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

const OP_COLORS = ["#0f766e", "#0369a1", "#7c3aed", "#c2410c", "#be185d", "#15803d", "#4338ca", "#b45309"];
export function operatorColor(name = "") {
  const s = String(name || "operator").toLowerCase();
  let hash = 0;
  for (let i = 0; i < s.length; i++) hash = (hash * 31 + s.charCodeAt(i)) >>> 0;
  return OP_COLORS[hash % OP_COLORS.length];
}

export async function copyText(text) {
  const value = String(text || "");
  if (!value) return false;
  try { await navigator.clipboard.writeText(value); return true; } catch {
    try { const ta = document.createElement("textarea"); ta.value = value; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); return true; } catch { return false; }
  }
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
  const send = () => fetch(path, {
    credentials: "include",
    cache: "no-store",
    ...rest,
    headers: { Accept: "application/json", ...(isPlainObject ? { "Content-Type": "application/json" } : {}), ...(optHeaders || {}) },
    ...(hasBody ? { body: isPlainObject ? JSON.stringify(body) : body } : {}),
  });
  let res = await send();
  if (res.status === 401) {
    const session = await getClientSession({ force: true });
    if (session?.authenticated) res = await send();
    if (res.status === 401 || !session?.authenticated) {
      if (typeof window !== "undefined") {
        const returnTo = `${window.location.pathname}${window.location.search}`;
        if (!isPublicAppPath(window.location.pathname)) window.location.assign(`/login?returnTo=${encodeURIComponent(returnTo)}`);
      }
    }
  }
  const text = await res.text();
  let data; try { data = text ? JSON.parse(text) : {}; } catch { data = {}; }
  if (!res.ok) {
    if (isIdempotencyKeyError(data)) {
      const error = new Error("We couldn't securely confirm this request. Please try again.");
      error.status = res.status;
      error.code = "IDEMPOTENCY_KEY";
      throw error;
    }
    const messages = {
      401: "Your session has expired. Please sign in again.",
      403: "This service is not available for your account right now.",
      404: "We could not find that information. Please refresh and try again.",
      409: "This request is already being processed. Please check the status.",
      422: "Please check the information you entered and try again.",
      429: "Too many requests. Please wait a moment and try again.",
    };
    const err = new Error(res.status >= 500 ? "The service is temporarily unavailable. Please try again shortly." : messages[res.status] || "We could not complete this request. Please try again.");
    err.status = res.status;
    throw err;
  }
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
  return sp.get("verifyRef") || sp.get("ref") || sessionStorage.getItem(`recharge_verify_${type}`) || "";
}
export function setVerifyRef(type, ref) {
  if (typeof window === "undefined") return;
  if (ref) sessionStorage.setItem(`recharge_verify_${type}`, ref);
  else sessionStorage.removeItem(`recharge_verify_${type}`);
}

