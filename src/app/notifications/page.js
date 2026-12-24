import NotificationsPage from "../../../components/payments/NotificationsPage";
import PaymentServiceGuide from "../../../components/payments/PaymentServiceGuide";

export const metadata = {
  title: "Notifications | finUnique",
  description:
    "View transaction, payout, settlement, and security alerts with tips on spotting phishing and managing notification priority.",
};

export default function Page() {
  return (
    <>
      <NotificationsPage />
      <PaymentServiceGuide slug="notifications" />
    </>
  );
}
