import { buildApprovedPageMetadata } from "../../../../components/SEO/approvedPageSeo";

import InsuranceCategoryPage from "../../../../components/insurance/InsuranceCategoryPage";

const hospicashFaqs = [
  [
    "Can Hospicash be taken along with a regular health policy?",
    "Yes. Hospicash is a fixed-benefit plan that pays a set amount per eligible hospital day, while a health policy usually reimburses actual medical bills. They can complement each other, subject to each policy's claim rules.",
  ],
  [
    "How is the daily Hospicash cash paid?",
    "The insurer pays a fixed cash amount for each eligible hospitalisation day once the claim is approved and day limits are met. The payout is not linked to your actual hospital bill.",
  ],
  [
    "What does the waiting period mean in Hospicash?",
    "It is the time you must wait after buying the policy before certain benefits become payable, such as for specified illnesses or pre-existing conditions. Waiting periods depend on the insurer and plan.",
  ],
  [
    "Does every hospital stay qualify for hospicash?",
    "No. Minimum stay duration, eligible treatment, exclusions, and annual day caps all apply.",
  ],
  [
    "Is ICU stay paid at a higher rate?",
    "Many Hospicash plans offer a higher daily benefit for documented ICU days, subject to a separate ICU day limit and policy definition.",
  ],
  [
    "Are daycare procedures covered under hospicash?",
    "Standard Hospicash focuses on overnight inpatient stays meeting minimum hours. Daycare procedures are usually excluded unless specifically included by your chosen variant.",
  ],
  [
    "Can I buy hospicash without a base health policy?",
    "Standalone Hospicash plans are offered by select insurers, while others sell it as a rider attached to health insurance. Hospicash alone does not cover large hospital bills.",
  ],
  [
    "How can I spend the daily cash payout?",
    "Because it is a fixed benefit paid to you, it can typically be used for incidental costs such as travel, meals, attendant stays, consumables, or lost wages.",
  ],
];

const additionalSections = [
  {
    title: "How does Hospicash insurance work?",
    description:
      "Hospicash provides a fixed cash amount for each eligible day of hospitalisation. The amount is decided when you select the policy and is subject to its terms and conditions.",
    items: [
      {
        title: "Choose your daily cash amount",
        text: "Select the daily benefit offered by the insurer. For example, a plan may provide ₹1,000 or ₹2,000 for each eligible hospitalisation day.",
      },
      {
        title: "Complete the eligible hospital stay",
        text: "The hospital admission must meet the policy's minimum duration, treatment requirements, and other eligibility conditions.",
      },
      {
        title: "Submit your claim",
        text: "After discharge, submit the required hospital records and claim documents to the insurer for assessment.",
      },
      {
        title: "Receive the fixed benefit",
        text: "Once the claim is approved, the insurer pays the eligible fixed cash benefit according to the policy schedule.",
      },
    ],
  },
  {
    title: "Examples of Hospicash benefits",
    description:
      "These simple examples explain how a daily hospital cash benefit may be calculated. Actual payouts depend on the selected policy.",
    items: [
      {
        title: "Example 1: General hospitalisation",
        text: "Suppose your plan provides ₹1,000 per eligible day. If 4 days qualify for payment, the illustrative benefit would be ₹4,000.",
      },
      {
        title: "Example 2: ICU hospitalisation",
        text: "Suppose your plan provides ₹1,000 per day and includes a 2x ICU benefit. Two eligible ICU days could provide ₹2,000 per day, subject to the policy limits.",
      },
      {
        title: "Example 3: Hospitalisation with a day limit",
        text: "If your plan allows a maximum of 30 payable days in a policy year, benefits beyond that limit will not be payable under that year's coverage.",
      },
    ],
  },
  {
    title: "Who can consider Hospicash insurance?",
    description:
      "Hospicash may be useful for people who want additional financial support for incidental expenses during eligible hospital stays.",
    items: [
      {
        title: "Working professionals",
        text: "A fixed cash benefit may help manage daily expenses when hospitalisation interrupts normal work routines.",
      },
      {
        title: "Families with dependants",
        text: "The benefit may help with meals, travel, and other expenses for family members accompanying a patient.",
      },
      {
        title: "Self-employed individuals",
        text: "Additional cash support may help manage routine expenses during a period when work is affected by hospitalisation.",
      },
      {
        title: "People with existing health insurance",
        text: "Hospicash can complement a regular health policy by providing a fixed benefit for eligible hospital stays.",
      },
    ],
  },
  {
    title: "Important points before choosing a plan",
    description:
      "Compare the policy schedule and wording carefully. A higher daily benefit does not automatically mean a better policy.",
    items: [
      {
        title: "Daily benefit and premium",
        text: "Compare the premium with the daily cash amount and select a benefit that suits your budget and requirements.",
      },
      {
        title: "Minimum hospitalisation period",
        text: "Check whether the policy requires 24 or 48 continuous hours of hospitalisation before a benefit becomes payable.",
      },
      {
        title: "Maximum payable days",
        text: "Review the maximum number of payable days per claim and per policy year.",
      },
      {
        title: "Waiting periods and exclusions",
        text: "Read the initial waiting period, specified illness waiting periods, pre-existing disease conditions, and exclusions.",
      },
      {
        title: "ICU and additional benefits",
        text: "Check whether ICU multipliers, recovery benefits, or other additional benefits are included or available at an extra cost.",
      },
      {
        title: "Claim requirements",
        text: "Understand the notification deadline, required hospital records, and claim submission process before purchasing.",
      },
    ],
  },
];

function AdditionalHospicashContent() {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 lg:px-8">
        {additionalSections.map((section, index) => (
          <section key={section.title}>
            <div className="mb-7 max-w-3xl">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-amber-700">
                Hospicash Guide {String(index + 1).padStart(2, "0")}
              </p>

              <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                {section.title}
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-600 sm:text-base">
                {section.description}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {section.items.map((item, itemIndex) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
                >
                  <div className="mb-3 flex items-start gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-50 text-xs font-semibold text-amber-800">
                      {String(itemIndex + 1).padStart(2, "0")}
                    </span>

                    <h3 className="pt-0.5 text-base font-semibold text-slate-900">
                      {item.title}
                    </h3>
                  </div>

                  <p className="pl-10 text-sm leading-7 text-slate-600">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </section>
        ))}

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
          <h2 className="text-base font-semibold text-slate-900">
            Important information
          </h2>
          <p className="mt-2 text-sm leading-7 text-slate-600">
            The examples and information on this page are for general
            educational purposes only. Hospicash benefits, eligibility,
            waiting periods, exclusions, and claim conditions vary by insurer
            and policy. Always read the official policy wording and benefit
            schedule before making a decision.
          </p>
        </div>
      </div>
    </div>
  );
}

const originalPageMetadata = {
  title: "Hospicash Insurance | finUnique",
  description:
    "Explore hospicash plans that provide fixed daily cash benefits during eligible hospital stays, with simple sample plan information.",
};

export default function Page() {
  return (
    <>
      <InsuranceCategoryPage
        heroImage="/insurance/hero-real/hospicash.jpg"
        heroImageAlt="Healthcare professional caring for a hospitalized patient"
        slug="hospicash"
        categoryIcon="hospicash"
        showFaq={false}
        subheading="Hospicash Insurance"
        heading="Daily cash support during hospitalization."
        description="Explore hospicash plans that provide fixed daily cash benefits during eligible hospital stays, with simple sample plan information."
        guidanceItems={[
          {
            title: "Fixed daily benefit",
            text: "Check the amount payable per eligible day and how the insurer counts hospitalisation days.",
          },
          {
            title: "Stay requirements",
            text: "Review minimum admission duration, eligible treatment, and any intensive-care benefit rules.",
          },
          {
            title: "Benefit limits",
            text: "Check the maximum payable days, annual limits, and whether multiple claims are allowed.",
          },
          {
            title: "Waiting periods",
            text: "Read waiting periods, exclusions, and conditions related to pre-existing illnesses.",
          },
        ]}
        eligibilitySummary="Eligibility and payable benefits depend on the insured person's age, the covered hospital stay, minimum-stay rules, and the insurer's assessment. Review exclusions and disclose health details as requested."
        premiumSummary="Premiums depend on the selected daily benefit, policy term, age, and product conditions. Check the payment schedule, due date, and renewal terms; the cash benefit is not a promise to reimburse the full hospital bill."
        claimSteps={[
          {
            title: "Check the policy conditions",
            text: "Confirm the minimum stay, covered admission, notification deadline, and claim process with the insurer.",
          },
          {
            title: "Collect hospital records",
            text: "Keep admission and discharge records that show the dates and reason for the hospital stay.",
          },
          {
            title: "Send the claim",
            text: "Submit the claim form and supporting records requested by the insurer, then retain the reference number.",
          },
        ]}
        claimDocuments={[
          "Policy details, certificate number, and claimant identity",
          "Hospital admission and discharge summaries showing exact dates & times",
          "Treatment records, diagnosis note, and itemised bills if requested",
          "ICU admission note (if claiming an ICU cash multiplier)",
          "Completed claim form and cancelled cheque / bank details",
        ]}
        planTypes={{
          label: "Hospicash Variants",
          heading: "How daily hospital cash plans can be structured",
          subheading:
            "Hospicash plans pay a fixed amount per eligible hospital day to help with everyday incidental expenses alongside—or separate from—your health policy.",
          items: [
            {
              title: "Basic Daily Cash Plan",
              badge: "Fixed Per Day",
              text: "Pays a pre-selected fixed allowance for every qualifying day of inpatient hospitalisation beyond the minimum stay threshold.",
              highlights: [
                "Choice of daily slab (per product)",
                "Flexible use of cash payout",
                "Annual maximum day cap applies",
              ],
            },
            {
              title: "ICU Multiplier Benefit",
              badge: "Higher Daily Rate",
              text: "Many plans offer an enhanced cash amount (such as 2x the regular daily benefit) for eligible days spent in an ICU.",
              highlights: [
                "Applies only to documented ICU days",
                "Separate ICU day limit may apply",
                "Verify exact definition in wording",
              ],
            },
            {
              title: "Surgical / Convalescence",
              badge: "Lump-Sum Option",
              text: "Select plans include a one-time cash allowance for listed surgeries or recovery periods after a longer hospital stay.",
              highlights: [
                "Usually triggered after stated stay days",
                "Subject to listed procedure schedule",
                "Check once-per-year claim limits",
              ],
            },
            {
              title: "Individual or Family Plan",
              badge: "Flexible Scope",
              text: "Cover may be purchased for an individual member, eligible family members, or as an add-on attached to a base health policy.",
              highlights: [
                "Standalone or rider formats exist",
                "Per-member vs per-policy day limits",
                "Age eligibility differs by insurer",
              ],
            },
          ],
        }}
        comparisonTable={{
          heading: "Hospicash vs standard health insurance",
          subheading:
            "Hospicash complements indemnity health insurance—it is designed for non-medical out-of-pocket costs rather than full hospital bills.",
          columns: ["Hospicash Plan", "Standard Health Insurance"],
          rows: [
            {
              feature: "How the payout is calculated",
              values: [
                "Fixed cash amount per eligible day",
                "Actual eligible medical bills up to sum insured",
              ],
            },
            {
              feature: "Covers travel, food, attendant & lost daily income",
              values: [true, false],
            },
            {
              feature: "Pays entire major surgery/hospital bill",
              values: [false, true],
            },
            {
              feature: "Minimum hospital stay threshold (e.g. 24+ hrs)",
              values: [
                "Often strictly applied (some plans 24–48 hrs)",
                "Typically 24 hrs (plus listed daycare)",
              ],
            },
            {
              feature: "Can complement an existing health policy",
              values: [true, "Base cover for medical expenses"],
            },
          ],
        }}
        inclusionsExclusions={{
          subheading:
            "Check minimum-stay rules, maximum payable days per year, and waiting periods before relying on a Hospicash benefit.",
          inclusions: [
            "Fixed daily cash for eligible inpatient admissions meeting minimum hour requirements",
            "Enhanced daily allowance for qualifying ICU stays where included in the plan",
            "Freedom to use the cash payout for travel, meals, attendant stay, or consumables",
            "Eligible payouts independent of actual bill size (subject to policy terms)",
            "Convalescence or surgical lump-sum allowance where offered by the selected variant",
          ],
          exclusions: [
            "Outpatient (OPD) visits or short admissions below the minimum required duration",
            "Claims arising during initial, specified-illness, or pre-existing waiting periods",
            "Hospitalisation days exceeding the per-incident or annual maximum day cap",
            "Cosmetic, dental, wellness, or non-medically necessary admissions",
            "Undisclosed pre-existing conditions or excluded treatments listed in the policy",
          ],
        }}
        addOns={{
          heading: "Extra benefits to look for in Hospicash plans",
          subheading:
            "Optional or built-in enhancements differ by insurer—check which features belong in your specific variant.",
          items: [
            {
              title: "Double ICU Cash",
              text: "Increases the daily cash payout during qualifying ICU admissions to help offset higher family expenses.",
            },
            {
              title: "Recovery / Convalescence Cash",
              text: "Provides a fixed recovery allowance after an eligible extended hospitalisation beyond a stated number of days.",
            },
            {
              title: "Accidental Admission Cover",
              text: "Many plans waive the initial waiting period for hospital stays caused directly by a covered accident.",
            },
            {
              title: "Daycare Cash Benefit",
              text: "Select variants extend a partial or fixed allowance for listed daycare procedures that don't require overnight stays.",
            },
            {
              title: "Ambulance Cash Allowance",
              text: "Offers a modest fixed sum per eligible hospitalisation toward emergency transport costs.",
            },
            {
              title: "Low-Deductible / Day-1 Rules",
              text: "Some plans pay from the first eligible day once the minimum stay is crossed—always verify whether a 1-day deductible applies.",
            },
          ],
          note: "Hospicash benefits are fixed-benefit payouts capped by days and terms—they are not a substitute for comprehensive medical-bill health insurance.",
        }}
        tipsGuide={{
          label: "Hospicash Reading Guide",
          heading: "How to evaluate a daily cash policy",
          subheading:
            "Small rule differences—like 24-hour vs 48-hour minimums or franchise days—change how much a claim pays.",
          leftCard: {
            title: "Rules to verify in the schedule",
            text: "Confirm these five numbers before choosing a Hospicash plan:",
            rows: [
              {
                label: "Daily cash benefit amount",
                value: "Fixed per eligible day",
              },
              {
                label: "Minimum admission threshold",
                value: "Check 24 hrs vs 48 hrs",
              },
              {
                label: "Franchise / deductible days",
                value: "Day 1 paid or skipped?",
              },
              {
                label: "Max days per claim / policy year",
                value: "Review both caps",
              },
              {
                label: "ICU multiplier & max ICU days",
                value: "Confirm wording",
              },
            ],
            note: "Check whether the policy defines a 'day' as each completed 24-hour block or calendar day.",
          },
          rightCard: {
            title: "Practical tips for Hospicash policyholders",
            items: [
              {
                title: "Pair it with a base health policy",
                text: "Use Hospicash to cushion incidental expenses (travel, food, deductibles, lost daily wages) while a regular health policy handles hospital bills.",
              },
              {
                title: "Preserve exact admission & discharge times",
                text: "Ask the hospital to clearly record timestamps on the discharge summary so minimum-stay eligibility is easy to verify.",
              },
              {
                title: "Review waiting periods carefully",
                text: "Just like health plans, Hospicash commonly carries initial, named-illness, and pre-existing disease waiting periods.",
              },
              {
                title: "Confirm how multiple claims work",
                text: "Check the maximum number of eligible days allowed per hospitalisation as well as across the entire policy year.",
              },
              {
                title: "Check overlap rules with existing policies",
                text: "Confirm what documents are required if you submit a Hospicash claim alongside a cashless or reimbursement health claim.",
              },
            ],
          },
        }}
      />

      <AdditionalHospicashContent />

      {/* FAQs - kept at the bottom, just before the global footer */}
      <section className="border-y border-[#dededb] bg-[#f3f9fb] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-5xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#75612f]">Insurance Help Centre</p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-[#102b3f] sm:text-4xl">
            Frequently asked questions
          </h2>

          <div className="mt-8 divide-y divide-[#dededb] border-y border-[#dededb]">
            {hospicashFaqs.slice(0, 7).map(([question, answer]) => (
              <details
                key={question}
                className="group px-1 bg-[#f3f9fb] open:bg-[#f3f9fb]"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-left text-base font-bold text-[#102b3f]">
                  {question}
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#c9b88d] text-lg text-[#75612f] group-open:bg-[#75612f] group-open:text-white">+</span>
                </summary>

                <p className="pb-6 pr-10 text-sm leading-7 text-[#53616b]">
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

export const metadata = buildApprovedPageMetadata("/insurance/hospicash", originalPageMetadata);
