import InsuranceCategoryPage from "../../../../components/insurance/InsuranceCategoryPage";

export const metadata = {
  title: "Hospicash Insurance | finUnique",
  description: "Explore hospicash plans that provide fixed daily cash benefits during eligible hospital stays, with simple sample plan information.",
};

export default function Page() {
  return (
    <InsuranceCategoryPage
      slug="hospicash"
      subheading="Hospicash Insurance"
      heading="Daily cash support during hospitalization."
      description="Explore hospicash plans that provide fixed daily cash benefits during eligible hospital stays, with simple sample plan information."
      heroImage="/insurance/about.jpg"
    />
  );
}
