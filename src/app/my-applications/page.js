import MergedServiceAppCTA from "../../../components/payments/MergedServiceAppCTA";
import PaymentServiceGuide from "../../../components/payments/PaymentServiceGuide";

export const metadata = {
  title: "My Applications | finUnique",
  description:
    "Track your submitted service applications, understand every status stage, and view status history.",
};

function MyApplicationsPageRoute() {
  return (
    <>
      <PaymentServiceGuide slug="my-applications" />
    </>
  );
}


export default function MergedServicePage(props) {
  return (
    <>
      <MyApplicationsPageRoute {...props} />
      <MergedServiceAppCTA
        service={"My Applications"}
        buttonText={"View Applications"}
      />
    </>
  );
}
