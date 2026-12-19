import InsuranceCategoryPage from "../../../../components/insurance/InsuranceCategoryPage";

export const metadata = {
  title: "Life Insurance | finUnique",
  description: "Explore life insurance options for financial security, term cover, and protection planning with simple guidance and sample plan details.",
};

export default function Page() {
  return (
    <InsuranceCategoryPage
      slug="life-insurance"
      categoryIcon="life"
      subheading="Life Insurance"
      heading="Long-term protection for your family's future."
      description="Explore life insurance options for financial security, term cover, and protection planning with simple guidance and sample plan details."
      guidanceItems={[
        {
          title: "Benefit & sum assured",
          text: "Understand who receives the benefit, when it may be payable, and any limits or conditions.",
        },
        {
          title: "Policy term",
          text: "Choose a term that fits your protection needs and review when the cover ends.",
        },
        {
          title: "Nominee details",
          text: "Provide accurate nominee information and update it if your circumstances change.",
        },
        {
          title: "Exclusions & riders",
          text: "Read exclusions and check whether optional benefits have separate costs or conditions.",
        },
      ]}
      eligibilitySummary="The insurer may assess age, health, occupation, income, and other application details. Provide complete and accurate disclosures; the insurer determines acceptance and any policy conditions."
      premiumSummary="Premiums may vary with age, benefit amount, term, health disclosures, and optional benefits. Pay by the stated due dates and check the policy for its premium schedule, lapse, and revival rules."
      claimSteps={[
        {
          title: "Notify the insurer",
          text: "The nominee or claimant should contact the insurer promptly and ask for the applicable claim process.",
        },
        {
          title: "Prepare claimant records",
          text: "Gather policy details, the claim form, identity and bank details, and the event documents requested.",
        },
        {
          title: "Submit & respond",
          text: "Submit complete records and respond to verification requests. The insurer assesses the claim against the policy.",
        },
      ]}
      claimDocuments={[
        "Original policy document or e-policy certificate",
        "Claimant / nominee identity, address proof, and cancelled cheque/bank details",
        "Completed claim form and official death certificate, where applicable",
        "Medical, hospital, or post-mortem/FIR records if requested by the insurer",
        "Relationship proof if nominee details require verification",
      ]}
      planTypes={{
        label: "Life Plan Types",
        heading: "Common types of life insurance plans",
        subheading:
          "Different life products serve different goals—pure protection, long-term savings, or market-linked growth. Compare them carefully before choosing.",
        items: [
          {
            title: "Term Life Insurance",
            badge: "Pure Protection",
            text: "Offers a high life cover amount for a fixed term at relatively lower premiums, with no maturity payout under standard plans.",
            highlights: [
              "Straightforward family income protection",
              "Choice of regular, limited, or single pay",
              "Optional riders available on select plans",
            ],
          },
          {
            title: "Endowment / Savings Plans",
            badge: "Protection + Savings",
            text: "Combines life cover with a structured savings element payable on maturity if the insured survives the policy term.",
            highlights: [
              "Suits defined future milestones",
              "Review guaranteed vs non-guaranteed returns",
              "Higher premium per lakh of cover than term",
            ],
          },
          {
            title: "Whole Life Insurance",
            badge: "Extended Term",
            text: "Provides life protection extending up to an advanced age (often 99 or 100 years) subject to policy conditions and premium schedule.",
            highlights: [
              "Long-term estate/legacy planning focus",
              "Check premium-paying duration clearly",
              "Terms vary widely by insurer",
            ],
          },
          {
            title: "ULIPs (Unit Linked Plans)",
            badge: "Market-Linked",
            text: "Combines life insurance cover with investment units linked to equity or debt funds; market risk is borne by the policyholder.",
            highlights: [
              "Returns fluctuate with market performance",
              "Review fund, mortality & policy charges",
              "Lock-in rules typically apply",
            ],
          },
        ],
      }}
      comparisonTable={{
        heading: "Compare life insurance categories",
        subheading:
          "Understand the core trade-off between protection amount, savings/investment features, and flexibility.",
        columns: ["Term Plan", "Endowment / Savings", "ULIP"],
        rows: [
          {
            feature: "Primary goal",
            values: [
              "High family protection",
              "Protection + disciplined savings",
              "Protection + market-linked growth",
            ],
          },
          {
            feature: "Maturity payout on survival",
            values: [
              "Usually no (except ROP variants)",
              "Yes (per policy terms)",
              "Fund value (market-linked)",
            ],
          },
          {
            feature: "Relative cost for high cover",
            values: ["Lower", "Higher", "Moderate to higher"],
          },
          {
            feature: "Market risk borne by policyholder",
            values: [false, false, true],
          },
          {
            feature: "Best suited for",
            values: [
              "Earning members with dependants/loans",
              "Conservative goal-based savers",
              "Long-horizon investors comfortable with risk",
            ],
          },
        ],
      }}
      inclusionsExclusions={{
        subheading:
          "Life policies depend heavily on truthful disclosures at onboarding. Always read the policy schedule, rider clauses, and exclusions.",
        inclusions: [
          "Death benefit payable to valid nominee/beneficiary for covered events during an active policy",
          "Maturity or survival benefits where included in endowment, whole-life, or ULIP products",
          "Accidental death or disability payouts if matching riders are active",
          "Free-look period allowing you to review terms and cancel within the permitted window",
          "Option to update nominee details or assign the policy per insurer procedure",
        ],
        exclusions: [
          "Suicide clause exclusions during the initial period defined in the policy wording",
          "Claims affected by non-disclosure or misrepresentation of health, smoking, or occupation",
          "Lapsed policies where premiums remain unpaid beyond the grace period without revival",
          "Rider-specific exclusions (e.g., hazardous sports, self-inflicted injury, intoxication)",
          "Benefits outside the stated policy term once the cover expires",
        ],
      }}
      addOns={{
        heading: "Optional life insurance riders",
        subheading:
          "Riders attach extra protection to your base life policy at an additional premium—review payout triggers and exclusions closely.",
        items: [
          {
            title: "Accidental Death Benefit",
            text: "Pays an additional sum assured above the base cover if death occurs due to a covered accident.",
          },
          {
            title: "Permanent Disability Rider",
            text: "Supports income needs if a covered accident leads to total and permanent disability, per rider definitions.",
          },
          {
            title: "Critical Illness Rider",
            text: "Provides a lump-sum benefit upon diagnosis of listed major illnesses to help manage treatment and lifestyle shifts.",
          },
          {
            title: "Waiver of Premium Rider",
            text: "Waives future base policy premiums if the life assured suffers a covered disability or critical illness.",
          },
          {
            title: "Income Benefit Option",
            text: "Allows nominees to receive the claim payout in staggered monthly/annual instalments instead of a single lump sum.",
          },
          {
            title: "Terminal Illness Benefit",
            text: "On select term plans, accelerates part or all of the cover upon certified terminal illness diagnosis.",
          },
        ],
        note: "Rider terms, survival periods, maximum cover limits, and availability vary by insurer and product. Confirm exact clauses before opting in.",
      }}
      tipsGuide={{
        label: "Protection Planning Guide",
        heading: "How to review a life policy before committing",
        subheading:
          "Focus on adequate cover, honest disclosures, and long-term affordability—not just the headline illustration.",
        leftCard: {
          title: "Key factors when sizing life cover",
          text: "Review these items together with your financial obligations when choosing a sum assured:",
          rows: [
            { label: "Outstanding loans & liabilities", value: "Home, auto, business" },
            { label: "Household living expenses", value: "Years dependants need support" },
            { label: "Major future goals", value: "Education & family milestones" },
            { label: "Existing liquid savings & cover", value: "Offset from required gap" },
            { label: "Premium affordability", value: "Sustainable for full term" },
          ],
          note: "There is no one-size-fits-all multiple. Consider your dependants' needs, inflation, and existing assets before deciding on cover.",
        },
        rightCard: {
          title: "Practical life insurance habits",
          items: [
            {
              title: "Disclose health, habits & occupation truthfully",
              text: "Accurate answers about medical history, tobacco/alcohol use, and income protect your family from claim disputes years later.",
            },
            {
              title: "Keep nominee details current",
              text: "Update nominees after marriage, childbirth, or family changes—and share the policy number and insurer contacts with them.",
            },
            {
              title: "Understand the grace & revival window",
              text: "Missing renewal dates can lapse cover. Auto-debit/reminders help keep protection active throughout the policy term.",
            },
            {
              title: "Use the free-look review window",
              text: "Read the issued policy document carefully when it arrives and request corrections immediately if any detail looks wrong.",
            },
            {
              title: "Evaluate claim process & rider clarity",
              text: "Look beyond premium price—confirm policy wording, exclusions, rider caps, and how nominees file claims.",
            },
          ],
        },
      }}
      faqItems={[
        [
          "What is the difference between term cover and other life plans?",
          "Term cover focuses on high, affordable life protection for a chosen period without a standard maturity payout. Savings/endowment plans and ULIPs combine protection with structured or market-linked savings benefits.",
        ],
        [
          "Who receives a life insurance benefit?",
          "Payment is made according to the policy, valid nominee or beneficiary details, and the insurer's claim assessment (or applicable assignment if pledged against a loan).",
        ],
        [
          "Can I change my nominee later?",
          "Yes, most life policies allow you to update nominee details through the insurer's service process. Keep the written confirmation alongside your policy document.",
        ],
        [
          "What happens if I stop paying premiums?",
          "If premiums remain unpaid beyond the grace period, a term policy usually lapses and cover stops. Savings/ULIP plans may convert to paid-up or surrender value subject to lock-in and policy rules.",
        ],
        [
          "Do I get money back at the end of a term insurance plan?",
          "Standard term plans pay a benefit only if a covered event occurs during the policy term. Return-of-premium (ROP) variants refund eligible base premiums on survival, generally at a higher cost.",
        ],
        [
          "What is the free-look period?",
          "The free-look period lets you review the issued policy terms after delivery and cancel for an eligible refund (after applicable deductions) if you disagree with the policy conditions.",
        ],
        [
          "Why is disclosing smoking or medical history so important?",
          "Insurers price and underwrite risk based on application disclosures. Concealing relevant facts can affect claim eligibility, especially during the early policy years.",
        ],
        [
          "Should I choose a lump sum or monthly income payout option?",
          "A lump sum suits families clearing large loans or managing investments directly, while staggered monthly income options may help dependants cover regular household expenses.",
        ],
      ]}
    />
  );
}
