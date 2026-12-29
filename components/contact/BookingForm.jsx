"use client";

import { useState } from "react";
import { Calendar, ArrowRight, CheckCircle2 } from "lucide-react";
import styles from "./contact.module.css";

const INITIAL_FORM = {
  parentName: "",
  contactNumber: "",
  childName: "",
  childDob: "",
  location: "",
  preferredDate: "",
  reason: "",
};

export default function BookingForm() {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmittedData(formData);
  };

  const handleReset = () => {
    setSubmittedData(null);
    setFormData(INITIAL_FORM);
  };

  return (
    <div id="book-consultation" className={styles.formCard}>
      <div className={styles.formHeader}>
        <div className={styles.formHeaderIcon} aria-hidden="true">
          <Calendar size={20} strokeWidth={1.9} />
        </div>
        <div>
          <h2 className={styles.formTitle}>Book a Consultation</h2>
          <p className={styles.formSubtitle}>
            Fill in the details below and our team will get in touch to confirm
            your appointment.
          </p>
        </div>
      </div>

      {submittedData ? (
        <div className={styles.confirmationBox} role="status">
          <div className={styles.confirmationHeader}>
            <CheckCircle2 size={22} strokeWidth={2} aria-hidden="true" />
            <span>Appointment Request Received</span>
          </div>
          <p className={styles.confirmationText}>
            Thank you, <strong>{submittedData.parentName}</strong>. We have
            recorded your consultation request for{" "}
            <strong>{submittedData.childName}</strong> at{" "}
            <strong>{submittedData.location}</strong>. Our team will reach out
            to <strong>+91 {submittedData.contactNumber}</strong> shortly to
            confirm the exact slot.
          </p>
          <button
            type="button"
            className={styles.resetBtn}
            onClick={handleReset}
          >
            Submit Another Request
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className={styles.formGrid}>
          <div className={styles.field}>
            <label htmlFor="parentName" className={styles.label}>
              Parent / Guardian Name<span className={styles.required}>*</span>
            </label>
            <input
              id="parentName"
              name="parentName"
              type="text"
              required
              placeholder="Enter your full name"
              className={styles.input}
              value={formData.parentName}
              onChange={handleChange}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="contactNumber" className={styles.label}>
              Contact Number<span className={styles.required}>*</span>
            </label>
            <div className={styles.phoneInputWrap}>
              <span className={styles.phonePrefix}>+91</span>
              <input
                id="contactNumber"
                name="contactNumber"
                type="tel"
                required
                placeholder="Enter mobile number"
                className={styles.phoneField}
                value={formData.contactNumber}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className={styles.field}>
            <label htmlFor="childName" className={styles.label}>
              Child&apos;s Name<span className={styles.required}>*</span>
            </label>
            <input
              id="childName"
              name="childName"
              type="text"
              required
              placeholder="Enter child's name"
              className={styles.input}
              value={formData.childName}
              onChange={handleChange}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="childDob" className={styles.label}>
              Child&apos;s Age / Date of Birth
              <span className={styles.required}>*</span>
            </label>
            <input
              id="childDob"
              name="childDob"
              type="date"
              required
              className={styles.input}
              value={formData.childDob}
              onChange={handleChange}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="location" className={styles.label}>
              Preferred Consultation Location
              <span className={styles.required}>*</span>
            </label>
            <select
              id="location"
              name="location"
              required
              className={styles.select}
              value={formData.location}
              onChange={handleChange}
            >
              <option value="" disabled>
                Select a location
              </option>
              <option value="Lilavati Hospital and Research Centre">
                Lilavati Hospital and Research Centre
              </option>
              <option value="P. D. Hinduja Hospital & Medical Research Centre">
                P. D. Hinduja Hospital &amp; Medical Research Centre
              </option>
              <option value="Speciality Clinic (Bandra West)">
                Speciality Clinic (Bandra West)
              </option>
            </select>
          </div>

          <div className={styles.field}>
            <label htmlFor="preferredDate" className={styles.label}>
              Preferred Date
            </label>
            <input
              id="preferredDate"
              name="preferredDate"
              type="date"
              className={styles.input}
              value={formData.preferredDate}
              onChange={handleChange}
            />
          </div>

          <div className={`${styles.field} ${styles.fieldFull}`}>
            <label htmlFor="reason" className={styles.label}>
              Reason for Consultation<span className={styles.required}>*</span>
            </label>
            <textarea
              id="reason"
              name="reason"
              required
              rows={3}
              placeholder="Briefly describe the concern (e.g., fever, growth, vaccination, etc.)"
              className={styles.textarea}
              value={formData.reason}
              onChange={handleChange}
            />
          </div>

          <button type="submit" className={styles.submitBtn}>
            <Calendar size={16} strokeWidth={2} aria-hidden="true" />
            <span>Request Appointment</span>
            <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
          </button>
        </form>
      )}
    </div>
  );
}
