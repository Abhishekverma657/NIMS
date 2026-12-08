'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getDoctorsList, getDoctorById, bookOpdAppointment } from '../services/doctorService.js';
import { isDoctorMatch, getDoctorSlug } from '../utils/doctorSlug.js';

export { getDoctorSlug, isDoctorMatch, DoctorContext };

const DOCTORS_CACHE_KEY = 'nims_doctors_cache_v1';
const DOCTORS_CACHE_TTL_MS = 5 * 60 * 1000;

function readCachedDoctors() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(DOCTORS_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && Array.isArray(parsed.data) && parsed.data.length > 0) {
      if (!parsed.ts || Date.now() - parsed.ts < DOCTORS_CACHE_TTL_MS) {
        return parsed.data;
      }
    }
  } catch {
    // Ignore storage errors
  }
  return null;
}

function writeCachedDoctors(list) {
  if (typeof window === 'undefined' || !Array.isArray(list) || list.length === 0) return;
  try {
    // Strip rawBackendData to keep sessionStorage lean
    const compact = list.map(({ rawBackendData, ...rest }) => rest);
    window.sessionStorage.setItem(DOCTORS_CACHE_KEY, JSON.stringify({ ts: Date.now(), data: compact }));
  } catch {
    // Ignore quota/storage errors
  }
}

const DoctorContext = createContext({
  doctors: [],
  loading: false,
  error: null,
  refreshDoctors: () => {},
  getDoctor: () => null,
  fetchDoctor: async () => null,
  bookAppointment: async () => ({ success: false })
});

export function DoctorProvider({ children }) {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadDoctors = useCallback(async ({ silent = false } = {}) => {
    try {
      if (!silent) setLoading(true);
      setError(null);
      const list = await getDoctorsList();
      if (Array.isArray(list) && list.length > 0) {
        setDoctors(list);
        writeCachedDoctors(list);
      }
    } catch (err) {
      console.error('Error loading doctors in DoctorContext:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const cached = readCachedDoctors();
    if (cached) {
      setDoctors(cached);
      setLoading(false);
      // Refresh silently in background so any admin updates still sync
      loadDoctors({ silent: true });
    } else {
      loadDoctors();
    }
  }, [loadDoctors]);

  const doctorsRef = React.useRef(doctors);
  useEffect(() => {
    doctorsRef.current = doctors;
  }, [doctors]);

  // Synchronous lookup from memory using robust slug & ID matching (stable reference)
  const getDoctor = useCallback((idOrSlug) => {
    if (!idOrSlug) return null;
    return doctorsRef.current.find(d => isDoctorMatch(d, idOrSlug)) || null;
  }, []);

  // Asynchronous fetch (fetches fresh from API to capture latest admin updates)
  const fetchDoctor = useCallback(async (idOrSlug) => {
    try {
      const fetched = await getDoctorById(idOrSlug);
      if (fetched) {
        setDoctors(prev => {
          const idx = prev.findIndex(d => isDoctorMatch(d, idOrSlug) || d.id === fetched.id || d._id === fetched._id);
          if (idx !== -1) {
            const next = [...prev];
            next[idx] = { ...next[idx], ...fetched };
            return next;
          }
          return [fetched, ...prev];
        });
        return fetched;
      }
    } catch (e) {
      console.warn('fetchDoctor failed for', idOrSlug, e);
    }
    return getDoctor(idOrSlug);
  }, [getDoctor]);

  const handleBookAppointment = useCallback(async (bookingData) => {
    return await bookOpdAppointment(bookingData);
  }, []);

  return (
    <DoctorContext.Provider
      value={{
        doctors,
        loading,
        error,
        refreshDoctors: loadDoctors,
        getDoctor,
        fetchDoctor,
        bookAppointment: handleBookAppointment
      }}
    >
      {children}
    </DoctorContext.Provider>
  );
}

export function useDoctors() {
  const context = useContext(DoctorContext);
  if (!context) {
    throw new Error('useDoctors must be used within a DoctorProvider');
  }
  return context;
}
