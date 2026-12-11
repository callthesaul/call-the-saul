/* The site's three languages. English lives at the root, Dutch under /nl/, French under /fr/. */
export type Locale = "en" | "nl" | "fr";

export const locales: readonly Locale[] = ["en", "nl", "fr"];

/** Each language's code and its name written in that language, for the language menu. */
export const languages: { locale: Locale; code: string; name: string }[] = [
  { locale: "en", code: "EN", name: "English" },
  { locale: "nl", code: "NL", name: "Nederlands" },
  { locale: "fr", code: "FR", name: "Français" },
];

const isLocale = (value: string): value is Locale => (locales as readonly string[]).includes(value);

/** The path prefix of a locale's pages: "" for English, "/nl" or "/fr" for the others. */
export const localePrefix = (locale: Locale) => (locale === "en" ? "" : `/${locale}`);

/** The locale of the page in the browser, read from <html lang> (set by each page's HTML file). */
export const documentLocale = (): Locale => {
  const lang = document.documentElement.lang.slice(0, 2);
  return isLocale(lang) ? lang : "en";
};

/** The language the visitor picked in the language menu. Only a pick sets it; the first-visit
    check in pages-site/locale-redirect.ts reads it and never writes it. Listed on the privacy page. */
export const languageChoiceKey = "callthesaul:language";

/** Remembers the language the visitor picked, so the first-visit check never overrides it. */
export function rememberLocale(locale: Locale) {
  try {
    localStorage.setItem(languageChoiceKey, locale);
  } catch {
    // Storage blocked (private mode): the choice still applies to this page view.
  }
}
