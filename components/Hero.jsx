import { ArrowRight } from "lucide-react";
import styles from "./Hero.module.css";

export default function Hero({ onBookClick }) {
  return (
    <section id="home" className={styles.hero}>
      {/* Right-side full-height photo */}
      <div className={styles.photoWrapper}>
        <img
          src="/images/hero-doctor.jpg"
          alt="Dr. Ravindra Y. Chittal examining a smiling young girl holding a teddy bear"
          className={styles.heroPhoto}
        />
        <div className={styles.photoGradient} aria-hidden="true" />
      </div>

      {/* Curved diagonal SVG divider on desktop */}
      <svg
        className={styles.curveSvg}
        viewBox="0 0 120 500"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,0 L45,0 C95,150 115,340 85,500 L0,500 Z"
          fill="#0A3251"
        />
      </svg>

      {/* Content Container */}
      <div className={`container ${styles.heroContainer}`}>
        <div className={styles.leftContent}>
          <p className={styles.eyebrow}>
            PAEDIATRICS &bull; NEONATOLOGY &bull; PAEDIATRIC RHEUMATOLOGY
          </p>
          <h1 className={styles.headline}>
            Every Child Deserves
            <br />a Healthy Beginning
          </h1>
          <p className={styles.subtitle}>
            Comprehensive, compassionate and evidence-based paediatric care for
            newborns, children and adolescents, with specialised expertise in
            Neonatology and Paediatric Rheumatology.
          </p>
          <div className={styles.ctaGroup}>
            <button type="button" className={styles.primaryCta} onClick={onBookClick}>
              <span>Book an Appointment</span>
              <ArrowRight size={16} strokeWidth={2.2} />
            </button>
            <a href="#services" className={styles.secondaryCta}>
              Explore Services
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
