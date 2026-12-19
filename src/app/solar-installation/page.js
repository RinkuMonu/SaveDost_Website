import LeadServicePage from "../../../components/leads/LeadServicePage";

export const metadata = {
  title: "Solar Installation | SaveDost",
  description: "Apply for home rooftop, society, or commercial solar installation online.",
};

export default function SolarInstallationPage() {
  return <LeadServicePage productType="SOLAR" />;
}
