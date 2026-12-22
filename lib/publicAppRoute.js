export function isPublicAppPath(path) {
  const exact = [
    "/", "/send-money", "/send-money/mobile",
    "/send-money/upi", "/send-money/scan",
    "/gift-cards", "/bill-payments", "/bbps",
    "/booking", "/travel-preview", "/recharge",
    "/recharge-bills-preview", "/digital-gold-silver"
  ];

  if (exact.includes(path)) return true;

  return /^\/service-payment\/[^/]+$/.test(path)
    && ![
      "/service-payment/bill-history",
      "/service-payment/recharge-history"
    ].includes(path);
}
