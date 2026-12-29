import { Calendar, Baby, Bone, Users, ShieldCheck } from "lucide-react";
import styles from "./about.module.css";

const HIGHLIGHTS = [
  { icon: Calendar, label: "40+ Years\nof Experience" },
  { icon: Baby, label: "Neonatology &\nNewborn Care" },
  { icon: Bone, label: "Paediatric\nRheumatology" },
  { icon: Users, label: "Child & Adolescent\nHealthcare" },
  { icon: ShieldCheck, label: "Evidence-Based\n& Compassionate Care" },
];

export default function AboutHighlightsBar() {
  return (
    <section className={styles.highlightsBar} aria-label="Key Credentials">
      <div className="container">
        <div className={styles.highlightsGrid}>
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className={styles.highlightItem}>
                <div className={styles.highlightIcon} aria-hidden="true">
                  <Icon size={20} strokeWidth={1.85} />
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
