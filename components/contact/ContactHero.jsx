import Link from "next/link";
import { Calendar, ArrowRight, Phone } from "lucide-react";
import styles from "./contact.module.css";

export default function ContactHero() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.heroContainer}`}>
        <div className={styles.heroGrid}>
          {/* Left Section (55%) */}
          <div className={styles.heroContent}>
            <nav className={styles.breadcrumb} aria-label="Breadcrumb">
              <Link href="/" className={styles.breadcrumbLink}>
                Home
              </Link>
              <span className={styles.breadcrumbSlash} aria-hidden="true">
                /
              </span>
              <span className={styles.breadcrumbCurrent}>
                Contact &amp; Consultation
              </span>
            </nav>

            <div className={styles.heroEyebrow}>
              <span className={styles.heroGoldBar} aria-hidden="true" />
              <span className={styles.heroEyebrowText}>
                WE&apos;RE HERE TO HELP
              </span>
            </div>

            <h1 className={styles.heroTitle}>
              Let&apos;s Talk About Your Child&apos;s Health.
            </h1>

            <p className={styles.heroSubtitle}>
              Connect with Dr. Ravindra Y. Chittal to schedule a consultation
              for comprehensive and specialised paediatric care.
            </p>

            <div className={styles.heroCtas}>
              <a href="#book-consultation" className={styles.heroPrimaryBtn}>
                <Calendar size={16} strokeWidth={2} aria-hidden="true" />
                <span>Book an Appointment</span>
                <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
              </a>
              <a href="tel:02269318050" className={styles.heroSecondaryBtn}>
                <Phone size={15} strokeWidth={2} aria-hidden="true" />
                <span>Call Us &ndash; 022 6931 8050</span>
              </a>
            </div>
          </div>

          {/* Right Section (45%) */}
          <div className={styles.heroPortraitColumn}>
            <div className={styles.heroPortraitBackdrop}>
              <div className={styles.heroPortraitFrame}>
                <img
                  src="/images/dr-chittal-whitecoat.jpg"
                  alt="Dr. Ravindra Y. Chittal in his white medical coat"
                  className={styles.heroPhoto}
                />
              </div>
              <p className={styles.heroPortraitCaption}>
                Paediatrician &amp; Child Health Specialist
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
