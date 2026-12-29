"use client";

import { useState } from "react";
import Link from "next/link";
import { Baby, Phone, Calendar, Menu, X } from "lucide-react";
import styles from "./Navbar.module.css";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/#services" },
  { label: "Hospitals & Timings", href: "/#hospitals" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar({ onBookClick, activePage = "Home" }) {
  const [activeLink, setActiveLink] = useState(activePage);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (label) => {
    setActiveLink(label);
    setMobileMenuOpen(false);
  };

  return (
    <header className={styles.header}>
      <div className={styles.navContainer}>
        {/* Brand Logo */}
        <Link href="/" className={styles.brand} onClick={() => setActiveLink("Home")}>
          <div className={styles.logoIcon} aria-hidden="true">
            <Baby size={24} strokeWidth={1.9} />
          </div>
          <div className={styles.brandText}>
            <span className={styles.brandName}>Dr. Ravindra Y. Chittal</span>
            <span className={styles.brandSub}>Paediatrician &amp; Child Health Specialist</span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className={styles.nav} aria-label="Main Navigation">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`${styles.navLink} ${
                activeLink === item.label ? styles.navLinkActive : ""
              }`}
              onClick={() => handleLinkClick(item.label)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className={styles.actions}>
          <a href="tel:02269318050" className={styles.phoneBtn}>
            <Phone size={15} strokeWidth={2} />
            <span>022 6931 8050</span>
          </a>
          <button type="button" className={styles.bookBtn} onClick={onBookClick}>
            <Calendar size={15} strokeWidth={2} />
            <span>Book Appointment</span>
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          className={styles.mobileToggle}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className={styles.mobileDrawer}>
          <nav className={styles.mobileNav} aria-label="Mobile Navigation">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`${styles.mobileNavLink} ${
                  activeLink === item.label ? styles.mobileNavLinkActive : ""
                }`}
                onClick={() => handleLinkClick(item.label)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className={styles.mobileActions}>
            <a href="tel:02269318050" className={styles.phoneBtn}>
              <Phone size={15} strokeWidth={2} />
              <span>022 6931 8050</span>
            </a>
            <button
              type="button"
              className={styles.bookBtn}
              onClick={() => {
                setMobileMenuOpen(false);
                onBookClick();
              }}
            >
              <Calendar size={15} strokeWidth={2} />
              <span>Book Appointment</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
