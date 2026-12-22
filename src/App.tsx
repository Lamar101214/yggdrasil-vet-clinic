import { useState } from 'react';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { Services } from './components/sections/Services';
import { Species } from './components/sections/Species';
import { About } from './components/sections/About';
import { Reviews } from './components/sections/Reviews';
import { BookingModal } from './components/modals/BookingModal';
import { VideoModal } from './components/modals/VideoModal';
import { AdminLogin } from './pages/AdminLogin';
import { AdminDashboard } from './pages/AdminDashboard';
import { ScrollReveal } from './components/ui/ScrollReveal';

export default function App() {
  const [view, setView] = useState<'public' | 'admin'>(
    window.location.pathname.startsWith('/admin') ? 'admin' : 'public'
  );
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingService, setBookingService] = useState('General Check-up');
  const [videoOpen, setVideoOpen] = useState(false);

  const openBooking = (service = 'General Check-up') => {
    setBookingService(service);
    setBookingOpen(true);
  };

  const goToPublicSite = () => {
    window.history.pushState({}, '', '/');
    setView('public');
  };

  if (view === 'admin') {
    if (!isAdminLoggedIn) {
      return (
        <AdminLogin
          onLoginSuccess={() => setIsAdminLoggedIn(true)}
          onBackToSite={goToPublicSite}
        />
      );
    }

    return <AdminDashboard onBackToSite={goToPublicSite} />;
  }

  return (
    <div className="min-h-screen bg-[#EFFDF0] text-gray-900">
      {/* Full-viewport Hero Block */}
      <div className="min-h-screen lg:h-screen flex flex-col lg:overflow-hidden relative">
        <Header onBookClick={() => openBooking('General Check-up')} />
        <Hero onOpenBooking={openBooking} onOpenVideo={() => setVideoOpen(true)} />
      </div>

      {/* Scrollable Sections */}
      <ScrollReveal>
        <Services onBookService={openBooking} />
      </ScrollReveal>

      <ScrollReveal>
        <Species onBookSpecies={openBooking} />
      </ScrollReveal>

      <ScrollReveal>
        <About onBookClick={() => openBooking('General Check-up')} />
      </ScrollReveal>

      <ScrollReveal>
        <Reviews onOpenVideo={() => setVideoOpen(true)} />
      </ScrollReveal>

      <ScrollReveal>
        <Footer />
      </ScrollReveal>

      <BookingModal
        isOpen={bookingOpen}
        initialService={bookingService}
        onClose={() => setBookingOpen(false)}
      />

      <VideoModal
        isOpen={videoOpen}
        onClose={() => setVideoOpen(false)}
      />
    </div>
  );
}