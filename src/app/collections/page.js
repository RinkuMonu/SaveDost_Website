import ExistingServiceContent from "./ExistingServiceContent";
import ServiceInfoPage from "../../../components/payments/ServiceInfoPage";

export const metadata = {
  title: "PayIn & Collections | finUnique",
  description:
    "Accept instant PayIn collections via UPI, Cards, NetBanking, Wallets, Dynamic QR, and Virtual Accounts with T+0 settlement on finUnique.",
};

export default function Page() {
  return (
    <>
      <ExistingServiceContent />
      <ServiceInfoPage embedded
      title="Collections"
      description="Create and track collection requests to receive payments from customers in the finUnique app."
      steps={[
        {
          number: "1",
          title: "Create a request",
          text: "Enter the customer and amount details to create a collection request.",
        },
        {
          number: "2",
          title: "Share with customer",
          text: "Send the collection request to your customer through the app.",
        },
        {
          number: "3",
          title: "Track payment",
          text: "Check the payment status of each collection request.",
        },
      ]}
      benefits={[
        {
          title: "Collection requests",
          text: "Create requests to collect payments from your customers.",
        },
        {
          title: "Track payment status",
          text: "See which requests are paid, pending or overdue.",
        },
        {
          title: "Customer management",
          text: "Keep your customer collection records organised in the app.",
        },
      ]}
      buttonText="Manage Collections"
      service="Collections"
    />
    </>
  );
}
