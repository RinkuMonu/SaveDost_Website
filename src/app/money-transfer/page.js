import MoneyTransferPage from "../../../components/payments/MoneyTransferPage";
import DomesticMoneyTransferGuide from "../../../components/payments/DomesticMoneyTransferGuide";
import PaymentServiceGuide from "../../../components/payments/PaymentServiceGuide";

export const metadata = {
  title: "Domestic Money Transfer in India | FinUnique",
  description:
    "Understand domestic money transfers, compare IMPS, NEFT and UPI, review beneficiary details and learn about payment tracking.",
};

export default function Page() {
  return (
    <>
      <MoneyTransferPage />
      <PaymentServiceGuide slug="money-transfer" />
      <DomesticMoneyTransferGuide />
    </>
  );
}
