import { Award, Baby, Bone, ShieldCheck } from "lucide-react";
import styles from "./TrustBar.module.css";

const HIGHLIGHTS = [
  {
    icon: Award,
    title: "Over Four\nDecades of Experience",
  },
  {
    icon: Baby,
    title: "Specialised\nNewborn & Neonatal Care",
  },
  {
    icon: Bone,
    title: "Paediatric\nRheumatology Expertise",
  },
  {
    icon: ShieldCheck,
    title: "Evidence-Based\n& Holistic Treatment",
  },
];

export default function TrustBar() {
  return (
    <section id="about" className={styles.trustSection} aria-label="Key Highlights">
      <div className="container">
        <div className={styles.grid}>
          {HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className={styles.item}>
                <div className={styles.iconCircle} aria-hidden="true">
                  <Icon size={24} strokeWidth={1.75} />
                </div>
                <p className={styles.label}>
                  {item.title.split("\n").map((line, i) => (
                    <span key={i} className={styles.line}>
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
