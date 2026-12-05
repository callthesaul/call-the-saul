/* The shape of every visible string on the site. Each language file (en.ts, fa.ts) fills it in
   full, so a missing Persian string is a type error, not a blank on the page. */

export type Cell = { text: string; ok: boolean }; // `ok` picks the mark: true ✓, false ✗
export type ComparisonRow = { question: string; lawFirms: Cell; us: Cell };
export type ServiceItem = { title: string; text: string };
// `detail` is an optional grey line under the service name.
export type PriceItem = { title: string; detail?: string; price: string };
// One block of the fee schedule: a service area or a monthly plan. `featured` is the small red flag
// above its name (e.g. "Recommended"); `tagline` and `bestFor` are optional lines under the name.
export type PricePlan = { name: string; tagline?: string; bestFor?: string; items: PriceItem[]; featured?: string };
// A level of the monthly subscription: what it includes, as a list, and its monthly fee.
export type SubscriptionPlan = { name: string; price: string; tagline: string; features: string[]; featured?: string };
export type Faq = { question: string; answer: string };
export type JourneyStop = { stage: string; moment: string; items?: string[]; text?: string[] };
// One line of the How it works heading; `accent` is the red part at its start (a line can be all accent).
export type HeadingLine = { accent?: string; text: string };

export type CanvasKey =
  | "segments" | "value" | "channels" | "relationships" | "revenue"
  | "resources" | "activities" | "partners" | "costs";
export type CanvasItem = { label: string; text?: string; points?: string[] };
export type CanvasBlock = { title: string; headline: string; items: CanvasItem[] };

export type Copy = {
  meta: {
    landingTitle: string;
    landingDescription: string;
    investorsTitle: string;
    investorsDescription: string;
    pricingTitle: string;
    pricingDescription: string;
  };
  common: {
    skip: string;
    homeLabel: string;
    footerLabel: string;
    cookiesStatement: string;
    cookieSettings: string;
    backToTop: string;
  };
  header: {
    mainNav: string;
    howItWorks: string;
    contracts: string;
    pricing: string;
    partnership: string;
    forInvestors: string;
    forLawyers: string;
    joinWaitlist: string;
    compare: string;
    openMenu: string;
    closeMenu: string;
    menu: string;
    /** Label of the language menu (EN / FA). */
    language: string;
  };
  hero: { title: string[]; sub: string[]; seeHow: string };
  process: {
    label: string;
    lines: HeadingLine[];
    steps: { label: string; title: string; text: string }[];
    chat: { panel: string; team: string; teamAvatar: string; request: string; reply: string; typing: string };
    profile: { panel: string; heading: string; meta: string; items: [string, string, string] };
    contract: {
      panel: string;
      heading: string;
      stamp: string;
      clauseTitle: string;
      before: string;
      deleted: string;
      inserted: string;
      after: string;
      deletedEnd: string;
      noteLabel: string;
      note: string;
    };
  };
  service: {
        deliverableTitle: string; deliverableIntro: string; deliverables: ServiceItem[];
    commitmentsTitle: string[]; commitments: ServiceItem[];
    trustTitle: string; trustIntro: string; trustItems: ServiceItem[]; privacyLink: string;
    lawyersText: string; lawyersNote: string; interestAction: string; investorContact: string;
    visionTitle: string; vision: string; stageTitle: string; stage: string;
    mayiaTitle: string; layers: ServiceItem[];
    roadmapTitle: string; roadmap: ServiceItem[];
    evidenceTitle: string; evidence: string[]; evidenceNote: string;
  };
  comparison: {
    title: string;
    intro: string;
    caption: string;
    question: string;
    lawFirms: string;
    us: string;
    rows: ComparisonRow[];
  };
  journey: { title: string; stops: JourneyStop[] };
  // The fee schedule page: one block per service area, each contract with its own fee.
  pricing: {
    title: string;
    intro: string;
    // The monthly subscription levels, at the top of the page.
    subscription: { title: string; intro: string; plans: SubscriptionPlan[]; footnote: string; action: string };
    fixedTitle: string;
    fixedIntro: string;
    categories: PricePlan[];
    reviewNote: string;
    note: string;
    quote: string;
  };
  faq: { title: string; items: Faq[] };
  partnership: { title: string; lawyers: string; investors: string; investorsText: string; investorsLink: string };
  cookie: { title: string; text: string; statement: string; necessary: string; all: string; close: string };
  waitlist: {
    join: { title: string; intro: string };
    thanks: { title: string; intro: string };
    edit: { title: string; intro: string };
    already: { title: string; intro: string };
    close: string;
    frameTitle: string;
    notLoading: string;
    openInTab: string;
    name: string;
    company: string;
    email: string;
    done: string;
    editDetails: string;
    differentEmail: string;
  };
  investors: { eyebrow: string; title: string; intro: string };
  canvas: {
    title: string;
    walk: string;
    tour: string;
    previous: string;
    next: string;
    play: string;
    pause: string;
    end: string;
    readMore: string;
    close: string;
    blocks: Record<CanvasKey, CanvasBlock>;
  };
};
