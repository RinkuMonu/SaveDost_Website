import InsuranceCategoryPage from "../../../../components/insurance/InsuranceCategoryPage";

export const metadata = {
  title: "Life Insurance | finUnique",
  description: "Explore life insurance options for financial security, term cover, and protection planning with simple guidance and sample plan details.",
};

export default function Page() {
  return (
    <InsuranceCategoryPage
      slug="life-insurance"
      subheading="Life Insurance"
      heading="Long-term protection for your family's future."
      description="Explore life insurance options for financial security, term cover, and protection planning with simple guidance and sample plan details."
      heroImage="/insurance/about.jpg"
    />
  );
}
