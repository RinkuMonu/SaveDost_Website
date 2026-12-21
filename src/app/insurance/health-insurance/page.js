import InsuranceCategoryPage from "../../../../components/insurance/InsuranceCategoryPage";

export const metadata = {
  title: "Health Insurance | finUnique",
  description: "Explore health insurance options for hospitalization, medical expenses, and family protection with clear guidance and sample plan details.",
};

export default function Page() {
  return (
    <InsuranceCategoryPage
      slug="health-insurance"
      categoryIcon="health"
      subheading="Health Insurance"
      heading="Health cover that supports you when it matters."
      description="Explore health insurance options for hospitalization, medical expenses, and family protection with clear guidance and sample plan details."
      guidanceItems={[
        {
          title: "Hospitalisation benefits",
          text: "Check inpatient limits, room eligibility, co-payments, and covered medical expenses.",
        },
        {
          title: "Pre & post-hospital care",
          text: "Some plans include related expenses for a stated period around an eligible admission.",
        },
        {
          title: "Family options",
          text: "Individual and family floater choices may be available; check who can be included.",
        },
        {
          title: "Waiting periods",
          text: "Review initial, specified-condition, and pre-existing disease waiting periods.",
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
            { label: "Initial waiting period (non-accidental)", value: "Usually 30 days" },
            { label: "Specified ailments / surgeries", value: "Typically 1–2 years" },
            { label: "Pre-existing diseases (PED)", value: "Typically 2–4 years" },
            { label: "Maternity benefit (if opted)", value: "Typically 9–36 months" },
            { label: "Accidental hospitalisation", value: "Often Day 1" },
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
      faqItems={[
        [
          "Does a health policy cover every medical expense?",
          "No. Coverage depends on the selected plan, sub-limits, room-rent eligibility, co-payments, exclusions, waiting periods, and insurer assessment.",
        ],
        [
          "Can I use a network hospital for cashless treatment?",
          "A policy may offer cashless treatment at eligible network hospitals, subject to pre-authorisation and policy conditions. Always confirm the hospital's current status with the insurer.",
        ],
        [
          "Can I include family members in one policy?",
          "Yes, many plans offer family floater cover for eligible spouses, children, and sometimes parents. Keeping senior parents on a separate policy can help protect the rest of the family's limit.",
        ],
        [
          "What is the difference between a top-up and a super top-up plan?",
          "A regular top-up applies its deductible to each single hospitalisation bill, whereas a super top-up considers the cumulative total of eligible bills across the entire policy year.",
        ],
        [
          "What happens to my waiting period if I switch insurers (portability)?",
          "Eligible portability requests allow waiting-period credits earned under a continuous retail policy to carry over up to the existing sum insured, subject to insurer underwriting and timelines.",
        ],
        [
          "Are consumables and non-medical items covered?",
          "Standard indemnity policies often exclude disposable non-medical items such as gloves, PPE, and masks. Look for a Consumables Cover add-on if you want eligible items included.",
        ],
        [
          "Should I rely only on my employer's group health insurance?",
          "Employer plans are helpful while you are employed there, but cover ends or changes when you switch jobs or retire. A personal retail plan helps maintain independent continuity.",
        ],
        [
          "How do reimbursement claims work if I visit a non-network hospital?",
          "Notify the insurer within the required timeframe, pay the hospital bill, and submit original discharge summaries, prescriptions, diagnostic reports, itemised invoices, and claim forms for eligible reimbursement.",
        ],
      ]}
    />
  );
}
