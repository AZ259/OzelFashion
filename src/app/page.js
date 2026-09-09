'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { SHOP_CONFIG } from '@/config/shop';

const FABRIC_OPTIONS = [
  { id: 'asoke', name: 'Traditional Asò-òkè', origin: 'Iseyin hand-loom' },
  { id: 'adire', name: 'Organic Adirẹ', origin: 'Abeokuta indigo-dye' },
  { id: 'silk', name: 'Sandwashed Silk', origin: 'Fluid luxury draping' }
];

function CustomRequestModal({ isOpen, onClose }) {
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
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFabricSelect = (fabricId) => {
    setFormData((prev) => ({ ...prev, fabric: fabricId }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.height) {
      setError('Please fill out the required client profile and height details.');
      return;
    }
    setIsLoading(true);
    setError('');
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
          'Fabric': selectedFabricName,
          'Design Notes': formData.details || 'None',
          'Reference URL': formData.referenceUrl || 'None',
          '_subject': 'New Bespoke Request — OZÉL Fashion',
          '_captcha': 'false',
          '_template': 'table'
        })
      });
      const data = await res.json();
      if (data.success === 'true' || data.success === true) {
        setIsSubmitted(true);
      } else {
        setError('Something went wrong. Please try again.');
      }
    } catch {
      setError('Network error. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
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
    setIsSubmitted(false);
  };

  if (!isOpen) return null;

  const selectedFabric = FABRIC_OPTIONS.find((f) => f.id === formData.fabric)?.name;

  return (
    <div className="modal-backdrop open" onClick={onClose}>
      <div className="custom-request-modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="Close custom request form">
          ✕
        </button>

        {!isSubmitted ? (
          <form
            onSubmit={handleSubmit}
            style={{ padding: '48px' }}
          >
            {/* Sync fabric card click to hidden field */}
            <input type="hidden" name="Fabric Selection" value={formData.fabric} />
            <span className="uppercase-label">Bespoke Registry</span>
            <h2 className="serif-title" style={{ fontSize: '2rem', marginTop: '10px', marginBottom: '8px' }}>
              Request Custom Design
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '28px' }}>
              Tell us about the piece you have in mind. Our atelier directors in Lagos will review your request and reply within 24 hours.
            </p>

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

            <h3 className="serif-title custom-form-section-title" style={{ marginTop: '8px' }}>Atelier Measurements</h3>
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

            <h3 className="serif-title custom-form-section-title" style={{ marginTop: '8px' }}>Heritage Sourcing</h3>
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

            {error && (
              <p style={{ color: '#e05252', fontSize: '0.85rem', marginBottom: '10px' }}>{error}</p>
            )}
            <button
              type="submit"
              className="btn-primary"
              style={{ width: '100%', marginTop: '6px', opacity: isLoading ? 0.7 : 1 }}
              disabled={isLoading}
            >
              {isLoading ? 'Submitting…' : 'Submit Custom Request'}
            </button>
          </form>
        ) : (
          <div className="form-success-banner" style={{ padding: '48px', textAlign: 'center' }}>
            <div className="form-success-icon">✓</div>
            <h3 className="serif-title form-success-title">Custom Request Received</h3>
            <p className="form-success-desc">
              Thank you, <strong>{formData.fullName}</strong>. Your custom design request ({selectedFabric}) has been added to our Lagos atelier ledger.
            </p>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '30px' }}>
              An atelier director will review your request and contact you via email within 24 hours.
            </p>
            <button className="btn-secondary" onClick={resetForm} style={{ width: '100%', fontSize: '0.75rem' }}>
              Submit Another Request
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function Home() {
  const [isCustomFormOpen, setIsCustomFormOpen] = useState(false);

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="hero-wrapper">
        {/* Video Background */}
        <video
          className="hero-video-bg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        >
          <source src="/ozel-video.mp4" type="video/mp4" />
        </video>
        <div className="hero-mesh"></div>
        <div className="hero-gold-line"></div>

        <div className="container" style={{ position: 'relative', zIndex: 10, textAlign: 'center', width: '100%' }}>
          <div className="hero-content-box" style={{ margin: '0 auto' }}>
            <span className="uppercase-label hero-sub-title">House of OZÉL</span>
            <h1 className="serif-title hero-main-title">
              Contemporary <br />
              <span className="gold-text">African Luxury</span>
            </h1>
            <p className="hero-description">
              Merging raw streetwear energy with traditional Yoruba heritage and couture craftsmanship — designed in Lagos, built for the world.
            </p>
            <div className="hero-btn-row">
              <a href={SHOP_CONFIG.baseUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
                Shop Collection
              </a>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => setIsCustomFormOpen(true)}
              >
                Request Custom
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Brand Philosophy / Quote */}
      <section className="quote-section section-padding">
        <div className="container quote-container">
          <span className="uppercase-label">Atelier Creed</span>
          <h2 className="serif-title quote-text" style={{ marginTop: '20px' }}>
            "We don't design clothes that fit a body — we design clothes that hold a story, then let the body wear it."
          </h2>
          <p className="quote-author-desc">
            Every Ozél piece begins as fabric on a cutting table in Lagos and ends as something only one person owns. We split our work into two paths: a ready-to-wear store for ready-made drops, and a bespoke registry built around your measurements.
          </p>
          <div style={{ marginTop: '30px' }}>
            <Link href="/about" className="gold-text" style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600 }}>
              Meet The Directors ➔
            </Link>
          </div>
        </div>
      </section>

      {/* 3. The Two Paths: Ready-Made vs Custom (Promo Panels Split) */}
      <section className="promo-split-grid">
        {/* Ready Made */}
        <div className="promo-panel" style={{ backgroundImage: 'url(/images/asoke_trench.png)' }}>
          <div className="promo-panel-content">
            <span className="uppercase-label">The Ready-Made Edit</span>
            <h3 className="serif-title promo-panel-title">In Stock Curation</h3>
            <p className="promo-panel-desc">
              A rotating drop of finished outerwear, tactical tailoring, and streetwear sets — available for direct purchase in Naira or Dollars.
            </p>
            <a href={SHOP_CONFIG.baseUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Shop Ready-Made
            </a>
          </div>
        </div>

        {/* Custom Tailored */}
        <div className="promo-panel" style={{ backgroundImage: 'url(/images/eko_cargo.png)' }}>
          <div className="promo-panel-content">
            <span className="uppercase-label" style={{ color: '#fff', borderBottom: '1px solid var(--accent-gold)' }}>Customise by OZÉL</span>
            <h3 className="serif-title promo-panel-title">Bespoke Fitting</h3>
            <p className="promo-panel-desc">
              A registry of custom-made silhouettes tailored around your unique measurements, fabric choices, and occasion requests.
            </p>
            <Link href="/custom" className="btn-primary">
              Start Custom Order
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Sourcing & Craftsmanship */}
      <section className="section-padding" style={{ borderBottom: '1px solid var(--border-light)' }}>
        <div className="container craftsmanship-grid">
          <div className="craft-left-content">
            <span className="uppercase-label">Lagos Sourcing</span>
            <h2 className="serif-title craft-main-title">Cloth Cut from Story</h2>
            <p className="craft-p">
              Our workshop blends the geometric volume of the Yoruba Agbada with the modular utility of modern streetwear.
            </p>
            <p className="craft-p">
              We source and construct garments from hand-loomed traditional Yoruba Asò-òkè fabric from Iseyin, organic indigo-dyed Adirẹ cottons from Abeokuta, and sandwashed silks.
            </p>

            <div className="craft-highlights">
              <div className="craft-hl-item">
                <h4 className="craft-hl-title">Asò-òkè loom</h4>
                <p className="craft-hl-desc">Hand-loomed cotton strips displaying structural weight and raw texture.</p>
              </div>
              <div className="craft-hl-item">
                <h4 className="craft-hl-title">Organic Adirẹ</h4>
                <p className="craft-hl-desc">Indigo dyed cassava starch resist textiles carrying lineage motifs.</p>
              </div>
            </div>
          </div>

          <div className="craft-visual-showcase">
            <div className="craft-image-placeholder" style={{ backgroundImage: 'url(/images/hero.png)' }}></div>
            <div className="craft-overlay-tag">
              <span className="uppercase-label" style={{ fontSize: '0.65rem' }}>Richard Akpiki / Atelier floor</span>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Instagram Showcase */}
      <section className="section-padding">
        <div className="container">
          <div className="social-header-row">
            <div>
              <span className="uppercase-label">House of OZÉL Journal</span>
              <h2 className="serif-title social-header-title">Lagos to the World</h2>
            </div>
            <a href="https://instagram.com/ozel.co" target="_blank" rel="noopener noreferrer" className="social-handle-btn">
              Follow our journey @ozel.co
            </a>
          </div>

          <div className="social-grid">
            {/* Social Post 1 */}
            <div className="social-card">
              <div className="social-image-file" style={{ backgroundImage: 'url(/images/asoke_trench.png)' }}></div>
              <div className="social-hover-overlay">
                <p className="social-hover-text">Cutting Asò-òkè panels for our upcoming runway drop in London. Yoruba structure meets street utility.</p>
              </div>
            </div>
            {/* Social Post 2 */}
            <div className="social-card">
              <div className="social-image-file" style={{ backgroundImage: 'url(/images/eko_cargo.png)' }}></div>
              <div className="social-hover-overlay">
                <p className="social-hover-text">Lekki at dusk. The indigo-dyed Cargo Set styled with traditional beadwork accessories.</p>
              </div>
            </div>
            {/* Social Post 3 */}
            <div className="social-card">
              <div className="social-image-file" style={{ backgroundImage: 'url(/images/hero.png)' }}></div>
              <div className="social-hover-overlay">
                <p className="social-hover-text">Behind the scenes with Richard Akpiki detailing the collar fold of the Lekki two-piece.</p>
              </div>
            </div>
            {/* Social Post 4 */}
            <div className="social-card">
              <div className="social-image-file" style={{ backgroundImage: 'url(/images/asoke_trench.png)', filter: 'hue-rotate(60deg)' }}></div>
              <div className="social-hover-overlay">
                <p className="social-hover-text">Made-to-order silk blends draped over custom brass silhouette mannequins.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CustomRequestModal
        isOpen={isCustomFormOpen}
        onClose={() => setIsCustomFormOpen(false)}
      />
    </div>
  );
}
