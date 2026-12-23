import MergedServiceAppCTA from "../../../components/payments/MergedServiceAppCTA";
import PaymentServiceGuide from "../../../components/payments/PaymentServiceGuide";

export const metadata = {
  title: "Payment Solutions | finUnique",
  description:
    "Apply for QR/Soundbox, POS machines, payment links, or online payment gateways for your business—compare features, onboarding steps, and FAQs.",
};

function PaymentSolutionsPage() {
  return (
    <>
      <PaymentServiceGuide slug="payment-solutions" />
    </>
  );
}


export default function MergedServicePage(props) {
  return (
    <>
      <PaymentSolutionsPage {...props} />
      <MergedServiceAppCTA
        service={"Payment Solutions"}
        buttonText={"Get Payment Solutions"}
      />
    </>
  );
}
