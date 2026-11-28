import type { Copy } from "./types";

export const en: Copy = {
  meta: {
    landingTitle: "Call the Saul | Commercial contracts, reviewed by lawyers",
    landingDescription: "Lawyer-reviewed commercial contracts within 24 hours. One transparent fee.",
    investorsTitle: "Investors | Call the Saul",
    investorsDescription: "A law firm built to scale: the Call the Saul business model on one canvas.",
  },
  common: {
    skip: "Skip to content",
    homeLabel: "Call the Saul home",
    footerLabel: "Footer",
    cookiesStatement: "Cookies Statement",
    cookieSettings: "Cookie settings",
    backToTop: "Back to top",
  },
  header: {
    mainNav: "Main navigation",
    howItWorks: "How it works",
    contracts: "Contracts",
    partnership: "Partnership",
    forInvestors: "For investors",
    forLawyers: "For lawyers",
    joinWaitlist: "Join the waitlist",
    compare: "Compare",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menu: "Menu",
    language: "Language",
  },
  hero: {
    title: ["Lawyer-reviewed", "contracts, fast and", "priced for startups."],
    sub: ["A lawyer handles it within 24 hours.", "One transparent fee."],
    seeHow: "See how it works",
  },
  process: {
    label: "Smart like a startup. Trusted like a law firm.",
    lines: [
      { text: "Smart like a startup." },
      { accent: "Trusted like a law firm.", text: "" },
    ],
    intro: "The smart legal engine drafts. Our lawyer signs off.",
    steps: [
      {
        label: "Step 1",
        title: "Send it where your team already works",
        text: "We work where you work: Slack, Teams, Trello or email. Drop the contract or request in your channel and the work starts.",
      },
      {
        label: "Step 2",
        title: "Our smart legal engine runs the first review, adapted to your context",
        text: "We apply your confidentiality rules to the first draft of the NDA.",
      },
      {
        label: "Step 3",
        title: "An expert lawyer reviews and signs off",
        text: "A qualified lawyer checks the NDA line by line and signs off before it’s sent.",
      },
    ],
    chat: {
      panel: "Request and reply",
      team: "Your team",
      teamAvatar: "T",
      request: "We’re bringing on a new developer. Can you draft an NDA before we share our source code?",
      reply: "Done ✅ The NDA is ready to send to your developer. Signed off by Sahar, your lead lawyer.",
      typing: "Saul is typing",
    },
    profile: {
      panel: "Legal profile",
      heading: "Your legal profile",
      meta: "Confidentiality",
      items: ["Protect source code and technical docs", "Limit use to the agreed project", "No sharing without written consent"],
    },
    contract: {
      panel: "Signed-off contract",
      heading: "Developer NDA",
      stamp: "Signed off by a lawyer",
      clauseTitle: "3.1 Use and disclosure",
      before: "The developer may use confidential information for",
      deleted: "any business purpose",
      inserted: "the agreed project only",
      after: ". Sharing requires written consent.",
      deletedEnd: "Subcontractors are exempt.",
      noteLabel: "Lawyer’s note",
      note: "Your source code is a company asset. The NDA limits its use to this project.",
    },
  },
  comparison: {
    title: "We handle the contract work",
    intro: "Send us an agreement to review or tell us what you need drafted",
    caption: "AI tools and traditional law firms compared with Call the Saul",
    question: "Question",
    tools: "AI tools",
    lawFirms: "Traditional law firms",
    us: "Call the Saul",
    rows: [
      {
        question: "Who does the work",
        tools: { text: "You", ok: false },
        lawFirms: { text: "A lawyer", ok: true },
        us: { text: "A lawyer, with our legal engine", ok: true },
      },
      {
        question: "Who’s accountable",
        tools: { text: "You", ok: false },
        lawFirms: { text: "The law firm", ok: true },
        us: { text: "A real law firm", ok: true },
      },
      {
        question: "What you receive",
        tools: { text: "A draft", ok: false },
        lawFirms: { text: "Finished work", ok: true },
        us: { text: "Finished work", ok: true },
      },
      {
        question: "How fast",
        tools: { text: "Instant, then your own time", ok: false },
        lawFirms: { text: "Days to weeks", ok: false },
        us: { text: "Within 24 hours", ok: true },
      },
      {
        question: "What it costs",
        tools: { text: "Cheap, but you carry the risk", ok: false },
        lawFirms: { text: "The more hours they put in, the more you pay", ok: false },
        us: { text: "One fee, known upfront", ok: true },
      },
    ],
  },
  // The legal work we take on, as the stops a startup passes through (same tiers as the deck).
  journey: {
    title: "From day zero to all-in",
    stops: [
      { stage: "Day zero", moment: "You start", items: ["Founders’ agreement", "IP assignment"] },
      { stage: "Simple", moment: "You hire", items: ["NDA", "Consultancy agreement", "Employment contract"] },
      {
        stage: "Complex",
        moment: "You raise",
        items: ["MSA, T&Cs, DPA", "Shareholders’ agreement", "Investment agreement", "R&D NDA"],
      },
      { stage: "All-in", moment: "You grow", text: ["We take over all your legal work.", "You can stop worrying about it."] },
    ],
  },
  partnership: {
    title: "Partnership",
    lawyers: "Lawyers",
    investors: "Investors",
    investorsText: "Our business model, block by block.",
    investorsLink: "See the business model",
  },
  cookie: {
    title: "About Your Privacy",
    text: "This website uses cookies and similar storage. Necessary ones (essential to make our website work) are always on; others are only used if you accept them. You can change your choice at any time with ‘Cookie settings’ in the footer.",
    statement: "Cookies Statement",
    necessary: "Necessary Cookies Only",
    all: "Accept All Cookies",
    close: "Close (necessary cookies only)",
  },
  waitlist: {
    join: { title: "Join the waitlist", intro: "Tell us a little about your company and we’ll be in touch about early access." },
    thanks: { title: "You’re on the waitlist", intro: "Thanks for joining. Your place and your first 3 free contracts are saved." },
    edit: { title: "Edit your details", intro: "Change anything that’s out of date and submit again." },
    already: { title: "You’re already on the waitlist", intro: "Your place and your first 3 free contracts are saved." },
    close: "Close",
    frameTitle: "Join the Call the Saul waitlist",
    notLoading: "Form not loading?",
    openInTab: "Open it in a new tab",
    name: "Name",
    company: "Company",
    email: "Email",
    done: "Done",
    editDetails: "Edit my details",
    differentEmail: "Join with a different email",
  },
  investors: {
    eyebrow: "Investors",
    title: "A law firm built to scale",
    intro: "Our business model on one canvas. Open any block for the detail, or let it walk you through.",
  },
  canvas: {
    title: "Business model",
    walk: "Walk me through it",
    tour: "Walk-through",
    previous: "Previous block",
    next: "Next block",
    play: "Play",
    pause: "Pause",
    end: "End walk-through",
    readMore: "Read more",
    close: "Close",
    blocks: {
      segments: {
        title: "Customer segments",
        headline: "Iranian founders, day zero to Series A",
        items: [
          {
            label: "First users",
            text: "Iranian startup founders from incorporation to Series A (under 50 people, no in-house lawyer) who need contracts (SHA, NDA, fundraising, employment) or all the company’s legal work done without hiring a lawyer.",
          },
        ],
      },
      value: {
        title: "Value propositions",
        headline: "A law firm at startup speed, signed by a lawyer",
        items: [
          {
            label: "Problem",
            text: "Early-stage founders skip legal work because law firms are slow and expensive, AI tools give drafts they can’t trust, and legal language is hard to follow.",
          },
          {
            label: "Why us",
            text: "A law firm at startup speed and price that speaks founders’ language; a lawyer confirms every piece of work and takes responsibility for it.",
          },
        ],
      },
      channels: {
        title: "Channels",
        headline: "Investor referrals in, work done in their chat",
        items: [
          {
            label: "Discover",
            text: "Investors, accelerators and founder communities refer their portfolio companies, plus the website waitlist with the first 3 contracts free.",
          },
          {
            label: "Access and buy",
            text: "Founders sign up on the website, then send work and get it back in their own Slack, Teams, Trello or email, paying a fixed fee per job or an All-in plan.",
          },
        ],
      },
      relationships: {
        title: "Customer relationships",
        headline: "One lead lawyer who explains everything",
        items: [
          {
            label: "Onboard and support",
            text: "A short setup connects Saul to the team’s chat and builds their legal profile. Each client gets one lead lawyer who explains every piece of work in plain language, including by voice note.",
          },
          {
            label: "Retain",
            text: "The legal profile and lead lawyer remember the company, so every new job is faster than the last. Clients move from single jobs to the All-in plan as they grow.",
          },
        ],
      },
      revenue: {
        title: "Revenue streams",
        headline: "Fixed fee per job, or All-in monthly",
        items: [
          {
            label: "Who pays, and for what",
            text: "Founders and startups pay for finished, lawyer-signed legal work: per document at a fixed fee by complexity (day zero, simple, complex), or a monthly All-in plan.",
          },
          { label: "How we charge", text: "The price is set before work starts and paid by card or invoice. No hourly billing." },
        ],
      },
      resources: {
        title: "Key resources",
        headline: "Licensed lawyers and a legal knowledge graph",
        items: [
          {
            label: "People and assets",
            text: "Qualified lawyers in each target country who sign off the work, the law firm’s licence and professional liability insurance, and a small product team.",
          },
          {
            label: "Technology and data",
            text: "The smart legal engine that does the first review, a legal knowledge graph linking each client’s company, contracts, clauses and past decisions, Saul’s connections to Slack, Teams, Trello and email, and a library of tested templates and clause positions.",
          },
        ],
      },
      activities: {
        title: "Key activities",
        headline: "Our legal engine reviews, a lawyer signs off in 24 hours",
        items: [
          {
            label: "Deliver",
            text: "Take requests in the client’s chat, run our smart legal engine’s first review against the knowledge graph and the client’s legal profile, then a lawyer checks, explains and signs off the work within 24 hours.",
          },
          {
            label: "Build and grow",
            points: [
              "Lawyers build and maintain the playbooks the legal engine follows",
              "Every finished job improves the legal engine, the knowledge graph and the template library",
              "Recruit and train partner lawyers",
              "Win clients through investor and founder-community partnerships",
            ],
          },
        ],
      },
      partners: {
        title: "Key partnerships",
        headline: "Local lawyers, AI models, chat tools and Formaloo",
        items: [
          {
            label: "Delivery partners",
            points: [
              "Independent lawyers and small law firms in each country, who review, sign off and take responsibility for the work",
              "AI model providers",
              "Slack, Teams and Trello, for the chat integrations",
              "Formaloo, for the waitlist and client intake, e-signature on finished documents, and part of each client’s company brain",
            ],
          },
          {
            label: "Growth partners",
            text: "VCs, accelerators and founder communities refer their portfolio companies in exchange for perks such as the first 3 contracts free; incorporation services send day-zero founders.",
          },
        ],
      },
      costs: {
        title: "Cost structure",
        headline: "Lawyer fees first, legal engine and team second",
        items: [
          {
            label: "Operate",
            points: [
              "Lawyer fees per signed-off job, the largest variable cost",
              "Professional liability insurance and licensing",
              "AI model usage, plus Formaloo and other software subscriptions",
            ],
          },
          {
            label: "Build and grow",
            text: "A small product team to build the legal engine, the knowledge graph and the integrations; the free first contracts for the waitlist and partner perks; marketing through founder communities.",
          },
        ],
      },
    },
  },
};
