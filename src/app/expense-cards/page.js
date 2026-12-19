import ExpenseCardsPage from "../../../components/payments/ExpenseCardsPage";
import PaymentServiceGuide from "../../../components/payments/PaymentServiceGuide";

export const metadata = {
  title: "Expense Cards | finUnique",
  description:
    "Manage business expense cards, spending limits, freeze controls, and live transaction tracking.",
};

export default function Page() {
  return (
    <>
      <ExpenseCardsPage />
      <PaymentServiceGuide slug="expense-cards" />
    </>
  );
}
