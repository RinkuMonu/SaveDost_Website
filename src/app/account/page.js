import MergedServiceAppCTA from "../../../components/payments/MergedServiceAppCTA";
import PaymentServiceGuide from "../../../components/payments/PaymentServiceGuide";

export const metadata = {
  title: "Account | finUnique",
  description:
    "Review your balance, activity, settlements, disputes, invoices, KYC verification status, and profile settings.",
};

function Page() {
  return (
    <>
      <PaymentServiceGuide slug="account" />
    </>
  );
}


export default function MergedServicePage(props) {
  return (
    <>
      <Page {...props} />
      <MergedServiceAppCTA
        service={"Account"}
        buttonText={"Manage Account"}
      />
    </>
  );
}
