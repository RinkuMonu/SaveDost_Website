import InsuranceCategoryPage from "../../../../components/insurance/InsuranceCategoryPage";

export const metadata = {
  title: "Credit Life Insurance | finUnique",
  description: "Explore credit-life coverage that helps protect outstanding loan repayment in eligible circumstances, with clear sample information.",
};

export default function Page() {
  return (
    <InsuranceCategoryPage
      slug="credit-life"
      subheading="Credit Life Insurance"
      heading="Loan protection for unexpected life events."
      description="Explore credit-life coverage that helps protect outstanding loan repayment in eligible circumstances, with clear sample information."
      heroImage="/insurance/about.jpg"
    />
  );
}
