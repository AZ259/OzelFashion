'use client';

import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    topic: 'Design Commission',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setError('Please fill out all required fields.');
      return;
    }
    setIsLoading(true);
    setError('');
    try {
      const res = await fetch('https://formsubmit.co/ajax/info@ozelfashion.com', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          'Full Name': formData.name,
          'Email': formData.email,
          'Topic': formData.topic,
          'Message': formData.message,
          '_subject': 'New Digital Inquiry — OZÉL Fashion',
          '_captcha': 'false',
          '_template': 'table'
        })
      });
      const data = await res.json();
      if (data.success === 'true' || data.success === true) {
        setIsSubmitted(true);
      } else {
        setError('Something went wrong. Please try again or email us directly.');
      }
    } catch {
      setError('Network error. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      {/* Page Header */}
      <section className="contact-page-header">
        <div className="container">
          <span className="uppercase-label">Atelier Communications</span>
          <h1 className="serif-title" style={{ fontSize: '3rem', marginTop: '8px' }}>The Lagos Atelier</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '10px', fontSize: '0.9rem', maxWidth: '600px' }}>
            Submit inquiries regarding order fulfillment, or book a private fitting consultation at our creative workshop in Lekki.
          </p>
        </div>
      </section>

      {/* Contact Content Grid */}
      <section className="container">
        <div className="contact-layout-grid">
          
          {/* Left Column: Info Cards & Simulated Map */}
          <div className="contact-info-panel">
            <div className="contact-info-card">
              <h3 className="contact-info-section-title">Reach The Atelier</h3>
              <div className="contact-items-list">
                
                {/* Address */}
                <div className="contact-item-row-entry">
                  <span className="contact-item-icon">📍</span>
                  <div>
                    <h4 className="contact-item-text-title">Business Address</h4>
                    <p className="contact-item-text-val">
                      21, Babs Adewale Adegbite Avenue, Iloro Street.<br />
                      Badore, Lekki-Ajah, Lagos-Nigeria
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="contact-item-row-entry">
                  <span className="contact-item-icon">✉️</span>
                  <div>
                    <h4 className="contact-item-text-title">Digital Mail</h4>
                    <p className="contact-item-text-val">
                      <a href="mailto:info@ozelfashion.com" style={{ textDecoration: 'underline' }}>
                        info@ozelfashion.com
                      </a>
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="contact-item-row-entry">
                  <span className="contact-item-icon">📞</span>
                  <div>
                    <h4 className="contact-item-text-title">Phone & WhatsApp Support</h4>
                    <p className="contact-item-text-val">
                      <a href="tel:+2348079581483" style={{ marginRight: '15px' }}>
                        0807 958 1483
                      </a>
                      <a href="https://wa.me/2348079581483" style={{ color: 'var(--accent-gold)', textDecoration: 'underline' }}>
                        Chat on WhatsApp
                      </a>
                    </p>
                  </div>
                </div>

                {/* Hours */}
                <div className="contact-item-row-entry">
                  <span className="contact-item-icon">🕰️</span>
                  <div>
                    <h4 className="contact-item-text-title">Opening Hours</h4>
                    <p className="contact-item-text-val">
                      Tue – Sat, 10:00 AM – 6:00 PM<br />
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        Atelier fittings by prior appointment only.
                      </span>
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Mock Map Visual */}
            <div className="contact-map-sim">
              <span className="contact-map-icon">🗺️</span>
              <h4 style={{ fontWeight: 600, marginBottom: '6px', color: 'var(--text-primary)' }}>Lekki-Ajah Atelier Map</h4>
              <p style={{ fontSize: '0.8rem', maxWidth: '300px', margin: '0 auto 15px auto' }}>
                Located off Babs Adewale Adegbite Ave near Eti-Osa.
              </p>
              <a 
                href="https://maps.google.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="gold-text" 
                style={{ fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}
              >
                Open Google Maps ➔
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Digital Inquiry Form */}
          <div>
            {!isSubmitted ? (
              <form className="contact-form-panel" onSubmit={handleSubmit}>
                <h3 className="serif-title custom-form-section-title">Digital Inquiry</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '25px' }}>
                  Please fill out the form below. For custom sizing orders, we recommend utilizing the Bespoke Measurement Registry page.
                </p>

                <div className="input-field-group">
                  <label className="input-label-tag">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="e.g. Richard Adebayo"
                    className="custom-input-box"
                    value={formData.name}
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

                <div className="input-field-group">
                  <label className="input-label-tag">Topic of Inquiry</label>
                  <select
                    name="topic"
                    className="custom-select-box"
                    value={formData.topic}
                    onChange={handleInputChange}
                  >
                    <option value="Design Commission">Bespoke Design Commission</option>
                    <option value="Order Status">Ready-Made Order Status</option>
                    <option value="Fitting Consultation">Atelier Fitting Session</option>
                    <option value="Press & Careers">Press & Creative Collaborations</option>
                  </select>
                </div>

                <div className="input-field-group">
                  <label className="input-label-tag">Message / Request Detail *</label>
                  <textarea
                    name="message"
                    required
                    rows="6"
                    placeholder="Detail your request here. Specify order numbers or product titles if applicable..."
                    className="custom-textarea-box"
                    value={formData.message}
                    onChange={handleInputChange}
                  />
                </div>

                {error && (
                  <p style={{ color: '#e05252', fontSize: '0.85rem', marginBottom: '10px' }}>{error}</p>
                )}

                <button
                  type="submit"
                  className="btn-primary"
                  style={{ width: '100%', marginTop: '10px', opacity: isLoading ? 0.7 : 1 }}
                  disabled={isLoading}
                >
                  {isLoading ? 'Sending…' : 'Send Message'}
                </button>
              </form>
            ) : (
              <div className="contact-form-panel" style={{ textAlign: 'center', borderColor: 'var(--accent-gold)' }}>
                <span style={{ fontSize: '2.5rem', display: 'block', marginBottom: '15px' }}>✉️</span>
                <h3 className="serif-title" style={{ fontSize: '1.5rem', marginBottom: '10px', color: 'var(--accent-gold)' }}>
                  Message Transmitted
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '24px' }}>
                  Thank you for contacting the House of OZÉL, <strong>{formData.name}</strong>.
                </p>
                <div style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid var(--border-light)', padding: '20px', borderRadius: '4px', textAlign: 'left', fontSize: '0.85rem', marginBottom: '25px' }}>
                  <p><strong>Topic:</strong> {formData.topic}</p>
                  <p style={{ marginTop: '8px', color: 'var(--text-secondary)' }}>
                    Our customer experience team in Lagos has received your request and will follow up at <strong>{formData.email}</strong> within 12–24 business hours.
                  </p>
                </div>
                <button className="btn-secondary" style={{ width: '100%', fontSize: '0.75rem' }} onClick={() => setIsSubmitted(false)}>
                  Submit Another Inquiry
                </button>
              </div>
            )}
          </div>

        </div>
      </section>
    </div>
  );
}
