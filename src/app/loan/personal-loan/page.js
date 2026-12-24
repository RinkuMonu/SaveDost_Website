import { buildApprovedPageMetadata } from "../../../../components/SEO/approvedPageSeo";
import LoanProductPage from "../../../../components/LoanProductPage";
import { loanProducts } from "../../../data/loanProducts";

const originalPageMetadata = {
  title: "Personal Loan | finUnique",
  description: "Explore personal-loan guidance for planned and unexpected expenses.",
};
export default function PersonalLoanPage() {
  return <LoanProductPage product={loanProducts.personal} />;
}

export const metadata = buildApprovedPageMetadata("/loan/personal-loan", originalPageMetadata);
