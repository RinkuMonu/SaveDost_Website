import ExistingServiceContent from "./ExistingServiceContent";
import ServiceInfoPage from "../../../components/payments/ServiceInfoPage";

export const metadata = {
  title: "mATM | finUnique",
  description:
    "Micro ATM services for cash and banking through the finUnique app.",
};

export default function Page() {
  return (
    <>
      <ExistingServiceContent />
      <ServiceInfoPage embedded
      title="mATM"
      description="Access micro ATM services for cash withdrawal and basic banking through the finUnique app."
      steps={[
        {
          number: "1",
          title: "Locate a micro ATM",
          text: "Find a nearby micro ATM service point in the app.",
        },
        {
          number: "2",
          title: "Authenticate",
          text: "Complete debit card and PIN authentication at the micro ATM.",
        },
        {
          number: "3",
          title: "Transact",
          text: "Withdraw cash or complete a basic banking transaction.",
        },
      ]}
      benefits={[
        {
          title: "Micro ATM access",
          text: "Use micro ATM service points for banking near you.",
        },
        {
          title: "Cash withdrawal",
          text: "Withdraw cash using supported debit cards.",
        },
        {
          title: "Banking on the go",
          text: "Complete basic banking transactions without visiting a branch.",
        },
      ]}
      buttonText="Find mATM"
      service="mATM"
    />
    </>
  );
}
