"use client";

import SiteHeader from "./SiteHeader";
import SiteFooter from "./SiteFooter";
import SupportChatbot from "./SupportChatbot";
import GlobalScrollReveal from "./GlobalScrollReveal";
import GiftCardTrigger from "./GiftCardTrigger";
import FormValidationProvider from "../forms/FormValidationProvider";
import PageFAQ from "./PageFAQ";

export default function SiteLayout({ children }) {
  return (
    <>
      <SiteHeader />
      <FormValidationProvider>
        <GlobalScrollReveal>{children}</GlobalScrollReveal>
      </FormValidationProvider>
      <GiftCardTrigger />
      <SupportChatbot />
      <PageFAQ />
      <SiteFooter />
    </>
  );
}
