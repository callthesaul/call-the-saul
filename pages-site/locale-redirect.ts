import { languageChoiceKey } from "../lib/i18n";

/* English is the site's default language. This runs in the <head> of every English page, before
   the page draws. On a visit with no language picked in the menu (remembered in browser
   storage), a browser whose first language is Dutch or French goes to the same page in that
   language. Crawlers are left alone so every language stays indexed. The target is found from
   the page's own hreflang link, so the base path and the page carry over. */
export const localeRedirectScript = `(function () {
  if (navigator.webdriver || /bot|crawl|spider|slurp|lighthouse|preview/i.test(navigator.userAgent)) return;
  var choice = null;
  try {
    localStorage.removeItem("callthesaul:waitlist"); // the old waitlist's saved details
    choice = localStorage.getItem(${JSON.stringify(languageChoiceKey)});
  } catch (error) {}
  if (choice !== "nl" && choice !== "fr") {
    if (choice === "en") return;
    var first = ((navigator.languages && navigator.languages[0]) || navigator.language || "").slice(0, 2).toLowerCase();
    if (first !== "nl" && first !== "fr") return;
    choice = first;
  }
  var link = document.querySelector('link[rel="alternate"][hreflang="' + choice + '"]');
  if (link) location.replace(new URL(link.href).pathname + location.search + location.hash);
})();`;
