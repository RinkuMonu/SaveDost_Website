import ExistingServiceContent from "./ExistingServiceContent";
import ServiceInfoPage from "../../../components/payments/ServiceInfoPage";

export const metadata = {
  title: "PAN Card | finUnique",
  description:
    "Apply for or manage PAN card services through the finUnique app.",
};

export default function Page() {
  return (
    <>
      <ExistingServiceContent />
      <ServiceInfoPage embedded
      title="PAN Card"
      description="Apply for a new PAN card or manage PAN-related services through the finUnique app."
      steps={[
        {
          number: "1",
          title: "Choose a service",
          text: "Select a PAN card service such as a new application or correction.",
        },
        {
          number: "2",
          title: "Enter details",
          text: "Fill in the required personal and document details.",
        },
        {
          number: "3",
          title: "Submit application",
          text: "Submit the application and track its status in the app.",
        },
      ]}
      benefits={[
        {
          title: "PAN services",
          text: "Apply for new PAN cards and related services.",
        },
        {
          title: "Application tracking",
          text: "Follow the status of your PAN application.",
        },
        {
          title: "Document management",
          text: "Keep your PAN-related documents and details organised.",
        },
      ]}
      buttonText="Apply for PAN"
      service="PAN Card"
    />
    </>
  );
}
