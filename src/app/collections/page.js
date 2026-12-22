import ServiceInfoPage from "../../../components/payments/ServiceInfoPage";

export const metadata = {
  title: "Collections | finUnique",
  description:
    "Manage collection requests and payments from customers through the finUnique app.",
};

export default function Page() {
  return (
    <ServiceInfoPage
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
  );
}
