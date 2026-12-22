import ExistingServiceContent from "./ExistingServiceContent";
import ServiceInfoPage from "../../../components/payments/ServiceInfoPage";

export const metadata = {
  title: "Payment Solutions | finUnique",
  description: "Accept payments everywhere with finUnique UPI QR, Soundbox, Smart POS, Payment Links, and Payment Gateway.",
};

export default function Page() {
  return (
    <>
      <ExistingServiceContent />
      <ServiceInfoPage embedded
      title="Payment Solutions"
      description="Accept business payments using QR codes, POS terminals and payment links through the finUnique app."
      steps={[
        {
          number: "1",
          title: "Choose a solution",
          text: "Select QR, POS or payment-link solutions for your business in the app.",
        },
        {
          number: "2",
          title: "Set up",
          text: "Configure your chosen payment solution in the app.",
        },
        {
          number: "3",
          title: "Accept payments",
          text: "Start accepting customer payments through your solution.",
        },
      ]}
      benefits={[
        {
          title: "QR and POS solutions",
          text: "Accept in-person payments with QR codes and POS terminals.",
        },
        {
          title: "Payment links",
          text: "Share payment links to collect payments remotely.",
        },
        {
          title: "Business payments",
          text: "Manage all your business collections in one place.",
        },
      ]}
      buttonText="Get Payment Solutions"
      service="Payment Solutions"
    />
    </>
  );
}
