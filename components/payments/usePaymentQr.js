"use client";

import { useCallback, useState } from "react";

export function usePaymentQr() {
  const [qrOpen, setQrOpen] = useState(false);
  const [qrService, setQrService] = useState("Payment");

  const openQr = useCallback((service = "Payment") => {
    setQrService(service);
    setQrOpen(true);
  }, []);

  const closeQr = useCallback(() => {
    setQrOpen(false);
  }, []);

  return { qrOpen, qrService, openQr, closeQr };
}
