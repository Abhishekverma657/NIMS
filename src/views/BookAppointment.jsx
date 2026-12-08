'use client';

import React, { useEffect } from 'react';
import { Calendar, Ambulance, FlaskConical, PhoneCall, ShieldCheck, ArrowRight } from 'lucide-react';
import { Link } from '../utils/routerCompat';
import { useBooking } from '../context/BookingContext';

export default function BookAppointment() {
  const { bookingOpen, openBooking } = useBooking();

  useEffect(() => {
    if (!bookingOpen) {
      openBooking();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section
      style={{
        minHeight: '72vh',
        background: 'linear-gradient(180deg, #f8fafc 0%, #ffffff 100%)',
        padding: '4rem 1.25rem',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      <div className="container" style={{ maxWidth: '960px', margin: '0 auto' }}>
        <div
          style={{
            background: '#ffffff',
            borderRadius: '24px',
            border: '1px solid #e2e8f0',
            padding: '2.75rem 2rem',
            boxShadow: '0 20px 50px rgba(15, 23, 42, 0.06)',
            textAlign: 'center',
          }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              background: 'rgba(189, 23, 28, 0.1)',
              color: '#bd171c',
              fontWeight: 700,
              fontSize: '0.82rem',
              padding: '0.35rem 0.9rem',
              borderRadius: '9999px',
              marginBottom: '1rem',
            }}
          >
            <ShieldCheck size={15} />
            NIMS HOSPITAL JAIPUR — ONLINE BOOKING
          </span>

          <h1
            style={{
              fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)',
              fontWeight: 800,
              color: '#172a34',
              margin: '0 0 0.75rem 0',
            }}
          >
            Book Your OPD Appointment Online
          </h1>

          <p
            style={{
              color: '#475569',
              fontSize: '1rem',
              maxWidth: '620px',
              margin: '0 auto 2rem auto',
              lineHeight: 1.6,
            }}
          >
            Consult 500+ super-specialists across 30+ departments at NIMS Hospital Jaipur.
            Select your department, preferred doctor, and time slot in seconds.
          </p>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '0.85rem',
              justifyContent: 'center',
              marginBottom: '2.25rem',
            }}
          >
            <button
              type="button"
              onClick={() => openBooking()}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: '#bd171c',
                color: '#ffffff',
                border: 'none',
                padding: '0.9rem 1.75rem',
                borderRadius: '12px',
                fontWeight: 700,
                fontSize: '1rem',
                cursor: 'pointer',
              }}
            >
              <Calendar size={18} />
              <span>Book OPD Appointment</span>
              <ArrowRight size={16} />
            </button>

            <Link
              href="/tatkaal-booking"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: '#172a34',
                color: '#ffffff',
                padding: '0.9rem 1.5rem',
                borderRadius: '12px',
                fontWeight: 700,
                fontSize: '0.95rem',
                textDecoration: 'none',
              }}
            >
              <Ambulance size={18} />
              <span>ICU &amp; Ambulance (Tatkaal Seva)</span>
            </Link>

            <Link
              href="/health-packages"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                background: '#f1f5f9',
                color: '#0f172a',
                border: '1px solid #cbd5e1',
                padding: '0.9rem 1.5rem',
                borderRadius: '12px',
                fontWeight: 700,
                fontSize: '0.95rem',
                textDecoration: 'none',
              }}
            >
              <FlaskConical size={18} />
              <span>Health Checkup Packages</span>
            </Link>
          </div>

          <div style={{ fontSize: '0.9rem', color: '#64748b' }}>
            <PhoneCall size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '6px' }} />
            OPD Desk: <strong>+91 7412048766</strong> &nbsp;|&nbsp; 24×7 Emergency:{' '}
            <a href="tel:0141-2388999" style={{ color: '#bd171c', fontWeight: 700, textDecoration: 'none' }}>
              0141-23 88 999
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
