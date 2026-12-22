import CourierPage from "../../../components/courier/CourierPage";
import PaymentServiceGuide from "../../../components/payments/PaymentServiceGuide";

export const metadata = {
  title: "Courier | finUnique",
  description:
    "Send parcels anywhere in India. Compare surface vs air couriers, understand volumetric weight, book pickups, and track AWB status live.",
};

export default function Page() {
  return (
    <>
      <CourierPage />
      <PaymentServiceGuide slug="courier" />
    </>
  );
}
