/* Search titles, headings and questions for each /expertise/<id>/ page. Keys match the service ids in content.ts. */
export const servicePages: Record<string, { title: string; description: string; h1: string; faqs: { q: string; a: string }[] }> = {
  microfinance: {
    title: "Microfinance & Loan Management Software in Kenya",
    description: "Custom microfinance, SACCO and loan management software for lenders in Kenya and East Africa: approvals, repayments, savings, arrears and audit trails.",
    h1: "Microfinance and loan management software.",
    faqs: [
      { q: "Can the system follow our own loan products and interest rules?", a: "Yes. We set up your products, interest methods, fees, penalties and approval limits during design, and your team can review them before anything goes live." },
      { q: "Can borrowers repay through mobile money?", a: "Yes, where your provider approves the integration. Repayments can be matched to the right loan automatically, with anything unclear set aside for a person to check." },
      { q: "Can you move our existing loans from spreadsheets?", a: "Yes. We import the data in a trial run first, then compare the balances with your records and agree the figures with you before switching over." },
    ],
  },
  crm: {
    title: "Custom CRM & ERP Software Development in Kenya",
    description: "Custom CRM and ERP systems for companies in Kenya and East Africa. Manage customers, sales, quotations, stock and approvals in one place.",
    h1: "Custom CRM and ERP software.",
    faqs: [
      { q: "Should we buy a ready-made CRM or build our own?", a: "If a ready-made product fits the way you sell, buy it. A custom system makes sense when you pay for features you never use, or work around ones that are missing. We will tell you honestly which applies." },
      { q: "Can we start small?", a: "Yes. Many companies begin with contacts and the sales pipeline, then add quotations, stock or staff approvals later. Everything shares the same customer records." },
      { q: "Will it work on phones?", a: "Yes. The system runs in a web browser, so your team can use it on a phone, tablet or computer." },
    ],
  },
  ai: {
    title: "AI Workflow Automation & Integration in Kenya",
    description: "AI workflows for businesses in Kenya and East Africa: document reading, assistants and automation, connected to your CRM, ERP and existing systems.",
    h1: "AI workflows, built into your systems.",
    faqs: [
      { q: "Can you add AI to the software we already use?", a: "Often, yes. If your system has an API or a database we can safely reach, we can connect AI to it without replacing it. We check this before quoting." },
      { q: "What happens when the AI gets something wrong?", a: "We plan for it. Unclear cases go to a person, important steps need approval and every action is recorded, so mistakes can be found and corrected." },
      { q: "Is our data safe?", a: "We agree with you which data the AI may use, where it is processed and how long it is kept. We share only what each task needs, and we explain the terms of any outside AI provider before you decide." },
      { q: "How do we know it is worth the cost?", a: "We start with one task and a small trial on your own examples. You see the accuracy, the time saved and the running cost before deciding whether to go further." },
    ],
  },
  systems: {
    title: "Hospital & Hotel Management Systems in Kenya",
    description: "Hospital and hotel management systems for Kenya and East Africa: patient records, wards, pharmacy, bookings, restaurant billing and clear reports.",
    h1: "Hospital and hotel management systems.",
    faqs: [
      { q: "Can one system cover several branches?", a: "Yes. Each branch works with its own data while management sees the combined picture, and permissions decide who can see what." },
      { q: "How do you protect patient and guest information?", a: "Access is limited by role, activity is logged and connections are encrypted. We also agree with you how long records are kept and who can export them." },
      { q: "Do you train our staff?", a: "Yes. Training is part of the launch, on site or remotely, with short guides for each role so new staff can learn quickly." },
    ],
  },
  payments: {
    title: "Payment Gateway & Mobile Money Integration in Kenya",
    description: "Payment gateway, mobile money, card and bank integration for businesses in Kenya and East Africa, with reconciliation, escrow and forex systems.",
    h1: "Payment and mobile money integration.",
    faqs: [
      { q: "Which payment providers can you connect?", a: "Most providers that offer an API, including mobile money, card and bank gateways. You will need an approved merchant account with the provider, and we can guide you through the technical part." },
      { q: "What happens if a payment message arrives twice or late?", a: "Each transaction carries a unique reference, so a repeat is recognised and recorded only once. Late payments are matched when they arrive, and anything unusual raises an alert." },
      { q: "Can you add payments to software we already use?", a: "Often, yes. If your current system has an API or we can safely extend it, we can connect payments without replacing it." },
    ],
  },
  platforms: {
    title: "Web Application & E-commerce Development in Kenya",
    description: "Web applications, customer portals and online shops for businesses in Kenya and East Africa, built with Laravel and Next.js and designed for phones first.",
    h1: "Web application and e-commerce development.",
    faqs: [
      { q: "What do you build with?", a: "Mainly Laravel, Next.js and PostgreSQL. They are widely used, so another developer could take over the work if you ever needed that." },
      { q: "Will we own the code?", a: "Yes. You receive the source code, documentation and access to every account the system uses." },
      { q: "Can you improve a website or system we already have?", a: "Yes. We review it first and tell you whether it is better to improve it or replace it, and why." },
    ],
  },
  infrastructure: {
    title: "Cloud Hosting, Docker & System Support in Kenya",
    description: "Server setup, Docker deployment, backups, monitoring and ongoing support for business systems in Kenya and East Africa.",
    h1: "Hosting, deployment and system support.",
    faqs: [
      { q: "Can you look after a system someone else built?", a: "Yes. We start with a review of the code, servers and backups, then agree what needs fixing first and what ongoing care should cover." },
      { q: "Where will our system be hosted?", a: "Wherever suits you best: a cloud provider, a local data centre or your own server. We explain the trade-offs in cost, speed and data location before you choose." },
      { q: "How are backups handled?", a: "Backups run on a schedule, are stored away from the main server and are tested by restoring them, so you know they work before you need them." },
    ],
  },
};
