import ExistingServiceContent from "./ExistingServiceContent";
import ServiceInfoPage from "../../../components/payments/ServiceInfoPage";

export const metadata = {
  title: "Credit Card | finUnique",
  description:
    "Pay credit card bills through the finUnique app.",
};

export default function Page() {
  return (
    <>
      <ExistingServiceContent />
      <ServiceInfoPage embedded
      title="Credit Card"
      description="Add your credit card, fetch the bill and pay it through the finUnique app."
      steps={[
        {
          number: "1",
          title: "Add card",
          text: "Enter your credit card details in the app.",
        },
        {
          number: "2",
          title: "Fetch bill",
          text: "Retrieve the current bill amount and due date.",
        },
        {
          number: "3",
          title: "Pay the bill",
          text: "Confirm and pay the credit card bill in the app.",
        },
      ]}
      benefits={[
        {
          title: "Add credit cards",
          text: "Store your card details for easy bill payment.",
        },
        {
          title: "Fetch bills",
          text: "Retrieve your current bill amount and due date.",
        },
        {
          title: "Secure bill payment",
          text: "Pay your credit card bill through a secure flow in the app.",
        },
      ]}
      buttonText="Pay Card Bill"
      service="Credit Card"
    />
    </>
  );
}
