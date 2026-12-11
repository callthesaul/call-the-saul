"use client";

import { X } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { copyFor } from "./copy";
import type { Locale } from "../lib/i18n";
import { bookingFormUrls, siteOrigin } from "../lib/site-metadata";

const dialogId = "booking-dialog";
// Sent by public/book-call-thanks*.html once Formaloo has saved the booking and the visitor
// presses Close. Only messages from the site's own origin are accepted.
const closeMessage = "callthesaul:booking-close";

/* A real link to the form, upgraded to open the dialog once the page is interactive. */
export function BookingButton({ className, children, locale = "en" }: { className?: string; children: ReactNode; locale?: Locale }) {
  function open(event: MouseEvent<HTMLAnchorElement>) {
    const dialog = document.getElementById(dialogId);
    if (!(dialog instanceof HTMLDialogElement)) return;
    event.preventDefault();
    dialog.showModal();
  }

  return (
    <a className={className} href={bookingFormUrls[locale]} onClick={open} aria-haspopup="dialog">
      {children}
    </a>
  );
}

/* The booking form in a modal dialog. The iframe is reloaded each time the dialog closes, so the
   next opening starts from an empty form. */
export default function BookingDialog({ locale = "en" }: { locale?: Locale }) {
  const t = copyFor(locale).booking;
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [formVersion, setFormVersion] = useState(0);
  const formUrl = bookingFormUrls[locale];

  const close = () => dialogRef.current?.close();

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      if (event.origin !== siteOrigin) return;
      const data: unknown = event.data;
      if (data && typeof data === "object" && (data as { type?: unknown }).type === closeMessage) {
        dialogRef.current?.close();
      }
    }
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  // The dialog has no padding, so a click on the element itself is a click on the backdrop.
  function closeOnBackdrop(event: MouseEvent<HTMLDialogElement>) {
    if (event.target === dialogRef.current) close();
  }

  return (
    <dialog
      id={dialogId}
      ref={dialogRef}
      className="waitlist-dialog"
      aria-labelledby="booking-title"
      onClick={closeOnBackdrop}
      onClose={() => setFormVersion((version) => version + 1)}
    >
      <div className="waitlist-dialog-header">
        <div>
          <h2 id="booking-title">{t.title}</h2>
          <p>{t.intro}</p>
        </div>
        <button className="waitlist-close" type="button" onClick={close} aria-label={t.close}>
          <X size={18} strokeWidth={1.5} aria-hidden />
        </button>
      </div>
      <iframe key={formVersion} className="waitlist-embed" src={formUrl} title={t.frameTitle} loading="lazy" />
      <p className="waitlist-fallback">
        {t.notLoading} <a href={formUrl} target="_blank" rel="noopener noreferrer">{t.openInTab}</a>
      </p>
    </dialog>
  );
}
