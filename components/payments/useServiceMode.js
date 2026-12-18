"use client";

import { useCallback, useEffect, useState } from "react";
import { mapPaymentError, paymentApi } from "./walletBillApi";

export function useServiceMode() {
  const [config, setConfig] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const refresh = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await paymentApi("config/public");
      setConfig(response?.data || null);
    } catch (requestError) {
      setError(mapPaymentError(requestError));
      setConfig(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  return { config, loading, error, refresh };
}
