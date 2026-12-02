import { useState } from 'react';
import AdminBookingsView from './components/AdminBookingsView';
import BookingModal from './components/BookingModal';
import BrandStripSection from './components/BrandStripSection';
import ContactsSection from './components/ContactsSection';
import FaqSection from './components/FaqSection';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import PackagesSection from './components/PackagesSection';
import ReviewsSection from './components/ReviewsSection';
import ServicesListSection from './components/ServicesListSection';
import StepsSection from './components/StepsSection';
import SystemPickerSection from './components/SystemPickerSection';
import WorksGallerySection from './components/WorksGallerySection';

export default function App() {
  const [bookingState, setBookingState] = useState<{
    isOpen: boolean;
    service?: string;
    price?: string;
  }>({ isOpen: false });

  const isAdminMode =
    typeof window !== 'undefined' &&
    new URLSearchParams(window.location.search).get('admin') === '1';

  if (isAdminMode) {
    return <AdminBookingsView />;
  }

  function openBooking(presetService?: string, presetPrice?: string) {
    setBookingState({
      isOpen: true,
      service: presetService,
      price: presetPrice,
    });
  }

  return (
    <div className="min-h-screen bg-[#030304] text-white">
      <Header onOpenBooking={openBooking} />

      <main>
        <HeroSection onOpenBooking={openBooking} />
        <PackagesSection onOpenBooking={openBooking} />
        <ServicesListSection onOpenBooking={openBooking} />
        <BrandStripSection />
        <SystemPickerSection onOpenBooking={openBooking} />
        <WorksGallerySection onOpenBooking={openBooking} />
        <StepsSection />
        <ReviewsSection />
        <FaqSection />
        <ContactsSection onOpenBooking={openBooking} />
      </main>

      <BookingModal
        isOpen={bookingState.isOpen}
        initialService={bookingState.service}
        initialPrice={bookingState.price}
        onClose={() => setBookingState({ isOpen: false })}
      />
    </div>
  );
}
