import { buildApprovedPageMetadata } from "../../../components/SEO/approvedPageSeo";
import PaymentServiceGuide from "../../../components/payments/PaymentServiceGuide";

const originalPageMetadata = {
  title: "Account | finUnique",
  description:
    "Review your balance, activity, settlements, disputes, invoices, KYC verification status, and profile settings.",
};

export default function Page() {
  return (
    <>
      <PaymentServiceGuide slug="account" />
    </>
  );
}

export const metadata = buildApprovedPageMetadata("/account", originalPageMetadata);
