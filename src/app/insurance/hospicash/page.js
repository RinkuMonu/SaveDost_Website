import InsuranceCategoryPage from "../../../../components/insurance/InsuranceCategoryPage";

export const metadata = {
  title: "Hospicash Insurance | SaveDost",
  description: "Explore hospicash plans that provide fixed daily cash benefits during eligible hospital stays, with simple dummy plan information.",
};

export default function Page() {
  return (
    <InsuranceCategoryPage
      slug="hospicash"
      subheading="Hospicash Insurance"
      heading="Daily cash support during hospitalization."
      description="Explore hospicash plans that provide fixed daily cash benefits during eligible hospital stays, with simple dummy plan information."
      heroImage="/insurance/about.jpg"
    />
  );
}
