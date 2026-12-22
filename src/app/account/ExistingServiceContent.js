import AccountPage from "../../../components/payments/AccountPage";
import PaymentServiceGuide from "../../../components/payments/PaymentServiceGuide";

export const metadata = {
  title: "Account | finUnique",
  description:
    "Review your balance, activity, settlements, disputes, invoices, KYC verification status, and profile settings.",
};

export default function Page() {
  return (
    <>
      <AccountPage />
      <PaymentServiceGuide slug="account" />
    </>
  );
}
