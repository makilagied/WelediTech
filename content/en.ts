import type { Dictionary } from './types'

export const en: Dictionary = {
  meta: {
    siteTitle: 'Weledi Tech | Complexity in. Clarity out.',
    siteDescription:
      'Weledi Tech is a software engineering partner in Tanzania. We build websites, mobile apps, and business systems, connect them to payments, USSD, SMS, and government platforms, and keep them running.',
    ogImage: '/og-en.jpg',
    ogAlt: 'Weledi Tech — complexity in, clarity out',
  },

  common: {
    skipToContent: 'Skip to content',
    nav: {
      label: 'Main navigation',
      home: 'Weledi Tech home',
      services: 'Services',
      approach: 'How we work',
      about: 'About',
      cta: 'Talk to our team',
      openMenu: 'Open navigation',
      closeMenu: 'Close navigation',
    },
    language: { label: 'Choose language' },
    breadcrumb: { label: 'Breadcrumb', home: 'Weledi', services: 'Services' },
    contactCta: {
      kicker: 'HAVE A CHALLENGE IN MIND?',
      titleLines: ['Let’s bring it', 'into focus.'],
      body: 'Tell us what’s pulling in different directions. We’ll help you find the clear path through it.',
      button: 'Talk to our team',
      asideLabel: 'GOOD WORK STARTS WITH A CONVERSATION',
    },
    servicePage: {
      deliverKicker: 'WHAT WE DELIVER',
      fitKicker: 'IS THIS FOR YOU?',
      fitTitleLines: ['Signs you', 'need this.'],
      fitIntro: 'If any of these sound familiar, this service is a good place to start.',
      faqKicker: 'QUESTIONS',
      faqTitleLines: ['Questions about', 'this service.'],
      faqIntro: 'Straight answers to what clients ask most.',
      relatedTitle: 'Related services',
      ctaButton: 'Talk to us about this',
      cta: {
        kicker: 'READY WHEN YOU ARE',
        titleStart: 'Let’s talk about',
        body: 'Tell us where you are today and where you want to be. We’ll come back with clear next steps.',
        asideLabel: 'WE REPLY WITH HONEST NEXT STEPS',
      },
    },
    footer: {
      note: 'Many moving parts. One clear direction.',
      rights: 'All rights reserved.',
      companyTitle: 'Company',
      contactTitle: 'Contact',
      privacy: 'Privacy policy',
    },
    notFound: {
      metaTitle: 'Page not found | Weledi Tech',
      title: 'This page has wandered off.',
      body: 'The page you’re looking for doesn’t exist or has moved.',
      home: 'Back to home',
      contact: 'Contact us',
    },
  },

  home: {
    eyebrow: 'SOFTWARE ENGINEERING, BROUGHT INTO FOCUS',
    titleLines: ['Complexity in.', 'Clarity out.'],
    description:
      'Systems, data, and ideas pulling in different directions? We bring them together into software that’s clear, dependable, and built to move your business forward.',
    primaryCta: 'Build with Weledi',
    secondaryCta: 'See how we work',
    stage: {
      ariaLabel: 'Weledi Tech software systems overview',
      imageAlt: 'Streams of light and data converging into a single bright point',
      toplineLeft: 'WELEDI / SYSTEMS',
      toplineRight: 'MANY INPUTS · ONE DIRECTION',
      controlLabel: 'EXPLORE WHAT WE DO',
      tabsLabel: 'Weledi Tech service groups',
    },
    capabilities: [
      { label: 'Build', title: 'Many requirements. One coherent product.', detail: 'Websites, mobile apps, and business systems shaped around how you work.' },
      { label: 'Connect', title: 'Payments, phones, and public systems, working as one.', detail: 'Mobile money, USSD, SMS, and government integrations, done properly.' },
      { label: 'Grow', title: 'Keep improving long after launch.', detail: 'Data, modernization, advice, and support that keep you moving.' },
    ],
    rail: {
      ariaLabel: 'From complexity to clarity',
      inputs: ['Legacy systems', 'Scattered data', 'Competing priorities'],
      output: 'One clear direction',
      link: 'Meet your engineering partner',
    },
    servicesSection: {
      kicker: 'WHAT WE DO',
      titleLines: ['Many services.', 'One partner.'],
      intro: 'From the first design to the systems that run your business every day, we build, connect, and look after the technology you depend on.',
    },
    approach: {
      kicker: 'HOW WE WORK',
      titleLines: ['Start wide.', 'Land precisely.'],
      intro: 'We look across your people, systems, and goals first, then narrow everything down to a focused plan and steady, visible progress.',
      link: 'Start a conversation',
      steps: [
        { title: 'Gather', description: 'Bring together your people, goals, systems, and constraints: every input that shapes the problem.' },
        { title: 'Focus', description: 'Narrow it down to a clear direction, a workable plan, and the right technical foundations.' },
        { title: 'Engineer', description: 'Build in focused increments, sharing progress early and making decisions together.' },
        { title: 'Refine', description: 'Launch with care, learn from real use, and keep sharpening what matters.' },
      ],
    },
    industries: {
      kicker: 'INDUSTRIES WE SERVE',
      title: 'Complexity is a good place to start.',
      intro:
        'Every sector has its own rules, systems, and customers. We bring the same clear process to each, and the local integrations that make it work in Tanzania.',
      link: 'Talk through your sector',
      indexLabel: 'SECTOR',
      items: [
        { title: 'Financial services & SACCOS', description: 'Member and loan management, mobile money, and USSD services people can trust.' },
        { title: 'Government & public institutions', description: 'Citizen services, GePG payments, and integrations with public systems.' },
        { title: 'Education', description: 'School management, fees, results, and parent communication in one place.' },
        { title: 'Healthcare', description: 'Hospital and clinic systems for patients, billing, pharmacy, and reporting.' },
        { title: 'Retail & distribution', description: 'POS, inventory, and field sales apps that keep every branch in sync.' },
        { title: 'Fintech & mobile services', description: 'Payments, USSD, and SMS platforms built to reach every phone.' },
      ],
    },
    engage: {
      kicker: 'HOW WE ENGAGE',
      titleLines: ['One partner.', 'The right way to work together.'],
      intro: 'Every engagement starts with a conversation and a clear proposal. Then we choose the model that fits your goals, timeline, and budget.',
      bestForLabel: 'BEST FOR',
      models: [
        { title: 'Fixed-scope project', description: 'An agreed scope, timeline, and price, delivered in phases with working software at each step.', bestFor: 'New websites, apps, and systems with clear requirements.' },
        { title: 'Dedicated team', description: 'A team that works as an extension of yours, planning and building with you sprint by sprint.', bestFor: 'Evolving products and larger programmes of work.' },
        { title: 'Ongoing support', description: 'A monthly arrangement for maintenance, monitoring, updates, and steady improvements.', bestFor: 'Systems already in use that need to stay healthy.' },
      ],
    },
    principles: {
      kicker: 'THE WELEDI DIFFERENCE',
      titleLines: ['One team.', 'One point of accountability.'],
      intro: 'From the first conversation to the systems people rely on every day, you work with one team that owns the outcome alongside you.',
      items: [
        { title: 'Built for trust', description: 'Security, reliability, and accessibility are part of the work from day one.' },
        { title: 'Clarity over complexity', description: 'We simplify where we can, explain what we can’t, and make progress you can see.' },
        { title: 'Made to keep moving', description: 'Good software stays understandable and adaptable long after launch.' },
      ],
    },
    faq: {
      kicker: 'QUESTIONS',
      titleLines: ['Clear answers', 'before you start.'],
      intro: 'The questions we hear most often. If yours isn’t here, ask us directly.',
      items: [
        { question: 'How much does a project cost?', answer: 'It depends on scope. After a first conversation we give you a clear estimate, and we break larger projects into phases so you can see value before committing to everything.' },
        { question: 'How long does a project take?', answer: 'A website can take a few weeks; a business system or app usually runs over several months. We deliver in phases, so you see working software early rather than waiting for one big launch.' },
        { question: 'Can you integrate with mobile money, GePG, or government systems?', answer: 'Yes. Payment, USSD and SMS, and government integrations are core services for us, designed around official requirements and tested against real scenarios.' },
        { question: 'Can you take over or improve an existing system?', answer: 'Yes. We start with a technical review of what you have, then recommend whether to maintain, improve, or gradually replace it, without disrupting your operations.' },
        { question: 'Do you support systems after launch?', answer: 'Yes. Maintenance and support is one of our services: fixes, updates, security patches, and improvements, with a clear channel for your team to get help.' },
        { question: 'Who owns the software you build?', answer: 'Ownership and licensing are agreed clearly in the contract before any work starts, so there are no surprises later.' },
        { question: 'How do we get started?', answer: 'Send us a message describing what you want to achieve. We’ll set up a conversation, ask the right questions, and come back with clear next steps and a proposal.' },
      ],
    },
  },

  serviceGroups: {
    build: { name: 'Build', intro: 'Design and build the digital products your customers and teams use every day.' },
    connect: { name: 'Connect', intro: 'Plug your systems into the payments, phones, public services, and cloud that Tanzania runs on.' },
    grow: { name: 'Grow', intro: 'Improve what you have, plan what’s next, and keep everything running smoothly.' },
  },

  services: {
    // ---------- Build ----------
    'web-development': {
      name: 'Websites & web apps',
      summary: 'Company websites, portals, and web platforms.',
      metaTitle: 'Website and web application development',
      metaDescription:
        'Weledi Tech designs and builds fast, secure websites, customer portals, and web applications for businesses and organizations in Tanzania.',
      heroTitleLines: ['Websites that', 'work for you.'],
      heroIntro:
        'From your company website to customer portals and online platforms, we build fast, secure web experiences that are easy to use and easy to manage.',
      deliverTitleLines: ['Built for speed,', 'built to last.'],
      deliverIntro: 'Everything you need to be found, trusted, and used online.',
      deliver: [
        { title: 'Company websites', description: 'Fast, professional sites that explain what you do and turn visitors into enquiries.' },
        { title: 'Customer portals', description: 'Secure areas where customers can apply, pay, track requests, or manage their accounts.' },
        { title: 'Web platforms', description: 'Marketplaces, booking systems, and online services built around your business model.' },
        { title: 'Content you control', description: 'Simple tools to update pages, news, and products without calling a developer.' },
      ],
      fit: ["Your website is outdated, slow, or hard to update.", "Customers need to apply, pay, or track requests online.", "You want a platform that grows with your business model."],
      faq: [
        { question: "Can you redesign our existing website?", answer: "Yes. We review what works today, keep what’s valuable, and rebuild for speed, clarity, and easy updates." },
        { question: "Will we be able to update content ourselves?", answer: "Yes. We set up simple tools so your team can edit pages, news, and products without a developer." },
        { question: "Can the site take online payments?", answer: "Yes. We can connect your website or portal to mobile money, bank, and card payments." },
      ],
    },
    'mobile-app-development': {
      name: 'Mobile apps',
      summary: 'Android and iOS apps for customers and teams.',
      metaTitle: 'Mobile app development',
      metaDescription:
        'Weledi Tech designs and builds Android and iOS apps for customers and field teams, connected to the systems your business already uses.',
      heroTitleLines: ['Mobile apps', 'people keep using.'],
      heroIntro:
        'Your customers and teams live on their phones. We design and build Android and iOS apps that are fast, dependable on everyday networks, and connected to the systems behind them.',
      deliverTitleLines: ['Apps for customers', 'and for your team.'],
      deliverIntro: 'From the app your customers download to the tools your field staff rely on.',
      deliver: [
        { title: 'Customer apps', description: 'Apps for ordering, booking, payments, and self-service that keep customers coming back.' },
        { title: 'Field and staff apps', description: 'Tools for data collection, sales, inspections, and deliveries, including offline use where coverage is weak.' },
        { title: 'Backends and APIs', description: 'The secure servers and connections that power your app and link it to your existing systems.' },
        { title: 'Launch and updates', description: 'Publishing to the app stores, monitoring after launch, and regular improvements.' },
      ],
      fit: ["Your customers expect to reach you through an app.", "Field staff still collect data on paper or in spreadsheets.", "You need an app that works well on everyday networks."],
      faq: [
        { question: "Android, iOS, or both?", answer: "We build for Android and iOS, and recommend the right approach based on who your users are and your budget." },
        { question: "Can the app work offline?", answer: "Yes, where it matters. Field apps can store data on the phone and sync when the connection returns." },
        { question: "Do you publish the app to the stores?", answer: "Yes. We handle publishing to the app stores, then monitor and improve the app after launch." },
      ],
    },
    'custom-business-systems': {
      name: 'Custom business systems',
      summary: 'ERP, school, hospital, SACCOS, POS, and HR systems.',
      metaTitle: 'Custom business systems and management software',
      metaDescription:
        'Weledi Tech builds custom management systems, including ERP, school, hospital, SACCOS, inventory, POS, and HR systems, shaped around how your organization works.',
      heroTitleLines: ['Systems shaped', 'around your work.'],
      heroIntro:
        'Generic software makes you change how you work. We build management systems around your processes, from ERP and inventory to school, hospital, SACCOS, and HR systems.',
      deliverTitleLines: ['One system.', 'Every department.'],
      deliverIntro: 'Replace scattered spreadsheets and disconnected tools with one dependable source of truth.',
      deliver: [
        { title: 'ERP and operations', description: 'Finance, procurement, inventory, and sales in one connected system.' },
        { title: 'Sector systems', description: 'School, hospital, SACCOS, and other systems built for how your sector really works.' },
        { title: 'POS and inventory', description: 'Point-of-sale and stock tracking that keep every branch in sync.' },
        { title: 'HR and payroll', description: 'Staff records, leave, and payroll workflows with clear approvals.' },
      ],
      fit: ["Work runs on spreadsheets, paper, and disconnected tools.", "Off-the-shelf software forces you to change how you work.", "Branches or departments can’t see the same data."],
      faq: [
        { question: "Can you replace our spreadsheets with a system?", answer: "Yes. We map how work happens today, then build a system that keeps what works and removes the manual steps." },
        { question: "Can the system grow as we add branches or users?", answer: "Yes. We design for growth from the start, so new branches, users, and modules can be added later." },
        { question: "Can it connect to payments and TRA requirements?", answer: "Yes. Systems can integrate with mobile money, banks, and fiscal device requirements where needed." },
      ],
    },
    'ui-ux-design': {
      name: 'UI/UX design',
      summary: 'Research, prototypes, and interfaces people enjoy.',
      metaTitle: 'UI/UX design',
      metaDescription:
        'Weledi Tech designs clear, accessible digital products, from user research and prototypes to polished interfaces and design systems.',
      heroTitleLines: ['Design that', 'feels simple.'],
      heroIntro:
        'Good design turns complicated processes into experiences people understand at a glance. We research, prototype, and design interfaces that are clear, accessible, and ready to build.',
      deliverTitleLines: ['Clear for users.', 'Ready for engineers.'],
      deliverIntro: 'Design work grounded in real users and connected to how the product will be built.',
      deliver: [
        { title: 'User research', description: 'Conversations and testing with the people you serve, so decisions rest on evidence.' },
        { title: 'Prototypes', description: 'Clickable designs you can test and refine before anything is built.' },
        { title: 'Interface design', description: 'Polished screens for web and mobile that reflect your brand and work for everyone.' },
        { title: 'Design systems', description: 'Reusable components and guidelines that keep every product consistent.' },
      ],
      fit: ["Users find your product confusing or hard to use.", "You’re planning a new product and want to test ideas first.", "Your products look and behave inconsistently."],
      faq: [
        { question: "Can you design without building?", answer: "Yes. We can deliver research, prototypes, and designs ready for your own developers, or carry on into engineering." },
        { question: "How do you test designs?", answer: "We put clickable prototypes in front of real users and refine them based on what we learn." },
        { question: "Will the designs work in Swahili?", answer: "Yes. We design layouts that work in both English and Swahili, including longer text." },
      ],
    },

    // ---------- Connect ----------
    'payment-integration': {
      name: 'Payment integrations',
      summary: 'Mobile money, bank, card, and GePG payments.',
      metaTitle: 'Payment integration: mobile money, banks, cards, and GePG',
      metaDescription:
        'Weledi Tech connects your systems to mobile money, bank APIs, card payments, and GePG, with secure, traceable transactions and clean reconciliation.',
      heroTitleLines: ['Every way to pay,', 'in one flow.'],
      heroIntro:
        'Your customers pay with mobile money, bank transfers, and cards, and government payments run through GePG. We integrate them into your systems with secure, traceable transactions and clean reconciliation.',
      deliverTitleLines: ['Get paid.', 'Stay reconciled.'],
      deliverIntro: 'Collections and payouts connected end to end, from checkout to your books.',
      deliver: [
        { title: 'Mobile money', description: 'Collect payments and send payouts through mobile money wallets.' },
        { title: 'Bank and card payments', description: 'Bank API and card payment integrations for online and in-person transactions.' },
        { title: 'GePG integration', description: 'Government bill payments through the Government e-Payment Gateway.' },
        { title: 'Reconciliation', description: 'Automatic matching of transactions to invoices, with clear reports for finance.' },
      ],
      fit: ["Customers want to pay with mobile money, cards, or bank transfer.", "Your team reconciles payments by hand.", "You need to collect government payments through GePG."],
      faq: [
        { question: "Which payment methods can you integrate?", answer: "Mobile money, bank APIs, card payments, and GePG, chosen to match how your customers prefer to pay." },
        { question: "How do you keep payments secure?", answer: "We use encrypted connections, verify every transaction, and keep a clear audit trail." },
        { question: "Can payments reconcile automatically?", answer: "Yes. Transactions can be matched to invoices automatically, with reports your finance team can trust." },
      ],
    },
    'ussd-sms': {
      name: 'USSD & SMS solutions',
      summary: 'USSD menus and SMS services for every phone.',
      metaTitle: 'USSD and SMS solutions',
      metaDescription:
        'Weledi Tech builds USSD menus, bulk SMS, and SMS-based services that reach customers on any phone, with or without internet.',
      heroTitleLines: ['Services that work', 'on any phone.'],
      heroIntro:
        'Not every customer has a smartphone or data. USSD and SMS reach everyone. We build menus, notifications, and two-way SMS services that connect directly to your systems.',
      deliverTitleLines: ['Simple menus.', 'Serious reach.'],
      deliverIntro: 'Channels that work on basic phones, anywhere there is network coverage.',
      deliver: [
        { title: 'USSD applications', description: 'Menu-driven services for balances, payments, registrations, and requests.' },
        { title: 'Bulk SMS', description: 'Reliable messaging for alerts, reminders, and campaigns, with delivery reports.' },
        { title: 'Two-way SMS', description: 'Keyword and reply-based services that let customers interact by text.' },
        { title: 'System integration', description: 'USSD and SMS connected to your databases, payments, and business rules.' },
      ],
      fit: ["Many of your customers use basic phones or have no data.", "You send reminders, alerts, or confirmations to customers.", "You want customers to check balances or make requests on the go."],
      faq: [
        { question: "Do customers need internet for USSD or SMS?", answer: "No. USSD and SMS work on any mobile phone with network coverage, without internet or a smartphone." },
        { question: "Can USSD connect to our existing system?", answer: "Yes. We connect USSD menus and SMS to your databases, payments, and business rules." },
        { question: "Can we see whether messages are delivered?", answer: "Yes. Bulk SMS includes delivery reports, so you can see what reached your customers." },
      ],
    },
    'government-integrations': {
      name: 'Government integrations',
      summary: 'Connections to public systems such as TRA and NIDA.',
      metaTitle: 'Government system integrations',
      metaDescription:
        'Weledi Tech integrates your systems with public platforms such as TRA fiscal devices (EFD/VFD) and NIDA identity verification, so compliance becomes part of your workflow.',
      heroTitleLines: ['Compliance,', 'built in.'],
      heroIntro:
        'Working with public systems is part of doing business. We connect your software to platforms such as TRA fiscal devices (EFD/VFD) and NIDA identity verification, so compliance happens automatically.',
      deliverTitleLines: ['Public systems,', 'connected properly.'],
      deliverIntro: 'Integrations designed around official requirements and tested against real scenarios.',
      deliver: [
        { title: 'Tax and fiscal devices', description: 'Connect sales and billing to TRA EFD/VFD requirements, so receipts are compliant by default.' },
        { title: 'Identity verification', description: 'Verify customers and staff against national ID services such as NIDA.' },
        { title: 'Government payments', description: 'Bill and payment flows connected to GePG.' },
        { title: 'Reporting', description: 'Accurate data exchange and reports for the authorities you work with.' },
      ],
      fit: ["Your sales or billing must meet TRA fiscal requirements.", "You need to verify customer or staff identities.", "You collect payments or exchange data with public institutions."],
      faq: [
        { question: "Which government systems can you integrate with?", answer: "Platforms such as TRA fiscal devices (EFD/VFD), NIDA identity verification, and GePG, depending on your needs." },
        { question: "Do you handle the technical requirements?", answer: "Yes. We design integrations around the official specifications and test them against real scenarios before going live." },
        { question: "Can integrations be added to our existing system?", answer: "Yes. We can connect your current software to public systems without rebuilding everything." },
      ],
    },
    'cloud-devops': {
      name: 'Cloud hosting & DevOps',
      summary: 'Secure hosting, deployments, monitoring, and backups.',
      metaTitle: 'Cloud hosting and DevOps',
      metaDescription:
        'Weledi Tech sets up and runs secure cloud hosting, automated deployments, monitoring, and backups, so your systems stay fast and available.',
      heroTitleLines: ['Always on.', 'Always ready.'],
      heroIntro:
        'Great software needs a solid home. We set up secure hosting, automate deployments, and monitor your systems, so they stay fast, available, and protected.',
      deliverTitleLines: ['Solid foundations.', 'Fewer surprises.'],
      deliverIntro: 'The platforms and practices that keep your systems secure, fast, and recoverable.',
      deliver: [
        { title: 'Cloud hosting', description: 'Secure, right-sized hosting for websites, apps, and business systems.' },
        { title: 'Automated deployments', description: 'Pipelines that release updates safely and repeatably, without downtime drama.' },
        { title: 'Monitoring and alerts', description: 'Visibility into performance and errors, with alerts before users notice.' },
        { title: 'Backups and recovery', description: 'Regular backups and a tested plan to restore service quickly.' },
      ],
      fit: ["Your systems run on ageing servers or a single machine.", "Releasing updates is slow, manual, or risky.", "You have no clear backups or recovery plan."],
      faq: [
        { question: "Can you move our systems to the cloud?", answer: "Yes. We plan migrations step by step to keep disruption to a minimum." },
        { question: "Will cloud hosting be expensive?", answer: "We size infrastructure to your real demand and give you clear visibility into costs." },
        { question: "What happens if something fails?", answer: "Monitoring, alerts, and tested backups mean problems are caught early and service can be restored quickly." },
      ],
    },

    // ---------- Grow ----------
    'ai-data-analytics': {
      name: 'AI, data & analytics',
      summary: 'Dashboards, reporting, automation, and AI assistants.',
      metaTitle: 'AI, data, and analytics solutions',
      metaDescription:
        'Weledi Tech turns your data into dashboards, reports, automation, and AI assistants that support better decisions.',
      heroTitleLines: ['Noise in.', 'Useful signal out.'],
      heroIntro:
        'Most organizations have more data than insight. We bring your information together and turn it into dashboards, reports, automation, and AI assistants people actually use.',
      deliverTitleLines: ['Practical AI,', 'grounded in your data.'],
      deliverIntro: 'Capabilities chosen for the problem, not the hype.',
      deliver: [
        { title: 'Dashboards and reporting', description: 'Clear, up-to-date views of the numbers that run your business.' },
        { title: 'Data foundations', description: 'Pipelines that bring scattered data together, cleaned and ready to use.' },
        { title: 'Automation', description: 'Workflows that handle repetitive tasks such as data entry, matching, and notifications.' },
        { title: 'AI assistants', description: 'Assistants grounded in your own information, with clear limits and human oversight.' },
      ],
      fit: ["Your data is spread across spreadsheets and systems.", "Reports take days to prepare by hand.", "Your team repeats the same tasks every day."],
      faq: [
        { question: "Do we need a lot of data to use AI?", answer: "Not always. We start with the problem and check the data you have before recommending an approach." },
        { question: "Is our data safe?", answer: "Privacy and data protection are considered at every step, with clear limits on how data is used." },
        { question: "Will AI replace our staff?", answer: "Our aim is to remove repetitive work so your team can focus on judgment and customers, with people kept in the loop." },
      ],
    },
    'system-modernization': {
      name: 'System modernization',
      summary: 'Upgrade ageing systems without disrupting work.',
      metaTitle: 'Legacy system modernization',
      metaDescription:
        'Weledi Tech upgrades and replaces ageing systems step by step, moving you to modern, maintainable technology without disrupting your operations.',
      heroTitleLines: ['Old systems,', 'a clear way forward.'],
      heroIntro:
        'Ageing systems slow teams down, but replacing everything at once is risky. We map what you have, decide what to keep, and move you step by step to technology that’s easier to run and change.',
      deliverTitleLines: ['Renewal without', 'disruption.'],
      deliverIntro: 'A staged path from systems that hold you back to technology that moves with you.',
      deliver: [
        { title: 'Technical assessment', description: 'An honest review of your current systems, risks, and options, in plain language.' },
        { title: 'Modernization roadmap', description: 'A staged plan that balances quick wins with long-term change.' },
        { title: 'Incremental rebuilds', description: 'Replacing the riskiest parts first while everything else keeps running.' },
        { title: 'Data migration', description: 'Moving records safely between old and new systems, verified at every step.' },
      ],
      fit: ["Your core system is old, slow, or hard to change.", "Few people understand how the current system works.", "You want to modernize without stopping operations."],
      faq: [
        { question: "Do we have to replace everything at once?", answer: "No. We modernize in stages, replacing the riskiest parts first while the rest keeps running." },
        { question: "What happens to our existing data?", answer: "We migrate records carefully between old and new systems and verify them at every step." },
        { question: "How do we decide what to keep?", answer: "We start with a technical assessment and give you clear options and trade-offs in plain language." },
      ],
    },
    'it-consulting': {
      name: 'IT consulting & strategy',
      summary: 'Technical advice, audits, and digital roadmaps.',
      metaTitle: 'IT consulting and digital strategy',
      metaDescription:
        'Weledi Tech provides technical advice, system audits, and digital transformation roadmaps that turn ambition into a clear plan.',
      heroTitleLines: ['Clear advice for', 'big decisions.'],
      heroIntro:
        'Technology decisions are expensive to get wrong. We help you understand your options, review what you have, and build a practical roadmap from where you are to where you want to be.',
      deliverTitleLines: ['From ambition', 'to a clear plan.'],
      deliverIntro: 'Advice grounded in hands-on engineering experience, in plain language.',
      deliver: [
        { title: 'Digital strategy', description: 'A roadmap that links technology investments to your business goals.' },
        { title: 'System audits', description: 'An honest review of your software, infrastructure, and security, with prioritized recommendations.' },
        { title: 'Technology selection', description: 'Help choosing the right platforms and vendors, and avoiding costly lock-in.' },
        { title: 'Project guidance', description: 'Experienced technical oversight to keep projects on track.' },
      ],
      fit: ["You’re planning a major technology investment.", "You’re unsure whether your systems are secure or fit for purpose.", "A project is behind schedule or off track."],
      faq: [
        { question: "What does a system audit cover?", answer: "Your software, infrastructure, and security, with a prioritized list of recommendations." },
        { question: "Can you help us choose a vendor?", answer: "Yes. We help you compare platforms and vendors against your needs and avoid costly lock-in." },
        { question: "Can you oversee a project another team is building?", answer: "Yes. We can provide technical oversight to keep the project on track and quality high." },
      ],
    },
    'maintenance-support': {
      name: 'Maintenance & support',
      summary: 'Fixes, updates, and help long after launch.',
      metaTitle: 'Software maintenance and support',
      metaDescription:
        'Weledi Tech keeps your systems healthy after launch with fixes, updates, security patches, and support for your team.',
      heroTitleLines: ['Launch is', 'just the start.'],
      heroIntro:
        'Software needs care to stay secure and useful. We keep your systems healthy with fixes, updates, and improvements, and give your team a clear place to get help.',
      deliverTitleLines: ['Healthy systems,', 'confident teams.'],
      deliverIntro: 'Ongoing care for the systems your business depends on.',
      deliver: [
        { title: 'Bug fixes', description: 'Issues investigated and resolved, with clear communication along the way.' },
        { title: 'Updates and security', description: 'Regular updates and security patches that keep systems safe.' },
        { title: 'Improvements', description: 'Small enhancements based on feedback, so your system keeps getting better.' },
        { title: 'Help desk', description: 'A clear channel for your team to report problems and get answers.' },
      ],
      fit: ["Your system is live but nobody is looking after it.", "Bugs and requests pile up without a clear process.", "You worry about security updates and downtime."],
      faq: [
        { question: "Can you support systems you didn’t build?", answer: "Often, yes. We start with a review to understand the system before agreeing on support." },
        { question: "How do we report problems?", answer: "Your team gets a clear channel to report issues and follow their progress." },
        { question: "What does ongoing support include?", answer: "Fixes, updates, security patches, and small improvements, agreed in a monthly arrangement." },
      ],
    },
  },

  privacy: {
    metaTitle: 'Privacy policy | Weledi Tech',
    metaDescription: 'How Weledi Tech collects, uses, and protects personal data shared through this website, in line with Tanzania’s Personal Data Protection Act.',
    kicker: 'PRIVACY',
    titleLines: ['Your data,', 'handled with care.'],
    intro: 'This policy explains what personal data we collect through this website, why we collect it, and the choices and rights you have.',
    updated: 'Last updated: 30 November 2026',
    sections: [
      { title: 'Who we are', paragraphs: ['Weledi Tech (“we”, “us”) is a software engineering company serving organizations in Tanzania. We are responsible for the personal data collected through this website. You can contact us about privacy at the email address at the end of this policy.'] },
      { title: 'What we collect', paragraphs: [
        'Information you give us: when you use our contact form or write to us, we receive your name, email address, and message, and any organization name, phone number, or service you choose to share.',
        'Usage information: we use privacy-friendly analytics that count page visits without cookies and without identifying you. Our hosting provider also keeps standard technical logs, such as IP address and browser type, to keep the site secure and working.',
      ] },
      { title: 'How we use it', paragraphs: ['We use your information to reply to your enquiry, discuss and prepare proposals for work you ask about, and keep a record of our correspondence. We use usage information only to understand how the site is used and to improve it. We do not sell your personal data or use it for unrelated marketing.'] },
      { title: 'Legal basis', paragraphs: ['We process your personal data with your consent, which you give when you contact us, and where it is necessary to take steps you request before entering into a contract with us, in line with the Personal Data Protection Act, 2022 of Tanzania.'] },
      { title: 'Who we share it with', paragraphs: ['We share personal data only with service providers that help us run this website and deliver email, under appropriate safeguards, or where the law requires it. Some providers may process data outside Tanzania; where they do, we take steps to ensure your data remains protected.'] },
      { title: 'How long we keep it', paragraphs: ['We keep enquiry correspondence only as long as needed to respond and to manage any resulting relationship, then delete or anonymize it unless the law requires us to keep it longer.'] },
      { title: 'Your rights', paragraphs: ['You have the right to ask for access to the personal data we hold about you, to have it corrected or deleted, to object to or restrict how we use it, and to withdraw consent at any time. You can also lodge a complaint with the Personal Data Protection Commission of Tanzania.'] },
      { title: 'Security', paragraphs: ['We use reasonable technical and organizational measures to protect personal data, including encrypted connections (HTTPS) and limited access to enquiries.'] },
      { title: 'Cookies', paragraphs: ['This website does not use advertising or tracking cookies. If that changes, we will update this policy and ask for your consent where required.'] },
      { title: 'Changes and contact', paragraphs: ['We may update this policy from time to time; the date at the top shows the latest version. For any privacy question or request, contact us at the email address below.'] },
    ],
  },

  about: {
    metaTitle: 'About us | Weledi Tech',
    metaDescription:
      'Weledi Tech is a software engineering partner that turns complexity into clarity. Learn what our name means, what we believe, and how we work.',
    kicker: 'ABOUT',
    titleLines: ['Expertise that', 'brings clarity.'],
    intro:
      'Weledi Tech is a software engineering partner for organizations whose technology needs to catch up with their ambition. We bring product thinking and engineering together to turn complexity into clear, dependable software.',
    primaryCta: 'Work with us',
    name: {
      kicker: 'OUR NAME',
      word: 'Weledi',
      pronunciation: 'we · le · di',
      wordType: 'noun · Swahili',
      definition: 'Professional skill and mastery: the kind that comes from knowing a craft deeply.',
      body: 'It’s the standard we hold ourselves to in every system we build, and the reason we chose it as our name.',
    },
    mission: {
      kicker: 'WHY WE EXIST',
      titleLines: ['Clear technology,', 'for every organization.'],
      items: [
        { title: 'Our mission', description: 'To turn complexity into clear, dependable software that moves organizations in Tanzania forward.' },
        { title: 'Our vision', description: 'A Tanzania where every organization, large or small, runs on technology that is clear, trusted, and built to last.' },
      ],
    },
    local: {
      kicker: 'BUILT FOR TANZANIA',
      titleLines: ['Global standards.', 'Local know-how.'],
      intro: 'We build to modern engineering standards, shaped by how business really works here.',
      items: [
        { title: 'Local integrations', description: 'Mobile money, GePG, USSD and SMS, and public systems are part of our everyday work, not an afterthought.' },
        { title: 'Real-world conditions', description: 'We design for everyday networks, basic phones, and field teams who sometimes work offline.' },
        { title: 'Sector knowledge', description: 'Schools, hospitals, SACCOS, retailers, and public institutions each have their own rules. We learn them.' },
        { title: 'English and Swahili', description: 'Products and interfaces that speak to your customers and staff in the language they prefer.' },
      ],
    },
    cta: {
      kicker: 'WORK WITH WELEDI',
      titleLines: ['Expertise,', 'at your side.'],
      body: 'Whether you’re starting something new or untangling what you have, we’d like to hear about it.',
      button: 'Start a conversation',
      asideLabel: 'WE REPLY WITH HONEST NEXT STEPS',
    },
  },

  contact: {
    metaTitle: 'Contact us | Weledi Tech',
    metaDescription:
      'Talk to Weledi Tech about your project. Tell us what you’re working on and we’ll help you find the clear path forward.',
    kicker: 'CONTACT',
    titleLines: ['Let’s talk about', 'what you’re building.'],
    intro: 'Tell us about your project, your challenge, or the idea you’re exploring. We’ll reply with honest next steps.',
    form: {
      title: 'Send us a message',
      name: 'Your name',
      organization: 'Organization (optional)',
      email: 'Email address',
      phone: 'Phone (optional)',
      service: 'What can we help with?',
      servicePlaceholder: 'Choose a service',
      other: 'Something else',
      message: 'Tell us about your project',
      submit: 'Send message',
      submitWhatsapp: 'Send on WhatsApp',
      note: 'Sending opens your email app with your message ready to go. We’ll only use your details to reply. See our',
      privacyLink: 'privacy policy',
      sent: 'Your email app should open with your message ready to send. If it doesn’t, write to us at',
      subject: 'Project enquiry from',
      bodyLabels: { name: 'Name', organization: 'Organization', email: 'Email', phone: 'Phone', service: 'Service' },
    },
    details: { title: 'Other ways to reach us', email: 'Email', phone: 'Phone', whatsapp: 'WhatsApp', address: 'Office' },
    next: {
      title: 'What happens next',
      steps: [
        { title: 'We read your message', description: 'Someone on our team reviews what you’re trying to achieve.' },
        { title: 'We talk it through', description: 'A short conversation to understand your goals, constraints, and timeline.' },
        { title: 'You get a clear proposal', description: 'Honest next steps, a recommended approach, and an estimate.' },
      ],
    },
    faq: {
      kicker: 'BEFORE YOU WRITE',
      titleLines: ['Common', 'questions.'],
      intro: 'Quick answers to what people usually ask before getting in touch.',
    },
  },
}
