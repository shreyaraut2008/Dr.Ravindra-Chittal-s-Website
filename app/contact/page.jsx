"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import ContactHero from "@/components/contact/ContactHero";
import ContactHighlightsBar from "@/components/contact/ContactHighlightsBar";
import LocationsSection from "@/components/contact/LocationsSection";
import BookingForm from "@/components/contact/BookingForm";
import ContactInfoCards from "@/components/contact/ContactInfoCards";
import AssistanceBanner from "@/components/contact/AssistanceBanner";
import Footer from "@/components/Footer";
import BookingModal from "@/components/BookingModal";
import styles from "@/components/contact/contact.module.css";

export default function ContactPage() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const openBooking = () => setIsBookingOpen(true);
  const closeBooking = () => setIsBookingOpen(false);

  return (
    <div className={styles.contactPage}>
      <Navbar onBookClick={openBooking} activePage="Contact" />
      <main>
        <ContactHero />
        <ContactHighlightsBar />
        <LocationsSection />

        <section className={styles.bookingSection}>
          <div className="container">
            <div className={styles.bookingSplit}>
              <BookingForm />
              <ContactInfoCards />
            </div>
          </div>
        </section>

        <AssistanceBanner />
      </main>
      <Footer onBookClick={openBooking} />
      {isBookingOpen && (
        <BookingModal isOpen={isBookingOpen} onClose={closeBooking} />
      )}
    </div>
  );
}
