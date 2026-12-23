import MergedServiceAppCTA from "../../../../components/payments/MergedServiceAppCTA";
import PaymentServiceGuide from "../../../../components/payments/PaymentServiceGuide";

export const metadata = {
  title: "AEPS Banking | finUnique",
  description:
    "Review Aadhaar-enabled banking services, biometric cash withdrawals, balance enquiries, mini statements, and portal activity logs.",
};

function Page() {
  return (
    <>
      <PaymentServiceGuide slug="aeps-portal" />
    </>
  );
}


export default function MergedServicePage(props) {
  return (
    <>
      <Page {...props} />
      <MergedServiceAppCTA
        service={"AEPS Banking"}
        buttonText={"Open AEPS"}
      />
    </>
  );
}
