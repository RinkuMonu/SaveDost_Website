import MyApplicationsPage from "../../../components/leads/MyApplicationsPage";
import PaymentServiceGuide from "../../../components/payments/PaymentServiceGuide";

export const metadata = {
  title: "My Applications | finUnique",
  description:
    "Track your submitted service applications, understand every status stage, and view status history.",
};

export default function MyApplicationsPageRoute() {
  return (
    <>
      <MyApplicationsPage />
      <PaymentServiceGuide slug="my-applications" />
    </>
  );
}
