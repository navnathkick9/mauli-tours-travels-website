/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { QuickBookingWidget } from './components/QuickBookingWidget';
import { ServicesSection } from './components/ServicesSection';
import { FleetSection } from './components/FleetSection';
import { DestinationsSection } from './components/DestinationsSection';
import { DestinationDetailModal } from './components/DestinationDetailModal';
import { TourPackagesSection } from './components/TourPackagesSection';
import { TourPlannerWidget } from './components/TourPlannerWidget';
import { WhyChooseUs } from './components/WhyChooseUs';
import { HowItWorksSection } from './components/HowItWorksSection';
import { ReviewsSection } from './components/ReviewsSection';
import { GallerySection } from './components/GallerySection';
import { AboutSection } from './components/AboutSection';
import { GoogleMapsSection } from './components/GoogleMapsSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { MobileStickyBottomBar } from './components/MobileStickyBottomBar';
import { ServiceDetailModal } from './components/ServiceDetailModal';
import { QuickBookingModal } from './components/QuickBookingModal';
import { QuoteSummaryModal } from './components/QuoteSummaryModal';
import { Destination, TravelService, BookingFormData } from './types';

export default function App() {
  // Modal states
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);
  const [selectedService, setSelectedService] = useState<TravelService | null>(null);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState<boolean>(false);
  const [bookingModalInitialData, setBookingModalInitialData] = useState<{
    travelType?: string;
    vehiclePreference?: string;
    destination?: string;
  }>({});
  const [generatedQuoteData, setGeneratedQuoteData] = useState<BookingFormData | null>(null);

  // Handlers
  const handleOpenBooking = (initialData?: {
    travelType?: string;
    vehiclePreference?: string;
    destination?: string;
  }) => {
    if (initialData) {
      setBookingModalInitialData(initialData);
    } else {
      setBookingModalInitialData({});
    }
    setIsBookingModalOpen(true);
  };

  const handleBookVehicle = (vehicleName: string) => {
    handleOpenBooking({ vehiclePreference: vehicleName });
  };

  const handleBookRoute = (route: string) => {
    handleOpenBooking({ destination: route });
  };

  const handleBookService = (serviceTitle: string) => {
    handleOpenBooking({ travelType: serviceTitle });
  };

  const handleBookTour = (tourTitle: string) => {
    handleOpenBooking({
      travelType: 'Tour Package',
      destination: tourTitle
    });
  };

  const handleScrollToPlanner = () => {
    const el = document.getElementById('tour-planner');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToBooking = () => {
    const el = document.getElementById('quick-booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      handleOpenBooking();
    }
  };

  const handleQuoteSubmitted = (data: BookingFormData) => {
    setGeneratedQuoteData(data);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-amber-500 selection:text-white relative">
      
      {/* Top Sticky Navigation Header */}
      <Header onOpenBookingModal={() => handleOpenBooking()} />

      {/* Main Page Sections */}
      <main>
        {/* 1. Hero Section with Primary / Secondary / Third CTAs */}
        <HeroSection
          onOpenBookingModal={() => handleOpenBooking()}
          onExploreFleet={() => {
            const el = document.getElementById('vehicles');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* 2. Quick Booking Widget immediately below hero */}
        <QuickBookingWidget onQuoteGenerated={handleQuoteSubmitted} />

        {/* 3. Core Travel Services */}
        <ServicesSection
          onSelectService={(service) => setSelectedService(service)}
          onBookService={handleBookService}
        />

        {/* 4. Vehicle Fleet (Sedan, Ertiga, Innova Crysta, Tempo Traveller) */}
        <FleetSection onSelectVehicleForBooking={handleBookVehicle} />

        {/* 5. Popular Destinations from Pune (With detail modal) */}
        <DestinationsSection
          onSelectDestination={(dest) => setSelectedDestination(dest)}
          onBookDestination={handleBookRoute}
        />

        {/* 6. Curated Tour Packages (Maharashtra & Pilgrimage) */}
        <TourPackagesSection
          onSelectTourForBooking={handleBookTour}
          onOpenCustomPlanner={handleScrollToPlanner}
        />

        {/* 7. Interactive Custom Tour Planner */}
        <TourPlannerWidget />

        {/* 8. Trust Pillars / Why Choose Us */}
        <WhyChooseUs onOpenBookingModal={() => handleOpenBooking()} />

        {/* 9. How Booking Works (4-Step Process) */}
        <HowItWorksSection onOpenBookingModal={() => handleOpenBooking()} />

        {/* 10. Traveller Reviews & Star Ratings */}
        <ReviewsSection />

        {/* 11. Travel Moments & Fleet Photo Gallery */}
        <GallerySection />

        {/* 12. About Mauli Tours & Travels */}
        <AboutSection onOpenBookingModal={() => handleOpenBooking()} />

        {/* 13. Local Presence & Google Maps in PCMC/Pune */}
        <GoogleMapsSection />

        {/* 14. Searchable Frequently Asked Questions */}
        <FaqSection />

        {/* 15. Contact Section with Inquiry Form */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer onOpenBookingModal={handleOpenBooking} />

      {/* Mobile Sticky Conversion Bottom Bar (Call, WhatsApp, Book, Location) */}
      <MobileStickyBottomBar onOpenBookingModal={() => handleOpenBooking()} />

      {/* Modals */}
      {selectedDestination && (
        <DestinationDetailModal
          destination={selectedDestination}
          onClose={() => setSelectedDestination(null)}
          onBookRoute={handleBookRoute}
        />
      )}

      {selectedService && (
        <ServiceDetailModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
          onBookService={handleBookService}
        />
      )}

      <QuickBookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        initialData={bookingModalInitialData}
        onSubmitQuote={handleQuoteSubmitted}
      />

      {generatedQuoteData && (
        <QuoteSummaryModal
          quoteData={generatedQuoteData}
          onClose={() => setGeneratedQuoteData(null)}
        />
      )}

    </div>
  );
}
