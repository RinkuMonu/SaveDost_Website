import { buildApprovedPageMetadata } from "../../../../components/SEO/approvedPageSeo";
import LoanProductPage from "../../../../components/LoanProductPage";
import { loanProducts } from "../../../data/loanProducts";

const originalPageMetadata = {
  title: "Business Loan | finUnique",
  description: "Explore business funding for working capital, equipment and expansion.",
};
export default function BusinessLoanPage() {
  return <LoanProductPage product={loanProducts.business} />;
}

export const metadata = buildApprovedPageMetadata("/loan/business-loan", originalPageMetadata);
