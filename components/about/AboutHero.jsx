import Link from "next/link";
import { ChevronRight, Calendar, Baby, Bone, Users } from "lucide-react";
import styles from "./about.module.css";

const HERO_HIGHLIGHTS = [
  {
    icon: Calendar,
    line1: "40+ Years",
    line2: "of Experience",
  },
  {
    icon: Baby,
    line1: "Neonatology &",
    line2: "Newborn Care",
  },
  {
    icon: Bone,
    line1: "Paediatric",
    line2: "Rheumatology",
  },
  {
    icon: Users,
    line1: "Child & Adolescent",
    line2: "Healthcare",
  },
];

export default function AboutHero() {
  return (
    <section className={styles.hero}>
      {/* SVG ClipPath for seamless curved right-panel edge */}
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <clipPath id="aboutHeroPhotoClip" clipPathUnits="objectBoundingBox">
            <path d="M0.18,0 L1,0 L1,1 L0.02,1 C0.02,0.65 0.07,0.28 0.18,0 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Right-side portrait panel (clipped cleanly without covering the navy gradient) */}
      <div className={styles.heroPhotoWrapper}>
        <img
          src="/images/dr-chittal-portrait.jpg"
          alt="Dr. Ravindra Y. Chittal"
          className={styles.heroPhoto}
        />
        <div className={styles.heroPhotoGradient} aria-hidden="true" />
      </div>

      {/* Crisp light-blue curved rim along the divider */}
      <svg
        className={styles.heroCurveRimSvg}
        viewBox="0 0 120 460"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M112,0 C48,128 14,295 14,460"
          fill="none"
          stroke="rgba(165, 214, 240, 0.72)"
          strokeWidth="6"
        />
      </svg>

      {/* Layered sweeping wave ribbons along the bottom edge */}
      <svg
        className={styles.heroWaveSvg}
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          d="M0,88 C220,24 440,38 720,78 C980,114 1220,96 1440,48 L1440,120 L0,120 Z"
          fill="rgba(135, 194, 224, 0.28)"
        />
        <path
          d="M0,104 C280,50 530,66 800,98 C1060,126 1260,96 1440,72 L1440,120 L0,120 Z"
          fill="rgba(222, 238, 248, 0.92)"
        />
      </svg>

      {/* Hero Foreground Content */}
      <div className={`container ${styles.heroContainer}`}>
        <div className={styles.heroContent}>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link href="/" className={styles.breadcrumbLink}>
              Home
            </Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span className={styles.breadcrumbCurrent}>About</span>
          </nav>

          <div className={styles.heroEyebrow}>
            <span className={styles.heroGoldBar} aria-hidden="true" />
            <span className={styles.heroEyebrowText}>ABOUT THE DOCTOR</span>
          </div>

          <h1 className={styles.heroTitle}>Dr. Ravindra Y. Chittal</h1>

          <p className={styles.heroSubtitle}>
            A senior paediatrician with over four decades of experience in child
            healthcare, with specialised expertise in Neonatology and Paediatric
            Rheumatology.
          </p>

          <div className={styles.heroInlineHighlights}>
            {HERO_HIGHLIGHTS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={idx} className={styles.heroHighlightItem}>
                  <Icon
                    size={22}
                    strokeWidth={1.65}
                    className={styles.heroHighlightIcon}
                    aria-hidden="true"
                  />
                  <span className={styles.heroHighlightText}>
                    <span>{item.line1}</span>
                    <span>{item.line2}</span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
