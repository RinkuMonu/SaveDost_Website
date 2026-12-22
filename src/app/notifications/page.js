import ExistingServiceContent from "./ExistingServiceContent";
import ServiceInfoPage from "../../../components/payments/ServiceInfoPage";

export const metadata = {
  title: "Notifications | finUnique",
  description:
    "View transaction, payout, settlement, and security alerts with tips on spotting phishing and managing notification priority.",
};

export default function Page() {
  return (
    <>
      <ExistingServiceContent />
      <ServiceInfoPage embedded
      title="Notifications"
      description="View transaction alerts, payment updates and important notifications in the finUnique app."
      steps={[
        {
          number: "1",
          title: "Open notifications",
          text: "Open the QR screen to view your notifications in the app.",
        },
        {
          number: "2",
          title: "Review alerts",
          text: "Read transaction alerts and important messages.",
        },
        {
          number: "3",
          title: "Act on items",
          text: "Follow up on any notification that needs your attention.",
        },
      ]}
      benefits={[
        {
          title: "View alerts",
          text: "See transaction alerts and payment updates as they happen.",
        },
        {
          title: "Transaction updates",
          text: "Stay informed about payments, transfers and bill status.",
        },
        {
          title: "Important notices",
          text: "Read platform messages and updates relevant to your account.",
        },
      ]}
      buttonText="View Notifications"
      service="Notifications"
    />
    </>
  );
}
