"use client";

import { isPublicAppPath } from "./publicAppRoute";
const IDEMPOTENCY_PREFIX = "savedost:idempotency:";

function makeIdempotencyKey(scope = "default") {
  const keyName = `${IDEMPOTENCY_PREFIX}${encodeURIComponent(String(scope))}`;
  if (typeof window === "undefined") return crypto.randomUUID?.() || Math.random().toString(36).slice(2);
  try {
    const existing = window.sessionStorage.getItem(keyName);
    if (existing) return existing;
    const key = crypto.randomUUID?.() || Math.random().toString(36).slice(2);
    window.sessionStorage.setItem(keyName, key);
    return key;
  } catch {
    return Math.random().toString(36).slice(2);
  }
}

function clearIdempotencyKey(scope = "default") {
  const keyName = `${IDEMPOTENCY_PREFIX}${encodeURIComponent(String(scope))}`;
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(keyName);
  } catch {
    /* ignore */
  }
}

const MONEY_MOVING_PATHS = [
  "/payouts/single",
  "/payouts/bulk",
  "/payouts/scheduled",
  "/payout-links",
  "/money-transfer/domestic",
  "/money-transfer/nepal",
  "/bill-payments/pay",
  "/bill-payments/fetch",
  "/identity-checks",
  "/aeps/withdraw",
  "/aeps/aadhaar-pay",
  "/expense-cards",
  "/collections/orders",
  "/courier/shipments",
];

function isMoneyMoving(path) {
  return MONEY_MOVING_PATHS.some((p) => path.startsWith(p));
}

function maskAccount(value) {
  const s = String(value || "");
  if (s.length <= 4) return s;
  return `XXXX${s.slice(-4)}`;
}

function maskAadhaa(value) {
  const s = String(value || "");
  if (s.length < 8) return s;
  return `XXXX XXXX ${s.slice(-4)}`;
}

function maskPan(value) {
  const s = String(value || "");
  if (s.length <= 3) return s;
  return `XXXX${s.slice(-3)}`;
}

let cachedSession = null;
let sessionPromise = null;

async function getSession() {
  if (!sessionPromise) {
    sessionPromise = (async () => {
      try {
        const res = await fetch("/api/auth/session", { credentials: "include", cache: "no-store" });
        cachedSession = res.ok ? await res.json() : { authenticated: false };
      } catch {
        cachedSession = { authenticated: false };
      }
      sessionPromise = null;
      return cachedSession;
    })();
  }
  return sessionPromise;
}

function redirectToLogin(returnTo) {
  if (typeof window === "undefined" || isPublicAppPath(window.location.pathname)) return;
  window.location.assign(`/login?returnTo=${encodeURIComponent(returnTo || window.location.pathname)}`);
}

let logoutListeners = [];
export function onAuthLogout(cb) {
  logoutListeners.push(cb);
}

function handleAuthFailure() {
  cachedSession = null;
  logoutListeners.forEach((cb) => cb());
  redirectToLogin();
}

export const api = {
  base: process.env.NEXT_PUBLIC_API_BASE_URL || "",

  async request(path, opts = {}) {
    const isMoney = isMoneyMoving(path);
    const body = { ...opts.body };
    if (isMoney && !body.idempotencyKey) {
      body.idempotencyKey = makeIdempotencyKey(path);
    }

    const headers = {
      Accept: "application/json",
      ...(opts.headers || {}),
    };
    if (opts.body && !(opts.body instanceof FormData)) {
      headers["Content-Type"] = "application/json";
    }

    let res;
    try {
      res = await fetch(`/api/backend/${path}`, {
        credentials: "include",
        cache: "no-store",
        ...opts,
        headers,
        body: opts.body ? (opts.body instanceof FormData ? opts.body : JSON.stringify(body)) : undefined,
      });
    } catch {
      throw new Error("Network error. Please check your connection and try again.");
    }

    const text = await res.text();
    let data = {};
    try {
      data = text ? JSON.parse(text) : {};
    } catch {
      data = {};
    }

    if (!res.ok) {
      const err = new Error(data?.message || "Request failed");
      err.status = res.status;
      err.code = data?.code;
      err.data = data;
      if (process.env.NODE_ENV === "development") {
        console.debug(`[API] ${opts.method || "GET"} ${path} -> ${res.status}`);
      }
      if (res.status === 401) {
        const session2 = await getSession();
        if (session2?.authenticated) {
          try {
            res = await fetch(`/api/backend/${path}`, {
              credentials: "include",
              cache: "no-store",
              ...opts,
              headers,
              body: opts.body ? (opts.body instanceof FormData ? opts.body : JSON.stringify(body)) : undefined,
            });
            const text2 = await res.text();
            let data2 = {};
            try { data2 = text2 ? JSON.parse(text2) : {}; } catch { data2 = {}; }
            if (res.ok) return data2;
            const err2 = new Error(data2?.message || "Request failed");
            err2.status = res.status;
            err2.code = data2?.code;
            err2.data = data2;
            throw err2;
          } catch (retryErr) {
            if (retryErr.status === 401) handleAuthFailure();
            throw retryErr;
          }
        } else {
          handleAuthFailure();
        }
      }
      if (res.status === 403 && (data?.code === "KYC_REQUIRED" || data?.message?.includes("KYC"))) {
        err.kycRequired = true;
        err.nextStep = data?.nextStep || "/identity-checks";
      }
      throw err;
    }

    if (process.env.NODE_ENV === "development") {
      console.debug(`[API] ${opts.method || "GET"} ${path} -> ${res.status}`);
    }
    return data;
  },

  get(path, opts = {}) {
    return api.request(path, { ...opts, method: "GET" });
  },

  post(path, body, opts = {}) {
    return api.request(path, { ...opts, method: "POST", body });
  },

  put(path, body, opts = {}) {
    return api.request(path, { ...opts, method: "PUT", body });
  },

  patch(path, body, opts = {}) {
    return api.request(path, { ...opts, method: "PATCH", body });
  },

  delete(path, opts = {}) {
    return api.request(path, { ...opts, method: "DELETE" });
  },

  getCached(path, opts = {}) {
    const cached = catalogGet(path);
    const now = Date.now();
    const key = catalogKey(path);
    const mem = catalogMemory.get(key);
    const isStale = mem && now >= mem.expiry && now < mem.swr;
    const refresh = withTimeout(api.get(path, opts), 4000)
      .then((data) => catalogSet(path, data))
      .catch(() => {});
    if (cached != null) {
      if (isStale) void refresh;
      return Promise.resolve(cached);
    }
    return refresh;
  },

  courier: {
    getAddresses(opts = {}) {
      return api.get("courier/addresses", opts);
    },

    createAddress(body) {
      return api.post("courier/addresses", body);
    },

    updateAddress(id, body) {
      return api.put(`courier/addresses/${encodeURIComponent(String(id))}`, body);
    },

    deleteAddress(id) {
      return api.delete(`courier/addresses/${encodeURIComponent(String(id))}`);
    },

    pincodeLookup(pincode) {
      return api.get(`courier/pincode/${encodeURIComponent(String(pincode))}`);
    },

    serviceability(params, opts = {}) {
      const query = new URLSearchParams();
      if (params.pickupPincode != null) query.set("pickupPincode", String(params.pickupPincode));
      if (params.deliveryPincode != null) query.set("deliveryPincode", String(params.deliveryPincode));
      if (params.weightKg != null) query.set("weightKg", String(params.weightKg));
      if (params.length != null) query.set("length", String(params.length));
      if (params.breadth != null) query.set("breadth", String(params.breadth));
      if (params.height != null) query.set("height", String(params.height));
      return api.get(`courier/serviceability?${query.toString()}`, opts);
    },

    createShipment(body) {
      return api.post("courier/shipments", body);
    },

    getShipments(params, opts = {}) {
      const query = new URLSearchParams();
      if (params.page != null) query.set("page", String(params.page));
      if (params.limit != null) query.set("limit", String(params.limit));
      if (params.status) query.set("status", String(params.status));
      if (params.search) query.set("search", String(params.search));
      return api.get(`courier/shipments?${query.toString()}`, opts);
    },

    getShipment(id) {
      return api.get(`courier/shipments/${encodeURIComponent(String(id))}`);
    },

    trackShipment(id, opts = {}) {
      return api.get(`courier/shipments/${encodeURIComponent(String(id))}/track`, opts);
    },

    downloadLabel(id, filename) {
      return api.downloadFile(`courier/shipments/${encodeURIComponent(String(id))}/label`, filename);
    },

    cancelShipment(id) {
      return api.post(`courier/shipments/${encodeURIComponent(String(id))}/cancel`);
    },
  },

  downloadFile(path, filename) {
    return fetch(`/api/backend/${path}`, {
      credentials: "include",
      cache: "no-store",
      headers: { Accept: "application/pdf, text/csv, application/octet-stream" },
    }).then(async (res) => {
      if (process.env.NODE_ENV === "development") {
        console.debug(`[API] GET ${path} -> ${res.status}`);
      }
      if (res.status === 401) {
        throw new Error("Download failed");
      }
      if (!res.ok) {
        const err = new Error("Download failed");
        err.status = res.status;
        throw err;
      }
      return res.blob();
    }).then((blob) => {
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      URL.revokeObjectURL(url);
    });
  },

  makeIdempotencyKey,
  clearIdempotencyKey,
  maskAccount,
  maskAadhaa,
  maskPan,
};

export { makeIdempotencyKey, clearIdempotencyKey, maskAccount, maskAadhaa as maskAadhaar, maskPan };

/* ---------- Shared catalog cache (TTL + stale-while-revalidate) ---------- */
const CATALOG_TTL = 15 * 60 * 1000; // 15 minutes fresh
const CATALOG_SWR = 30 * 60 * 1000; // 30 minutes stale-but-showable

const catalogMemory = new Map();

function catalogKey(path) {
  return `finunique:catalog:${encodeURIComponent(String(path))}`;
}

function catalogRead(key) {
  try {
    const raw = window.sessionStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function catalogWrite(key, value) {
  try {
    window.sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore quota / private-mode errors */
  }
}

function catalogGet(path) {
  const key = catalogKey(path);
  const now = Date.now();
  const mem = catalogMemory.get(key);
  if (mem && now < mem.swr) return mem.data;
  const stored = catalogRead(key);
  if (stored && now < stored.swr) {
    catalogMemory.set(key, stored);
    return stored.data;
  }
  return null;
}

function catalogSet(path, data) {
  const key = catalogKey(path);
  const now = Date.now();
  const entry = { data, expiry: now + CATALOG_TTL, swr: now + CATALOG_SWR };
  catalogMemory.set(key, entry);
  catalogWrite(key, entry);
  return data;
}

export function debounce(fn, wait) {
  let timer;
  return function (...args) {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
}

function withTimeout(promise, ms) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error("Request timed out")), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

api.leads = {
  getLeadProducts(opts = {}) {
    return api.get("leads/products", opts);
  },

  getLeadProduct(type, opts = {}) {
    return api.get(`leads/products/${encodeURIComponent(String(type))}`, opts);
  },

  sendLeadOtp(body) {
    return api.post("leads/otp/send", body);
  },

  verifyLeadOtp(body) {
    return api.post("leads/otp/verify", body);
  },

  createLead(body) {
    return api.post("leads", body);
  },

  getLeads(params, opts = {}) {
    const query = new URLSearchParams();
    if (params.page != null) query.set("page", String(params.page));
    if (params.limit != null) query.set("limit", String(params.limit));
    if (params.productType) query.set("productType", String(params.productType));
    if (params.status) query.set("status", String(params.status));
    if (params.search) query.set("search", String(params.search));
    return api.get(`leads?${query.toString()}`, opts);
  },

  getLead(id) {
    return api.get(`leads/${encodeURIComponent(String(id))}`);
  },

  cancelLead(id) {
    return api.post(`leads/${encodeURIComponent(String(id))}/cancel`);
  },
};

api.auth = {
  sendAuthOtp(body) {
    return fetch("/api/auth/send-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
    }).then(async (res) => {
      const data = (await res.json().catch(() => ({}))) || {};
      if (!res.ok) {
        const err = new Error(data.message || "Failed to send OTP");
        err.status = res.status;
        err.code = data.code;
        err.data = data;
        throw err;
      }
      return data;
    });
  },

  resendAuthOtp(body) {
    return fetch("/api/auth/resend-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
    }).then(async (res) => {
      const data = (await res.json().catch(() => ({}))) || {};
      if (!res.ok) {
        const err = new Error(data.message || "Failed to resend OTP");
        err.status = res.status;
        err.code = data.code;
        err.data = data;
        throw err;
      }
      return data;
    });
  },

  verifyAuthOtp(body) {
    return fetch("/api/auth/verify-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
    }).then(async (res) => {
      const data = (await res.json().catch(() => ({}))) || {};
      if (!res.ok) {
        const err = new Error(data.message || "OTP verification failed");
        err.status = res.status;
        err.code = data.code;
        err.data = data;
        throw err;
      }
      return data;
    });
  },

  login(body) {
    return api.post("api/v1/auth/login", body);
  },

  register(body) {
    return fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(body),
    }).then(async (res) => {
      const data = (await res.json().catch(() => ({}))) || {};
      if (!res.ok) {
        const err = new Error(data.message || "Registration failed");
        err.status = res.status;
        err.code = data.code;
        err.data = data;
        throw err;
      }
      return data;
    });
  },

  forgotPassword(body) {
    return api.auth.sendAuthOtp({ ...body, purpose: "PASSWORD_RESET" });
  },

  resetPassword(body) {
    return api.auth.verifyAuthOtp({ ...body, purpose: "PASSWORD_RESET" });
  },

  logout() {
    return fetch("/api/auth/logout", {
      method: "POST",
      headers: { Accept: "application/json" },
    }).then(async (res) => {
      const data = (await res.json().catch(() => ({}))) || {};
      if (!res.ok) {
        const err = new Error(data.message || "Logout failed");
        err.status = res.status;
        throw err;
      }
      return data;
    });
  },
};

export default api;
