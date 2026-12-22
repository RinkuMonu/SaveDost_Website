import ServiceInfoPage from "../../../components/payments/ServiceInfoPage";

export const metadata = {
  title: "Courier | finUnique",
  description:
    "Send parcels through courier services through the finUnique app.",
};

export default function Page() {
  return (
    <ServiceInfoPage
      title="Courier"
      description="Book parcel deliveries and track shipments through courier services in the finUnique app."
      steps={[
        {
          number: "1",
          title: "Enter parcel details",
          text: "Provide the sender, receiver and parcel information in the app.",
        },
        {
          number: "2",
          title: "Book pickup",
          text: "Schedule a courier pickup for your parcel.",
        },
        {
          number: "3",
          title: "Track delivery",
          text: "Follow your parcel until it is delivered.",
        },
      ]}
      benefits={[
        {
          title: "Parcel booking",
          text: "Book courier deliveries from the app.",
        },
        {
          title: "Pickup scheduling",
          text: "Arrange a pickup time that works for you.",
        },
        {
          title: "Delivery tracking",
          text: "Track your shipment status in the app.",
        },
      ]}
      buttonText="Book Courier"
      service="Courier"
    />
  );
}
