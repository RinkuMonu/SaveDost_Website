import { buildApprovedPageMetadata } from "../../../components/SEO/approvedPageSeo";
import GiftCardsPublicOverview from "../../../components/gift-cards/GiftCardsPublicOverview";

const originalPageMetadata = {
  title: "Gift Cards | finUnique",
  description: "Browse, purchase, and manage gift cards and brand vouchers on finUnique.",
};

export default function Page() {
  return <GiftCardsPublicOverview resourceLinks={[]} />;
}

export const metadata = buildApprovedPageMetadata("/gift-cards", originalPageMetadata);
