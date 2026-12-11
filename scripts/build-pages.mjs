import { readdir, readFile, writeFile } from "node:fs/promises";
import { dirname, relative, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import react from "@vitejs/plugin-react";
import { build } from "vite";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const root = resolve(repoRoot, "pages-site");
const publicDir = resolve(repoRoot, "public");
const target = process.argv[2];

if (target !== "github" && target !== "cloudflare") {
  throw new Error("Choose a Pages build target: github or cloudflare.");
}

const prefix = target === "github" ? (process.env.PAGES_BASE_PATH ?? "/call-the-saul") : "";
if (!/^(?:\/[a-zA-Z0-9._-]+)*\/?$/.test(prefix) || prefix.startsWith("//") || prefix.split("/").some(part => part === "." || part === "..")) {
  throw new Error("PAGES_BASE_PATH must be a site path, such as /call-the-saul.");
}

const base = `${prefix.replace(/\/$/, "")}/`;
const outDir = resolve(repoRoot, "dist", target);
const renderDir = resolve(repoRoot, "dist", "pages-render", target);
const config = () => ({ configFile: false, root, publicDir, base, plugins: [react()] });

// Every page template under pages-site/ (one per language and page, see pages-site/pages.ts),
// keyed by its folder: "index" for the English home page, "nl/pricing" and so on.
const templates = (await readdir(root, { recursive: true })).filter((file) => file.endsWith("index.html"));
const input = Object.fromEntries(templates.map((file) => {
  const folder = relative(root, dirname(resolve(root, file))).replaceAll("\\", "/");
  return [folder || "index", resolve(root, file)];
}));

await build({
  ...config(),
  build: {
    outDir,
    emptyOutDir: true,
    rollupOptions: {
      // English at the root, Dutch under nl/, French under fr/ (each HTML file sets its <html lang>)
      input,
    },
  },
});
await build({
  ...config(),
  build: { ssr: resolve(root, "render.tsx"), outDir: renderDir, emptyOutDir: true, copyPublicDir: false },
});

// Fill each page's template with its pre-rendered head and HTML.
const { renderPage, pageNames } = await import(pathToFileURL(resolve(renderDir, "render.js")).href);
for (const name of pageNames) {
  const { head, content } = renderPage(name);
  const pagePath = resolve(outDir, name === "index" ? "index.html" : `${name}/index.html`);
  const template = await readFile(pagePath, "utf8");
  if (!template.includes("<!--site-head-->") || !template.includes("<!--site-content-->")) {
    throw new Error(`Pages HTML template for "${name}" is missing the pre-render placeholders.`);
  }
  await writeFile(pagePath, template
    .replace("<!--site-head-->", () => head)
    .replace("<!--site-content-->", () => content));
}

if (target === "github") await writeFile(resolve(outDir, ".nojekyll"), "");
