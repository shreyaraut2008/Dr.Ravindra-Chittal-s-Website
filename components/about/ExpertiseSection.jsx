import {
  BookOpen,
  Check,
  Target,
  Baby,
  Bone,
  Activity,
  Library,
} from "lucide-react";
import styles from "./about.module.css";

const CONTRIBUTIONS = [
  "Research publications in numerous national medical journals.",
  "Presented papers at local, national and international conferences.",
  "Chaired scientific sessions at professional forums.",
  "Active contribution to academic and clinical discussions in paediatrics.",
];

const EXPERTISE_AREAS = [
  {
    title: "Neonatology &\nNewborn Care",
    desc: "Care for newborns, including premature and high-risk babies.",
    icon: Baby,
    variantClass: styles.expertiseIce,
    goldIcon: false,
  },
  {
    title: "Paediatric\nRheumatology",
    desc: "Management of juvenile arthritis and childhood autoimmune disorders.",
    icon: Bone,
    variantClass: styles.expertiseCream,
    goldIcon: true,
  },
  {
    title: "Paediatric\nIntensive Care",
    desc: "Specialised care for critically ill children and newborns.",
    icon: Activity,
    variantClass: styles.expertiseMint,
    goldIcon: false,
  },
];

export default function ExpertiseSection() {
  return (
    <section className={styles.gridSection}>
      <div className="container">
        <div className={styles.twoColGrid}>
          {/* Left Card: Research & Academic Contributions */}
          <article className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={styles.cardHeaderIcon} aria-hidden="true">
                <BookOpen size={20} strokeWidth={1.9} />
              </span>
              <h3 className={styles.cardTitle}>
                Research &amp; Academic Contributions
              </h3>
            </div>

            <ul className={styles.checklist}>
              {CONTRIBUTIONS.map((item, idx) => (
                <li key={idx} className={styles.checkItem}>
                  <Check
                    size={17}
                    strokeWidth={2.5}
                    className={styles.checkIcon}
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className={styles.booksAccent} aria-hidden="true">
              <Library size={88} strokeWidth={1.15} />
            </div>
          </article>

          {/* Right Card: Areas of Special Expertise */}
          <article className={styles.card}>
            <div className={styles.cardHeader}>
              <span className={styles.cardHeaderIcon} aria-hidden="true">
                <Target size={20} strokeWidth={1.9} />
              </span>
              <h3 className={styles.cardTitle}>Areas of Special Expertise</h3>
            </div>

            <div className={styles.expertiseGrid}>
              {EXPERTISE_AREAS.map((area, idx) => {
                const Icon = area.icon;
                return (
                  <div
                    key={idx}
                    className={`${styles.expertiseCard} ${area.variantClass}`}
                  >
                    <div
                      className={`${styles.expertiseIcon} ${
                        area.goldIcon ? styles.expertiseIconGold : ""
                      }`}
                      aria-hidden="true"
                    >
                      <Icon size={20} strokeWidth={1.85} />
                    </div>
                    <h4 className={styles.expertiseTitle}>
                      {area.title.split("\n").map((line, i) => (
                        <span key={i} className={styles.highlightLine}>
                          {line}
                        </span>
                      ))}
                    </h4>
                    <p className={styles.expertiseDesc}>{area.desc}</p>
                  </div>
                );
              })}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
