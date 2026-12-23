import MergedServiceAppCTA from "../../../components/payments/MergedServiceAppCTA";
import ExpenseCardsBusinessGuide from "../../../components/payments/ExpenseCardsBusinessGuide";
import PaymentServiceGuide from "../../../components/payments/PaymentServiceGuide";

export const metadata = {
  title: "Expense Cards for Business Spending | FinUnique",
  description:
    "Manage business expense cards, spending limits, freeze controls, and live transaction tracking.",
};

function Page() {
  return (
    <>
      <PaymentServiceGuide slug="expense-cards" />
      <ExpenseCardsBusinessGuide />
    </>
  );
}


export default function MergedServicePage(props) {
  return (
    <>
      <Page {...props} />
      <MergedServiceAppCTA
        service={"Expense Cards"}
        buttonText={"Get an Expense Card"}
      />
    </>
  );
}
