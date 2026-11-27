import type { Dictionary } from './types'

export const en: Dictionary = {
  meta: {
    siteTitle: 'Weledi Tech | Complexity in. Clarity out.',
    siteDescription:
      'Weledi Tech is a software engineering partner that brings your systems, data, and ideas together into clear, dependable software built to move your business forward.',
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
    learnMore: 'Learn more',
    breadcrumb: { label: 'Breadcrumb', home: 'Weledi', services: 'Services' },
    contactCta: {
      kicker: 'HAVE A CHALLENGE IN MIND?',
      titleLines: ['Let’s bring it', 'into focus.'],
      body: 'Tell us what’s pulling in different directions. We’ll help you find the clear path through it.',
      button: 'Talk to our team',
      asideLabel: 'GOOD WORK STARTS WITH A CONVERSATION',
    },
    servicePage: {
      buildKicker: 'WHAT WE BUILD',
      processKicker: 'HOW WE DELIVER',
      processTitleLines: ['Start wide.', 'Land precisely.'],
      processIntro:
        'Every engagement follows the same converging path: gather every input, focus on what matters, engineer in steps, and refine in real use.',
      expectKicker: 'WHAT YOU CAN EXPECT',
      expectTitleLines: ['Clarity at', 'every step.'],
      expectIntro: 'The standards we bring to every project, whatever its size.',
      relatedKicker: 'MORE SERVICES',
      relatedTitle: 'Explore our other services',
      ctaButton: 'Talk to us about this',
    },
    footer: {
      note: 'Many moving parts. One clear direction.',
      rights: 'All rights reserved.',
      servicesTitle: 'Services',
      companyTitle: 'Company',
      contactTitle: 'Contact',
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
      controlLabel: 'EXPLORE OUR CAPABILITIES',
      tabsLabel: 'Weledi Tech capabilities',
    },
    capabilities: [
      { label: 'Engineering', title: 'Many requirements. One coherent product.', detail: 'Software shaped around the way your business really works.' },
      { label: 'Cloud platforms', title: 'Scattered infrastructure, brought into line.', detail: 'Resilient platforms that are simpler to run and ready for real demand.' },
      { label: 'Applied intelligence', title: 'Noise in. Useful signal out.', detail: 'AI and data, focused on the decisions that matter most.' },
    ],
    rail: {
      ariaLabel: 'From complexity to clarity',
      inputs: ['Legacy systems', 'Scattered data', 'Competing priorities'],
      output: 'One clear direction',
      link: 'Meet your engineering partner',
    },
    servicesSection: {
      kicker: 'WHAT WE DO',
      titleLines: ['Four disciplines.', 'One outcome.'],
      intro: 'Product thinking, engineering, cloud, and data working as one team, so every decision points toward the same result.',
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
    work: {
      kicker: 'WHERE WE MAKE A DIFFERENCE',
      title: 'Complexity is a good place to start.',
      intro:
        'Every organization reaches a moment when its technology needs to catch up with its ambition. We take the tangle and turn it into a clear next step.',
      link: 'Talk through a challenge',
      indexLabel: 'OPPORTUNITY',
      themes: [
        { title: 'Digital products', description: 'Take a promising idea from scattered requirements to a product people rely on.' },
        { title: 'Connected platforms', description: 'Bring essential services and data together so they work as one, with less friction.' },
        { title: 'Intelligent operations', description: 'Use automation and AI to turn complex work into clear, useful outcomes.' },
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
  },

  services: {
    'custom-software': {
      name: 'Custom software',
      summary: 'Web applications and digital products that pull scattered workflows into one clear, dependable experience.',
      tags: ['Product engineering', 'Web applications'],
      metaTitle: 'Custom software development',
      metaDescription:
        'Weledi Tech designs and builds custom web applications and digital products that bring scattered workflows into one clear, dependable system.',
      heroTitleLines: ['Custom software,', 'shaped around you.'],
      heroIntro:
        'Off-the-shelf tools rarely fit the way your organization really works. We design and build web applications and digital products around your people, your processes, and the results you need.',
      buildTitleLines: ['Software that fits', 'the way you work.'],
      buildIntro: 'From customer-facing products to internal tools, we build software that removes friction instead of adding it.',
      build: [
        { title: 'Customer-facing applications', description: 'Portals, platforms, and web apps your customers can rely on, designed for clarity on any device.' },
        { title: 'Internal systems', description: 'Tools that replace spreadsheets and manual steps with one dependable source of truth for your team.' },
        { title: 'Dashboards and reporting', description: 'Clear views of the numbers that matter, built on data you can trust.' },
        { title: 'Integrations and APIs', description: 'Connections between your systems, partners, and payment providers, so information flows without re-entry.' },
      ],
      process: [
        { title: 'Gather', description: 'Talk with the people who will use the software to understand how work really happens today.' },
        { title: 'Focus', description: 'Agree on priorities and early designs before building, so effort goes where it matters.' },
        { title: 'Engineer', description: 'Build in short cycles, with working software to review at every step.' },
        { title: 'Refine', description: 'Launch with care, then keep improving based on how people actually use it.' },
      ],
      expect: [
        { title: 'Visible progress', description: 'Working software early and often, not long silences followed by surprises.' },
        { title: 'Built to last', description: 'Clean, documented code your team can understand, maintain, and extend.' },
        { title: 'Security from day one', description: 'Access control, data protection, and reliability considered from the first design.' },
      ],
    },
    'cloud-platforms': {
      name: 'Cloud platforms',
      summary: 'Secure foundations that consolidate your infrastructure and make it easier to scale, ship, and evolve with confidence.',
      tags: ['Cloud architecture', 'Platform engineering'],
      metaTitle: 'Cloud platforms and infrastructure',
      metaDescription:
        'Weledi Tech designs secure, dependable cloud platforms that consolidate your infrastructure and make it easier to scale, ship, and evolve.',
      heroTitleLines: ['Cloud foundations', 'you can build on.'],
      heroIntro:
        'Servers, services, and environments added one at a time become hard to run and harder to trust. We design cloud platforms that bring them into line: secure, observable, and ready for real demand.',
      buildTitleLines: ['Infrastructure,', 'brought into line.'],
      buildIntro: 'Everything your systems need to run securely, scale smoothly, and change without drama.',
      build: [
        { title: 'Cloud architecture', description: 'A clear design for where your systems run, how they connect, and how they grow.' },
        { title: 'Migration', description: 'A planned move from on-premise servers or ageing hosting to the cloud, with minimal disruption.' },
        { title: 'Deployment pipelines', description: 'Automated, repeatable releases, so shipping changes becomes routine instead of risky.' },
        { title: 'Monitoring and resilience', description: 'Visibility into how your systems behave, with backups and recovery planned before they’re needed.' },
      ],
      process: [
        { title: 'Gather', description: 'Review what you run today, what it costs, and where the risks are.' },
        { title: 'Focus', description: 'Agree on a target architecture and a step-by-step plan to get there.' },
        { title: 'Engineer', description: 'Build the platform in stages, moving workloads safely and verifying each step.' },
        { title: 'Refine', description: 'Tune performance and cost over time as your usage grows.' },
      ],
      expect: [
        { title: 'Security by design', description: 'Access, encryption, and network boundaries planned from the start.' },
        { title: 'Predictable costs', description: 'Infrastructure sized to real demand, with clear visibility into what you spend.' },
        { title: 'Fewer surprises', description: 'Monitoring and alerts that flag issues before your customers notice them.' },
      ],
    },
    'applied-intelligence': {
      name: 'Applied intelligence',
      summary: 'AI and data capabilities that turn noise into signal, built around meaningful work instead of novelty.',
      tags: ['AI integration', 'Data systems'],
      metaTitle: 'AI and data solutions',
      metaDescription:
        'Weledi Tech builds practical AI and data systems that turn scattered information into clear insight and useful automation.',
      heroTitleLines: ['Noise in.', 'Useful signal out.'],
      heroIntro:
        'Most organizations have more data than insight. We build practical AI and data systems that bring scattered information together and turn it into decisions, automation, and answers people can use.',
      buildTitleLines: ['Practical AI,', 'grounded in your data.'],
      buildIntro: 'Capabilities that make complex information useful, chosen for the problem rather than the hype.',
      build: [
        { title: 'Data foundations', description: 'Pipelines and stores that bring scattered data together, cleaned and ready to use.' },
        { title: 'Insight and reporting', description: 'Analysis and dashboards that show what’s happening and why.' },
        { title: 'Intelligent automation', description: 'AI that handles repetitive work, such as sorting documents, answering common questions, or flagging exceptions.' },
        { title: 'AI assistants', description: 'Assistants grounded in your own information, built with clear limits and human oversight.' },
      ],
      process: [
        { title: 'Gather', description: 'Identify the decisions and tasks where better information makes the biggest difference.' },
        { title: 'Focus', description: 'Check the data you have, choose the right approach, and define how success will be measured.' },
        { title: 'Engineer', description: 'Build, test against real examples, and integrate with the tools people already use.' },
        { title: 'Refine', description: 'Monitor accuracy in use and keep improving as your data and needs evolve.' },
      ],
      expect: [
        { title: 'Useful over novel', description: 'We start from the problem, not the technology, and say so when AI isn’t the answer.' },
        { title: 'Human in the loop', description: 'Clear checks where judgment matters, so automation supports people instead of surprising them.' },
        { title: 'Responsible data use', description: 'Privacy and data protection considered at every step.' },
      ],
    },
    modernization: {
      name: 'Modernization',
      summary: 'A clear path from tangled legacy systems to maintainable technology, with business continuity in mind.',
      tags: ['System renewal', 'Technical direction'],
      metaTitle: 'Legacy system modernization',
      metaDescription:
        'Weledi Tech helps organizations move from tangled legacy systems to maintainable, modern technology without disrupting the business.',
      heroTitleLines: ['Old systems,', 'a clear way forward.'],
      heroIntro:
        'Ageing systems slow teams down, but replacing everything at once is risky. We map what you have, decide what to keep, and move you step by step to technology that’s easier to run and change.',
      buildTitleLines: ['Renewal without', 'disruption.'],
      buildIntro: 'A step-by-step path from systems that hold you back to technology that moves with you.',
      build: [
        { title: 'Technical assessment', description: 'An honest review of your current systems, risks, and options, in plain language.' },
        { title: 'Modernization roadmap', description: 'A staged plan that balances quick wins with long-term change.' },
        { title: 'Incremental rebuilds', description: 'Replacing the riskiest parts first while everything else keeps running.' },
        { title: 'Data migration', description: 'Moving records safely between old and new systems, verified at every step.' },
      ],
      process: [
        { title: 'Gather', description: 'Map your systems, their integrations, and the people who depend on them.' },
        { title: 'Focus', description: 'Decide what to keep, improve, or replace, and in what order.' },
        { title: 'Engineer', description: 'Rebuild in stages, running old and new side by side until each part is proven.' },
        { title: 'Refine', description: 'Retire what’s no longer needed and keep the new platform healthy.' },
      ],
      expect: [
        { title: 'Business continuity', description: 'Your operations keep running while the change happens.' },
        { title: 'Plain-language decisions', description: 'Clear options and trade-offs, so you can decide with confidence.' },
        { title: 'Lasting maintainability', description: 'Technology your team can understand and extend long after we finish.' },
      ],
    },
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
      title: 'Weledi means expertise.',
      body: 'In Swahili, weledi means professional skill and mastery: the kind that comes from knowing a craft deeply. It’s the standard we hold ourselves to in every system we build.',
    },
    servicesTitleLines: ['Four disciplines.', 'One team.'],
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
      submitEmail: 'Send by email',
      submitWhatsapp: 'Send on WhatsApp',
      note: 'Sending opens your email app with your message ready to go.',
      sent: 'Your email app should open now. If it doesn’t, write to us directly at',
      subject: 'Project enquiry from',
      bodyLabels: { name: 'Name', organization: 'Organization', email: 'Email', phone: 'Phone', service: 'Service' },
    },
    details: { title: 'Other ways to reach us', email: 'Email', phone: 'Phone', whatsapp: 'WhatsApp', address: 'Office' },
  },
}
