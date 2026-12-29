import { Trophy, Award, BookOpen, Users } from "lucide-react";
import styles from "./AwardsStrip.module.css";

const AWARDS = [
  {
    icon: Award,
    title: "Gold Medal",
    subtitle: "in DCH",
  },
  {
    icon: Trophy,
    title: "Bhagat Oration – 2014",
    subtitle: "KEM Hospital & G.S. Medical College",
  },
  {
    icon: BookOpen,
    title: "Research Publications",
    subtitle: "in National Medical Journals",
  },
  {
    icon: Users,
    title: "Presented Papers & Chaired Sessions",
    subtitle: "at National & International Conferences",
  },
];

export default function AwardsStrip() {
  return (
    <section id="awards" className={styles.section} aria-label="Awards and Recognition">
      <div className="container">
        <div className={styles.strip}>
          {/* Lead Title */}
          <div className={styles.leadItem}>
            <Trophy
              size={28}
              strokeWidth={1.75}
              className={styles.goldIcon}
              aria-hidden="true"
            />
            <h2 className={styles.leadTitle}>
              Awards &amp;
              <br />
              Recognition
            </h2>
          </div>

          {/* Award Items */}
          {AWARDS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className={styles.awardItem}>
                <Icon
                  size={24}
                  strokeWidth={1.75}
                  className={styles.goldIcon}
                  aria-hidden="true"
                />
                <div className={styles.awardText}>
                  <h3 className={styles.awardTitle}>{item.title}</h3>
                  <p className={styles.awardSub}>{item.subtitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
