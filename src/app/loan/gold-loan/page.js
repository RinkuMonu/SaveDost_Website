import LoanProductPage from "../../../../components/LoanProductPage";
import GoldLoanExtendedSections from "../../../../components/loan/GoldLoanExtendedSections";
import { loanProducts } from "../../../data/loanProducts";

export const metadata = {
  title: "Gold Loan | finUnique",
  description: "Explore gold-loan guidance with valuation, eligibility, and repayment support.",
};

export default function GoldLoanPage() {
  return (
    <LoanProductPage product={loanProducts.gold}>
      <GoldLoanExtendedSections />
    </LoanProductPage>
  );
}
