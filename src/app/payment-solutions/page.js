import LeadServicePage from "../../../components/leads/LeadServicePage";
import PaymentServiceGuide from "../../../components/payments/PaymentServiceGuide";

export const metadata = {
  title: "Payment Solutions | finUnique",
  description:
    "Apply for QR/Soundbox, POS machines, payment links, or online payment gateways for your business—compare features, onboarding steps, and FAQs.",
};

export default function PaymentSolutionsPage() {
  return (
    <>
      <LeadServicePage productType="PAYMENT_SOLUTIONS" />
      <PaymentServiceGuide slug="payment-solutions" />
    </>
  );
}
