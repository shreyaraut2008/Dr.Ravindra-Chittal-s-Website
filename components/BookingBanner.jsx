import { Calendar, ArrowRight } from "lucide-react";
import styles from "./BookingBanner.module.css";

export default function BookingBanner({
  onBookClick,
  title = "Book a Consultation",
  subtitle = "Get expert and personalised care for your child's health, growth and development.",
}) {
  return (
    <section id="contact" className={styles.section}>
      <div className="container">
        <div className={styles.banner}>
          {/* Left curved photo */}
          <div className={styles.photoWrapper}>
            <img
              src="/images/booking-baby-hand.jpg"
              alt="Newborn baby hand holding parent's finger"
              className={styles.photo}
            />
            <div className={styles.photoFade} aria-hidden="true" />
          </div>

          {/* Center CTA Copy */}
          <div className={styles.centerContent}>
            <div className={styles.divider} aria-hidden="true" />
            <div className={styles.iconBox} aria-hidden="true">
              <Calendar size={34} strokeWidth={1.65} />
            </div>
            <div className={styles.textGroup}>
              <h2 className={styles.title}>{title}</h2>
              <p className={styles.subtitle}>{subtitle}</p>
            </div>
          </div>

          {/* Right Button */}
          <div className={styles.rightAction}>
            <button type="button" className={styles.ctaButton} onClick={onBookClick}>
              <span>Book an Appointment</span>
              <ArrowRight size={16} strokeWidth={2.2} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
