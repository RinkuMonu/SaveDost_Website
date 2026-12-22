import ExistingServiceContent from "./ExistingServiceContent";
import ServiceInfoPage from "../../../components/payments/ServiceInfoPage";

export const metadata = {
  title: "Financial Payments | finUnique",
  description:
    "Explore supported financial payment categories including loan EMI, credit-card bills, insurance premiums, NPS contributions, recurring deposits and rent.",
};

export default function Page() {
  return (
    <>
      <ExistingServiceContent />
      <ServiceInfoPage embedded
      title="Financial Payments"
      description="Review supported payment categories such as loan EMI, credit-card bills, insurance premiums and recurring deposits, then continue in the finUnique app."
      steps={[
        {
          number: "1",
          title: "Choose a category",
          text: "Select the financial payment you need, such as a loan EMI or credit-card bill.",
        },
        {
          number: "2",
          title: "Review details",
          text: "Open the QR screen to view the details in the finUnique app before continuing.",
        },
        {
          number: "3",
          title: "Confirm and pay",
          text: "Confirm the payment in the app and keep your transaction reference.",
        },
      ]}
      benefits={[
        {
          title: "Guided flow",
          text: "Each category shows the details needed to identify and process the payment.",
        },
        {
          title: "Review before paying",
          text: "Check the customer name, amount and bill information in the app first.",
        },
        {
          title: "Clear payment record",
          text: "Keep the confirmation and transaction reference shown after a successful payment.",
        },
      ]}
      buttonText="Get Started"
      service="Financial Payments"
    />
    </>
  );
}
