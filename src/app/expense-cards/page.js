import { buildApprovedPageMetadata } from "../../../components/SEO/approvedPageSeo";
import ExpenseCardsBusinessGuide from "../../../components/payments/ExpenseCardsBusinessGuide";
import PaymentServiceGuide from "../../../components/payments/PaymentServiceGuide";

const originalPageMetadata = {
  title: "Expense Cards for Business Spending | FinUnique",
  description:
    "Manage business expense cards, spending limits, freeze controls, and live transaction tracking.",
};

export default function Page() {
  return (
    <>
      <PaymentServiceGuide slug="expense-cards" />
      <ExpenseCardsBusinessGuide />
    </>
  );
}

export const metadata = buildApprovedPageMetadata("/expense-cards", originalPageMetadata);
