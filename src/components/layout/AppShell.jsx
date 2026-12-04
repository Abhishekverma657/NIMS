'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { PhoneCall } from 'lucide-react';
import Topbar from '../common/Topbar';
import Navbar from '../common/Navbar';
import Footer from '../common/Footer';
import BookingDrawer from '../booking/BookingDrawer';
import PackageBookingModal from '../booking/PackageBookingModal';
import VacanciesModal from '../vacancies/VacanciesModal';
import { DoctorProvider } from '../../context/DoctorContext';
import { BookingProvider, useBooking } from '../../context/BookingContext';

function ScrollToTop() {
  const pathname = usePathname();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function RouteProgressBar() {
  const pathname = usePathname();
  const [isNavigating, setIsNavigating] = useState(false);

  useEffect(() => {
    setIsNavigating(true);
    const timer = setTimeout(() => setIsNavigating(false), 450);
    return () => clearTimeout(timer);
  }, [pathname]);

  if (!isNavigating) return null;
  return <div className="route-progress-bar" />;
}

function FloatingHelpline() {
  const pathname = usePathname() || '';
  const isCareersPage =
    pathname.startsWith('/careers') ||
    pathname.startsWith('/career') ||
    pathname.startsWith('/vacancies') ||
    pathname.startsWith('/vacancy');

  if (isCareersPage) return null;

  return (
    <motion.a
      href="tel:0141-2388999"
      className="floating-helpline-hub"
      title="24x7 Emergency & OPD Helpline"
      initial={{ scale: 0.85, opacity: 0, y: 20 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      whileHover={{ scale: 1.05, y: -3, boxShadow: '0 16px 36px rgba(189, 23, 28, 0.35)' }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 380, damping: 22 }}
    >
      <div
        className="hub-icon-circle"
        style={{
          width: '38px',
          height: '38px',
          borderRadius: '50%',
          background: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--color-surface-strong)',
          boxShadow: '0 2px 10px rgba(0,0,0,0.25)',
          flexShrink: 0,
        }}
      >
        <PhoneCall size={19} />
      </div>
      <div className="hub-text-wrap" style={{ textAlign: 'left', lineHeight: 1.15 }}>
        <div
          className="hub-sub-label"
          style={{
            fontSize: '0.68rem',
            fontWeight: 800,
            color: 'var(--nims-gold)',
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
          }}
        >
          <span className="pulse-dot pulse-dot-orange" style={{ marginRight: '5px', verticalAlign: 'middle' }} />
          24×7 EMERGENCY &amp; OPD
        </div>
        <div
          className="hub-num"
          style={{ fontSize: '1.02rem', fontWeight: 900, color: '#ffffff', letterSpacing: '0.02em' }}
        >
          0141-23 88 999
        </div>
      </div>
    </motion.a>
  );
}

function AppShellInner({ children }) {
  const {
    bookingOpen,
    bookingPrefill,
    vacanciesOpen,
    packageModalOpen,
    selectedPackage,
    openBooking,
    closeBooking,
    closePackageBooking,
    openVacancies,
    closeVacancies,
  } = useBooking();

  return (
    <>
      <ScrollToTop />
      <RouteProgressBar />
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', position: 'relative' }}>
        <Topbar onOpenVacancies={openVacancies} />
        <Navbar onOpenBooking={() => openBooking()} />

        <main style={{ flex: 1 }}>
          <Suspense fallback={<div style={{ minHeight: '60vh' }} />}>
            {children}
          </Suspense>
        </main>

        <Footer
          onOpenBooking={() => openBooking()}
          onOpenVacancies={openVacancies}
        />

        <BookingDrawer
          isOpen={bookingOpen}
          onClose={closeBooking}
          prefill={bookingPrefill}
        />

        <PackageBookingModal
          isOpen={packageModalOpen}
          onClose={closePackageBooking}
          initialPackage={selectedPackage}
        />

        <VacanciesModal
          isOpen={vacanciesOpen}
          onClose={closeVacancies}
        />

        <FloatingHelpline />
      </div>
    </>
  );
}

export default function AppShell({ children }) {
  return (
    <DoctorProvider>
      <BookingProvider>
        <AppShellInner>{children}</AppShellInner>
      </BookingProvider>
    </DoctorProvider>
  );
}
