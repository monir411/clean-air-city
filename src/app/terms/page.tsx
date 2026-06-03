"use client";

import { AirIcon, ShieldIcon } from "../page";
import homeStyles from "../page.module.css";
import termsStyles from "./terms.module.css";

export default function TermsPage() {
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
            <h1 className={termsStyles.termsTitle}>Terms of Service</h1>
            <div className={termsStyles.termsMeta}>Last updated: April 2026</div>
          </header>

          <div className={termsStyles.termsSection}>
            <p className={termsStyles.termsText}>
              By using our platform you agree to be bound by the terms below.
            </p>
          </div>

          <div className={termsStyles.termsSection}>
            <h2 className={termsStyles.termsSectionHeading}>Agreeing to these terms</h2>
            <p className={termsStyles.termsText}>
              By using our Site you confirm that you accept these terms (&quot;Terms&quot;) and agree to comply with them.
            </p>
            <p className={termsStyles.termsText}>
              If you don&apos;t accept them, please don&apos;t use the site.
            </p>
            <p className={termsStyles.termsText}>
              We recommend keeping a copy of these Terms for your records.
            </p>
          </div>

          <div className={termsStyles.termsSection}>
            <h2 className={termsStyles.termsSectionHeading}>Other applicable terms</h2>
            <p className={termsStyles.termsText}>
              These Terms should be read alongside our <a href="/privacy">Privacy Notice</a>.
            </p>
            <p className={termsStyles.termsText}>
              They apply to your order and our supply of services to you (&quot;Contract&quot;), to the exclusion of any other terms you may try to introduce or that may be implied by law, custom, practice or previous dealings.
            </p>
            <p className={termsStyles.termsText}>
              The Contract is the entire agreement between you and us in relation to its subject matter. You acknowledge that you have not relied on any statement, promise, representation, assurance or warranty that isn&apos;t expressly written into the Contract.
            </p>
          </div>

          <div className={termsStyles.termsSection}>
            <h2 className={termsStyles.termsSectionHeading}>Updates to terms &amp; site</h2>
            <p className={termsStyles.termsText}>
              We update these Terms from time to time. Each visit, please re-read them to know which version currently applies. We may update or change the Site at any time without warning.
            </p>
            <p className={termsStyles.termsText}>
              We can&apos;t guarantee that the Site, or its content, will always be available or remain free of disruption. We may suspend, withdraw or restrict any part of the site for business or operational reasons.
            </p>
          </div>

          <div className={termsStyles.termsSection}>
            <h2 className={termsStyles.termsSectionHeading}>Where the site applies</h2>
            <p className={termsStyles.termsText}>
              The Site is intended for users in England.
            </p>
            <p className={termsStyles.termsText}>
              The Site is directed at people based in England. We make no representations that the content is suitable for use, or available, in other jurisdictions.
            </p>
          </div>

          <div className={termsStyles.termsSection}>
            <h2 className={termsStyles.termsSectionHeading}>Disclaimer</h2>
            <p className={termsStyles.termsText}>
              The content on the Site is provided &quot;as is&quot; without representation and without warranty of any kind, express or implied — including implied warranties of satisfactory quality, fitness for a particular purpose, compatibility, non-infringement, accuracy and security. It is not advice you should rely on. Get professional or specialist advice before doing or refraining from doing anything based on the Site.
            </p>
            <p className={termsStyles.termsText}>
              We expressly disclaim all liability for any direct, indirect or consequential loss or damage arising from use of, or inability to use, the site — whether as a direct or indirect result of inaccuracies, defects, viruses, errors, omissions, out-of-date information or otherwise.
            </p>
          </div>

          <div className={termsStyles.termsSection}>
            <h2 className={termsStyles.termsSectionHeading}>Linking &amp; third-party sites</h2>
            <p className={termsStyles.termsText}>
              Where the Site contains links to other websites and resources operated by third parties, those links are provided for your convenience only. They aren&apos;t an endorsement of the linked sites or any information you may obtain through them.
            </p>
            <p className={termsStyles.termsText}>
              We have no control over the content of those external sites. You may link to our Site provided you do so in a way that is fair and lawful and doesn&apos;t damage or take advantage of our reputation.
            </p>
            <p className={termsStyles.termsText}>
              You must not establish a link in any manner that suggests association, approval or endorsement where none exists. You must not link from a website you don&apos;t own. The Site must not be framed within any other site, and you may not link to any part other than the home page. We reserve the right to withdraw linking permission without notice.
            </p>
          </div>

          <div className={termsStyles.termsSection}>
            <h2 className={termsStyles.termsSectionHeading}>Submitting &amp; confirming orders</h2>
            <p className={termsStyles.termsText}>
              Follow the on-screen prompts to place your order and form a Contract. Orders may only be placed through the route shown on the Site. Each order is your offer to buy the services as described, subject to these Terms.
            </p>
            <p className={termsStyles.termsText}>
              Our order process gives you a chance to spot and correct mistakes before submitting. Please review your order at every stage — you&apos;re responsible for making sure it&apos;s complete and accurate.
            </p>
            <p className={termsStyles.termsText}>
              Once submitted, we&apos;ll email an acknowledgement — but please note this isn&apos;t yet acceptance.
            </p>
            <p className={termsStyles.termsText}>
              Acceptance happens when we email confirming acceptance, which is the moment the Contract comes into existence. The Contract relates only to the services confirmed in that email.
            </p>
            <p className={termsStyles.termsText}>
              If for any reason we can&apos;t provide the services we&apos;ll let you know by email and won&apos;t process the order. If you&apos;ve already paid, we&apos;ll refund the full amount.
            </p>
          </div>

          <div className={termsStyles.termsSection}>
            <h2 className={termsStyles.termsSectionHeading}>Cancellations &amp; refunds</h2>
            <p className={termsStyles.termsText}>
              You may cancel and receive a refund provided you tell us within 3 days of receiving the order confirmation. You can&apos;t cancel after we&apos;ve supplied the services, even if the 3-day window hasn&apos;t elapsed. To cancel, email us at the address below with your order details. Cancellation takes effect on the date you send your email — you&apos;ll have given notice in time so long as you email before midnight on that day. We&apos;ll email back to confirm receipt of your cancellation.
            </p>
            <p className={termsStyles.termsText}>
              If you cancel, we&apos;ll refund the full price you paid through your original payment method. We may deduct from the refund any amount for services already supplied up to the time you gave notice.
            </p>
          </div>

          <div className={termsStyles.termsSection}>
            <h2 className={termsStyles.termsSectionHeading}>Liability &amp; limits</h2>
            <p className={termsStyles.termsText}>
              We don&apos;t exclude or limit liability where it would be unlawful to do so. This includes liability for death or personal injury caused by our negligence (or that of our employees, agents or subcontractors), and for fraud or fraudulent misrepresentation.
            </p>
            <p className={termsStyles.termsText}>
              We exclude all implied conditions, warranties, representations or other terms that may otherwise apply.
            </p>
            <p className={termsStyles.termsText}>
              We won&apos;t be liable for any loss or damage — whether in contract, tort (including negligence), breach of statutory duty or otherwise, even if foreseeable — arising from or in connection with use of, or inability to use, the site, or use of or reliance on any content.
            </p>
            <p className={termsStyles.termsText}>
              In particular, we won&apos;t be liable for any indirect or consequential loss or damage.
            </p>
            <p className={termsStyles.termsText}>
              The site is intended for domestic and private use only. You agree not to use it for commercial or business purposes, and we have no liability for any loss of profit, business, business interruption or business opportunity.
            </p>
            <p className={termsStyles.termsText}>
              If the information you provide is incomplete or incorrect, we expressly disclaim all liability for any direct, indirect or consequential loss or damage — including any charge made under a Charging Scheme imposed by Regulation 4 of the Road User Charging (Charges and Penalty Charges) Regulations 2001/2285 (&quot;2001 Regulations&quot;), as amended.
            </p>
          </div>

          <div className={termsStyles.termsSection}>
            <h2 className={termsStyles.termsSectionHeading}>Clean Air Zone (CAZ) charge</h2>
            <p className={termsStyles.termsText}>
              This site is not gov.uk and is in no way connected to gov.uk. CleanCityAir lets you pay the Clean Air Zone (CAZ) charge through a streamlined mobile-first journey. A £5.00 service fee is added on top of the charge collected by gov.uk for the equivalent service. We exclude all liability for orders submitted with an incorrect registration plate, incorrect travel dates, orders covering days with no gov.uk charge, or where the vehicle is exempt from any such gov.uk charge. You alone are responsible for providing accurate information and verifying whether a gov.uk charge actually applies.
            </p>
            <p className={termsStyles.termsText}>
              It has been clearly stated within these Terms and during the order journey that we are not gov.uk and have no affiliation with gov.uk. If you&apos;d prefer not to use this site, you can pay directly via gov.uk at: <a href="https://www.gov.uk/clean-air-zones" target="_blank" rel="noopener noreferrer">https://www.gov.uk/clean-air-zones</a>.
            </p>
          </div>

          <div className={termsStyles.termsSection}>
            <h2 className={termsStyles.termsSectionHeading}>Personal data</h2>
            <p className={termsStyles.termsText}>
              Your personal data will only be used as set out in our <a href="/privacy">Privacy Notice</a>.
            </p>
          </div>

          <div className={termsStyles.termsSection}>
            <h2 className={termsStyles.termsSectionHeading}>Governing law</h2>
            <p className={termsStyles.termsText}>
              These terms, their subject matter and their formation are governed by English law. You and we both agree that the courts of England and Wales have exclusive jurisdiction, except that residents of Northern Ireland may also bring proceedings in Northern Ireland, and residents of Scotland in Scotland.
            </p>
          </div>

          <div className={termsStyles.termsSection}>
            <h2 className={termsStyles.termsSectionHeading}>Contact</h2>
            <p className={termsStyles.termsText}>
              If you&apos;d like to raise concerns about anything on the site, please email us at the address below.
            </p>
            <p className={termsStyles.termsText}>
              Email: <a href="mailto:info@vehiclezones.co.uk">info@vehiclezones.co.uk</a>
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
