"use client";

import { AirIcon, ShieldIcon } from "../page";
import homeStyles from "../page.module.css";
import termsStyles from "../terms/terms.module.css";

export default function PrivacyPage() {
  return (
    <main className={homeStyles.page}>
      <header className={homeStyles.header}>
        <div className={homeStyles.headerInner}>
          <a className={homeStyles.brand} href="/" aria-label="CleanCityAir home">
            <span className={homeStyles.logoMark}>
              <AirIcon />
            </span>
            <span>CleanCityAir</span>
          </a>

          <nav className={homeStyles.nav} aria-label="Primary navigation">
            <a href="/#zones">Zones</a>
            <a href="/#highlights">Highlights</a>
            <a href="/#coverage">Coverage</a>
          </nav>

          <a className={homeStyles.headerCta} href="/#zones">
            Get Started
          </a>
        </div>
      </header>

      <section className={termsStyles.termsWrapper}>
        <article className={termsStyles.termsCard}>
          <header className={termsStyles.termsHeader}>
            <h1 className={termsStyles.termsTitle}>Privacy Notice</h1>
            <div className={termsStyles.termsMeta}>Last updated: April 2026</div>
          </header>

          <div className={termsStyles.termsSection}>
            <h2 className={termsStyles.termsSectionHeading}>1. What we collect</h2>
            <p className={termsStyles.termsText}>
              When you use the CleanCityAir checker we may handle:
            </p>
            <ul className={termsStyles.termsText} style={{ paddingLeft: "20px", marginBottom: "18px" }}>
              <li style={{ marginBottom: "8px" }}>Number plates (queried live, never retained)</li>
              <li style={{ marginBottom: "8px" }}>Anonymous usage statistics</li>
              <li style={{ marginBottom: "8px" }}>Technical details (IP, browser, device)</li>
            </ul>
          </div>

          <div className={termsStyles.termsSection}>
            <h2 className={termsStyles.termsSectionHeading}>2. Why we use it</h2>
            <p className={termsStyles.termsText}>
              The information powers:
            </p>
            <ul className={termsStyles.termsText} style={{ paddingLeft: "20px", marginBottom: "18px" }}>
              <li style={{ marginBottom: "8px" }}>Running the vehicle compliance check</li>
              <li style={{ marginBottom: "8px" }}>Improving the platform over time</li>
              <li style={{ marginBottom: "8px" }}>Reviewing usage patterns to refine the experience</li>
              <li style={{ marginBottom: "8px" }}>Keeping the service safe and reliable</li>
            </ul>
          </div>

          <div className={termsStyles.termsSection}>
            <h2 className={termsStyles.termsSectionHeading}>3. Keeping it safe</h2>
            <p className={termsStyles.termsText}>
              We apply suitable technical and organisational measures to protect your personal data from unauthorised access, modification, disclosure or destruction. Number plates are processed live and never stored on our servers.
            </p>
          </div>

          <div className={termsStyles.termsSection}>
            <h2 className={termsStyles.termsSectionHeading}>4. Third-party services</h2>
            <p className={termsStyles.termsText}>
              The platform calls third-party APIs to gather vehicle information. Those providers maintain their own privacy notices, which we encourage you to read. We don&apos;t share your personal data with third parties beyond what&apos;s needed to deliver the service.
            </p>
          </div>

          <div className={termsStyles.termsSection}>
            <h2 className={termsStyles.termsSectionHeading}>5. Cookies &amp; tracking</h2>
            <p className={termsStyles.termsText}>
              We use cookies and similar tools to improve your experience and gauge how the site is used. You can adjust cookie preferences in your browser. Switching them off may impact some features.
            </p>
          </div>

          <div className={termsStyles.termsSection}>
            <h2 className={termsStyles.termsSectionHeading}>6. Your rights</h2>
            <p className={termsStyles.termsText}>
              Under UK data protection law you may:
            </p>
            <ul className={termsStyles.termsText} style={{ paddingLeft: "20px", marginBottom: "18px" }}>
              <li style={{ marginBottom: "8px" }}>Access the personal data we hold about you</li>
              <li style={{ marginBottom: "8px" }}>Request that incorrect details are corrected</li>
              <li style={{ marginBottom: "8px" }}>Ask us to delete your data</li>
              <li style={{ marginBottom: "8px" }}>Object to certain processing</li>
              <li style={{ marginBottom: "8px" }}>Request a portable copy of your data</li>
            </ul>
          </div>

          <div className={termsStyles.termsSection}>
            <h2 className={termsStyles.termsSectionHeading}>7. Changes to this notice</h2>
            <p className={termsStyles.termsText}>
              We may revise this privacy notice from time to time. Updates will appear on this page — please check back to see the latest version.
            </p>
          </div>

          <div className={termsStyles.termsSection}>
            <h2 className={termsStyles.termsSectionHeading}>8. Contact</h2>
            <p className={termsStyles.termsText}>
              For any questions about this notice or how we handle your data, please get in touch through our website.
            </p>
          </div>
        </article>
      </section>

      <footer className={homeStyles.footer}>
        <div className={homeStyles.footerInner}>
          <div className={homeStyles.footerGrid}>
            <div className={homeStyles.footerCol}>
              <a className={homeStyles.footerBrand} href="#" aria-label="CleanCityAir home">
                <span className={homeStyles.logoMark}>
                  <AirIcon />
                </span>
                <span>CleanCityAir</span>
              </a>
              <p className={homeStyles.footerBrandDesc}>
                Simplifying clean air payments for drivers across the UK. Fast checkouts, automatic compliance matching, and secure checkout processing.
              </p>
              <div className={homeStyles.footerDisclaimer}>
                Disclaimer: CleanCityAir is an independent portal facilitating daily fee payments. We are not affiliated with local city councils or any government agencies.
              </div>
            </div>

            <div className={homeStyles.footerCol}>
              <h4 className={homeStyles.footerColTitle}>Navigation</h4>
              <ul className={homeStyles.footerList}>
                <li><a href="/#zones">UK Zones</a></li>
                <li><a href="/#highlights">Highlights</a></li>
                <li><a href="/#journey">Payment Process</a></li>
                <li><a href="/#why-us">Benefits</a></li>
              </ul>
            </div>

            <div className={homeStyles.footerCol}>
              <h4 className={homeStyles.footerColTitle}>Official Resources</h4>
              <ul className={homeStyles.footerList}>
                <li>
                  <a href="https://www.gov.uk/clean-air-zones" target="_blank" rel="noopener noreferrer">
                    GOV.UK Clean Air Zones
                  </a>
                </li>
                <li>
                  <a href="https://contact.dvla.gov.uk/" target="_blank" rel="noopener noreferrer">
                    DVLA Assistance
                  </a>
                </li>
                <li>
                  <a href="https://www.gov.uk/guidance/driving-in-a-clean-air-zone" target="_blank" rel="noopener noreferrer">
                    Compliance Guidance
                  </a>
                </li>
              </ul>
            </div>

            <div className={homeStyles.footerCol}>
              <h4 className={homeStyles.footerColTitle}>Support & Policies</h4>
              <ul className={homeStyles.footerList}>
                <li><a href="/#why-us">Help & FAQs</a></li>
                <li><a href="/terms">Terms & Conditions</a></li>
                <li><a href="/privacy">Privacy Policy</a></li>
                <li><a href="#">Cookie Policy</a></li>
              </ul>
            </div>
          </div>

          <div className={homeStyles.footerDivider} />

          <div className={homeStyles.footerBottom}>
            <p className={homeStyles.footerCopyright}>
              © {new Date().getFullYear()} CleanCityAir. All rights reserved.
            </p>
            <div className={homeStyles.secureBadge}>
              <ShieldIcon />
              <span>100% Secure Checkout</span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
