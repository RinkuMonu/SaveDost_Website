import { buildApprovedPageMetadata } from "../../../components/SEO/approvedPageSeo";
import IdentityChecksGuide from "../../../components/payments/IdentityChecksGuide";
import PaymentServiceGuide from "../../../components/payments/PaymentServiceGuide";

const originalPageMetadata = {
  title: "Identity Checks, PAN & KYC Guide | FinUnique",
  description:
    "Explore PAN, bank account and business identity verification. Learn about document preparation, verification outcomes and identity safety.",
};

export default function Page() {
  return (
    <>
      <PaymentServiceGuide slug="identity-checks" />
      <IdentityChecksGuide />
    </>
  );
}

export const metadata = buildApprovedPageMetadata("/identity-checks", originalPageMetadata);
