'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Link } from '../../utils/routerCompat';
import { Calendar, Clock, MapPin, CheckCircle2, ArrowRight, User } from 'lucide-react';
import { getDoctorSlug } from '../../utils/doctorSlug.js';

export default function DoctorCard({ doctor, onBook }) {
  const doctorSlug = getDoctorSlug(doctor) || doctor.id;
  const isDummyImage = !doctor.image || 
    doctor.image.includes('unsplash') || 
    doctor.image.includes('male-doc') || 
    doctor.image.includes('female-doc');
  const imageSrc = isDummyImage ? '/assets/icons/doctor-placeholder.svg' : doctor.image;
  const isPlaceholder = imageSrc.includes('doctor-placeholder.svg');

  return (
    <motion.div
      className="nims-doctor-card"
      whileHover={{
        y: -5,
        boxShadow: '0 20px 42px rgba(35, 32, 33, 0.12)',
        borderColor: 'rgba(189, 23, 28, 0.35)'
      }}
      transition={{ type: 'spring', stiffness: 360, damping: 24 }}
    >
      {/* Photo Column */}
      <div className="doctor-photo-wrap">
        <Link to={`/doctor/${doctorSlug}`} style={{ display: 'block', height: '100%', width: '100%' }}>
          <img
            src={imageSrc}
            alt={doctor.name}
            className={`doctor-photo ${isPlaceholder ? 'doctor-photo-placeholder' : ''}`}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.src = "/assets/icons/doctor-placeholder.svg";
              e.currentTarget.classList.add('doctor-photo-placeholder');
            }}
          />
        </Link>
        
        {/* Verified Badge (Compact) */}
        <div className="doctor-verified-badge" title="NIMS Verified Super Specialist">
          <CheckCircle2 size={10} color="#ffffff" />
          <span>Verified</span>
        </div>
      </div>

      {/* Info Column */}
      <div className="doctor-info-wrap">
        <div>
          {/* Department Badge */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.45rem' }}>
            <span className="badge-pill badge-navy" style={{ fontSize: '0.72rem', padding: '0.2rem 0.65rem' }}>
              {doctor.department}
            </span>
          </div>

          {/* Doctor Name */}
          <Link to={`/doctor/${doctorSlug}`} style={{ textDecoration: 'none' }}>
            <h3 className="doctor-name" style={{ color: 'var(--nims-navy)', transition: 'color 0.2s ease' }} onMouseOver={(e) => e.target.style.color = 'var(--nims-orange)'} onMouseOut={(e) => e.target.style.color = 'var(--nims-navy)'}>
              {doctor.name}
            </h3>
          </Link>

          {/* Designation */}
          {doctor.title ? (
            <div className="doctor-title">
              {doctor.title}
            </div>
          ) : null}

          {/* Qualifications */}
          {doctor.qualification ? (
            <div className="doctor-qual">
              {doctor.qualification}
            </div>
          ) : null}
        </div>

        {/* Schedule & Location Box */}
        {(doctor.opdSchedule || doctor.roomNo) ? (
          <div className="doctor-schedule-box">
            {doctor.opdSchedule ? (
              <div className="schedule-item">
                <Clock size={14} color="var(--nims-orange)" style={{ flexShrink: 0 }} />
                <span><b>OPD:</b> {doctor.opdSchedule}</span>
              </div>
            ) : null}
            {doctor.roomNo ? (
              <div className="schedule-item">
                <MapPin size={14} color="var(--nims-navy)" style={{ flexShrink: 0 }} />
                <span>{doctor.roomNo}</span>
              </div>
            ) : null}
          </div>
        ) : null}

        {/* CTA Button */}
        <div style={{ display: 'flex', gap: '0.5rem', marginTop: 'auto' }}>
          <Link 
            to={`/doctor/${doctorSlug}`} 
            className="btn btn-outline" 
            style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.4rem', padding: '0.65rem 0', fontSize: '0.85rem' }}
          >
            <User size={15} />
            <span>Profile</span>
          </Link>
          
          {doctor.isOpdAvailable !== false && (
            <motion.button
              onClick={() => onBook(doctor)}
              className="btn btn-primary"
              style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.4rem', padding: '0.65rem 0', fontSize: '0.85rem', background: 'var(--nims-orange)', border: 'none' }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
            >
              <Calendar size={15} />
              <span>Book</span>
            </motion.button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
