import { GraduationCap, IdCard, Languages, Building2 } from "lucide-react";
import styles from "./about.module.css";

const SUMMARY_ROWS = [
  {
    icon: GraduationCap,
    label: "Qualifications",
    value: "MBBS, DCH, MD (Paediatrics)",
  },
  {
    icon: IdCard,
    label: "Maharashtra Medical Council",
    value: "Reg. No.: 41240",
  },
  {
    icon: Languages,
    label: "Languages",
    value: "English, Hindi",
  },
  {
    icon: Building2,
    label: "Current Association",
    value: "Lilavati Hospital and Research Centre, Mumbai",
  },
];

export default function MeetDoctorSection() {
  return (
    <section className={styles.meetSection}>
      <div className="container">
        <div className={styles.meetGrid}>
          {/* Left Photo */}
          <div className={styles.meetPhotoFrame}>
            <img
              src="/images/dr-chittal-meet.jpg"
              alt="Dr. Ravindra Y. Chittal speaking about Mother & Child Care"
              className={styles.meetPhoto}
            />
          </div>

          {/* Center Bio */}
          <div>
            <p className={styles.meetEyebrow}>MEET THE DOCTOR</p>
            <h2 className={styles.meetTitle}>Dr. Ravindra Y. Chittal</h2>
            <p className={styles.meetRole}>
              Paediatrician &amp; Child Health Specialist
            </p>
            <p className={styles.meetBio}>
              Dr. Ravindra Yashwant Chittal is an experienced paediatrician
              dedicated to the health, growth and overall well-being of
              children, from newborns to adolescents. With over four decades of
              clinical experience, he is recognised for his expertise in
              Neonatology, Paediatric Intensive Care and Paediatric
              Rheumatology.
            </p>
            <p className={styles.meetBio}>
              He believes in a child-centred, evidence-based and holistic
              approach, combining clinical excellence with compassion and clear
              guidance for parents.
            </p>
          </div>

          {/* Right Summary Card */}
          <aside className={styles.summaryCard} aria-label="Doctor Summary">
            {SUMMARY_ROWS.map((row) => {
              const Icon = row.icon;
              return (
                <div key={row.label} className={styles.summaryRow}>
                  <div className={styles.summaryIcon} aria-hidden="true">
                    <Icon size={18} strokeWidth={1.85} />
                  </div>
                  <div>
                    <p className={styles.summaryLabel}>{row.label}</p>
                    <p className={styles.summaryValue}>{row.value}</p>
                  </div>
                </div>
              );
            })}
          </aside>
        </div>
      </div>
    </section>
  );
}
