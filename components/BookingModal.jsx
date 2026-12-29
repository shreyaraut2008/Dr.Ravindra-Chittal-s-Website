"use client";

import { useState } from "react";
import { X, Calendar, CheckCircle2 } from "lucide-react";
import styles from "./BookingModal.module.css";

export default function BookingModal({ isOpen, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    parentName: "",
    phone: "",
    location: "Lilavati Hospital and Research Centre",
    preferredDate: "",
    notes: "",
  });

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={handleClose}
    >
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className={styles.closeBtn}
          onClick={handleClose}
          aria-label="Close booking modal"
        >
          <X size={20} />
        </button>

        {!submitted ? (
          <>
            <div className={styles.modalHeader}>
              <div className={styles.iconBadge} aria-hidden="true">
                <Calendar size={22} />
              </div>
              <div>
                <h2 id="booking-modal-title" className={styles.modalTitle}>
                  Book an Appointment
                </h2>
                <p className={styles.modalSubtitle}>
                  Dr. Ravindra Y. Chittal &bull; Paediatrician &amp; Child Health
                  Specialist
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className={styles.form}>
              <div className={styles.field}>
                <label htmlFor="parentName" className={styles.label}>
                  Parent / Guardian Name
                </label>
                <input
                  id="parentName"
                  type="text"
                  required
                  placeholder="Enter full name"
                  className={styles.input}
                  value={formData.parentName}
                  onChange={(e) =>
                    setFormData({ ...formData, parentName: e.target.value })
                  }
                />
              </div>

              <div className={styles.row}>
                <div className={styles.field}>
                  <label htmlFor="phone" className={styles.label}>
                    Contact Number
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    placeholder="+91 98XXX XXXXX"
                    className={styles.input}
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="preferredDate" className={styles.label}>
                    Preferred Date
                  </label>
                  <input
                    id="preferredDate"
                    type="date"
                    required
                    className={styles.input}
                    value={formData.preferredDate}
                    onChange={(e) =>
                      setFormData({ ...formData, preferredDate: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className={styles.field}>
                <label htmlFor="location" className={styles.label}>
                  Consultation Location
                </label>
                <select
                  id="location"
                  className={styles.input}
                  value={formData.location}
                  onChange={(e) =>
                    setFormData({ ...formData, location: e.target.value })
                  }
                >
                  <option value="Lilavati Hospital and Research Centre">
                    Lilavati Hospital (Mon, Wed, Fri: 2:00 PM – 4:00 PM)
                  </option>
                  <option value="P. D. Hinduja Hospital & Medical Research Centre">
                    P. D. Hinduja Hospital &amp; Medical Research Centre
                  </option>
                  <option value="Speciality Clinic">
                    Speciality Clinic (Bandra West)
                  </option>
                </select>
              </div>

              <div className={styles.field}>
                <label htmlFor="notes" className={styles.label}>
                  Reason for Visit (Optional)
                </label>
                <textarea
                  id="notes"
                  rows={3}
                  placeholder="e.g., Newborn checkup, vaccination, joint pain consultation"
                  className={styles.textarea}
                  value={formData.notes}
                  onChange={(e) =>
                    setFormData({ ...formData, notes: e.target.value })
                  }
                />
              </div>

              <div className={styles.formActions}>
                <button
                  type="button"
                  className={styles.cancelBtn}
                  onClick={handleClose}
                >
                  Cancel
                </button>
                <button type="submit" className={styles.submitBtn}>
                  Request Appointment
                </button>
              </div>
            </form>
          </>
        ) : (
          <div className={styles.successState}>
            <div className={styles.successIcon} aria-hidden="true">
              <CheckCircle2 size={44} strokeWidth={1.75} />
            </div>
            <h3 className={styles.successTitle}>Appointment Request Received</h3>
            <p className={styles.successText}>
              Thank you, <strong>{formData.parentName || "Parent"}</strong>. Your
              appointment request for{" "}
              <strong>{formData.location}</strong> has been noted. For urgent
              assistance, please call{" "}
              <a href="tel:02269318050" className={styles.inlineLink}>
                022 6931 8050
              </a>
              .
            </p>
            <button
              type="button"
              className={styles.submitBtn}
              onClick={handleClose}
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
