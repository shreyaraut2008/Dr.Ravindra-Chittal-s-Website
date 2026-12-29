import { Calendar, Stethoscope, HeartHandshake, ShieldCheck } from "lucide-react";
import styles from "./contact.module.css";

const HIGHLIGHTS = [
  {
    icon: Calendar,
    label: "Multiple\nConsultation Locations",
  },
  {
    icon: Stethoscope,
    label: "Newborn to\nAdolescent Care",
  },
  {
    icon: HeartHandshake,
    label: "Personalised,\nEvidence-Based Approach",
  },
  {
    icon: ShieldCheck,
    label: "Trusted Paediatric\nExpertise",
  },
];

export default function ContactHighlightsBar() {
  return (
    <section className={styles.highlightsBar} aria-label="Consultation Highlights">
      <div className="container">
        <div className={styles.highlightsGrid}>
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className={styles.highlightItem}>
                <div className={styles.highlightIcon} aria-hidden="true">
                  <Icon size={20} strokeWidth={1.9} />
                </div>
                <p className={styles.highlightLabel}>
                  {item.label.split("\n").map((line, i) => (
                    <span key={i} className={styles.highlightLine}>
                      {line}
                    </span>
                  ))}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
