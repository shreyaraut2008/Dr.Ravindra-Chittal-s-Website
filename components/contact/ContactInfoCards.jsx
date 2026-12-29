import {
  Phone,
  Info,
  Users,
  Stethoscope,
  ClipboardList,
  Clock,
} from "lucide-react";
import styles from "./contact.module.css";

const CONSULT_INFO = [
  {
    icon: Users,
    label: "Patient Group",
    value: "Newborns, infants, children and adolescents",
  },
  {
    icon: Stethoscope,
    label: "Consultation Mode",
    value: "In-person (at hospitals/clinic)",
  },
  {
    icon: ClipboardList,
    label: "What to Bring",
    value:
      "Previous medical reports, vaccination record and current medications (if any)",
  },
  {
    icon: Clock,
    label: "Consultation Duration",
    value: "As per clinical requirement",
  },
];

export default function ContactInfoCards() {
  return (
    <aside className={styles.infoStack} aria-label="Contact Details and Guidelines">
      {/* Get in Touch Card */}
      <div className={styles.infoCard}>
        <div className={styles.infoCardHeader}>
          <span className={styles.infoCardIcon} aria-hidden="true">
            <Phone size={19} strokeWidth={2} />
          </span>
          <h3 className={styles.infoCardTitle}>Get in Touch</h3>
        </div>

        <ul className={styles.phoneList}>
          <li className={styles.phoneRow}>
            <Phone
              size={14}
              strokeWidth={2}
              className={styles.phoneRowIcon}
              aria-hidden="true"
            />
            <span>
              <strong>Lilavati OPD:</strong>{" "}
              <a href="tel:02269318050" className={styles.phoneRowLink}>
                022 6931 8050
              </a>
            </span>
          </li>
          <li className={styles.phoneRow}>
            <Phone
              size={14}
              strokeWidth={2}
              className={styles.phoneRowIcon}
              aria-hidden="true"
            />
            <span>
              <strong>Lilavati Boardline:</strong>{" "}
              <a href="tel:02269318000" className={styles.phoneRowLink}>
                022 6931 8000
              </a>{" "}
              /{" "}
              <a href="tel:02269301000" className={styles.phoneRowLink}>
                022 6930 1000
              </a>
            </span>
          </li>
          <li className={styles.phoneRow}>
            <Phone
              size={14}
              strokeWidth={2}
              className={styles.phoneRowIcon}
              aria-hidden="true"
            />
            <span>
              <strong>Speciality Clinic:</strong>{" "}
              <a href="tel:02226408641" className={styles.phoneRowLink}>
                022 2640 8641
              </a>
            </span>
          </li>
        </ul>
      </div>

      {/* Consultation Information Card */}
      <div className={styles.infoCard}>
        <div className={styles.infoCardHeader}>
          <span className={styles.infoCardIcon} aria-hidden="true">
            <Info size={19} strokeWidth={2} />
          </span>
          <h3 className={styles.infoCardTitle}>Consultation Information</h3>
        </div>

        <div className={styles.consultList}>
          {CONSULT_INFO.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className={styles.consultRow}>
                <div className={styles.consultIcon} aria-hidden="true">
                  <Icon size={16} strokeWidth={1.85} />
                </div>
                <div>
                  <p className={styles.consultLabel}>{item.label}</p>
                  <p className={styles.consultValue}>{item.value}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
