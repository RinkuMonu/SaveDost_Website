import { buildApprovedPageMetadata } from "../../../../components/SEO/approvedPageSeo";

import InsuranceCategoryPage from "../../../../components/insurance/InsuranceCategoryPage";

const additionalSections = [
  {
    title: "How much life insurance cover may be needed?",
    description:
      "The right life cover depends on your family's financial responsibilities, outstanding liabilities, future goals, and existing financial resources.",
    items: [
      {
        title: "Monthly household expenses",
        text: "Estimate how much your family would need every month to manage regular expenses such as food, rent, utilities, and other essentials.",
      },
      {
        title: "Outstanding loans",
        text: "Consider home loans, personal loans, vehicle loans, and other liabilities that may become a financial responsibility for your family.",
      },
      {
        title: "Future financial goals",
        text: "Include important goals such as children's education, marriage, and other long-term family requirements.",
      },
      {
        title: "Existing savings and insurance",
        text: "Consider your existing life cover, savings, and investments while estimating the additional protection required.",
      },
    ],
  },
  {
    title: "Life insurance planning at different life stages",
    description:
      "Your protection requirements may change as your income, responsibilities, and family circumstances evolve.",
    items: [
      {
        title: "Early career",
        text: "Starting early may provide access to lower premiums, subject to age, health, underwriting, and product conditions.",
      },
      {
        title: "Marriage and family responsibilities",
        text: "As financial responsibilities increase, review your life cover and ensure that your nominee information is accurate.",
      },
      {
        title: "Home loan and major liabilities",
        text: "Consider whether your existing cover is sufficient to protect your family against outstanding loans and other financial commitments.",
      },
      {
        title: "Approaching retirement",
        text: "Review your existing policies, premium obligations, and the financial needs of any dependants who may still rely on your income.",
      },
    ],
  },
  {
    title: "How does a life insurance claim work?",
    description:
      "Understanding the claim process in advance can help nominees and family members know what to do when a claim needs to be submitted.",
    items: [
      {
        title: "Inform the insurance company",
        text: "The nominee or claimant should contact the insurer through its official website, branch, customer support, or claim channel.",
      },
      {
        title: "Collect the required documents",
        text: "Keep the policy details, claim form, death certificate where applicable, claimant identity, and other documents requested by the insurer.",
      },
      {
        title: "Submit the claim application",
        text: "Provide accurate information and submit all required records within the applicable process and timelines.",
      },
      {
        title: "Claim assessment and decision",
        text: "The insurer reviews the submitted information and may request additional documents or verification before communicating its decision.",
      },
    ],
  },
  {
    title: "Common life insurance mistakes to avoid",
    description:
      "A little attention while purchasing and maintaining a policy can help prevent confusion and unnecessary difficulties later.",
    items: [
      {
        title: "Choosing insufficient cover",
        text: "Do not consider only the premium amount. Review your family's future expenses, liabilities, and financial responsibilities.",
      },
      {
        title: "Providing incomplete information",
        text: "Disclose medical history, occupation, smoking habits, income, and other details accurately in the application.",
      },
      {
        title: "Ignoring policy exclusions",
        text: "Read the policy wording carefully and understand exclusions, waiting periods, and specific conditions.",
      },
      {
        title: "Not updating nominee details",
        text: "Review nominee information after major family changes and ensure that the insurer has the correct details.",
      },
      {
        title: "Missing premium due dates",
        text: "Keep track of premium payment dates and understand the grace period, lapse, and revival conditions.",
      },
      {
        title: "Buying unnecessary riders",
        text: "Choose optional benefits according to your actual protection requirements and compare their additional costs.",
      },
    ],
  },
  {
    title: "Life insurance buying checklist",
    description:
      "Before purchasing a policy, review these important points to understand what you are getting and how it supports your family's needs.",
    items: [
      {
        title: "Understand the policy purpose",
        text: "Decide whether you primarily need family protection, savings, long-term benefits, or market-linked investment features.",
      },
      {
        title: "Compare the total premium",
        text: "Check the premium amount, payment frequency, premium-paying term, and long-term affordability.",
      },
      {
        title: "Check policy duration",
        text: "Ensure that the policy term is suitable for your financial responsibilities and the period for which protection is needed.",
      },
      {
        title: "Review benefits and exclusions",
        text: "Understand the death benefit, maturity benefit if applicable, riders, exclusions, and policy conditions.",
      },
      {
        title: "Verify nominee information",
        text: "Provide accurate nominee details and keep your family informed about the policy and insurer contact information.",
      },
      {
        title: "Keep policy documents accessible",
        text: "Store the policy schedule, payment receipts, and insurer contact details in a place your nominee can access when required.",
      },
    ],
  },
];

const lifeInsuranceFaqs = [
  [
    "What is the difference between a term plan and a savings plan?",
    "A term plan focuses on pure life protection for a chosen period, generally with no maturity payout. A savings/endowment plan combines protection with a structured savings element payable on maturity if the insured survives the term. Exact features depend on the policy.",
  ],
  [
    "Who should be the nominee in a life insurance policy?",
    "The nominee is the person who receives the benefit payable under the policy, subject to valid nominee details and insurer claim assessment. Choose someone trustworthy and keep nominee details updated after major life changes.",
  ],
  [
    "Are tax benefits available on life insurance?",
    "Tax benefits, if any, depend on the prevailing tax laws and the specific policy. Consult a tax advisor or refer to the current tax rules for your situation.",
  ],
  [
    "What riders can be added to a term plan?",
    "Optional riders such as accidental death benefit and critical illness cover can be added to a base term plan at an additional premium, subject to insurer terms and eligibility.",
  ],
  [
    "What is the premium payment term?",
    "The premium payment term is the period over which you pay premiums. Options may include regular pay throughout the policy term, limited pay for a shorter period, or single pay as a one-time payment.",
  ],
  [
    "What happens if I stop paying premiums?",
    "If premiums remain unpaid beyond the grace period, a term policy usually lapses and cover stops. Savings or ULIP plans may convert to paid-up or surrender value, subject to lock-in and policy rules.",
  ],
  [
    "Do I get money back at the end of a standard term plan?",
    "Standard term plans pay a benefit only if a covered event occurs during the policy term. Return-of-premium variants may refund eligible base premiums on survival, generally at a higher cost.",
  ],
  [
    "What is the free-look period?",
    "The free-look period lets you review the issued policy terms after delivery and cancel for an eligible refund (after applicable deductions) if you disagree with the policy conditions.",
  ],
];

function AdditionalLifeInsuranceContent() {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 lg:px-8">
        {additionalSections.map((section, index) => (
          <section key={section.title}>
            <div className="mb-7 max-w-3xl">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-amber-700">
                Life Insurance Guide {String(index + 1).padStart(2, "0")}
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
            This content is for general educational purposes only. Life
            insurance benefits, eligibility, premiums, exclusions, and claim
            conditions vary by insurer and product. Review the official policy
            wording, benefit schedule, and applicable terms before purchasing
            a policy.
          </p>
        </div>
      </div>
    </div>
  );
}

const originalPageMetadata = {
  title: "Life Insurance | finUnique",
  description:
    "Explore life insurance options for financial security, term cover, and protection planning with simple guidance and sample plan details.",
};

export default function Page() {
  return (
    <>
      <InsuranceCategoryPage
        heroImage="/insurance/hero-real/life-insurance.jpg"
        heroImageAlt="Family spending time together"
        slug="life-insurance"
        categoryIcon="life"
        subheading="Life Insurance"
        heading="Long-term protection for your family's future."
        description="Explore life insurance options for financial security, term cover, and protection planning with simple guidance and sample plan details."
        showFaq={false}
        guidanceItems={[
          {
            title: "Term plan as pure protection",
            text: "A term plan provides high life cover for a fixed term at relatively lower premiums, with no maturity payout under standard plans.",
          },
          {
            title: "Death benefit & nominee",
            text: "The death benefit is payable to the valid nominee or beneficiary for covered events during an active policy, subject to insurer assessment.",
          },
          {
            title: "Riders: accidental death & critical illness",
            text: "Optional riders such as accidental death and critical illness attach extra protection to the base policy at an additional premium.",
          },
          {
            title: "Premium payment term",
            text: "Choose how long you pay premiums—regular, limited, or single pay—based on affordability and the policy term.",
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
              {
                label: "Outstanding loans & liabilities",
                value: "Home, auto, business",
              },
              {
                label: "Household living expenses",
                value: "Years dependants need support",
              },
              {
                label: "Major future goals",
                value: "Education & family milestones",
              },
              {
                label: "Existing liquid savings & cover",
                value: "Offset from required gap",
              },
              {
                label: "Premium affordability",
                value: "Sustainable for full term",
              },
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
      />

      <AdditionalLifeInsuranceContent />

      {/* FAQs at the very bottom, immediately before the global footer */}
      <section className="border-y border-[#dededb] bg-[#f3f9fb] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-5xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#75612f]">Insurance Help Centre</p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-[#102b3f] sm:text-4xl">
            Frequently asked questions
          </h2>

          <div className="mt-8 divide-y divide-[#dededb] border-y border-[#dededb]">
            {lifeInsuranceFaqs.slice(0, 7).map(([question, answer]) => (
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

export const metadata = buildApprovedPageMetadata("/insurance/life-insurance", originalPageMetadata);
