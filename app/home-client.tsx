'use client';

import Image from 'next/image';
import Link from 'next/link';
import { COPY, LANG_OPTIONS, useSuperPixelLanguage, type Language } from './i18n';

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export default function HomeClient() {
  const [language, setLanguage] = useSuperPixelLanguage();
  const t = COPY[language];
  const arrowRight = (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
  const arrowUpRight = (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 17L17 7M7 7h10v10" />
    </svg>
  );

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
            <h1>
              {t.title.split('\n').map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h1>
            <p className="lede">{t.lede}</p>
            <div className="button-row">
              <span className="button primary">{t.soon}</span>
              <Link className="button secondary" href="/support">
                <span>{t.support}</span>
                {arrowUpRight}
              </Link>
            </div>
            <p className="availability">{t.note}</p>
          </div>
          <div className="preview-stage" aria-label="Celvion SuperPixel camera interface preview">
            <div className="device-shot">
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
                <h2>{t.workflowTitle}</h2>
              </div>
              <p>{t.workflowBody}</p>
            </div>
            <ol className="feature-grid">
              {t.features.map(([number, title, body]) => (
                <li className="feature-card" key={number}>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section className="reach-section shell">
          <div className="reach-visual" aria-hidden="true">
            <div className="reach-ring ring-one">
              <span>1×</span>
            </div>
            <div className="reach-ring ring-two">
              <span>2×</span>
            </div>
            <div className="reach-ring ring-four">
              <span>4×</span>
            </div>
          </div>
          <div className="reach-copy">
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
              <h2>{t.privacyTitle}</h2>
              <p>{t.privacyBody}</p>
              <Link className="inline-link" href="/privacy">
                <span>{t.privacyLink}</span>
                {arrowRight}
              </Link>
            </div>
            <div className="privacy-orbit" aria-hidden="true">
              <Image src={`${basePath}/assets/app-icon.png`} alt="" width={128} height={128} />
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
