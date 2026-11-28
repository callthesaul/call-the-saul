"use client";

import { X } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore, type MouseEvent, type ReactNode } from "react";
import { copyFor } from "./copy";
import type { Locale } from "../lib/i18n";
import { waitlistFormUrls } from "../lib/site-metadata";

const dialogId = "waitlist-dialog";
const storageKey = "callthesaul:waitlist";
const storageEvent = "callthesaul:waitlist-change";
const joinedMessage = "callthesaul:waitlist-joined";
const closeMessage = "callthesaul:waitlist-close";
// Formaloo redirects the form iframe to waitlist-thanks.html (English) or waitlist-thanks-fa.html (Persian) on https://callthesaul.com after a
// submission; that page posts the joiner's answers and close requests here, so only messages
// from its origin are accepted.
const thanksOrigin = "https://callthesaul.com";

// Field alias -> max length. Mirrors the limits in public/waitlist-thanks.html and public/waitlist-thanks-fa.html.
const joinerLimits = { name: 100, company: 120, country: 80, role: 80, email: 254 } as const;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type JoinerField = keyof typeof joinerLimits;
type Joiner = Record<JoinerField, string> & { joinedAt: string };

/* Rebuilds a clean joiner from untrusted input (a postMessage or localStorage), or returns null. */
function toJoiner(value: unknown): Joiner | null {
  if (!value || typeof value !== "object") return null;
  const record = value as Record<string, unknown>;
  const text = (key: string, max: number) =>
    typeof record[key] === "string" ? (record[key] as string).trim().slice(0, max) : "";

  const joiner = {
    name: text("name", joinerLimits.name),
    company: text("company", joinerLimits.company),
    country: text("country", joinerLimits.country),
    role: text("role", joinerLimits.role),
    email: text("email", joinerLimits.email),
    joinedAt: text("joinedAt", 40),
  };
  return joiner.name && emailPattern.test(joiner.email) ? joiner : null;
}

function parseJoiner(raw: string | null): Joiner | null {
  if (!raw) return null;
  try {
    return toJoiner(JSON.parse(raw));
  } catch {
    return null;
  }
}

function writeJoiner(joiner: Joiner | null) {
  try {
    if (joiner) localStorage.setItem(storageKey, JSON.stringify(joiner));
    else localStorage.removeItem(storageKey);
  } catch {
    // Storage can be blocked (private mode); the popup still works, it just won't remember.
  }
  window.dispatchEvent(new Event(storageEvent));
}

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(storageEvent, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(storageEvent, onChange);
  };
}

function readStorage() {
  try {
    return localStorage.getItem(storageKey);
  } catch {
    return null;
  }
}

function prefilledFormUrl(joiner: Joiner, locale: Locale) {
  const url = new URL(waitlistFormUrls[locale]);
  for (const key of Object.keys(joinerLimits) as JoinerField[]) {
    if (joiner[key]) url.searchParams.set(key, joiner[key]);
  }
  return url.toString();
}

/* A real link to the form, upgraded to open the popup once the page is interactive. */
export function WaitlistButton({ className, children, locale = "en" }: { className?: string; children: ReactNode; locale?: Locale }) {
  function open(event: MouseEvent<HTMLAnchorElement>) {
    const dialog = document.getElementById(dialogId);
    if (!(dialog instanceof HTMLDialogElement)) return;
    event.preventDefault();
    dialog.showModal();
  }

  return (
    <a className={className} href={waitlistFormUrls[locale]} onClick={open} aria-haspopup="dialog">
      {children}
    </a>
  );
}

export default function WaitlistDialog({ locale = "en" }: { locale?: Locale }) {
  const t = copyFor(locale).waitlist;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const joiner = parseJoiner(useSyncExternalStore(subscribe, readStorage, () => null));
  // Fixed when "Edit my details" is clicked, so a newly saved joiner can't reload the form mid-flow.
  const [editUrl, setEditUrl] = useState<string | null>(null);
  const [showingThanks, setShowingThanks] = useState(false);
  const [formVersion, setFormVersion] = useState(0);

  const close = () => dialogRef.current?.close();
  // Each view change starts at the top, even if the visitor had scrolled down to reach a button.
  const scrollToTop = () => dialogRef.current?.scrollTo({ top: 0 });

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      if (event.origin !== thanksOrigin) return;
      const data: unknown = event.data;
      if (!data || typeof data !== "object") return;
      const { type, joiner: received } = data as { type?: unknown; joiner?: unknown };

      if (type === closeMessage) {
        dialogRef.current?.close();
        return;
      }
      if (type !== joinedMessage) return;
      const next = toJoiner(received);
      if (!next) return;
      writeJoiner(next);
      setShowingThanks(true);
      dialogRef.current?.scrollTo({ top: 0 });
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  // Reset to the right view whenever the popup closes, however it was closed.
  function onClose() {
    setShowingThanks(false);
    setEditUrl(null);
    setFormVersion((version) => version + 1);
  }

  // The dialog has no padding, so a click on the element itself is a click on the backdrop.
  function closeOnBackdrop(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === dialogRef.current) close();
  }

  const showForm = !joiner || editUrl !== null || showingThanks;
  const formUrl = editUrl ?? waitlistFormUrls[locale];

  const { title, intro } = showingThanks ? t.thanks : editUrl ? t.edit : joiner ? t.already : t.join;

  return (
    <dialog
      id={dialogId}
      ref={dialogRef}
      className="waitlist-dialog"
      aria-labelledby="waitlist-title"
      onClick={closeOnBackdrop}
      onClose={onClose}
    >
      <div className="waitlist-dialog-header">
        <div>
          <h2 id="waitlist-title">{title}</h2>
          <p>{intro}</p>
        </div>
        <button className="waitlist-close" type="button" onClick={close} aria-label={t.close}>
          <X size={18} strokeWidth={1.5} aria-hidden />
        </button>
      </div>

      {showForm ? (
        <>
          <iframe
            key={formVersion}
            className="waitlist-embed"
            src={formUrl}
            title={t.frameTitle}
            loading="lazy"
          />
          {!showingThanks && (
            <p className="waitlist-fallback">
              {t.notLoading} <a href={formUrl} target="_blank" rel="noopener noreferrer">{t.openInTab}</a>
            </p>
          )}
        </>
      ) : (
        <div className="waitlist-joined">
          <dl className="waitlist-details">
            <div><dt>{t.name}</dt><dd>{joiner.name}</dd></div>
            {joiner.company && <div><dt>{t.company}</dt><dd>{joiner.company}</dd></div>}
            <div><dt>{t.email}</dt><dd>{joiner.email}</dd></div>
          </dl>
          <div className="waitlist-joined-actions">
            <button className="button button-primary" type="button" onClick={close}>{t.done}</button>
            <button className="waitlist-link" type="button" onClick={() => { setEditUrl(prefilledFormUrl(joiner, locale)); scrollToTop(); }}>
              {t.editDetails}
            </button>
          </div>
          <button className="waitlist-link waitlist-reset" type="button" onClick={() => { writeJoiner(null); scrollToTop(); }}>
            {t.differentEmail}
          </button>
        </div>
      )}
    </dialog>
  );
}
