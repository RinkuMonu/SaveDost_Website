import PayoutsPage from "../../../components/payments/PayoutsPage";
import PayoutsBusinessGuide from "../../../components/payments/PayoutsBusinessGuide";
import PaymentServiceGuide from "../../../components/payments/PaymentServiceGuide";

export const metadata = {
  title: "Payouts | finUnique",
  description:
    "Manage single, bulk, scheduled payouts and payout links with live status, UTR tracking, and rail comparisons.",
};

export default function Page() {
  return (
    <>
      <PayoutsPage />
      <PaymentServiceGuide slug="payouts" />
      <PayoutsBusinessGuide />
    </>
  );
}
