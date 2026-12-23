import MergedServiceAppCTA from "../../../components/payments/MergedServiceAppCTA";
import DomesticMoneyTransferGuide from "../../../components/payments/DomesticMoneyTransferGuide";
import PaymentServiceGuide from "../../../components/payments/PaymentServiceGuide";

export const metadata = {
  title: "Domestic Money Transfer in India | FinUnique",
  description:
    "Understand domestic money transfers, compare IMPS, NEFT and UPI, review beneficiary details and learn about payment tracking.",
};

function Page() {
  return (
    <>
      <PaymentServiceGuide slug="money-transfer" />
      <DomesticMoneyTransferGuide />
    </>
  );
}


export default function MergedServicePage(props) {
  return (
    <>
      <Page {...props} />
      <MergedServiceAppCTA
        service={"Domestic Money Transfer"}
        buttonText={"Transfer Money"}
      />
    </>
  );
}
