import { Building2, MapPin, Phone, Calendar } from "lucide-react";
import styles from "./HospitalsSection.module.css";

const HOSPITALS = [
  {
    name: "Lilavati Hospital and Research Centre",
    address: "A-791, Bandra Reclamation,\nBandra West, Mumbai – 400050",
    image: "/images/hospital-lilavati.jpg",
    timings: [
      { day: "Monday", hours: "2:00 PM – 4:00 PM" },
      { day: "Wednesday", hours: "2:00 PM – 4:00 PM" },
      { day: "Friday", hours: "2:00 PM – 4:00 PM" },
    ],
    phoneLabel: "022 6931 8050",
    phoneHref: "tel:02269318050",
    directionsHref:
      "https://maps.google.com/?q=Lilavati+Hospital+Bandra+West+Mumbai+400050",
  },
  {
    name: "P. D. Hinduja Hospital & Medical Research Centre",
    address: "11th Road, Khar West,\nMumbai – 400052",
    image: "/images/hospital-hinduja.jpg",
    timings: null,
    phoneLabel: "Call Hospital",
    phoneHref: "tel:02245108989",
    directionsHref:
      "https://maps.google.com/?q=PD+Hinduja+Hospital+Khar+West+Mumbai+400052",
  },
  {
    name: "Speciality Clinic",
    address: "Geetanjali CHS, S.V. Road,\nBandra West, Mumbai – 400050",
    image: "/images/hospital-clinic.jpg",
    timings: null,
    phoneLabel: "022 2640 8641",
    phoneHref: "tel:02226408641",
    directionsHref:
      "https://maps.google.com/?q=Geetanjali+CHS+SV+Road+Bandra+West+Mumbai+400050",
  },
];

export default function HospitalsSection() {
  return (
    <section id="hospitals" className={styles.section}>
      <div className="container">
        <div className={styles.header}>
          <div className={styles.headerIcon} aria-hidden="true">
            <Building2 size={24} strokeWidth={1.75} />
          </div>
          <h2 className={styles.title}>Consultation at Leading Hospitals</h2>
        </div>

        <div className={styles.grid}>
          {HOSPITALS.map((hospital) => (
            <article key={hospital.name} className={styles.card}>
              <div className={styles.imageWrapper}>
                <img
                  src={hospital.image}
                  alt={hospital.name}
                  className={styles.cardImage}
                />
              </div>

              <div className={styles.cardContent}>
                <h3 className={styles.hospitalName}>{hospital.name}</h3>

                <div className={styles.addressRow}>
                  <MapPin
                    size={16}
                    strokeWidth={2}
                    className={styles.pinIcon}
                    aria-hidden="true"
                  />
                  <p className={styles.address}>
                    {hospital.address.split("\n").map((line, i) => (
                      <span key={i} className={styles.addressLine}>
                        {line}
                      </span>
                    ))}
                  </p>
                </div>

                {hospital.timings && (
                  <div className={styles.timingsBox}>
                    <div className={styles.timingsHeader}>
                      <Calendar size={14} strokeWidth={2} aria-hidden="true" />
                      <span>OPD Timings (Lilavati)</span>
                    </div>
                    <ul className={styles.timingsList}>
                      {hospital.timings.map((slot) => (
                        <li key={slot.day} className={styles.timingRow}>
                          <span>{slot.day}</span>
                          <span>{slot.hours}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className={styles.actionsRow}>
                  <a href={hospital.phoneHref} className={styles.actionBtn}>
                    <Phone size={14} strokeWidth={2} aria-hidden="true" />
                    <span>{hospital.phoneLabel}</span>
                  </a>
                  <a
                    href={hospital.directionsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.actionBtn}
                  >
                    <MapPin size={14} strokeWidth={2} aria-hidden="true" />
                    <span>Get Directions</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
