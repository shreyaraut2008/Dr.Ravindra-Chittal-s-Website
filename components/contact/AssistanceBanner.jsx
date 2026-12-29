import { Calendar, Phone } from "lucide-react";
import styles from "./contact.module.css";

export default function AssistanceBanner() {
  return (
    <section className={styles.assistanceSection}>
      <div className="container">
        <div className={styles.assistanceBanner}>
          <div className={styles.assistancePhotoWrap}>
            <img
              src="/images/booking-baby-hand.jpg"
              alt="Newborn baby hand holding parent's finger"
              className={styles.assistancePhoto}
            />
            <div className={styles.assistancePhotoFade} aria-hidden="true" />
          </div>

          <div className={styles.assistanceCenter}>
            <div className={styles.assistanceDivider} aria-hidden="true" />
            <Calendar
              size={34}
              strokeWidth={1.65}
              className={styles.assistanceIcon}
              aria-hidden="true"
            />
            <div>
              <h2 className={styles.assistanceTitle}>Need Assistance?</h2>
              <p className={styles.assistanceSubtitle}>
                Our team is here to help you with appointments, consultation
                details and hospital information.
              </p>
            </div>
          </div>

          <a href="tel:02269318050" className={styles.assistanceBtn}>
            <Phone size={15} strokeWidth={2} aria-hidden="true" />
            <span>Call Now: 022 6931 8050</span>
          </a>
        </div>
      </div>
    </section>
  );
}
