import AepsPortalPage from "../../../../components/payments/AepsPortalPage";
import PaymentServiceGuide from "../../../../components/payments/PaymentServiceGuide";

export const metadata = {
  title: "AEPS Banking | finUnique",
  description:
    "Review Aadhaar-enabled banking services, biometric cash withdrawals, balance enquiries, mini statements, and portal activity logs.",
};

export default function Page() {
  return (
    <>
      <AepsPortalPage />
      <PaymentServiceGuide slug="aeps-portal" />
    </>
  );
}
