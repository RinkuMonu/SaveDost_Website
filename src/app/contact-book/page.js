import PaymentServiceGuide from "../../../components/payments/PaymentServiceGuide";

export const metadata = {
  title: "Contact Book | finUnique",
  description:
    "Manage saved bank, UPI, and mobile contacts, verify beneficiary details, and streamline repeat transfers.",
};

export default function Page() {
  return (
    <>
      <PaymentServiceGuide slug="contact-book" />
    </>
  );
}
