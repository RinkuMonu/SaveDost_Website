import IdentityChecksPage from "../../../components/payments/IdentityChecksPage";
import IdentityChecksGuide from "../../../components/payments/IdentityChecksGuide";
import PaymentServiceGuide from "../../../components/payments/PaymentServiceGuide";

export const metadata = {
  title: "Identity Checks, PAN & KYC Guide | FinUnique",
  description:
    "Explore PAN, bank account and business identity verification. Learn about document preparation, verification outcomes and identity safety.",
};

export default function Page() {
  return (
    <>
      <IdentityChecksPage />
      <PaymentServiceGuide slug="identity-checks" />
      <IdentityChecksGuide />
    </>
  );
}
