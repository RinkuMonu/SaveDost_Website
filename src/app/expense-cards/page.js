import ExistingServiceContent from "./ExistingServiceContent";
import ServiceInfoPage from "../../../components/payments/ServiceInfoPage";

export const metadata = {
  title: "Expense Cards | finUnique",
  description:
    "Streamline employee spending, travel costs, and corporate expenses with finUnique Corporate Expense Cards.",
};

export default function Page() {
  return (
    <>
      <ExistingServiceContent />
      <ServiceInfoPage embedded
      title="Expense Cards"
      description="Request and manage expense cards for business spending, with limits and tracking in the finUnique app."
      steps={[
        {
          number: "1",
          title: "Request a card",
          text: "Apply for an expense card for your business or team in the app.",
        },
        {
          number: "2",
          title: "Set limits",
          text: "Set spending limits and controls on each card.",
        },
        {
          number: "3",
          title: "Track expenses",
          text: "Review card spends and statements in the app.",
        },
      ]}
      benefits={[
        {
          title: "Request expense cards",
          text: "Get cards for business spending needs.",
        },
        {
          title: "Spending limits",
          text: "Set and manage limits on each expense card.",
        },
        {
          title: "Track expenses",
          text: "Monitor card transactions and statements in one place.",
        },
      ]}
      buttonText="Get an Expense Card"
      service="Expense Cards"
    />
    </>
  );
}
