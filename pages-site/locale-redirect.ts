import { localeStorageKey } from "../lib/i18n";

/* First-visit language for the English pages, run in <head> before the page draws.
   - A language the visitor picked before (or that this check chose once) wins.
   - Otherwise a browser set to Persian goes straight to the Persian page.
   - Otherwise one lookup of the visitor's country (country.is, which sees the IP address; listed
     on the privacy page): Iran goes to the Persian page. The answer is remembered, so the lookup
     runs once per browser; a failed or slow lookup changes nothing and is tried on the next visit.
   Crawlers are left alone so both languages stay indexed. The Persian page is found from the
   page's own hreflang="fa" link, so the base path and the page (home or investors) carry over. */
export const localeRedirectScript = `(function () {
  var key = ${JSON.stringify(localeStorageKey)};
  if (navigator.webdriver || /bot|crawl|spider|slurp|lighthouse|preview/i.test(navigator.userAgent)) return;
  function persian() {
    var link = document.querySelector('link[rel="alternate"][hreflang="fa"]');
    if (link) location.replace(new URL(link.href).pathname + location.search + location.hash);
  }
  function remember(locale) { try { localStorage.setItem(key, locale); } catch (error) {} }
  var saved;
  try { saved = localStorage.getItem(key); } catch (error) { return; }
  if (saved) { if (saved === "fa") persian(); return; }
  var languages = navigator.languages || [navigator.language || ""];
  for (var i = 0; i < languages.length; i++) {
    if (/^fa\\b/i.test(languages[i])) { remember("fa"); persian(); return; }
  }
  if (!window.fetch) return;
  var controller = window.AbortController ? new AbortController() : null;
  var timer = setTimeout(function () { if (controller) controller.abort(); }, 2500);
  fetch("https://api.country.is/", { signal: controller ? controller.signal : undefined })
    .then(function (response) { return response.ok ? response.json() : null; })
    .then(function (data) {
      clearTimeout(timer);
      if (!data || typeof data.country !== "string") return;
      var locale = data.country === "IR" ? "fa" : "en";
      remember(locale);
      if (locale === "fa") persian();
    })
    .catch(function () { clearTimeout(timer); });
})();`;
