"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { X } from "lucide-react";

const TOAST_REMOVE_DELAY = 5000;
const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const timer = setInterval(() => {
      setToasts((prev) => prev.filter((t) => t.open || Date.now() - t.timestamp < TOAST_REMOVE_DELAY));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const addToast = (title, description) => {
    const id = Date.now().toString() + Math.random().toString(36).slice(2);
    setToasts((prev) => [...prev, { id, title, description, timestamp: Date.now(), open: true }]);
  };

  return (
    <ToastContext.Provider value={{ addToast }}>
      <>
        <div className="fixed top-4 right-4 z-50 flex flex-col gap-2 pointer-events-none">
          {toasts.map((toast) => (
            <div
              key={toast.id}
              className="pointer-events-auto flex items-center gap-3 rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-lg min-w-[300px] animate-in slide-in-from-right-2"
            >
              <div className="p-1.5 rounded-md text-[#0C3D4C]">!</div>
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-[#0C3D4C]">{toast.title}</h3>
                {toast.description && <p className="text-xs text-[#6B7280] mt-0.5">{toast.description}</p>}
              </div>
              <button
                type="button"
                onClick={() =>
                  setToasts((prev) => prev.map((t) => (t.id === toast.id ? { ...t, open: false } : t)))
                }
                className="rounded-md p-1 text-[#6B7280] hover:bg-[#F1F5F9]"
                aria-label="Dismiss"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
        {children}
      </>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) return { toast: () => {}, addToast: () => {} };
  return { ...ctx, toast: ctx.addToast };
}

export default ToastProvider;
