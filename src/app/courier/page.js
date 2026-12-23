import MergedServiceAppCTA from "../../../components/payments/MergedServiceAppCTA";
import PaymentServiceGuide from "../../../components/payments/PaymentServiceGuide";

export const metadata = {
  title: "Courier | finUnique",
  description:
    "Send parcels anywhere in India. Compare surface vs air couriers, understand volumetric weight, book pickups, and track AWB status live.",
};

function Page() {
  return (
    <>
      <PaymentServiceGuide slug="courier" />
    </>
  );
}


export default function MergedServicePage(props) {
  return (
    <>
      <Page {...props} />
      <MergedServiceAppCTA
        service={"Courier"}
        buttonText={"Book Courier"}
      />
    </>
  );
}
