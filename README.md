# Call the Saul

The marketing website of Call the Saul, the AI legal back office for in-house teams. Call the Saul runs the routine legal work of in-house legal teams (intake and register, drafting from the client's templates, first review against the client's playbook, approval routing) in Outlook, Teams and Word. The client's own lawyers approve and sign. One yearly fee, set as a share of the routine legal spend taken over. Belgium first, in English, Dutch and French.

This repository is the public website only. It does not run the product, process legal documents or hold client data. It runs on [vinext](https://github.com/cloudflare/vinext), with shared React pages and static deployment targets.

## Pages and content

Every page exists in three languages: English at the root, Dutch under `/nl/`, French under `/fr/`.

| Route | Purpose |
| --- | --- |
| `/` | Front/back office split, the four steps with example panels, scope, comparison, data, pricing in short, FAQ |
| `/pricing/` | How the yearly fee is set, what it includes, terms, the pilot for smaller teams. No amounts on purpose |
| `/security/` | Hosting choice, EU-only AI processing, approval, ownership, continuity clause, procurement |
| `/investors/` | Mission, vision, problem, model, where we are, founders, the round |
| `/privacy/` | The booking form, the form provider, retention and rights, browser storage |
| `/book-call-thanks*.html` | Formaloo return pages (EN, NL, FR); not indexed |

- `app/copy/en.ts`, `nl.ts` and `fr.ts` hold every visible string, checked against `app/copy/types.ts`, so a missing translation is a type error. The Dutch and French copy needs a native reviewer before it is treated as final.
- `app/page-frame.tsx` is what every page shares (header, booking dialog, footer, cookie banner). `app/landing-page.tsx`, `pricing-page.tsx`, `security-page.tsx`, `investors-page.tsx` and `privacy-page.tsx` are the pages.
- `lib/i18n.ts` lists the languages; `lib/routes.ts` the pages and their paths; `lib/site-metadata.ts` the site identity and the booking form links.
- `pages-site/` and `scripts/build-pages.mjs` pre-render and hydrate every page for static hosting: one HTML template per language and page, one entry script (`pages-site/main.tsx`) that reads the page from `<body data-page>`. Static HTML contains the main content before JavaScript runs.
- `pages-site/locale-redirect.ts`: on a first visit to an English page, a browser whose first language is Dutch or French goes to that language, unless the visitor picked a language in the menu.

## Booking a call

Every "Book a call" button opens the language's Formaloo form in a dialog (`app/booking-dialog.tsx`), with a direct-link fallback. The forms live in the Formaloo workspace and collect name, work email, company, role, yearly legal budget (as a range) and an optional message:

| Language | Form |
| --- | --- |
| English | https://callthesaul.formaloo.me/8az4kl |
| Dutch | https://callthesaul.formaloo.me/stwnst |
| French | https://callthesaul.formaloo.me/upub15 |

After a submission Formaloo sends the form frame to `public/book-call-thanks*.html` on callthesaul.com, whose Close button asks the dialog to close (messages from the site's own origin only). Field labels, notifications and the thank-you redirect are set in Formaloo, not in this checkout.

Never name clients, prospects or partner firms on the site, and do not publish prices, credentials, customer counts or security certifications that have not been confirmed. The example panels on the home page are illustrative and say so.

The legacy `POST /api/interest` route and the D1 `inquiries` table remain in the full-stack build. The public booking flow does not use them. Static hosting does not provide API routes or D1 persistence.

## Local development and checks

Use Node.js 24 and a compatible npm version (minimum Node requirement below). Install the lockfile with `npm run install:ci`, then run `npm run dev`. The commands below validate the shared source and deployment formats:

```sh
npm run lint
npx tsc --noEmit
npm run build
npm run build:github
npm run build:cloudflare
```

The full build can clear `dist/`; run the static builds afterwards when comparing outputs. Preview `dist/cloudflare` through a local static server for root-path QA. Mount `dist/github` under `/call-the-saul/` when testing its default base path. Check all three languages, mobile and desktop, the privacy page, the booking dialog (open, close, focus) and language switching. Do not submit production bookings as part of routine QA.

## Static landing page deployments

These builds serve every page in English, Dutch and French, the privacy page and the embedded Formaloo booking form. They share the same page source as the Sites build. Building a branch does not publish it.

- **GitHub Pages:** The `Deploy GitHub Pages` workflow publishes `dist/github` from `main`. Set the Pages publishing source to **GitHub Actions**. To build locally, run `npm ci` and `npm run build:github`. The project path defaults to `/call-the-saul`. Set `PAGES_BASE_PATH` to an empty string for a root site.
- **Cloudflare Pages:** Connect this repository in **Workers & Pages → Create → Pages → Connect to Git**. Select `main` as the production branch, **None** as the framework preset, `npm run build:cloudflare` as the build command, and `dist/cloudflare` as the output directory. Use Node.js 24. For a Direct Upload project, run `npm ci`, `npm run build:cloudflare`, and `npx wrangler pages deploy dist/cloudflare --project-name <project-name> --branch main` after signing into Wrangler.

## Prerequisites

- Node.js `>=22.13.0`
- Portable: Windows, macOS, or Linux; no Bash required
- Managed Linux: managed Linux runtime with Bash, `flock`, `curl`, `sha256sum`, and GNU `timeout`
- Git and `tar` (including Windows `tar.exe`) are required for publishing; portable publication does not require Bash

## Sites Lifecycle

The Sites initializer copies the shared starter and selects managed-linux only when `SITES_MANAGED_LINUX_CONTAINER=1`; otherwise it selects portable. It saves the selection only in ignored `.sites-runtime/execution-profile.json`. Both profiles copy/configure first, then use the plugin's separate `install-dependencies.mjs` step to measure installation independently. Edit source under `app/` and follow the Sites skill for installation, preview, builds, and publishing.

Run `node <plugin-root>/scripts/configure-execution-profile.mjs` only when the profile is unknown for the current checkout and environment. Profile changes do not alter tracked source or require reinstalling otherwise-valid dependencies; restart an existing preview to use the new selection. Do not commit or upload `.sites-runtime/`.

This project does not use `wrangler.jsonc`.

Publish archives outside the source checkout or under its ignored `outputs/` directory. Local `.env*`, `.dev.vars*`, TypeScript build state, and tool runtime directories are ignored; keep the hosting manifest, migrations, and authored scripts in source control.

`install:ci` runs `npm ci` once against the shared lockfile, disables parent-workspace discovery, and includes required dev/optional dependencies despite production/omit settings. Sharp defaults to prebuilt binaries unless explicitly configured otherwise. Do not overlap installers.

- **Portable:** Preserve host HOME, npm cache, registry, proxy, temporary paths, retry/concurrency settings, and lifecycle-script policy. Use `--prefer-offline --no-audit --no-fund`.
- **Managed Linux:** Use the existing project-local HOME/cache/tmp setup and Linux install lock, tarball preflight, and timeout. Restore the image-seeded npm cache only when its lockfile hash matches; retain network fallback. Builds keep their existing timeout. These helpers are not invoked by the portable profile.

`scripts/sites-env.mjs` preserves the caller's HOME, npm cache, proxy, XDG, and temporary-directory configuration while defaulting Wrangler and Miniflare state to the checkout. If npm reports an unwritable cache, select a writable path with `npm_config_cache` for that install. The `dev` and `start` scripts also keep Wrangler logs inside the checkout. Generated `.sites-runtime/` and `.wrangler/` directories are disposable and ignored by Git.

On portable, `npm run dev` uses `vinext dev` with HMR, starting at port 5173. Vinext records the running server in ignored `.vinext/` state, rejects an ordinary duplicate launch, and recovers stale state after a stopped process; exactly simultaneous starts can race. Pass `--port <port>` or `--hostname <host>` after `npm run dev --` when needed; keep portable previews on loopback.

For managed Linux browser QA, follow the Sites skill's managed preview reference. The daemon runs the project's Vite dev script with `--host 0.0.0.0 --port 4173 --strictPort`; use the CLI's returned URL. The ignored local profile survives the daemon's cleared environment.

The portable profile simulates ChatGPT sign-in only for loopback development requests. Visit `/signin-with-chatgpt?return_to=/` to sign in as `local_seedy` (`seedy@sites.test`, display name `Seedy`) and `/signout-with-chatgpt?return_to=/` to sign out. The development cookie preserves that identity across server restarts. Mock auth is disabled in the managed-linux profile and is not included in production builds; hosted authentication remains dispatch-owned.

The Worker uses `vinext/server/fetch-handler`, including Vinext's config-aware image handling. After building, `npm start` runs that Worker locally through Wrangler on `127.0.0.1`, sharing `.wrangler/state` with dev preview and local D1 migrations; it does not deploy the site or simulate sign-in. Use the URL printed by the server. Pass `npm start -- --port <port>` to select a different built-preview port.

Local previews use Miniflare's placeholder `Request.cf` metadata without a network lookup. Set `CLOUDFLARE_CF_FETCH_ENABLED=true` to opt into fetching preview metadata; this setting does not change hosted request metadata.

Local tool usage metrics are disabled by default. Set `WRANGLER_SEND_METRICS=true` to opt in.

## Included Shape

- edit site code under `app/`
- `app/chatgpt-auth.ts` provides optional dispatch-owned ChatGPT sign-in helpers
- `.openai/hosting.json` declares optional Sites D1 and R2 bindings
- `vite.config.ts` simulates declared bindings for local development
- `worker/index.ts` is the production Worker entrypoint and preserves request-scoped connector bindings
- `scripts/vite/` contains the maintained Vite integrations and the vendored Sites plugin license
- `scripts/connector-preview/` contains the local connector preview Worker and session helpers
- the remaining `scripts/` files select execution profiles and run installation, development, and builds; the plugin's helpers orchestrate the Sites lifecycle
- `dist/` contains generated deployment output; `.vinext/`, `.wrangler/`, and `.sites-runtime/` contain ignored local tool state
- `db/index.ts` reads the D1 binding from the Cloudflare Worker environment
- `db/schema.ts` defines the legacy `inquiries` table; the public form uses Formaloo
- `@cloudflare/workers-types` provides Worker types; `cloudflare-env.d.ts` declares optional `DB`/`BUCKET` bindings—update these declarations if binding names change
- `examples/d1/` contains an optional D1 example surface
- `drizzle.config.ts` supports local migration generation when needed

## Workspace Auth Headers

Signed-in visitors receive both `oai-authenticated-user-id` and `oai-authenticated-user-email`. Private Sites require every visitor to sign in; public Sites may also have anonymous visitors, for whom neither header is present.

The user ID is stable for the same user on the same Site and different across Sites. Use it as the durable user key; use email and name for display or contact purposes.

SIWC-authenticated workspace sites may also receive `oai-authenticated-user-full-name` when the user's SIWC profile has a non-empty `name` claim. The full-name value is percent-encoded UTF-8 and is accompanied by `oai-authenticated-user-full-name-encoding: percent-encoded-utf-8`.

Treat the full name as optional and fall back to email when it is absent:

```tsx
import { headers } from "next/headers";

export default async function Home() {
  const requestHeaders = await headers();
  const userId = requestHeaders.get("oai-authenticated-user-id");
  const email = requestHeaders.get("oai-authenticated-user-email");
  const encodedFullName = requestHeaders.get("oai-authenticated-user-full-name");
  const fullName =
    encodedFullName &&
    requestHeaders.get("oai-authenticated-user-full-name-encoding") ===
      "percent-encoded-utf-8"
      ? decodeURIComponent(encodedFullName)
      : null;

  const displayName = fullName ?? email;
  // ...
}
```

## Optional Dispatch-Owned ChatGPT Sign-In

Import the ready-to-use helpers from `app/chatgpt-auth.ts` when the site needs optional or required ChatGPT sign-in:

- Use `getChatGPTUser()` for optional signed-in UI.
- Use the returned `userId` as the stable user key for user-owned records; do not use email as a durable identifier.
- Use `requireChatGPTUser(returnTo)` for server-rendered pages that should send anonymous visitors through Sign in with ChatGPT.
- In a Server Component, start sign-in with `<a href={chatGPTSignInPath(returnTo)} target="_top">`. The auth helper module is server-only; do not import it into a Client Component.
- Do not use `fetch`, XHR, a client-side router, or a framework link that can prefetch the sign-in route. SIWC must start as a top-level navigation.
- Never request the AuthAPI authorization endpoint directly. The dispatch-owned `/signin-with-chatgpt` route must start the SIWC flow.
- Use `chatGPTSignOutPath(returnTo)` for browser sign-out links or actions.
- Pass a same-origin relative `returnTo` path for the destination after sign-in or sign-out. The helper validates and safely encodes it.
- Mark protected pages with `export const dynamic = "force-dynamic"` because they depend on per-request identity headers.

Dispatch owns `/signin-with-chatgpt`, `/signout-with-chatgpt`, `/callback`, the OAuth cookies, and identity header injection. Do not implement app routes for those reserved paths. Routes that do not import and call the helper remain anonymous-compatible.

SIWC establishes identity only; it does not prove workspace membership. Use the Sites hosting platform's access policy controls for workspace-wide restrictions, or enforce explicit server-side membership or allowlist checks.

Use SIWC for account pages, user-specific dashboards, saved records, and write actions tied to the current ChatGPT user. Leave public content anonymous.

## Local D1 migrations

For a D1-backed local preview, generate SQL with `npm run db:generate`. Build once through the Sites skill's build entrypoint (or `npm run build` for standalone use) to generate `dist/server/wrangler.json`, rebuilding if bindings change. From the project root, apply each pending migration in order:

```sh
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_example.sql
```

Replace the filename with the pending migration and `DB` with your D1 binding name if different. Use `.wrangler/state`, not `.wrangler/state/v3`; Wrangler adds the versioned directories. Do not replay migrations already applied locally. This updates only the preview database; publishing applies production migrations separately.

## Diagnostic Commands

- `npm run install:ci`: perform the one locked dependency install
- `npm run dev`: start the Vite/Vinext development server
- `npm run build`: build the deployable Sites artifact
- `npm run start`: preview the built Worker locally with D1/R2 support
- `npm run db:generate`: generate Drizzle migrations after schema changes

When using the Sites plugin, follow its skill instructions for installation, builds, and publishing. These npm commands remain available for standalone use.

The portable build runs Vinext directly without a host `timeout` command. The managed-linux build uses `scripts/build-verified.sh` and its existing `SITES_BUILD_TIMEOUT` setting.

## Learn More

- [vinext Documentation](https://github.com/cloudflare/vinext)
- [Drizzle D1 Guide](https://orm.drizzle.team/docs/get-started/d1-new)
