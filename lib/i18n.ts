/* The site's two languages. English lives at the root, Persian under /fa/ (right-to-left). */
export type Locale = "en" | "fa";

/** The path prefix of a locale's pages: "" for English, "/fa" for Persian. */
export const localePrefix = (locale: Locale) => (locale === "fa" ? "/fa" : "");

/** The locale of the page in the browser, read from <html lang> (set by each page's HTML file). */
export const documentLocale = (): Locale => (document.documentElement.lang === "fa" ? "fa" : "en");

/** Western digits as Persian ones, for numbers built at run time (counters). */
export function localDigits(value: string | number, locale: Locale) {
  const text = String(value);
  return locale === "fa" ? text.replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]) : text;
}
