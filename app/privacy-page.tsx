import { copyFor } from "./copy";
import PageFrame from "./page-frame";
import type { Locale } from "../lib/i18n";

/* Privacy and cookies: the booking form, the form provider, retention and rights, and the
   browser storage table. The button reopens the cookie banner (see cookie-banner.tsx). */
export default function PrivacyPage({ basePath = "", locale = "en" }: { basePath?: string; locale?: Locale }) {
  const t = copyFor(locale).privacy;
  return (
    <PageFrame basePath={basePath} locale={locale} kind="privacy" mainClassName="subpage">
      <div className="shell prose">
        <header className="subpage-intro">
          <h1>{t.title}</h1>
          <p>{t.intro}</p>
        </header>
        {t.sections.map(({ title, paragraphs }) => (
          <section key={title} className="prose-section">
            <h2>{title}</h2>
            {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </section>
        ))}
        <section className="prose-section" id="cookies" aria-labelledby="cookies-title">
          <h2 id="cookies-title">{t.storageTitle}</h2>
          <div className="table-wrap">
            <table className="storage-table">
              <caption>{t.storageCaption}</caption>
              <thead>
                <tr><th scope="col">{t.storageHead.name}</th><th scope="col">{t.storageHead.purpose}</th><th scope="col">{t.storageHead.duration}</th></tr>
              </thead>
              <tbody>
                {t.storage.map(({ name, purpose, duration }) => (
                  <tr key={name}><td><code>{name}</code></td><td>{purpose}</td><td>{duration}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>{t.storageNote}</p>
          <a className="button button-primary" href="#cookies" data-cookie-settings>{t.changeChoice}</a>
        </section>
        <p className="prose-effective">{t.effective}</p>
      </div>
    </PageFrame>
  );
}
