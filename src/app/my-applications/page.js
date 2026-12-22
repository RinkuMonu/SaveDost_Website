import ExistingServiceContent from "./ExistingServiceContent";
import ServiceInfoPage from "../../../components/payments/ServiceInfoPage";

export const metadata = {
  title: "My Applications | finUnique",
  description:
    "Track your submitted service applications, understand every status stage, and view status history.",
};

export default function Page() {
  return (
    <>
      <ExistingServiceContent />
      <ServiceInfoPage embedded
      title="My Applications"
      description="View and track the status of your service applications in the finUnique app."
      steps={[
        {
          number: "1",
          title: "Open applications",
          text: "Open the QR screen to view your applications in the app.",
        },
        {
          number: "2",
          title: "View status",
          text: "See the current status of each submitted application.",
        },
        {
          number: "3",
          title: "Follow up",
          text: "Take any next steps shown for your applications.",
        },
      ]}
      benefits={[
        {
          title: "Track applications",
          text: "See all your service applications in one place.",
        },
        {
          title: "View status",
          text: "Check whether each application is pending, approved or needs action.",
        },
        {
          title: "Follow up",
          text: "Complete any remaining steps for your applications.",
        },
      ]}
      buttonText="View Applications"
      service="My Applications"
    />
    </>
  );
}
