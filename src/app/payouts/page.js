import ServiceInfoPage from "../../../components/payments/ServiceInfoPage";

export const metadata = {
  title: "Payouts | finUnique",
  description:
    "Send single or bulk payouts to beneficiaries through the finUnique app.",
};

export default function Page() {
  return (
    <ServiceInfoPage
      title="Payouts"
      description="Send single or bulk payouts to beneficiaries and track their status in the finUnique app."
      steps={[
        {
          number: "1",
          title: "Choose payout type",
          text: "Select a single payout or a bulk payout in the app.",
        },
        {
          number: "2",
          title: "Enter recipient details",
          text: "Provide the beneficiary account and payout amount.",
        },
        {
          number: "3",
          title: "Confirm payout",
          text: "Review and confirm the payout, then keep the UTR reference.",
        },
      ]}
      benefits={[
        {
          title: "Single and bulk payouts",
          text: "Send one-off payouts or process multiple payouts at once.",
        },
        {
          title: "Track payout status",
          text: "Follow the status of each payout in the app.",
        },
        {
          title: "UTR reference",
          text: "Keep the unique transaction reference for every payout.",
        },
      ]}
      buttonText="Send a Payout"
      service="Payouts"
    />
  );
}
