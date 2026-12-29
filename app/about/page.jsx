"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import AboutHero from "@/components/about/AboutHero";
import AboutHighlightsBar from "@/components/about/AboutHighlightsBar";
import MeetDoctorSection from "@/components/about/MeetDoctorSection";
import CredentialsGrid from "@/components/about/CredentialsGrid";
import ExpertiseSection from "@/components/about/ExpertiseSection";
import BookingBanner from "@/components/BookingBanner";
import Footer from "@/components/Footer";
import BookingModal from "@/components/BookingModal";
import styles from "@/components/about/about.module.css";

export default function AboutPage() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const openBooking = () => setIsBookingOpen(true);
  const closeBooking = () => setIsBookingOpen(false);

  return (
    <div className={styles.aboutPage}>
      <Navbar onBookClick={openBooking} activePage="About" />
      <main>
        <AboutHero />
        <AboutHighlightsBar />
        <MeetDoctorSection />
        <CredentialsGrid />
        <ExpertiseSection />
        <BookingBanner
          onBookClick={openBooking}
          title="Consult Dr. Ravindra Y. Chittal"
          subtitle="Schedule a consultation for expert, comprehensive and compassionate paediatric care."
        />
      </main>
      <Footer onBookClick={openBooking} />
      {isBookingOpen && (
        <BookingModal isOpen={isBookingOpen} onClose={closeBooking} />
      )}
    </div>
  );
}
