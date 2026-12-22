import PaymentServiceGuide from "../../../components/payments/PaymentServiceGuide";

export const metadata = {
  title: "Identity Checks | finUnique",
  description:
    "Run consented KYC, PAN, and bank identity checks, review verification results, and follow compliance safeguards.",
};

export default function Page() {
  return (
    <>
      <PaymentServiceGuide slug="identity-checks" />
    </>
  );
}
