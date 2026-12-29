import { Baby, Bone, Activity, ShieldPlus } from "lucide-react";
import styles from "./SpecialisedFocus.module.css";

const FOCUS_TILES = [
  {
    title: "Newborn &\nPremature Baby Care",
    icon: Baby,
  },
  {
    title: "Juvenile\nArthritis Care",
    icon: Bone,
  },
  {
    title: "Paediatric\nIntensive Care",
    icon: Activity,
  },
  {
    title: "Autoimmune\nConditions in Children",
    icon: ShieldPlus,
  },
];

export default function SpecialisedFocus() {
  return (
    <section id="specialised" className={styles.section}>
      <div className="container">
        <div className={styles.card}>
          {/* Left Photo */}
          <div className={styles.photoBox}>
            <img
              src="/images/specialised-newborn.jpg"
              alt="Sleeping newborn in a hospital bassinet"
              className={styles.photo}
            />
          </div>

          {/* Center Text */}
          <div className={styles.contentBox}>
            <p className={styles.eyebrow}>SPECIALISED FOCUS</p>
            <h2 className={styles.title}>
              Neonatology &amp;
              <br />
              Paediatric Rheumatology
            </h2>
            <p className={styles.description}>
              Advanced, specialised care for newborns and children with
              rheumatic and autoimmune conditions, combining clinical expertise
              with a compassionate, family-centred approach.
            </p>
          </div>

          {/* Right 2x2 Grid */}
          <div className={styles.tilesWrapper}>
            <div className={styles.tilesGrid}>
              {FOCUS_TILES.map((tile, idx) => {
                const Icon = tile.icon;
                return (
                  <div key={idx} className={styles.tile}>
                    <div className={styles.tileIcon} aria-hidden="true">
                      <Icon size={20} strokeWidth={1.85} />
                    </div>
                    <span className={styles.tileLabel}>
                      {tile.title.split("\n").map((line, i) => (
                        <span key={i} className={styles.tileLine}>
                          {line}
                        </span>
                      ))}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
