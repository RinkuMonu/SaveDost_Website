import InsuranceCategoryPage from "../../../../components/insurance/InsuranceCategoryPage";

export const metadata = {
  title: "Credit Life Insurance | finUnique",
  description: "Explore credit-life coverage that helps protect outstanding loan repayment in eligible circumstances, with clear sample information.",
};

export default function Page() {
  return (
    <InsuranceCategoryPage
      slug="credit-life"
      categoryIcon="creditLife"
      subheading="Credit Life Insurance"
      heading="Loan protection for unexpected life events."
      description="Explore credit-life coverage that helps protect outstanding loan repayment in eligible circumstances, with clear sample information."
      guidanceItems={[
        {
          title: "Loan-linked benefit",
          text: "Check which loan and insured event are covered, and how the benefit is applied.",
        },
        {
          title: "Cover amount & term",
          text: "Confirm how the insured amount relates to the loan balance and when the cover ends.",
        },
        {
          title: "Borrower details",
          text: "Review which borrower or co-borrower is insured and whether each person must qualify.",
        },
        {
          title: "Early repayment rules",
          text: "Ask what happens to the cover if the loan is repaid, transferred, or closed early.",
        },
      ]}
      eligibilitySummary="Eligibility may depend on the lender, loan type and term, borrower age, health disclosures, and the insurer's underwriting. Confirm the insured person's name and covered loan in the certificate."
      premiumSummary="The premium and payment method depend on the product and loan agreement. Before accepting, check whether it is paid separately or financed, the total cost, benefit limits, and what happens on early loan closure."
      claimSteps={[
        {
          title: "Contact the lender and insurer",
          text: "Notify the relevant parties promptly and confirm which insured event and loan details they need.",
        },
        {
          title: "Gather loan & event records",
          text: "Collect the policy certificate, current loan statement, claimant identity, and event documents requested.",
        },
        {
          title: "Submit for assessment",
          text: "Complete the required forms. Any benefit applied to the loan or paid to a beneficiary follows the policy terms.",
        },
      ]}
      claimDocuments={[
        "Credit-life certificate of insurance and loan account details",
        "Claimant or nominee identity, address, and contact information",
        "Completed claim form and updated lender outstanding-loan statement",
        "Death certificate or applicable disability / critical-illness records",
        "Medical, hospital, or FIR / post-mortem documents if requested",
      ]}
      planTypes={{
        label: "Credit Life Options",
        heading: "Common loan-linked protection structures",
        subheading:
          "Credit life policies are designed to help shield your family or business from eligible outstanding loan liabilities if an unexpected insured event occurs.",
        items: [
          {
            title: "Home Loan Protection",
            badge: "Long Tenure",
            text: "Helps protect large, long-term housing loans so dependants are less burdened by eligible remaining home-loan balances.",
            highlights: [
              "Matches long repayment schedules",
              "Check cover vs actual amortisation",
              "Review joint co-borrower options",
            ],
          },
          {
            title: "Vehicle & Auto Loan Cover",
            badge: "Asset-Linked",
            text: "Linked to eligible car or commercial vehicle loans to help address remaining EMIs in covered circumstances.",
            highlights: [
              "Distinct from motor damage insurance",
              "Ends or adjusts per loan schedule",
              "Check prepayment cancellation rules",
            ],
          },
          {
            title: "Personal & Business Loan",
            badge: "Unsecured Loans",
            text: "Covers eligible unsecured personal, education, or small-business borrowing during the agreed policy term.",
            highlights: [
              "Protects co-signers and family assets",
              "Verify covered insured events",
              "Confirm single vs regular premium cost",
            ],
          },
          {
            title: "Joint / Co-Borrower Cover",
            badge: "Shared Liability",
            text: "When two borrowers share a loan, check whether both lives are insured (and whether payout covers the full balance or a share).",
            highlights: [
              "Protects dual-income loan repayments",
              "Check first-claim payout rules",
              "Both applicants may need underwriting",
            ],
          },
        ],
      }}
      comparisonTable={{
        heading: "Decreasing cover vs level cover vs pure term plan",
        subheading:
          "Understanding how the benefit behaves over time helps you compare loan-linked protection with standalone term life insurance.",
        columns: ["Decreasing Credit Life", "Level Credit Life", "Standalone Term Plan"],
        rows: [
          {
            feature: "Sum assured over the loan tenure",
            values: [
              "Reduces as loan balance declines",
              "Stays constant for full term",
              "Stays constant for full term",
            ],
          },
          {
            feature: "Linked to a specific loan account",
            values: [true, true, false],
          },
          {
            feature: "Stays active if you refinance or close loan",
            values: [
              "Usually ends / check refund rules",
              "Check policy continuation wording",
              "Yes (independent of loan)",
            ],
          },
          {
            feature: "Who receives approved payout",
            values: [
              "Typically lender first (surplus to nominee if any)",
              "Per assignment / policy terms",
              "Nominee directly",
            ],
          },
          {
            feature: "Best suited for",
            values: [
              "Matching a scheduled reducing loan balance",
              "Keeping fixed protection equal to original loan",
              "Broader family protection beyond one loan",
            ],
          },
        ],
      }}
      inclusionsExclusions={{
        subheading:
          "Credit life protects against specified insured events—not ordinary income loss or unpaid EMIs. Read your certificate wording closely.",
        inclusions: [
          "Eligible death benefit during the active cover period, applied per policy & lender terms",
          "Optional total permanent disability or listed critical illness cover when selected",
          "Joint co-borrower protection if both borrowers are named and accepted on the certificate",
          "Surplus payout to valid nominee/legal heir if approved benefit exceeds remaining loan",
          "Applicable free-look or early-closure surrender/refund options as defined in wording",
        ],
        exclusions: [
          "Ordinary loan default, job loss, or business slowdown (unless separately covered by a rider)",
          "Exclusions during the initial suicide-clause period or rider waiting periods",
          "Claims affected by non-disclosure or misrepresentation of health details",
          "Penal interest, overdue EMI arrears, or amounts above the insured schedule balance",
          "Uninsured co-borrowers not expressly named on the certificate of insurance",
        ],
      }}
      addOns={{
        heading: "Optional covers available with select credit life plans",
        subheading:
          "Depending on the insurer and loan product, borrowers may be offered optional riders beyond basic death protection.",
        items: [
          {
            title: "Critical Illness Cover",
            text: "May help cover eligible loan balance or stated sum assured upon diagnosis of listed major illnesses.",
          },
          {
            title: "Permanent Disability Cover",
            text: "Offers protection if a covered accident or illness results in total and permanent disability.",
          },
          {
            title: "Accidental Death Benefit",
            text: "Provides added protection for covered accidental deaths under the policy schedule terms.",
          },
          {
            title: "Co-Borrower Joint Cover",
            text: "Extends eligibility to a spouse or business partner sharing repayment responsibility on the loan.",
          },
          {
            title: "EMI Moratorium / Balance Review",
            text: "Ask how interest-rate resets, top-up loans, or moratoriums affect the reducing cover schedule.",
          },
          {
            title: "Level Sum Assured Option",
            text: "Keeps the insured cover unchanged throughout the term rather than stepping down with scheduled EMIs.",
          },
        ],
        note: "Rider terms, maximum loan amounts, age limits, and payout sequencing depend strictly on the certificate of insurance and insurer underwriting.",
      }}
      tipsGuide={{
        label: "Borrower Checklist",
        heading: "Smart checks before opting into loan-linked insurance",
        subheading:
          "Taking a few minutes to inspect the certificate prevents confusion around costs, coverage amounts, and early loan closure.",
        leftCard: {
          title: "Five details to confirm upfront",
          text: "Ask the lender or insurer to show these exact points in writing before accepting:",
          rows: [
            { label: "Optional vs lender condition", value: "Confirm clearly" },
            { label: "Premium payment mode", value: "One-time vs regular" },
            { label: "If financed into loan EMI", value: "Check total interest cost" },
            { label: "Cover type", value: "Decreasing vs level" },
            { label: "Early loan closure / transfer", value: "Refund or continue?" },
          ],
          note: "Credit life insurance is generally optional unless specifically stated otherwise under applicable terms—always verify before signing.",
        },
        rightCard: {
          title: "Practical tips for borrowers & families",
          items: [
            {
              title: "Compare against a standalone term plan",
              text: "A standalone term policy stays active even after refinancing or closing your loan and pays your nominee directly.",
            },
            {
              title: "Understand single-premium financing cost",
              text: "Adding a single premium to your loan principal means paying interest on the insurance cost over the entire loan tenure.",
            },
            {
              title: "Keep your certificate outside lender folders",
              text: "Ensure your family knows the policy number, insurer name, covered amount, and claim contact details.",
            },
            {
              title: "Check cover balance on floating-rate loans",
              text: "If interest rates rise and your loan shrinks slower than planned, a fixed reducing schedule may trail your actual outstanding balance.",
            },
            {
              title: "Notify the insurer on early repayment",
              text: "When closing or transferring a loan early, immediately check cancellation, refund, or continuation instructions and deadlines.",
            },
          ],
        },
      }}
      faqItems={[
        [
          "Will credit-life insurance always repay my entire loan?",
          "Not necessarily. The payout follows the insured schedule amount, covered event, exclusions, and policy terms—overdue EMI penalties or floating-rate spikes may leave a gap.",
        ],
        [
          "Is credit-life insurance mandatory when taking a loan?",
          "In most retail lending situations, credit-life insurance is optional and chosen by the borrower for added protection. Confirm all terms clearly before opting in.",
        ],
        [
          "What happens if I repay or transfer (refinance) my loan early?",
          "Cancellation, surrender-value refund, or continuation rules depend on the policy wording and premium type. Contact the insurer promptly when closing or refinancing the loan.",
        ],
        [
          "Who receives the claim benefit?",
          "In loan-linked group or assigned policies, approved benefits are usually applied to the eligible outstanding loan first, with any surplus paid to the nominee or beneficiary per policy terms.",
        ],
        [
          "Is credit-life insurance the same as a standalone term plan?",
          "No. Credit life is linked to a specific loan and often decreases over time, while a standalone term plan offers a fixed cover independent of any lender and pays the nominee directly.",
        ],
        [
          "Are co-borrowers automatically covered?",
          "No. Only the borrower(s) expressly named and accepted on the certificate of insurance are covered. Confirm joint-life details if multiple people share the loan.",
        ],
        [
          "Does credit-life cover job loss or missed EMIs?",
          "Basic credit-life policies cover specified events such as death (and optionally listed critical illness or disability)—not ordinary unemployment or missed payments.",
        ],
        [
          "What documents do nominees need to file a claim?",
          "Typically the insurance certificate, current loan account statement, completed claim form, claimant KYC, and official death/disability/medical records requested by the insurer.",
        ],
      ]}
    />
  );
}
