"use client";

import { usePathname } from "next/navigation";
import FAQ from "../Bike Insurance/FAQ";

const pagesWithExistingFaq = [
  "/",
  "/aeps",
  "/bbps",
  "/blog",
  "/booking",
  "/charge-back-policy",
  "/contact",
  "/credit-card",
  "/digi-kendra",
  "/digital-gold-silver",
  "/dmt",
  "/fastag",
  "/financial-payments",
  "/gift-cards",
  "/identity-kyc",
  "/instant-loan",
  "/insurance",
  "/kyc-policy",
  "/loan-emi",
  "/matm",
  "/pan-card",
  "/privacy-policy",
  "/recharge",
  "/refer-earn",
  "/refund-policy",
  "/solar-installation",
  "/team",
  "/terms-of-use",
  "/wifi",
  "/service-payment/bill-payments",
];

const faqTemplates = {
  payments: [
    (topic) => [`What can I use ${topic} for?`, `Review the supported ${topic} options and follow the steps on this page to complete an eligible request.`],
    (topic) => [`Which details should I check before using ${topic}?`, `Confirm the provider, account or customer details, and amount shown for ${topic} before continuing.`],
    (topic) => [`How can I check the status of a ${topic} request?`, `Use the relevant transaction history and reference number to follow up on ${topic}.`],
    (topic) => [`What should I do if a ${topic} transaction is pending?`, `Check the final status before retrying. If it remains unresolved, contact support with the transaction reference.`],
    (topic) => [`What record should I keep for ${topic}?`, `Save the receipt or transaction reference shown after completion so you can identify the ${topic} request later.`],
    (topic) => [`Where can I get help with ${topic}?`, `Contact support with the date, amount, and reference. Never share passwords, OTPs, or PINs.`],
  ],
  loans: [
    (topic) => [`What does ${topic} help me estimate or apply for?`, `Review this page to understand the loan or repayment information available for ${topic}.`],
    (topic) => [`What information should I prepare for ${topic}?`, `Have accurate identity, income, contact, and requested loan details ready; the lender will confirm required documents.`],
    (topic) => [`How do I check whether I qualify for ${topic}?`, `Eligibility depends on lender criteria and verified information. Review the requirements and wait for the lender's decision.`],
    (topic) => [`How can I understand repayments for ${topic}?`, `Review the repayment amount, tenure, interest, charges, and lender terms before accepting an offer.`],
    (topic) => [`How do I follow up on a ${topic} request?`, `Use the reference or application details provided during submission and contact the lender or support team for an update.`],
    (topic) => [`Where can I get help with ${topic}?`, `Contact finUnique support for page guidance or the lender for a credit decision. Never share OTPs or banking PINs.`],
  ],
  insurance: [
    (topic) => [`What does ${topic} cover?`, `Coverage depends on the selected policy. Review the insurer's wording, benefits, limits, and exclusions for ${topic}.`],
    (topic) => [`What information is needed to explore ${topic}?`, `The insurer may request accurate personal, vehicle, health, or policy details depending on ${topic}.`],
    (topic) => [`How is the ${topic} premium determined?`, `The insurer calculates the premium using product details and underwriting rules; review the final quote before purchase.`],
    (topic) => [`How can I check the terms of ${topic}?`, `Read the policy schedule and wording, including exclusions, limits, waiting periods, and renewal conditions.`],
    (topic) => [`How do I ask about a ${topic} claim?`, `Follow the insurer's claim instructions and keep the policy number and supporting records available.`],
    (topic) => [`Where can I get help with ${topic}?`, `Contact the insurer for coverage or claim decisions, and finUnique support for website or application assistance.`],
  ],
  investment: [
    (topic) => [`What does ${topic} let me explore?`, `Review the available product information, pricing method, and transaction conditions for ${topic} before deciding.`],
    (topic) => [`How is the price for ${topic} shown?`, `The displayed price may follow the applicable provider rate and charges. Review the final amount before confirming a request.`],
    (topic) => [`What should I check before a ${topic} transaction?`, `Confirm the product, quantity, total amount, and applicable provider terms before proceeding.`],
    (topic) => [`How can I review a ${topic} transaction?`, `Keep the transaction reference and check your account history for the latest available status.`],
    (topic) => [`Can the value of ${topic} change?`, `Product values may change with market rates and provider terms; review current information before making a decision.`],
    (topic) => [`Where can I get help with ${topic}?`, `Contact finUnique support for website assistance and the relevant provider for product-specific terms.`],
  ],
  pan: [
    (topic) => [`Which PAN service does ${topic} provide?`, `Review the instructions here to identify the PAN application, correction, reprint, or document request covered by ${topic}.`],
    (topic) => [`Which documents are needed for ${topic}?`, `Use the checklist shown for ${topic}; requirements depend on the applicant and request type.`],
    (topic) => [`How should I enter details for ${topic}?`, `Enter applicant details exactly as shown on supporting documents and verify them before submitting the request.`],
    (topic) => [`How can I track a ${topic} request?`, `Keep the acknowledgement or application reference and use the relevant service-provider status option to follow up.`],
    (topic) => [`Can I correct information after starting ${topic}?`, `Check the provider's instructions before submission; changes after processing may require a separate request.`],
    (topic) => [`Where can I get help with ${topic}?`, `Contact support with the application reference and the issue. Do not send OTPs or account credentials.`],
  ],
  travel: [
    (topic) => [`What can I arrange through ${topic}?`, `Review the available providers and options on this page before selecting a ${topic} service.`],
    (topic) => [`What details should I have ready for ${topic}?`, `Prepare the relevant travel dates, locations, and traveller or booking details before continuing.`],
    (topic) => [`How do I confirm a ${topic} booking?`, `Check the final itinerary or booking confirmation and save its reference before you travel.`],
    (topic) => [`Can I change or cancel ${topic}?`, `Changes and cancellations depend on the provider's fare and booking rules. Review those terms before confirming.`],
    (topic) => [`What should I do if a ${topic} payment is pending?`, `Check the booking and payment status before retrying, then contact support with the transaction reference if needed.`],
    (topic) => [`Where can I get help with ${topic}?`, `Contact the relevant provider for booking rules and finUnique support for assistance using the website.`],
  ],
  account: [
    (topic) => [`What can I manage on ${topic}?`, `Use the options shown on this page to review or manage the account details and services available to you.`],
    (topic) => [`What information is needed for ${topic}?`, `Provide only the accurate details requested on the page and complete any required identity checks.`],
    (topic) => [`How do I keep my ${topic} account secure?`, `Use a strong private password and never share OTPs, passwords, UPI PINs, or recovery codes.`],
    (topic) => [`What if I cannot access ${topic}?`, `Check your sign-in details and use the available recovery or verification steps; contact support if needed.`],
    (topic) => [`How can I update details in ${topic}?`, `Use the account settings provided for the requested change. Some updates may require identity verification.`],
    (topic) => [`Where can I get help with ${topic}?`, `Contact finUnique support with your registered contact details, but do not send authentication codes or passwords.`],
  ],
  articles: [
    (topic) => [`What information does this ${topic} article cover?`, `The article provides practical guidance about the topic described in its title.`],
    (topic) => [`How can I find related ${topic} guidance?`, `Use the blog categories and search options to find other articles related to ${topic}.`],
    (topic) => [`Are ${topic} articles a substitute for provider terms?`, `No. Articles are general information; confirm current rules with the relevant bank, provider, or service.`],
    (topic) => [`How current is the information in ${topic}?`, `Check the article's publication or update date and verify time-sensitive details with the provider.`],
    (topic) => [`What should I do if I find an issue in ${topic}?`, `Contact finUnique with the article title and the information you believe needs review.`],
    (topic) => [`Where can I ask a question about ${topic}?`, `Use the Contact page for site assistance. For account or transaction help, include the related reference.`],
  ],
  business: [
    (topic) => [`How can a business use ${topic}?`, `Review the services, features, and onboarding steps on this page to see how ${topic} may fit your business needs.`],
    (topic) => [`What information is needed to start ${topic}?`, `Have accurate business, owner, and contact details ready; applicable verification requirements are confirmed during onboarding.`],
    (topic) => [`Who can request ${topic}?`, `Availability depends on business eligibility, provider coverage, and the requirements shown for ${topic}.`],
    (topic) => [`How can I review activity for ${topic}?`, `Use the provided account or transaction references to review available status and settlement information.`],
    (topic) => [`What should I do if a ${topic} request is delayed?`, `Check the request status and contact support with the business and application reference.`],
    (topic) => [`Where can I get help with ${topic}?`, `Contact finUnique support for onboarding or platform assistance and keep authentication codes private.`],
  ],
  calculator: [
    (topic) => [`What can I estimate with ${topic}?`, `Enter the requested values to review the estimate shown for ${topic}.`],
    (topic) => [`Which values should I enter in ${topic}?`, `Use accurate figures for the period and categories requested, and check the page guidance before calculating.`],
    (topic) => [`Can I change inputs in ${topic}?`, `Yes. Update the values and calculate again to compare estimates using the assumptions shown on the page.`],
    (topic) => [`Are results from ${topic} guaranteed?`, `No. The result is an estimate based on entered values and does not replace an official assessment or provider decision.`],
    (topic) => [`What should I do if an estimate from ${topic} seems wrong?`, `Review each input and the assumptions used, then seek qualified help if you need advice for a specific case.`],
    (topic) => [`Where can I get help with ${topic}?`, `Contact finUnique support for page assistance; consult the relevant qualified professional for case-specific advice.`],
  ],
  policy: [
    (topic) => [`What does the ${topic} explain?`, `Review the full ${topic} for the terms, responsibilities, and procedures that apply to the relevant finUnique service.`],
    (topic) => [`When should I refer to the ${topic}?`, `Check the ${topic} before using a related service or when you need to understand its applicable rules.`],
    (topic) => [`What should I do if I have a question about the ${topic}?`, `Contact finUnique support with the section or issue you are asking about.`],
    (topic) => [`Can the ${topic} change?`, `The published ${topic} may be updated. Review the latest version and its stated effective or updated date.`],
    (topic) => [`Does the ${topic} replace provider terms?`, `No. Bank, payment-network, insurer, and service-provider terms may also apply to their respective services.`],
    (topic) => [`Where can I get help about the ${topic}?`, `Use the Contact page for assistance and include only the information needed to explain your question.`],
  ],
  general: [
    (topic) => [`What can I find on ${topic}?`, `This page explains the ${topic} information and options available through finUnique.`],
    (topic) => [`Who is ${topic} intended for?`, `Review the requirements and availability described on this page to see whether ${topic} fits your needs.`],
    (topic) => [`What should I review before using ${topic}?`, `Check the instructions, eligibility details, required information, and any provider terms shown for ${topic}.`],
    (topic) => [`How do I get started with ${topic}?`, `Follow the steps on this page and verify the information you enter before continuing.`],
    (topic) => [`How can I check updates about ${topic}?`, `Use the relevant account or request reference shown on the page to follow the latest available status.`],
    (topic) => [`Where can I get help with ${topic}?`, `Contact finUnique support with the relevant page or request details. Never share passwords or OTPs.`],
  ],
};

function getPageTopic(pathname) {
  const names = {
    aeps: "AEPS",
    bbps: "BBPS",
    dmt: "DMT",
    emi: "EMI",
    fastag: "FASTag",
    kyc: "KYC",
    matm: "mATM",
    ott: "OTT",
    pan: "PAN",
    solar: "Solar",
    upi: "UPI",
    wifi: "Wi-Fi",
  };
  const segments = pathname
    .split("/")
    .filter(Boolean)
    .filter((segment) => !/^[0-9a-f]{16,}$/i.test(segment));
  if (!segments.length) return "the finUnique home page";
  return segments
    .map((segment) =>
      segment
        .split("-")
        .map((word) => names[word.toLowerCase()] || word[0].toUpperCase() + word.slice(1))
        .join(" ")
    )
    .join(" ");
}

function getFaqCategory(pathname) {
  if (pathname.startsWith("/digital-gold-silver")) return "investment";
  if (/\/(loan|instant-loan|loan-emi|credit-card|free-credit-score)/.test(pathname)) return "loans";
  if (pathname.startsWith("/insurance")) return "insurance";
  if (pathname.startsWith("/pan-card")) return "pan";
  if (pathname.startsWith("/blog/")) return "articles";
  if (/\/(booking|travel|bus|train|courier)/.test(pathname)) return "travel";
  if (pathname.startsWith("/income-calc")) return "calculator";
  if (/\/(merchant|payout-link)/.test(pathname)) return "business";
  if (/\/(login|signup|account|profile|dashboard|notifications|my-applications|identity|kyc)/.test(pathname)) return "account";
  if (/\/(policy|grievance|regulatory)/.test(pathname)) return "policy";
  if (/\/(payment|recharge|bill|bbps|fastag|wallet|payout|collections|money-transfer|send-money|dmt|aeps|matm)/.test(pathname)) return "payments";
  return "general";
}

function buildPageFaqs(pathname) {
  const templates = faqTemplates[getFaqCategory(pathname)];
  const topic = getPageTopic(pathname);
  return templates.map((createFaq) => {
    const [question, answer] = createFaq(topic);
    return { question, answer };
  });
}

const pageFaqs = {
  "/about": {
    subheading: "Answers about finUnique, its services, and how the platform helps customers.",
    faqs: [
      { question: "What is finUnique?", answer: "finUnique is a digital platform offering access to payments, recharges, financial services, insurance, bookings, and selected partner solutions." },
      { question: "Who can use finUnique services?", answer: "Individuals and businesses can explore eligible finUnique services based on the requirements and availability shown for each product." },
      { question: "Are finUnique services available in every location?", answer: "Availability may depend on operator, service provider, partner coverage, and applicable local requirements." },
      { question: "How are customer transactions protected?", answer: "Transactions use authenticated and protected payment flows. Customers should never share passwords, OTPs, or confidential account details." },
      { question: "Does finUnique provide customer support?", answer: "Yes. Support is available for account, payment, recharge, and eligible service-related questions through the contact channels listed on the website." },
      { question: "Where can I find more information about a specific service?", answer: "Open the relevant service page to review its features, eligibility, process, required details, and frequently asked questions." },
    ],
  },
  "/charge-back-policy": {
    title: "Chargeback Policy FAQs",
    subheading: "Answers about chargeback eligibility, dispute handling, timelines, and support.",
    faqs: [
      { question: "What should I do if I see an unknown transaction in my account?", answer: "Contact your bank or payment provider immediately and report the transaction. You should also email finUnique at support@finuniques.in so that we can review the related account and transaction details." },
      { question: "Is a chargeback the same as a refund?", answer: "No. A refund is generally initiated by the merchant or service provider, while a chargeback is a formal dispute raised through a bank or payment network." },
      { question: "Can I raise a chargeback if my recharge was unsuccessful?", answer: "Yes, if the payment was deducted but the recharge was not completed, you can report the issue. Our team will check the transaction status and guide you through the applicable refund or dispute process." },
      { question: "How long does a chargeback take?", answer: "There is no fixed timeline for every dispute. It depends on the payment method, bank, payment network and any additional verification required." },
      { question: "Can a successful transaction be disputed?", answer: "You can raise a genuine dispute if you believe something was incorrect or unauthorised. However, a successfully completed and correctly authorised transaction may not qualify for a chargeback." },
      { question: "Whom should I contact for chargeback assistance?", answer: "You can email support@finuniques.in or call 0141-4511098. For unauthorised bank or card transactions, you should also contact your issuing bank immediately." },
      { question: "What happens if my chargeback request is rejected?", answer: "If the concerned bank or payment network does not accept the dispute, the chargeback may be declined. You can ask the concerned bank for the reason and explore any further complaint or appeal process available under applicable rules and law." },
    ],
  },
  "/refund-policy": {
    title: "Refund Policy FAQs",
    subheading: "Answers about payment reversals, refunds, and refund status.",
    faqs: [
      { question: "I made a payment, but the transaction failed. Will I get my money back?", answer: "If the payment was deducted but the transaction was unsuccessful, the amount will be handled according to the applicable bank and payment partner refund process. If it is not returned within the expected timeframe, contact our support team." },
      { question: "What should I do if money is deducted but my recharge is not completed?", answer: "First, check the recharge status in your finUnique account. If it is still pending, allow time for confirmation from the telecom operator. If the recharge is confirmed as failed, contact us with your transaction ID." },
      { question: "Can I get a refund for a successful mobile recharge?", answer: "Generally, successful recharges cannot be cancelled or refunded once they have been credited to the correct mobile number." },
      { question: "What happens if I accidentally make the same payment twice?", answer: "Contact our support team and share both transaction reference numbers. We will check the records and, if a duplicate payment is confirmed, arrange the applicable refund process." },
      { question: "Where will my refund be credited?", answer: "Refunds are generally returned through the original payment method or the applicable payment channel, depending on the transaction and service provider's process." },
      { question: "Whom should I contact if my refund is delayed?", answer: "You can email support@finuniques.in or call 0141-4511098. Please provide your original transaction ID so our team can check the refund status." },
      { question: "Can I cancel a bill payment after it has been completed?", answer: "A successfully processed bill payment is generally not reversible. However, if there has been a duplicate payment or a payment-related error, you can raise a complaint for review." },
    ],
  },
  "/kyc-policy": {
    title: "KYC Policy FAQs",
    subheading: "Answers about KYC requirements, documents, verification, and account access.",
    faqs: [
      { question: "Why does finUnique ask for KYC documents?", answer: "KYC helps us verify customer and retailer identities, prevent misuse of financial services and meet the requirements applicable to our payment and financial activities." },
      { question: "Is KYC required for every finUnique service?", answer: "Not necessarily. The requirements depend on the service you want to use. Some facilities may require only basic registration, while financial and payment-related services may require additional verification." },
      { question: "Which documents can I use for KYC?", answer: "Depending on the service, you may be asked for PAN, permitted Aadhaar-based verification, address information, bank details or business documents." },
      { question: "Why was my KYC application rejected?", answer: "A request may be rejected if documents are unclear, details do not match or the submitted information cannot be verified. You can contact our support team to understand what needs to be corrected." },
      { question: "Does finUnique store my fingerprint?", answer: "No. For applicable Aadhaar-based services, biometric information is used through authorised verification partners. finUnique does not store your fingerprint or biometric information." },
      { question: "Can I update my KYC details after registration?", answer: "Yes. If your personal, address or business information changes, contact our support team or use the available account update facility." },
      { question: "How long does KYC verification take?", answer: "The time varies depending on the documents submitted, the type of verification and the response from the authorised verification partner." },
    ],
  },
  "/privacy-policy": {
    title: "Privacy Policy FAQs",
    subheading: "Answers about personal information, privacy choices, and data handling.",
    faqs: [
      { question: "Does finUnique sell my personal data?", answer: "No. We do not sell customer information. Certain details may be shared with banks, payment partners, service providers and other organisations when needed to complete a transaction or provide a service." },
      { question: "Can I delete my finUnique account?", answer: "Yes. If you no longer wish to use finUnique, you can send an account closure request to support@finuniques.in. Please note that some financial, transaction and KYC records may have to be retained even after account closure." },
      { question: "Does finUnique store my fingerprint?", answer: "No. For AePS and other applicable identity checks, your fingerprint is used for verification through authorised partners. finUnique does not store your fingerprint or biometric information." },
      { question: "How can I ask about the personal information linked to my account?", answer: "Contact support@finuniques.in from your registered details and describe your request. The team may need to verify your identity before responding." },
      { question: "How is information shared to complete a transaction?", answer: "Information needed to process a request may be shared with the relevant bank, payment partner, service provider, or authorised verification partner." },
      { question: "How can I contact finUnique about privacy?", answer: "Email support@finuniques.in with your privacy question. Do not include passwords, OTPs, UPI PINs, or other authentication credentials." },
    ],
  },
  "/terms-of-use": {
    title: "Terms of Use FAQs",
    subheading: "Answers about account use, transactions, and the finUnique Terms of Use.",
    faqs: [
      { question: "Do I need an account to use finUnique?", answer: "Some services may be available without registration, while others require you to create an account and complete verification. The requirements depend on the service you want to use." },
      { question: "Can I cancel a transaction after making a payment?", answer: "It depends on the transaction status and the service provider's rules. Once a recharge or bill payment has been successfully processed, cancellation may not be possible." },
      { question: "What should I do if money is deducted but the transaction is pending?", answer: "Keep your transaction reference number and contact our support team. We can help check the status with the concerned payment partner or service provider." },
      { question: "Can I use my finUnique account for someone else's transactions?", answer: "You should only initiate transactions that you are authorised to make, using valid payment methods and information provided with the necessary permission." },
      { question: "What happens if I violate the Terms of Use?", answer: "Depending on the nature of the violation, we may restrict certain features, suspend your account or close it. Serious cases may also be reported to the appropriate authorities." },
      { question: "Can service availability or requirements change?", answer: "Supported services, providers, and requirements may change. Review the current details shown on the relevant page before starting a transaction." },
    ],
  },
};

export default function PageFAQ() {
  const pathname = usePathname() || "/";
  const serviceFaqSlugs = [
    "bank-transfer",
    "broadband",
    "cable",
    "cashpoint",
    "cylinder",
    "dth",
    "digital-gold",
    "digital-silver",
    "electricity",
    "fastag",
    "mobile",
    "ott",
    "piped-gas",
    "prepaid-meter",
    "upi-autopay",
    "upi-qr",
    "water",
  ];
  const serviceSlug = pathname.slice("/service-payment/".length);
  const hasExistingFaq =
    pagesWithExistingFaq.includes(pathname) ||
    pathname.startsWith("/insurance/") ||
    (pathname.startsWith("/service-payment/") &&
      pathname !== "/service-payment/bill-history" &&
      pathname !== "/service-payment/recharge-history" &&
      serviceFaqSlugs.includes(serviceSlug));

  if (hasExistingFaq) return null;

  const configured = pageFaqs[pathname];
  return (
    <FAQ
      faqs={configured?.faqs || buildPageFaqs(pathname)}
      subheading={configured?.subheading || `Answers about ${getPageTopic(pathname)}.`}
      title={configured?.title}
    />
  );
}
