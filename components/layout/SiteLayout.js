"use client";

import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import SupportChatbot from "./SupportChatbot";
import GlobalScrollReveal from "./GlobalScrollReveal";
import GiftCardTrigger from "./GiftCardTrigger";

export default function SiteLayout({ children }) {
  return (
    <>
      <SiteHeader />
      <GlobalScrollReveal>{children}</GlobalScrollReveal>
      <GiftCardTrigger />
      <SupportChatbot />
      <SiteFooter />
    </>
  );
}
