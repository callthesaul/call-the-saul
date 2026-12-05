"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { copyFor } from "./copy";
import { WaitlistButton } from "./waitlist-dialog";
import { localePrefix, rememberLocale, type Locale } from "../lib/i18n";

type Logo = { src: string; width: number; height: number };
type MenuItem = { href: string; label: ReactNode; lang?: Locale; current?: boolean; onSelect?: () => void };

// Each language's code and its name written in that language, for the language menu and the phone EN / FA links.
const languages: { locale: Locale; code: string; name: string }[] = [
  { locale: "en", code: "EN", name: "English" },
  { locale: "fa", code: "FA", name: "فارسی" },
];

/* A header dropdown: a button and a small panel of links under it.
   - A mouse opens it on hover and closes it 300 ms after leaving, so a path to the panel that
     slips off the menu does not close it; a mouse click never toggles it shut. Touch and
     keyboard toggle it.
   - It also closes on Escape (focus returns to the button), on a press outside it, when focus
     leaves it, and when one of its links is followed. */
function HeaderMenu({
  id,
  className,
  button,
  buttonLabel,
  items,
}: {
  id: string;
  className: string;
  button: ReactNode;
  buttonLabel?: string;
  items: MenuItem[];
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const lastPointer = useRef(""); // the pointer type of the latest press on the button
  const closeTimer = useRef<number | undefined>(undefined);

  // A mouse that slips off on its way to the panel gets a moment to come back before it closes.
  const cancelClose = () => window.clearTimeout(closeTimer.current);
  const closeSoon = () => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => setOpen(false), 300);
  };
  useEffect(() => cancelClose, []);

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      ref.current?.querySelector("button")?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={ref}
      className={`masthead-menu ${className}`}
      onPointerEnter={(event) => { if (event.pointerType === "mouse") { cancelClose(); setOpen(true); } }}
      onPointerLeave={(event) => { if (event.pointerType === "mouse") closeSoon(); }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
    >
      <button
        type="button"
        className="masthead-link masthead-menu-button"
        aria-expanded={open}
        aria-controls={id}
        aria-label={buttonLabel}
        // The pointer type comes from pointerdown, since not every browser's click event carries
        // one; a keyboard click has no pointerdown.
        onPointerDown={(event) => { lastPointer.current = event.pointerType; }}
        onClick={() => {
          const mouse = lastPointer.current === "mouse";
          lastPointer.current = "";
          setOpen((current) => (mouse ? true : !current));
        }}
      >
        {button} <ChevronDown size={14} strokeWidth={2.5} aria-hidden />
      </button>
      <div id={id} className="masthead-dropdown" hidden={!open}>
        {items.map(({ href, label, lang, current, onSelect }) => (
          <a
            key={href}
            href={href}
            lang={lang}
            hrefLang={lang}
            aria-current={current ? "page" : undefined}
            onClick={() => { onSelect?.(); setOpen(false); }}
          >
            {label}
          </a>
        ))}
      </div>
    </div>
  );
}

/* The header sits transparent over the hero film at the top of the page and becomes a white
   bar with one hairline once the visitor scrolls. On other pages (`home` set) the links point
   back to the landing page and the bar is always white, since there is no film behind it.
   - "Partnership" opens a small menu: For investors (its own page) and For lawyers.
   - The language menu shows the current language (EN / FA) and lists both; `languageHrefs` is
     this same page in each language.
   Phones get a hamburger instead: the logo, the waitlist button and ☰, which opens a panel
   with every link and EN / FA at the end. */
export default function SiteHeader({
  logo,
  showWaitlist,
  basePath = "",
  home = "",
  locale = "en",
  languageHrefs,
}: {
  logo: Logo;
  showWaitlist: boolean;
  basePath?: string;
  home?: string;
  locale?: Locale;
  languageHrefs: Record<Locale, string>;
}) {
  const t = copyFor(locale).header;
  const investorsHref = `${basePath}${localePrefix(locale)}/investors/`;
  const pricingHref = `${basePath}${localePrefix(locale)}/pricing/`;
  const current = languages.find((language) => language.locale === locale) ?? languages[0];
  const [atTop, setAtTop] = useState(true);
  const [navOpen, setNavOpen] = useState(false); // the phone panel
  const burgerRef = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const update = () => setAtTop(window.scrollY < 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  // The phone panel closes on Escape and when the screen grows past the phone layout.
  useEffect(() => {
    if (!navOpen) return;
    const wide = window.matchMedia("(min-width: 42.01rem)");
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setNavOpen(false);
      burgerRef.current?.focus();
    };
    const onWide = () => { if (wide.matches) setNavOpen(false); };
    // A tap on the page below the panel closes it too.
    const onPointer = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setNavOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    wide.addEventListener("change", onWide);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      wide.removeEventListener("change", onWide);
    };
  }, [navOpen]);

  const closeNav = () => setNavOpen(false);

  return (
    <header ref={headerRef} className={["site-header", atTop && !home && !navOpen ? "is-top" : "", navOpen ? "is-open" : ""].filter(Boolean).join(" ")}>
      <nav className="masthead" aria-label={t.mainNav}>
        <div className="masthead-links">
          <a className="masthead-link" href={`${home}#process`}>{t.howItWorks}</a>
          <a className="masthead-link" href={`${home}#firm`}>{t.contracts}</a>
          <a className="masthead-link" href={pricingHref}>{t.pricing}</a>
        </div>
        <a className="wordmark" href={home || "#top"} aria-label={copyFor(locale).common.homeLabel}>
          <img {...logo} alt="" />
        </a>
        <div className="masthead-actions">
          <HeaderMenu
            id="partnership-menu"
            className="masthead-partnership"
            button={t.partnership}
            items={[
              { href: investorsHref, label: t.forInvestors },
              { href: `${home}#lawyers`, label: t.forLawyers },
            ]}
          />
          <HeaderMenu
            id="language-menu"
            className="masthead-language"
            button={current.code}
            buttonLabel={`${t.language}: ${current.code} (${current.name})`}
            items={languages.map(({ locale: lang, code, name }) => ({
              href: languageHrefs[lang],
              lang,
              current: lang === locale,
              onSelect: () => rememberLocale(lang),
              label: <><span className="language-code">{code}</span> {name}</>,
            }))}
          />
          {showWaitlist ? (
            <WaitlistButton className="button button-primary header-cta" locale={locale}>{t.joinWaitlist}</WaitlistButton>
          ) : (
            <a className="button button-primary header-cta" href={`${home}#comparison`}>{t.compare}</a>
          )}
          <button
            ref={burgerRef}
            type="button"
            className="masthead-burger"
            aria-expanded={navOpen}
            aria-controls="mobile-nav"
            aria-label={navOpen ? t.closeMenu : t.openMenu}
            onClick={() => setNavOpen((open) => !open)}
          >
            {navOpen ? <X size={26} strokeWidth={2} aria-hidden /> : <Menu size={26} strokeWidth={2} aria-hidden />}
          </button>
        </div>
      </nav>
      <nav id="mobile-nav" className="mobile-nav" aria-label={t.menu} hidden={!navOpen}>
        <a href={`${home}#process`} onClick={closeNav}>{t.howItWorks}</a>
        <a href={`${home}#firm`} onClick={closeNav}>{t.contracts}</a>
        <a href={pricingHref} onClick={closeNav}>{t.pricing}</a>
        <p className="mobile-nav-group">{t.partnership}</p>
        <a className="mobile-nav-sub" href={investorsHref} onClick={closeNav}>{t.forInvestors}</a>
        <a className="mobile-nav-sub" href={`${home}#lawyers`} onClick={closeNav}>{t.forLawyers}</a>
        <div className="mobile-nav-languages" role="group" aria-label={t.language}>
          {languages.map(({ locale: lang, code, name }) => (
            <a
              key={lang}
              href={languageHrefs[lang]}
              lang={lang}
              hrefLang={lang}
              aria-current={lang === locale ? "page" : undefined}
              onClick={() => rememberLocale(lang)}
            >
              {code}<span className="visually-hidden"> {name}</span>
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
