import { buildApprovedPageMetadata } from "../../../../components/SEO/approvedPageSeo";
import BillPaymentsInfo from "../../../../components/payments/BillPaymentsOverview2026";

const originalPageMetadata = {
  title: "Online Bill Payments & Utility Bills | FinUnique",
  description: "Explore electricity, water, gas, broadband and mobile bill payments. Review bill details and plan your monthly utility expenses with FinUnique.",
};

export default function Page() {
  return <BillPaymentsInfo />;
}

export const metadata = buildApprovedPageMetadata("/service-payment/bill-payments", originalPageMetadata);
