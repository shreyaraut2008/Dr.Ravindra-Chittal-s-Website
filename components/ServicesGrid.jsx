import {
  Baby,
  Syringe,
  BarChart3,
  Bone,
  Wind,
  Users,
} from "lucide-react";
import styles from "./ServicesGrid.module.css";

const SERVICES = [
  {
    title: "Newborn & Neonatal Care",
    description:
      "Specialised care for newborns, including premature and high-risk babies.",
    image: "/images/service-neonatal.jpg",
    icon: Baby,
  },
  {
    title: "Vaccination & Immunization",
    description: "Complete and timely childhood vaccination.",
    image: "/images/service-vaccination.jpg",
    icon: Syringe,
  },
  {
    title: "Growth & Development",
    description: "Monitoring growth, nutrition and milestones.",
    image: "/images/service-growth.jpg",
    icon: BarChart3,
  },
  {
    title: "Paediatric Rheumatology",
    description:
      "Care for juvenile arthritis and childhood autoimmune disorders.",
    image: "/images/service-rheumatology.jpg",
    icon: Bone,
  },
  {
    title: "Respiratory & Allergy Care",
    description:
      "Management of asthma, recurrent infections and breathing concerns.",
    image: "/images/service-respiratory.jpg",
    icon: Wind,
  },
  {
    title: "General Paediatrics",
    description: "Diagnosis and treatment of common childhood illnesses.",
    image: "/images/service-general.jpg",
    icon: Users,
  },
];

export default function ServicesGrid() {
  return (
    <section id="services" className={styles.section}>
      <div className="container">
        <div className={styles.headerRow}>
          <div>
            <h2 className={styles.title}>Comprehensive Paediatric Care</h2>
            <div className={styles.goldUnderline} aria-hidden="true" />
          </div>
        </div>

        <div className={styles.grid}>
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <article key={service.title} className={styles.card}>
                <div className={styles.imageWrapper}>
                  <img
                    src={service.image}
                    alt={service.title}
                    className={styles.cardImage}
                  />
                </div>
                <div className={styles.cardBody}>
                  <div className={styles.iconBadge} aria-hidden="true">
                    <Icon size={20} strokeWidth={1.85} />
                  </div>
                  <h3 className={styles.cardTitle}>{service.title}</h3>
                  <p className={styles.cardDesc}>{service.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
