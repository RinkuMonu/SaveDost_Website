import LoanOverviewPage from "../../../components/LoanOverviewPage";
import LoanOverviewExtendedSections from "../../../components/loan/LoanOverviewExtendedSections";

export const metadata = {
  title: "Loan Overview | Explore Loan Options | finUnique",
  description:
    "Compare personal, instant, home, car, business, and construction equipment loan options with finUnique.",
};

export default function LoanPage() {
  return (
    <>
      <LoanOverviewPage />
      <LoanOverviewExtendedSections />
    </>
  );
}
