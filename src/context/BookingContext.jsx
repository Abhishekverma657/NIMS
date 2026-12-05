'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useRouter, usePathname } from 'next/navigation';

const BookingContext = createContext(null);

export function BookingProvider({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingPrefill, setBookingPrefill] = useState(null);
  const [vacanciesOpen, setVacanciesOpen] = useState(false);
  const [packageModalOpen, setPackageModalOpen] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('opdPayment') === 'success') {
        setBookingOpen(true);
      }
    }
  }, []);

  const openPackageBooking = useCallback((pkg) => {
    setSelectedPackage(pkg || null);
    setPackageModalOpen(true);
  }, []);

  const openBooking = useCallback((prefillData) => {
    if (prefillData && (prefillData.tests || prefillData.testsCount || prefillData.isPackage)) {
      openPackageBooking(prefillData);
      return;
    }

    if (prefillData) {
      if (typeof prefillData === 'string') {
        setBookingPrefill({ speciality: prefillData });
      } else if (prefillData.id && (prefillData.specialityId || prefillData.department)) {
        setBookingPrefill({
          doctor: prefillData,
          speciality: prefillData.specialityId || undefined,
        });
      } else {
        setBookingPrefill(prefillData);
      }
    } else {
      setBookingPrefill(null);
    }
    setBookingOpen(true);
    if (pathname !== '/book-appointment') {
      router.push('/book-appointment');
    }
  }, [openPackageBooking, pathname, router]);

  const closeBooking = useCallback(() => {
    setBookingOpen(false);
    setBookingPrefill(null);
  }, []);

  const openVacancies = useCallback(() => setVacanciesOpen(true), []);
  const closeVacancies = useCallback(() => setVacanciesOpen(false), []);
  const closePackageBooking = useCallback(() => setPackageModalOpen(false), []);

  return (
    <BookingContext.Provider
      value={{
        bookingOpen,
        bookingPrefill,
        vacanciesOpen,
        packageModalOpen,
        selectedPackage,
        openBooking,
        closeBooking,
        openPackageBooking,
        closePackageBooking,
        openVacancies,
        closeVacancies,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) {
    throw new Error('useBooking must be used within a BookingProvider');
  }
  return ctx;
}
