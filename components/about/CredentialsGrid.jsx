import {
  GraduationCap,
  Briefcase,
  Plane,
  Trophy,
  Award,
  Medal,
  Building2,
  Stethoscope,
  Landmark,
} from "lucide-react";
import styles from "./about.module.css";

const EDUCATION = [
  {
    year: "1979",
    degree: "MBBS",
    institution: "University of Bombay",
    badge: null,
  },
  {
    year: "1981",
    degree: "DCH – Diploma in Child Health",
    institution: "University of Bombay",
    badge: "Gold Medal",
  },
  {
    year: "1981",
    degree: "MD – Paediatrics",
    institution: "University of Bombay",
    badge: null,
  },
];

export default function CredentialsGrid() {
  return (
    <>
      {/* Row 1: Education & Experience */}
      <section className={styles.gridSection}>
        <div className="container">
          <div className={styles.twoColGrid}>
            {/* Education & Qualifications */}
            <article className={styles.card}>
              <div className={styles.cardHeader}>
                <span className={styles.cardHeaderIcon} aria-hidden="true">
                  <GraduationCap size={20} strokeWidth={1.9} />
                </span>
                <h3 className={styles.cardTitle}>Education &amp; Qualifications</h3>
              </div>

              <div className={styles.timeline}>
                {EDUCATION.map((item, idx) => (
                  <div key={idx} className={styles.timelineItem}>
                    <span className={styles.timelineDot} aria-hidden="true" />
                    <span className={styles.yearPill}>{item.year}</span>
                    <div>
                      <div className={styles.eduTitleRow}>
                        <span className={styles.eduTitle}>{item.degree}</span>
                        {item.badge && (
                          <span className={styles.goldBadge}>
                            <Award size={12} strokeWidth={2.2} />
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <p className={styles.eduSub}>{item.institution}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className={styles.watermark} aria-hidden="true">
                <Landmark size={110} strokeWidth={1} />
              </div>
            </article>

            {/* Professional Experience */}
            <article className={styles.card}>
              <div className={styles.cardHeader}>
                <span className={styles.cardHeaderIcon} aria-hidden="true">
                  <Briefcase size={20} strokeWidth={1.9} />
                </span>
                <h3 className={styles.cardTitle}>Professional Experience</h3>
              </div>

              <div className={styles.experienceContent}>
                <p className={styles.experienceCallout}>40+ Years</p>
                <p className={styles.experienceDesc}>
                  of extensive experience in paediatric care, including neonatal
                  and intensive care.
                </p>
              </div>

              <div className={styles.stethoscopeAccent} aria-hidden="true">
                <Stethoscope size={115} strokeWidth={1.15} />
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Row 2: International Training & Awards */}
      <section className={styles.gridSection}>
        <div className="container">
          <div className={styles.twoColGrid}>
            {/* International Training */}
            <article className={styles.card}>
              <div className={styles.cardHeader}>
                <span className={styles.cardHeaderIcon} aria-hidden="true">
                  <Plane size={20} strokeWidth={1.9} />
                </span>
                <h3 className={styles.cardTitle}>International Training</h3>
              </div>

              <div className={styles.trainingGrid}>
                <div className={styles.trainingBlock}>
                  <div className={styles.trainingIcon} aria-hidden="true">
                    <Building2 size={18} strokeWidth={1.85} />
                  </div>
                  <div>
                    <p className={styles.trainingYear}>1995</p>
                    <p className={styles.trainingPlace}>
                      Henry Ford Hospital,
                      <br />
                      Detroit, USA
                    </p>
                    <p className={styles.trainingDesc}>
                      Training in Intensive Paediatric Care
                    </p>
                  </div>
                </div>

                <div className={styles.trainingBlock}>
                  <div className={styles.trainingIcon} aria-hidden="true">
                    <Building2 size={18} strokeWidth={1.85} />
                  </div>
                  <div>
                    <p className={styles.trainingYear}>2004</p>
                    <p className={styles.trainingPlace}>
                      Children&apos;s Hospital,
                      <br />
                      Michigan, USA
                    </p>
                    <p className={styles.trainingDesc}>
                      Training in Neonatal Care
                    </p>
                  </div>
                </div>
              </div>
            </article>

            {/* Awards & Recognitions */}
            <article className={styles.card}>
              <div className={styles.cardHeader}>
                <span className={styles.cardHeaderIcon} aria-hidden="true">
                  <Trophy size={20} strokeWidth={1.9} />
                </span>
                <h3 className={styles.cardTitle}>Awards &amp; Recognitions</h3>
              </div>

              <div className={styles.awardsGrid}>
                <div className={styles.awardCol}>
                  <div className={styles.awardGoldCircle} aria-hidden="true">
                    <Medal size={20} strokeWidth={1.9} />
                  </div>
                  <p className={styles.awardColTitle}>Gold Medal</p>
                  <p className={styles.awardColSub}>in DCH</p>
                </div>

                <div className={styles.awardCol}>
                  <div className={styles.awardGoldCircle} aria-hidden="true">
                    <Trophy size={20} strokeWidth={1.9} />
                  </div>
                  <p className={styles.awardColTitle}>Bhagat Oration – 2014</p>
                  <p className={styles.awardColSub}>
                    KEM Hospital &amp; G.S. Medical College, Mumbai
                  </p>
                </div>

                <div className={styles.awardCol}>
                  <div className={styles.awardGoldCircle} aria-hidden="true">
                    <Award size={20} strokeWidth={1.9} />
                  </div>
                  <p className={styles.awardColTitle}>
                    Recognised for Clinical Excellence in
                  </p>
                  <p className={styles.awardColSub}>Paediatric Care</p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
