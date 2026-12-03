'use client';

import Image from 'next/image';
import Link from 'next/link';
import { COPY, LANG_OPTIONS, useSuperPixelLanguage, type Language } from './i18n';

export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  links?: { label: string; href: string }[];
};

export type LegalContent = {
  kicker: string;
  title: string;
  lede: string;
  effective?: string;
  summary?: string;
  sections: LegalSection[];
  ctaLabel?: string;
};

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
const withBasePath = (href: string) => (href.startsWith('/') ? `${basePath}${href}` : href);

export default function LegalPage({
  en,
  zh,
  email,
  licenseText,
}: {
  en: LegalContent;
  zh: LegalContent;
  email?: string;
  licenseText?: { title: string; text: string };
}) {
  const [language, setLanguage] = useSuperPixelLanguage();
  const t = COPY[language];
  const content = language === 'zh' ? zh : en;

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="nav-shell">
          <Link className="brand" href="/">
            <Image src={`${basePath}/assets/app-icon.png`} alt="" width={40} height={40} priority />
            <span>
              Celvion <b>SuperPixel</b>
            </span>
          </Link>
          <nav className="nav-links" aria-label="Primary navigation">
            <Link href="/">{t.navOverview}</Link>
            <Link href="/support">{t.navSupport}</Link>
            <Link href="/privacy">{t.navPrivacy}</Link>
            <select
              className="language-select"
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              aria-label="Language"
            >
              {LANG_OPTIONS.map((opt) => (
                <option key={opt.code} value={opt.code}>
                  {opt.label}
                </option>
              ))}
            </select>
          </nav>
        </div>
      </header>
      <main id="main" className="legal-main">
        <section className="legal-hero shell">
          <h1>{content.title}</h1>
          <p className="legal-lede">{content.lede}</p>
          {content.effective && <p className="effective">{content.effective}</p>}
          {t.docNotice && <p className="lang-notice">{t.docNotice}</p>}
        </section>
        <div className="legal-layout shell">
          <article className="legal-article">
            {content.summary && (
              <div className="commitment">
                <span>{t.coreStatement}</span>
                <p>{content.summary}</p>
              </div>
            )}
            {content.sections.map((section, index) => (
              <section key={`${index}-${section.heading}`} id={`section-${index + 1}`}>
                <h2>{section.heading}</h2>
                {section.paragraphs?.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.bullets && (
                  <ul>
                    {section.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
                {section.links && (
                  <div className="legal-links">
                    {section.links.map((link) => (
                      <a
                        key={link.href}
                        href={withBasePath(link.href)}
                        target={link.href.startsWith('http') ? '_blank' : undefined}
                        rel={link.href.startsWith('http') ? 'noreferrer' : undefined}
                      >
                        <span>{link.label}</span>
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <path d="M7 17L17 7M7 7h10v10" />
                        </svg>
                      </a>
                    ))}
                  </div>
                )}
              </section>
            ))}
            {licenseText && (
              <section className="license-text">
                <h2>{licenseText.title}</h2>
                <pre>{licenseText.text}</pre>
              </section>
            )}
            {email && (
              <div className="support-cta">
                <p>{t.stillNeedHelp}</p>
                <a className="button primary" href={`mailto:${email}`}>
                  {content.ctaLabel ?? t.emailSupport}
                </a>
                <code>{email}</code>
              </div>
            )}
          </article>
          <aside className="legal-aside">
            <p>{t.onThisPage}</p>
            <nav>
              {content.sections.map((section, index) => (
                <a key={section.heading} href={`#section-${index + 1}`}>
                  {section.heading}
                </a>
              ))}
            </nav>
          </aside>
        </div>
      </main>
      <footer className="site-footer">
        <div className="shell footer-grid">
          <div className="footer-brand">
            <Image src={`${basePath}/assets/app-icon.png`} alt="" width={34} height={34} />
            <span>Celvion SuperPixel</span>
          </div>
          <p>© 2026 Xinyu Guo. {t.footer}</p>
          <nav>
            <Link href="/support">{t.navSupport}</Link>
            <Link href="/privacy">{t.navPrivacy}</Link>
            <Link href="/terms">{t.navTerms}</Link>
            <Link href="/licenses">{t.navLicenses}</Link>
          </nav>
        </div>
      </footer>
    </>
  );
}
