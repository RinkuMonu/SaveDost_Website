import MergedServiceAppCTA from "../../../components/payments/MergedServiceAppCTA";
import PaymentServiceGuide from "../../../components/payments/PaymentServiceGuide";

export const metadata = {
  title: "Notifications | finUnique",
  description:
    "View transaction, payout, settlement, and security alerts with tips on spotting phishing and managing notification priority.",
};

function Page() {
  return (
    <>
      <PaymentServiceGuide slug="notifications" />
    </>
  );
}


export default function MergedServicePage(props) {
  return (
    <>
      <Page {...props} />
      <MergedServiceAppCTA
        service={"Notifications"}
        buttonText={"View Notifications"}
      />
    </>
  );
}
