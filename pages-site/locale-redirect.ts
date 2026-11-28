import { languageChoiceKey } from "../lib/i18n";

/* First-visit language for the English pages, run in <head> before the page draws.
   - A language the visitor picked in the EN / FA menu always wins.
   - Otherwise the visitor's country decides: one lookup (country.is, which sees the IP address;
     listed on the privacy page), and visitors in Iran go to the Persian page. The country is
     remembered, so the lookup runs once per browser; a failed or slow lookup changes nothing
     and is tried again on the next visit.
   Crawlers are left alone so both languages stay indexed. The Persian page is found from the
   page's own hreflang="fa" link, so the base path and the page (home or investors) carry over. */
const countryKey = "callthesaul:country";

export const localeRedirectScript = `(function () {
  if (navigator.webdriver || /bot|crawl|spider|slurp|lighthouse|preview/i.test(navigator.userAgent)) return;
  function persian() {
    var link = document.querySelector('link[rel="alternate"][hreflang="fa"]');
    if (link) location.replace(new URL(link.href).pathname + location.search + location.hash);
  }
  var choice, country;
  try {
    localStorage.removeItem("callthesaul:locale"); // the first version's key, which also held automatic picks
    choice = localStorage.getItem(${JSON.stringify(languageChoiceKey)});
    country = localStorage.getItem(${JSON.stringify(countryKey)});
  } catch (error) { return; }
  if (choice) { if (choice === "fa") persian(); return; }
  if (country) { if (country === "IR") persian(); return; }
  if (!window.fetch) return;
  var controller = window.AbortController ? new AbortController() : null;
  var timer = setTimeout(function () { if (controller) controller.abort(); }, 2500);
  fetch("https://api.country.is/", { signal: controller ? controller.signal : undefined })
    .then(function (response) { return response.ok ? response.json() : null; })
    .then(function (data) {
      clearTimeout(timer);
      if (!data || !/^[A-Z]{2}$/.test(data.country)) return;
      try { localStorage.setItem(${JSON.stringify(countryKey)}, data.country); } catch (error) {}
      if (data.country === "IR") persian();
    })
    .catch(function () { clearTimeout(timer); });
})();`;
