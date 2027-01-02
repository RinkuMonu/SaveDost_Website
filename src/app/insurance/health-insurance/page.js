import { buildApprovedPageMetadata } from "../../../../components/SEO/approvedPageSeo";

import InsuranceCategoryPage from "../../../../components/insurance/InsuranceCategoryPage";

const healthInsuranceFaqs = [
  [
    "How much health insurance sum insured should I choose?",
    "The right sum insured depends on your family size, age, local hospital costs, medical history, and affordability. Review room-rent limits, co-payments, and sub-limits before deciding. Exact benefits depend on the policy terms and the insurer's assessment.",
  ],
  [
    "What is a waiting period in health insurance?",
    "A waiting period is the time you must wait after buying the policy before certain coverages become payable, such as for pre-existing diseases, specified illnesses, or maternity. Waiting periods differ by insurer and plan.",
  ],
  [
    "How do cashless health insurance claims work?",
    "At an eligible network hospital, the hospital coordinates with the insurer or TPA for pre-authorisation. Approved expenses are settled directly between the insurer and the hospital, subject to policy conditions and sub-limits.",
  ],
  [
    "What does portability mean in health insurance?",
    "Portability lets you switch from one insurer to another while carrying forward eligible waiting-period credits earned under a continuous retail policy, up to the existing sum insured, subject to insurer underwriting and timelines.",
  ],
  [
    "What is hospitalisation cover?",
    "Hospitalisation cover pays for eligible in-patient treatment, including room rent, ICU, nursing, and doctor fees, up to plan limits. Coverage depends on the selected plan and policy wording.",
  ],
  [
    "Are day-care procedures covered?",
    "Many health plans cover eligible day-care procedures that do not require 24-hour hospital admission. The list of covered procedures and any sub-limits vary by insurer and plan.",
  ],
  [
    "What is the difference between individual and family floater cover?",
    "An individual plan reserves a separate sum insured for one person. A family floater shares one sum insured across eligible family members under a single policy. Exact terms depend on the policy.",
  ],
  [
    "Do pre and post-hospitalisation expenses count toward a claim?",
    "Some plans cover eligible medical expenses for a stated period before and after an eligible hospital admission, such as consultations, diagnostics, and medicines. Check the policy wording for the applicable window and limits.",
  ],
];

const additionalSections = [
  {
    title: "How much health insurance cover may be needed?",
    description:
      "The right health insurance coverage depends on your family size, age, medical history, location, hospital preferences, and financial situation.",
    items: [
      {
        title: "Consider hospital costs in your city",
        text: "Medical expenses can vary significantly between cities and hospitals. Compare room charges, consultation fees, surgery costs, and other treatment expenses.",
      },
      {
        title: "Review your family size",
        text: "If you are choosing a family floater, consider the number of members covered and the possibility of more than one person needing treatment in the same year.",
      },
      {
        title: "Account for existing medical conditions",
        text: "Review the medical history of every insured member and check how pre-existing conditions, waiting periods, and exclusions apply.",
      },
      {
        title: "Consider additional protection",
        text: "A super top-up policy may provide additional coverage above a selected deductible when used alongside an existing health policy.",
      },
    ],
  },
  {
    title: "Cashless vs reimbursement health insurance claims",
    description:
      "Health insurance claims are generally handled through cashless treatment at eligible network hospitals or reimbursement after the insured pays the hospital expenses.",
    items: [
      {
        title: "Cashless treatment",
        text: "At an eligible network hospital, the hospital coordinates with the insurer or TPA for pre-authorisation. Approved expenses are settled directly, subject to policy conditions.",
      },
      {
        title: "Reimbursement treatment",
        text: "You pay the hospital bill first and submit the required documents to the insurer for assessment and reimbursement of eligible expenses.",
      },
      {
        title: "Pre-authorisation",
        text: "For planned admissions, contact the insurer in advance. In emergencies, follow the insurer's notification requirements as soon as reasonably possible.",
      },
      {
        title: "Claim deductions",
        text: "Co-payments, deductibles, room-rent limits, non-medical expenses, and exclusions may reduce the amount payable under a policy.",
      },
    ],
  },
  {
    title: "Health insurance for different family needs",
    description:
      "Different members of a family may have different healthcare requirements. Choose coverage after reviewing their age, health conditions, and financial responsibilities.",
    items: [
      {
        title: "Young individuals",
        text: "An individual health policy can provide independent hospitalisation coverage and help maintain policy continuity as healthcare needs change.",
      },
      {
        title: "Newly married couples",
        text: "A family floater may be worth comparing for two eligible members. Review the shared sum insured and future family coverage options.",
      },
      {
        title: "Families with children",
        text: "Check newborn eligibility, vaccination benefits if offered, daycare coverage, and any applicable waiting periods.",
      },
      {
        title: "Senior citizens",
        text: "Pay particular attention to co-payments, room-rent restrictions, pre-existing disease waiting periods, and disease-specific limits.",
      },
    ],
  },
  {
    title: "Common health insurance mistakes to avoid",
    description:
      "Understanding policy conditions before purchasing can help reduce unexpected expenses and claim-related confusion.",
    items: [
      {
        title: "Choosing a policy only because it is cheap",
        text: "Compare the sum insured, coverage limits, exclusions, hospital network, and out-of-pocket expenses instead of focusing only on premium.",
      },
      {
        title: "Ignoring room-rent limits",
        text: "A room-rent restriction may result in proportionate deductions on other eligible hospital expenses, depending on policy terms.",
      },
      {
        title: "Not disclosing medical history",
        text: "Provide complete information about existing diseases, previous treatment, medication, and medical history during the application.",
      },
      {
        title: "Depending entirely on employer insurance",
        text: "Employer group cover may change or end when employment changes. Consider whether you need an independent personal policy.",
      },
      {
        title: "Ignoring waiting periods",
        text: "Check initial, specified disease, and pre-existing disease waiting periods before relying on a policy for planned treatment.",
      },
      {
        title: "Missing renewal dates",
        text: "Renew on time and understand the grace period to maintain policy continuity and applicable benefits.",
      },
    ],
  },
  {
    title: "Health insurance buying checklist",
    description:
      "Use this checklist to compare important policy features before making a purchase decision.",
    items: [
      {
        title: "Sum insured",
        text: "Choose coverage after considering family size, local hospital costs, and potential medical expenses.",
      },
      {
        title: "Network hospitals",
        text: "Check whether hospitals you may prefer are included in the insurer's current cashless network.",
      },
      {
        title: "Room-rent and ICU limits",
        text: "Understand room category restrictions, ICU limits, and their effect on claim settlement.",
      },
      {
        title: "Waiting periods",
        text: "Review initial, specified illness, and pre-existing disease waiting periods for all insured members.",
      },
      {
        title: "Co-payment and deductible",
        text: "Check the amount you may need to pay yourself before or during an eligible claim.",
      },
      {
        title: "Renewal and portability",
        text: "Understand lifetime renewability where offered, renewal conditions, and portability rules.",
      },
      {
        title: "Premium and policy benefits",
        text: "Compare total premiums, sub-limits, restoration benefits, add-ons, and long-term affordability.",
      },
      {
        title: "Claim process",
        text: "Read the claim notification requirements, document list, and insurer support process.",
      },
    ],
  },
];

function AdditionalHealthInsuranceContent() {
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl space-y-14 px-4 py-12 sm:px-6 lg:px-8">
        {additionalSections.map((section, index) => (
          <section key={section.title}>
            <div className="mb-7 max-w-3xl">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-amber-700">
                Health Insurance Guide {String(index + 1).padStart(2, "0")}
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
            This content is for general educational purposes only. Health
            insurance coverage, premiums, waiting periods, exclusions,
            network hospitals, and claim conditions vary by insurer and
            product. Always review the official policy wording and benefit
            schedule before purchasing a policy.
          </p>
        </div>
      </div>
    </div>
  );
}

const originalPageMetadata = {
  title: "Health Insurance | finUnique",
  description:
    "Explore health insurance options for hospitalization, medical expenses, and family protection with clear guidance and sample plan details.",
};

export default function Page() {
  return (
    <>
      <InsuranceCategoryPage
        heroImage="/insurance/hero-real/health-insurance.jpg"
        heroImageAlt="Doctor consulting a patient"
        slug="health-insurance"
        categoryIcon="health"
        subheading="Health Insurance"
        heading="Health cover that supports you when it matters."
        description="Explore health insurance options for hospitalization, medical expenses, and family protection with clear guidance and sample plan details."
        showFaq={false}
        guidanceItems={[
          {
            title: "Hospitalisation & day-care cover",
            text: "Covers eligible in-patient hospitalisation and day-care procedures that do not require 24-hour admission, up to plan limits.",
          },
          {
            title: "Cashless network hospitals",
            text: "Check whether preferred hospitals are in the insurer's cashless network for direct settlement, subject to pre-authorisation and policy terms.",
          },
          {
            title: "Pre & post-hospital care",
            text: "Some plans include related medical expenses for a stated period around an eligible admission, subject to plan limits.",
          },
          {
            title: "Room rent limit & waiting period",
            text: "Understand room-category caps and initial, specified-condition, and pre-existing disease waiting periods before relying on a policy.",
          },
          {
            title: "Individual vs family floater",
            text: "Choose between a separate sum insured per member or one shared sum insured for eligible family members under a single policy.",
          },
        ]}
        eligibilitySummary="Insurer rules may consider each member's age, medical history, location, and the answers in the application. Disclose existing conditions and treatment accurately; acceptance and terms are decided by the insurer."
        premiumSummary="Premiums can depend on age, location, selected sum insured, family members, health disclosures, deductibles, and add-ons. Check renewal dates and continuity conditions in the policy."
        claimSteps={[
          {
            title: "Contact the insurer",
            text: "For planned admission, check the pre-authorisation process. In an emergency, notify the insurer as soon as reasonably possible.",
          },
          {
            title: "Keep hospital records",
            text: "Collect the admission and discharge summaries, prescriptions, investigation reports, and itemised bills.",
          },
          {
            title: "Submit the claim",
            text: "Complete the insurer's forms and respond to requests. Cashless approval and reimbursement remain subject to policy terms.",
          },
        ]}
        claimDocuments={[
          "Policy details, health card, and claimant identity",
          "Hospital admission and discharge summaries",
          "Itemised bills, payment receipts, and prescriptions",
          "Diagnostic reports, doctor advice, and completed claim forms",
          "Pre-authorisation copy (for cashless claims) and cancelled cheque (for reimbursement)",
        ]}
        planTypes={{
          label: "Health Plan Types",
          heading: "Common health insurance structures",
          subheading:
            "Choose a plan layout that matches your family size, age profile, and hospitalisation budget. Exact features vary by insurer.",
          items: [
            {
              title: "Individual Health Plan",
              badge: "Single Member",
              text: "Dedicated sum insured reserved solely for one insured person, making it easier to preserve limits.",
              highlights: [
                "Separate cover per member",
                "Suits individuals or older parents",
                "No shared limit exhaustion",
              ],
            },
            {
              title: "Family Floater Plan",
              badge: "Shared Cover",
              text: "One shared sum insured covering eligible family members such as spouse and dependent children under a single policy.",
              highlights: [
                "Single renewal & premium schedule",
                "Cost-effective for young families",
                "Premium often reflects eldest member's age",
              ],
            },
            {
              title: "Senior Citizen Plan",
              badge: "Higher Age",
              text: "Designed for older adults, typically with specific entry-age rules, co-payment clauses, and health screening requirements.",
              highlights: [
                "Tailored age eligibility bands",
                "Check co-pay & room-rent caps carefully",
                "Review PED waiting periods",
              ],
            },
            {
              title: "Top-Up & Super Top-Up",
              badge: "Extra Cushion",
              text: "Adds extra hospitalisation cover above a chosen deductible threshold—often paired with an employer or base plan.",
              highlights: [
                "Higher cover at lower incremental cost",
                "Super top-up tracks cumulative annual bills",
                "Check deductible rule before buying",
              ],
            },
          ],
        }}
        comparisonTable={{
          heading: "Compare health plan options",
          subheading:
            "A quick side-by-side reference of how individual, family floater, and super top-up plans generally work.",
          columns: ["Individual Plan", "Family Floater", "Super Top-Up"],
          rows: [
            {
              feature: "Who uses the sum insured",
              values: [
                "One insured person",
                "Shared across covered family",
                "Individual or family above deductible",
              ],
            },
            {
              feature: "Works alongside employer cover",
              values: [true, true, true],
            },
            {
              feature: "Deductible before payout applies",
              values: [false, false, true],
            },
            {
              feature: "Risk of one claim exhausting family limit",
              values: [
                "No (isolated limit)",
                "Yes (shared pool)",
                "Depends on single vs floater option",
              ],
            },
            {
              feature: "Best suited for",
              values: [
                "Solo cover or senior parents",
                "Young couples & nuclear families",
                "Boosting cover above a base policy",
              ],
            },
          ],
        }}
        inclusionsExclusions={{
          subheading:
            "Actual coverage always depends on sub-limits, waiting periods, co-payments, and exclusions stated in the policy schedule.",
          inclusions: [
            "In-patient hospitalisation (room rent, ICU, nursing, and doctor fees) as per plan limits",
            "Eligible daycare procedures that do not require 24-hour admission",
            "Pre- and post-hospitalisation medical expenses for the stated policy window",
            "Emergency road ambulance charges up to the specified sub-limit",
            "Cashless treatment at eligible network hospitals (subject to pre-authorisation)",
            "AYUSH or preventive health check-up benefits where included in the plan",
          ],
          exclusions: [
            "Claims made during initial, specified-illness, or pre-existing disease waiting periods",
            "Non-medical consumables (gloves, PPE, toiletries) unless covered by a rider",
            "Cosmetic, aesthetic, or weight-loss treatments unless medically necessary & covered",
            "Routine dental, vision, or outpatient (OPD) expenses unless specifically opted",
            "Unproven/experimental treatments or non-prescribed self-medication",
            "Pre-existing conditions not disclosed honestly at application time",
          ],
        }}
        addOns={{
          heading: "Popular health riders & optional benefits",
          subheading:
            "Optional upgrades can help bridge common out-of-pocket gaps—check exact limits and premiums before adding them.",
          items: [
            {
              title: "Room Rent Waiver",
              text: "Removes or relaxes room-category caps so proportionate deductions are less likely on eligible bills.",
            },
            {
              title: "Consumables Cover",
              text: "Helps cover non-payable disposable items such as syringes, gloves, masks, and surgical kits during admission.",
            },
            {
              title: "Critical Illness Rider",
              text: "May provide a lump-sum payout on first diagnosis of a listed critical illness, subject to survival and waiting terms.",
            },
            {
              title: "Restoration Benefit",
              text: "Restores eligible sum insured if exhausted during a policy year, subject to conditions on same vs unrelated illnesses.",
            },
            {
              title: "Maternity & Newborn Cover",
              text: "Available on select plans after a stated waiting period, usually with defined delivery and newborn sub-limits.",
            },
            {
              title: "OPD & Preventive Check-Ups",
              text: "Helps offset eligible doctor consultations, pharmacy bills, or annual diagnostics up to stated limits.",
            },
          ],
          note: "Rider availability, waiting periods, and sub-limits vary significantly across insurers and plan variants. Confirm exact terms in the policy brochure.",
        }}
        tipsGuide={{
          label: "Waiting Periods & Buying Tips",
          heading: "Key checks before choosing health cover",
          subheading:
            "Comparing sub-limits, waiting periods, and hospital networks helps you avoid surprises during admission.",
          leftCard: {
            title: "Typical waiting period types",
            text: "Common examples across standard retail health plans (actual durations depend on your chosen policy):",
            rows: [
              {
                label: "Initial waiting period (non-accidental)",
                value: "Usually 30 days",
              },
              {
                label: "Specified ailments / surgeries",
                value: "Typically 1–2 years",
              },
              {
                label: "Pre-existing diseases (PED)",
                value: "Typically 2–4 years",
              },
              {
                label: "Maternity benefit (if opted)",
                value: "Typically 9–36 months",
              },
              {
                label: "Accidental hospitalisation",
                value: "Often Day 1",
              },
            ],
            note: "Exact waiting periods are defined in the insurer's policy wording and may be shorter or longer depending on the product and underwriting.",
          },
          rightCard: {
            title: "Practical tips for selecting a plan",
            items: [
              {
                title: "Check room-rent & disease sub-limits",
                text: "Lower room caps can trigger proportionate deductions across doctor and surgery bills—prefer clear terms that match local hospital rates.",
              },
              {
                title: "Verify nearby cashless network hospitals",
                text: "Confirm that trusted hospitals near your home or parents' residence participate in the insurer's active network list.",
              },
              {
                title: "Understand co-payment clauses",
                text: "Co-pay requires you to pay a fixed percentage of every eligible claim—common in senior citizen plans or zonal upgrades.",
              },
              {
                title: "Disclose medical history accurately",
                text: "Share past diagnoses, medications, and surgeries completely during application to prevent claim disputes later.",
              },
              {
                title: "Renew continuously to protect continuity",
                text: "Timely renewals help preserve accumulated waiting-period credits, no-claim bonuses, and portability eligibility.",
              },
            ],
          },
        }}
      />

      {/* Additional guide and Important Information */}
      <AdditionalHealthInsuranceContent />

      {/* FAQs at the very end, immediately before the footer */}
      <section className="border-y border-[#dededb] bg-[#EEF4F8] px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="mx-auto max-w-5xl">
          <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#75612f]">Insurance Help Centre</p>
          <h2 className="mt-3 font-serif text-3xl font-bold text-[#102b3f] sm:text-4xl">
            Frequently asked questions
          </h2>

          <div className="mt-8 divide-y divide-[#dededb] border-y border-[#dededb]">
            {healthInsuranceFaqs.slice(0, 7).map(([question, answer]) => (
              <details
                key={question}
                className="group px-1 open:bg-white"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-left text-base font-bold text-[#102b3f]">
                  {question}
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#c9b88d] text-lg text-[#75612f] group-open:bg-[#75612f] group-open:text-white">+</span>
                </summary>

                <p className="pb-6 pr-10 text-sm leading-7 text-[#53612b]">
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

export const metadata = buildApprovedPageMetadata("/insurance/health-insurance", originalPageMetadata);
