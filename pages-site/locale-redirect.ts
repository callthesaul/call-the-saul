import { languageChoiceKey } from "../lib/i18n";

/* Persian is the site's default language. This runs in the <head> of every English page, before
   the page draws, and sends the visitor to the same page in Persian unless they picked English
   in the EN / FA menu (remembered in browser storage).
   Crawlers are left alone so both languages stay indexed. The Persian page is found from the
   page's own hreflang="fa" link, so the base path and the page (home, investors, pricing)
   carry over. */
export const localeRedirectScript = `(function () {
  if (navigator.webdriver || /bot|crawl|spider|slurp|lighthouse|preview/i.test(navigator.userAgent)) return;
  var choice = null;
  try {
    localStorage.removeItem("callthesaul:locale"); // the first version's key
    localStorage.removeItem("callthesaul:country"); // the old country lookup's cache
    choice = localStorage.getItem(${JSON.stringify(languageChoiceKey)});
  } catch (error) {}
  if (choice === "en") return;
  var link = document.querySelector('link[rel="alternate"][hreflang="fa"]');
  if (link) location.replace(new URL(link.href).pathname + location.search + location.hash);
})();`;
