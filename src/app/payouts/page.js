import MergedServiceAppCTA from "../../../components/payments/MergedServiceAppCTA";
import PayoutsBusinessGuide from "../../../components/payments/PayoutsBusinessGuide";
import PaymentServiceGuide from "../../../components/payments/PaymentServiceGuide";

export const metadata = {
  title: "Payouts | finUnique",
  description:
    "Manage single, bulk, scheduled payouts and payout links with live status, UTR tracking, and rail comparisons.",
};

function Page() {
  return (
    <>
      <>
<PaymentServiceGuide slug="payouts" />
<PayoutsBusinessGuide />
</>
    </>
  );
}


export default function MergedServicePage(props) {
  return (
    <>
      <Page {...props} />
      <MergedServiceAppCTA
        service={"Payouts"}
        buttonText={"Send a Payout"}
      />
    </>
  );
}
