/* All site copy lives here. No clients, results or credentials are invented. */

export const disciplines = ["Microfinance", "CRM", "AI workflows", "Hospitals", "Hotels", "Payments", "ERP"];

export const services = [
  {
    id: "microfinance",
    short: "Lend",
    title: "Microfinance & Lending Systems",
    tagline: "Every loan, repayment and shilling accounted for.",
    img: "/images/loans.webp",
    alt: "Illustration of a loan portfolio with repayment progress",
    items: ["Loan management", "Savings & members", "Arrears & collections"],
    detail:
      "Approvals follow your own rules, with a separate person to check where money is involved. Every change is recorded with who made it and when, so audits start from facts.",
    intro:
      "Lending runs on trust and accurate numbers. We build systems for microfinance institutions, SACCOs and lenders that follow a loan from application to final repayment, across every branch and field officer.",
    capabilities: ["Borrower & group records", "Loan products & interest rules", "Approval workflows", "Repayment schedules & penalties", "Savings & share accounts", "Arrears tracking & reminders", "Mobile money disbursement & collection"],
    deliverables: ["Loan management system", "Officer & branch portals", "Portfolio-at-risk reports", "General ledger & accounting export", "Audit trail", "Moved & checked loan data"],
    bestFor: ["Microfinance institutions", "SACCOs & credit unions", "Digital lenders", "Branches working from spreadsheets"],
    note: "Licensing and regulatory reporting remain the responsibility of the lender. We build the system to support the rules that apply to you.",
  },
  {
    id: "crm",
    short: "Manage",
    title: "CRM & Business Systems",
    tagline: "Customers, sales and operations in one place.",
    img: "/images/crm.webp",
    alt: "Illustration of a CRM sales pipeline",
    items: ["CRM", "ERP & accounting links", "HR & inventory"],
    detail:
      "Start with the part that hurts most, such as sales or stock, and add the rest when you are ready. Each part shares the same customers, users and permissions.",
    intro:
      "When customer details live in phones, inboxes and notebooks, business gets lost. We build CRM and back-office systems around the way you sell and work, so everyone sees the full history and knows what to do next.",
    capabilities: ["Contacts & customer history", "Sales pipeline & quotations", "Tasks, reminders & follow-ups", "Invoicing & accounting links", "Inventory & purchasing", "Staff records & approvals"],
    deliverables: ["Custom CRM or ERP", "Sales & performance dashboards", "Email & SMS notifications", "Role-based access", "Imported customer data", "Staff training"],
    bestFor: ["Growing sales teams", "Multi-branch companies", "Replacing several disconnected tools", "Outgrown off-the-shelf software"],
  },
  {
    id: "ai",
    short: "Automate",
    title: "AI Workflows & Integration",
    tagline: "Routine work handled, with your people in charge.",
    img: "/images/ai.webp",
    alt: "Illustration of an AI workflow reading an invoice and waiting for approval",
    items: ["Document reading", "AI assistants", "Workflow automation"],
    detail:
      "AI prepares the work and your team makes the decisions that matter. Every step is recorded, unclear cases go to a person and you can switch any part off.",
    intro:
      "A lot of the working day goes into reading, sorting, copying and replying. We build AI workflows that take on that routine work and connect them to the systems you already use, so your team doesn’t have to learn another tool.",
    capabilities: ["Finding the right tasks to automate", "Reading invoices, forms & IDs", "Sorting & drafting replies", "Assistants that answer from your own documents", "Summaries & report drafts", "Connecting AI to your CRM, ERP or database", "Approval steps & activity logs"],
    deliverables: ["Workflow map", "Trial on your own examples", "Working AI workflow", "Integration with your systems", "Accuracy & cost reports", "Staff training & usage guide"],
    bestFor: ["Teams buried in paperwork", "Busy customer support", "Adding AI to an existing system", "Repeated manual data entry"],
    note: "AI can make mistakes. We test it on your own examples first and keep a person in charge of decisions about money, health or credit.",
  },
  {
    id: "systems",
    short: "Operate",
    title: "Hospital & Hotel Systems",
    tagline: "Your whole operation, on one screen.",
    img: "/images/health.webp",
    alt: "Illustration of a hospital ward overview",
    items: ["Hospitals & clinics", "Hotels & lodges", "Restaurants & bars"],
    detail:
      "Every system comes with roles and permissions, an activity log and reports that managers can read without asking anyone for help.",
    intro:
      "Hospitals and hotels run on hundreds of small daily actions. We build systems that connect them, so the front desk, the wards or rooms, the back office and management all see the same picture.",
    capabilities: ["Workflow mapping", "Bookings & reservations", "Patient & ward records", "Pharmacy & laboratory", "Billing & invoicing", "Stock & purchasing", "Roles & permissions"],
    deliverables: ["Process map", "Custom management system", "Data moved from old tools", "Management reports", "User guides", "On-site or remote training"],
    bestFor: ["Hotels & lodges", "Hospitals & clinics", "Multi-branch businesses", "Teams still on paper"],
  },
  {
    id: "payments",
    short: "Connect",
    title: "Payments & Integrations",
    tagline: "Money and data, moving safely.",
    img: "/images/payments.webp",
    alt: "Illustration of a mobile payment and a matched transaction list",
    items: ["Mobile money & cards", "Bank gateways", "Forex & escrow"],
    detail:
      "We plan for the difficult moments too: dropped connections, duplicate callbacks and payments that arrive late. Every transaction can be traced from start to finish.",
    intro:
      "Taking a payment is easy. Taking thousands and having every one match your books is the real work. We connect your software to payment providers and other services, and make sure the numbers agree.",
    capabilities: ["Payment gateway integration", "Mobile money integration", "Automatic reconciliation", "API design", "Accounting & third-party links", "Escrow & payout flows", "Forex bureau systems"],
    deliverables: ["Working integration", "Transaction records & audit trail", "Reconciliation reports", "Error handling & alerts", "API documentation"],
    bestFor: ["Accepting payments online", "Ending manual matching", "Linking separate systems", "Fintech products"],
    note: "Payment work depends on approval from the provider or bank involved, and on the licences that apply to your business.",
  },
  {
    id: "platforms",
    short: "Build",
    title: "Web Platforms & E-commerce",
    tagline: "Fast, clear and built to grow.",
    img: "/images/platform.webp",
    alt: "Illustration of a business dashboard with activity charts",
    items: ["Customer portals", "Online shops", "Company websites"],
    detail:
      "We work in Laravel, Next.js and PostgreSQL: proven tools with large communities, so your platform stays easy to maintain and never depends on one person.",
    intro:
      "Some businesses outgrow spreadsheets. Others need a better way to serve customers online. We design and build web platforms around how your people actually work, then keep them quick as usage grows.",
    capabilities: ["Product scoping", "Interface design", "Web application development", "Customer & staff portals", "Online shops & checkout", "Company websites"],
    deliverables: ["Clickable prototype", "Tested, working platform", "Admin area", "Source code & documentation", "Staff training", "Launch support"],
    bestFor: ["Replacing spreadsheets", "Serving customers online", "Rebuilding an ageing system", "Launching a new product"],
  },
  {
    id: "infrastructure",
    short: "Run",
    title: "Infrastructure & Support",
    tagline: "Quietly dependable, every day.",
    img: "/images/infrastructure.webp",
    alt: "Illustration of an application connected to a database, queue and monitoring",
    items: ["Hosting & deployment", "Backups & monitoring", "Ongoing care"],
    detail:
      "We package systems with Docker so they run the same way everywhere, automate releases and keep backups that are tested, not just taken.",
    intro:
      "Software needs care after launch. We set up the servers, watch over them and keep improving the system, so your team can get on with its own work.",
    capabilities: ["Server setup", "Docker deployment", "Automated releases", "Backups & recovery", "Monitoring & alerts", "Security updates"],
    deliverables: ["Production environment", "Release process", "Backup & recovery plan", "Monitoring", "Support agreement"],
    bestFor: ["Going live", "Unreliable hosting", "Taking over an existing system", "Long-term support"],
  },
];

export const work = [
  {
    img: "/images/loans.webp",
    alt: "Illustration of a loan portfolio with repayment progress",
    kicker: "Microfinance & lending",
    title: "The whole loan book, in view.",
    tags: "Loans · Savings · Collections",
    text: "Applications, approvals, repayments and arrears across every branch, with reports that stand up to an audit.",
    wide: true,
  },
  {
    img: "/images/crm.webp",
    alt: "Illustration of a CRM sales pipeline",
    kicker: "CRM & business systems",
    title: "No customer forgotten.",
    tags: "Pipeline · Follow-ups · Quotations",
    text: "Every contact, conversation and quotation in one place, with a clear next step for each.",
  },
  {
    img: "/images/payments.webp",
    alt: "Illustration of a mobile payment and a matched transaction list",
    kicker: "Payments & fintech",
    title: "Paid, matched, done.",
    tags: "Gateways · Reconciliation · Escrow",
    text: "Payment flows that record every transaction once and match it to the right invoice.",
  },
  {
    img: "/images/ai.webp",
    alt: "Illustration of an AI workflow reading an invoice and waiting for approval",
    kicker: "AI workflows",
    title: "The paperwork, already prepared.",
    tags: "Documents · Assistants · Approvals",
    text: "AI reads incoming documents, fills in the details and passes them to the right person to approve.",
  },
  {
    img: "/images/health.webp",
    alt: "Illustration of a hospital ward overview",
    kicker: "Healthcare systems",
    title: "More time for patients.",
    tags: "Wards · Pharmacy · Billing",
    text: "Clear records for wards, pharmacy, laboratory and billing, with access limited to the right people.",
  },
  {
    img: "/images/hotel.webp",
    alt: "Illustration of a hotel room calendar with bookings",
    kicker: "Hospitality systems",
    title: "Every room, at a glance.",
    tags: "Bookings · Billing · Reports",
    text: "Reservations, rooms, restaurant bills and reports in one place, from check-in to checkout.",
  },
  {
    img: "/images/shop.webp",
    alt: "Illustration of an online fabric shop",
    kicker: "E-commerce",
    title: "A storefront worth visiting.",
    tags: "Catalogue · Checkout · Orders",
    text: "Online shops that look right on any phone and stay simple to run.",
  },
  {
    img: "/images/platform.webp",
    alt: "Illustration of a business dashboard with activity charts",
    kicker: "Business platforms",
    title: "Decisions, made easier.",
    tags: "Portals · Dashboards · Tools",
    text: "Internal tools and portals that replace scattered spreadsheets with one reliable source.",
  },
  {
    img: "/images/code.webp",
    alt: "Illustration of payment code in an editor",
    kicker: "APIs & integrations",
    title: "Systems that talk to each other.",
    tags: "APIs · Automation · Data",
    text: "Well-documented connections between the tools you already use and the ones you need next.",
  },
];

export const formats = [
  "Loan management",
  "SACCO systems",
  "CRM",
  "AI assistants",
  "Document reading",
  "Workflow automation",
  "ERP",
  "Hospital management",
  "Hotel management",
  "Forex bureau systems",
  "Payment gateways",
  "Mobile money",
  "Escrow",
  "HR & approvals",
  "Inventory",
  "Invoicing",
  "Customer portals",
  "Online shops",
  "Dashboards",
  "APIs",
  "Data migration",
];

export const process = [
  {
    title: "Listen",
    text: "Learn how your business works today, where time is lost and what success would look like.",
    questions: ["What slows your team down?", "Who will use this every day?", "What must never go wrong?"],
    outputs: ["Project brief", "Process map", "Priorities & risks", "Clear estimate"],
  },
  {
    title: "Design",
    text: "Shape the screens, data and structure, and let you try them before anything is built.",
    questions: ["What is the simplest way to do this?", "What does each person need to see?", "Will it still fit in three years?"],
    outputs: ["Clickable prototype", "Data model", "Technical plan", "Agreed scope"],
  },
  {
    title: "Build",
    text: "Develop in short stages with regular demos, so you always see real progress.",
    questions: ["Does it work the way you expected?", "Is it fast on a normal phone?", "Is it tested?"],
    outputs: ["Working software at each stage", "Automated tests", "Integrations", "Documentation"],
  },
  {
    title: "Launch",
    text: "Move your data, train your people and go live with a plan for the first busy days.",
    questions: ["Is the data correct?", "Is every user ready?", "What if we need to step back?"],
    outputs: ["Live system", "Moved & checked data", "Trained staff", "Backups & monitoring"],
  },
  {
    title: "Refine",
    text: "Watch how the system is used, fix what gets in the way and keep improving it.",
    questions: ["What are people asking for?", "What can be faster?", "What should come next?"],
    outputs: ["Support", "Security updates", "Improvements", "Regular reviews"],
  },
];

export const industries = [
  {
    id: "microfinance",
    title: "Microfinance & SACCOs",
    text: "Loan and savings systems for microfinance institutions, SACCOs, credit unions and digital lenders.",
    img: "/images/glass_tower.webp",
    alt: "Glass office tower reflecting clouds",
    challenge: "A loan book is only as good as the records behind it.",
    work: ["Loan management", "Savings & shares", "Arrears & collections", "Branch & officer reports"],
  },
  {
    id: "healthcare",
    title: "Healthcare",
    text: "Patient records, wards, pharmacy, laboratory and billing for hospitals and clinics.",
    img: "/images/health.webp",
    alt: "Illustration of a hospital ward overview",
    challenge: "Staff should be looking at patients, not hunting for files.",
    work: ["Patient records", "Ward management", "Pharmacy & laboratory", "Billing"],
  },
  {
    id: "hospitality",
    title: "Hospitality & tourism",
    text: "Reservations, room management, restaurant billing and reports for hotels, lodges and restaurants.",
    img: "/images/coastal_resort.webp",
    alt: "Aerial view of a coastal resort and beachfront",
    challenge: "Guests notice every delay at the front desk.",
    work: ["Room & booking management", "Restaurant & bar billing", "Guest records", "Occupancy reports"],
  },
  {
    id: "finance",
    title: "Payments & forex",
    text: "Payment platforms, forex bureau systems and transaction tools with a full audit trail.",
    img: "/images/payments.webp",
    alt: "Illustration of a mobile payment and a matched transaction list",
    challenge: "Every figure has to agree, every single day.",
    work: ["Payment integrations", "Forex bureau systems", "Reconciliation", "Audit trails"],
  },
  {
    id: "retail",
    title: "Retail & e-commerce",
    text: "Online shops, catalogues, stock and order management for brands and suppliers.",
    img: "/images/shop.webp",
    alt: "Illustration of an online fabric shop",
    challenge: "Customers are ready to buy long after the shop has closed.",
    work: ["Online shops", "Product catalogues", "Stock management", "Order tracking"],
  },
  {
    id: "business",
    title: "Companies & sales teams",
    text: "CRM, ERP and automation for teams that have outgrown spreadsheets.",
    img: "/images/crm.webp",
    alt: "Illustration of a CRM sales pipeline",
    challenge: "What worked for five people rarely works for fifty.",
    work: ["CRM & sales pipeline", "ERP & inventory", "HR & approvals", "Reports & dashboards"],
  },
];

export const differences = [
  { title: "Simple before clever", text: "We choose the clearest solution that does the job, because someone has to live with it for years." },
  { title: "Design and code together", text: "The people who design your screens also build them, so nothing gets lost in between." },
  { title: "Made for real conditions", text: "Slow connections, older phones and power cuts are part of the plan from the start." },
  { title: "Yours to keep", text: "You receive the source code, the documentation and the access. You are never locked in." },
];

export const values = [
  { title: "Work with care", text: "Details matter, including the ones only another engineer would ever notice." },
  { title: "Speak plainly", text: "You will always know what we are building, why, and what it costs." },
  { title: "Build to last", text: "Good software should be as easy to change in five years as it is on launch day." },
];

export const nextSteps = [
  { title: "Tell us what you need", text: "A few lines are enough: what you do, what is not working and any key dates." },
  { title: "We talk it through", text: "We ask questions, look at how you work today and suggest the simplest way forward." },
  { title: "You get a clear plan", text: "You receive the scope, the stages, the timeline and the cost before any work begins." },
];
