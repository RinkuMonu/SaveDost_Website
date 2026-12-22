import PaymentServiceGuide from "../../../components/payments/PaymentServiceGuide";

export const metadata = {
  title: "Rewards | finUnique",
  description:
    "Explore and redeem eligible reward points, cashback offers, and vouchers with transparent status tracking.",
};

export default function Page() {
  return (
    <>
      <PaymentServiceGuide slug="rewards" />
    </>
  );
}
