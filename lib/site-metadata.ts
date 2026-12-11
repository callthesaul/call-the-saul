export const siteTitle = "Call the Saul | The AI legal back office for in-house teams";
export const siteDescription = "Call the Saul runs the routine legal work of in-house teams on their own templates and playbook. Your lawyers approve and sign. One yearly fee.";
export const siteOrigin = "https://callthesaul.com";
export const siteLogo = { src: "/call-the-saul-logo-red.webp", width: 640, height: 311 };

/* The "Book a call" form on Formaloo, one per language. After a submission Formaloo sends the form
   frame to public/book-call-thanks*.html on siteOrigin, which tells the dialog it can close. */
export const bookingFormUrls = {
  en: "https://callthesaul.formaloo.me/8az4kl",
  nl: "https://callthesaul.formaloo.me/stwnst",
  fr: "https://callthesaul.formaloo.me/upub15",
} as const;
