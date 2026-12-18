import InsuranceCategoryPage from "../../../../components/insurance/InsuranceCategoryPage";

export const metadata = {
  title: "Health Insurance | finUnique",
  description: "Explore health insurance options for hospitalization, medical expenses, and family protection with clear guidance and sample plan details.",
};

export default function Page() {
  return (
    <InsuranceCategoryPage
      slug="health-insurance"
      subheading="Health Insurance"
      heading="Health cover that supports you when it matters."
      description="Explore health insurance options for hospitalization, medical expenses, and family protection with clear guidance and sample plan details."
      heroImage="/insurance/about.jpg"
    />
  );
}
