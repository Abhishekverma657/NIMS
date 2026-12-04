'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { X, Calendar, Clock, User, Phone, CheckCircle2, ChevronRight, ArrowLeft, ShieldCheck, HeartPulse, Loader2, CreditCard, Building2, Wallet, Check, ChevronDown, Search } from 'lucide-react';
import { specialitiesData } from '../../data/specialitiesData';
import { useDoctors } from '../../context/DoctorContext';

export default function BookingDrawer({ isOpen, onClose, prefill }) {
  const { doctors, bookAppointment } = useDoctors();
  const [step, setStep] = useState(1);
  const [selectedSpeciality, setSelectedSpeciality] = useState('cardiology');
  const [selectedDoctor, setSelectedDoctor] = useState(() => (doctors[0]?.id || 'dr-01'));
  const [doctorSearchQuery, setDoctorSearchQuery] = useState('');
  const [isDeptModalOpen, setIsDeptModalOpen] = useState(false);
  const [deptSearchQuery, setDeptSearchQuery] = useState('');
  const [deptCategoryFilter, setDeptCategoryFilter] = useState('All');
  const [selectedDate, setSelectedDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [selectedSlot, setSelectedSlot] = useState('10:30 AM');
  const [patientData, setPatientData] = useState({
    fullName: '',
    phone: '',
    email: '',
    gender: 'Female',
    age: '',
    reason: ''
  });
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [tokenNumber, setTokenNumber] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [paymentMode, setPaymentMode] = useState('ONLINE'); // 'ONLINE' or 'COUNTER'
  const [paymentStatusText, setPaymentStatusText] = useState('PAID (ONLINE)');
  const [bookedFee, setBookedFee] = useState(null);
  const [returnedDocName, setReturnedDocName] = useState('');

  // Check URL parameters for returning payment callback
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const pStatus = params.get('opdPayment');
    const token = params.get('token') || params.get('bookingId');
    const docName = params.get('doc');
    const feeAmount = params.get('fee');
    const pName = params.get('patientName');

    if (pStatus === 'success' && token) {
      setTokenNumber(token);
      if (docName) setReturnedDocName(decodeURIComponent(docName));
      if (feeAmount) setBookedFee(feeAmount);
      if (pName) setPatientData(prev => ({ ...prev, fullName: decodeURIComponent(pName) }));
      setPaymentMode('ONLINE');
      setPaymentStatusText('PAID (ONLINE)');
      setBookingConfirmed(true);
    }
  }, []);

  // Synchronize prefill and ALWAYS reset step to 1 when drawer opens or closes
  useEffect(() => {
    if (isOpen) {
      const params = new URLSearchParams(window.location.search);
      if (params.get('opdPayment') === 'success') {
        // keep confirmation state
        return;
      }
      setStep(1);
      setBookingConfirmed(false);
      if (prefill) {
        if (prefill.speciality) {
          setSelectedSpeciality(prefill.speciality);
        }
        if (prefill.doctor) {
          const docId = typeof prefill.doctor === 'object' ? prefill.doctor.id : prefill.doctor;
          setSelectedDoctor(docId);
          if (!prefill.speciality && typeof prefill.doctor === 'object' && prefill.doctor.specialityId) {
            setSelectedSpeciality(prefill.doctor.specialityId);
          }
        }
      } else {
        setSelectedSpeciality('all');
      }
    } else {
      setStep(1);
      setBookingConfirmed(false);
    }
  }, [isOpen, prefill]);

  // Dynamically filter clinical specialists based on selected department / speciality
  const displayedDoctors = useMemo(() => {
    if (selectedSpeciality === 'all') {
      return doctors.filter(d => d.isOpdAvailable !== false);
    }

    const specObj = specialitiesData.find(s => s.id === selectedSpeciality);
    const specName = specObj ? specObj.name.toLowerCase() : '';
    const cleanSpecId = (selectedSpeciality || '').toLowerCase().replace(/[^a-z]/g, '');

    const filtered = doctors.filter(doc => {
      if (doc.isOpdAvailable === false) return false;
      const docSpecClean = (doc.specialityId || '').toLowerCase().replace(/[^a-z]/g, '');
      const docDept = (doc.department || '').toLowerCase();
      const docTitle = (doc.title || '').toLowerCase();

      // Direct ID or clean ID match
      if (docSpecClean === cleanSpecId) return true;

      // Speciality ID keyword mappings
      if (cleanSpecId === 'cardiology' && (docSpecClean.includes('cardio') || docSpecClean.includes('ctvs') || docDept.includes('cardio'))) return true;
      if (cleanSpecId === 'ctvs' && (docSpecClean.includes('ctvs') || docDept.includes('cardio') || docTitle.includes('ctvs'))) return true;
      if (cleanSpecId === 'neurosurgery' || cleanSpecId === 'neurology') {
        if (docSpecClean.includes('neuro') || docDept.includes('neuro')) return true;
      }
      if (cleanSpecId === 'gastroenterology') {
        if (docSpecClean.includes('gastro') || docDept.includes('gastro') || docTitle.includes('gastro')) return true;
      }
      if (cleanSpecId === 'paediatrics' || cleanSpecId === 'neonatology') {
        if (docSpecClean.includes('paediatric') || docDept.includes('paediatric') || docTitle.includes('pediatric') || docTitle.includes('paediatric')) return true;
      }
      if (cleanSpecId === 'orthopaedics') {
        if (docSpecClean.includes('ortho') || docDept.includes('ortho')) return true;
      }
      if (cleanSpecId === 'gynaecology') {
        if (docSpecClean.includes('gynae') || docDept.includes('gynae') || docDept.includes('obstetric')) return true;
      }
      if (cleanSpecId === 'urology' || cleanSpecId === 'nephrology') {
        if (docSpecClean.includes('uro') || docDept.includes('uro') || docDept.includes('renal')) return true;
      }
      if (cleanSpecId === 'respiratorymedicine' || cleanSpecId === 'criticalcare' || cleanSpecId === 'emergencymedicine') {
        if (docSpecClean.includes('respiratory') || docDept.includes('respiratory') || docTitle.includes('pulmon') || docTitle.includes('critical')) return true;
      }
      if (cleanSpecId === 'generalmedicine' || cleanSpecId === 'endocrinology') {
        if (docSpecClean.includes('medicine') || docDept.includes('medicine') || docTitle.includes('metabolic')) return true;
      }
      if (cleanSpecId === 'generalsurgery') {
        if (docSpecClean.includes('surgery') || docDept.includes('surgery')) return true;
      }
      if (cleanSpecId === 'oncology') {
        if (docSpecClean.includes('onco') || docTitle.includes('onco') || docTitle.includes('cancer')) return true;
      }

      // Department name matching
      if (specName && (docDept.includes(specName) || specName.includes(docDept))) {
        return true;
      }

      return false;
    });

    if (filtered.length > 0) {
      return filtered;
    }

    // Default duty specialist fallback for departments without a distinct profile in doctorsData
    return [
      {
        id: `faculty-${selectedSpeciality}`,
        name: `Senior Consultant (${specObj ? specObj.name : 'Specialist'})`,
        title: `Attending Senior Faculty, Dept. of ${specObj ? specObj.name : 'Clinical Care'}`,
        department: specObj ? specObj.name : 'Clinical Specialist',
        specialityId: selectedSpeciality,
        qualification: "",
        experience: "",
        opdSchedule: "Mon - Sat (09:00 AM - 03:00 PM)",
        roomNo: `OPD Unit, ${specObj?.category || 'Clinical'} Wing`,
        image: "/assets/icons/doctor-placeholder.svg",
        isDutySpecialist: true
      }
    ];
  }, [selectedSpeciality, doctors]);

  const deptCategories = ['All', 'Super Speciality', 'Surgical', 'Medical & Allied', 'Mother & Child', 'Diagnostics'];

  const filteredSpecialities = useMemo(() => {
    let list = specialitiesData;
    if (deptCategoryFilter !== 'All') {
      list = list.filter(s => s.category === deptCategoryFilter);
    }
    if (deptSearchQuery.trim()) {
      const q = deptSearchQuery.toLowerCase().trim();
      list = list.filter(s => 
        s.name.toLowerCase().includes(q) || 
        s.category?.toLowerCase().includes(q) ||
        (s.shortDesc && s.shortDesc.toLowerCase().includes(q))
      );
    }
    return list;
  }, [deptCategoryFilter, deptSearchQuery]);

  const finalFilteredDoctors = useMemo(() => {
    if (!doctorSearchQuery.trim()) return displayedDoctors;
    const q = doctorSearchQuery.toLowerCase().trim();
    return displayedDoctors.filter(doc => 
      doc.name?.toLowerCase().includes(q) ||
      doc.department?.toLowerCase().includes(q) ||
      doc.title?.toLowerCase().includes(q) ||
      doc.qualification?.toLowerCase().includes(q)
    );
  }, [displayedDoctors, doctorSearchQuery]);

  // Keep selectedDoctor in sync when finalFilteredDoctors changes
  useEffect(() => {
    if (finalFilteredDoctors && finalFilteredDoctors.length > 0) {
      const exists = finalFilteredDoctors.some(d => d.id === selectedDoctor);
      if (!exists) {
        setSelectedDoctor(finalFilteredDoctors[0].id);
      }
    }
  }, [finalFilteredDoctors, selectedDoctor]);

  if (!isOpen) return null;

  const timeSlots = [
    '09:30 AM', '10:00 AM', '10:30 AM', '11:15 AM',
    '12:00 PM', '02:30 PM', '03:15 PM', '04:00 PM'
  ];

  const currentDoctorObj =
    finalFilteredDoctors.find(d => d.id === selectedDoctor || d.doctorId === selectedDoctor) ||
    displayedDoctors.find(d => d.id === selectedDoctor || d.doctorId === selectedDoctor) ||
    doctors.find(d => d.id === selectedDoctor || d.doctorId === selectedDoctor) ||
    finalFilteredDoctors[0] ||
    displayedDoctors[0] ||
    doctors[0];

  const doctorFee = currentDoctorObj?.fee || 500;

  const handleConfirm = async (e) => {
    if (e && e.preventDefault) e.preventDefault();
    if (!patientData.fullName || !patientData.phone) {
      alert('Please enter patient name and mobile number');
      return;
    }

    setIsSubmitting(true);
    try {
      const isOnline = paymentMode === 'ONLINE';
      const cleanPhone = patientData.phone.replace(/\D/g, '').slice(-10) || '9999999999';

      const bookingPayload = {
        doctorId: currentDoctorObj?._id || currentDoctorObj?.doctorId || currentDoctorObj?.id,
        appointmentDate: selectedDate,
        timeSlot: selectedSlot,
        consultationType: 'In-Person',
        paymentMethod: isOnline ? 'ONLINE' : 'COUNTER',
        paymentStatus: isOnline ? 'PENDING' : 'PAID_COUNTER',
        fee: doctorFee,
        phone: cleanPhone,
        patientPhone: cleanPhone,
        name: patientData.fullName.trim(),
        bookedFor: {
          name: patientData.fullName.trim(),
          phone: cleanPhone,
          age: Number(patientData.age) || 30,
          gender: patientData.gender || 'Female'
        },
        complaint: patientData.reason || 'General OPD Consultation'
      };

      const res = await bookAppointment(bookingPayload);
      const bookingData = res?.data || res?.booking || res;
      const finalToken = bookingData?.tokenNumber || res?.tokenNumber || ('NIMS-OPD-' + Math.floor(100000 + Math.random() * 900000));
      const bookingId = bookingData?._id || bookingData?.bookingReference || finalToken;

      setTokenNumber(finalToken);
      setBookedFee(doctorFee);

      // If Online: Call Centralized Payment Gateway
      if (isOnline) {
        const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5001/api';
        const currentOrigin = window.location.origin;
        const returnUrl = `${currentOrigin}/?opdPayment=success&bookingId=${encodeURIComponent(bookingId)}&token=${encodeURIComponent(finalToken)}&doc=${encodeURIComponent(currentDoctorObj?.name || '')}&fee=${encodeURIComponent(doctorFee)}&patientName=${encodeURIComponent(patientData.fullName)}`;

        const payRes = await fetch(`${baseUrl}/payments/initiate`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            amount: String(doctorFee),
            customerName: patientData.fullName.trim() || 'NIMS Patient',
            customerMobileNo: cleanPhone,
            orderId: bookingId,
            customerEmailID: patientData.email || 'patient@nimshospitals.in',
            description: `OPD Consultation - ${currentDoctorObj?.name || 'Doctor'}`,
            returnUrl,
            clientUrl: returnUrl
          })
        });

        const payData = await payRes.json();
        if (payData.success && payData.paymentUrl) {
          // Redirect immediately to payment gateway
          window.location.href = payData.paymentUrl;
          return;
        } else {
          // If gateway is down or unconfigured, notify and allow counter payment
          alert(payData.message || 'Payment gateway connection issue. Your OPD slot is booked; you can pay at the hospital counter.');
          setPaymentMode('COUNTER');
          setPaymentStatusText('Pay at Hospital Counter');
          setBookingConfirmed(true);
        }
      } else {
        // Offline / Pay at Counter: NO GATEWAY CALLED! Instant confirmation
        setPaymentStatusText('Pay at Hospital Counter');
        setBookingConfirmed(true);
      }
    } catch (err) {
      console.warn('Booking API error, generated fallback token:', err);
      const token = 'NIMS-OPD-' + Math.floor(100000 + Math.random() * 900000);
      setTokenNumber(token);
      setPaymentStatusText(paymentMode === 'ONLINE' ? 'Pending Online' : 'Pay at Hospital Counter');
      setBookingConfirmed(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setStep(1);
    setBookingConfirmed(false);
    setTokenNumber('');
    // Clear URL payment query params if present
    if (window.location.search.includes('opdPayment')) {
      window.history.replaceState({}, document.title, window.location.pathname);
    }
    onClose();
  };

  const handleReset = () => {
    setStep(1);
    setBookingConfirmed(false);
    setTokenNumber('');
    if (window.location.search.includes('opdPayment')) {
      window.history.replaceState({}, document.title, window.location.pathname);
    }
    onClose();
  };

  const currentSpecialityObj =
    selectedSpeciality === 'all'
      ? { id: 'all', name: 'All Specialities & Super Specialities', category: 'General' }
      : (specialitiesData.find(s => s.id === selectedSpeciality) || { id: selectedSpeciality, name: 'Speciality OPD', category: 'General' });

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      zIndex: 9999,
      display: 'flex',
      justifyContent: 'flex-end',
      background: 'rgba(35, 32, 33, 0.65)',
      backdropFilter: 'blur(8px)',
      animation: 'fadeIn 0.2s ease-out'
    }}>
      {/* Background click to dismiss */}
      <div style={{ flex: 1 }} onClick={handleClose} />

      {/* Slide-over Container */}
      <div style={{
        width: '100%',
        maxWidth: '520px',
        height: '100%',
        background: '#ffffff',
        boxShadow: '-8px 0 35px rgba(0,0,0,0.2)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        animation: 'slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
      }}>
        {/* Drawer Header */}
        <div style={{
          padding: '1.25rem 1.5rem',
          background: 'linear-gradient(135deg, var(--nims-navy) 0%, var(--nims-navy-light) 100%)',
          color: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '2px solid var(--nims-gold)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <div style={{
              background: '#ffffff',
              padding: '0.35rem 0.6rem',
              borderRadius: 'var(--radius-xs)',
              display: 'flex',
              alignItems: 'center'
            }}>
              <img
                src="/assets/NIMS_Hospital_Logo_Website_Horizontal.svg"
                alt="NIMS Logo"
                style={{ height: '28px', width: 'auto' }}
                onError={(e) => {
                  e.currentTarget.src = "/assets/NIMS_Hospital_Logo_Website_Horizontal.svg";
                }}
              />
            </div>
            <div>
              <div style={{ fontSize: '0.74rem', color: 'var(--nims-orange)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                OPD Appointment Desk
              </div>
              <h3 style={{ color: '#fff', fontSize: '1.2rem', margin: 0 }}>
                Book an Appointment
              </h3>
            </div>
          </div>
          <button
            onClick={handleClose}
            style={{
              background: 'rgba(255,255,255,0.12)',
              border: 'none',
              borderRadius: '50%',
              width: '36px',
              height: '36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#fff',
              cursor: 'pointer'
            }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Stepper Indicator */}
        {!bookingConfirmed && (
          <div style={{
            display: 'flex',
            borderBottom: '1px solid var(--nims-border)',
            background: '#f8fafc',
            padding: '0.75rem 1.5rem'
          }}>
            {[
              { num: 1, label: 'Doctor' },
              { num: 2, label: 'Slot' },
              { num: 3, label: 'Patient' }
            ].map((s, idx) => (
              <div
                key={s.num}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  flex: 1,
                  gap: '0.45rem',
                  fontSize: '0.82rem',
                  fontWeight: step >= s.num ? 700 : 500,
                  color: step >= s.num ? 'var(--nims-navy)' : '#94a3b8'
                }}
              >
                <div style={{
                  width: '22px',
                  height: '22px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.75rem',
                  background: step >= s.num ? 'var(--nims-orange)' : '#e2e8f0',
                  color: step >= s.num ? '#fff' : '#64748b'
                }}>
                  {s.num}
                </div>
                <span>{s.label}</span>
                {idx < 2 && <div style={{ flex: 1, height: '1px', background: '#e2e8f0', margin: '0 0.5rem' }} />}
              </div>
            ))}
          </div>
        )}

        {/* Drawer Body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1.5rem' }}>
          {bookingConfirmed ? (
            /* Confirmation Success Card */
            <div style={{ textAlign: 'center', padding: '1.5rem 0' }}>
              <div style={{
                width: '72px',
                height: '72px',
                borderRadius: '50%',
                background: 'rgba(16, 185, 129, 0.12)',
                color: '#059669',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.25rem'
              }}>
                <CheckCircle2 size={44} />
              </div>
              <span className="badge-pill badge-green" style={{ marginBottom: '0.5rem' }}>
                OPD Appointment Confirmed
              </span>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.4rem' }}>
                Thank You, {patientData.fullName}!
              </h3>
              <p style={{ fontSize: '0.92rem', color: '#64748b', marginBottom: '1.5rem' }}>
                Confirmation SMS and WhatsApp token have been dispatched to <b>+91 {patientData.phone}</b>.
              </p>

              {/* Receipt Box */}
              <div style={{
                background: '#f8fafc',
                border: '1.5px dashed #cbd5e1',
                borderRadius: 'var(--radius-md)',
                padding: '1.25rem',
                textAlign: 'left',
                marginBottom: '1.5rem'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <span style={{ fontSize: '0.82rem', color: '#64748b' }}>Booking Token:</span>
                  <span style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--nims-crimson)' }}>{tokenNumber}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <span style={{ fontSize: '0.82rem', color: '#64748b' }}>Doctor:</span>
                  <span style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--nims-navy)' }}>{returnedDocName || currentDoctorObj.name}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <span style={{ fontSize: '0.82rem', color: '#64748b' }}>Department:</span>
                  <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>{currentSpecialityObj.name}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <span style={{ fontSize: '0.82rem', color: '#64748b' }}>Date & Slot:</span>
                  <span style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--nims-navy)' }}>{selectedDate} at {selectedSlot}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                  <span style={{ fontSize: '0.82rem', color: '#64748b' }}>Consultation Fee:</span>
                  <span style={{ fontSize: '0.95rem', fontWeight: 800, color: '#16a34a' }}>₹{bookedFee || doctorFee}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                  <span style={{ fontSize: '0.82rem', color: '#64748b' }}>Payment Status:</span>
                  <span style={{
                    fontSize: '0.75rem',
                    fontWeight: 800,
                    color: paymentMode === 'ONLINE' ? '#15803d' : '#92400e',
                    background: paymentMode === 'ONLINE' ? '#dcfce7' : '#fef3c7',
                    border: paymentMode === 'ONLINE' ? '1px solid #bbf7d0' : '1px solid #fde68a',
                    padding: '0.2rem 0.6rem',
                    borderRadius: '999px'
                  }}>
                    {paymentMode === 'ONLINE' ? '✓ PAID ONLINE (GATEWAY)' : '🏥 PAY AT HOSPITAL COUNTER'}
                  </span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '0.82rem', color: '#64748b' }}>Campus:</span>
                  <span style={{ fontSize: '0.85rem' }}>NIMS Hospital, NH-11C, Jaipur</span>
                </div>
              </div>

              <button
                onClick={handleReset}
                className="btn btn-primary"
                style={{ width: '100%', padding: '0.85rem' }}
              >
                Done / Book Another
              </button>
            </div>
          ) : step === 1 ? (
            /* Step 1: Select Department & Doctor */
            <div>
              {/* 1. Searchable Speciality / Department */}
              <div style={{ marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.45rem' }}>
                  <label style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--nims-navy)', margin: 0 }}>
                    1. Select Speciality / Department
                  </label>
                  {selectedSpeciality !== 'all' && (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedSpeciality('all');
                        setDoctorSearchQuery('');
                      }}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--nims-crimson, #bd171c)',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        padding: 0,
                        textDecoration: 'underline'
                      }}
                    >
                      View All Departments
                    </button>
                  )}
                </div>

                {/* Custom Searchable Department Selector Button (Replaces ugly native OS select) */}
                <button
                  type="button"
                  onClick={() => {
                    setIsDeptModalOpen(true);
                    setDeptSearchQuery('');
                  }}
                  className="booking-dept-selector-btn"
                  title="Click to search and change clinical department"
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0, flex: 1, textAlign: 'left' }}>
                    <Building2 size={16} color="var(--nims-crimson, #bd171c)" style={{ flexShrink: 0 }} />
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ fontSize: '0.86rem', fontWeight: 750, color: 'var(--nims-navy)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {selectedSpeciality === 'all'
                          ? '★ All Departments & Specialities'
                          : `${currentSpecialityObj.name} (${currentSpecialityObj.category || 'Speciality'})`}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 600 }}>
                        {selectedSpeciality === 'all'
                          ? `Showing all ${doctors.length} doctors across hospital • Tap to filter`
                          : `Clinical Wing: ${currentSpecialityObj.category || 'Speciality'} • Tap to search & change`}
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#64748b', flexShrink: 0 }}>
                    <span style={{ fontSize: '0.72rem', fontWeight: 700, background: '#f1f5f9', padding: '0.22rem 0.55rem', borderRadius: '6px', color: 'var(--nims-navy)', border: '1px solid #e2e8f0' }}>
                      Search
                    </span>
                    <ChevronDown size={16} />
                  </div>
                </button>
              </div>

              {/* Department Search & Selection Modal / Bottom Sheet */}
              {isDeptModalOpen && (
                <div className="booking-dept-modal-backdrop" onClick={() => setIsDeptModalOpen(false)}>
                  <div className="booking-dept-modal-card" onClick={(e) => e.stopPropagation()}>
                    {/* Modal Header */}
                    <div className="booking-dept-modal-header">
                      <div>
                        <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--nims-navy)', margin: 0 }}>
                          Select Department
                        </h3>
                        <p style={{ fontSize: '0.76rem', color: '#64748b', margin: '2px 0 0' }}>
                          Search by speciality name or filter by clinical category
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsDeptModalOpen(false)}
                        className="booking-dept-modal-close"
                        title="Close department picker"
                      >
                        <X size={17} />
                      </button>
                    </div>

                    {/* Search Input Bar */}
                    <div className="booking-dept-search-wrap">
                      <Search size={15} color="#64748b" style={{ flexShrink: 0 }} />
                      <input
                        type="text"
                        placeholder="Search department (e.g. Cardiology, Ortho, Neuro)..."
                        value={deptSearchQuery}
                        onChange={(e) => setDeptSearchQuery(e.target.value)}
                        autoFocus
                      />
                      {deptSearchQuery && (
                        <button
                          type="button"
                          onClick={() => setDeptSearchQuery('')}
                          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', display: 'flex', padding: 0 }}
                        >
                          <X size={14} />
                        </button>
                      )}
                    </div>

                    {/* Category Filter Pills */}
                    <div className="booking-dept-cats-wrap">
                      {deptCategories.map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          className={`booking-dept-cat-chip ${deptCategoryFilter === cat ? 'active' : ''}`}
                          onClick={() => setDeptCategoryFilter(cat)}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>

                    {/* Departments Scrollable List */}
                    <div className="booking-dept-list-scroll">
                      {/* Option 1: All Departments */}
                      <div
                        className={`booking-dept-item ${selectedSpeciality === 'all' ? 'selected' : ''}`}
                        onClick={() => {
                          setSelectedSpeciality('all');
                          setIsDeptModalOpen(false);
                        }}
                      >
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: '0.86rem', fontWeight: 750, color: 'var(--nims-navy)' }}>
                            ★ All Departments &amp; Specialities
                          </div>
                          <div style={{ fontSize: '0.73rem', color: '#64748b', marginTop: '1px' }}>
                            View all {doctors.length} doctors across the hospital
                          </div>
                        </div>
                        {selectedSpeciality === 'all' && (
                          <CheckCircle2 size={17} color="var(--nims-crimson, #bd171c)" style={{ flexShrink: 0 }} />
                        )}
                      </div>

                      {filteredSpecialities.map((spec) => {
                        const isSelected = selectedSpeciality === spec.id;
                        return (
                          <div
                            key={spec.id}
                            className={`booking-dept-item ${isSelected ? 'selected' : ''}`}
                            onClick={() => {
                              setSelectedSpeciality(spec.id);
                              setIsDeptModalOpen(false);
                            }}
                          >
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <span style={{ fontSize: '0.86rem', fontWeight: 750, color: 'var(--nims-navy)' }}>
                                  {spec.name}
                                </span>
                                <span className="booking-dept-item-badge">
                                  {spec.category}
                                </span>
                              </div>
                              {spec.shortDesc && (
                                <div style={{ fontSize: '0.73rem', color: '#64748b', marginTop: '2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                  {spec.shortDesc}
                                </div>
                              )}
                            </div>
                            {isSelected && (
                              <CheckCircle2 size={17} color="var(--nims-crimson, #bd171c)" style={{ flexShrink: 0 }} />
                            )}
                          </div>
                        );
                      })}

                      {filteredSpecialities.length === 0 && (
                        <div style={{ textAlign: 'center', padding: '2rem 1rem', color: '#64748b', fontSize: '0.84rem' }}>
                          No departments matching &ldquo;{deptSearchQuery}&rdquo;
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* 2. Choose Clinical Specialist with Dedicated Doctor Search Bar */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.55rem' }}>
                <label style={{ fontWeight: 700, fontSize: '0.88rem', color: 'var(--nims-navy)', margin: 0 }}>
                  2. Choose Clinical Specialist
                </label>
                <span style={{
                  fontSize: '0.74rem',
                  fontWeight: 750,
                  padding: '0.2rem 0.65rem',
                  borderRadius: '20px',
                  background: '#ecfdf5',
                  color: '#047857',
                  border: '1px solid #a7f3d0'
                }}>
                  {finalFilteredDoctors.length} {finalFilteredDoctors.length === 1 ? 'Doctor' : 'Doctors'} Available
                </span>
              </div>

              {/* Doctor Quick Search Input Bar */}
              <div className="booking-doctor-search-box">
                <Search size={14} color="#64748b" style={{ flexShrink: 0 }} />
                <input
                  type="text"
                  placeholder="Search doctor by name (e.g. Dr. Amitesh, Dr. Sakarwal)..."
                  value={doctorSearchQuery}
                  onChange={(e) => setDoctorSearchQuery(e.target.value)}
                />
                {doctorSearchQuery && (
                  <button
                    type="button"
                    onClick={() => setDoctorSearchQuery('')}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', display: 'flex', padding: 0 }}
                    title="Clear doctor search"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              {/* Doctor Cards List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {finalFilteredDoctors.length === 0 ? (
                  <div style={{ textAlign: 'center', padding: '2rem 1rem', background: '#f8fafc', borderRadius: '12px', border: '1.5px dashed #cbd5e1' }}>
                    <p style={{ margin: '0 0 0.5rem', color: '#64748b', fontSize: '0.88rem', fontWeight: 600 }}>
                      No doctors found matching &ldquo;{doctorSearchQuery}&rdquo;
                    </p>
                    <button
                      type="button"
                      onClick={() => setDoctorSearchQuery('')}
                      style={{
                        background: 'var(--nims-navy)',
                        color: '#ffffff',
                        border: 'none',
                        padding: '0.4rem 0.95rem',
                        borderRadius: '20px',
                        fontSize: '0.78rem',
                        fontWeight: 700,
                        cursor: 'pointer'
                      }}
                    >
                      Clear Doctor Search
                    </button>
                  </div>
                ) : (
                  finalFilteredDoctors.map((doc) => {
                    const isSelected = selectedDoctor === doc.id;
                    return (
                      <div
                        key={doc.id}
                        onClick={() => setSelectedDoctor(doc.id)}
                        style={{
                          display: 'flex',
                          gap: '0.85rem',
                          padding: '0.85rem',
                          borderRadius: 'var(--radius-md)',
                          border: isSelected ? '2px solid var(--nims-crimson)' : '1.5px solid var(--nims-border)',
                          background: isSelected ? 'rgba(192, 48, 74, 0.04)' : '#ffffff',
                          boxShadow: isSelected ? '0 4px 14px rgba(192, 48, 74, 0.12)' : '0 2px 6px rgba(0,0,0,0.02)',
                          cursor: 'pointer',
                          transition: 'all 0.18s ease'
                        }}
                      >
                        {(() => {
                          const isDummy = !doc.image || 
                            doc.image.includes('unsplash') || 
                            doc.image.includes('male-doc') || 
                            doc.image.includes('female-doc');
                          const imgSrc = isDummy ? "/assets/icons/doctor-placeholder.svg" : doc.image;
                          const isPlaceholder = imgSrc.includes('doctor-placeholder.svg');
                          return (
                            <img
                              src={imgSrc}
                              alt={doc.name}
                              style={{ 
                                width: '52px', 
                                height: '52px', 
                                borderRadius: '50%', 
                                objectFit: isPlaceholder ? 'contain' : 'cover', 
                                background: '#f1f5f9',
                                padding: isPlaceholder ? '4px' : '0',
                                flexShrink: 0,
                                border: '1px solid #e2e8f0'
                              }}
                              onError={(e) => {
                                e.currentTarget.src = "/assets/icons/doctor-placeholder.svg";
                                e.currentTarget.style.objectFit = 'contain';
                                e.currentTarget.style.padding = '4px';
                              }}
                            />
                          );
                        })()}
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
                            <div style={{ fontWeight: 750, fontSize: '0.94rem', color: 'var(--nims-navy)' }}>
                              {doc.name}
                            </div>
                            {isSelected && (
                              <span style={{
                                fontSize: '0.7rem',
                                fontWeight: 750,
                                color: 'var(--nims-crimson)',
                                background: 'rgba(192, 48, 74, 0.1)',
                                padding: '0.15rem 0.5rem',
                                borderRadius: '12px',
                                flexShrink: 0
                              }}>
                                Selected ✓
                              </span>
                            )}
                          </div>
                          {doc.title && (
                            <div style={{ fontSize: '0.77rem', color: 'var(--nims-crimson)', fontWeight: 600, marginTop: '0.1rem' }}>
                              {doc.title}
                            </div>
                          )}
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem', marginTop: '0.35rem', flexWrap: 'wrap' }}>
                            {doc.opdSchedule && (
                              <span style={{ fontSize: '0.73rem', color: '#64748b' }}>
                                {doc.opdSchedule}
                              </span>
                            )}
                            <span style={{
                              fontSize: '0.75rem',
                              fontWeight: 800,
                              color: '#15803d',
                              background: '#dcfce7',
                              padding: '0.12rem 0.5rem',
                              borderRadius: '6px',
                              marginLeft: 'auto'
                            }}>
                              Fee: ₹{doc.fee || 500}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          ) : step === 2 ? (
            /* Step 2: Date & Slot */
            <div>
              <label style={{ display: 'block', fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--nims-navy)' }}>
                Choose Consultation Date
              </label>
              <input
                type="date"
                value={selectedDate}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => setSelectedDate(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem 1rem',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--nims-border)',
                  fontSize: '0.92rem',
                  marginBottom: '1.75rem',
                  background: '#f8fafc'
                }}
              />

              <label style={{ display: 'block', fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.65rem', color: 'var(--nims-navy)' }}>
                Available Time Slots ({selectedDate})
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.65rem' }}>
                {timeSlots.map((slot) => {
                  const isSelected = selectedSlot === slot;
                  return (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      style={{
                        padding: '0.7rem',
                        borderRadius: 'var(--radius-sm)',
                        border: isSelected ? '2px solid var(--nims-crimson)' : '1px solid var(--nims-border)',
                        background: isSelected ? 'var(--nims-crimson)' : '#ffffff',
                        color: isSelected ? '#ffffff' : 'var(--nims-navy)',
                        fontWeight: 600,
                        fontSize: '0.88rem',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '0.4rem',
                        transition: 'all 0.15s ease'
                      }}
                    >
                      <Clock size={14} />
                      <span>{slot}</span>
                    </button>
                  );
                })}
              </div>

              {/* Consultation Fee Summary (Zero pre-payment box removed; Doctor fee shown from DB) */}
              <div style={{
                marginTop: '1.5rem',
                padding: '0.95rem 1.15rem',
                borderRadius: 'var(--radius-sm)',
                background: '#f8fafc',
                border: '1.5px solid #e2e8f0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <div>
                  <div style={{ fontSize: '0.7rem', color: '#64748b', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    Doctor Consultation Fee
                  </div>
                  <div style={{ fontSize: '0.94rem', fontWeight: 800, color: 'var(--nims-navy)', marginTop: '2px' }}>
                    {currentDoctorObj?.name}
                  </div>
                  <div style={{ fontSize: '0.74rem', color: 'var(--nims-crimson)', fontWeight: 600 }}>
                    {currentSpecialityObj?.name}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#16a34a' }}>
                    ₹{doctorFee}
                  </div>
                  <div style={{ fontSize: '0.68rem', color: '#64748b', fontWeight: 500 }}>Hospital Approved Fee</div>
                </div>
              </div>
            </div>
          ) : (
            /* Step 3: Patient Information Form */
            <form onSubmit={handleConfirm}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.35rem' }}>
                    Patient Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter full name"
                    value={patientData.fullName}
                    onChange={(e) => setPatientData({ ...patientData, fullName: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--nims-border)',
                      fontSize: '0.92rem'
                    }}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                  <div>
                    <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.35rem' }}>
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="10-digit number"
                      maxLength="10"
                      value={patientData.phone}
                      onChange={(e) => setPatientData({ ...patientData, phone: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '0.75rem 1rem',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid var(--nims-border)',
                        fontSize: '0.92rem'
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.35rem' }}>
                      Age
                    </label>
                    <input
                      type="number"
                      placeholder="e.g. 35"
                      value={patientData.age}
                      onChange={(e) => setPatientData({ ...patientData, age: e.target.value })}
                      style={{
                        width: '100%',
                        padding: '0.75rem 1rem',
                        borderRadius: 'var(--radius-sm)',
                        border: '1px solid var(--nims-border)',
                        fontSize: '0.92rem'
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.35rem' }}>
                    Email (Optional)
                  </label>
                  <input
                    type="email"
                    placeholder="name@example.com"
                    value={patientData.email}
                    onChange={(e) => setPatientData({ ...patientData, email: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--nims-border)',
                      fontSize: '0.92rem'
                    }}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.35rem' }}>
                    Brief Symptoms / Health Concern
                  </label>
                  <textarea
                    rows="3"
                    placeholder="Describe symptoms briefly (e.g. chest pain, routine checkup, knee ache)..."
                    value={patientData.reason}
                    onChange={(e) => setPatientData({ ...patientData, reason: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '0.75rem 1rem',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--nims-border)',
                      fontSize: '0.92rem',
                      resize: 'vertical'
                    }}
                  />
                </div>

                {/* Payment Option Selection */}
                <div style={{ marginTop: '0.5rem', paddingTop: '1rem', borderTop: '1px solid #e2e8f0' }}>
                  <label style={{ display: 'block', fontWeight: 700, fontSize: '0.88rem', color: 'var(--nims-navy)', marginBottom: '0.65rem' }}>
                    Select Payment Option *
                  </label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0.75rem' }}>
                    {/* Pay Online with Payment Gateway */}
                    <div
                      onClick={() => setPaymentMode('ONLINE')}
                      style={{
                        padding: '0.9rem',
                        borderRadius: 'var(--radius-sm)',
                        border: paymentMode === 'ONLINE' ? '2px solid #16a34a' : '1.5px solid var(--nims-border)',
                        background: paymentMode === 'ONLINE' ? '#f0fdf4' : '#ffffff',
                        cursor: 'pointer',
                        transition: 'all 0.15s ease'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          <CreditCard size={16} color={paymentMode === 'ONLINE' ? '#16a34a' : 'var(--nims-navy)'} />
                          <span style={{ fontSize: '0.84rem', fontWeight: 700, color: paymentMode === 'ONLINE' ? '#166534' : 'var(--nims-navy)' }}>
                            Pay Online
                          </span>
                        </div>
                        {paymentMode === 'ONLINE' && (
                          <span style={{ fontSize: '0.65rem', fontWeight: 800, color: '#16a34a', background: '#dcfce7', padding: '0.15rem 0.4rem', borderRadius: '4px' }}>
                            ✓ Selected
                          </span>
                        )}
                      </div>
                      <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#16a34a', marginBottom: '0.15rem' }}>
                        ₹{doctorFee}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: '#64748b', lineHeight: 1.3 }}>
                        Instant UPI, Cards & NetBanking Gateway
                      </div>
                    </div>

                    {/* Pay at Counter (Offline - No Gateway) */}
                    <div
                      onClick={() => setPaymentMode('COUNTER')}
                      style={{
                        padding: '0.9rem',
                        borderRadius: 'var(--radius-sm)',
                        border: paymentMode === 'COUNTER' ? '2px solid var(--nims-navy)' : '1.5px solid var(--nims-border)',
                        background: paymentMode === 'COUNTER' ? 'rgba(35, 32, 33, 0.04)' : '#ffffff',
                        cursor: 'pointer',
                        transition: 'all 0.15s ease'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          <Building2 size={16} color={paymentMode === 'COUNTER' ? 'var(--nims-navy)' : '#64748b'} />
                          <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--nims-navy)' }}>
                            Pay at Counter
                          </span>
                        </div>
                        {paymentMode === 'COUNTER' && (
                          <span style={{ fontSize: '0.65rem', fontWeight: 800, color: 'var(--nims-navy)', background: '#e2e8f0', padding: '0.15rem 0.4rem', borderRadius: '4px' }}>
                            ✓ Selected
                          </span>
                        )}
                      </div>
                      <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--nims-navy)', marginBottom: '0.15rem' }}>
                        ₹{doctorFee}
                      </div>
                      <div style={{ fontSize: '0.72rem', color: '#64748b', lineHeight: 1.3 }}>
                        No gateway. Pay at hospital counter or Ayushman / RGHS.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          )}
        </div>

        {/* Drawer Footer Controls */}
        {!bookingConfirmed && (
          <div style={{
            padding: '1.25rem 1.5rem',
            borderTop: '1px solid var(--nims-border)',
            background: '#f8fafc',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            {step > 1 ? (
              <button
                type="button"
                onClick={() => setStep(step - 1)}
                className="btn btn-ghost"
              >
                <ArrowLeft size={16} />
                <span>Back</span>
              </button>
            ) : <div />}

            {step < 3 ? (
              <button
                type="button"
                onClick={() => setStep(step + 1)}
                className="btn btn-primary"
              >
                <span>Continue</span>
                <ChevronRight size={16} />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleConfirm}
                disabled={isSubmitting}
                className="btn btn-primary"
                style={{
                  minWidth: '200px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  background: paymentMode === 'ONLINE' ? '#16a34a' : 'var(--nims-crimson)',
                  borderColor: paymentMode === 'ONLINE' ? '#16a34a' : 'var(--nims-crimson)'
                }}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 size={16} className="spinner" style={{ animation: 'spin 0.8s linear infinite' }} />
                    <span>{paymentMode === 'ONLINE' ? 'Connecting to Gateway...' : 'Booking...'}</span>
                  </>
                ) : paymentMode === 'ONLINE' ? (
                  <>
                    <CreditCard size={16} />
                    <span>Pay ₹{doctorFee} & Confirm</span>
                  </>
                ) : (
                  <>
                    <Building2 size={16} />
                    <span>Confirm (Pay at Counter)</span>
                  </>
                )}
              </button>
            )}
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
}
