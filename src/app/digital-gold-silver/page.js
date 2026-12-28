import { buildApprovedPageMetadata } from "../../../components/SEO/approvedPageSeo";
import ContactBanner from "../../../components/ContactBanner";
import DigitalGoldSilverOverview, { DigitalBullionFaq } from "../../../components/payments/DigitalGoldSilverOverview";

const originalPageMetadata = {
  title: "Digital Gold & Silver | finUnique",
  description: "Buy, sell, and save in digital gold and silver with finUnique. Explore SIP, delivery, and rewards options.",
};

export default function Page() {
  return (
    <main>
      <DigitalGoldSilverOverview />
      <ContactBanner />
      <DigitalBullionFaq />
    </main>
  );
}

export const metadata = buildApprovedPageMetadata("/digital-gold-silver", originalPageMetadata);
