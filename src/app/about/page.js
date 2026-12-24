import { buildApprovedPageMetadata } from "../../../components/SEO/approvedPageSeo";
import AboutUsPage from "../../../components/About/AboutUsPage";

const originalPageMetadata = {
  title: "About finUnique | Simple, Secure Digital Payments",
  description:
    "Learn how finUnique makes everyday payments, recharges, utility bills and supported financial services simpler and more accessible.",
};

export default function AboutPage() {
  return <AboutUsPage />;
}

export const metadata = buildApprovedPageMetadata("/about", originalPageMetadata);
