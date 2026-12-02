'use client';

import Image from 'next/image';
import Link from 'next/link';
import { COPY, LANG_OPTIONS, useSuperPixelLanguage, type Language } from './i18n';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export default function HomeClient() {
  const [language, setLanguage] = useSuperPixelLanguage();
  const t = COPY[language];

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <div className="nav-shell">
          <Link className="brand" href="/" aria-label="Celvion SuperPixel home">
            <Image src={`${basePath}/assets/app-icon.png`} alt="" width={40} height={40} priority />
            <span>
              Celvion <b>SuperPixel</b>
            </span>
          </Link>
          <nav className="nav-links" aria-label="Primary navigation">
            <a href="#features">{t.navFeatures}</a>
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
      <main id="main">
        <section className="hero shell">
          <div className="hero-copy">
            <p className="eyebrow">{t.eyebrow}</p>
            <h1>
              {t.title.split('\n').map((line, index) => (
                <span key={line} className={index ? 'gradient-text' : ''}>
                  {line}
                </span>
              ))}
            </h1>
            <p className="lede">{t.lede}</p>
            <div className="button-row">
              <span className="button primary">{t.soon}</span>
              <Link className="button secondary" href="/support">
                {t.support} <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <p className="availability">{t.note}</p>
          </div>
          <div className="phone-stage" aria-label="Celvion SuperPixel camera interface preview">
            <div className="glow glow-cyan" />
            <div className="glow glow-magenta" />
            <div className="phone-frame">
              <Image
                src={`${basePath}/assets/camera-preview.png`}
                alt="Celvion SuperPixel camera interface showing multi-frame RAW capture"
                width={852}
                height={1844}
                priority
              />
            </div>
            <div className="capture-chip chip-one">
              <strong>10–12</strong>
              <span>{t.chipOne}</span>
            </div>
            <div className="capture-chip chip-two">
              <strong>RAW</strong>
              <span>{t.chipTwo}</span>
            </div>
          </div>
        </section>
        <section className="feature-section" id="features">
          <div className="shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow">{t.workflowEyebrow}</p>
                <h2>{t.workflowTitle}</h2>
              </div>
              <p>{t.workflowBody}</p>
            </div>
            <div className="feature-grid">
              {t.features.map(([number, title, body]) => (
                <article className="feature-card" key={number}>
                  <span>{number}</span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="reach-section shell">
          <div className="reach-visual" aria-hidden="true">
            <div className="lens-ring ring-one">
              <span>1×</span>
            </div>
            <div className="lens-ring ring-two">
              <span>2×</span>
            </div>
            <div className="lens-ring ring-four">
              <span>4×</span>
            </div>
            <div className="detail-grid" />
          </div>
          <div className="reach-copy">
            <p className="eyebrow">{t.reachEyebrow}</p>
            <h2>
              {t.reachTitle.split('\n').map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h2>
            <p>{t.reachBody}</p>
          </div>
        </section>
        <section className="format-section shell">
          <div className="format-control" aria-hidden="true">
            <span className="active">RAW</span>
            <span>JPG</span>
          </div>
          <div>
            <h2>{t.rawTitle}</h2>
            <p>{t.rawBody}</p>
          </div>
        </section>
        <section className="privacy-section">
          <div className="shell privacy-panel">
            <div>
              <p className="eyebrow">{t.privacyEyebrow}</p>
              <h2>{t.privacyTitle}</h2>
              <p>{t.privacyBody}</p>
              <Link className="inline-link" href="/privacy">
                {t.privacyLink} <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="privacy-orbit" aria-hidden="true">
              <Image src={`${basePath}/assets/app-icon.png`} alt="" width={132} height={132} />
              <span className="orbit orbit-one" />
              <span className="orbit orbit-two" />
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="shell footer-grid">
          <div className="footer-brand">
            <Image src={`${basePath}/assets/app-icon.png`} alt="" width={34} height={34} />
            <span>Celvion SuperPixel</span>
          </div>
          <p>© 2026 Xinyu Guo. {t.footer}</p>
          <nav aria-label="Footer navigation">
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
