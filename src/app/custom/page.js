'use client';

import React, { useState } from 'react';

const FABRIC_OPTIONS = [
  { id: 'asoke', name: 'Traditional Asò-òkè', origin: 'Iseyin hand-loom' },
  { id: 'adire', name: 'Organic Adirẹ', origin: 'Abeokuta indigo-dye' },
  { id: 'silk', name: 'Sandwashed Silk', origin: 'Fluid luxury draping' }
];

const TIME_SLOTS = ['10:00 AM', '11:30 AM', '1:00 PM', '2:30 PM', '4:00 PM'];

const DAYS = [
  { id: 'tue', name: 'Tue', date: 'Aug 11' },
  { id: 'wed', name: 'Wed', date: 'Aug 12' },
  { id: 'thu', name: 'Thu', date: 'Aug 13' },
  { id: 'fri', name: 'Fri', date: 'Aug 14' },
  { id: 'sat', name: 'Sat', date: 'Aug 15' }
];

export default function Custom() {
  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    occasion: 'Streetwear Couture',
    height: '',
    chest: '',
    waist: '',
    hips: '',
    shoulder: '',
    sleeve: '',
    fabric: 'asoke',
    details: '',
    referenceUrl: ''
  });
  
  const [isFormSubmitted, setIsFormSubmitted] = useState(false);

  // Calendar State
  const [selectedDay, setSelectedDay] = useState('tue');
  const [selectedTime, setSelectedTime] = useState('');
  const [bookingType, setBookingType] = useState('Virtual'); // Virtual or Studio
  const [isConsultationBooked, setIsConsultationBooked] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFabricSelect = (fabricId) => {
    setFormData((prev) => ({ ...prev, fabric: fabricId }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.height) {
      alert('Please fill out the required client profile and height details.');
      return;
    }
    setIsFormSubmitted(true);
  };

  const [isFormLoading, setIsFormLoading] = useState(false);
  const [formError, setFormError] = useState('');
  const [isApptLoading, setIsApptLoading] = useState(false);
  const [apptError, setApptError] = useState('');

  const selectedDayName = DAYS.find((d) => d.id === selectedDay)?.name;
  const selectedDayDate = DAYS.find((d) => d.id === selectedDay)?.date;

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.height) {
      setFormError('Please fill out the required client profile and height details.');
      return;
    }
    setIsFormLoading(true);
    setFormError('');
    const selectedFabricName = FABRIC_OPTIONS.find(f => f.id === formData.fabric)?.name || formData.fabric;
    try {
      const res = await fetch('https://formsubmit.co/ajax/info@ozelfashion.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          'Full Name': formData.fullName,
          'Email': formData.email,
          'Phone': formData.phone || 'Not provided',
          'Occasion': formData.occasion,
          'Height (cm)': formData.height,
          'Chest (in)': formData.chest || '-',
          'Waist (in)': formData.waist || '-',
          'Hips (in)': formData.hips || '-',
          'Shoulder (in)': formData.shoulder || '-',
          'Sleeve (in)': formData.sleeve || '-',
          'Fabric Selection': selectedFabricName,
          'Design Notes': formData.details || 'None',
          'Reference URL': formData.referenceUrl || 'None',
          '_subject': 'New Client Silhouette Profile — OZÉL Fashion',
          '_captcha': 'false',
          '_template': 'table'
        })
      });
      const data = await res.json();
      if (data.success === 'true' || data.success === true) {
        setIsFormSubmitted(true);
      } else {
        setFormError('Something went wrong. Please try again.');
      }
    } catch {
      setFormError('Network error. Please check your connection and try again.');
    } finally {
      setIsFormLoading(false);
    }
  };

  const handleBookingSubmit = async () => {
    if (!selectedTime) {
      setApptError('Please select an appointment time slot.');
      return;
    }
    setIsApptLoading(true);
    setApptError('');
    try {
      const res = await fetch('https://formsubmit.co/ajax/info@ozelfashion.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          'Consultation Type': bookingType,
          'Day': `${selectedDayName} ${selectedDayDate}`,
          'Time Slot': selectedTime,
          'Client Name': formData.fullName || 'Not provided',
          'Client Email': formData.email || 'Not provided',
          '_subject': 'New Appointment Request — OZÉL Fashion',
          '_captcha': 'false',
          '_template': 'table'
        })
      });
      const data = await res.json();
      if (data.success === 'true' || data.success === true) {
        setIsConsultationBooked(true);
      } else {
        setApptError('Something went wrong. Please try again.');
      }
    } catch {
      setApptError('Network error. Please check your connection and try again.');
    } finally {
      setIsApptLoading(false);
    }
  };

  return (
    <div>
      {/* Page Header */}
      <section className="custom-page-header">
        <div className="container">
          <span className="uppercase-label">House of OZÉL Bespoke</span>
          <h1 className="serif-title" style={{ fontSize: '3rem', marginTop: '8px' }}>Custom Silhouette</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '10px', fontSize: '0.9rem', maxWidth: '600px' }}>
            We don't design for standard sizing grids — we build garments around your silhouette, cut from fabrics dyed and woven in Nigerian heritage centers.
          </p>
        </div>
      </section>

      {/* Main Grid Layout */}
      <section className="container">
        <div className="custom-grid-layout">
          
          {/* Left Side: Measurement & Design Registry Form */}
          <div>
            {!isFormSubmitted ? (
              <form className="custom-form-wrapper" onSubmit={handleFormSubmit}>
                {/* Hidden fabric input syncs click-based selection */}
                <input type="hidden" name="fabric" value={formData.fabric} />
                <h3 className="serif-title custom-form-section-title">Client Silhouette Profile</h3>
                
                <div className="form-group-row">
                  <div className="input-field-group">
                    <label className="input-label-tag">Full Name *</label>
                    <input 
                      type="text" 
                      name="fullName" 
                      required 
                      placeholder="e.g. Richard Adebayo"
                      className="custom-input-box"
                      value={formData.fullName}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="input-field-group">
                    <label className="input-label-tag">Email Address *</label>
                    <input 
                      type="email" 
                      name="email" 
                      required 
                      placeholder="e.g. adebayo@luxury.com"
                      className="custom-input-box"
                      value={formData.email}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="form-group-row">
                  <div className="input-field-group">
                    <label className="input-label-tag">Phone / WhatsApp</label>
                    <input 
                      type="tel" 
                      name="phone" 
                      placeholder="e.g. +234 807 958 1483"
                      className="custom-input-box"
                      value={formData.phone}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="input-field-group">
                    <label className="input-label-tag">Occasion Target</label>
                    <select 
                      name="occasion" 
                      className="custom-select-box"
                      value={formData.occasion}
                      onChange={handleInputChange}
                    >
                      <option value="Streetwear Couture">Streetwear Couture</option>
                      <option value="Formal Gala / Tailoring">Formal Gala / Tailoring</option>
                      <option value="Bridal Commissions">Bridal Commissions</option>
                      <option value="Private Collector Drop">Private Collector Drop</option>
                    </select>
                  </div>
                </div>

                <h3 className="serif-title custom-form-section-title" style={{ marginTop: '40px' }}>Atelier Measurements</h3>
                <p className="measurement-inputs-info">Submit measurements in inches (except height). If unsure, leave blank and book a virtual measurement consultation.</p>

                <div className="form-group-row" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                  <div className="input-field-group">
                    <label className="input-label-tag">Height *</label>
                    <input 
                      type="number" 
                      name="height" 
                      required 
                      placeholder="cm (e.g. 182)"
                      className="custom-input-box"
                      value={formData.height}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="input-field-group">
                    <label className="input-label-tag">Chest</label>
                    <input 
                      type="number" 
                      name="chest" 
                      placeholder="inches"
                      className="custom-input-box"
                      value={formData.chest}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="input-field-group">
                    <label className="input-label-tag">Waist</label>
                    <input 
                      type="number" 
                      name="waist" 
                      placeholder="inches"
                      className="custom-input-box"
                      value={formData.waist}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="form-group-row" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                  <div className="input-field-group">
                    <label className="input-label-tag">Hips</label>
                    <input 
                      type="number" 
                      name="hips" 
                      placeholder="inches"
                      className="custom-input-box"
                      value={formData.hips}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="input-field-group">
                    <label className="input-label-tag">Shoulder width</label>
                    <input 
                      type="number" 
                      name="shoulder" 
                      placeholder="inches"
                      className="custom-input-box"
                      value={formData.shoulder}
                      onChange={handleInputChange}
                    />
                  </div>
                  <div className="input-field-group">
                    <label className="input-label-tag">Sleeve length</label>
                    <input 
                      type="number" 
                      name="sleeve" 
                      placeholder="inches"
                      className="custom-input-box"
                      value={formData.sleeve}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <h3 className="serif-title custom-form-section-title" style={{ marginTop: '40px' }}>Heritage Sourcing</h3>
                <div className="fabric-selector-grid">
                  {FABRIC_OPTIONS.map((fab) => (
                    <div
                      key={fab.id}
                      className={`fabric-card-option ${formData.fabric === fab.id ? 'active' : ''}`}
                      onClick={() => handleFabricSelect(fab.id)}
                    >
                      <h4 className="fabric-card-name">{fab.name}</h4>
                      <span className="fabric-card-origin">{fab.origin}</span>
                    </div>
                  ))}
                </div>

                <div className="input-field-group">
                  <label className="input-label-tag">Bespoke Design Description / Notes</label>
                  <textarea 
                    name="details" 
                    rows="4" 
                    placeholder="Describe the piece in your head. Mention cuts, pocket placements, lining preferences, or special Yoruba symbolism prints..."
                    className="custom-textarea-box"
                    value={formData.details}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="input-field-group">
                  <label className="input-label-tag">Design Reference Image Link</label>
                  <input 
                    type="url" 
                    name="referenceUrl" 
                    placeholder="URL to Pinterest, Instagram, or file reference"
                    className="custom-input-box"
                    value={formData.referenceUrl}
                    onChange={handleInputChange}
                  />
                </div>

                {formError && (
                  <p style={{ color: '#e05252', fontSize: '0.85rem', marginBottom: '10px' }}>{formError}</p>
                )}
                <button
                  type="submit"
                  className="btn-primary custom-form-submit"
                  disabled={isFormLoading}
                  style={{ opacity: isFormLoading ? 0.7 : 1 }}
                >
                  {isFormLoading ? 'Submitting…' : 'Submit Curation Request'}
                </button>
              </form>
            ) : (
              <div className="form-success-banner">
                <div className="form-success-icon">✓</div>
                <h3 className="serif-title form-success-title">Curation Registered</h3>
                <p className="form-success-desc">
                  Welcome to the family of elegance, <strong>{formData.fullName}</strong>. We have saved your measurement profile and fabric selection (<strong>{FABRIC_OPTIONS.find(f => f.id === formData.fabric)?.name}</strong>) to our Lekki ledger.
                </p>
                <div style={{ background: 'rgba(0,0,0,0.2)', padding: '20px', borderRadius: '4px', textAlign: 'left', marginBottom: '25px', fontSize: '0.85rem' }}>
                  <p style={{ fontWeight: 600, color: 'var(--accent-gold)', marginBottom: '8px' }}>Bespoke Curation Ledger ID: OZEL-2026-{(Math.random()*10000).toFixed(0)}</p>
                  <p><strong>Height:</strong> {formData.height} cm | <strong>Occasion:</strong> {formData.occasion}</p>
                  {formData.chest && <p><strong>Measurements:</strong> Chest: {formData.chest}" | Waist: {formData.waist}" | Hips: {formData.hips}"</p>}
                </div>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '30px' }}>
                  An atelier director will evaluate your request and contact you via email within 24 hours. We recommend booking a private consultation slot to align on drawings.
                </p>
                <button className="btn-secondary" onClick={() => setIsFormSubmitted(false)}>
                  Modify Measurement Registry
                </button>
              </div>
            )}
          </div>

          {/* Right Side: Appointment Booking System */}
          <div className="consultation-info-panel">
            <span className="uppercase-label consult-subtitle">Private Bookings</span>
            <h2 className="serif-title consult-title">Meet The Atelier</h2>
            <p className="consult-desc">
              Schedule a one-on-one measurement and design consultation. Consultations are available virtually for our international clients, or in-person at our Lekki studio.
            </p>

            <div className="atelier-details-card">
              <h3 className="atelier-details-title">Lagos Atelier</h3>
              <div className="atelier-detail-item">
                <span>📍</span>
                <span>21, Babs Adewale Adegbite Avenue, Lekki-Ajah, Lagos</span>
              </div>
              <div className="atelier-detail-item">
                <span>🕰️</span>
                <span>Tue – Sat, 10:00 AM – 6:00 PM (By Appointment Only)</span>
              </div>
              <div className="atelier-detail-item">
                <span>💬</span>
                <span>WhatsApp support: 0807 958 1483</span>
              </div>
            </div>

            {/* Booking Slots */}
            {!isConsultationBooked ? (
              <div className="appointment-booking-box">
                <h3 className="appointment-title">Schedule Session</h3>
                
                {/* Session type */}
                <div style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
                  <button 
                    className={`btn-secondary ${bookingType === 'Virtual' ? 'active' : ''}`}
                    style={{ flexGrow: 1, padding: '10px', fontSize: '0.75rem', borderColor: bookingType === 'Virtual' ? 'var(--accent-gold)' : 'var(--border-medium)', color: bookingType === 'Virtual' ? 'var(--accent-gold)' : '#fff' }}
                    onClick={() => setBookingType('Virtual')}
                  >
                    💻 Virtual Consultation
                  </button>
                  <button 
                    className={`btn-secondary ${bookingType === 'Studio' ? 'active' : ''}`}
                    style={{ flexGrow: 1, padding: '10px', fontSize: '0.75rem', borderColor: bookingType === 'Studio' ? 'var(--accent-gold)' : 'var(--border-medium)', color: bookingType === 'Studio' ? 'var(--accent-gold)' : '#fff' }}
                    onClick={() => setBookingType('Studio')}
                  >
                    📍 Lagos Studio Fitting
                  </button>
                </div>

                {/* Day selector tabs */}
                <div className="days-tabs-flex">
                  {DAYS.map((day) => (
                    <button
                      key={day.id}
                      className={`day-tab-btn ${selectedDay === day.id ? 'active' : ''}`}
                      onClick={() => { setSelectedDay(day.id); setSelectedTime(''); }}
                    >
                      <span className="day-tab-name">{day.name}</span>
                      <div className="day-tab-date">{day.date}</div>
                    </button>
                  ))}
                </div>

                {/* Time selector grid */}
                <h4 className="detail-row-title">Available Slots ({selectedDayName} {selectedDayDate})</h4>
                <div className="time-slots-grid">
                  {TIME_SLOTS.map((time) => (
                    <button
                      key={time}
                      className={`time-slot-btn ${selectedTime === time ? 'active' : ''}`}
                      onClick={() => setSelectedTime(time)}
                    >
                      {time}
                    </button>
                  ))}
                </div>

                {apptError && (
                  <p style={{ color: '#e05252', fontSize: '0.85rem', marginBottom: '10px' }}>{apptError}</p>
                )}
                <button
                  className="btn-primary book-consult-action"
                  onClick={handleBookingSubmit}
                  disabled={isApptLoading}
                  style={{ opacity: isApptLoading ? 0.7 : 1 }}
                >
                  {isApptLoading ? 'Confirming…' : 'Confirm Appointment'}
                </button>
              </div>
            ) : (
              <div className="appointment-booking-box" style={{ borderColor: 'var(--accent-gold)', backgroundColor: 'var(--bg-tertiary)' }}>
                <h3 className="serif-title" style={{ color: 'var(--accent-gold)', marginBottom: '10px' }}>Appointment Confirmed</h3>
                <p style={{ fontSize: '0.9rem', marginBottom: '20px' }}>
                  Your <strong>{bookingType} Consultation</strong> with the Lagos design team is successfully scheduled:
                </p>
                <div style={{ borderLeft: '3px solid var(--accent-gold)', paddingLeft: '15px', marginBottom: '25px' }}>
                  <p style={{ fontWeight: 600 }}>{selectedDayName}, {selectedDayDate} at {selectedTime}</p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Time zone: West Africa Time (GMT+1)</p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    {bookingType === 'Virtual' ? 'Google Meet link sent to your email' : 'Location: Lekki Atelier'}
                  </p>
                </div>
                <button className="btn-secondary" style={{ width: '100%', fontSize: '0.75rem' }} onClick={() => setIsConsultationBooked(false)}>
                  Reschedule Session
                </button>
              </div>
            )}
          </div>

        </div>
      </section>
    </div>
  );
}
