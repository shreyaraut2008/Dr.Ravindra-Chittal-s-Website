"use client";

import { useState } from "react";
import Link from "next/link";
import { Baby, Phone, Calendar, MapPin, Clock } from "lucide-react";
import styles from "./Footer.module.css";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/#services" },
  { label: "Hospitals & Timings", href: "/#hospitals" },
  { label: "Contact", href: "/contact" },
];

export default function Footer({ onBookClick }) {
  const [logoMissing, setLogoMissing] = useState(false);

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.mainGrid}>
          {/* Column 1: Brand & Credentials */}
          <div className={styles.brandCol}>
            <Link href="/" className={styles.brandLink}>
              <div className={styles.logoIcon} aria-hidden="true">
                <Baby size={22} strokeWidth={1.9} />
              </div>
              <div className={styles.brandText}>
                <span className={styles.brandName}>Dr. Ravindra Y. Chittal</span>
                <span className={styles.brandSub}>
                  Paediatrician &amp; Child Health Specialist
                </span>
              </div>
            </Link>

            <p className={styles.brandSummary}>
              Comprehensive, compassionate and evidence-based paediatric care
              with specialised expertise in Neonatology and Paediatric
              Rheumatology.
            </p>

            <div className={styles.regBadge}>
              <span className={styles.goldDot} aria-hidden="true" />
              <span>MMC Reg. No. 41240</span>
            </div>
          </div>

          {/* Column 2: Navigation */}
          <div className={styles.col}>
            <h3 className={styles.colTitle}>Navigation</h3>
            <ul className={styles.navList}>
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className={styles.navLink}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Locations & Timings */}
          <div className={styles.col}>
            <h3 className={styles.colTitle}>Locations &amp; Timings</h3>
            <ul className={styles.locationsList}>
              <li className={styles.locationItem}>
                <MapPin
                  size={15}
                  strokeWidth={2}
                  className={styles.goldIcon}
                  aria-hidden="true"
                />
                <div>
                  <p className={styles.locationName}>
                    Lilavati Hospital &amp; Research Centre
                  </p>
                  <p className={styles.locationMeta}>
                    Bandra West &bull;{" "}
                    <a href="tel:02269318050" className={styles.inlineLink}>
                      022 6931 8050
                    </a>
                  </p>
                  <p className={styles.locationHours}>
                    <Clock size={12} strokeWidth={2} aria-hidden="true" />
                    <span>Mon / Wed / Fri: 2:00 PM &ndash; 4:00 PM</span>
                  </p>
                </div>
              </li>

              <li className={styles.locationItem}>
                <MapPin
                  size={15}
                  strokeWidth={2}
                  className={styles.goldIcon}
                  aria-hidden="true"
                />
                <div>
                  <p className={styles.locationName}>
                    P. D. Hinduja Hospital &amp; Medical Research Centre
                  </p>
                  <p className={styles.locationMeta}>Khar West, Mumbai</p>
                </div>
              </li>

              <li className={styles.locationItem}>
                <MapPin
                  size={15}
                  strokeWidth={2}
                  className={styles.goldIcon}
                  aria-hidden="true"
                />
                <div>
                  <p className={styles.locationName}>Speciality Clinic</p>
                  <p className={styles.locationMeta}>
                    S.V. Road, Bandra West &bull;{" "}
                    <a href="tel:02226408641" className={styles.inlineLink}>
                      022 2640 8641
                    </a>
                  </p>
                </div>
              </li>
            </ul>
          </div>

          {/* Column 4: Quick Actions */}
          <div className={styles.col}>
            <h3 className={styles.colTitle}>Quick Actions</h3>
            <p className={styles.actionsNote}>
              Schedule an in-person consultation or call our OPD desk directly.
            </p>
            <div className={styles.actionsGroup}>
              {onBookClick ? (
                <button
                  type="button"
                  className={styles.bookBtn}
                  onClick={onBookClick}
                >
                  <Calendar size={15} strokeWidth={2} aria-hidden="true" />
                  <span>Book Appointment</span>
                </button>
              ) : (
                <Link href="/contact#book-consultation" className={styles.bookBtn}>
                  <Calendar size={15} strokeWidth={2} aria-hidden="true" />
                  <span>Book Appointment</span>
                </Link>
              )}

              <a href="tel:02269318050" className={styles.callBtn}>
                <Phone size={15} strokeWidth={2} aria-hidden="true" />
                <span>022 6931 8050</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className={styles.bottomBar}>
          <p className={styles.copyright}>
            &copy; 2026 Dr. Ravindra Y. Chittal. All rights reserved.
          </p>

          <a
            href="https://techpotentia.com"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.creditLink}
          >
            <span className={styles.creditText}>Made by Tech Potentia</span>
            {!logoMissing && (
              <img
                src="/images/tech-potentia-logo.jpg"
                alt="Tech Potentia"
                className={styles.creditLogo}
                onError={() => setLogoMissing(true)}
              />
            )}
          </a>
        </div>
      </div>
    </footer>
  );
}
