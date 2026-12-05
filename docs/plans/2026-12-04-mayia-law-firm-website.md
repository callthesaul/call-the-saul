# Call the Saul: website implementation plan

Date: 2026-12-04
Status: original plan retained; see the [implementation report](2026-12-05-implementation-report.md) for completed work and remaining dependencies
Branch: `plan/mayia-law-firm-positioning`
Baseline: `eb7448e` (local shallow checkout; remote freshness not rechecked for this planning change)

## Objective and established direction

Call the Saul is a startup building a digital law firm for Iranian companies. It sells completed legal assignments reviewed and signed off by a responsible lawyer. Mayia is the technology underneath the service. The long-term ambition is to become Iran's largest corporate law firm.

The website should communicate the customer promise first, show what the customer receives, identify human responsibility, and explain how Mayia supports delivery. Startup contracts are an initial service focus; the company ambition extends to ongoing corporate legal work.

The December 4 live review covered `/fa/`, `/fa/investors/`, the Persian Formaloo waitlist and `/privacy/#cookies`. Source review covered both language dictionaries and the shared components. Those observations establish website content, not operational readiness, lawyer credentials, customer demand, or legal authorization.

## Positioning and boundaries

- Call the Saul owns the proposed customer experience: scope, quote, communication, assignment, review, delivery and follow-up. Confirm the actual engagement entity and responsibilities before publishing institutional claims.
- Mayia supports the delivery workflow. Do not equate an available platform with validated Iranian legal expertise, production integrations or autonomous legal approval.
- Lawyer approval is a release gate. Signing off on legal work is distinct from the contracting parties executing an agreement.
- An outcome means the agreed legal deliverable is complete. It does not imply a guaranteed negotiation, court or commercial result.
- Use a visible prelaunch/limited-pilot status until the operating stage is established. Describe future capabilities as planned.
- Preserve existing customer promises while reviewing changes to the three-free-contract offer. Do not silently remove or redefine benefits already promised to registrants.

## Proposed audience hierarchy

1. Initial commercial audience to validate: revenue-generating Iranian startups and small technology/service companies without a full-time legal team, with repeated hiring, contractor or customer-contract work.
2. Referrers: investors, accelerators, founder networks, accountants and company-service providers. Distinguish referral from an actual purchasing relationship.
3. Delivery talent: qualified corporate/commercial lawyers interested in structured work with technology support.
4. Investors in Call the Saul: a separate story covering market, team, economics, growth and the Mayia relationship.
5. Later expansion: larger SMEs, then selected corporate departments and specialist matters after capacity and quality are demonstrated.

Audience sizes and preferences are hypotheses. Do not imply Iranian market research has already validated them.

## Recommended homepage narrative

1. Hero: digital law firm, intended customer, completed assignment, responsible lawyer, visible launch stage.
2. What you receive: a clearly marked fictional deliverable example, with final document, changes where relevant, explanation, unresolved client decisions and lawyer approval record.
3. How work is delivered: request/context → scope and fee → preparation using Mayia → lawyer review/sign-off → delivery and scoped follow-up.
4. Initial services: organize by customer need, not a mix of lifecycle and complexity labels.
5. Trust: actual team, responsible lawyers, service entity, contact and confidentiality explanation.
6. Continuing service: a defined monthly relationship, labeled planned if not available.
7. Early-access action and next steps; secondary links for lawyers and investors.

Preserve the current visual identity and reuse shared components. This plan does not require a full visual redesign.

## Persian editorial brief

Proposed prelaunch hero:

> مؤسسهٔ حقوقی دیجیتال برای کسب‌وکارهای ایران
>
> قرارداد شرکتتان را به تیم حقوقی ما بسپارید.
>
> Call the Saul در حال راه‌اندازی است. از تنظیم و بررسی قراردادهای کسب‌وکارها شروع می‌کنیم؛ با هزینه‌ای که پیش از شروع مشخص می‌شود و خروجی‌ای که وکیل مسئول بررسی و تأیید نهایی می‌کند.
>
> برای دسترسی اولیه ثبت‌نام کنید

Proposed technology explanation (publish only when accurate for the offered workflow):

> فناوری Mayia به تیم ما در آماده‌سازی و پیگیری کار کمک می‌کند. وکیل مسئول، خروجی را بررسی می‌کند و پیش از تحویل، تأیید نهایی می‌دهد.

Proposed investor vision:

> چشم‌انداز ما، تبدیل‌شدن به بزرگ‌ترین مؤسسهٔ حقوقی شرکتی ایران است؛ با شروع از نیازهای قراردادی کسب‌وکارهای در حال رشد و توسعهٔ خدمات در کنار مشتریان.

Editorial rules:

- Replace «مثل یک مؤسسهٔ حقوقی» with a precise identity appropriate to the actual operating stage.
- Replace «یک مؤسسهٔ حقوقی واقعی» with evidence of responsibility rather than a credibility adjective.
- Use «بررسی و تأیید نهایی توسط وکیل مسئول». If a signed review record is delivered, name it «تأییدیهٔ امضاشدهٔ وکیل مسئول».
- Replace universal 24-hour promises with the published turnaround for eligible services, including start conditions, business/calendar hours and exception handling. Until established, say the fee and delivery time are agreed before work begins.
- Replace unlimited «همهٔ کارهای حقوقی» with a defined recurring-service scope.
- Use «مشتریان هدف»، «پروندهٔ حقوقی شرکت»، «شبکه‌های کارآفرینی»، «شرکت‌های سرمایه‌پذیر» and «معرفی گام‌به‌گام» where appropriate.
- Explain customer benefits before internal terms such as knowledge graph. Avoid «مغز شرکت» without a concrete explanation.
- Rewrite the invoice sentence: «هزینه پیش از شروع کار اعلام می‌شود و پرداخت بر اساس صورتحساب انجام می‌گیرد.»
- Keep Persian professional and approachable, with consistent punctuation, half-spaces, digits and RTL handling around Latin names.
- Update the English meaning in the same change; do not make unsupported promises in either language.

## Ordered implementation backlog

### CTS-01 — Establish accurate positioning and service status (P0)

Files: `app/copy/fa.ts`, `app/copy/en.ts`, `app/copy/types.ts`, `lib/site-metadata.ts`, `app/landing-page.tsx`, `app/layout.tsx` and locale route metadata as needed.

Work: add category and launch-stage wording; align hero, process, comparison and metadata; introduce Mayia in a short supporting explanation; replace blanket competitor claims with concrete service attributes.

Acceptance: a new visitor can identify who the service is for, what is being offered now, what is delivered, who approves it and how to take the next step. No universal turnaround, unlimited scope or unverified integrations remain. Search metadata agrees with visible content.

### CTS-02 — Define and demonstrate the purchased deliverable (P0)

Files: shared landing page and dictionaries; `app/globals.css`; a reusable sample component if useful.

Work: add an explicitly fictional example of a completed assignment. Show requested objective, delivered files, explanation of material changes, required client choices and responsible lawyer approval. Use invented company/person details, never client documents.

Acceptance: the example distinguishes a draft, lawyer-approved deliverable and contract execution; it describes revision/follow-up boundaries without promising terms that have not been established.

### CTS-03 — Reorganize service categories and turnaround (P0)

Files: landing page, dictionaries, types and relevant styles.

Work: use customer needs such as «تأسیس و روابط مؤسسان»، «استخدام و همکاری»، «قراردادهای تجاری» and «جذب سرمایه». Separate launched/pilot services from later expansion. Explain monthly service separately from document complexity.

Acceptance: no contract category is automatically labeled simple; each offered service has scope, deliverable and a method for agreeing fee and turnaround. A 24-hour statement appears only where justified by the operating service.

### CTS-04 — Add credible trust and confidentiality material (P0)

Files: shared pages and dictionaries; `public/privacy/index.html`; a localized policy surface and shared footer links; `pages-site/render.tsx` and build inputs only if new React routes are chosen.

Work: add verified team/firm information, a contact path and a plain-language explanation of document access, Mayia processing, third-party processing, storage, retention and deletion. Localize the cookie statement. Keep actual data-handling facts distinct from intended policies.

Dependencies: actual entity, lawyer profiles/permission to publish, operational privacy facts and contact destination. Prepare page structure and drafts while facts are gathered; do not fabricate them.

Acceptance: Persian users reach Persian trust material; claims match the actual workflow; fictional examples are marked; no license, insurance, security certification or data-location claim is implied without evidence.

### CTS-05 — Improve early-access qualification and offer clarity (P1)

Files: `app/waitlist-dialog.tsx`, dictionaries, `lib/site-metadata.ts`, `public/waitlist-thanks.html`, `public/waitlist-thanks-fa.html`; external Formaloo forms and confirmation templates are separate dependencies.

Work: add concise expectations after registration and consider optional legal-need/urgency fields. Review the country field against the Iran-first strategy. Define eligibility and limits for future free-work offers while honoring existing commitments.

Acceptance: the site, embedded forms, new-tab fallback, confirmation pages and emails agree on the offer and next steps. Test with synthetic data only in an authorized test setup; do not create production registrations as part of routine visual review. New stored fields require matching validation and privacy wording.

### CTS-06 — Complete the lawyer recruitment path (P1)

Files: landing page, header, dictionaries and types.

Work: replace the empty lawyer section with desired expertise, collaboration proposition, review expectations and a genuine contact/application destination.

Acceptance: the section answers who should apply, what work involves and how to act; no dead-end heading or invented recruiting promise remains.

### CTS-07 — Rebuild the investor narrative and canvas (P1)

Files: `app/investors-page.tsx`, `app/business-model-canvas.tsx`, dictionaries/types and styles.

Work: keep the nine-block canvas, with Iran-first segments, explicit Mayia dependency, service quality operations, bounded revenue packages, full delivery costs and separated supplier/referral relationships. Add stage, team, validation evidence, milestone roadmap and investor contact around it. See the accompanying strategy assessment for the business hypotheses.

Acceptance: distinguish facts, hypotheses and future plans. Explain why Call the Saul can grow beyond founder-led delivery; include only verified traction and costs. No international expansion story displaces the Iranian corporate-law ambition.

### CTS-08 — Verify bilingual delivery and update repository documentation (P1)

Files: `README.md`, shared UI and static build configuration as required.

Work: replace stale starter descriptions with project purpose, routes, Mayia's role, the actual Formaloo integration, residual D1 endpoint, static/full-stack deployment modes and local commands. Avoid suggesting the public landing page already invokes Mayia.

Validation: use the current Sites workflow when implementing/building. Run lint, a TypeScript check and both static builds for route/content changes; run the full Sites build when shared runtime behavior changes. Browser-check `/`, `/fa/`, `/investors/`, `/fa/investors/`, policy links and waitlist at desktop/mobile sizes. Check keyboard navigation, modal focus, reduced motion, RTL Latin text, translated metadata and prerendered content. Verify GitHub base-path assets and Cloudflare root paths. Avoid tests that merely assert copy strings.

Acceptance: no broken routes or assets, unsupported translated claims, dead CTAs or new accessibility regressions. Record exact checks and remaining operational dependencies before deployment.

## Sequencing and release boundary

1. Draft CTS-01–03 and trust-page structure; gather missing operating facts in parallel with ordinary implementation.
2. Complete CTS-04–07 once their factual inputs are available; implement compatible English copy at the same time.
3. Complete CTS-08 and review the actual rendered result.
4. Publish only under a deployment instruction. This planning task does not publish or alter live forms.

Open operating decisions (not reasons to delay the planning branch): actual engagement entity and accountable legal lead; initial pilot services; fee/turnaround/revision terms; signed approval mechanism; verified Mayia workflows and data handling; Mayia licensing/cost/support arrangement; existing free-offer obligations; contact destinations; evidence available for investor publication.

## Plan verification

The original planning branch changes documentation only. Verify Markdown links, referenced file paths, UTF-8 Persian and `git diff --check`; application tests/builds are not needed for the planning commit. Implementation validation is recorded separately in the linked report. Keep private Mayia implementation details and client materials out of this public website repository.
