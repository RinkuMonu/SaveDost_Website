import MergedServiceAppCTA from "../../../components/payments/MergedServiceAppCTA";
import IdentityChecksGuide from "../../../components/payments/IdentityChecksGuide";
import PaymentServiceGuide from "../../../components/payments/PaymentServiceGuide";

export const metadata = {
  title: "Identity Checks, PAN & KYC Guide | FinUnique",
  description:
    "Explore PAN, bank account and business identity verification. Learn about document preparation, verification outcomes and identity safety.",
};

function Page() {
  return (
    <>
      <PaymentServiceGuide slug="identity-checks" />
      <IdentityChecksGuide />
    </>
  );
}


export default function MergedServicePage(props) {
  return (
    <>
      <Page {...props} />
      <MergedServiceAppCTA
        service={"Identity Checks"}
        buttonText={"Start Verification"}
      />
    </>
  );
}
