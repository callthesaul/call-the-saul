/* The shape of every visible string on the site. Each language file (en.ts, nl.ts, fr.ts) fills it
   in full, so a missing Dutch or French string is a type error, not a blank on the page. */

export type Item = { title: string; text: string };
export type Step = { label: string; title: string; text: string };
export type Faq = { question: string; answer: string };
// `ok` picks the mark in the comparison table: true ✓, false ✗
export type Cell = { text: string; ok: boolean };
export type CompareRow = { question: string; seats: Cell; firm: Cell; outside: Cell; us: Cell };
export type Person = { name: string; role: string; text: string };
export type StorageRow = { name: string; purpose: string; duration: string };

export type Copy = {
  meta: {
    landingTitle: string;
    landingDescription: string;
    pricingTitle: string;
    pricingDescription: string;
    securityTitle: string;
    securityDescription: string;
    investorsTitle: string;
    investorsDescription: string;
    privacyTitle: string;
    privacyDescription: string;
  };
  common: {
    skip: string;
    homeLabel: string;
    footerLabel: string;
    privacy: string;
    cookieSettings: string;
    backToTop: string;
    /** The footer line that says who is responsible for legal work. */
    notLawFirm: string;
    /** Under the example panels: they show how the product works, not a real client's file. */
    illustrative: string;
  };
  header: {
    mainNav: string;
    howItWorks: string;
    security: string;
    pricing: string;
    investors: string;
    bookCall: string;
    openMenu: string;
    closeMenu: string;
    menu: string;
    /** Label of the language menu (EN / NL / FR). */
    language: string;
  };
  booking: { title: string; intro: string; close: string; frameTitle: string; notLoading: string; openInTab: string };
  cookie: { title: string; text: string; statement: string; necessary: string; all: string; close: string };
  home: {
    hero: { eyebrow: string; title: string; sub: string; seeHow: string };
    /** The proof strip under the hero: a big figure (title) and what it means (text). */
    proof: { label: string; items: Item[] };
    /** The founders section on the home page; the people come from investors.team. */
    team: { title: string; intro: string };
    split: {
      title: string;
      intro: string;
      front: { label: string; title: string; items: string[]; foot: string };
      back: { label: string; title: string; items: string[]; foot: string };
    };
    process: {
      title: string;
      intro: string;
      steps: [Step, Step, Step, Step];
      intake: { panel: string; channel: string; from: string; request: string; reply: string };
      playbook: { panel: string; heading: string; meta: string; items: [string, string, string] };
      contract: {
        panel: string;
        heading: string;
        clauseTitle: string;
        before: string;
        deleted: string;
        inserted: string;
        after: string;
        noteLabel: string;
        note: string;
      };
      approval: { panel: string; heading: string; rows: [string, string][]; stamp: string };
    };
    scope: { title: string; intro: string; items: Item[]; surfacesTitle: string; surfaces: Item[] };
    comparison: {
      title: string;
      intro: string;
      caption: string;
      question: string;
      seats: string;
      firm: string;
      outside: string;
      us: string;
      rows: CompareRow[];
    };
    trust: { title: string; intro: string; items: Item[]; link: string };
    pricing: { title: string; text: string; link: string };
    faq: { title: string; items: Faq[] };
    cta: { title: string; text: string };
  };
  pricing: {
    title: string;
    intro: string;
    howTitle: string;
    how: [Step, Step, Step];
    includedTitle: string;
    included: string[];
    termsTitle: string;
    terms: Item[];
    smallTitle: string;
    smallText: string;
    faqTitle: string;
    faq: Faq[];
    cta: { title: string; text: string };
  };
  security: {
    title: string;
    intro: string;
    items: Item[];
    continuityTitle: string;
    continuity: string[];
    procurementTitle: string;
    procurement: string;
    cta: { title: string; text: string };
  };
  investors: {
    eyebrow: string;
    title: string;
    intro: string;
    visionTitle: string;
    vision: string;
    problemTitle: string;
    problem: Item[];
    modelTitle: string;
    model: Item[];
    tractionTitle: string;
    traction: string[];
    teamTitle: string;
    team: Person[];
    roundTitle: string;
    round: string;
  };
  privacy: {
    title: string;
    intro: string;
    sections: { title: string; paragraphs: string[] }[];
    storageTitle: string;
    storageCaption: string;
    storageHead: { name: string; purpose: string; duration: string };
    storage: StorageRow[];
    storageNote: string;
    changeChoice: string;
    effective: string;
  };
};
