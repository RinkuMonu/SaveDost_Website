import MoneyTransferPage from "../../../components/payments/MoneyTransferPage";
import PaymentServiceGuide from "../../../components/payments/PaymentServiceGuide";

export const metadata = {
  title: "Money Transfer | finUnique",
  description:
    "Manage transfer beneficiaries, compare IMPS, NEFT, and UPI transfer rails, and track domestic bank transfers.",
};

export default function Page() {
  return (
    <>
      <MoneyTransferPage />
      <PaymentServiceGuide slug="money-transfer" />
    </>
  );
}
