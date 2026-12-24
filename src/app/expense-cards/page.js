import ExpenseCardsExperience from "./ExpenseCardsExperience";
import { buildApprovedPageMetadata } from "../../../components/SEO/approvedPageSeo";
const originalPageMetadata = {
  title: "Expense Cards for Business Spending | FinUnique",
  description:
    "Manage business expense cards, spending limits, freeze controls, and live transaction tracking.",
};

export default function Page() {
  return <ExpenseCardsExperience />;
}

export const metadata = buildApprovedPageMetadata("/expense-cards", originalPageMetadata);
