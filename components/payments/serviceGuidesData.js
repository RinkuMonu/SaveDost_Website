export const serviceGuidesData = {
  mobile: {
    eyebrow: "Prepaid & Postpaid Guide",
    heading: "Mobile Recharge & Bill Payment Explained",
    intro:
      "Whether you are topping up a prepaid SIM with daily data and unlimited calling or clearing a monthly postpaid statement, picking the right operator, telecom circle, and validity pack helps avoid wasted balance.",
    image: "/image/mobile-vec.jpg",
    imageAlt: "Mobile prepaid recharge and postpaid bill payment",
    tool: "mobile",
    cardsTitle: "Types of Mobile Packs & Services",
    cardsSubtitle:
      "Plan structures differ across telecom operators and circles—always verify benefits before confirming.",
    cards: [
      {
        title: "Unlimited Combo Packs",
        tag: "Most Popular",
        text: "Bundles voice calls, SMS allowance, and daily or bulk 4G/5G data for 28, 56, 84, or 365 days.",
      },
      {
        title: "Data Booster / Add-On Packs",
        tag: "Extra Data",
        text: "Adds high-speed data to an existing active base plan—often without extending the base plan's validity.",
      },
      {
        title: "Talktime & Top-Up",
        tag: "Flexible Balance",
        text: "Adds main account value for pay-per-use calls, SMS, or international roaming where supported by the operator.",
      },
      {
        title: "Postpaid Bill Payment",
        tag: "Monthly Invoice",
        text: "Clears your billed monthly rental, add-on charges, and GST using your registered mobile number and operator.",
      },
    ],
    comparison: {
      heading: "Prepaid vs Postpaid Mobile Connections",
      subheading:
        "Choose the billing model that best fits your usage pattern, monthly budget, and travel needs.",
      columns: ["Prepaid", "Postpaid"],
      rows: [
        { feature: "When you pay", values: ["Upfront before using services", "Monthly after the billing cycle"] },
        { feature: "Typical validity cycles", values: ["28, 56, 84, or 365 days", "Monthly billing date + due date"] },
        { feature: "Risk of unexpected bill spikes", values: ["Low (capped by active pack)", "Higher if roaming/add-ons exceed quota"] },
        { feature: "Data rollover / family add-ons", values: ["Rarely included", "Commonly available on select plans"] },
        { feature: "International roaming convenience", values: ["Needs manual roaming pack", "Often simpler to activate/manage"] },
      ],
    },
    stepsTitle: "How to Complete a Mobile Recharge",
    steps: [
      {
        title: "Choose Prepaid or Postpaid",
        text: "Select the right tab before entering your 10-digit mobile number so the correct plans or bill-fetch flow loads.",
      },
      {
        title: "Verify Operator & Circle",
        text: "If you ported your number (MNP), double-check the auto-detected operator and telecom circle before paying.",
      },
      {
        title: "Pick a Plan or Enter Bill Amount",
        text: "Compare validity, daily vs total data, SMS cap, and bundled OTT perks—or confirm the fetched postpaid due amount.",
      },
      {
        title: "Confirm & Save Reference",
        text: "Complete payment and wait for the operator SMS plus transaction reference ID in your payment history.",
      },
    ],
    tipsTitle: "Smart Tips & Failed Recharge Refunds",
    tips: [
      "Recharging a wrong number or wrong operator usually cannot be reversed once processed successfully—double-check the digits before paying.",
      "If your payment is debited but the recharge status shows Pending or Failed, avoid recharging again immediately; failed operator transactions typically auto-reverse per payment/bank timelines.",
      "Watch for 28-day vs calendar-month plans: twelve 28-day packs cover 336 days, not a full 365-day year.",
      "Data add-ons expire along with your base plan on many operators—check validity alignment before purchasing.",
      "For ported (MNP) numbers, always confirm the current operator manually rather than relying solely on number-series prefixes.",
      "Keep the Transaction ID ready if an operator confirmation SMS is delayed beyond a few minutes.",
    ],
    faqs: [
      {
        question: "How do I know which circle and operator to choose after porting my number?",
        answer:
          "Number prefixes reflect the original operator, not always the current one after Mobile Number Portability (MNP). Check your SIM settings or operator app and select the active operator manually if needed.",
      },
      {
        question: "What happens if money is deducted but my recharge failed?",
        answer:
          "Do not repeat the payment right away. Check your recharge history first—if the operator declines the transaction, the debited amount is generally reversed back to the original payment method as per bank/provider timelines.",
      },
      {
        question: "Can a data add-on pack keep my SIM active?",
        answer:
          "On most operators, data-only booster packs require an active base validity plan and do not extend outgoing/incoming service validity on their own.",
      },
      {
        question: "What is the difference between 28-day and 1-month validity plans?",
        answer:
          "A 28-day pack expires exactly 28 days after activation, meaning you recharge roughly 13 times a year. Calendar-month packs renew on the same numerical date each month.",
      },
      {
        question: "How long does a postpaid bill payment take to reflect?",
        answer:
          "Most supported operator payments reflect quickly, though occasionally updating the operator ledger may take up to a working day. Save the digital receipt until your due balance updates.",
      },
      {
        question: "Can I recharge someone else's prepaid or postpaid number?",
        answer:
          "Yes—simply enter their 10-digit mobile number, select the correct operator and circle, and verify the plan or bill amount before completing payment.",
      },
    ],
  },

  dth: {
    eyebrow: "Direct-to-Home TV Guide",
    heading: "DTH Recharge, Channel Packs & Validity",
    intro:
      "Keep your set-top box active without screen interruptions. Recharging with your registered Subscriber ID or Customer ID lets you top up balance, renew monthly bouquets, or switch between SD and HD packs.",
    image: "/home/dth3d.png",
    imageAlt: "DTH satellite television recharge and channel packages",
    cardsTitle: "Understanding DTH Operators & Pack Options",
    cardsSubtitle:
      "Supported operators typically include major national DTH services such as Tata Play, Airtel Digital TV, Dish TV, d2h, and Sun Direct.",
    cards: [
      {
        title: "Base FTA & NCF Pack",
        tag: "Foundation",
        text: "Covers the mandatory Network Capacity Fee (NCF) and Free-to-Air channels before paid bouquets or à-la-carte channels are added.",
      },
      {
        title: "Regional & Family Bouquets",
        tag: "Value Bundles",
        text: "Groups entertainment, news, kids, movie, and regional-language channels together at a bundled monthly price.",
      },
      {
        title: "Sports & HD Add-Ons",
        tag: "High Definition",
        text: "Adds live sports networks or HD picture quality upgrades on compatible HD/4K set-top boxes.",
      },
      {
        title: "Multi-TV Connections",
        tag: "Extra Screens",
        text: "Secondary connections in the same home may qualify for operator-specific NCF terms—verify before renewing each box ID.",
      },
    ],
    comparison: {
      heading: "SD vs HD vs Smart / Android Set-Top Boxes",
      subheading: "Pick a recharge pack compatible with your hardware and TV resolution.",
      columns: ["Standard (SD)", "HD Set-Top Box", "Smart / Android Box"],
      rows: [
        { feature: "Picture & audio quality", values: ["Standard definition", "High definition + Dolby (where supported)", "HD/4K + streaming apps"] },
        { feature: "Requires internet connection", values: [false, false, "Optional for live TV; needed for OTT apps"] },
        { feature: "Monthly pack cost", values: ["Lowest", "Moderate (HD channels cost extra)", "Moderate + optional OTT packs"] },
        { feature: "Best suited for", values: ["Basic CRT / secondary TVs", "Full HD LED/LCD TVs", "All-in-one DTH + OTT households"] },
      ],
    },
    stepsTitle: "How to Recharge Your DTH Connection",
    steps: [
      {
        title: "Find Your Subscriber / VC ID",
        text: "Locate the 10–12 digit Subscriber ID, Customer ID, or Viewing Card number printed on your box menu, SMS alerts, or TV info screen.",
      },
      {
        title: "Select Your DTH Operator",
        text: "Choose the matching provider (e.g. Tata Play, Airtel Digital TV, Dish TV, d2h, or Sun Direct) from the list.",
      },
      {
        title: "Enter Recharge Amount",
        text: "Recharge at least your total monthly pack value (NCF + channel bouquets + GST) to restore or extend viewing days.",
      },
      {
        title: "Refresh Set-Top Box if Needed",
        text: "Keep the TV powered on for a few minutes after payment. If channels stay locked, trigger a heavy refresh via the operator's missed-call or app option.",
      },
    ],
    tipsTitle: "DTH Renewal Tips & Quick Fixes",
    tips: [
      "Always leave your set-top box switched ON while waiting for a resumed signal after recharging an expired account.",
      "Double-check your Subscriber ID carefully—a single mistyped digit can credit a different viewer's account.",
      "If channels show 'Error 101' or 'Account Active, No Signal' right after payment, send a refresh signal through the operator helpline or app.",
      "Review unused à-la-carte sports or movie add-ons at the end of a tournament so they do not keep deducting daily balance.",
      "Multi-month or annual DTH top-ups can reduce monthly recharge reminders and may include bonus validity days on select operators.",
      "Remember that monthly DTH billing is calculated daily/monthly by the operator, so keeping a slight buffer prevents sudden midnight blackouts.",
    ],
    highlights: {
      eyebrow: "Channels & Usage Info",
      heading: "Managing DTH packs, validity & set-top box refresh",
      subheading: "Practical guidance for keeping primary and multi-TV DTH connections running smoothly.",
      items: [
        {
          title: "Daily Burn-Rate Awareness",
          text: "DTH accounts deduct pack charges plus applicable GST on a daily basis—knowing your monthly total helps you pick the right top-up buffer.",
        },
        {
          title: "Language & Genre Customization",
          text: "Most operators let you build custom à-la-carte lists inside their official app instead of keeping unused regional or sports packs active year-round.",
        },
        {
          title: "Long-Duration Validity Packs",
          text: "Six-month or annual recharges reduce repeated reminders and can lock in fewer interruptions when you travel away from home.",
        },
      ],
    },
    paymentGuidance: {
      heading: "DTH Payment Status, Activation & Support",
      subheading: "Know what to expect right after submitting a DTH recharge.",
      success: "Payment is confirmed and credited to your Subscriber/VC ID. Leave the set-top box switched ON so the reactivation signal arrives.",
      pending: "Do not submit a second top-up immediately. Check transaction history after a short pause while the DTH operator confirms the credit.",
      failed: "If the operator rejects the recharge (for example, wrong Subscriber ID or outage), debited amounts are reversed as per bank/payment timelines.",
      importantNotes: [
        "Verify the 10–12 digit Subscriber ID / VC number carefully—successful credits to another active box ID generally cannot be reversed online.",
        "If channels stay locked after a confirmed recharge, use the operator's heavy refresh missed-call or app option while tuned to the home channel.",
        "Keep your transaction ID and date ready if you need support tracking a delayed credit.",
      ],
    },
    faqsTitle: "Common questions about DTH recharge",
    faqs: [
      {
        question: "Where can I find my DTH Subscriber ID or Viewing Card (VC) number?",
        answer:
          "Press the Menu/Info button on your DTH remote to view Account Details, check the sticker on the underside of the set-top box, or look up previous recharge SMS/receipts.",
      },
      {
        question: "My DTH recharge succeeded, but channels are still showing deactivated. Why?",
        answer:
          "Ensure the set-top box is switched on and tuned to the operator's home channel for 5–15 minutes so the signal refreshes. If needed, trigger a manual refresh from the operator app or SMS service.",
      },
      {
        question: "Why did my DTH balance drop faster than expected?",
        answer:
          "Check your active add-on channels, HD upgrades, or paid movies-on-demand—operators deduct daily pro-rata charges for every active channel bouquet plus GST.",
      },
      {
        question: "Can I change my channel pack during the month?",
        answer:
          "Yes, most DTH operators allow adding or removing channels through their official app, website, or customer care; updated daily charges adjust automatically against your balance.",
      },
      {
        question: "How does multi-TV billing work?",
        answer:
          "Additional boxes registered under the same account ID follow operator-specific secondary-connection NCF rules. Verify whether your payment covers the parent ID or a specific child box.",
      },
      {
        question: "What happens if my DTH recharge fails after payment debit?",
        answer:
          "Avoid paying again immediately. Check your transaction status—failed requests are generally reversed back to your original payment source as per bank/payment timelines.",
      },
      {
        question: "What is NCF on my DTH bill?",
        answer:
          "Network Capacity Fee (NCF) is the operator's base carriage charge for delivering channels to your set-top box. Paid broadcaster bouquets and GST are added on top of NCF.",
      },
      {
        question: "Can I recharge my DTH box for someone in another city or state?",
        answer:
          "Yes. Just select their exact DTH operator and enter their registered Subscriber ID or VC number—confirm the account details carefully before completing payment.",
      },
      {
        question: "Should I recharge with a minimum amount or full monthly pack value?",
        answer:
          "If your account is already in negative balance or deactivated, recharge at least the full arrears plus your active monthly pack value so all channels resume smoothly.",
      },
    ],
  },

  fastag: {
    eyebrow: "Highway & Toll Guide",
    heading: "FASTag Recharge, Balance & Low-Balance Rules",
    intro:
      "FASTag uses passive RFID technology linked to your vehicle registration so you can breeze through NETC toll plazas nationwide without stopping for cash. Keeping your tag funded and KYC-compliant prevents double-toll penalties and blacklisted status.",
    image: "/fastag/fastag-banner.jpg",
    imageAlt: "FASTag RFID highway toll recharge guide",
    tool: "fastag",
    cardsTitle: "FASTag Essentials Every Driver Should Know",
    cardsSubtitle:
      "Supported across major NETC issuer banks including ICICI, HDFC, SBI, Axis, Kotak, IDFC FIRST, Paytm/Partnered Banks, and more.",
    cards: [
      {
        title: "Non-Stop Cashless Tolls",
        tag: "RFID Scan",
        text: "Overhead scanners read the windscreen tag and deduct applicable plaza fees automatically from your linked FASTag wallet/account.",
      },
      {
        title: "Low-Balance & Blacklist Avoidance",
        tag: "Important",
        text: "Dropping below minimum threshold can trigger low-balance status or blacklisting, leading to cash/double-fee hassles at plazas.",
      },
      {
        title: "One Vehicle, One FASTag",
        tag: "Compliance",
        text: "Keep only one active FASTag affixed to your windscreen to comply with NHAI rules and prevent duplicate deductions or deactivation.",
      },
      {
        title: "Instant SMS Toll Alerts",
        tag: "Tracking",
        text: "Receive debit, balance, and low-balance notifications on your registered mobile number after every plaza crossing.",
      },
    ],
    comparison: {
      heading: "FASTag Status: Active vs Low Balance vs Blacklisted",
      subheading: "Understand what each status means before heading out onto a highway.",
      columns: ["Active", "Low Balance", "Blacklisted / Inactive"],
      rows: [
        { feature: "Allowed smooth passage at plazas", values: [true, "Risk of rejection", false] },
        { feature: "Risk of double toll penalty", values: [false, "Possible if balance runs out", true] },
        { feature: "How to resolve", values: ["No action needed", "Recharge immediately before trip", "Clear dues + verify KYC with issuer bank"] },
        { feature: "Typical cause", values: ["Sufficient balance & valid KYC", "Balance below issuer minimum", "Negative balance, KYC gap, or multiple tags"] },
      ],
    },
    stepsTitle: "How to Recharge Your FASTag Online",
    steps: [
      {
        title: "Select Your FASTag Issuer Bank",
        text: "Choose the bank printed on your windscreen FASTag sticker (such as ICICI, HDFC, SBI, Axis, or IDFC FIRST).",
      },
      {
        title: "Enter Vehicle Registration Number",
        text: "Type the vehicle number without spaces (e.g. RJ14AB1234) so the system locates the right linked tag.",
      },
      {
        title: "Verify Account & Enter Amount",
        text: "Check the fetched customer/vehicle details, confirm you are adding enough balance plus a buffer, and review the payable amount.",
      },
      {
        title: "Complete Payment & Save Receipt",
        text: "Confirm payment and allow a few minutes for the NETC issuer bank to update your active balance and clear low-balance alerts.",
      },
    ],
    tipsTitle: "Checking Balance, KYC & Highway Tips",
    tips: [
      "Always recharge at least 30–60 minutes before reaching a highway toll plaza so the updated balance syncs cleanly across NETC servers.",
      "Do not stick metallic tint film over the FASTag—place it cleanly behind the rear-view mirror for reliable overhead scanning.",
      "If a plaza deducts toll twice or misclassifies your vehicle class, raise a dispute with your issuer bank using the SMS alert and transaction ID.",
      "Keep your bank-linked KYC updated; under 'One Vehicle, One FASTag' guidelines, outdated KYC or multiple tags on one vehicle can freeze older tags.",
      "For return journeys within 24 hours on eligible NHAI highways, keep sufficient balance for the full round trip—discounts are automatically applied by the plaza system where applicable.",
      "Enable SMS or WhatsApp alerts from your issuer bank to spot unexpected deductions quickly.",
    ],
    highlights: {
      eyebrow: "Issuer Banks & Compliance",
      heading: "Staying toll-ready across national highways",
      subheading: "Key usage rules, balance habits, and vehicle-change reminders for FASTag users.",
      items: [
        {
          title: "Vehicle-Specific Tag Mapping",
          text: "Every FASTag is tied to one RC number and vehicle class (car, jeep, van, LCV, or commercial truck)—ensure your tag matches your RC details.",
        },
        {
          title: "Minimum Threshold Buffer",
          text: "Some issuer banks require a minimum wallet balance or refundable security deposit before allowing smooth plaza passage.",
        },
        {
          title: "KYC & Tag Replacement Rules",
          text: "Keep issuer KYC current and replace peeling or non-scanning stickers promptly to avoid manual lane delays.",
        },
      ],
    },
    paymentGuidance: {
      heading: "FASTag Recharge Status & Settlement Notes",
      subheading: "How top-ups sync between your bank, issuer wallet, and NETC toll servers.",
      success: "Balance has been sent to the selected FASTag issuer bank. Most highway updates reflect quickly, though recharging ahead of travel is safest.",
      pending: "Do not recharge twice right away—wait for NETC/issuer bank confirmation inside your transaction status or FASTag SMS alerts.",
      failed: "If your tag rejects a top-up (wrong issuer bank, closed tag, or KYC block), debited funds follow the bank/payment reversal process.",
      importantNotes: [
        "Always select the exact issuer bank printed on your windscreen FASTag sticker before entering your vehicle registration number.",
        "If a toll plaza charges you twice or applies the wrong vehicle class, raise a dispute directly with your issuer bank using the plaza SMS alert.",
        "Close old tags before selling a vehicle so you remain compliant with 'One Vehicle, One FASTag' guidelines.",
      ],
    },
    faqsTitle: "Common questions about FASTag recharge",
    faqs: [
      {
        question: "How can I check my FASTag balance?",
        answer:
          "Check your FASTag issuer bank's mobile app, portal, SMS alerts, or missed-call balance service. Some plazas also display your remaining balance briefly on the lane screen.",
      },
      {
        question: "What if I forget which bank issued my FASTag?",
        answer:
          "Look at the logo printed on the front/back of your windscreen tag, search your old SMS inbox for 'FASTag' alerts, or check the linked bank statement for previous recharges.",
      },
      {
        question: "How long does it take to reactivate a blacklisted FASTag after recharging?",
        answer:
          "Once minimum dues are cleared and balance turns positive, clearing a low-balance blacklist can take anywhere from a few minutes to a short sync window depending on the issuer bank and plaza server.",
      },
      {
        question: "Can I use one FASTag on two different vehicles?",
        answer:
          "No. Each FASTag is permanently mapped to a single vehicle registration number and class. Moving a tag to another vehicle can result in incorrect charges or blacklisting.",
      },
      {
        question: "What happens if a FASTag scanner fails to read my tag?",
        answer:
          "If the lane reader is faulty, plaza staff can scan it manually using a handheld reader. If the tag itself is physically damaged, request a replacement tag from your issuer bank.",
      },
      {
        question: "Do I still get a refund if my vehicle is sold?",
        answer:
          "Close your existing FASTag through the issuer bank before handing over the vehicle so any eligible refundable security deposit or remaining balance returns to you—and the buyer gets their own tag.",
      },
      {
        question: "What is the 'One Vehicle, One FASTag' rule?",
        answer:
          "NHAI permits only one active FASTag per vehicle to avoid double toll deductions and lane confusion. Multiple tags linked to the same RC can lead to older tags being deactivated.",
      },
      {
        question: "Can I recharge a commercial vehicle or taxi FASTag online?",
        answer:
          "Yes, as long as you select the correct issuer bank and enter the commercial vehicle's exact registration number without spaces.",
      },
      {
        question: "Why did my FASTag show insufficient balance even after recharging at the toll booth?",
        answer:
          "NETC lane servers sync periodically rather than instantaneously on slow networks. Recharging 30–60 minutes before reaching a plaza gives the updated balance time to propagate.",
      },
    ],
  },

  electricity: {
    eyebrow: "DISCOM & Utility Guide",
    heading: "Electricity Bill Calculation, Due Dates & Receipts",
    intro:
      "Electricity bills are issued by state or private distribution companies (DISCOMs) based on metered kilowatt-hour (kWh) consumption, slab tariffs, fixed load charges, and applicable state duties. Fetch your latest bill online before the due date to avoid late-payment surcharges or disconnection notices.",
    image: "/image/electricity-vect.webp",
    imageAlt: "Electricity bill payment, meter reading and digital receipts",
    tool: "electricity",
    cardsTitle: "What Appears on Your Electricity Bill",
    cardsSubtitle:
      "Understanding each line item helps you catch sudden spikes, incorrect meter readings, or overdue balances.",
    cards: [
      {
        title: "Consumer / CA / K-Number",
        tag: "Unique ID",
        text: "Your account identifier (called Consumer No., CA No., Service No., or K-No. depending on the state board) used to fetch bills online.",
      },
      {
        title: "Meter Reading & Units (kWh)",
        tag: "Usage",
        text: "Difference between current and previous meter readings determines billed units; watch for 'Estimated/Provisional' tags if unread.",
      },
      {
        title: "Fixed & Fuel Adjustment Charges",
        tag: "Tariff",
        text: "Sanctioned load (kW/kVA) determines fixed charges, while FPPCA/FAC adjusts periodically for fuel or power-purchase costs.",
      },
      {
        title: "Due Date & Rebate Window",
        tag: "Timeline",
        text: "Many DISCOMs offer a prompt-payment rebate before the due date and add late-payment surcharges (LPS) afterwards.",
      },
    ],
    comparison: {
      heading: "Postpaid Electricity Meter vs Prepaid Smart Meter",
      subheading: "Know which billing flow applies to your home or shop connection.",
      columns: ["Postpaid Meter", "Prepaid Smart Meter"],
      rows: [
        { feature: "Payment timing", values: ["Monthly / bi-monthly after usage", "Advance credit top-up before usage"] },
        { feature: "Bill fetch required online", values: [true, "Enter meter no. & recharge amount"] },
        { feature: "Late-payment surcharge risk", values: ["Yes, if paid after due date", "No (auto-cuts if credit ends)"] },
        { feature: "Usage monitoring", values: ["Checked at billing cycle", "Near real-time daily tracking via app"] },
      ],
    },
    stepsTitle: "How to Fetch & Pay Your Electricity Bill",
    steps: [
      {
        title: "Choose Your State & Electricity Board",
        text: "Select your DISCOM (e.g. BESCOM, JVVNL, UPPCL, Tata Power, Adani Electricity, MSEDCL, TNEB, or WBSEDCL).",
      },
      {
        title: "Enter Consumer / Account Number",
        text: "Type the exact Consumer Number, CA Number, or K-Number printed at the top right of your paper or PDF bill.",
      },
      {
        title: "Verify Fetched Bill Details",
        text: "Always confirm the consumer name, bill number, due date, and payable amount before proceeding.",
      },
      {
        title: "Pay & Store Digital Receipt",
        text: "Save the transaction reference and BBPS/digital receipt—useful for tax/rental proof and billing disputes.",
      },
    ],
    tipsTitle: "Smart Checks to Avoid Billing Surprises",
    tips: [
      "Check whether your meter status reads 'Actual' or 'Estimated'. If billed on an estimate for multiple cycles, request a meter reading correction with your DISCOM.",
      "High summer AC bills often jump into higher slab tariffs—even modest reductions in peak cooling hours can keep units in a lower slab.",
      "Pay at least 24–48 hours before the due date so clearing settles comfortably ahead of any cut-off window.",
      "Keep digital receipts for every paid bill; landlords, tenants, and businesses often need them for expense claims or security-deposit settlements.",
      "For prepaid smart meters, use the Prepaid Meter service category instead of postpaid Electricity Bill fetch.",
      "If your payment shows Pending, wait for confirmation rather than paying twice—duplicate credits typically adjust in the next cycle.",
    ],
    highlights: {
      eyebrow: "Meters, Tariffs & Receipts",
      heading: "Reading electricity charges & staying penalty-free",
      subheading: "Key bill components and practical habits for households, tenants, and shopkeepers.",
      items: [
        {
          title: "Slab-Wise Tariff Structure",
          text: "Most state boards charge lower per-unit rates for initial consumption bands and progressively higher rates once usage crosses higher slabs.",
        },
        {
          title: "Sanctioned Load & Fixed Charges",
          text: "Even with low monthly usage, DISCOMs bill a fixed monthly demand charge linked to your approved kW or kVA sanctioned load.",
        },
        {
          title: "Digital Proof for Claims & NOCs",
          text: "Retain digital payment receipts for landlord handovers, business bookkeeping, address verification, and DISCOM reconciliation.",
        },
      ],
    },
    paymentGuidance: {
      heading: "Electricity Bill Payment Status & Ledger Updates",
      subheading: "How online utility settlements reflect with state and private DISCOMs.",
      success: "Your electricity bill payment is confirmed with a unique reference ID. Most BBPS-enabled boards update records quickly; retain your receipt until the next bill confirms zero arrears.",
      pending: "Do not pay the same consumer number again immediately. Wait for DISCOM/bank confirmation so you avoid double payment.",
      failed: "If the DISCOM declines or times out after payment debit, eligible failed debits are reversed to your original payment source per bank timelines.",
      importantNotes: [
        "Verify the fetched consumer name, billing month, and due date before confirming—wrong consumer-ID payments are hard to reverse.",
        "Pay 24–48 hours before the due date to stay clear of late-payment surcharges (LPS) or automated disconnection lists.",
        "Prepaid smart-meter connections should be topped up under the Prepaid Meter category instead of postpaid Electricity Bill fetch.",
      ],
    },
    faqsTitle: "Common questions about electricity bill payment",
    faqs: [
      {
        question: "Why does my electricity bill say 'No bill found' or 'Already paid'?",
        answer:
          "This usually happens when the bill has not yet been generated for the current cycle, has already been cleared, or an incorrect state board/consumer number was selected.",
      },
      {
        question: "How long does it take for an online electricity payment to update with the DISCOM?",
        answer:
          "Most BBPS-connected boards update status immediately or within a few hours; occasionally ledger posting can take up to 1–2 working days. Always keep your digital receipt.",
      },
      {
        question: "Can I make a partial payment on my electricity bill?",
        answer:
          "Partial-payment eligibility depends on your specific electricity board's rules. Many DISCOMs require paying the full fetched bill amount online.",
      },
      {
        question: "What if I accidentally paid using the wrong consumer number?",
        answer:
          "Contact your DISCOM office immediately with the payment receipt, transaction ID, and both consumer numbers. Completed utility payments generally cannot be reversed online once settled.",
      },
      {
        question: "Why is my bill higher this month even with similar usage?",
        answer:
          "Check for seasonal slab jumps, arrears from a previous cycle, provisional-to-actual meter catch-up readings, or updated fuel adjustment charges (FPPCA/FAC).",
      },
      {
        question: "Are electricity bills eligible for prompt-payment discounts?",
        answer:
          "Several state boards offer a small rebate when bills are cleared online or prior to a specified date. Check the discount line on your official DISCOM bill.",
      },
      {
        question: "Where can I find my Consumer Number, CA Number, or K-Number?",
        answer:
          "Look near the top header of your printed or PDF DISCOM bill—different states label the same unique identifier as Consumer ID, CA No., Service No., Account ID, or K-No.",
      },
      {
        question: "What is an 'Estimated' or 'Provisional' electricity bill?",
        answer:
          "If a meter reader could not access your meter, the board estimates usage based on past cycles. Once an actual reading is recorded, the difference adjusts automatically in the next bill.",
      },
      {
        question: "Can I pay my shop or office commercial electricity bill online?",
        answer:
          "Yes, provided your DISCOM and commercial account category are supported in the online bill directory. Always verify the fetched business name and meter number before paying.",
      },
    ],
  },

  water: {
    eyebrow: "Municipal Water Utility Guide",
    heading: "Water Bill Cycles, Meter Readings & Online Dues",
    intro:
      "Municipal corporations and state water boards charge for residential and commercial water supply—often bundled with sewerage or maintenance fees. Clearing dues online keeps your water connection uninterrupted and provides clean payment records.",
    image: "/home/water3d.png",
    imageAlt: "Online municipal water bill payment and meter reading guide",
    cardsTitle: "Key Parts of a Water Utility Bill",
    cardsSubtitle:
      "Billing formats differ across cities (such as Delhi Jal Board, BWSSB, MCGM, PHED, and municipal boards).",
    cards: [
      {
        title: "Consumer / K / Connection ID",
        tag: "Account ID",
        text: "Printed on your physical bill or municipal portal—used to fetch current water and sewerage charges automatically.",
      },
      {
        title: "Metered vs Flat Billing",
        tag: "Tariff Type",
        text: "Metered connections bill by kilolitres (KL) consumed, while non-metered homes pay a fixed monthly/bi-monthly slab charge.",
      },
      {
        title: "Sewerage & Service Fees",
        tag: "Extra Lines",
        text: "Many water bills include sewerage maintenance (often a percentage of water charges), meter rent, or minimum service charges.",
      },
      {
        title: "Billing Cycle & Arrears",
        tag: "Due Tracking",
        text: "Water bills may arrive monthly, bi-monthly, or quarterly; check for carried-forward arrears before completing payment.",
      },
    ],
    comparison: {
      heading: "Metered Connection vs Flat-Rate Water Billing",
      subheading: "Understand how your city board calculates your recurring water dues.",
      columns: ["Metered Connection", "Flat-Rate / Unmetered"],
      rows: [
        { feature: "How charges are calculated", values: ["Per kilolitre (KL) slab usage", "Fixed slab by pipe size or property area"] },
        { feature: "Savings from conserving water", values: [true, false] },
        { feature: "Risk of high bill from hidden leaks", values: ["Yes (check running meter dials)", "No direct meter impact"] },
        { feature: "Typical billing frequency", values: ["Monthly or bi-monthly", "Bi-monthly, quarterly, or annual"] },
      ],
    },
    stepsTitle: "How to Check & Pay Your Water Bill",
    steps: [
      {
        title: "Select Your Water Board",
        text: "Choose your city or state water utility (such as DJB, BWSSB, PHED, or local municipal water department).",
      },
      {
        title: "Enter Consumer / Connection Number",
        text: "Use the exact K-Number, Consumer ID, or RR Number displayed on your latest water bill.",
      },
      {
        title: "Review Dues, Arrears & Due Date",
        text: "Verify the owner/connection name, current period, sewerage line, and any late-fee amount shown.",
      },
      {
        title: "Complete Payment & Save Receipt",
        text: "Retain your digital receipt for property sale NOCs, tenant settlements, or municipal records.",
      },
    ],
    tipsTitle: "Water Billing Tips & Leak Checks",
    tips: [
      "If a metered bill spikes unexpectedly, turn off all taps and watch the meter dial for 10 minutes—a moving dial often signals a hidden underground or flush-tank leak.",
      "Double-check the cycle period on quarterly or bi-monthly bills so you budget properly across months.",
      "Always save paid receipts when selling or renting a property, as municipal clearance checks often require proof of zero water arrears.",
      "If your meter is marked 'Defective' or 'Locked', report it to the water board promptly to avoid prolonged average/estimated billing.",
      "Keep your registered mobile number updated with your water board to receive SMS alerts whenever a new bill generates.",
      "Pay ahead of the due date to prevent late-payment interest charges or water-disconnection notices.",
    ],
    highlights: {
      eyebrow: "Cycles, Readings & Dues",
      heading: "Managing municipal water & sewerage dues cleanly",
      subheading: "Useful context on billing cycles, meter maintenance, and proof-of-payment records.",
      items: [
        {
          title: "Domestic vs Commercial Tariffs",
          text: "Water boards apply separate per-KL rates for residential homes versus shops, offices, or bulk apartment connections.",
        },
        {
          title: "Meter Rent & Minimum Charges",
          text: "Even during vacant months, boards may levy a minimum monthly service charge or small meter-rental fee.",
        },
        {
          title: "Zero-Arrears Receipts",
          text: "Clear, dated receipts help homeowners and tenants prove paid dues during lease exits or property mutation checks.",
        },
      ],
    },
    paymentGuidance: {
      heading: "Water Bill Status, Confirmation & Support",
      subheading: "What happens after you clear a municipal or state water-board invoice.",
      success: "Payment is confirmed with a digital receipt reference. Municipal boards generally update ledgers within hours to 1–2 working days.",
      pending: "Do not pay the bill a second time while status shows Pending—wait for final confirmation from the bank or water board.",
      failed: "If the water board declines the payment after a debit, eligible reversals return to your original payment method per bank timelines.",
      importantNotes: [
        "Confirm the fetched connection holder's name and billing period before authorising payment.",
        "If a water meter is stuck, fogged, or marked 'Locked', log a service ticket with your board promptly to avoid inflated average bills.",
        "Keep your transaction ID ready when inquiring about municipal ledger posting delays.",
      ],
    },
    faqsTitle: "Common questions about water bill payment",
    faqs: [
      {
        question: "Why do water bills come every two or three months in some cities?",
        answer:
          "Many municipal water boards run bi-monthly or quarterly meter-reading cycles to keep administrative costs lower, unlike monthly electricity billing.",
      },
      {
        question: "What does a 'sewerage charge' on my water bill mean?",
        answer:
          "Most city utilities calculate a separate fee for wastewater collection and treatment, commonly billed as a fixed amount or a percentage of your water consumption charge.",
      },
      {
        question: "Why is my water bill showing 'Bill not generated'?",
        answer:
          "Your utility may not have published the next cycle yet, your existing bill may already be paid, or the wrong water board/consumer ID was entered.",
      },
      {
        question: "Can I pay old overdue water arrears online?",
        answer:
          "In most supported boards, overdue arrears are automatically included in the fetched payable total. Check whether your board waives or requires visiting an office for long-overdue amnesty schemes.",
      },
      {
        question: "Who is responsible for a water bill in a rented house?",
        answer:
          "This depends on your rental agreement. Tenants typically pay ongoing consumption bills while owners settle any pre-tenancy arrears—digital receipts help both sides track payments cleanly.",
      },
      {
        question: "What should I do if my payment shows pending?",
        answer:
          "Wait for confirmation before trying again and keep your transaction reference ID handy. If the amount remains debited without updating, contact finUnique support with the reference.",
      },
      {
        question: "How can I spot a hidden water leak from my bill?",
        answer:
          "Turn off every tap and appliance using water inside the house and observe your meter's small leak-indicator wheel for 10 minutes—continued rotation usually points to a leak.",
      },
      {
        question: "Why is my apartment society's water bill not listed individually?",
        answer:
          "Many gated complexes receive a single bulk municipal water connection billed to the RWA, which then splits water charges across residents via monthly society maintenance.",
      },
      {
        question: "Can I pay my water bill after the due date?",
        answer:
          "Most boards allow late online payments, though late-payment interest or penalties may automatically be added to the fetched bill total or the next cycle.",
      },
    ],
  },

  "piped-gas": {
    eyebrow: "PNG Utility Guide",
    heading: "Piped Natural Gas (PNG) Billing & Consumption",
    intro:
      "Piped Natural Gas connects directly to your kitchen stove or commercial burner through your City Gas Distribution (CGD) provider, billing based on actual Standard Cubic Meter (SCM) usage instead of cylinder refills.",
    image: "/allservices/mahanagar-gas.jpeg",
    imageAlt: "Piped natural gas PNG bill payment and consumption guide",
    tool: "piped-gas",
    cardsTitle: "Understanding Your Piped Gas Invoice",
    cardsSubtitle:
      "Common CGD providers include IGL, Mahanagar Gas (MGL), Gujarat Gas, Adani Total Gas, GAIL Gas, and regional city distributors.",
    cards: [
      {
        title: "BP / Customer Number",
        tag: "Account ID",
        text: "Your Business Partner (BP) number or Consumer ID uniquely identifies your home's PNG pipeline connection.",
      },
      {
        title: "SCM Consumption Metering",
        tag: "Metered Gas",
        text: "Bills measure usage in Standard Cubic Metres (SCM) calculated from the difference between previous and current readings.",
      },
      {
        title: "Self-Meter Reading Option",
        tag: "Avoid Estimates",
        text: "If a reader misses your home, most CGD providers let you submit a photo reading to ensure accurate actual billing.",
      },
      {
        title: "24x7 Safety & Leak Helplines",
        tag: "Safety First",
        text: "PNG is lighter than air and mixed with an odorant—always save your CGD provider's emergency leak helpline on your phone.",
      },
    ],
    comparison: {
      heading: "Piped Gas (PNG) vs LPG Cylinder",
      subheading: "See how continuous pipeline gas compares with booked domestic cylinders.",
      columns: ["Piped Gas (PNG)", "LPG Cylinder"],
      rows: [
        { feature: "Supply continuity", values: ["Continuous 24x7 pipeline supply", "Requires periodic refill booking"] },
        { feature: "Billing model", values: ["Postpaid by actual SCM usage", "Prepaid/COD per cylinder"] },
        { feature: "Storage space needed", values: ["None (no cylinder in kitchen)", "Floor space for 1–2 cylinders"] },
        { feature: "Rural & non-piped availability", values: ["Limited to CGD network areas", "Widely available across India"] },
      ],
    },
    stepsTitle: "How to Pay Your Piped Gas Bill",
    steps: [
      {
        title: "Choose Your CGD Gas Provider",
        text: "Select your city gas distributor (such as IGL, MGL, Gujarat Gas, Adani Total Gas, or GAIL Gas).",
      },
      {
        title: "Enter Customer / BP Number",
        text: "Type the BP/Customer Number printed on your previous PNG bill or welcome letter.",
      },
      {
        title: "Verify Fetched Amount & Cycle",
        text: "Check the customer name, meter reading period, due date, and total payable amount before confirming.",
      },
      {
        title: "Complete Payment & Save Receipt",
        text: "Save the transaction ID and receipt as proof of timely settlement ahead of the next billing cycle.",
      },
    ],
    tipsTitle: "PNG Billing & Kitchen Safety Tips",
    tips: [
      "If you smell gas, do NOT switch electrical appliances on or off—turn off the isolation valve, open windows, and call your CGD emergency helpline immediately.",
      "Compare the current meter reading on your invoice against your kitchen PNG meter display to catch estimated or misread bills early.",
      "Most CGD providers bill bi-monthly; clearing online before the due date prevents late-payment charges or supply suspension notices.",
      "Going on a long trip? Close the main PNG isolation valve near the meter and verify no bills are left overdue.",
      "Keep your mobile number linked to the BP account so meter-reading reminders and due-date SMS alerts reach you on time.",
      "Never hang clothes, pans, or heavy objects on PNG copper/steel pipes or flex hoses.",
    ],
    highlights: {
      eyebrow: "Consumption & Safety Info",
      heading: "Managing piped gas billing cycles & kitchen safety",
      subheading: "Practical checks for accurate SCM metering and uninterrupted household PNG supply.",
      items: [
        {
          title: "Actual vs Provisional Billing",
          text: "Submit self-meter photo readings via your CGD provider's app whenever you miss a reader visit to avoid estimated invoices.",
        },
        {
          title: "Bi-Monthly Due-Date Planning",
          text: "Because most city gas distributors bill every two months, setting a calendar reminder prevents surprise overdue surcharges.",
        },
        {
          title: "Flexible Hose & Valve Checks",
          text: "Have your CGD provider inspect copper/rubber connectors periodically and replace worn hoses per manufacturer safety guidance.",
        },
      ],
    },
    paymentGuidance: {
      heading: "Piped Gas Payment Status & Confirmation",
      subheading: "Track your PNG settlement safely across CGD billing networks.",
      success: "Payment is confirmed and credited against your BP/Customer Number. Save the reference until your next invoice reflects zero arrears.",
      pending: "Wait for status confirmation before paying again so you don't trigger a duplicate credit on your gas account.",
      failed: "If the gas provider declines the transaction after debit, eligible reversals return to the original payment method per bank timelines.",
      importantNotes: [
        "Always check the fetched consumer name and BP number before authorising payment.",
        "In case of a gas leak smell, shut the isolation valve, avoid electrical switches, open ventilation, and call your CGD emergency helpline.",
        "Keep paid PNG receipts handy when relocating or handing over a rented apartment.",
      ],
    },
    faqsTitle: "Common questions about piped gas bill payment",
    faqs: [
      {
        question: "What is SCM on my piped gas bill?",
        answer:
          "SCM stands for Standard Cubic Metre—the unit used by CGD companies to measure the volume of natural gas consumed through your meter, adjusted for standard temperature and pressure.",
      },
      {
        question: "Why did I receive an estimated or provisional PNG bill?",
        answer:
          "When a meter reader cannot access your kitchen during the reading window, providers generate a provisional bill based on historical usage. It adjusts automatically after the next actual reading.",
      },
      {
        question: "Where do I find my BP / Consumer Number?",
        answer:
          "Look at the top section of your paper/email PNG invoice, your SMS bill alerts, or the welcome kit/app provided during pipeline installation.",
      },
      {
        question: "Can I pay a PNG bill after the due date?",
        answer:
          "Yes, overdue bills can usually still be paid online, though the provider may add a late-payment charge or minimum interest in the fetched amount or next invoice.",
      },
      {
        question: "What should I do when shifting out of a rented flat with PNG?",
        answer:
          "Clear all pending dues, submit a final meter reading request with your CGD provider, and confirm account transfer or temporary disconnection with your landlord.",
      },
      {
        question: "Is PNG safer than LPG?",
        answer:
          "Both are safe when maintained properly. Natural gas is lighter than air and tends to disperse upward in a ventilated kitchen, whereas leaked LPG settles lower near the floor. Follow your provider's annual hose/valve checks either way.",
      },
      {
        question: "Can I submit a self-meter reading if no one visited my home?",
        answer:
          "Most major CGD providers offer a self-reading upload option in their mobile app or portal where you enter the displayed digits and upload a clear meter photo.",
      },
      {
        question: "What is the minimum or fixed charge on a PNG bill?",
        answer:
          "If gas consumption is zero or very low during a cycle, some distributors still levy a minimum monthly service charge or meter-related fee per tariff terms.",
      },
      {
        question: "How long does it take for an online PNG payment to reflect?",
        answer:
          "BBPS-connected CGD billers typically update status within hours, though ledger confirmation may occasionally take up to 1–2 working days.",
      },
    ],
  },

  broadband: {
    eyebrow: "Internet & Telephone Guide",
    heading: "Broadband, Fiber & Landline Bill Payments",
    intro:
      "Clear monthly home or office broadband and landline invoices online before the due date to prevent speed throttling or temporary disconnection. Check your billing cycle, Fair Usage Policy (FUP) data limits, and bundled OTT perks.",
    image: "/image/broadband-vec.jpg",
    imageAlt: "Broadband fiber internet and landline bill payment",
    tool: "broadband",
    cardsTitle: "Internet & Landline Billing Essentials",
    cardsSubtitle:
      "Supported ISPs include major fiber, broadband, and telecom providers such as Airtel Xstream, JioFiber, BSNL, ACT Fibernet, Hathway, and Tata Play Fiber.",
    cards: [
      {
        title: "Account / Landline / DSL ID",
        tag: "Billing ID",
        text: "Use your ISP's account number, registered landline number (with STD code), or broadband customer ID to fetch bills.",
      },
      {
        title: "Symmetrical Fiber Speeds",
        tag: "Upload & Download",
        text: "Fiber (FTTH) plans typically offer matching upload and download speeds—ideal for video calls, cloud backups, and streaming.",
      },
      {
        title: "FUP & Unlimited Data Caps",
        tag: "Data Limit",
        text: "Most 'unlimited' plans apply a high-speed FUP quota (commonly 3.3 TB/month), after which speed reduces until the next cycle.",
      },
      {
        title: "Bundled Voice & OTT Plans",
        tag: "Combos",
        text: "Check whether your monthly invoice includes unlimited landline calling, static IP charges, router rentals, or bundled OTT subscriptions.",
      },
    ],
    comparison: {
      heading: "Fiber (FTTH) vs DSL / Copper vs Fixed Wireless",
      subheading: "Understand the difference between broadband technologies serving Indian homes.",
      columns: ["Fiber (FTTH)", "DSL / Copper", "Fixed Wireless (AirFiber)"],
      rows: [
        { feature: "Typical speed consistency", values: ["Very high & stable", "Moderate; drops with distance", "Good (depends on 5G/signal)"] },
        { feature: "Symmetrical upload speeds", values: [true, false, "Often lower upload than download"] },
        { feature: "Weather interference risk", values: ["Very low", "Low to moderate", "Moderate in heavy rain/obstructions"] },
        { feature: "Latency for gaming & calls", values: ["Lowest", "Moderate", "Low to moderate"] },
      ],
    },
    stepsTitle: "How to Pay Your Broadband or Landline Bill",
    steps: [
      {
        title: "Select Your ISP / Telecom Provider",
        text: "Choose your internet or landline company (e.g. Airtel, Jio, BSNL, ACT Fibernet, Excitel, or Hathway).",
      },
      {
        title: "Enter Account or Landline Number",
        text: "For landline bills, include the STD code if requested by your provider (without leading spaces).",
      },
      {
        title: "Verify Fetched Invoice Amount",
        text: "Confirm the subscriber name, billing period, due date, and GST-inclusive payable amount.",
      },
      {
        title: "Complete Payment & Save Receipt",
        text: "Keep the digital receipt and allow a few minutes for throttled or suspended lines to reconnect automatically.",
      },
    ],
    tipsTitle: "Troubleshooting & Plan Tips",
    tips: [
      "Remember that advertised speeds are up to Mbps on wired LAN—real-world Wi-Fi speed depends on 2.4GHz vs 5GHz bands, walls, and router placement.",
      "Review GST invoice line items annually to remove optional add-ons (like static IP or unused OTT packs) you no longer need.",
      "If your connection remains paused after clearing an overdue bill, restart your router/ONT once after 10 minutes.",
      "Want a brand-new Airtel or Jio broadband connection instead of paying a bill? Visit the Wi-Fi Connection page in the Utility Bill menu.",
      "Check annual/semi-annual ISP billing discounts if you plan to stay at the same address.",
      "Pay at least a day before the due date to avoid automated late-payment penalties or service pauses during workdays.",
    ],
    highlights: {
      eyebrow: "Speed, FUP & Billing Info",
      heading: "Getting consistent performance from your broadband plan",
      subheading: "Useful checks covering internet speeds, GST invoices, and bundled add-ons.",
      items: [
        {
          title: "2.4 GHz vs 5 GHz Wi-Fi Bands",
          text: "Use 5 GHz for faster work calls and 4K streaming near the router; switch to 2.4 GHz for longer reach through thicker interior walls.",
        },
        {
          title: "Business GST Invoices",
          text: "Keep monthly paid broadband receipts handy if claiming work-from-home reimbursements or GST input credits on business connections.",
        },
        {
          title: "Bundled OTT & Voice Check",
          text: "Audit your broadband invoice for included OTT memberships or landline calling so you avoid paying twice on separate apps.",
        },
      ],
    },
    paymentGuidance: {
      heading: "Broadband & Landline Payment Status Guide",
      subheading: "What happens after you clear a monthly internet or telephone bill.",
      success: "Payment is confirmed and routed to your ISP. Restart your router/ONT if an overdue or throttled line hasn't resumed after 10–15 minutes.",
      pending: "Do not pay the same account again immediately—wait for ISP/bank confirmation inside your transaction history.",
      failed: "If payment is declined or times out after debit, eligible reversals return to your original payment source per bank timelines.",
      importantNotes: [
        "Verify the fetched subscriber name and STD/account number carefully before paying.",
        "Pay 24 hours ahead of the due date to prevent automated line pauses during workdays.",
        "Looking for a brand-new Airtel or Jio home connection? Use the Wi-Fi Connection page under Recharge & Bills.",
      ],
    },
    faqsTitle: "Common questions about broadband & landline bills",
    faqs: [
      {
        question: "Do I need to enter the STD code for landline bill payments?",
        answer:
          "Many providers such as BSNL or Airtel ask for STD code + landline number (or a dedicated account/DSL ID). Follow the prompt shown after selecting your provider.",
      },
      {
        question: "What does FUP mean on my broadband plan?",
        answer:
          "Fair Usage Policy (FUP) sets a high-speed data ceiling each month (for example, 1 TB or 3.3 TB). After crossing it, your connection keeps working at a reduced speed until the next cycle.",
      },
      {
        question: "My broadband stopped working after I paid an overdue bill. What should I do?",
        answer:
          "Wait 10–15 minutes for the ISP system to reactivate your line, then reboot your Wi-Fi router/ONT. Keep your payment receipt handy if you need to contact the ISP.",
      },
      {
        question: "Why does Wi-Fi feel slower than my plan speed?",
        answer:
          "Switch nearby devices to the 5GHz network instead of 2.4GHz, place the router centrally away from thick concrete walls, or test with an Ethernet cable to confirm the ISP line speed.",
      },
      {
        question: "Can I pay someone else's broadband bill?",
        answer:
          "Yes—just select the right ISP and enter their account/landline number, verify the displayed customer name, and confirm the amount.",
      },
      {
        question: "Does broadband bill payment cover prepaid fiber plans?",
        answer:
          "Support varies by ISP. Check whether your provider appears under Broadband Bill Fetch or requires recharging directly inside its prepaid renewal flow.",
      },
      {
        question: "What is the difference between Broadband Account ID and Landline Number?",
        answer:
          "Your Broadband Account/Customer ID is issued specifically for billing, while the Landline Number identifies the voice line. Some ISPs accept either—always confirm which field your biller expects.",
      },
      {
        question: "Are GST charges included in the fetched broadband bill?",
        answer:
          "Yes, ISP postpaid invoices normally include applicable GST in the total payable amount fetched online—verify the breakdown inside your provider's PDF invoice if needed.",
      },
      {
        question: "Can I avoid late-payment charges on monthly internet bills?",
        answer:
          "Paying at least a day before the printed due date helps clear settlement before automated ISP late-fee or temporary-suspension triggers run.",
      },
    ],
  },

  cylinder: {
    eyebrow: "Domestic LPG Refill Guide",
    heading: "Book LPG Cylinder Refill & Track Delivery",
    intro:
      "Place a domestic LPG gas cylinder refill request online using your registered LPG ID or mobile number with major distributors—no waiting on IVR phone queues.",
    image: "/image/lpg-cylinder.jpg",
    imageAlt: "Book domestic LPG gas cylinder refill online",
    cardsTitle: "LPG Distributors & Refill Basics",
    cardsSubtitle:
      "Commonly supported domestic LPG providers include Indane (IOCL), Bharat Gas (BPCL), and HP Gas (HPCL).",
    cards: [
      {
        title: "Indane, Bharat & HP Gas",
        tag: "Major Agencies",
        text: "Select your distributor and identify your connection using your 17-digit LPG ID, Consumer ID, or registered mobile number.",
      },
      {
        title: "Booking Reference & DAC",
        tag: "Delivery OTP",
        text: "After booking, keep your booking reference and Delivery Authentication Code (DAC) handy to verify handover with the delivery staff.",
      },
      {
        title: "Refill Gap & Annual Quota",
        tag: "Rules",
        text: "Agencies typically apply a minimum gap between consecutive bookings and track subsidised vs non-subsidised cylinders annually.",
      },
      {
        title: "DBTL / Subsidy Awareness",
        tag: "Pahal / DBT",
        text: "Eligible domestic subsidy (where applicable) is credited directly to your Aadhaar-seeded bank account by the government/oil company.",
      },
    ],
    comparison: {
      heading: "LPG Cylinder Booking Options Compared",
      subheading: "Understand the difference between single-cylinder and DBC (double-bottle) setups.",
      columns: ["Single Cylinder (SBC)", "Double Cylinder (DBC)"],
      rows: [
        { feature: "Backup when gas runs out", values: [false, true] },
        { feature: "Security deposit required", values: ["Lower (1 cylinder)", "Higher (2 cylinders)"] },
        { feature: "Kitchen storage needed", values: ["1 cylinder spot", "Space for 1 active + 1 spare"] },
        { feature: "Best suited for", values: ["Light cooking / solo homes", "Families wanting uninterrupted cooking"] },
      ],
    },
    stepsTitle: "How to Book Your LPG Cylinder Online",
    steps: [
      {
        title: "Select Your LPG Provider",
        text: "Choose Indane, Bharat Gas, or HP Gas matching your domestic gas passbook (blue book).",
      },
      {
        title: "Enter Consumer ID / LPG ID",
        text: "Provide the 17-digit LPG ID or registered mobile number linked to your gas agency account.",
      },
      {
        title: "Verify Distributor & Amount",
        text: "Check your consumer name, linked agency/distributor name, and displayed booking amount (where prepaid).",
      },
      {
        title: "Confirm & Save Booking Number",
        text: "Save the booking confirmation ID and watch for agency SMS updates containing the delivery date and DAC OTP.",
      },
    ],
    tipsTitle: "Delivery, Safety & KYC Reminders",
    tips: [
      "Always inspect the company seal, check the cylinder weight if unsure, and verify there is no leakage before accepting delivery.",
      "Do NOT share the Delivery Authentication Code (DAC) until the cylinder actually reaches your doorstep.",
      "Complete mandatory distributor eKYC when notified so future refill bookings and any eligible subsidy credits remain uninterrupted.",
      "Check the stamped expiry/due-test date code on the cylinder collar (e.g. A-28, B-29) and replace the rubber safety hose every 5 years.",
      "Remember that cylinder price changes periodically on the 1st of the month based on prevailing oil-marketing company rates.",
      "Booking a refill a few days before your cylinder runs empty leaves comfortable buffer for local distributor delivery schedules.",
    ],
    highlights: {
      eyebrow: "Refill, Delivery & KYC",
      heading: "Smooth domestic LPG booking & doorstep handover",
      subheading: "Key reminders covering agency dispatch, seal inspection, and cylinder safety.",
      items: [
        {
          title: "Refill Booking Window",
          text: "Place your request a few days before running empty, while keeping your distributor's minimum gap between refills in mind.",
        },
        {
          title: "Mandatory Distributor eKYC",
          text: "Keep Aadhaar/biometric eKYC updated with your gas agency when requested so refill requests and eligible DBTL credits continue smoothly.",
        },
        {
          title: "Seal & Weight Inspection",
          text: "Inspect the safety cap seal, O-ring, and valve for leaks before handing over the DAC OTP to delivery personnel.",
        },
      ],
    },
    paymentGuidance: {
      heading: "LPG Booking Status, Confirmation & Reversals",
      subheading: "Track your refill request from online booking to agency dispatch.",
      success: "Your booking request is confirmed. Save the booking reference ID and watch for agency SMS updates with the delivery date and DAC OTP.",
      pending: "Do not place a duplicate refill booking immediately—wait for status confirmation from the distributor/oil marketing company.",
      failed: "If a prepaid booking fails after payment debit, eligible reversals return to your original payment method per bank timelines.",
      importantNotes: [
        "Verify your consumer name, registered mobile number, and linked distributor agency before confirming.",
        "Share your Delivery Authentication Code (DAC) only at the doorstep once you inspect and receive the sealed cylinder.",
        "Check the stamped due-test date on the cylinder collar and replace kitchen rubber safety hoses periodically.",
      ],
    },
    faqsTitle: "Common questions about LPG cylinder booking",
    faqs: [
      {
        question: "Where do I find my 17-digit LPG ID?",
        answer:
          "Look inside your gas connection passbook (blue book), on a previous cash memo/invoice from your gas agency, or inside your LPG provider's official portal/app.",
      },
      {
        question: "How long does cylinder delivery take after booking?",
        answer:
          "Delivery timelines depend on your local gas agency's stock and route schedule—typically within 1 to 3 working days in urban areas, though peak periods can take longer.",
      },
      {
        question: "What is the DAC (Delivery Authentication Code)?",
        answer:
          "DAC is a one-time code sent by SMS to your registered mobile number after booking. Share it with the delivery person only upon receiving the sealed cylinder.",
      },
      {
        question: "Why does the system block me from booking another cylinder too soon?",
        answer:
          "Distributors enforce a minimum cooling-off gap between consecutive refill bookings (often around 15–21 days for domestic connections) to prevent misuse.",
      },
      {
        question: "How do I receive any eligible LPG subsidy?",
        answer:
          "Eligible subsidies under DBTL/Pahal are credited directly to your linked bank account after delivery confirmation—ensure your Aadhaar/bank seeding and distributor eKYC are up to date.",
      },
      {
        question: "What if I want to pay cash on delivery instead of prepaid booking?",
        answer:
          "Depending on the supported booking option and agency rules, either pay online at booking or verify whether pay-on-delivery is permitted by your distributor.",
      },
      {
        question: "What should I check when the gas cylinder arrives at home?",
        answer:
          "Check that the tamper-evident seal is intact, confirm the cylinder shows no hiss or smell near the valve, and verify the bill/cash memo matches your booking reference.",
      },
      {
        question: "Can I book an LPG cylinder if I am using a family member's registered number?",
        answer:
          "Yes, enter the registered consumer details accurately—just note that the booking confirmation SMS and DAC OTP will go to the mobile number registered with the gas agency.",
      },
      {
        question: "What should I do if I smell gas from a newly delivered cylinder?",
        answer:
          "Do not light flames or flip electrical switches. Put the safety cap back on if possible, move the cylinder to an open well-ventilated area, and call your distributor's emergency helpline immediately.",
      },
    ],
  },

  ott: {
    eyebrow: "Streaming & Subscriptions Guide",
    heading: "OTT Subscriptions, Plans & Smart Renewals",
    intro:
      "Renew or pay for eligible streaming subscriptions from one place without scrambling across different apps before movie night. Reviewing screen limits, video resolution, ad-tiers, and auto-renewal dates helps you spend only on what you watch.",
    image: "/service-providers/subscription/netflix.svg",
    imageAlt: "OTT streaming subscription renewal and plan comparison",
    cardsTitle: "What to Check Before Choosing an OTT Plan",
    cardsSubtitle:
      "Major streaming platforms differ across device limits, video quality, sports rights, and bundled telecom offers.",
    cards: [
      {
        title: "Device & Screen Limits",
        tag: "Simultaneous Play",
        text: "Entry plans often limit viewing to 1 mobile screen, while standard/premium tiers allow 2–4 simultaneous TV, laptop, or phone streams.",
      },
      {
        title: "Resolution (HD vs 4K HDR)",
        tag: "Video Quality",
        text: "Match your plan to your TV—paying for 4K Ultra HD only adds value on compatible 4K TVs with stable 25 Mbps+ broadband.",
      },
      {
        title: "Ad-Supported vs Ad-Free",
        tag: "Experience",
        text: "Lower-priced tiers may include ads during movies, shows, or live sports; check whether offline downloads are included.",
      },
      {
        title: "Telecom & Broadband Bundles",
        tag: "Save Double Pay",
        text: "Before renewing separately, check if your existing mobile, DTH, or fiber broadband plan already includes that OTT app.",
      },
    ],
    comparison: {
      heading: "Monthly vs Quarterly vs Annual OTT Subscriptions",
      subheading: "Pick a renewal frequency based on how consistently you watch each platform.",
      columns: ["Monthly Plan", "Quarterly Plan", "Annual Plan"],
      rows: [
        { feature: "Effective monthly price", values: ["Highest", "Moderate", "Usually lowest"] },
        { feature: "Flexibility to pause or switch", values: ["High (cancel anytime)", "Moderate", "Low (paid upfront)"] },
        { feature: "Renewal tracking effort", values: ["Every 30 days", "Every 3 months", "Once a year"] },
        { feature: "Best suited for", values: ["Short series or one-month binges", "Cricket/sports seasons", "Everyday family streaming"] },
      ],
    },
    stepsTitle: "How to Pay or Renew an OTT Subscription",
    steps: [
      {
        title: "Choose the Streaming Platform",
        text: "Pick the supported OTT service you wish to purchase or renew from the list.",
      },
      {
        title: "Enter Registered Mobile / Email",
        text: "Provide the exact mobile number, email, or customer ID linked to your streaming account so validity attaches cleanly.",
      },
      {
        title: "Confirm Plan Tier & Amount",
        text: "Verify resolution, screen count, validity period, and whether the plan is ad-supported before confirming.",
      },
      {
        title: "Verify Activation Inside the App",
        text: "Log out and back into the streaming app if renewed benefits don't show instantly, and save the payment reference.",
      },
    ],
    tipsTitle: "Smart Subscription Management Tips",
    tips: [
      "Audit your active OTT apps every quarter—pausing platforms you haven't opened in 30 days easily cuts recurring spend.",
      "Double-check whether auto-renew (UPI AutoPay or card mandate) is active on another app so you don't pay twice for the same cycle.",
      "Check account-sharing rules: several streaming platforms now restrict simultaneous streams to devices in the same household.",
      "For live sports tournaments, compare standalone sports passes against full entertainment bundles before upgrading.",
      "Always keep the receipt and verify that your email/phone matches your existing profile—especially on email-based logins.",
      "Use strong, unique passwords and log out of hotel or shared smart TVs after travelling.",
    ],
    highlights: {
      eyebrow: "Renewals & Account Tips",
      heading: "Managing OTT memberships without double billing",
      subheading: "Simple checks for screen limits, streaming quality, and subscription hygiene.",
      items: [
        {
          title: "Household Sharing Policies",
          text: "Confirm whether your chosen tier permits multiple homes or limits playback to devices connected to one primary Wi-Fi household.",
        },
        {
          title: "Offline Download Limits",
          text: "Frequent travellers should verify whether ad-supported tiers permit mobile downloads for flights or train journeys.",
        },
        {
          title: "Bundle vs Standalone Math",
          text: "Check existing mobile, DTH, and fiber plans before renewing separately to prevent overlapping memberships on the same app.",
        },
      ],
    },
    paymentGuidance: {
      heading: "OTT Subscription Status & Activation Guidance",
      subheading: "Understand confirmation timing and renewal checks after payment.",
      success: "Payment is confirmed. Open the streaming app logged in with the exact same mobile number or email ID—sign out and back in if the renewed badge delays.",
      pending: "Do not pay twice right away—wait for final confirmation from the payment provider and streaming platform.",
      failed: "If payment is declined or fails to activate after debit, eligible reversals return to your original payment source per bank timelines.",
      importantNotes: [
        "Verify the exact registered email or mobile number before paying—activated digital packs typically cannot be moved between accounts.",
        "Check your UPI AutoPay or card mandates if switching from auto-renewal to manual renewal.",
        "Keep your transaction ID handy if contacting support regarding a pending activation.",
      ],
    },
    faqsTitle: "Common questions about OTT subscriptions",
    faqs: [
      {
        question: "Why didn't my renewed OTT plan activate immediately?",
        answer:
          "Sign out and log back into the streaming app, confirm you used the exact same registered mobile number or email ID, and wait a few minutes for the provider to sync.",
      },
      {
        question: "Can I upgrade from a Mobile-only plan to a TV/4K plan later?",
        answer:
          "Most OTT platforms let you upgrade inside your account settings, adjusting validity or charging the pro-rated difference depending on their billing policy.",
      },
      {
        question: "Should I check my mobile or Wi-Fi plan before buying an OTT pack?",
        answer:
          "Yes! Many prepaid, postpaid, DTH, and fiber broadband plans bundle complimentary OTT memberships, helping you avoid paying twice.",
      },
      {
        question: "Are OTT subscription payments refundable once activated?",
        answer:
          "Digital entertainment subscriptions are generally non-refundable once activated or redeemed, though auto-renewal cancellations stop future billing cycles.",
      },
      {
        question: "How much internet speed do I need for smooth HD or 4K streaming?",
        answer:
          "As a rough guide, 5–10 Mbps per screen handles HD streaming well, while 25 Mbps+ per screen is recommended for reliable 4K Ultra HD playback.",
      },
      {
        question: "What if I accidentally paid using the wrong email or phone number?",
        answer:
          "Contact the streaming provider's support immediately with your payment receipt and account details, though activated digital packs cannot always be moved between accounts.",
      },
      {
        question: "What is the difference between ad-supported and ad-free OTT plans?",
        answer:
          "Ad-supported tiers cost less monthly but show short commercial breaks during content; ad-free tiers remove most on-demand ads (live sports may still carry broadcast ads).",
      },
      {
        question: "How do I avoid paying for unused OTT apps every month?",
        answer:
          "Review active subscriptions and UPI/card auto-pay mandates every couple of months, and pause apps you aren't currently watching until a new season drops.",
      },
      {
        question: "Can I watch OTT content on my smart TV if I only buy a mobile plan?",
        answer:
          "No—mobile-only tiers usually restrict playback to smartphones and tablets and block casting or smart TV apps. Choose a standard or premium tier for TV viewing.",
      },
    ],
  },

  "digital-gold": {
    eyebrow: "Digital Precious Metal Guide",
    heading: "Digital Gold Buying, Purity, Storage & Redemption",
    intro:
      "Digital gold offers a convenient way to purchase small, flexible amounts of partner-backed gold online without arranging a bank locker upfront. Understand karat purity, GST, buy-sell spreads, and redemption terms before placing any order.",
    image: "/digital-gold-silver/detail-real/gold-hero.jpg",
    imageAlt: "Illustrative photograph of gold bullion bars and coins",
    cardsTitle: "Key Pillars of Digital Gold",
    cardsSubtitle:
      "Exact availability, live quotes, taxes, and delivery rules are governed by the participating partner provider.",
    cards: [
      {
        title: "24K Fine Gold Standard",
        tag: "Purity",
        text: "Partner-backed digital gold typically represents 24K (99.9% or 99.99% fine) gold—confirm the exact standard inside partner disclosures.",
      },
      {
        title: "Vault-Backed Holdings",
        tag: "Storage",
        text: "Equivalent physical gold is generally held by the partner's appointed custodian in insured vaults rather than stored at home.",
      },
      {
        title: "Amount or Gram Purchases",
        tag: "Flexible",
        text: "Purchase small ticket sizes starting from eligible minimum rupee amounts or exact gram weights based on live partner pricing.",
      },
      {
        title: "Sell or Coin Delivery",
        tag: "Liquidity",
        text: "Sell holdings back at prevailing live buyback quotes or opt for eligible physical coin/bar delivery where supported (fees apply).",
      },
    ],
    comparison: {
      heading: "Digital Gold vs Physical Gold Coins vs Jewellery",
      subheading: "Compare storage, making charges, and liquidity before choosing how to hold gold.",
      columns: ["Digital Gold", "Gold Coins / Bars", "Gold Jewellery"],
      rows: [
        { feature: "Typical purity", values: ["24K (99.9% / 99.99%)*", "24K (hallmarked)", "Usually 22K / 18K"] },
        { feature: "Home safe / locker needed", values: [false, true, true] },
        { feature: "Jewellery making charges", values: ["None while held digitally", "Minting charges apply", "Often 8%–25%+ extra"] },
        { feature: "Buy-sell spread & GST", values: ["Applicable on partner quotes", "GST + minting margin", "GST + making deduction on resale"] },
      ],
    },
    stepsTitle: "How Digital Gold Transactions Work",
    steps: [
      {
        title: "Enter Purchase Amount",
        text: "Provide customer details and the rupee amount or value you wish to explore for digital gold.",
      },
      {
        title: "Review Live Quote & GST",
        text: "Check the partner's live buy price per gram, applicable GST, and resulting gram weight before confirming.",
      },
      {
        title: "Complete Payment & Vault Allocation",
        text: "Once settled, the purchased gram weight is credited to your digital holdings ledger with a transaction invoice.",
      },
      {
        title: "Hold, Sell or Redeem",
        text: "Track value over time, sell back at live partner buyback quotes, or request eligible physical delivery subject to partner terms.",
      },
    ],
    tipsTitle: "Smart Digital Gold Awareness Checks",
    tips: [
      "Always inspect both the buy price and sell price—short-term buying and selling loses out to GST plus the buy-sell spread.",
      "Review minimum holding periods or minimum gram thresholds required before physical coin delivery or selling.",
      "Keep digital purchase invoices for personal record-keeping and capital-gains tax calculation.",
      "Verify whether the partner charges storage fees after a certain holding duration.",
      "Remember that gold prices fluctuate daily with global bullion rates and rupee exchange rates—returns are never guaranteed.",
      "Use the main Digital Gold & Silver overview page for SIP estimation and metal comparison.",
    ],
    paymentGuidance: {
      heading: "Digital Gold Order Status & Important Disclosures",
      subheading: "Understand settlement and pricing locks on precious-metal orders.",
      success: "Order confirmed with exact purchased grams and tax invoice reference stored in your account.",
      pending: "Do not submit a duplicate order immediately—wait for partner confirmation because bullion quotes lock for short intervals.",
      failed: "If payment fails or the partner quote expires after debit, eligible reversals follow bank/payment-provider timelines.",
      importantNotes: [
        "Digital gold is market-linked and carries price risk; finUnique does not guarantee returns or fixed appreciation.",
        "Applicable GST, minting charges for delivery, and capital-gains taxes follow prevailing Indian laws and partner disclosures.",
        "Never share OTPs or PINs with anyone promising bonus gold, guaranteed doubling, or zero-GST schemes.",
      ],
    },
    faqsTitle: "Common questions about digital gold",
    faqs: [
      {
        question: "What purity is digital gold typically issued in?",
        answer:
          "Partner-backed digital gold generally represents 24K (99.9% or 99.99% fine) investment-grade gold—always check the exact certificate standard in the partner's terms before buying.",
      },
      {
        question: "Why is the sell rate lower than the buy rate?",
        answer:
          "The gap reflects the partner's buy-sell spread along with applicable taxes (such as GST added on purchase). Check both rates before placing an order.",
      },
      {
        question: "Do I need a physical bank locker to store digital gold?",
        answer:
          "No. Holdings stay recorded digitally in your account and are backed by physical bullion held in partner-appointed vaults, eliminating immediate locker worries.",
      },
      {
        question: "Can I convert digital gold into physical coins or bars?",
        answer:
          "Where supported by the partner, holdings meeting the minimum gram threshold can be redeemed for physical coins or bars. Minting, packaging, and delivery fees usually apply.",
      },
      {
        question: "Is GST charged when buying digital gold?",
        answer:
          "Yes, applicable GST is normally levied on digital gold purchases as per prevailing Indian tax rules—verify the exact tax line on the order preview.",
      },
      {
        question: "Are digital gold returns guaranteed?",
        answer:
          "No. Gold prices move with global markets, currency shifts, and demand, so values can go up or down at any time.",
      },
      {
        question: "Can I sell my digital gold back online?",
        answer:
          "Yes, eligible sell requests can be placed through the participating partner flow, with net proceeds settled to your verified bank account/UPI per partner timelines.",
      },
      {
        question: "Is digital gold regulated the same way as mutual funds or SGBs?",
        answer:
          "No. Digital gold is a partner-offered bullion product governed by commercial partner terms, vault audit practices, and applicable consumer/tax laws rather than mutual fund regulations.",
      },
      {
        question: "Why should I save my purchase invoices?",
        answer:
          "Invoices confirm exact gram weight, unit price, GST paid, and purchase date—essential for tracking holdings and calculating any applicable capital-gains tax upon sale.",
      },
    ],
  },

  "digital-silver": {
    eyebrow: "Digital Precious Metal Guide",
    heading: "Digital Silver Buying, Purity, Storage & Redemption",
    intro:
      "Digital silver lets you accumulate partner-backed silver incrementally without storing bulky silver bars or coins at home. Review purity, GST, spread, and industrial market volatility before buying.",
    image: "/digital-gold-silver/detail-real/silver-hero.jpg",
    imageAlt: "Illustrative photograph of silver bullion coins",
    cardsTitle: "Key Pillars of Digital Silver",
    cardsSubtitle:
      "Live pricing, custody arrangements, and redemption rules depend on the participating partner provider.",
    cards: [
      {
        title: "99.9% Fine Silver Standard",
        tag: "Purity",
        text: "Digital silver products commonly represent 99.9% fine bullion silver—always verify exact assaying details in partner disclosures.",
      },
      {
        title: "No Tarnish or Bulk Storage",
        tag: "Convenience",
        text: "Silver oxidises over time and takes more space than gold per rupee; vault-backed digital storage avoids handling and tarnish.",
      },
      {
        title: "Small-Ticket Accumulation",
        tag: "Accessible",
        text: "Build exposure gradually using modest rupee amounts instead of paying large upfront coin/bar premiums.",
      },
      {
        title: "Sell or Physical Bar Option",
        tag: "Redemption",
        text: "Sell digitally at partner buyback quotes or redeem eligible weights for physical bars/coins where offered (minting fees apply).",
      },
    ],
    comparison: {
      heading: "Digital Silver vs Digital Gold",
      subheading: "Understand key differences in price volatility, storage, and tax behaviour.",
      columns: ["Digital Silver", "Digital Gold"],
      rows: [
        { feature: "Typical purity", values: ["99.9% fine silver*", "24K (99.9% / 99.99% fine)*"] },
        { feature: "Price volatility", values: ["Generally higher swings", "Relatively steadier historically"] },
        { feature: "Industrial demand impact", values: ["Strong (solar, electronics, EVs)", "Lower (mostly investment & jewellery)"] },
        { feature: "Physical bulk per ₹1 lakh", values: ["Much heavier & bulkier", "Compact & easy to store"] },
      ],
    },
    stepsTitle: "How Digital Silver Purchases Work",
    steps: [
      {
        title: "Enter Details & Amount",
        text: "Provide your customer details and the rupee value you plan to allocate toward digital silver.",
      },
      {
        title: "Inspect Buy Rate, GST & Grams",
        text: "Check the displayed live silver quote, applicable GST, and estimated net grams before proceeding.",
      },
      {
        title: "Secure Order Allocation",
        text: "After payment completes, the partner logs your silver weight against vault-backed inventory and issues a receipt.",
      },
      {
        title: "Monitor, Sell or Redeem",
        text: "Track value movements, liquidate back at prevailing sell quotes, or redeem eligible physical silver coins/bars where supported.",
      },
    ],
    tipsTitle: "Practical Notes for Digital Silver Buyers",
    tips: [
      "Silver prices tend to swing more sharply than gold because industrial demand plays a bigger role alongside investment flows.",
      "Compare the partner's buy-sell spread and GST carefully—frequent short-term trading erodes value quickly.",
      "Confirm minimum coin/bar weight and shipping charges if you ever plan to redeem physical silver.",
      "Store every purchase invoice for clear cost-basis records and applicable tax reporting.",
      "Keep holdings inside a sensible personal budget; market-linked precious metals do not guarantee profits.",
      "Visit the Digital Gold & Silver overview page to estimate long-term periodic SIP contributions.",
    ],
    paymentGuidance: {
      heading: "Digital Silver Order Status & Important Disclosures",
      subheading: "Key settlement and safety notes when transacting in digital silver.",
      success: "Order confirmed and recorded in grams with an invoice reference for your records.",
      pending: "Do not re-submit immediately—allow the partner quote confirmation to settle before taking further action.",
      failed: "If payment fails or the live quote times out after debit, eligible reversals return per bank/payment timelines.",
      importantNotes: [
        "Market-linked precious-metal prices fluctuate constantly; returns are not guaranteed by finUnique.",
        "GST, spreads, storage rules, and physical redemption charges are set by the participating partner provider.",
        "Never share OTPs or PINs with third parties claiming discounted bullion rates or guaranteed returns.",
      ],
    },
    faqsTitle: "Common questions about digital silver",
    faqs: [
      {
        question: "What purity is digital silver offered in?",
        answer:
          "Partner-backed digital silver typically represents 99.9% fine silver bullion—confirm the exact purity certificate details in the partner's disclosure.",
      },
      {
        question: "Why does digital silver fluctuate more than digital gold?",
        answer:
          "Silver has both investment demand and heavy industrial demand (solar panels, electronics, manufacturing), which often produces wider price swings than gold.",
      },
      {
        question: "Does digital silver avoid tarnishing and locker space?",
        answer:
          "Yes. Because equivalent physical bars stay inside partner-managed vaults, you don't worry about oxidation, cleaning, or storing bulky metal at home.",
      },
      {
        question: "Can I redeem physical silver coins or bars later?",
        answer:
          "Where supported by the partner, you can request physical delivery once minimum weight criteria are met—minting, assay packaging, and shipping fees apply.",
      },
      {
        question: "Why is the sell price different from the buy price?",
        answer:
          "Live buy and sell quotes include a partner buy-sell spread, and applicable GST is charged at purchase—review both numbers before ordering.",
      },
      {
        question: "How are proceeds settled when I sell digital silver?",
        answer:
          "Eligible sell orders are settled to your verified bank account or UPI ID within the participating partner's stated payout timeline.",
      },
      {
        question: "Are gains from digital silver guaranteed?",
        answer:
          "No. Silver is a market-linked commodity whose value can decline as well as rise.",
      },
      {
        question: "Is there a separate tax on selling digital silver?",
        answer:
          "Taxation depends on prevailing Indian income-tax rules for precious metals and your holding period. Retain all purchase and sale invoices or consult a tax advisor.",
      },
      {
        question: "Should I check storage terms before holding long term?",
        answer:
          "Yes—review the partner's policy on maximum free vault storage duration, any future custody fees, and delivery options before buying.",
      },
    ],
  },

  "cable-tv": {
    eyebrow: "Cable Television Guide",
    heading: "Local & National Cable TV Bill Payments",
    intro:
      "Renew your digital cable television subscription online using your Subscriber ID or Set-Top Box VC number with supported local MSOs and national cable operators—avoiding missed renewal dates or cash collections.",
    image: "/allservices/dishtv.webp",
    imageAlt: "Digital cable TV bill payment and set-top box renewal",
    cardsTitle: "Cable TV Subscription Basics",
    cardsSubtitle:
      "Keep your set-top box active with clear pack awareness across supported digital cable providers.",
    cards: [
      {
        title: "Subscriber / VC / Box ID",
        tag: "Identifier",
        text: "Your digital cable operator assigns a unique customer ID, VC number, or MAC/STB number printed on your monthly receipt or TV menu.",
      },
      {
        title: "Base NCF & Broadcaster Packs",
        tag: "Monthly Bill",
        text: "Just like DTH, cable bills include Network Capacity Fee (NCF), Free-to-Air channels, selected paid bouquets, and applicable GST.",
      },
      {
        title: "HD & Regional Add-Ons",
        tag: "Customisation",
        text: "Add or remove sports, movie, or regional HD channels through your Local Cable Operator (LCO) or MSO app before renewing.",
      },
      {
        title: "Digital Receipt Proof",
        tag: "Records",
        text: "Online receipts clearly record payment date, operator name, and transaction reference—helpful if your LCO updates ledgers manually.",
      },
    ],
    comparison: {
      heading: "Digital Cable TV vs DTH",
      subheading: "Understand the difference between wired cable and satellite television.",
      columns: ["Digital Cable TV", "DTH (Direct-to-Home)"],
      rows: [
        { feature: "Signal delivery", values: ["Coaxial / fiber cable from local operator", "Direct satellite dish on roof"] },
        { feature: "Heavy rain signal drops", values: ["Lower impact on wired cable", "Can dip briefly in heavy storms"] },
        { feature: "Pan-India portability", values: ["Tied to local operator area", "Easy to carry dish/box nationwide"] },
        { feature: "Support contact", values: ["Local Cable Operator (LCO) / MSO", "National DTH call centre & app"] },
      ],
    },
    stepsTitle: "How to Pay Your Cable TV Bill Online",
    steps: [
      {
        title: "Select Your Cable Operator / MSO",
        text: "Pick the supported national or regional cable operator supplying your set-top box.",
      },
      {
        title: "Enter Subscriber ID / VC Number",
        text: "Type the exact ID from your previous cable receipt or set-top box system info screen.",
      },
      {
        title: "Verify Name & Payable Amount",
        text: "Confirm the displayed subscriber name and monthly package amount (plus applicable GST).",
      },
      {
        title: "Complete Payment & Keep Box ON",
        text: "Save the receipt ID and leave the box powered ON if reactivation takes a few minutes.",
      },
    ],
    tipsTitle: "Cable TV Renewal Reminders",
    tips: [
      "Always verify whether your Local Cable Operator (LCO) requires a separate confirmation message after paying an MSO online.",
      "Review channel bouquets annually to drop channels nobody in the household watches.",
      "Save your monthly online receipt—especially helpful when switching packages or closing a rental home connection.",
      "If picture shows scrambled channels after renewal, switch off the set-top box power for 30 seconds and restart.",
    ],
    paymentGuidance: {
      heading: "Cable TV Payment Status & Confirmation",
      subheading: "Track renewal updates safely for digital cable accounts.",
      success: "Payment is confirmed. Retain the digital receipt and allow a short window for your cable operator to refresh your STB.",
      pending: "Avoid paying twice while status shows Pending—check transaction history after a few minutes.",
      failed: "If rejected by the cable operator after debit, eligible reversals return to your original payment source per bank timelines.",
      importantNotes: [
        "Double-check the Subscriber ID / VC number—payments applied to the wrong STB cannot usually be reversed online.",
        "Contact your Local Cable Operator (LCO) with the transaction receipt if channels stay inactive beyond 30 minutes.",
      ],
    },
    faqsTitle: "Common questions about cable TV bill payment",
    faqs: [
      {
        question: "Where do I find my cable TV Subscriber ID or VC number?",
        answer:
          "Check the sticker on the bottom/back of your set-top box, press Menu/Info on the remote, or look at your previous monthly bill from your cable operator.",
      },
      {
        question: "Why isn't my small local cable operator listed?",
        answer:
          "Only participating MSOs and cable networks integrated into the active bill directory appear online. Smaller independent operators may collect directly through their own portal or agent.",
      },
      {
        question: "My payment succeeded, so why are channels still off?",
        answer:
          "Restart the set-top box and leave it tuned to a home channel for 10–15 minutes. If it remains blocked, share your transaction receipt with your LCO to push an activation signal.",
      },
      {
        question: "Can I choose individual channels during bill payment?",
        answer:
          "Channel additions and removals are usually managed through your cable operator's portal, app, or LCO—online bill payment renews the active package total.",
      },
      {
        question: "Is GST included in my cable TV renewal amount?",
        answer:
          "Yes, regulated cable TV monthly charges normally include applicable GST; verify your operator's bill breakdown if unsure.",
      },
      {
        question: "What if I accidentally paid using the wrong Subscriber ID?",
        answer:
          "Contact your cable operator immediately with the digital receipt and both IDs, as completed credits to active boxes generally cannot be reversed online.",
      },
      {
        question: "Can I pay several months of cable TV fees together?",
        answer:
          "Advance multi-month payments depend on your specific MSO/LCO billing rules. Verify allowed amounts before confirming.",
      },
      {
        question: "Does cable TV payment work if my payment shows Pending?",
        answer:
          "Wait until the final status settles (Success or Failed) before trying again so you avoid paying twice for the same month.",
      },
    ],
  },

  "prepaid-meter": {
    eyebrow: "Smart Energy Guide",
    heading: "Prepaid Electricity Meter Recharge Online",
    intro:
      "Recharge supported prepaid electricity smart meters ahead of balance depletion so your home or shop stays powered without sudden auto-disconnection. Enter your meter or consumer ID carefully and confirm updates inside your utility app.",
    image: "/image/electricity-vect.webp",
    imageAlt: "Prepaid electricity smart meter recharge online guide",
    cardsTitle: "How Prepaid Smart Meters Work",
    cardsSubtitle:
      "Understand advance credit deductions, fixed charges, and emergency low-balance alerts.",
    cards: [
      {
        title: "Pay-As-You-Use Credit",
        tag: "Advance Top-Up",
        text: "You load rupee credit onto your meter in advance; kWh usage, fixed load charges, and taxes deduct daily automatically.",
      },
      {
        title: "Low-Balance SMS Alerts",
        tag: "Notifications",
        text: "Smart meters warn your registered mobile number when balance drops near threshold so you can recharge before power cuts.",
      },
      {
        title: "Daily Consumption Visibility",
        tag: "Smart Tracking",
        text: "Most utility smart-meter apps show hourly or daily usage spikes—handy for spotting heavy appliances early.",
      },
      {
        title: "No Late-Payment Penalty",
        tag: "Predictable",
        text: "Because credit is topped up upfront, prepaid connections avoid postpaid due-date surcharges (though negative balances pause supply).",
      },
    ],
    comparison: {
      heading: "Prepaid Smart Meter vs Conventional Postpaid Meter",
      subheading: "Key operational differences when recharging online.",
      columns: ["Prepaid Smart Meter", "Postpaid Meter"],
      rows: [
        { feature: "Payment model", values: ["Advance credit top-up", "Monthly bill after usage"] },
        { feature: "Automatic cut on zero credit", values: [true, false] },
        { feature: "Late-payment surcharge (LPS)", values: [false, "Applies after due date"] },
        { feature: "Token / remote credit sync", values: ["Syncs remotely or via token code", "Standard ledger bill credit"] },
      ],
    },
    stepsTitle: "How to Recharge Your Prepaid Electricity Meter",
    steps: [
      {
        title: "Select Your Electricity Board",
        text: "Choose the DISCOM managing your prepaid smart meter installation.",
      },
      {
        title: "Enter Meter / Consumer Number",
        text: "Provide the exact smart-meter number or prepaid consumer ID from your DISCOM welcome sheet or SMS.",
      },
      {
        title: "Verify Account & Choose Amount",
        text: "Confirm the displayed consumer name/address and enter an adequate recharge amount (cover any negative balance first).",
      },
      {
        title: "Confirm Remote Sync or Token",
        text: "Smart meters normally update remotely within minutes; older token meters provide a code to punch into the keypad.",
      },
    ],
    tipsTitle: "Prepaid Meter Best Practices",
    tips: [
      "Keep a small buffer balance ahead of weekends or holidays so high AC/heater use never drops credit below zero overnight.",
      "Keep your mobile number updated with the DISCOM so low-balance warning SMS alerts always reach you.",
      "Remember that daily fixed load charges still deduct even if you travel away with appliances turned off.",
      "If power remains disconnected after recharging a negative balance, wait 10–15 minutes for the DISCOM relay command to restore supply.",
    ],
    paymentGuidance: {
      heading: "Prepaid Meter Recharge Status & Reconnection",
      subheading: "Track credit sync safely across supported DISCOM smart meters.",
      success: "Recharge confirmed. Smart meters typically update balance remotely within minutes; save your transaction ID and any generated token.",
      pending: "Do not recharge twice right away—wait for final confirmation from the DISCOM and check your meter app or SMS.",
      failed: "If rejected after payment debit, eligible reversals return to your original payment source per bank timelines.",
      importantNotes: [
        "Confirm the fetched meter ID and consumer name carefully before completing payment.",
        "If supply does not reconnect automatically after covering a negative balance, contact your DISCOM smart-meter helpline with the payment receipt.",
      ],
    },
    faqsTitle: "Common questions about prepaid meter recharge",
    faqs: [
      {
        question: "How does a prepaid electricity meter differ from a postpaid bill?",
        answer:
          "With a prepaid meter you add advance balance before consuming power, whereas postpaid meters generate a bill after the monthly/bi-monthly cycle ends.",
      },
      {
        question: "What if my balance drops to zero at night or on a Sunday?",
        answer:
          "Many DISCOM smart meters include a grace or friendly-hours window that avoids night/holiday disconnection, though rules vary by state board—check your utility's policy and keep a buffer.",
      },
      {
        question: "My payment succeeded but the smart meter still shows old balance. Why?",
        answer:
          "Remote credit sync can take a few minutes depending on cellular signal at the meter. Check your DISCOM smart-meter app or wait 15 minutes before raising a query with the receipt.",
      },
      {
        question: "Why is balance reducing even when my house is locked?",
        answer:
          "DISCOMs still deduct daily pro-rata fixed load charges, meter rent, and applicable minimum fees even when kWh energy usage is zero.",
      },
      {
        question: "Do older prepaid meters need a recharge token code?",
        answer:
          "Yes, non-smart keypad prepaid meters require entering a multi-digit STS token generated after payment, whereas modern smart meters credit remotely over the network.",
      },
      {
        question: "Can I recharge if my meter already went into negative balance?",
        answer:
          "Yes—just ensure the recharge amount is larger than the negative balance plus enough positive buffer to trigger automatic power restoration.",
      },
      {
        question: "Should I use 'Electricity Bill' or 'Prepaid Meter' for my smart meter?",
        answer:
          "Use the Prepaid Meter service whenever your utility treats it as an advance-balance smart meter; postpaid Electricity Bill fetch applies to cycle-based invoices.",
      },
      {
        question: "Can I keep track of daily units consumed?",
        answer:
          "Most state DISCOM smart-meter mobile apps display daily kWh usage graphs, current remaining balance, and recharge history linked to your meter ID.",
      },
    ],
  },

  "upi-cashpoint": {
    eyebrow: "Assisted Cash Withdrawal",
    heading: "UPI Cashpoint: Cardless Cash via UPI",
    intro:
      "UPI Cashpoint enables eligible customers to withdraw cash at participating retail counters simply by scanning a UPI QR or authorising a UPI payment request—handy when you don't have a debit card or nearby ATM.",
    image: "/aeps/aeps1.png",
    imageAlt: "UPI Cashpoint cardless cash withdrawal at local counter",
    cardsTitle: "How UPI Cashpoint Helps Everyday Users & Retailers",
    cardsSubtitle:
      "Subject to partner availability, applicable withdrawal slabs, and verification guidelines.",
    cards: [
      {
        title: "Cardless Convenience",
        tag: "No ATM Card",
        text: "Use any eligible UPI-enabled smartphone app instead of carrying a physical debit card or finding an ATM.",
      },
      {
        title: "Guided Retail Counter",
        tag: "Assisted Flow",
        text: "Nearby service counters verify the confirmed digital payment before handing over equivalent cash.",
      },
      {
        title: "Slab & Limit Transparency",
        tag: "Clear Rules",
        text: "Per-transaction and daily/monthly withdrawal limits follow active partner and regulatory guidelines.",
      },
      {
        title: "Digital Audit Receipt",
        tag: "Traceable",
        text: "Both the customer's UPI app and retailer dashboard record a reference ID for every withdrawal attempt.",
      },
    ],
    comparison: {
      heading: "UPI Cashpoint vs ATM vs AePS Withdrawal",
      subheading: "Understand which cash-withdrawal option fits each situation.",
      columns: ["UPI Cashpoint", "Standard ATM", "AePS Counter"],
      rows: [
        { feature: "What the customer brings", values: ["UPI-enabled smartphone", "Physical Debit/ATM Card", "Aadhaar No. + Fingerprint"] },
        { feature: "Works without bank card", values: [true, false, true] },
        { feature: "Requires biometric scanner", values: [false, false, true] },
        { feature: "Best suited for", values: ["Cardless smartphone users", "Self-service high cash needs", "Customers without UPI or cards"] },
      ],
    },
    stepsTitle: "4 Steps for a Safe UPI Cashpoint Withdrawal",
    steps: [
      {
        title: "Confirm Counter Availability",
        text: "Verify the participating merchant has sufficient cash on hand for the requested withdrawal amount.",
      },
      {
        title: "Enter Request Details",
        text: "Provide the customer mobile number, eligible slab amount, and UPI details inside the supported flow.",
      },
      {
        title: "Approve in Your UPI App",
        text: "Verify the merchant's registered name and exact amount inside your UPI app before entering your UPI PIN.",
      },
      {
        title: "Receive Cash After Success",
        text: "Cash should only be handed over once the retailer portal confirms Success—keep the UPI reference ID.",
      },
    ],
    tipsTitle: "Safety & Failed-Payment Rules",
    tips: [
      "Remember your UPI PIN is ONLY needed when sending/authorising money—never enter it to 'accept' a refund.",
      "Do NOT hand over or accept cash based on a pending screen or edited SMS screenshot; verify Success inside the portal.",
      "If a UPI debit stays Pending or fails, allow bank/NPCI reversal timelines to resolve before repeating the request.",
      "Check applicable daily/monthly limits and any disclosed service charges before confirming.",
      "Save the transaction reference ID from both the UPI app and counter receipt for easy reconciliation.",
    ],
    highlights: {
      eyebrow: "Retailer & User Guidance",
      heading: "Safe assisted cash withdrawal without a debit card",
      subheading: "Key usage checks for smartphone customers and participating local counters.",
      items: [
        { title: "Customers With UPI Only", text: "Helpful when travelling without a physical ATM card or when nearby ATMs are out of cash." },
        { title: "Retail Counter Readiness", text: "Merchants confirm available cash drawer balance before accepting a UPI Cashpoint request." },
        { title: "Two-Sided Reference Trail", text: "Both the customer's UPI app and merchant transaction log capture a trackable reference ID." },
      ],
    },
    paymentGuidance: {
      heading: "UPI Cashpoint Status & Handover Rules",
      subheading: "Verify live settlement status before dispensing or receiving cash.",
      success: "Payment confirmed as Success inside the counter portal—safe to hand over the exact cash amount and share the receipt.",
      pending: "Do NOT release cash on a Pending status or screenshot. Wait for bank/UPI confirmation.",
      failed: "Declined or timed out; any debited amount reverses per NPCI/bank timelines.",
      importantNotes: [
        "UPI PIN authorises outgoing debit only—never enter it to receive a refund.",
        "Daily withdrawal limits and fees (if any) follow active partner and bank policies.",
      ],
    },
    faqsTitle: "Common questions about UPI Cashpoint",
    faqs: [
      {
        question: "Do I need an ATM card for UPI Cashpoint?",
        answer:
          "No. UPI Cashpoint uses an eligible UPI payment app on your phone rather than a physical debit card.",
      },
      {
        question: "How is UPI Cashpoint different from AePS?",
        answer:
          "AePS authenticates using your Aadhaar number and fingerprint scanner, whereas UPI Cashpoint authenticates through your own UPI app and private UPI PIN.",
      },
      {
        question: "What if money is debited from my UPI app but the status shows Pending?",
        answer:
          "Wait for final confirmation rather than paying a second time. Pending/failed UPI transactions are reconciled and reversed per bank/NPCI timelines.",
      },
      {
        question: "Are withdrawal limits fixed across all counters?",
        answer:
          "No. Per-transaction, daily, and monthly limits depend on your UPI bank, KYC tier, merchant cash availability, and active partner configuration.",
      },
      {
        question: "What details should I verify before entering my UPI PIN?",
        answer:
          "Always confirm the displayed merchant name, exact withdrawal amount, and transaction reference before approving.",
      },
      {
        question: "Can a retailer give cash based on a customer's UPI SMS screenshot?",
        answer:
          "No. Always verify live Success status inside the authenticated portal or bank statement before handing over cash.",
      },
      {
        question: "Which UPI apps can customers use?",
        answer:
          "Any eligible interoperable UPI-enabled app or mobile banking app linked to an active bank account may be used subject to bank limits.",
      },
      {
        question: "Why should I keep the UPI reference number?",
        answer:
          "The 12-digit UPI reference / UTR lets both you and your bank trace the exact withdrawal attempt in case of delayed confirmation or reversal.",
      },
      {
        question: "Are there any disclosed charges before confirming?",
        answer:
          "Any applicable service charge, limit, or slab depends on the participating partner configuration and must be checked before confirming.",
      },
    ],
  },

  "bank-transfer": {
    eyebrow: "IMPS · NEFT · RTGS Guide",
    heading: "Bank-to-Bank Transfers Across India",
    intro:
      "Send funds directly to any eligible Indian bank account using IFSC-routed IMPS, NEFT, or RTGS rails. Choosing the right rail for your amount and urgency keeps vendor, family, and business settlements fast and traceable.",
    image: "/dmt/dmtbanner.png",
    imageAlt: "Direct IMPS NEFT RTGS bank transfer across India",
    cardsTitle: "Supported Bank Transfer Rails",
    cardsSubtitle:
      "Transfer availability, limits, and charges depend on your account tier and active partner configuration.",
    cards: [
      {
        title: "IMPS (Immediate Payment)",
        tag: "Instant 24x7",
        text: "Ideal for urgent transfers up to ₹5 lakh (subject to bank limits) settling within seconds across participating banks.",
      },
      {
        title: "NEFT (National Electronic)",
        tag: "Batch 24x7",
        text: "No minimum transfer amount; clears round the clock in half-hourly batches for routine invoices and personal remittances.",
      },
      {
        title: "RTGS (Real-Time Gross)",
        tag: "High Value",
        text: "Built for large-value real-time settlements (generally ₹2 lakh and above) credited individually without batching.",
      },
      {
        title: "IFSC & Account Verification",
        tag: "Safety Check",
        text: "Validates branch routing and helps prevent misdirected funds before releasing large outbound bank transfers.",
      },
    ],
    comparison: {
      heading: "IMPS vs NEFT vs RTGS: Which Should You Use?",
      subheading: "Pick the right banking rail based on amount, urgency, and clearing behaviour.",
      columns: ["IMPS", "NEFT", "RTGS"],
      rows: [
        { feature: "Typical minimum amount", values: ["₹1", "₹1", "₹2,00,000"] },
        { feature: "Typical maximum limit", values: ["Up to ₹5 lakh*", "High / no strict RBI cap*", "No strict RBI upper cap*"] },
        { feature: "Settlement style", values: ["Instant real-time", "Half-hourly batch", "Instant gross settlement"] },
        { feature: "Works on Sundays & holidays", values: [true, true, true] },
      ],
    },
    stepsTitle: "How to Complete a Bank Transfer",
    steps: [
      {
        title: "Choose Transfer Mode",
        text: "Select IMPS, NEFT, or RTGS according to urgency and the amount you plan to send.",
      },
      {
        title: "Enter Account & IFSC",
        text: "Double-check the beneficiary's account number (no spaces) and 11-character branch IFSC code.",
      },
      {
        title: "Review Amount & Charges",
        text: "Verify the payee name, transfer amount, any applicable fee, and daily remaining limit.",
      },
      {
        title: "Authorise & Save UTR",
        text: "Keep the bank-assigned UTR reference number so the recipient can confirm receipt with their branch.",
      },
    ],
    tipsTitle: "Bank Transfer Accuracy Checklist",
    tips: [
      "Always verify the 11-character IFSC code—banks merged in recent years updated several legacy branch IFSC codes.",
      "Do not rush re-entering account numbers; compare the first, middle, and last 4 digits carefully.",
      "If sending a large sum to a new vendor for the first time, verify bank details directly over a trusted phone call.",
      "For Pending transfers, check the UTR status before retrying so you do not send money twice.",
      "Keep GST invoices or payment notes paired with the UTR number for clean monthly reconciliation.",
    ],
    highlights: {
      eyebrow: "Business & Personal Use Cases",
      heading: "Reliable domestic bank-to-bank settlement",
      subheading: "Key checks for vendor invoices, family remittances, and high-value transfers.",
      items: [
        { title: "Vendor & Invoice Payments", text: "Tag invoice numbers in narration fields so suppliers match receipts quickly during reconciliation." },
        { title: "Family & Education Transfers", text: "Send funds nationwide to verified bank accounts without needing branch visits." },
        { title: "High-Value RTGS Readiness", text: "Confirm daily bank transfer caps and beneficiary details twice before initiating large-value RTGS transfers." },
      ],
    },
    paymentGuidance: {
      heading: "Bank Transfer Status & UTR Tracking",
      subheading: "How to track IMPS, NEFT, and RTGS transfers safely.",
      success: "Accepted by the banking rail with a bank UTR reference you can share with the recipient.",
      pending: "Do not resend right away—check UTR status while the bank completes clearing.",
      failed: "Declined or returned by recipient bank (e.g. closed account or invalid IFSC); eligible debits reverse per settlement timelines.",
      importantNotes: [
        "Verify both account number and 11-character IFSC independently before transferring.",
        "Available limits and charges follow your KYC tier, chosen rail, and partner banking rules.",
      ],
    },
    faqsTitle: "Common questions about bank transfers",
    faqs: [
      {
        question: "What is an IFSC code and why is it required?",
        answer:
          "IFSC (Indian Financial System Code) is an 11-character alphanumeric code uniquely identifying each bank branch for IMPS, NEFT, and RTGS routing.",
      },
      {
        question: "How long does a bank transfer take to credit?",
        answer:
          "IMPS and RTGS generally credit within seconds to a few minutes; NEFT settles in half-hourly batches round the clock.",
      },
      {
        question: "What happens if I enter the wrong account number?",
        answer:
          "If the account number does not exist, banks usually reject and reverse the funds. If it belongs to another active customer, recovery requires formal bank coordination.",
      },
      {
        question: "Where do I find my transfer's UTR number?",
        answer:
          "Once the transfer is processed by the banking network, the Unique Transaction Reference (UTR) appears in your receipt and transaction history.",
      },
      {
        question: "Are transfers available after bank hours?",
        answer:
          "Yes—IMPS, NEFT, and RTGS operate 24x7 digitally, though occasional scheduled bank downtime may temporarily queue requests.",
      },
      {
        question: "When should I choose RTGS instead of IMPS?",
        answer:
          "RTGS is built for large-value real-time settlements (typically ₹2 lakh and above), whereas IMPS fits urgent smaller-to-medium transfers subject to bank caps.",
      },
      {
        question: "Why do NEFT transfers sometimes take slightly longer than IMPS?",
        answer:
          "NEFT clears in half-hourly settlement batches rather than individual real-time pushes, so credit arrives in the next scheduled batch window.",
      },
      {
        question: "What if a bank merged and my recipient shared an old IFSC?",
        answer:
          "Transfers using retired IFSC codes can fail or bounce back—always confirm the updated post-merger IFSC code before sending.",
      },
      {
        question: "Should I verify the beneficiary name on first-time large transfers?",
        answer:
          "Yes—always confirm account details over a trusted call or verify the account holder name where supported before releasing a large sum.",
      },
    ],
  },

  "upi-qr": {
    eyebrow: "Contactless UPI Acceptance",
    heading: "Static & Dynamic UPI QR Payments",
    intro:
      "UPI QR codes let shops, freelancers, and service counters accept contactless payments from any interoperable UPI app—whether via a printed standee (static QR) or an order-specific dynamic QR with a locked amount.",
    image: "/home/easy-payment3d.png",
    imageAlt: "Static and dynamic UPI QR code contactless payment",
    cardsTitle: "Types of UPI QR Flows",
    cardsSubtitle:
      "Choose static or dynamic QR depending on whether customers pay walk-in totals or exact invoices.",
    cards: [
      {
        title: "Static QR Standee",
        tag: "Walk-In Counters",
        text: "Fixed QR printed once at your desk; customers scan and type the payable amount themselves.",
      },
      {
        title: "Dynamic Order QR",
        tag: "Exact Amount",
        text: "Generated per bill with a pre-filled amount and order ID—minimises underpayment and manual matching.",
      },
      {
        title: "Interoperable Apps",
        tag: "Any UPI App",
        text: "Accepts scans from eligible UPI apps including BHIM, PhonePe, Google Pay, Paytm, and bank apps.",
      },
      {
        title: "Instant Payer Verification",
        tag: "Clear Status",
        text: "Confirms payee name, amount, and transaction reference clearly before handing over goods.",
      },
    ],
    comparison: {
      heading: "Static QR vs Dynamic QR Compared",
      subheading: "Use the QR format that keeps queues moving and reconciliation clean.",
      columns: ["Static QR", "Dynamic QR"],
      rows: [
        { feature: "Who enters the amount", values: ["Customer types manually", "Locked automatically by system"] },
        { feature: "Linked to specific invoice", values: [false, true] },
        { feature: "Chance of wrong-amount payment", values: ["Possible typo by payer", "Very low"] },
        { feature: "Best suited for", values: ["Small retail shops & kiosks", "Billing desks, deliveries & restaurants"] },
      ],
    },
    stepsTitle: "How UPI QR Payment Works",
    steps: [
      {
        title: "Generate or Display QR",
        text: "Open your static counter QR or generate a dynamic QR containing the exact invoice amount.",
      },
      {
        title: "Customer Scans QR",
        text: "Payer opens any UPI app, scans the code, and checks the displayed recipient/business name.",
      },
      {
        title: "Authorise With UPI PIN",
        text: "Customer confirms the amount privately with their UPI PIN inside their own banking app.",
      },
      {
        title: "Verify Inside Dashboard",
        text: "Wait for live Success confirmation (or Soundbox/app alert) before releasing goods or receipts.",
      },
    ],
    tipsTitle: "QR Security & Counter Checks",
    tips: [
      "Inspect printed QR standees daily to ensure no fraudster has pasted an unauthorised sticker over your business QR.",
      "Always verify the credited alert in your dashboard or bank feed—never rely solely on a customer's phone screenshot.",
      "Never scan someone else's QR code to 'receive' money—scanning a QR and entering a UPI PIN always sends money out.",
      "For high-value orders, prefer dynamic QRs tied to invoice IDs so end-of-day tallying stays effortless.",
      "Display the exact legal/shop name near the QR so customers can verify the payee confidently before paying.",
    ],
    highlights: {
      eyebrow: "Counter & Merchant Use Cases",
      heading: "Fast contactless UPI acceptance with clean records",
      subheading: "How shops, clinics, and billing counters reduce cash-handling errors.",
      items: [
        { title: "No Loose-Change Delays", text: "Exact rupee-and-paisa digital payments keep retail queues moving smoothly." },
        { title: "Invoice-Locked Dynamic QRs", text: "Tie each generated QR to an order reference so end-of-day matching takes minutes." },
        { title: "Visual Name Verification", text: "Customers see your registered merchant/business name inside their UPI app prior to approving." },
      ],
    },
    paymentGuidance: {
      heading: "UPI QR Status & Settlement Checks",
      subheading: "Protect your counter against fake screenshots and pending timeouts.",
      success: "Credit confirmed inside your dashboard or bank feed—release goods or issue the bill receipt.",
      pending: "Ask for the 12-digit UPI UTR and keep the order on hold until live confirmation settles.",
      failed: "Customer's bank declined or timed out; prompt them to retry once their app confirms reversal.",
      importantNotes: [
        "Check printed counter QR standees daily for tampering or pasted stickers.",
        "Never scan someone's QR code expecting to receive money—UPI PIN always authorises outgoing payment.",
      ],
    },
    faqsTitle: "Common questions about UPI QR payments",
    faqs: [
      {
        question: "Do customers need a specific app to scan my UPI QR?",
        answer:
          "No. Standard interoperable UPI QRs work with any eligible UPI-enabled app or mobile banking app.",
      },
      {
        question: "What is the key advantage of a dynamic QR over a static QR?",
        answer:
          "A dynamic QR locks in the exact bill amount and order reference, preventing customer typos and making automatic invoice matching simple.",
      },
      {
        question: "Can scanning a QR code ever credit money into my account?",
        answer:
          "No. Entering your UPI PIN after scanning a QR ALWAYS authorises an outgoing debit—never scan unknown QRs sent to 'claim' a refund.",
      },
      {
        question: "What if a customer says money left their account but my status is Pending?",
        answer:
          "Ask the customer to share the 12-digit UPI UTR/Ref No., keep the item on hold until status updates to Success, and check your bank statement or dashboard.",
      },
      {
        question: "Are UPI QR payments instant?",
        answer:
          "Most UPI QR transactions confirm within seconds, though occasional bank-server delays can hold a payment temporarily in Pending state.",
      },
      {
        question: "Can I use one printed QR at a busy shop counter?",
        answer:
          "Yes—static standees work well for walk-in counters, while dynamic QRs on a screen are stronger when tying exact amounts to formal invoices.",
      },
      {
        question: "How do I protect my printed QR standee from tampering?",
        answer:
          "Inspect the standee daily to ensure no unauthorised sticker has been placed over your code, and verify the payee name shown on customer scans.",
      },
      {
        question: "Are UPI screenshots safe to accept as payment proof?",
        answer:
          "No. Fake payment screenshots exist—always confirm live Success inside your dashboard, bank alert, or Soundbox notification.",
      },
      {
        question: "When do QR payments reflect in my bank statement?",
        answer:
          "Direct UPI VPAs generally credit quickly, while merchant-aggregated QR settlements follow the active partner settlement cycle.",
      },
    ],
  },

  "upi-autopay": {
    eyebrow: "Recurring Mandate Guide",
    heading: "UPI AutoPay & eNACH Recurring Mandates",
    intro:
      "Automate repeating payments—such as loan EMIs, insurance premiums, OTT subscriptions, SIPs, or utility bills—using customer-approved UPI AutoPay or bank eNACH mandates. Users stay in control with clear caps, frequency rules, and pause/cancel options.",
    image: "/financial-payments-hero-v2.png",
    imageAlt: "UPI AutoPay and eNACH recurring payment mandates",
    cardsTitle: "Where Recurring Mandates Shine",
    cardsSubtitle:
      "Mandates require explicit one-time authorisation and follow applicable NPCI/RBI rules.",
    cards: [
      {
        title: "EMI & Loan Repayments",
        tag: "Never Miss Due",
        text: "Helps prevent late fees or credit-score hits by scheduling recurring loan instalments automatically.",
      },
      {
        title: "Subscriptions & Utilities",
        tag: "Hands-Free",
        text: "Handles predictable monthly/annual OTT, broadband, or recurring service renewals without manual reminders.",
      },
      {
        title: "Pre-Debit Notifications",
        tag: "Transparency",
        text: "Eligible mandates send advance notice before scheduled debits so you can ensure funds or cancel beforehand.",
      },
      {
        title: "Pause, Modify or Revoke",
        tag: "Full Control",
        text: "Manage active mandates directly from your UPI app or linked bank portal whenever a service ends.",
      },
    ],
    comparison: {
      heading: "UPI AutoPay vs eNACH Mandate",
      subheading: "Understand which recurring-debit rail fits each payment amount and workflow.",
      columns: ["UPI AutoPay", "eNACH Mandate"],
      rows: [
        { feature: "Authorisation channel", values: ["UPI app + UPI PIN", "Net banking / Debit card / Aadhaar eSign*"] },
        { feature: "Typical activation speed", values: ["Instant", "Instant to 1–2 working days"] },
        { feature: "Best suited amount range", values: ["Subscriptions, bills & smaller EMIs", "Large EMIs, insurance & B2B collections"] },
        { feature: "User can pause/revoke anytime", values: [true, "Via bank/biller cancellation flow"] },
      ],
    },
    stepsTitle: "How to Set Up a Recurring Mandate Safely",
    steps: [
      {
        title: "Enter Biller & Mandate Details",
        text: "Provide your UPI ID (or bank account + IFSC for eNACH), merchant name, and maximum debit amount.",
      },
      {
        title: "Review Frequency & End Date",
        text: "Confirm whether debits run monthly, quarterly, or as-presented—plus the exact mandate expiry date.",
      },
      {
        title: "Authorise Once Securely",
        text: "Approve the mandate request in your UPI app or bank authentication screen with your private PIN/OTP.",
      },
      {
        title: "Monitor & Manage Anytime",
        text: "Keep the mandate reference ID and review pre-debit alerts before every scheduled billing cycle.",
      },
    ],
    tipsTitle: "Smart Mandate Control Tips",
    tips: [
      "Always check the 'maximum amount' cap before approving a mandate—never authorise an open-ended limit higher than necessary.",
      "Review active AutoPay mandates inside your UPI app every few months to revoke forgotten trial subscriptions.",
      "Maintain sufficient balance prior to scheduled EMI debit dates to avoid bank bounce charges.",
      "Pause or revoke a mandate at least 24–48 hours before a scheduled debit if you have cancelled the service.",
      "Keep your mandate reference/UMRN handy whenever raising cancellation or dispute queries with a biller or bank.",
    ],
    highlights: {
      eyebrow: "Control & Convenience",
      heading: "Predictable recurring payments under your approval",
      subheading: "Useful safeguards for EMIs, subscriptions, and B2B recurring billing.",
      items: [
        { title: "One-Time Consent With Cap", text: "You approve the maximum amount, frequency, and validity date upfront before any recurring debit runs." },
        { title: "Advance Pre-Debit Alerts", text: "Helps avoid surprise deductions or low-balance bounce charges on EMI dates." },
        { title: "Simple Pause or Cancel", text: "Manage active mandates directly inside your UPI app or linked bank eNACH portal." },
      ],
    },
    paymentGuidance: {
      heading: "Mandate Activation & Debit Statuses",
      subheading: "Track mandate approval separately from individual scheduled debits.",
      success: "Mandate active and recorded with a reference/UMRN—future debits trigger per the agreed schedule.",
      pending: "Awaiting bank/NPCI authentication—do not register duplicate mandates for the same loan or bill.",
      failed: "Registration or scheduled debit failed (insufficient balance, bank downtime, or wrong IFSC); check before retrying.",
      importantNotes: [
        "Never authorise an open-ended mandate cap higher than your agreed bill or EMI.",
        "Pause/revoke unwanted subscriptions at least 24–48 hours before the next scheduled debit date.",
      ],
    },
    faqsTitle: "Common questions about UPI AutoPay & eNACH",
    faqs: [
      {
        question: "Will money be deducted immediately when I approve a mandate?",
        answer:
          "Approving a mandate sets up permission for future debits per the agreed schedule (some services take a small refundable verification amount or first cycle charge, clearly shown before approval).",
      },
      {
        question: "How do I cancel an active UPI AutoPay mandate?",
        answer:
          "Open your UPI app's AutoPay / Mandates section, select the merchant mandate, and choose Pause or Revoke/Cancel.",
      },
      {
        question: "What is a UMRN in eNACH?",
        answer:
          "Unique Mandate Reference Number (UMRN) is the bank/NPCI identifier assigned to an approved eNACH mandate—keep it for cancellation or support requests.",
      },
      {
        question: "What happens if my account lacks sufficient funds on the debit date?",
        answer:
          "The recurring debit fails and your bank or lender may levy a bounce/late charge. Always fund the linked account ahead of the scheduled date.",
      },
      {
        question: "Can a merchant deduct more than the approved mandate cap?",
        answer:
          "No. Automated debits cannot exceed the maximum amount you authorised when creating the mandate.",
      },
      {
        question: "Do I get notified before a recurring debit runs?",
        answer:
          "For eligible regulated recurring mandates, banks/UPI apps send pre-debit notifications ahead of scheduled execution so you can review or cancel.",
      },
      {
        question: "Should I cancel my mandate after cancelling a subscription app?",
        answer:
          "Yes—cancelling inside the merchant app AND verifying the mandate is revoked inside your UPI/bank app prevents accidental renewals.",
      },
      {
        question: "What is the difference between pausing and revoking a mandate?",
        answer:
          "Pausing temporarily halts upcoming debits so you can resume later; revoking permanently terminates the mandate and requires a new registration to restart.",
      },
      {
        question: "Can businesses use eNACH for larger EMI or B2B collections?",
         answer:
          "Yes—eNACH is commonly chosen for higher-value scheduled collections (like EMIs, insurance, or recurring invoices) subject to partner bank eligibility.",
      },
    ],
  },
};

