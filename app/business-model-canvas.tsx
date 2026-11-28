"use client";

import { useEffect, useRef, useState, type ComponentType } from "react";
import {
  BadgeCheck, ChevronLeft, ChevronRight, Coins, Handshake, Library, MessagesSquare,
  Pause, Play, Receipt, Send, Users, X, Zap,
} from "lucide-react";
import { copyFor } from "./copy";
import type { CanvasKey } from "./copy/types";
import { localDigits, type Locale } from "../lib/i18n";

/* Business model canvas for investors, in the classic nine-block layout.
   - Each block shows its icon, title and a one-line headline; clicking opens the full text.
   - "Walk me through it" plays the blocks in pitch order (customer first), one at a time.
   Blocks are listed in pitch order, which is also the order on phones; on wide screens CSS
   places them in the canvas grid by `key`. */

type Icon = ComponentType<{ size?: number; strokeWidth?: number; "aria-hidden"?: boolean }>;

// The blocks in pitch order with their icons; their words come from the page's language (app/copy).
const blockOrder: { key: CanvasKey; Icon: Icon }[] = [
  { key: "segments", Icon: Users },
  { key: "value", Icon: BadgeCheck },
  { key: "channels", Icon: Send },
  { key: "relationships", Icon: MessagesSquare },
  { key: "revenue", Icon: Coins },
  { key: "resources", Icon: Library },
  { key: "activities", Icon: Zap },
  { key: "partners", Icon: Handshake },
  { key: "costs", Icon: Receipt },
];

const STEP_MS = 7000; // time per block in the walk-through

export default function BusinessModelCanvas({ locale = "en" }: { locale?: Locale }) {
  const t = copyFor(locale).canvas;
  const blocks = blockOrder.map(({ key, Icon }) => ({ key, Icon, ...t.blocks[key] }));
  const [openKey, setOpenKey] = useState<string | null>(null);
  const [step, setStep] = useState<number | null>(null); // walk-through position, null when off
  const [playing, setPlaying] = useState(false);
  const blockRefs = useRef<Record<string, HTMLElement | null>>({});
  const startRef = useRef<HTMLButtonElement>(null);
  const playRef = useRef<HTMLButtonElement>(null);
  const focusAfterRender = useRef<"tour" | "start" | null>(null); // keyboard focus follows the controls

  const touring = step !== null;
  const activeKey = touring ? blocks[step].key : openKey;

  // Auto-advance while playing; the last block stays open and the tour pauses there.
  useEffect(() => {
    if (step === null || !playing) return;
    if (step >= blockOrder.length - 1) {
      const id = window.setTimeout(() => setPlaying(false), STEP_MS);
      return () => window.clearTimeout(id);
    }
    const id = window.setTimeout(() => setStep(step + 1), STEP_MS);
    return () => window.clearTimeout(id);
  }, [step, playing]);

  // Keep the current tour block in view (matters on phones, where blocks stack), but only while
  // the canvas is on screen: a visitor who scrolled away is not pulled back every step.
  useEffect(() => {
    if (step === null) return;
    const el = blockRefs.current[blockOrder[step].key];
    const grid = el?.parentElement?.getBoundingClientRect();
    if (!el || !grid || grid.bottom < 0 || grid.top > window.innerHeight) return;
    const smooth = window.matchMedia("(prefers-reduced-motion: no-preference)").matches;
    el.scrollIntoView({ block: "nearest", behavior: smooth ? "smooth" : "auto" });
  }, [step]);

  // The start and end buttons swap places, so move keyboard focus to whichever is now shown.
  useEffect(() => {
    const target = focusAfterRender.current === "tour" ? playRef.current : focusAfterRender.current === "start" ? startRef.current : null;
    focusAfterRender.current = null;
    target?.focus();
  }, [touring]);

  function startTour() {
    focusAfterRender.current = "tour";
    setOpenKey(null);
    setStep(0);
    // Reduced motion: no automatic advance; the visitor steps through with Next.
    setPlaying(window.matchMedia("(prefers-reduced-motion: no-preference)").matches);
  }

  function stopTour(returnFocus = false) {
    if (returnFocus) focusAfterRender.current = "start";
    setStep(null);
    setPlaying(false);
  }

  function go(delta: number) {
    if (step === null) return;
    setStep(Math.min(blocks.length - 1, Math.max(0, step + delta)));
  }

  function toggleBlock(key: string) {
    if (touring) stopTour();
    setOpenKey((current) => (current === key ? null : key));
  }

  return (
    <div className="bmc" id="business-model">
      <div className="bmc-header">
        <h2 className="bmc-title">{t.title}</h2>
        <div className="bmc-controls">
          {touring ? (
            <div className="bmc-tour" role="group" aria-label={t.tour}>
              <span className="bmc-tour-step" aria-live="polite">
                {localDigits(step + 1, locale)} / {localDigits(blocks.length, locale)} · {blocks[step].title}
              </span>
              {/* aria-disabled, not disabled: a disabled button would drop keyboard focus to the page */}
              <button type="button" className="bmc-control bmc-step" onClick={() => go(-1)} aria-disabled={step === 0} aria-label={t.previous}>
                <ChevronLeft size={18} aria-hidden />
              </button>
              <button
                ref={playRef}
                type="button"
                className="bmc-control"
                onClick={() => {
                  // Play at the last block starts again from the first.
                  if (!playing && step === blocks.length - 1) setStep(0);
                  setPlaying((p) => !p);
                }}
                aria-label={playing ? t.pause : t.play}
              >
                {playing ? <Pause size={18} aria-hidden /> : <Play size={18} aria-hidden />}
              </button>
              <button type="button" className="bmc-control bmc-step" onClick={() => go(1)} aria-disabled={step === blocks.length - 1} aria-label={t.next}>
                <ChevronRight size={18} aria-hidden />
              </button>
              <button type="button" className="bmc-control" onClick={() => stopTour(true)} aria-label={t.end}>
                <X size={18} aria-hidden />
              </button>
            </div>
          ) : (
            <button ref={startRef} type="button" className="bmc-control bmc-control-primary" onClick={startTour}>
              <Play size={16} aria-hidden /> {t.walk}
            </button>
          )}
        </div>
      </div>

      <div className="bmc-grid" data-touring={touring || undefined}>
        {blocks.map(({ key, title, headline, Icon, items }) => {
          const open = activeKey === key;
          const detailId = `bmc-detail-${key}`;
          return (
            <section
              key={key}
              ref={(el) => { blockRefs.current[key] = el; }}
              className={`bmc-block bmc-${key}`}
              data-open={open || undefined}
              aria-label={title}
            >
              <button type="button" className="bmc-head" aria-expanded={open} aria-controls={detailId} onClick={() => toggleBlock(key)}>
                <span className="bmc-name">{title}</span>
                <span className="bmc-icon"><Icon size={26} strokeWidth={1.5} aria-hidden /></span>
                <span className="bmc-headline">{headline}</span>
                <span className="bmc-more" aria-hidden="true">{open ? t.close : t.readMore}</span>
              </button>
              <div className="bmc-detail" id={detailId} hidden={!open}>
                {items.map(({ label, text, points }) => (
                  <div key={label} className="bmc-item">
                    <strong className="bmc-label">{label}</strong>
                    {text && <p>{text}</p>}
                    {points && (
                      <ul role="list">
                        {points.map((point) => <li key={point}>{point}</li>)}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
