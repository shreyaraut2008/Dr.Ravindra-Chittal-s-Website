import {
  Building2,
  MapPin,
  Phone,
  Calendar,
  Clock,
  ArrowRight,
  Stethoscope,
} from "lucide-react";
import styles from "./contact.module.css";

const LOCATIONS = [
  {
    name: "Lilavati Hospital and Research Centre",
    icon: Building2,
    image: "/images/hospital-lilavati.jpg",
    address: "A-791, Bandra Reclamation,\nBandra West, Mumbai – 400050",
    timingsTitle: "OPD Timings",
    timingsSlots: [
      { day: "Monday", hours: "2:00 PM – 4:00 PM" },
      { day: "Wednesday", hours: "2:00 PM – 4:00 PM" },
      { day: "Friday", hours: "2:00 PM – 4:00 PM" },
    ],
    timingsNote: null,
    phoneLabel: "022 6931 8050",
    phoneHref: "tel:02269318050",
    directionsHref:
      "https://maps.google.com/?q=Lilavati+Hospital+Bandra+West+Mumbai+400050",
  },
  {
    name: "P. D. Hinduja Hospital & Medical Research Centre",
    icon: Building2,
    image: "/images/hospital-hinduja.jpg",
    address: "11th Road, Khar West,\nMumbai – 400052",
    timingsTitle: "Consultation timings",
    timingsSlots: null,
    timingsNote:
      "Please confirm the current OPD schedule at the hospital reception.",
    phoneLabel: "Call Hospital",
    phoneHref: "tel:02245108989",
    directionsHref:
      "https://maps.google.com/?q=PD+Hinduja+Hospital+Khar+West+Mumbai+400052",
  },
  {
    name: "Speciality Clinic",
    icon: Stethoscope,
    image: "/images/hospital-clinic.jpg",
    address: "Geetanjali CHS, S.V. Road,\nBandra West, Mumbai – 400050",
    timingsTitle: "Consultation timings",
    timingsSlots: null,
    timingsNote: "Please call the clinic for current consultation hours.",
    phoneLabel: "022 2640 8641",
    phoneHref: "tel:02226408641",
    directionsHref:
      "https://maps.google.com/?q=Geetanjali+CHS+SV+Road+Bandra+West+Mumbai+400050",
  },
];

export default function LocationsSection() {
  return (
    <section id="locations" className={styles.locationsSection}>
      <div className="container">
        <div className={styles.sectionHeaderRow}>
          <div>
            <h2 className={styles.sectionTitle}>
              Consultation Locations &amp; Timings
            </h2>
            <div className={styles.sectionGoldUnderline} aria-hidden="true" />
          </div>
          <a
            href="https://maps.google.com/?q=Bandra+West+Mumbai"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.mapLink}
          >
            <MapPin size={16} strokeWidth={2} aria-hidden="true" />
            <span>View on Map</span>
            <ArrowRight size={15} strokeWidth={2} aria-hidden="true" />
          </a>
        </div>

        <div className={styles.locationsGrid}>
          {LOCATIONS.map((loc) => {
            const TitleIcon = loc.icon;
            return (
              <article key={loc.name} className={styles.locationCard}>
                <div className={styles.locationImageWrap}>
                  <img
                    src={loc.image}
                    alt={loc.name}
                    className={styles.locationImage}
                  />
                </div>

                <div className={styles.locationBody}>
                  <div className={styles.locationTitleRow}>
                    <TitleIcon
                      size={20}
                      strokeWidth={1.85}
                      className={styles.locationIcon}
                      aria-hidden="true"
                    />
                    <h3 className={styles.locationName}>{loc.name}</h3>
                  </div>

                  <div className={styles.addressRow}>
                    <MapPin
                      size={15}
                      strokeWidth={2}
                      className={styles.addressPin}
                      aria-hidden="true"
                    />
                    <p className={styles.addressText}>
                      {loc.address.split("\n").map((line, i) => (
                        <span key={i} className={styles.addressLine}>
                          {line}
                        </span>
                      ))}
                    </p>
                  </div>

                  <div className={styles.timingsBox}>
                    <div className={styles.timingsHeader}>
                      {loc.timingsSlots ? (
                        <Calendar size={14} strokeWidth={2} aria-hidden="true" />
                      ) : (
                        <Clock size={14} strokeWidth={2} aria-hidden="true" />
                      )}
                      <span>{loc.timingsTitle}</span>
                    </div>

                    {loc.timingsSlots ? (
                      <ul className={styles.timingsList}>
                        {loc.timingsSlots.map((slot) => (
                          <li key={slot.day} className={styles.timingRow}>
                            <span>{slot.day}</span>
                            <span>{slot.hours}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className={styles.timingsNote}>{loc.timingsNote}</p>
                    )}
                  </div>

                  <div className={styles.cardActions}>
                    <a href={loc.phoneHref} className={styles.cardActionBtn}>
                      <Phone size={14} strokeWidth={2} aria-hidden="true" />
                      <span>{loc.phoneLabel}</span>
                    </a>
                    <a
                      href={loc.directionsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.cardActionBtn}
                    >
                      <MapPin size={14} strokeWidth={2} aria-hidden="true" />
                      <span>Get Directions</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
