"use client";

import { toast } from "sonner";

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

function getFriendlyMessage(err) {
  const code = String(err.code || "").toUpperCase();
  const status = Number(err.status || 0);
  const rawMessage = String(err.message || "");
  const dataMessage = String(err.data?.message || "");
  const combinedMessage = dataMessage || rawMessage;

  if (code === "KYC_REQUIRED" || (status === 403 && /KYC/i.test(combinedMessage))) {
    return {
      message: "Please complete your KYC first to use this service.",
      action: { label: "Complete KYC", onClick: () => { if (typeof window !== "undefined") window.location.assign("/identity-checks"); } },
    };
  }

  if (code === "INSUFFICIENT_BALANCE" || code === "INSUFFICIENT_WALLET_BALANCE" || /insufficient.*balance/i.test(combinedMessage)) {
    return {
      message: "Your wallet balance is low. Please add money and try again.",
      action: { label: "Add Money", onClick: () => { if (typeof window !== "undefined") window.location.assign("/wallet"); } },
    };
  }

  if (code === "RATE_LIMITED" || status === 429) {
    return { message: "Too many requests. Please try again after some time." };
  }

  if (status === 503 || /unavailable/i.test(code) || /unavailable/i.test(combinedMessage)) {
    return { message: "This service is not available right now. Please try again later." };
  }

  if (status === 401) {
    return {
      message: "Your session has expired. Please log in again.",
      action: { label: "Login", onClick: () => { if (typeof window !== "undefined") window.location.assign("/login"); } },
    };
  }

  if ((status === 400 || status === 422) && combinedMessage && combinedMessage.length < 100 && !/error|failed|invalid/i.test(combinedMessage)) {
    return { message: combinedMessage };
  }

  if (err.name === "TypeError" || /network|fetch|timeout|failed to fetch/i.test(rawMessage)) {
    return { message: "Network problem. Please check your internet and try again." };
  }

  return { message: "Something went wrong. Please try again." };
}

function showApiErrorToast(err) {
  if (typeof window === "undefined") return;
  const friendly = getFriendlyMessage(err);
  const toastOptions = { id: "api-error" };
  if (friendly.action) {
    toastOptions.action = {
      label: friendly.action.label,
      onClick: friendly.action.onClick,
    };
  }
  toast.error(friendly.message, toastOptions);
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
  if (typeof window === "undefined") return;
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
      const netErr = new Error("Network error. Please check your connection and try again.");
      showApiErrorToast(netErr);
      throw netErr;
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
            showApiErrorToast(err2);
            throw err2;
          } catch (retryErr) {
            if (retryErr.status === 401) {
              handleAuthFailure();
              return;
            }
            showApiErrorToast(retryErr);
            throw retryErr;
          }
        } else {
          handleAuthFailure();
          return;
        }
      }
      if (res.status === 403 && (data?.code === "KYC_REQUIRED" || data?.message?.includes("KYC"))) {
        err.kycRequired = true;
        err.nextStep = data?.nextStep || "/identity-checks";
      }
      showApiErrorToast(err);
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
  kyc: {
    verifyPan(body) {
      return api.post("kyc/pan/verify", body);
    },
    getStatus() {
      return api.get("kyc/status");
    },
    getHistory(params = {}) {
      const query = new URLSearchParams();
      if (params.months != null) query.set("months", String(params.months));
      if (params.page != null) query.set("page", String(params.page));
      if (params.limit != null) query.set("limit", String(params.limit));
      return api.get(`kyc/history?${query.toString()}`);
    },
    submitConsent(body) {
      return api.post("kyc/consent", body);
    },
    sendAadhaarOtp(body) {
      return api.post("kyc/aadhaar/otp", body);
    },
    verifyAadhaarOtp(body) {
      return api.post("kyc/aadhaar/verify", body);
    },
    verifyBank(body) {
      return api.post("kyc/bank/verify", body);
    },
    resetKyc() {
      return api.post("kyc/reset", body);
    },
  },
};

export { makeIdempotencyKey, clearIdempotencyKey, maskAccount, maskAadhaa as maskAadhaar, maskPan };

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
        showApiErrorToast(err);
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
        showApiErrorToast(err);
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
        showApiErrorToast(err);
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
        showApiErrorToast(err);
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
        err.code = data.code;
        err.data = data;
        showApiErrorToast(err);
        throw err;
      }
      return data;
    });
  },
};

export default api;
