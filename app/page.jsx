"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrustBar from "@/components/TrustBar";
import ServicesGrid from "@/components/ServicesGrid";
import SpecialisedFocus from "@/components/SpecialisedFocus";
import HospitalsSection from "@/components/HospitalsSection";
import AwardsStrip from "@/components/AwardsStrip";
import BookingBanner from "@/components/BookingBanner";
import Footer from "@/components/Footer";
import BookingModal from "@/components/BookingModal";

export default function HomePage() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const openBooking = () => setIsBookingOpen(true);
  const closeBooking = () => setIsBookingOpen(false);

  return (
    <div>
      <Navbar onBookClick={openBooking} />
      <main>
        <Hero onBookClick={openBooking} />
        <TrustBar />
        <ServicesGrid />
        <SpecialisedFocus />
        <HospitalsSection />
        <AwardsStrip />
        <BookingBanner onBookClick={openBooking} />
      </main>
      <Footer onBookClick={openBooking} />
      {isBookingOpen && (
        <BookingModal isOpen={isBookingOpen} onClose={closeBooking} />
      )}
    </div>
  );
}
