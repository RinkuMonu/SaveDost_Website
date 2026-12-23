export const paymentGuidesData = {
  wallet: {
    eyebrow: "Wallet Guide",
    heading: "Manage Your Digital Wallet Balance & Statements",
    intro:
      "Your finUnique wallet serves as the central funding balance for supported recharges, utility bills, bookings, and payout flows. Adding funds cleanly, monitoring statement entries, and securing account access help every transaction settle without interruption.",
    image: "/home/easy-payment3d.png",
    imageAlt: "Digital wallet balance and add-money illustration",
    featuresTitle: "Core Wallet Capabilities",
    features: [
      {
        tag: "Funding",
        title: "Add Money Smoothly",
        text: "Load eligible balance using supported UPI, card, or net-banking checkout flows directly into your wallet.",
      },
      {
        tag: "Visibility",
        title: "Real-Time Ledger & Balance",
        text: "Track available balance, debits, credits, reversals, and service fees line by line inside your statement.",
      },
      {
        tag: "Reconciliation",
        title: "Transaction Reference History",
        text: "Every wallet movement records a timestamp and unique reference ID for effortless audits and support queries.",
      },
      {
        tag: "Protection",
        title: "Controlled Account Access",
        text: "Protected sessions, consent checks, and OTP verification help safeguard funds from unauthorised actions.",
      },
    ],
    comparison: {
      heading: "Wallet Funding vs Direct Bank Checkout",
      subheading: "Understand when maintaining a wallet balance helps most.",
      columns: ["Wallet Balance", "Direct Checkout per Order"],
      rows: [
        { feature: "Speed for repeat bills & recharges", values: ["Fast one-step debit", "Re-enter bank/UPI approval each time"] },
        { feature: "Tracking small daily transactions", values: ["Single consolidated statement", "Scattered across bank entries"] },
        { feature: "Failed transaction reversal clarity", values: ["Visible inside wallet ledger", "Depends on bank/UPI refund cycle"] },
        { feature: "Ideal use case", values: ["Frequent bills, bookings & business ops", "Occasional one-off payments"] },
      ],
    },
    stepsTitle: "How Add Money & Usage Work",
    steps: [
      { title: "Check Available Balance", text: "Review your current wallet balance and any pending reversals before initiating payments." },
      { title: "Enter Top-Up Amount", text: "Specify the eligible amount within your account tier's configured minimum and maximum limits." },
      { title: "Authorise via Payment Mode", text: "Complete the add-money step via your chosen UPI app, bank card, or net-banking method." },
      { title: "Verify Statement Entry", text: "Confirm the credit appears in your wallet statement and keep the reference ID for your records." },
    ],
    tipsTitle: "Wallet Security & Best Practices",
    tips: [
<<<<<<< HEAD
      "Note that SaveDost/finUnique does not claim to be an RBI-authorised PPI wallet issuer; wallet features run via applicable partner arrangements.",
=======
      "Note that Finunique/finUnique does not claim to be an RBI-authorised PPI wallet issuer; wallet features run via applicable partner arrangements.",
>>>>>>> ae6139874a53df0bcad21eda7b3a3c576282bcf0
      "If money is debited from your bank during Add Money but balance doesn't update immediately, wait before retrying and check your statement status.",
      "Export or review your wallet statement periodically to reconcile daily utility payments, bookings, and refunds.",
      "Never share your login password, OTP, or registered device PIN with anyone claiming to be wallet support.",
      "Always log out after accessing your account on a shared office computer or public browser.",
    ],
    useCasesTitle: "How different users rely on the Wallet",
    useCases: [
      { title: "Individuals & Families", text: "Keep ready funds for frequent mobile recharges, DTH renewals, and monthly utility bills without repeating card/UPI entries." },
      { title: "Retailers & Assisted Counters", text: "Maintain operational balance to serve walk-in customer bill payments, recharges, and bookings smoothly." },
      { title: "Small Businesses", text: "Fund recurring payouts and everyday expenses while reviewing every credit, debit, and refund on one statement." },
    ],
    statusInfo: {
      heading: "Wallet Top-Up Statuses & Important Notes",
      success: "Balance has updated immediately and appears in your Wallet Statement with a unique reference ID.",
      pending: "Do not repeat the top-up right away. Wait for gateway/bank confirmation so you avoid double funding.",
      failed: "If your bank debited funds on a failed load, eligible reversals return per bank/payment-provider timelines.",
      notes: [
        "SaveDost/finUnique does not claim to be an RBI-authorised PPI wallet issuer; wallet features run via applicable partner arrangements.",
        "Minimum/maximum load caps depend on your KYC status and active service configuration.",
        "Wallet balances do not earn bank savings interest and are intended for supported transactions.",
      ],
    },
    faqs: [
      ["How soon does added money reflect in my wallet?", "Most successful add-money transactions reflect quickly once confirmed by the payment gateway or bank. Occasionally pending confirmations may take a short settlement window."],
      ["What if my bank was debited but wallet balance did not increase?", "Avoid repeating the top-up immediately. Check your transaction history for a Pending status—failed attempts generally auto-reverse back to your bank source."],
      ["Are there limits on how much I can add to the wallet?", "Minimum and maximum load limits depend on your account verification/KYC status and the active service configuration displayed on screen."],
      ["Can I view past wallet credits and debits?", "Yes. Open your Wallet Statement to inspect chronological debits, credits, reversals, amounts, and transaction references."],
      ["Is interest paid on wallet balance?", "No. Wallet balances are operational funding balances for supported transactions and do not earn bank savings interest."],
      ["Which payment methods can I use to add money?", "Available add-money options depend on your active account configuration and payment gateway support displayed during top-up."],
      ["How do refunds for failed recharges or bills appear?", "Eligible reversals or refunds are tracked in your Wallet Statement or returned to the original payment source per applicable service rules."],
      ["What happens if I suspect unauthorised wallet activity?", "Change your password immediately, review recent statement entries, and contact support with the transaction reference ID right away."],
    ],
  },

  "contact-book": {
    eyebrow: "Beneficiary Directory",
    heading: "Organise Verified Bank, UPI & Mobile Contacts",
    intro:
      "Your Contact Book acts as a single, reusable directory for people and vendors you pay repeatedly. Saving validated account numbers, IFSC codes, UPI VPAs, and mobile contacts cuts down manual typing errors before payouts or transfers.",
    image: "/image/contact-main-img.png",
    imageAlt: "Saved bank, UPI and mobile contact book directory",
    featuresTitle: "What You Can Manage in Contact Book",
    features: [
      {
        tag: "Centralised",
        title: "Bank, UPI & Mobile Records",
        text: "Store supplier bank accounts, UPI IDs, and mobile numbers under structured contact profiles.",
      },
      {
        tag: "Accuracy",
        title: "Pre-Transfer Detail Checks",
        text: "Confirm beneficiary name, account number, and IFSC code once so future transfers avoid costly typos.",
      },
      {
        tag: "Speed",
        title: "Faster Repeat Payments",
        text: "Pick a saved beneficiary during Payouts or Money Transfer instead of re-entering long account digits.",
      },
      {
        tag: "Hygiene",
        title: "Clean Update & Removal",
        text: "Edit outdated contact details or remove inactive vendor profiles to keep your directory tidy and safe.",
      },
    ],
    comparison: {
      heading: "Manual Entry vs Saved Verified Contacts",
      subheading: "Why keeping a maintained beneficiary book reduces transfer errors.",
      columns: ["Manual Entry Each Time", "Saved Contact Book"],
      rows: [
        { feature: "Risk of wrong account / IFSC digit", values: ["Higher under time pressure", "Lower (saved & reusable)"] },
        { feature: "Time needed per repeat payout", values: ["Slower re-typing every cycle", "Quick selection in seconds"] },
        { feature: "Multi-rail flexibility (Bank + UPI)", values: ["Must look up separately", "Stored under one contact"] },
        { feature: "Audit clarity for recurring vendors", values: ["Harder to match names", "Consistent beneficiary label"] },
      ],
    },
    stepsTitle: "How to Manage Beneficiaries Safely",
    steps: [
      { title: "Add Contact Profile", text: "Enter the recipient's full name, email/mobile, and category (vendor, employee, or personal)." },
      { title: "Attach Payment Instrument", text: "Add bank account number + IFSC code or the recipient's verified UPI VPA accurately." },
      { title: "Double-Check or Verify", text: "Where bank/VPA verification is supported, confirm the returned account-holder name matches the intended payee." },
      { title: "Reuse & Review Regularly", text: "Select saved entries across supported transfer tools and remove old contacts who no longer need payments." },
    ],
    tipsTitle: "Contact Directory Safety Tips",
    tips: [
      "Always verify bank IFSC codes after bank mergers (many older PSU branch IFSCs were updated).",
      "Save clear nicknames or vendor labels (e.g. 'Sharma Logistics - HDFC') so similarly named contacts don't get mixed up.",
      "Double-check the recipient's name via a trusted phone call whenever someone requests a sudden bank-account change.",
      "Keep UPI VPAs exact—one wrong character before '@' can route money to a completely different account.",
      "Periodically prune inactive contractors or former staff accounts from your saved beneficiary list.",
    ],
    useCasesTitle: "Who benefits most from a clean Contact Book",
    useCases: [
      { title: "Personal Senders", text: "Save family bank accounts or UPI IDs once to avoid mistyping digits on urgent transfers." },
      { title: "Retailers & Agents", text: "Quickly pull up frequent customer/supplier records during busy counter hours with clear labels." },
      { title: "Businesses & Finance Teams", text: "Maintain organised vendor, contractor, and landlord profiles for repeatable Payouts and reconciliation." },
    ],
    statusInfo: {
      heading: "Beneficiary Verification & Directory Notes",
      success: "Beneficiary details match your intended recipient and are ready for quick selection across supported flows.",
      pending: "Verification checks may wait briefly on bank downtime—recheck before sending large payouts.",
      failed: "Recheck the account number, updated IFSC (especially after bank mergers), or UPI VPA spelling and retry.",
      notes: [
        "Confirm bank-account changes directly with the vendor via a trusted phone call—never rely solely on unverified chat messages.",
        "Removing a contact stops future quick selection only; past transaction records stay intact.",
      ],
    },
    faqs: [
      ["What details are stored for a bank beneficiary?", "Typically the account holder's name, bank account number, IFSC code, and optional mobile/email reference for payment notifications."],
      ["Can one contact store both a bank account and a UPI ID?", "Depending on the active form fields, you can maintain bank, UPI, and mobile contact details cleanly in your directory."],
      ["Why should I verify a beneficiary before transferring a large sum?", "Verification helps confirm the account number and IFSC are active and belong to the intended person or business, reducing failed or misdirected transfers."],
      ["What if a vendor changes their bank account?", "Update the contact details carefully and re-verify the new account before scheduling any payout or bulk transfer."],
      ["Does deleting a contact erase past transaction receipts?", "No. Removing a beneficiary from your Contact Book only stops future quick selection; historical transaction records remain intact."],
      ["How can I avoid mixing up two contacts with similar names?", "Add clear nicknames or business tags—such as city, shop name, or last 4 digits—when creating each contact profile."],
      ["Why did an old bank IFSC code stop working?", "Following public-sector bank mergers, many legacy branch IFSC codes changed. Always confirm the recipient's current active IFSC code."],
      ["Is it safe to store beneficiary bank details in Contact Book?", "Yes, details stay inside your authenticated account—protect access with a strong password and never share OTPs."],
    ],
    extraSections: [
      {
        eyebrow: "Funding Your Wallet",
        heading: "1. Wallet Top-Up & Add Money Channels",
        intro:
          "Choose the funding method that best fits your transaction size and speed needs. Always verify the reference ID after every top-up.",
        cards: [
          {
            title: "UPI Apps & QR",
            text: "Instant wallet credit using any UPI-enabled app. Ideal for quick daily top-ups and bill payments.",
          },
          {
            title: "Net Banking",
            text: "Transfer directly from supported retail or corporate bank accounts for higher single-transaction loads.",
          },
          {
            title: "Failed Debit Handling",
            text: "If your bank is debited but the wallet balance does not update, wait 15–30 minutes for status sync before retrying.",
          },
        ],
      },
      {
        eyebrow: "KYC & Thresholds",
        heading: "2. Wallet Limits, KYC Tiers & Compliance",
        intro:
          "Your wallet balance cap and monthly load limits depend on your completed KYC level.",
        cards: [
          {
            title: "Minimum KYC Wallet",
            text: "Great for getting started with basic recharges and utility bills, with standard monthly load caps.",
          },
          {
            title: "Full KYC Wallet",
            text: "Unlocks higher wallet balance limits, higher monthly transaction caps, and bank settlement features.",
          },
          {
            title: "Keep PAN & Aadhaar Updated",
            text: "Ensure your KYC details match your bank account to avoid settlement holds or verification delays.",
          },
        ],
      },
      {
        eyebrow: "Bank Payouts",
        heading: "3. Settlements & Bank Transfers",
        intro:
          "Move funds from your digital wallet to your verified bank account and track every transfer with its UTR.",
        cards: [
          {
            title: "IMPS Transfers",
            text: "Typically processed within seconds to a few minutes 24x7 for supported bank accounts.",
          },
          {
            title: "NEFT Batches",
            text: "Cleared in half-hourly banking batches—suitable for larger or non-urgent settlements.",
          },
          {
            title: "UTR Tracking",
            text: "Every completed bank payout generates a Unique Transaction Reference (UTR) for bank-side verification.",
          },
        ],
      },
      {
        eyebrow: "Account Safety",
        heading: "4. Wallet Security & Fraud Prevention",
        intro:
          "Protect your wallet balance with simple, everyday security habits.",
        cards: [
          {
            title: "Never Share OTPs or PINs",
            text: "Support teams never ask for your password, OTP, UPI PIN, or remote screen-sharing access.",
          },
          {
            title: "Verify Before Sending",
            text: "Double-check recipient account numbers, IFSC codes, and amounts before confirming any transfer.",
          },
          {
            title: "Report Suspicious Activity",
            text: "If you spot an unrecognized login or debit, change your password immediately and contact support.",
          },
        ],
      },
    ],
    exploreMore: {
      eyebrow: "Explore More",
      heading: "Detailed Wallet Guides & Resources",
      subheading:
        "Learn more about adding money, KYC tiers, bank settlements, account security, and reconciling your wallet statements.",
      items: [
        {
          badge: "Top-Up",
          title: "Wallet Top-Up & Add Money Guide",
          description:
            "Understand supported funding methods (UPI, net banking, cards), processing times, and failed-debit handling.",
          href: "/wallet/add-money-guide",
        },
        {
          badge: "KYC & Limits",
          title: "Wallet Limits, KYC & Tiers",
          description:
            "Compare minimum vs full KYC wallet limits, monthly load caps, and how verification unlocks higher thresholds.",
          href: "/wallet/kyc-limits",
        },
        {
          badge: "Settlements",
          title: "Settlements & Bank Transfers",
          description:
            "Learn how wallet-to-bank payouts work, IMPS/NEFT timelines, and how to track UTR references.",
          href: "/wallet/settlements-guide",
        },
        {
          badge: "Security",
          title: "Wallet Security & Fraud Prevention",
          description:
            "Practical habits to protect your wallet balance, spot phishing attempts, and respond to unauthorized activity.",
          href: "/wallet/security-guide",
        },
        {
          badge: "Statements",
          title: "Reconciliation & Statements",
          description:
            "How to read opening/closing balances, filter transaction logs, and export records for accounting or tax.",
          href: "/wallet/statements-guide",
        },
      ],
    },
  },

  payouts: {
    eyebrow: "Disbursements & Settlements",
    heading: "Streamlined Single, Bulk & Scheduled Payouts",
    intro:
      "Manage outbound disbursements to vendors, partners, delivery staff, or customers from one place. Whether paying one recipient immediately, uploading a batch, scheduling future runs, or sharing a payout link, clear status tracking keeps cash flow predictable.",
    image: "/financial-payments-hero-v2.png",
    imageAlt: "Business payouts, scheduled runs and settlement tracking",
    featuresTitle: "Payout Capabilities Overview",
    features: [
      {
        tag: "Scale",
        title: "Bulk & Batch Payouts",
        text: "Disburse salaries, vendor invoices, or refunds across multiple recipients without manual one-by-one effort.",
      },
      {
        tag: "Automation",
        title: "Scheduled Payout Runs",
        text: "Plan payouts for future dates so recurring vendor settlements or rent obligations run on time.",
      },
      {
        tag: "Flexible",
        title: "Payout Links",
        text: "Send a secure link so recipients can provide their preferred bank/UPI details without back-and-forth messaging.",
      },
      {
        tag: "Control",
        title: "Live Status & UTR Tracking",
        text: "Monitor Queued, Processing, Processed, Reversed, or Failed states with bank UTR references.",
      },
    ],
    comparison: {
      heading: "Choosing the Right Payout Rail",
      subheading: "Match each disbursement's speed, amount, and availability to the right banking rail.",
      columns: ["IMPS", "NEFT", "RTGS", "UPI"],
      rows: [
        { feature: "Typical settlement speed", values: ["Instant (24x7)", "Half-hourly batches (24x7)", "Real-time (24x7)", "Instant (24x7)"] },
        { feature: "Amount suitability", values: ["Up to ₹5 lakh", "No minimum limit", "High-value (₹2 lakh+)", "Small to ₹1 lakh (bank limits)"] },
        { feature: "Details needed", values: ["Acct No. + IFSC", "Acct No. + IFSC", "Acct No. + IFSC", "UPI ID / VPA"] },
        { feature: "Best suited for", values: ["Urgent vendor/refund payouts", "Routine batch disbursements", "Large supplier settlements", "Quick micro-payouts"] },
      ],
    },
    stepsTitle: "How a Payout Moves from Creation to Settlement",
    steps: [
      { title: "Select Verified Recipient", text: "Pick a saved beneficiary from your Contact Book, enter bank/UPI details, or generate a payout link." },
      { title: "Choose Rail & Schedule", text: "Set amount, transfer mode (IMPS/NEFT/UPI where available), narration, and immediate or future date." },
      { title: "Confirm Funding Balance", text: "Verify wallet/funding balance covers the total batch plus any applicable platform/bank charges." },
      { title: "Track UTR & Reconcile", text: "Follow live status changes and share the bank UTR reference once marked Processed/Settled." },
    ],
    tipsTitle: "Operational Tips for Clean Payouts",
    tips: [
      "Always verify beneficiary accounts before large batch runs to reduce bounced transfers and reversal delays.",
      "Add clear narration/purpose tags (e.g. 'INV-1042 June') so accounting reconciliation stays effortless later.",
      "If a payout enters Processing or Pending, wait for the bank response before re-initiating to prevent duplicate payments.",
      "Review scheduled payout queues a day ahead to ensure sufficient wallet balance is available when debit triggers.",
      "Remember that payout availability, limits, and fees follow your active account mode and partner banking rules.",
    ],
    useCasesTitle: "Common single, bulk & scheduled payout workflows",
    useCases: [
      { title: "Scheduled Supplier & Rent Runs", text: "Queue upcoming invoice settlements or monthly rent on planned dates so recurring commitments are paid on time without last-minute rushing." },
      { title: "Bulk Staff & Partner Payouts", text: "Disburse commissions, incentives, or contractor payments cleanly in a batch rather than sending one manual transfer at a time." },
      { title: "Customer Refunds via Links", text: "Issue payout links when returning funds to customers whose verified bank account or UPI ID isn't saved yet." },
    ],
    statusInfo: {
      heading: "Payout Lifecycle Statuses & Controls",
      success: "Transferred to the banking rail and marked Processed/Settled with a bank UTR reference.",
      pending: "Queued or awaiting bank confirmation—do not re-trigger the payout until final status settles.",
      failed: "Rejected or reversed (closed account, invalid IFSC, or timeout); debited amounts return per banking timelines.",
      notes: [
        "Double-check wallet/funding balance a day before any scheduled payout run triggers.",
        "Once dispatched onto IMPS/NEFT/UPI/RTGS rails, processed payouts cannot be recalled online.",
        "Available rails, fees, and transaction caps follow your active service configuration and partner terms.",
      ],
    },
    faqs: [
      ["What does 'Reversed' mean on a payout record?", "A payout initiated cleanly may later be reversed if the recipient's bank rejects it (e.g. closed account, wrong IFSC, or name mismatch). Funds return per bank timelines."],
      ["Can I cancel a scheduled payout?", "Scheduled payouts can generally be cancelled before the execution cutoff window triggers. Once dispatched to the banking rail, transfers cannot be recalled."],
      ["What is a UTR number?", "Unique Transaction Reference (UTR) is the bank-assigned tracking ID recipients can share with their bank branch to trace a settled credit."],
      ["When should I use a payout link?", "Payout links are ideal for refunds or vendor reimbursements when you don't yet have the recipient's verified bank account or UPI details."],
      ["Are payouts available on weekends and bank holidays?", "IMPS, UPI, NEFT, and RTGS operate 24x7 digitally, though occasional bank maintenance windows or partner limits may temporarily queue requests."],
      ["How do scheduled payouts help businesses stay on time?", "Scheduling lets you prepare supplier, rent, or partner payouts in advance so timely payments happen reliably while preserving clear approval and audit trails."],
      ["What should I check before uploading a bulk payout batch?", "Verify every row's account number, IFSC/UPI ID, amount, narration, and ensure total funding balance covers the entire batch plus any applicable fees."],
      ["Why might one payout inside a batch fail while others succeed?", "Each transfer settles independently with the recipient's bank—an invalid IFSC, closed account, or recipient-bank outage affects only that individual line."],
    ],
  },

  "money-transfer": {
    eyebrow: "Domestic Transfers",
    heading: "Send Money Across India With Verified Controls",
    intro:
      "Transfer funds to registered bank accounts across India using guided beneficiary selection, transfer-mode choices, and live status tracking. Verifying account details upfront ensures fast, traceable domestic remittances.",
    image: "/dmt/dmtbanner.png",
    imageAlt: "Domestic bank-to-bank money transfer service",
    featuresTitle: "Money Transfer Essentials",
    features: [
      {
        tag: "Reach",
        title: "Pan-India Bank Coverage",
        text: "Send funds to eligible public, private, regional rural, and cooperative bank accounts via IFSC routing.",
      },
      {
        tag: "Saved Payees",
        title: "Beneficiary Management",
        text: "Add, verify, and reuse trusted family or business bank accounts without retyping numbers every time.",
      },
      {
        tag: "Transparency",
        title: "Limit & Charge Clarity",
        text: "Review applicable per-transaction limits, daily/monthly caps, and any fees before confirming.",
      },
      {
        tag: "Tracking",
        title: "Instant Reference Receipt",
        text: "Every transfer generates a transaction reference and UTR update once processed by the banking network.",
      },
    ],
    comparison: {
      heading: "Comparing Domestic Transfer Modes",
      subheading: "Pick the transfer option that fits urgency and transfer size.",
      columns: ["IMPS", "NEFT", "UPI"],
      rows: [
        { feature: "Delivery speed", values: ["Near-instant", "Batch settlement (24x7)", "Instant"] },
        { feature: "Beneficiary identifier", values: ["Account No. + IFSC", "Account No. + IFSC", "UPI VPA / Mobile"] },
        { feature: "Best for", values: ["Urgent bank credits", "Planned non-urgent transfers", "Everyday personal transfers"] },
        { feature: "Requires IFSC verification", values: [true, true, false] },
      ],
    },
    stepsTitle: "4 Steps to Send Money Safely",
    steps: [
      { title: "Select or Add Beneficiary", text: "Choose an existing verified payee or register the recipient's bank name, account number, and IFSC." },
      { title: "Verify Name & Account", text: "Confirm the displayed recipient details carefully—completed bank transfers are generally irreversible." },
      { title: "Enter Amount & Mode", text: "Review applicable per-transaction caps and choose your supported transfer rail." },
      { title: "Authorise & Track Status", text: "Complete authorisation and save the reference/UTR receipt until the recipient confirms credit." },
    ],
    tipsTitle: "Before You Hit Send",
    tips: [
      "Always verify both the account number and IFSC code independently—avoid trusting unverified screenshots or forwarded texts.",
      "For a first-time transfer to a new large recipient, consider sending a small verification amount first if unsure.",
      "Never transfer money in response to unexpected calls asking to 'receive' cash, unlock lotteries, or verify UPI PINs.",
      "If a transfer shows Pending, hold off on resending until the final bank status updates in your history.",
      "Keep the UTR reference ready when checking with either bank about a delayed credit.",
    ],
    useCasesTitle: "Everyday domestic transfer use cases",
    useCases: [
      { title: "Family & Household Support", text: "Send funds across cities to family bank accounts with clear tracking and downloadable reference receipts." },
      { title: "Freelancers & Service Providers", text: "Pay consultants, technicians, or local vendors promptly via supported domestic transfer rails." },
      { title: "Retailers & Assisted Counters", text: "Help walk-in customers complete eligible domestic bank transfers with verified beneficiary details." },
    ],
    statusInfo: {
      heading: "Transfer Status & Safety Reminders",
      success: "Accepted by the banking network with a transaction reference/UTR for recipient tracking.",
      pending: "Do not resend the transfer—wait for the bank to confirm final credit or reversal.",
      failed: "Rejected by the issuing or recipient bank; eligible debits return per settlement timelines.",
      notes: [
        "Always confirm account number and IFSC directly with the recipient before transferring.",
        "Transfer limits and charges (if any) follow your KYC tier, active mode, and banking partner rules.",
        "Never send money to strangers claiming prize unlocks, refunds, or fake verification deposits.",
      ],
    },
    faqs: [
      ["How fast do domestic transfers settle?", "IMPS and UPI transfers usually reflect within seconds, while NEFT settles in half-hourly batches round the clock—occasionally bank maintenance can add short delays."],
      ["Can I reverse a transfer sent to the wrong account number?", "Once processed by the banking network, successful transfers cannot be cancelled online. Contact support immediately with the UTR, though recovery depends on recipient-bank consent."],
      ["What determines my transfer limit?", "Limits depend on your KYC verification tier, partner banking rules, and the chosen rail (IMPS/NEFT/UPI). Displayed caps apply before confirmation."],
      ["What if a transfer fails after debit?", "Failed transfers are generally reversed back to your wallet or source bank account according to settlement timelines."],
      ["Do I need the recipient's branch address?", "Usually only the bank name, account number, and valid IFSC code are needed—the IFSC uniquely identifies the branch."],
      ["Can I reuse a beneficiary saved earlier?", "Yes. Pick any verified payee from your Contact Book or saved beneficiary list instead of typing bank details again."],
      ["What is the difference between UTR and internal Transaction ID?", "The internal Transaction ID tracks your request inside finUnique, while the UTR is the bank-network reference the recipient's bank uses to trace the credit."],
      ["What should I do if the recipient says money hasn't arrived after Success?", "Share the UTR reference so the recipient can check with their bank branch—some banks experience brief posting delays during maintenance windows."],
    ],
  },

  "aeps-portal": {
    eyebrow: "AEPS Agent Portal",
    heading: "Aadhaar-Enabled Banking Operations & Activity",
    intro:
      "The AEPS Banking portal helps verified service counters manage Aadhaar-based cash withdrawals, balance enquiries, mini statements, and transaction activity logs in one structured workspace.",
    image: "/aeps/aeps1.png",
    imageAlt: "AEPS Aadhaar enabled banking portal interface",
    featuresTitle: "What You Can Track in the AEPS Portal",
    features: [
      {
        tag: "Cash Out",
        title: "Cash Withdrawal",
        text: "Assist customers with eligible Aadhaar-linked bank cash withdrawals authenticated via biometric scan.",
      },
      {
        tag: "Inquiry",
        title: "Balance Enquiry",
        text: "Fetch real-time available balance for consenting customers without needing a debit card or PIN.",
      },
      {
        tag: "Records",
        title: "Mini Statement",
        text: "Retrieve a snapshot of recent account transactions where supported by the customer's bank.",
      },
      {
        tag: "Audit",
        title: "Activity & Settlement Logs",
        text: "Review successful, pending, and failed AEPS records with bank RRNs for daily counter reconciliation.",
      },
    ],
    comparison: {
      heading: "AEPS Agent Operations Reference",
      subheading: "Key transaction types handled through a biometric-enabled counter.",
      columns: ["Cash Withdrawal", "Balance Enquiry", "Mini Statement"],
      rows: [
        { feature: "Requires RD biometric scan", values: [true, true, true] },
        { feature: "Requires bank debit card / PIN", values: [false, false, false] },
        { feature: "Customer cash payout needed", values: [true, false, false] },
        { feature: "Bank RRN generated", values: [true, true, true] },
      ],
    },
    stepsTitle: "Standard AEPS Transaction Workflow",
    steps: [
      { title: "Select Service & Bank", text: "Choose withdrawal, balance enquiry, or mini statement and pick the customer's Aadhaar-linked bank." },
      { title: "Enter Aadhaar & Amount", text: "Enter the customer's Aadhaar number (and withdrawal amount if cashing out) with customer consent." },
      { title: "Capture Biometric Scan", text: "Use your RD-registered fingerprint device cleanly—wipe dry/dusty sensors if a scan fails." },
      { title: "Verify Status & Issue Receipt", text: "Hand over cash ONLY after status confirms Success, and share the digital/printed RRN receipt." },
    ],
    tipsTitle: "Agent Compliance & Best Practices",
    tips: [
      "Never store, photograph, or write down a customer's Aadhaar number or biometric data after the transaction.",
      "Always complete daily merchant 2FA authentication if prompted by current NPCI/AEPS security guidelines.",
      "If a withdrawal returns Pending or Timeout, do NOT hand over cash—advise the customer to check bank SMS/balance after reconciliation.",
      "Keep your RD Service app updated and ensure clean USB/OTG connection to avoid frequent device-not-ready errors.",
      "Maintain clear physical/digital cash-out logs matching your daily AEPS portal activity for smooth audits.",
    ],
    useCasesTitle: "How the AEPS Portal serves local banking counters",
    useCases: [
      { title: "Assisted Rural & Semi-Urban Counters", text: "Provide Aadhaar-based cash withdrawals and balance checks where ATMs or bank branches are far away." },
      { title: "Kirana & Digital Service Points", text: "Offer cardless basic banking alongside recharges and bill payments for returning local customers." },
      { title: "Daily Reconciliation Teams", text: "Review RRN logs, statuses, and settlement activity across shifts using built-in portal filters and CSV exports." },
    ],
    statusInfo: {
      heading: "AEPS Portal Status Handling & Compliance",
      success: "Approved by the customer's bank with an RRN. Only NOW hand over cash and provide the receipt.",
      pending: "Do NOT hand over cash on Pending/Timeout—record the RRN and advise the customer to check bank balance after reconciliation.",
      failed: "Declined due to biometric mismatch, bank downtime, insufficient funds, or unlinked Aadhaar.",
      notes: [
        "Complete required daily merchant 2FA authentication and KYC before processing AEPS requests.",
        "Never store, photograph, or write down customer Aadhaar numbers or biometric inputs.",
        "Withdrawal caps, device rules (L0/L1 RD), and fee/commission structures follow active partner & NPCI guidelines.",
      ],
    },
    faqs: [
      ["Which biometric devices work with AEPS?", "Only UIDAI-approved, RD-service-registered fingerprint devices (L0/L1 as mandated by current NPCI/partner guidelines) are compatible."],
      ["Why might a customer's AEPS transaction fail?", "Common causes include Aadhaar not linked to the chosen bank, insufficient balance, fingerprint mismatch, bank server downtime, or daily limit exhaustion."],
      ["What is an RRN number?", "Retrieval Reference Number (RRN) is the unique network tracking ID generated for each banking attempt—essential for resolving timeout disputes."],
      ["Does a customer pay a fee for balance enquiry?", "Service fees, if any, depend on applicable partner/issuer terms. Cash withdrawals follow displayed limits and commission structures."],
      ["What should I do if a timed-out transaction debited the customer?", "Record the RRN and timestamp immediately—timed-out debits generally auto-reverse via NPCI/bank settlement cycles, or raise a ticket with support."],
      ["How is AEPS Banking Portal different from the /aeps overview page?", "The /aeps page introduces Aadhaar-enabled banking services for visitors, while /aeps/portal is the authenticated agent workspace for live transactions, bank lists, and activity logs."],
      ["Can I export daily AEPS activity for bookkeeping?", "Yes—verified agents can filter report records by status, type, and duration and download CSV summaries inside the portal."],
      ["Why does biometric verification ask for merchant 2FA login daily?", "Periodic agent biometric verification helps confirm only the authorised retailer is operating the AEPS counter."],
    ],
  },

  collections: {
    eyebrow: "Inbound Payments",
    heading: "Accept Payments via QR, Orders & Settlement Accounts",
    intro:
      "Streamline how your business collects money from customers using static QR codes, payment orders, and linked settlement accounts. Real-time monitoring keeps incoming payments traceable and simplifies end-of-day reconciliation.",
    image: "/home/easy-payment3d.png",
    imageAlt: "Digital QR payment collection and settlement management",
    featuresTitle: "Collection Tools & Capabilities",
    features: [
      {
        tag: "QR Code",
        title: "Static & Counter QR Codes",
        text: "Display a scannable UPI QR at your shop or invoice so customers pay effortlessly from any supported UPI app.",
      },
      {
        tag: "Orders",
        title: "Collection Orders & Links",
        text: "Create structured payment requests tied to customer names, invoice IDs, or exact payable amounts.",
      },
      {
        tag: "Monitoring",
        title: "Live Transaction Status",
        text: "Track Paid, Pending, Expired, and Failed collection attempts without guessing from SMS screenshots.",
      },
      {
        tag: "Settlements",
        title: "Bank Settlement Accounts",
        text: "Review verified bank accounts where eligible collected funds settle as per partner schedules.",
      },
    ],
    comparison: {
      heading: "Static QR vs Dynamic Order / Collection Link",
      subheading: "Use the collection method that matches your counter or remote invoice workflow.",
      columns: ["Static QR Code", "Collection Order / Link"],
      rows: [
        { feature: "Customer enters amount manually", values: [true, "Fixed amount pre-filled"] },
        { feature: "Tied to specific invoice/order ID", values: ["General counter receipt", true] },
        { feature: "Works remotely over WhatsApp/email", values: ["Needs image sharing", true] },
        { feature: "Best suited for", values: ["Walk-in retail counters", "Deliveries, B2B invoices & remote sales"] },
      ],
    },
    stepsTitle: "How Inbound Collections Settle",
    steps: [
      { title: "Configure Settlement Account", text: "Add and verify the eligible bank account where collected funds should be settled." },
      { title: "Create QR or Collection Order", text: "Generate a counter QR or a specific order/link with customer details and exact amount." },
      { title: "Confirm Payment Inside Dashboard", text: "Verify the order changes to Paid/Success—never rely solely on a customer's edited screenshot." },
      { title: "Reconcile Settlement Reports", text: "Match collection totals, applicable fees, and net settled credits against your bank statement." },
    ],
    tipsTitle: "Smart Collection & Fraud-Prevention Tips",
    tips: [
      "Always verify payment success inside your Collections dashboard or bank alert before handing over goods.",
      "Double-check static QR stickers periodically at busy counters to ensure no one has pasted a fake sticker over yours.",
      "Remember that gross collections and net bank settlements may differ if MDR/platform fees, GST, or chargeback holds apply.",
      "Include clear invoice references in collection orders to make GST and monthly accounting effortless.",
      "Respond promptly to any chargeback/dispute notifications with invoice copies and delivery proofs.",
    ],
    useCasesTitle: "Business collection workflows supported",
    useCases: [
      { title: "Retail Shops & Walk-In Counters", text: "Display a static counter QR so customers pay quickly without counting cash or making exact change." },
      { title: "Delivery & Field Sales Teams", text: "Generate specific collection orders tied to invoice IDs so drivers collect verified digital payments." },
      { title: "Wholesale & Remote Sellers", text: "Share payment requests remotely and reconcile gross receipts vs bank settlements inside one dashboard." },
    ],
    statusInfo: {
      heading: "Collection Statuses & Settlement Verification",
      success: "Order marked Paid/Success inside your dashboard—safe to release goods and issue the receipt.",
      pending: "Customer's bank/UPI app has not confirmed final credit yet. Do not hand over goods based on screenshots.",
      failed: "Payment was declined or expired before completion; ask the customer to retry a fresh request.",
      notes: [
        "Inspect physical counter QR stickers periodically against tampering or pasted overlays.",
        "Net settlement credits may differ from gross collection totals if applicable MDR, GST, or holds apply.",
        "Retain customer invoices and delivery proofs in case of any bank chargeback or dispute.",
      ],
    },
    faqs: [
      ["When do collected funds settle into my bank account?", "Settlement timelines (same-day, T+1, or scheduled) depend on your active partner agreement, payment mode, and bank clearing holidays."],
      ["Can I check why a collection order stayed Pending?", "Pending means the customer's bank or UPI app hasn't confirmed final debit/credit yet. Avoid marking an order paid until status turns Success."],
      ["Are screenshots reliable proof of payment?", "No. Always confirm the credit directly inside your Collections dashboard or bank feed before releasing orders."],
      ["What if I need to change my settlement bank account?", "Submit updated account details through the verified settlement-account section; changes may require verification before taking effect."],
      ["How do collection reports help with accounting?", "Order logs group timestamps, payer info, status, gross amount, and references so you can reconcile receipts accurately."],
      ["What is the difference between a Static QR and a Dynamic Collection Order?", "Static QR lets customers type any amount at a physical counter, while a Dynamic Order locks a specific invoice amount and reference ID."],
      ["Can customers use any UPI app to pay a collection QR?", "Yes—standard interoperable UPI QRs work across participating Indian UPI apps subject to customer bank limits."],
      ["How should I handle a customer claiming they were charged twice?", "Verify both references in your Collections log; only one order normally shows Success, while failed attempts auto-reverse per bank timelines."],
    ],
  },

  "expense-cards": {
    eyebrow: "Business Spend Control",
    heading: "Manage Expense Cards, Spending Limits & Controls",
    intro:
      "Expense cards give teams a controlled way to handle approved business spending—such as travel, fuel, software subscriptions, or branch supplies—without sharing personal cards or juggling messy cash reimbursements.",
    image: "/credit/creditcard.png",
    imageAlt: "Business expense card and spending limits illustration",
    featuresTitle: "Spend Management Features",
    features: [
      {
        tag: "Limits",
        title: "Configurable Spend Caps",
        text: "Set daily, monthly, or per-transaction limits aligned with each employee, department, or branch budget.",
      },
      {
        tag: "Visibility",
        title: "Live Card Transaction Feed",
        text: "Monitor authorised spends, merchant names, timestamps, and declined attempts in real time.",
      },
      {
        tag: "Security",
        title: "Freeze & Channel Controls",
        text: "Lock or pause a misplaced card quickly and restrict online, POS, or contactless channels where supported.",
      },
      {
        tag: "Accounting",
        title: "Cleaner Reconciliation",
        text: "Separate business expenses from personal accounts to simplify monthly statements and tax records.",
      },
    ],
    comparison: {
      heading: "Expense Cards vs Petty Cash & Reimbursements",
      subheading: "See why structured cards improve visibility for growing teams.",
      columns: ["Expense Cards", "Petty Cash / Reimbursements"],
      rows: [
        { feature: "Pre-spend budget enforcement", values: [true, "Only discovered after spending"] },
        { feature: "Real-time merchant visibility", values: [true, "Delayed until receipts arrive"] },
        { feature: "Risk if lost or misused", values: ["Instant freeze & cap protection", "Cash rarely recoverable"] },
        { feature: "Month-end bookkeeping effort", values: ["Streamlined digital ledger", "Manual paper bill tallying"] },
      ],
    },
    stepsTitle: "How to Manage Expense Cards Effectively",
    steps: [
      { title: "Review Card Status & Balance", text: "Confirm the active card, available balance, and assigned purpose before authorising spend." },
      { title: "Set Practical Spend Limits", text: "Configure realistic daily or category caps so unexpected charges are blocked automatically." },
      { title: "Track Receipts & Transactions", text: "Match every card debit in the transaction feed with its GST invoice or expense memo." },
      { title: "Adjust or Freeze Promptly", text: "Lower limits after trips, close cards for exiting staff, and freeze immediately if compromised." },
    ],
    tipsTitle: "Card Security & Governance Tips",
    tips: [
      "Never share card numbers, CVVs, or OTPs over email, chat, or unverified phone calls.",
      "Keep international and high-value online channels disabled unless actively required for an approved purchase.",
      "Assign unique cards per team or cost centre rather than letting multiple employees share one physical card.",
      "Review declined transaction alerts—repeated declines can highlight either a tight limit or an unauthorised attempt.",
      "Archive GST invoices alongside transaction dates for clean corporate tax filings.",
    ],
    useCasesTitle: "How teams use Expense Cards responsibly",
    useCases: [
      { title: "Field & Travel Teams", text: "Cap daily fuel, transit, and meal budgets per cardholder instead of processing stacks of cash advances." },
      { title: "Operations & Branch Managers", text: "Separate store utilities, courier costs, and office supplies from personal bank accounts." },
      { title: "Finance & Admin Teams", text: "Track live spends, adjust caps quickly, and archive merchant statements for smooth month-end closing." },
    ],
    statusInfo: {
      heading: "Card Transaction Statuses & Controls",
      success: "Authorised and posted within card limits—attach the matching GST bill/memo for clean bookkeeping.",
      pending: "Temporary merchant pre-authorisation or awaiting settlement—monitor final posted value.",
      failed: "Declined due to cap exceeded, disabled channel (e.g. online/POS), expired card, or issuer checks.",
      notes: [
        "Card eligibility, spending channels, fees, and ATM access depend on the issuing partner's terms.",
        "Freeze any misplaced card immediately and never share card numbers, CVVs, or OTPs.",
      ],
    },
    faqs: [
      ["Can I temporarily freeze an expense card?", "Where card controls are enabled, you can pause or freeze a card temporarily and unfreeze it once safe—or permanently block it if lost."],
      ["Are expense cards the same as personal credit cards?", "No. Expense cards are managed spend instruments configured with specific budgets, limits, and transaction visibility governed by the active card issuer."],
      ["What happens if a purchase exceeds the card limit?", "The transaction is automatically declined to prevent unapproved overspending."],
      ["How do I dispute an unrecognised card transaction?", "Freeze the card immediately and contact support with the transaction date, amount, merchant name, and reference ID."],
      ["Can employees withdraw cash with expense cards?", "ATM cash access depends on the specific card product rules and configured permissions—always check issuer terms."],
      ["Can I enable online payments only when needed?", "Where supported by card controls, keeping online or contactless channels off until needed adds an extra layer of spend protection."],
      ["How do expense cards simplify GST accounting?", "Digital merchant feeds pair exact dates and amounts with uploaded supplier invoices, avoiding lost petty-cash slips."],
      ["What should we do when an employee exits the team?", "Review pending spends, collect any physical card, and permanently block or reassign access promptly."],
    ],
  },

  "identity-checks": {
    eyebrow: "KYC & Verification",
    heading: "Customer Verification, Document Checks & Compliance",
    intro:
      "Identity Checks help validate personal and business details through consented digital verification workflows. Accurate KYC checks protect users against impersonation, reduce payout errors, and support regulatory compliance across financial services.",
    image: "/image/panimg-23d.png",
    imageAlt: "Digital identity verification and KYC compliance check",
    featuresTitle: "Verification Capabilities",
    features: [
      {
        tag: "Identity",
        title: "PAN & Name Matching",
        text: "Confirm that submitted identity records match official details before onboarding accounts or partners.",
      },
      {
        tag: "Banking",
        title: "Bank Account Verification",
        text: "Validate account status and holder name before issuing high-value transfers or settlements.",
      },
      {
        tag: "Business",
        title: "Merchant & Entity Checks",
        text: "Support consented due-diligence checks for vendors, agents, and business applicants where enabled.",
      },
      {
        tag: "Audit Trail",
        title: "Structured Result History",
        text: "Review past check statuses (Verified, Mismatch, Pending, Failed) with timestamps and reference IDs.",
      },
    ],
    comparison: {
      heading: "Consented Digital Verification vs Manual Paper Checks",
      subheading: "Why structured digital checks improve speed and accuracy.",
      columns: ["Digital Identity Checks", "Manual Photocopy Review"],
      rows: [
        { feature: "Turnaround speed", values: ["Seconds to minutes (API-backed)", "Days of manual inspection"] },
        { feature: "Typo & forgery detection", values: ["Cross-checked against authoritative records", "Prone to human oversight"] },
        { feature: "Auditability", values: ["Timestamped status logs", "Scattered physical files"] },
        { feature: "Requires user consent", values: [true, true] },
      ],
    },
    stepsTitle: "How an Identity Check Works",
    steps: [
      { title: "Select Verification Type", text: "Pick the eligible identity, document, or bank verification check supported in your account." },
      { title: "Capture Consent & Details", text: "Enter only the minimum required ID/account details with explicit customer consent." },
      { title: "Run Verification Check", text: "The request validates against the participating verification provider securely." },
      { title: "Review & Store Result", text: "Inspect Verified / Mismatch / Failed results and save the reference for compliance records." },
    ],
    tipsTitle: "Privacy & Compliance Safeguards",
    tips: [
      "Always obtain clear user consent before running any identity, PAN, or bank verification check.",
      "Double-check spellings and ID numbers—common mismatches happen from transposed digits or initials vs full names.",
      "Use verification results solely for legitimate onboarding, fraud prevention, and permitted service workflows.",
      "Protect sensitive customer records strictly; avoid forwarding raw ID photos over unsecured chat groups.",
      "Follow applicable Indian data-protection rules and retention policies when storing KYC outcomes.",
    ],
    useCasesTitle: "Where digital identity checks add confidence",
    useCases: [
      { title: "Customer Onboarding", text: "Validate submitted personal details quickly before activating eligible services." },
      { title: "Retail & Partner Verification", text: "Confirm business ownership, bank accounts, and PAN records cleanly with consent." },
      { title: "Fraud-Prevention Reviews", text: "Spot mismatched names or inactive documents early before payouts or disbursements run." },
    ],
    statusInfo: {
      heading: "Verification Outcomes & Compliance Notes",
      success: "Submitted record matched the participating verification source. Save the reference ID for audit records.",
      pending: "Verification source may be experiencing brief downtime—check the log before submitting again.",
      failed: "Mismatch or invalid format found; inspect spelling, initials, or ID digits carefully before retrying.",
      notes: [
        "Always obtain informed customer consent before running any identity, PAN, or bank lookup.",
        "Never share raw customer ID photos over unsecured public messaging groups.",
        "Passing a verification check does not guarantee loan, credit, or partner onboarding approval.",
      ],
    },
    faqs: [
      ["Why did a verification return 'Mismatch'?", "Differences between the submitted name (e.g. middle name, initials, or marriage update) and the official record commonly trigger a mismatch status."],
      ["Is user consent required before running an identity check?", "Yes. All identity and KYC verification requests must only be performed with the individual's or entity's informed consent for a lawful purpose."],
      ["What if a check stays Pending or times out?", "Provider networks occasionally experience downtime. Check the verification result log before re-running to avoid duplicate requests."],
      ["Are verification charges refundable on a failed lookup?", "Billing rules depend on the verification type and active provider terms—check whether a check returned a technical failure vs a valid mismatch."],
      ["Does passing a basic check guarantee loan or service approval?", "No. Identity verification confirms submitted records; final approvals depend on each partner's broader underwriting and policy criteria."],
      ["What common mistakes cause avoidable verification failures?", "Typos in PAN letters/digits, using nicknames instead of legal document names, expired IDs, or entering outdated IFSC codes."],
      ["Can identity checks replace full regulated entity KYC?", "No. Basic checks assist onboarding, while regulated lenders, banks, or insurers apply their own mandatory KYC/AML procedures."],
      ["How long should verification records be handled securely?", "Follow applicable Indian data-protection laws, partner rules, and internal retention policies—restrict access only to authorised staff."],
    ],
  },

  rewards: {
    eyebrow: "Points & Cashback",
    heading: "Track Reward Points, Cashback & Redemption Offers",
    intro:
      "Get more from everyday digital payments, eligible recharges, and participating campaigns. Review active offers, understand eligibility rules, check expiry windows, and redeem earned rewards cleanly inside your Rewards dashboard.",
    image: "/about/gift.jpg",
    imageAlt: "Reward points, cashback and digital offers",
    featuresTitle: "Ways Rewards Work",
    features: [
      {
        tag: "Earn",
        title: "Eligible Transaction Rewards",
        text: "Earn points or cashback on qualifying payments, referrals, or promotional campaigns displayed in-app.",
      },
      {
        tag: "Offers",
        title: "Curated Partner Deals",
        text: "Browse available voucher offers and seasonal perks with clearly displayed redemption conditions.",
      },
      {
        tag: "Redeem",
        title: "Simple Redemption Flow",
        text: "Convert eligible balances or points into available rewards, vouchers, or credits per active terms.",
      },
      {
        tag: "History",
        title: "Transparent Tracking",
        text: "Follow earned, pending, redeemed, and expired entries so nothing catches you by surprise.",
      },
    ],
    comparison: {
      heading: "Cashback vs Reward Points vs Offer Vouchers",
      subheading: "Know what each reward type lets you do before redeeming.",
      columns: ["Cashback", "Reward Points", "Offer Vouchers"],
      rows: [
        { feature: "Form of benefit", values: ["Rupee value credit", "Point balance", "Discount / coupon code"] },
        { feature: "Minimum redemption threshold", values: ["Usually low / direct", "Often requires minimum slab", "Min order value applies"] },
        { feature: "Expiry window", values: ["Check credit terms", "Commonly time-bound", "Valid until offer end date"] },
        { feature: "Eligible transactions", values: ["Select qualifying payments", "Participating actions", "Listed partner brands/categories"] },
      ],
    },
    stepsTitle: "How to Earn & Redeem Rewards",
    steps: [
      { title: "Check Active Eligibility", text: "Review campaign terms, minimum amount, and payment mode BEFORE making a qualifying transaction." },
      { title: "Complete Qualifying Action", text: "Finish the payment or referral cleanly and wait for verification to complete." },
      { title: "Confirm Credit Status", text: "Watch the reward move from Pending to Available in your Rewards ledger." },
      { title: "Redeem Before Expiry", text: "Pick an eligible redemption option and retain the confirmation reference." },
    ],
    tipsTitle: "Avoiding Missed Rewards",
    tips: [
      "Always check expiry dates—unused promotional points or vouchers typically lapse automatically once expired.",
      "Cancelled, refunded, or disputed qualifying transactions usually reverse any associated reward points or cashback.",
      "Duplicate, self-referred, or non-genuine activity violates fair-use terms and can forfeit reward eligibility.",
      "Check whether promo codes must be applied prior to checkout—most offers cannot be applied retroactively.",
      "Keep screenshots of active campaign rules only for reference; live in-app terms govern final eligibility.",
    ],
    useCasesTitle: "How users benefit from tracking Rewards",
    useCases: [
      { title: "Regular Bill & Recharge Users", text: "Check active eligibility terms before routine payments so valid rewards aren't missed." },
      { title: "Referral Participants", text: "Monitor pending and credited referral entries alongside other platform perks." },
      { title: "Voucher Collectors", text: "Track validity dates cleanly and redeem earned balances before expiry windows close." },
    ],
    statusInfo: {
      heading: "Reward Credit Statuses & Fair-Use Rules",
      success: "Verified and moved into Available balance or redeemable voucher state.",
      pending: "Awaiting transaction confirmation, verification check, or return/cancellation window closure.",
      failed: "Ineligible, expired, or reversed due to a cancelled/refunded qualifying transaction.",
      notes: [
        "Reward values, caps, and offer availability are governed strictly by active in-app terms.",
        "Duplicate, self-referred, or non-genuine activity forfeits eligibility.",
        "No unverified cashback or guaranteed reward promises apply outside displayed active offers.",
      ],
    },
    faqs: [
      ["Why is my reward still showing Pending?", "Rewards generally stay pending until the underlying payment or referral passes verification and any return/cancellation window closes."],
      ["Can reward points be transferred to someone else?", "Reward points are tied to your registered account and are generally non-transferable unless a feature explicitly supports sharing."],
      ["Do rewards expire?", "Many promotional points and vouchers carry a validity period displayed in your Rewards view. Redeem eligible benefits before expiry."],
      ["What happens to cashback if my order is refunded?", "When a qualifying transaction fails or is refunded, the corresponding cashback or points are normally reversed."],
      ["Why didn't my payment earn a reward?", "Common reasons include falling below minimum transaction value, using an excluded category/payment mode, or hitting a campaign cap."],
      ["Can two promotional offers be combined on one transaction?", "Stacking depends on the individual offer rules shown before checkout—most campaigns allow one active benefit per qualifying action."],
      ["Where can I check past redeemed rewards?", "Open your Rewards history/ledger inside the dashboard to view earned, redeemed, expired, and reversed entries."],
      ["What should I do if a verified reward appears missing?", "Allow time for the verification window shown in the offer terms, then contact support with the transaction reference ID."],
    ],
  },

  account: {
    eyebrow: "Account & Settings",
    heading: "Manage Your Profile, Balance, Disputes & Preferences",
    intro:
      "Your Account workspace brings together profile settings, KYC status, wallet summary, settlement records, invoices, and dispute tracking—helping you keep both personal and business account details accurate and secure.",
    image: "/about/user.png",
    imageAlt: "User account profile, settings and invoices overview",
    featuresTitle: "What Lives Inside Your Account Hub",
    features: [
      {
        tag: "Profile",
        title: "Identity & Contact Settings",
        text: "Keep your legal name, registered email, mobile number, and business address up to date.",
      },
      {
        tag: "Overview",
        title: "Balance & Activity Snapshot",
        text: "Check current balances, recent transactions, and settlement summaries from a single view.",
      },
      {
        tag: "Records",
        title: "Invoices & Tax Documents",
        text: "Access downloadable invoices and billing summaries needed for accounting or GST reconciliation.",
      },
      {
        tag: "Resolution",
        title: "Disputes & Support Tracking",
        text: "Monitor raised transaction disputes, chargebacks, and resolution updates transparently.",
      },
    ],
    comparison: {
      heading: "Basic Account vs Fully Verified (KYC) Account",
      subheading: "Completing verification unlocks broader capabilities and smoother settlements.",
      columns: ["Basic / Unverified", "Verified (KYC Complete)"],
      rows: [
        { feature: "Browse services & guides", values: [true, true] },
        { feature: "Access higher transaction/payout limits", values: [false, true] },
        { feature: "Full settlement & partner services", values: ["Limited", "Subject to partner eligibility"] },
        { feature: "Dispute & compliance readiness", values: ["May need KYC first", "Streamlined"] },
      ],
    },
    stepsTitle: "Recommended Monthly Account Checkup",
    steps: [
      { title: "Review Profile & Contact Info", text: "Ensure your email and mobile number are current so OTPs and security alerts reach you." },
      { title: "Check KYC & Business Status", text: "Confirm there are no pending document requests or expiring verification items." },
      { title: "Download Monthly Invoices", text: "Save statements and invoices promptly for bookkeeping and tax filings." },
      { title: "Inspect Open Disputes", text: "Follow up on any pending tickets or reconciliation mismatches before closing your books." },
    ],
    tipsTitle: "Account Security Habits",
    tips: [
      "Use a strong, unique password for finUnique—avoid reusing passwords from email or social media.",
      "Always log out after using a shared laptop, internet café PC, or borrowed mobile phone.",
      "Review login and transaction alerts promptly; contact support immediately if you spot unfamiliar activity.",
      "Never share OTPs, MPINs, or session links with anyone claiming to assist with KYC or account upgrades.",
      "Keep GST/business billing details accurate so newly generated invoices carry the right tax information.",
    ],
    useCasesTitle: "How Account tools serve every user type",
    useCases: [
      { title: "Individual Users", text: "Keep phone/email updated, check profile verification, and download past payment receipts anytime." },
      { title: "Retailers & Partners", text: "Monitor settlement summaries, KYC status, and dispute updates from a single organised panel." },
      { title: "Business Finance Teams", text: "Download GST-ready invoices and review transaction preferences cleanly during monthly closing." },
    ],
    statusInfo: {
      heading: "Account Verification & Record Notes",
      success: "Profile and KYC records are verified, enabling full eligible service and settlement access.",
      pending: "Verification update or contact change is awaiting OTP/document review.",
      failed: "Document mismatch or incomplete field found—update details carefully and resubmit.",
      notes: [
        "Use a strong, unique password and always log out on shared devices.",
        "Security-sensitive profile edits require OTP/verification checks to prevent account takeover.",
        "Contact support immediately if you notice any unrecognised sign-in or dispute notice.",
      ],
    },
    faqs: [
      ["How do I update my registered mobile number or email?", "Open Profile settings to request updates—security changes typically require OTP or verification confirmation to protect your account."],
      ["Where can I find past invoices and settlement summaries?", "Check the Invoices and Settlements tabs inside your Account page to view or download available historical records."],
      ["What if I notice an unauthorised transaction?", "Change your password immediately, contact finUnique support with the transaction reference, and alert your bank or payment provider."],
      ["Why are some features restricted on my account?", "Certain financial, payout, or lead services require completed KYC verification, partner activation, or specific account roles."],
      ["How do I track a dispute I raised?", "Open the Disputes section in your Account hub to inspect status updates and share any requested supporting documents."],
      ["Should I keep my GST or business billing address updated?", "Yes—keeping billing info current ensures newly issued invoices carry accurate tax details for accounting."],
      ["Can I use one account across desktop and mobile?", "Yes, sign in with your registered credentials to access consistent profile, history, and invoice records on either device."],
      ["What should I do before handing over a shared shop computer?", "Always sign out fully from your finUnique session and avoid saving account passwords in public browser autofill."],
    ],
  },

  notifications: {
    eyebrow: "Alerts & Updates",
    heading: "Stay Informed With Real-Time Payment & Security Alerts",
    intro:
      "Notifications deliver timely visibility into recharges, bill confirmations, payouts, settlements, KYC updates, and critical security events—so you can spot issues fast and never miss an important status change.",
    image: "/image/contact-support-hero.png",
    imageAlt: "Real-time transaction, payout and security alerts",
    featuresTitle: "Types of Alerts You May Receive",
    features: [
      {
        tag: "Payments",
        title: "Transaction & Bill Updates",
        text: "Confirmations for successful, pending, failed, or reversed recharges, utility bills, and bookings.",
      },
      {
        tag: "Payouts",
        title: "Disbursement & Settlement Alerts",
        text: "Track when scheduled payouts execute, UTRs arrive, or bank settlements complete.",
      },
      {
        tag: "Security",
        title: "Login & Account Safeguards",
        text: "Timely warnings for new sign-ins, password resets, or profile/KYC status updates.",
      },
      {
        tag: "Reminders",
        title: "Service & Action Notices",
        text: "Helpful prompts when pending disputes need documents or recurring items approach due dates.",
      },
    ],
    comparison: {
      heading: "Alert Priority Levels Explained",
      subheading: "Know which notifications deserve immediate attention.",
      columns: ["High Priority (Security)", "Operational (Transactions)", "Informational (Updates)"],
      rows: [
        { feature: "Example event", values: ["New login / password change", "Failed payout / pending bill", "Offer or service guide notice"] },
        { feature: "Action needed", values: ["Verify immediately", "Check reference & status", "Read when convenient"] },
        { feature: "Recommended channel", values: ["In-app + SMS / Email", "In-app + Email", "In-app"] },
      ],
    },
    stepsTitle: "How to Manage Notifications Effectively",
    steps: [
      { title: "Check Unread Priority Alerts", text: "Review security and failed-transaction alerts first whenever you open your account." },
      { title: "Open Reference Details", text: "Click through to the linked transaction or statement page to verify live status before acting." },
      { title: "Keep Contact Channels Active", text: "Ensure your registered email and mobile aren't blocking alerts in spam/DND folders." },
      { title: "Clear Processed Items", text: "Mark resolved notifications as read so new actionable items always stand out clearly." },
    ],
    tipsTitle: "Spotting Fake Alerts & Phishing Messages",
    tips: [
      "Always verify payment or refund notices directly inside the finUnique Notifications centre or Wallet Statement—never trust SMS links blindly.",
      "Official finUnique alerts will NEVER ask you to reply with an OTP, UPI PIN, card CVV, or remote-access app code.",
      "Double-check sender addresses on email alerts; be cautious of lookalike domains or urgent threats demanding immediate transfers.",
      "If you receive a login alert you don't recognise, change your password immediately and contact support.",
      "Regularly review unread notices if you manage payouts or collections so failed attempts are resolved quickly.",
    ],
    useCasesTitle: "How alerts help across everyday workflows",
    useCases: [
      { title: "Personal Account Holders", text: "Receive instant peace-of-mind updates for recharges, bills, logins, and password changes." },
      { title: "Active Retailers", text: "Spot failed or pending customer requests fast so issues get resolved before customers leave the counter." },
      { title: "Business Operators", text: "Track payout execution, UTR arrivals, and bank settlement credits without refreshing dashboards constantly." },
    ],
    statusInfo: {
      heading: "Notification Reliability & Security Notes",
      success: "Transactional/security alert logged inside your Notifications feed and dispatched to eligible active channels.",
      pending: "Carrier SMS/email delivery may lag slightly during peak traffic—always trust the live in-app transaction ledger.",
      failed: "Check spam/junk folders, registered contact info, and carrier DND settings if external alerts fail to arrive.",
      notes: [
        "Never act on suspicious SMS/email links demanding OTPs, UPI PINs, or urgent account transfers.",
        "Always confirm live Success status inside your dashboard or statement before releasing goods or cash.",
      ],
    },
    faqs: [
      ["Why am I not receiving email or SMS alerts?", "Check spam/junk folders, verify your registered mobile/email inside Account settings, and confirm carrier DND isn't blocking transactional messages."],
      ["Can I rely on a notification alone to release goods?", "Use notifications as a prompt—always open the linked transaction or Collections dashboard to verify Success status before fulfilling orders."],
      ["How long do notifications stay in my feed?", "Recent account and transaction alerts remain visible inside your Notifications history, while permanent financial records stay in your Wallet Statement."],
      ["What if I get an alert for a transaction I didn't make?", "Secure your account password immediately and report the alert reference to finUnique support right away."],
      ["Do marketing notifications affect critical security alerts?", "No. Transactional and security notifications are treated separately from promotional updates to protect account safety."],
      ["How can I tell an official alert apart from a phishing message?", "Official messages never request OTPs, PINs, CVVs, or remote-access apps—always verify alert details directly after logging into the official finUnique portal."],
      ["Will I be notified when a scheduled payout executes or fails?", "Yes, eligible payout status changes generate activity updates so you can review UTRs or resolve rejected beneficiaries promptly."],
      ["Why should I review unread notifications regularly?", "Clearing unread items quickly ensures high-priority security alerts or pending KYC requests never get buried under routine updates."],
    ],
  },

  courier: {
    eyebrow: "Domestic Parcel Guide",
    heading: "Send Parcels Across India With Live Tracking",
    intro:
      "Compare participating courier partners by delivery speed, weight slab, and serviceability before booking pickups. Proper packaging, accurate dimensions, and clear invoices help parcels move smoothly from pickup to doorstep delivery.",
    image: "/booking/bus1.png",
    imageAlt: "Domestic parcel shipping and courier booking guide",
    featuresTitle: "Courier Booking Capabilities",
    features: [
      {
        tag: "Compare",
        title: "Multi-Courier Options",
        text: "Review available surface and air courier partners by estimated delivery days and freight rate.",
      },
      {
        tag: "Pickup",
        title: "Saved Address Book",
        text: "Reuse verified sender and recipient pincodes, landmarks, and phone numbers for faster dispatch.",
      },
      {
        tag: "Tracking",
        title: "AWB & Live Status",
        text: "Track Manifested, Picked Up, In Transit, Out for Delivery, and Delivered milestones via AWB.",
      },
      {
        tag: "Billing",
        title: "Transparent Weight Slabs",
        text: "Review dead weight vs volumetric weight rules before booking to avoid unexpected weight-discrepancy charges.",
      },
    ],
    comparison: {
      heading: "Surface (Road) vs Air Express Courier",
      subheading: "Balance shipping budget against transit speed for every parcel.",
      columns: ["Surface / Standard", "Air / Express"],
      rows: [
        { feature: "Typical transit time", values: ["3–7 working days (route-based)", "1–3 working days (major cities)"] },
        { feature: "Shipping cost", values: ["More economical", "Higher priority freight"] },
        { feature: "Suited for heavy/bulky parcels", values: [true, "Expensive for heavy boxes"] },
        { feature: "Restricted liquids/batteries", values: ["Check carrier policy", "Strictly regulated"] },
      ],
    },
    stepsTitle: "4 Steps to Ship a Parcel Cleanly",
    steps: [
      { title: "Check Pincode & Weight", text: "Enter pickup/drop pincodes, actual weight, and box length × breadth × height accurately." },
      { title: "Select Courier Partner", text: "Compare displayed transit estimates, COD/prepaid options, and freight rates." },
      { title: "Pack & Label Securely", text: "Use sturdy boxes, cushioning for fragile goods, and paste the printed shipping label flat on top." },
      { title: "Handover & Track AWB", text: "Get pickup confirmation and monitor the Air Waybill (AWB) status until final delivery." },
    ],
    tipsTitle: "Packaging & Weight-Discrepancy Tips",
    tips: [
      "Courier freight charges the HIGHER of actual dead weight or volumetric weight (L × B × H ÷ 5000 in cm)—avoid oversized empty boxes.",
      "Take a quick photo of the packed parcel on a weighing scale before handover in case of a carrier weight dispute.",
      "Never pack prohibited items (flammables, aerosols, loose lithium batteries, cash, or restricted liquids).",
      "Include an invoice or declaration slip inside commercial shipments to avoid hub/state-border holds.",
      "Double-check the recipient's phone number and pincode so deliveries don't return as RTO (Return to Origin).",
    ],
    useCasesTitle: "Who uses domestic Courier services",
    useCases: [
      { title: "Personal Senders", text: "Send documents, gifts, or personal belongings safely to family across serviceable pincodes." },
      { title: "Small Sellers & Boutiques", text: "Compare surface vs air options and dispatch customer orders using saved address books." },
      { title: "Offices & Retailers", text: "Ship spare parts, samples, or stock transfers with AWB tracking and clear weight-slab checks." },
    ],
    statusInfo: {
      heading: "Shipment Status & Delivery Notes",
      success: "Delivered milestone recorded against the AWB tracking number with recipient handover confirmation.",
      pending: "In Transit or Out for Delivery—monitor courier scans and keep the recipient phone reachable.",
      failed: "Delivery Attempt Failed / RTO triggered (unreachable recipient, incorrect pincode, or refused parcel).",
      notes: [
        "Freight bills whichever is higher between actual packed weight and volumetric weight.",
        "Prohibited items (flammables, aerosols, loose batteries, cash) must not be shipped.",
        "Keep photos of sealed packed parcels and printed labels to resolve weight discrepancies.",
      ],
    },
    faqs: [
      ["What is volumetric weight?", "Volumetric weight measures how much space a parcel occupies in a vehicle or plane—typically calculated as (Length × Breadth × Height in cm) ÷ 5000. Couriers bill whichever is higher between actual and volumetric weight."],
      ["What does RTO mean in courier tracking?", "Return to Origin (RTO) occurs when a parcel cannot be delivered after repeated attempts (wrong address, unreachable recipient, or refusal) and is returned to the sender."],
      ["Can I send fragile or liquid items?", "Fragile items require proper bubble-wrap and 'Fragile' labelling, while liquids, batteries, and perishables are strictly restricted on many couriers—check carrier rules before booking."],
      ["Where do I track my booked shipment?", "Use the generated Air Waybill (AWB) tracking number inside your shipment history to follow live scan updates."],
      ["How do I avoid extra weight charges after pickup?", "Measure the sealed outer box dimensions and total packed weight accurately before booking—not just the unwrapped product weight."],
      ["What documents should accompany a commercial parcel?", "Include a clear invoice or shipment declaration listing contents and declared value so parcels clear transit checks smoothly."],
      ["Should I choose Surface or Air courier?", "Choose Surface for heavier, non-urgent parcels on a budget, and Air Express for urgent, lightweight shipments between major cities."],
      ["What if a pickup does not arrive during the scheduled slot?", "Verify pickup address, phone reachability, and AWB status inside shipment history, then contact support with the booking ID."],
    ],
  },

  "payment-solutions": {
    eyebrow: "Merchant Acceptance Suite",
    heading: "QR, POS, Payment Links & Online Gateways",
    intro:
      "Choose business payment acceptance tools that match how you sell—at a physical retail counter, over WhatsApp, via field deliveries, or through an e-commerce website. Offering seamless digital checkout helps reduce cash handling and speed up reconciliation.",
    image: "/financial-payments/credit-card-bill.png",
    imageAlt: "Merchant QR, POS, payment links and payment gateway tools",
    featuresTitle: "Business Acceptance Solutions",
    features: [
      {
        tag: "In-Store",
        title: "QR Codes & Voice Soundbox",
        text: "Accept contactless UPI payments with instant audible confirmation alerts at busy retail counters.",
      },
      {
        tag: "Card Terminal",
        title: "POS Swipe / Tap Machines",
        text: "Accept debit cards, credit cards, contactless tap-to-pay, and supported EMI options on counter terminals.",
      },
      {
        tag: "Remote",
        title: "Payment Links",
        text: "Send clickable payment URLs over SMS, WhatsApp, or email—no website required to collect invoices.",
      },
      {
        tag: "Online",
        title: "Website Payment Gateway",
        text: "Integrate UPI, cards, net banking, and wallets directly into your website or mobile app checkout.",
      },
    ],
    comparison: {
      heading: "Which Payment Solution Fits Your Business?",
      subheading: "Match your customer checkout channel to the right acceptance tool.",
      columns: ["QR / Soundbox", "POS Machine", "Payment Link", "Payment Gateway"],
      rows: [
        { feature: "Website / app needed", values: [false, false, false, true] },
        { feature: "Debit / Credit card tap & swipe", values: [false, true, "Online cards", "Online cards"] },
        { feature: "Instant voice alert option", values: [true, "Printed / digital slip", "Dashboard/SMS alert", "Webhook/dashboard"] },
        { feature: "Ideal business type", values: ["Kirana, cafés & walk-in shops", "Retail, showrooms & clinics", "Freelancers, WhatsApp & B2B sellers", "E-commerce & SaaS apps"] },
      ],
    },
    stepsTitle: "Typical Merchant Onboarding Process",
    steps: [
      { title: "Select Acceptance Tool", text: "Choose QR/Soundbox, POS terminal, payment links, or gateway based on your sales channel." },
      { title: "Submit Business & KYC Details", text: "Provide PAN, bank account proof, business address, and applicable GST/registration records." },
      { title: "Verification & Activation", text: "Partner bank/payment aggregator reviews eligibility, risk profile, and merchant category code (MCC)." },
      { title: "Start Accepting & Reconciling", text: "Go live, track incoming transactions, and verify settlements into your linked business bank account." },
    ],
    tipsTitle: "Smart Merchant Checkout Tips",
    tips: [
      "Always review MDR (Merchant Discount Rate), device rental/deposit, GST, and settlement cycle terms before signing.",
      "Keep business bank accounts and KYC documents strictly matched to the registered legal entity name.",
      "Save customer order invoices and delivery proofs for card/gateway transactions to respond cleanly to chargebacks.",
      "Never accept third-party payments on behalf of unknown entities—merchant accounts are restricted to declared business activity.",
      "Display clear refund, shipping, and privacy policies on websites applying for online payment gateways.",
    ],
    useCasesTitle: "Merchant acceptance solutions across business types",
    useCases: [
      { title: "Kirana, Cafés & Local Shops", text: "Deploy UPI QR and voice Soundbox alerts for speedy, zero-hassle counter checkout." },
      { title: "Showrooms, Clinics & Services", text: "Add POS card terminals for debit, credit, and tap-to-pay customer convenience." },
      { title: "Online, WhatsApp & B2B Sellers", text: "Collect invoices remotely via Payment Links or integrate a website Payment Gateway." },
    ],
    statusInfo: {
      heading: "Merchant Onboarding & Settlement Statuses",
      success: "Merchant KYC verified and live checkout active—settlements follow your partner schedule.",
      pending: "Document review, MCC check, or bank verification in progress—keep contact details reachable.",
      failed: "Incomplete KYC, mismatched bank name, or missing website policies (for gateways); fix and resubmit.",
      notes: [
        "Verify MDR, rental/deposit fees, GST, and settlement timelines directly with the partner provider.",
        "Display refund, shipping, and privacy policies clearly on websites applying for online gateways.",
        "Merchant accounts must be used only for the declared business activity.",
      ],
    },
    faqs: [
      ["Do I need a website to accept online payments from customers?", "No. Payment Links let you collect remote payments via WhatsApp, SMS, or email without building a website."],
      ["What documents are typically required for merchant onboarding?", "Commonly proprietor/entity PAN, Aadhaar/ID proof, active current or eligible bank account details, business proof, and GST/website policies (for online gateways)."],
      ["How fast do merchant settlements arrive?", "Settlement cycles (instant, T+1, or T+2) depend on the payment method, risk category, and partner bank/aggregator terms."],
      ["What is MDR?", "Merchant Discount Rate (MDR) is the applicable transaction processing fee charged on eligible card/gateway payments per active pricing schedules."],
      ["Can one business use both QR/Soundbox and a POS machine?", "Yes—many retail stores combine UPI QR for fast small bills with a POS terminal for debit/credit card customers."],
      ["Why might an online payment gateway application be delayed?", "Common reasons include missing refund/privacy policy pages, unclear product listings, or bank-name mismatch on submitted KYC documents."],
      ["Should I keep invoices for card and gateway payments?", "Yes—retaining invoices and delivery proofs protects your business during any customer dispute or bank chargeback inquiry."],
      ["Does applying for a payment solution guarantee approval?", "No. Final onboarding, pricing, risk checks, and settlement eligibility rest with the participating bank or payment aggregator."],
    ],
  },

  "my-applications": {
    eyebrow: "Application Tracker",
    heading: "Track Your Service Applications & Status History",
    intro:
      "My Applications gives you one central view to monitor every submitted service request—whether Wi-Fi connection, rooftop solar installation, payment solutions, or supported lead products—along with timestamped status updates and next actions.",
    image: "/about/Utility3d.png",
    imageAlt: "Track submitted service applications and status updates",
    featuresTitle: "What You Can Monitor Here",
    features: [
      {
        tag: "Centralised",
        title: "All Requests in One View",
        text: "See active, completed, and pending applications across supported lead services without searching old emails.",
      },
      {
        tag: "Timeline",
        title: "Status Change History",
        text: "Review when an application was submitted, verified, assigned to a partner, or updated.",
      },
      {
        tag: "Actionable",
        title: "Spot Missing Info Early",
        text: "Quickly notice if a partner requests a callback, clarification, or additional document.",
      },
      {
        tag: "Reference",
        title: "Easy Support Lookup",
        text: "Keep your Application ID handy whenever following up with finUnique support.",
      },
    ],
    comparison: {
      heading: "Common Application Statuses Explained",
      subheading: "Understand what each stage means for your submitted request.",
      columns: ["Status", "What It Means", "Typical Next Step"],
      rows: [
        { feature: "Submitted / Received", values: ["Request logged successfully", "Wait for initial verification review"] },
        { feature: "Under Review / Verification", values: ["Details/KYC being checked", "Keep phone reachable for calls/OTPs"] },
        { feature: "Assigned / In Progress", values: ["Shared with relevant partner", "Respond to survey/onboarding follow-up"] },
        { feature: "Completed / Closed", values: ["Service request finalised", "Retain reference ID for future queries"] },
      ],
    },
    stepsTitle: "How to Get the Fastest Turnaround",
    steps: [
      { title: "Keep Details Accurate", text: "Double-check mobile number, pincode, and product category when submitting any new request." },
      { title: "Stay Reachable", text: "Answer scheduled partner callback slots promptly so verification and site surveys aren't delayed." },
      { title: "Prepare Basic Docs", text: "Keep ID, address proof, or latest utility bill ready for services like Wi-Fi, Solar, or Merchant POS." },
      { title: "Track by Reference ID", text: "Check My Applications regularly and quote the exact Application ID if contacting support." },
    ],
    tipsTitle: "Application Tracking Tips",
    tips: [
      "Avoid submitting duplicate applications for the exact same address/request—it can slow down partner assignment.",
      "Review status timestamps carefully before escalating; partner verification can vary by location and working days.",
      "Never pay unverified cash deposits to anyone claiming to speed up an application without official confirmation.",
      "Ensure your email and mobile notifications are active so update alerts don't get missed.",
      "Keep closed/completed application IDs saved for warranty, installation, or onboarding follow-ups.",
    ],
    useCasesTitle: "How My Applications keeps service requests organised",
    useCases: [
      { title: "Homeowners & Families", text: "Monitor Wi-Fi broadband or rooftop solar installation requests from submission through partner callback." },
      { title: "Merchants & Retailers", text: "Track QR, POS, or Payment Gateway onboarding progress without juggling repeated phone calls." },
      { title: "Banking & Card Applicants", text: "Review submitted lead IDs and status timestamps cleanly before reaching out to support." },
    ],
    statusInfo: {
      heading: "Application Tracking & Approval Notes",
      success: "Application finalised/completed—retain the reference ID for warranty or post-activation support.",
      pending: "Submitted, Under Review, or Assigned to Partner—keep your mobile reachable for verification calls.",
      failed: "Rejected, Cancelled, or Service Unavailable in your pincode/profile per partner eligibility.",
      notes: [
        "Avoid submitting duplicate applications for the same request and address.",
        "Never pay unverified cash fees to anyone promising faster application approval.",
        "Final feasibility, approval, and onboarding decisions rest solely with the participating partner.",
      ],
    },
    faqs: [
      ["Which applications appear inside My Applications?", "Eligible lead and service requests submitted under your signed-in finUnique account (such as Wi-Fi, Solar, or Payment Solutions) appear here."],
      ["Why hasn't my application status changed yet?", "Verification and partner callbacks typically occur on business days and depend on local serviceability and queue volume."],
      ["Can I submit more than one type of service application?", "Yes—you can apply for different services independently and track each under its own Application ID."],
      ["What should I do if a partner hasn't contacted me?", "Check that your mobile number is correct, allow standard working-day review time, and contact support with your Application ID."],
      ["Does submitting an application guarantee service approval?", "No. Final feasibility, installation availability, underwriting, and onboarding approval rest with the respective partner or provider."],
      ["Can I update incorrect contact info after submitting?", "Reach out to support quickly with your Application ID and the corrected details so the team can advise the best next step."],
      ["What information should I keep ready for partner callbacks?", "Keep your Application ID, basic KYC documents, address proof, or utility bill handy depending on the service requested."],
      ["Why was an application marked unavailable for my area?", "Certain services (like fiber Wi-Fi, POS pickup, or solar installers) depend on local pincode coverage and partner network availability."],
    ],
  },
};

