# Call the Saul: positioning implementation

Date: 2026-12-05
Branch: `feature/mayia-law-firm-positioning`
Based on planning commit: `343bee7`
Status: repository implementation; not deployed

## Result

The website now presents a startup building a digital corporate law firm for Iranian businesses, with Mayia underneath and a responsible lawyer reviewing and approving each completed assignment. Persian and English copy distinguish early access, initial service scope, future expansion and the ambition to become Iran's largest corporate law firm.

The implementation preserves the red/black identity, current Formaloo destinations and existing three-free-contract offer. It does not create a legal-service backend or imply that the website invokes Mayia.

## Changes against the plan

| Item | Implemented | Remaining dependency |
| --- | --- | --- |
| CTS-01 Positioning | Bilingual hero, metadata, explicit launch stage, Mayia role; replaced blanket competitor claims with service commitments | Confirm operating stage when launch becomes possible |
| CTS-02 Deliverable | Illustrative NDA handover with document, explanation, client decisions and approval record; distinguishes lawyer approval from contract execution | Actual signed approval mechanism and production handover |
| CTS-03 Services | Initial hiring/contractor and commercial services; founder/investment work and defined monthly capacity marked as planned; scope/fee/timing agreed before work | Lawyer-selected eligibility, pricing, turnaround and revision terms |
| CTS-04 Trust | Honest launch-stage section, pre-intake expectations, localized privacy/storage pages and policy links | Engagement entity, verified lawyers, contact and operational data policies |
| CTS-05 Early access | Clear next steps in both dialog and local confirmation pages; existing promotion preserved; fixed confirmation-font paths for subpath hosting | Formaloo fields and confirmation emails are external; offer eligibility not silently redefined |
| CTS-06 Lawyers | Replaced the empty section with expertise, work expectations and an existing form destination | Dedicated application/contact route; current form remains a shared interest form |
| CTS-07 Investors | Iran-first vision/stage, platform/firm/lawyer responsibilities, all nine canvas blocks, roadmap and evidence-to-prove | Publish team, traction and commercial details only when supported |
| CTS-08 Delivery | Updated README, simplified process to keep all steps readable, responsive and bilingual QA, builds and asset checks | No production deployment or end-to-end form submission in this task |

The user explicitly supplied no public contact email or team/firm identities for now. None were invented or published. The existing general-interest form is used for lawyer and investor interest; it is not represented as a dedicated application system.

## Verification

- TypeScript: `tsc --noEmit` passed.
- ESLint: passed with zero errors and four existing `next/no-img-element` warnings in the shared landing page, investor page and header.
- Full Sites/Vinext build passed. It reports its existing inability to statically classify the four page routes; the API route builds successfully.
- GitHub Pages and Cloudflare Pages static builds passed. Content is prerendered in both languages.
- Output inspection covered eight pages per target, with 153 local asset/link/anchor references per target. Root hosting and the GitHub `/call-the-saul/` base path resolved without missing local references.
- Browser QA covered English and Persian home/investor pages at desktop and 390px mobile widths, plus localized policy pages. The new Persian policy initially exposed an offscreen skip-link overflow; it was corrected and verified at both widths.
- English and Persian embedded Formaloo forms loaded. Open/close, Escape and focus return were verified without submitting a registration. New-tab fallback destinations remain the existing forms.
- Persian canvas expansion, walkthrough start/pause/next/end and switching to the English investor page worked.
- Reduced-motion source paths were inspected: the existing film uses media-query source selection and poster fallback; the new service cards do not animate, and process text no longer depends on the scroll-pinned carousel. OS reduced-motion emulation was not performed.
- `git diff --check` passed. Dependency manifests and lockfile, hosting identity and live form configuration were not changed.

Local screenshots and route-check output are in ignored `outputs/positioning-qa/`. They are review artifacts, not published assets. Browser checks use a local static build; they do not prove production routing, physical-device behavior or completion emails. No real registration, email, deployment or remote push was performed.

## Release follow-up

Before a public release, review the final business wording and coordinate the external Formaloo confirmation templates with the website's new next-step text. The existing decorative film depicts an illustrative Slack-style workflow and has not been replaced; it should not be used as evidence of available integrations. Before accepting legal documents, establish and disclose actual service responsibility, review/sign-off and data handling. Those operational decisions are outside a website copy change.
