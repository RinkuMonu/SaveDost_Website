import { buildApprovedPageMetadata } from "../../../../components/SEO/approvedPageSeo";

import InsuranceCategoryPage from "../../../../components/insurance/InsuranceCategoryPage";

const originalPageMetadata = {
  title: "Credit Life Insurance | finUnique",
  description:
    "Understand credit life insurance, loan protection, premiums, policy benefits, exclusions and important considerations before choosing coverage.",
};

const SectionHeading = ({ eyebrow, title, description }) => (
  <div className="mx-auto mb-10 max-w-3xl text-center">
    <span className="mb-3 inline-flex rounded-full border border-[#d9e8ec] bg-[#e3f3f6] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#026381]">
      {eyebrow}
    </span>
    <h2 className="text-2xl font-bold tracking-tight text-[#0C3D4C] sm:text-3xl lg:text-4xl">
      {title}
    </h2>
    <p className="mt-4 text-sm leading-7 text-[#53616b] sm:text-base">
      {description}
    </p>
  </div>
);

const InfoCard = ({ number, title, description, points }) => (
  <div className="h-full rounded-2xl border border-[#d9e8ec] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#84d5eb] hover:shadow-md">
    {number && (
      <span className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#e3f3f6] text-sm font-semibold text-[#026381]">
        {number}
      </span>
    )}
    <h3 className="text-lg font-semibold text-[#0C3D4C]">{title}</h3>
    <p className="mt-3 text-sm leading-7 text-[#53616b]">{description}</p>
    {points?.length > 0 && (
      <ul className="mt-4 space-y-2">
        {points.map((point) => (
          <li key={point} className="flex gap-2 text-sm leading-6 text-[#53616b]">
            <span className="text-[#0289ad]">✓</span>
            <span>{point}</span>
          </li>
        ))}
      </ul>
    )}
  </div>
);

const journey = [
  {
    title: "Before taking a loan",
    text: "Understand whether loan-linked protection is being offered, whether it is optional, and what alternatives are available.",
  },
  {
    title: "At loan approval",
    text: "Review the policy certificate, insured person's details, sum assured, premium and coverage period.",
  },
  {
    title: "During EMI repayment",
    text: "Keep your policy documents and loan statements updated. Check whether the insured amount follows the loan balance.",
  },
  {
    title: "When loan terms change",
    text: "Ask the insurer how a top-up, tenure extension, interest-rate change or balance transfer affects your cover.",
  },
  {
    title: "At loan closure",
    text: "Confirm whether the cover ends, continues independently or provides any eligible refund under the policy terms.",
  },
];

const borrowerTypes = [
  {
    title: "Home loan borrowers",
    description:
      "Long-term home loans can remain active for many years. Understand how the cover amount changes alongside the scheduled loan balance.",
    points: ["Review long-term coverage", "Check joint borrower protection"],
  },
  {
    title: "Vehicle loan borrowers",
    description:
      "Vehicle loans have their own repayment schedules. Check how the insurance cover relates to the outstanding vehicle loan.",
    points: ["Understand loan-linked cover", "Check early repayment conditions"],
  },
  {
    title: "Personal loan borrowers",
    description:
      "For unsecured loans, understand which insured events are covered and whether the policy protects the full eligible balance.",
    points: ["Review benefit limits", "Understand exclusions"],
  },
  {
    title: "Business loan borrowers",
    description:
      "Business borrowing may involve co-borrowers or guarantors. Confirm whose life is insured and how the benefit is applied.",
    points: ["Check insured persons", "Review business loan conditions"],
  },
];

const premiumFactors = [
  {
    title: "Loan amount",
    text: "The amount of borrowing and the insured benefit structure can influence the premium.",
  },
  {
    title: "Policy duration",
    text: "The selected cover term and loan repayment period may affect the cost.",
  },
  {
    title: "Borrower profile",
    text: "Age, health disclosures and underwriting requirements can influence eligibility and pricing.",
  },
  {
    title: "Cover structure",
    text: "Decreasing cover and level cover may have different premium structures.",
  },
  {
    title: "Payment method",
    text: "Single-premium and regular-premium arrangements may have different payment implications.",
  },
  {
    title: "Optional benefits",
    text: "Selected disability, critical illness or other optional riders may add to the premium.",
  },
];

const insuranceComparisons = [
  {
    name: "Credit Life Insurance",
    purpose: "Designed around an eligible loan liability.",
    benefit: "Benefit is applied according to policy and lender arrangements.",
  },
  {
    name: "Standalone Term Insurance",
    purpose: "Provides life cover independent of a specific loan.",
    benefit: "Approved benefit is generally payable to the nominee or beneficiary under policy terms.",
  },
  {
    name: "Personal Accident Insurance",
    purpose: "Provides benefits for specified accidental events.",
    benefit: "Coverage depends on the accident definitions and selected benefits.",
  },
  {
    name: "Critical Illness Insurance",
    purpose: "Covers specified illnesses when policy conditions are met.",
    benefit: "Benefit depends on the listed illness, diagnosis requirements and policy wording.",
  },
];

const mistakes = [
  {
    title: "Assuming it is compulsory",
    text: "Do not assume that insurance must be purchased with every loan. Ask for written clarification about whether it is optional.",
  },
  {
    title: "Ignoring the total premium",
    text: "Look beyond the initial premium. If it is added to the loan, consider the interest payable on that additional amount.",
  },
  {
    title: "Not understanding reducing cover",
    text: "A decreasing sum assured may not always match the actual outstanding loan balance.",
  },
  {
    title: "Forgetting co-borrower details",
    text: "A co-borrower is not automatically insured. Check the names listed on the certificate.",
  },
  {
    title: "Not reading exclusions",
    text: "Understand waiting periods, exclusions and disclosure requirements before accepting the policy.",
  },
  {
    title: "Ignoring early closure rules",
    text: "Ask what happens to the policy and any eligible refund if you repay or transfer the loan early.",
  },
];

const myths = [
  {
    myth: "Credit life insurance is compulsory with every loan.",
    fact: "Insurance requirements depend on the applicable loan and policy arrangements. Do not assume it is compulsory.",
  },
  {
    myth: "Every credit life policy repays the entire loan.",
    fact: "The approved benefit depends on the insured amount, covered event, outstanding balance and policy conditions.",
  },
  {
    myth: "Every co-borrower is automatically protected.",
    fact: "Only the person or persons expressly insured under the policy certificate are covered.",
  },
  {
    myth: "Credit life and term insurance are identical.",
    fact: "Credit life is generally linked to a loan, while standalone term insurance is independent of a specific loan.",
  },
  {
    myth: "The cover always continues after loan closure.",
    fact: "Continuation, cancellation and refund arrangements depend on the policy wording.",
  },
];

const familyChecklist = [
  "Keep the policy certificate and loan account details in an accessible place.",
  "Make sure the nominee or family knows the insurer's name and policy number.",
  "Keep premium receipts and relevant loan statements.",
  "Update contact and nomination details where permitted.",
  "Know how to contact the lender and insurer in case of a claim.",
  "Share information about any applicable claim reporting requirements.",
];

const additionalFaqs = [
  [
    "Can I have credit life insurance and a separate term policy?",
    "Yes, a person may hold different insurance policies subject to their eligibility and policy terms. Each policy has its own benefits, exclusions and claim requirements.",
  ],
  [
    "Does a loan top-up automatically increase my insurance cover?",
    "Not necessarily. A top-up may require a policy amendment or additional coverage. Confirm the arrangement with the insurer.",
  ],
  [
    "What happens if my loan EMI or tenure changes?",
    "The effect depends on the policy's insured amount schedule and terms. Ask the insurer whether the cover needs to be reviewed.",
  ],
  [
    "Can I change my nominee?",
    "Nomination changes are subject to applicable rules and the insurer's prescribed process. Contact the insurer for the correct procedure.",
  ],
  [
    "Will my family receive the full loan amount as a payout?",
    "Not necessarily. In loan-linked arrangements, an approved benefit may first be applied to the eligible outstanding loan. Any surplus is handled according to the policy terms.",
  ],
  [
    "Can I purchase credit life insurance after taking a loan?",
    "Availability depends on the lender, insurer, product and eligibility rules. Check directly with the relevant provider.",
  ],
];

const creditLifeFaqs = [
  [
    "How is credit life insurance different from term insurance?",
    "Credit life is linked to a specific loan and often decreases as the loan balance reduces, while a standalone term plan offers a fixed cover independent of any lender and pays the nominee directly.",
  ],
  [
    "Is credit life insurance needed when taking a loan?",
    "It is generally optional unless stated otherwise under applicable terms. Whether you need it depends on your loan size, repayment ability, and whether your family would be burdened by the outstanding balance.",
  ],
  [
    "How is the premium added to a credit life policy?",
    "The premium may be paid separately or added to the loan principal, depending on the lender and product. If financed into the loan, you may also pay interest on that additional amount over the tenure.",
  ],
  [
    "Will credit-life insurance always repay my entire loan?",
    "Not necessarily. The payout follows the insured schedule amount, covered event, exclusions, and policy terms—overdue EMI penalties or floating-rate spikes may leave a gap.",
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
    "Are co-borrowers automatically covered?",
    "No. Only the borrower(s) expressly named and accepted on the certificate of insurance are covered. Confirm joint-life details if multiple people share the loan.",
  ],
  [
    "Does credit-life cover job loss or missed EMIs?",
    "Basic credit-life policies cover specified events such as death (and optionally listed critical illness or disability)—not ordinary unemployment or missed payments.",
  ],
];

export default function Page() {
  return (
    <>
      <InsuranceCategoryPage
        heroImage="/insurance/hero-real/credit-life.jpg"
        heroImageAlt="Financial advisor and client reviewing documents"
        slug="credit-life"
        categoryIcon="creditLife"
        showFaq={false}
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
          columns: [
            "Decreasing Credit Life",
            "Level Credit Life",
            "Standalone Term Plan",
          ],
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
      />

      {/* Real-life examples */}
      <section className="bg-[#f4f8fa] px-4 py-16 sm:px-6 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Practical examples"
            title="How credit life protection can work"
            description="Explore hypothetical situations to understand how loan-linked coverage may help when an eligible insured event occurs."
          />
          <div className="grid gap-6 md:grid-cols-3">
            <InfoCard
              number="01"
              title="A home loan example"
              description="A borrower takes a long-term home loan and selects an eligible decreasing credit life policy. During the policy term, a covered event occurs."
              points={[
                "The insurer reviews the claim.",
                "The approved benefit is assessed against policy terms.",
                "The eligible loan liability may be settled as specified in the policy.",
              ]}
            />
            <InfoCard
              number="02"
              title="A vehicle loan example"
              description="A person finances a vehicle and opts for loan-linked protection. The policy covers specified events during the agreed period."
              points={[
                "The covered loan is identified.",
                "The lender's outstanding balance is verified.",
                "The approved benefit follows the policy arrangement.",
              ]}
            />
            <InfoCard
              number="03"
              title="A joint loan example"
              description="Two people take a loan together. They need to confirm whether one or both borrowers are named as insured persons."
              points={[
                "Check each insured person's details.",
                "Understand first-claim or joint-life rules.",
                "Review how the benefit is applied.",
              ]}
            />
          </div>
          <p className="mt-6 rounded-xl border border-[#d9e8ec] bg-white p-4 text-sm leading-7 text-[#53616b]">
            <strong className="text-[#0C3D4C]">Note:</strong> These are illustrative
            examples only. They do not represent an actual policy, claim approval,
            payout promise or insurance quotation. Actual outcomes depend on the
            policy certificate and insurer assessment.
          </p>
        </div>
      </section>

      {/* Borrower types */}
      <section className="bg-white px-4 py-16 sm:px-6 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Know your loan type"
            title="Different borrowers, different protection needs"
            description="Credit life arrangements can vary depending on the type of loan. Understand the details that matter for your borrowing situation."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {borrowerTypes.map((item, index) => (
              <InfoCard
                key={item.title}
                number={String(index + 1).padStart(2, "0")}
                {...item}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Loan journey */}
      <section className="bg-[#f4f8fa] px-4 py-16 sm:px-6 lg:py-20">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            eyebrow="Your loan journey"
            title="Understand protection at every loan stage"
            description="A credit life policy may need attention when your loan changes. Here are the key moments to review."
          />
          <div className="space-y-4">
            {journey.map((item, index) => (
              <div
                key={item.title}
                className="flex gap-5 rounded-xl border border-[#d9e8ec] bg-white p-5 transition hover:border-[#84d5eb] hover:bg-[#f5fafb] sm:p-6"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#e3f3f6] text-sm font-semibold text-[#026381]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-semibold text-[#0C3D4C]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#53616b]">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Premium guide */}
      <section className="bg-[#f4f8fa] px-4 py-16 sm:px-6 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Understand the cost"
            title="What can affect your credit life premium?"
            description="There is no single premium for every borrower. Several factors may influence the amount quoted by the insurer."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {premiumFactors.map((item, index) => (
              <InfoCard
                key={item.title}
                number={String(index + 1).padStart(2, "0")}
                title={item.title}
                description={item.text}
              />
            ))}
          </div>

          <div className="mt-8 grid gap-6 rounded-2xl border border-[#d9e8ec] bg-white p-6 sm:grid-cols-2 sm:p-8">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#0289ad]">
                Cost illustration
              </span>
              <h3 className="mt-3 text-2xl font-bold text-[#0C3D4C]">
                Look beyond the first premium amount
              </h3>
              <p className="mt-3 text-sm leading-7 text-[#53616b]">
                If a one-time insurance premium is added to your loan principal,
                you may also pay interest on that additional borrowing. Compare
                the total cost before accepting.
              </p>
            </div>
            <div className="rounded-xl border border-[#d9e8ec] bg-[#f5fafb] p-5">
              <p className="text-sm text-[#53616b]">Illustrative example</p>
              {[
                ["Loan amount", "₹10,00,000"],
                ["Hypothetical premium", "₹20,000"],
                ["Amount if financed", "₹10,20,000"],
              ].map(([label, value], index) => (
                <div
                  key={label}
                  className={`flex items-center justify-between gap-3 py-3 ${index !== 2 ? "border-b border-[#d9e8ec]" : ""
                    }`}
                >
                  <span className="text-sm text-[#53616b]">{label}</span>
                  <strong
                    className={index === 2 ? "text-[#026381]" : "text-[#0C3D4C]"}
                  >
                    {value}
                  </strong>
                </div>
              ))}
              <p className="mt-3 text-xs leading-6 text-[#53616b]">
                Sample figures only. This is not an actual insurer quote or EMI
                calculation. Applicable taxes and loan interest are not included.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Insurance comparison */}
      <section className="bg-white px-4 py-16 sm:px-6 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Know the difference"
            title="Credit life and other insurance options"
            description="Different insurance products are designed for different purposes. Understand what each one generally aims to cover."
          />
          <div className="grid gap-5 md:grid-cols-2">
            {insuranceComparisons.map((item, index) => (
              <div
                key={item.name}
                className="rounded-2xl border border-[#d9e8ec] bg-white p-6 transition hover:border-[#84d5eb] hover:shadow-sm"
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-[#0289ad]">
                  Option {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-[#0C3D4C]">
                  {item.name}
                </h3>
                <div className="mt-4 space-y-4">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#53616b]">
                      Main purpose
                    </span>
                    <p className="mt-1 text-sm leading-6 text-[#53616b]">
                      {item.purpose}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#53616b]">
                      How benefits work
                    </span>
                    <p className="mt-1 text-sm leading-6 text-[#53616b]">
                      {item.benefit}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-xs leading-6 text-[#53616b]">
            This is a general educational comparison, not a substitute for
            reading the individual policy documents.
          </p>
        </div>
      </section>

      {/* Family awareness */}
      <section className="bg-[#f4f8fa] px-4 py-16 sm:px-6 lg:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2">
          <div>
            <span className="inline-flex rounded-full border border-[#d9e8ec] bg-[#e3f3f6] px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#026381]">
              Family awareness
            </span>
            <h2 className="mt-4 text-2xl font-bold tracking-tight text-[#0C3D4C] sm:text-3xl">
              Make sure your family knows about the policy
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#53616b] sm:text-base">
              Insurance information is useful only when the right people know
              where to find it. Keep important policy and loan details organised
              and accessible to your nominee or family.
            </p>
            <div className="mt-6 rounded-2xl border border-[#d9e8ec] bg-white p-6">
              <h3 className="font-semibold text-[#0C3D4C]">
                Important details to share
              </h3>
              <ul className="mt-4 space-y-3">
                {familyChecklist.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm leading-6 text-[#53616b]"
                  >
                    <span className="text-[#0289ad]">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="rounded-2xl border border-[#d9e8ec] bg-white p-7 shadow-sm sm:p-9">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#e3f3f6] text-xl text-[#026381]">
              <span aria-hidden="true">i</span>
            </div>
            <h3 className="mt-5 text-2xl font-bold text-[#0C3D4C]">
              A little preparation can make a difference
            </h3>
            <p className="mt-4 text-sm leading-7 text-[#53616b]">
              Your family should know which insurer to contact, where the
              certificate is stored and which loan account is covered. Clear
              information can help them understand the next steps when they
              need to contact the insurer.
            </p>
            <div className="mt-7 border-t border-[#d9e8ec] pt-6">
              <p className="text-sm font-semibold text-[#0C3D4C]">
                Keep these three details handy
              </p>
              <div className="mt-4 grid grid-cols-3 gap-3">
                {["Policy certificate", "Loan details", "Insurer contact"].map(
                  (item) => (
                    <div
                      key={item}
                      className="rounded-xl bg-[#f4f8fa] p-3 text-center text-xs font-medium leading-5 text-[#53616b]"
                    >
                      {item}
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Common mistakes */}
      <section className="bg-white px-4 py-16 sm:px-6 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Stay informed"
            title="Common mistakes borrowers should avoid"
            description="Before accepting loan-linked protection, take time to understand the policy and the cost. These are some common points worth checking."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {mistakes.map((item, index) => (
              <InfoCard
                key={item.title}
                number={String(index + 1).padStart(2, "0")}
                title={item.title}
                description={item.text}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Myths and facts */}
      <section className="bg-[#f4f8fa] px-4 py-16 sm:px-6 lg:py-20">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            eyebrow="Clear the confusion"
            title="Credit life insurance: Myths vs facts"
            description="Understand some common misconceptions before making a decision about loan-linked insurance."
          />
          <div className="space-y-4">
            {myths.map((item, index) => (
              <div
                key={item.myth}
                className="rounded-2xl border border-[#d9e8ec] bg-white p-5 sm:p-6"
              >
                <div className="grid gap-5 sm:grid-cols-2 sm:gap-8">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#0289ad]">
                      Myth {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="mt-2 font-semibold leading-7 text-[#0C3D4C]">
                      {item.myth}
                    </p>
                  </div>
                  <div className="sm:border-l sm:border-[#d9e8ec] sm:pl-7">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#026381]">
                      Fact
                    </span>
                    <p className="mt-2 text-sm leading-7 text-[#53616b]">
                      {item.fact}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional FAQs
      <section className="bg-white px-4 py-16 sm:px-6 lg:py-20">
        <div className="mx-auto max-w-4xl">
          <SectionHeading
            eyebrow="More things to know"
            title="Additional questions about credit life"
            description="A few more practical questions that borrowers may have when reviewing loan-linked insurance."
          />
          <div className="space-y-3">
            {additionalFaqs.map(([question, answer]) => (
              <details
                key={question}
                className="group rounded-xl border border-slate-200 bg-white p-5 transition hover:border-amber-300"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-900">
                  <span>{question}</span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-800 transition group-open:rotate-180">
                    ↓
                  </span>
                </summary>
                <p className="mt-4 border-t border-slate-100 pt-4 text-sm leading-7 text-slate-600">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
      */}

      {/* Educational note */}
      <section className="bg-white px-4 pb-16 sm:px-6 lg:pb-20">
        <div className="mx-auto max-w-7xl rounded-2xl border border-[#d9e8ec] bg-[#f5fafb] p-6 sm:p-8">
          <h2 className="text-xl font-bold text-[#0C3D4C]">
            Understand first. Decide with confidence.
          </h2>
          <p className="mt-3 text-sm leading-7 text-[#53616b]">
            Credit life insurance is a financial protection product. Review
            the policy certificate, premium, exclusions, insured events and
            loan conditions carefully. For actual coverage details, always
            refer to the insurer and lender.
          </p>
        </div>
      </section>

      {/* Main FAQs - last section before global footer */}
      <section className="border-y border-[#d9e8ec] bg-[#f4f8fa] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-5xl rounded-[24px] border border-[#d9e8ec] bg-white p-5 shadow-[0_8px_22px_rgba(12,61,76,0.05)] sm:p-8">
          <h2 className="text-2xl font-extrabold text-[#0C3D4C]">
            Frequently asked questions
          </h2>

          <div className="mt-5 grid gap-3">
            {creditLifeFaqs.map(([question, answer]) => (
              <details
                key={question}
                className="group rounded-xl border border-[#d9e8ec] bg-white px-4 py-3 transition hover:border-[#84d5eb] hover:bg-[#f5fafb] open:border-[#84d5eb] open:bg-[#f5fafb]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-[#0C3D4C] transition hover:text-[#026381]">
                  <span>{question}</span>
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#84d5eb] bg-[#e3f3f6] text-lg leading-none text-[#026381] transition group-open:rotate-45 group-open:border-[#026381] group-open:bg-[#026381] group-open:text-white">
                    +
                  </span>
                </summary>
                <p className="mt-3 border-t border-[#d9e8ec] pt-3 text-sm leading-6 text-[#53616b]">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export const metadata = buildApprovedPageMetadata("/insurance/credit-life", originalPageMetadata);
