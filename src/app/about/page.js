'use client';

import React from 'react';

const TEAM = [
  {
    name: 'Richard Akpiki',
    role: 'Creative Director & Co-Founder',
    image: '/images/team/richard-akpiki.jpg',
    bio: 'Pioneering the vision of luxury African fashion by merging raw tactical streetwear edge with timeless couture principles. Under his direction, the atelier explores the volume geometry of traditional Yoruba drapes.'
  },
  {
    name: 'Faith Akpikpi',
    role: 'Head of Tailoring & Atelier Director',
    image: '/images/team/faith-akpikpi.jpg',
    bio: 'Guiding the atelier\'s creative expression, overseeing the meticulous tailoring, pattern cutting, and handcrafting of each bespoke order. Faith ensures Lagos heritage is stitched into every seam.'
  },
  {
    name: 'Nnyema Benson',
    role: 'Global Relations & Curation Lead',
    image: '/images/team/nnyema-benson.jpg',
    bio: 'Connecting Lagos couture with the global stage. Nnyema leads client relations and curates the digital and runway drops, making each collection a highly coveted drop for collectors worldwide.'
  }
];

export default function About() {
  return (
    <div>
      {/* Page Header */}
      <section className="about-page-header">
        <div className="container">
          <span className="uppercase-label">The House of OZÉL</span>
          <h1 className="serif-title" style={{ fontSize: '3rem', marginTop: '8px' }}>Crafted in Lagos</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '10px', fontSize: '0.9rem', maxWidth: '600px' }}>
            Merging African heritage with contemporary street culture. Designed for the global vanguard.
          </p>
        </div>
      </section>

      {/* Brand Intro Narrative */}
      <section className="container">
        <div className="about-intro-grid">
          <div>
            <span className="uppercase-label">Our Philosophy</span>
            <h2 className="serif-title about-intro-title">The Spirit of OZÉL</h2>
            <p className="about-intro-desc">
              Every Ozél piece begins as raw fabric on a cutting table in Lagos and ends as a statement of individuality. We are culturally rooted, globally relevant, and commercially scalable. 
            </p>
            <p className="about-intro-desc">
              We split our work into two distinct paths: a ready-to-wear curation for direct purchase, and a made-to-measure registry built around your silhouette, your measurements, and your occasion.
            </p>
            <p className="about-intro-desc">
              Our workshop blends the geometry of the Yoruba Agbada with the utility of modern tactical clothing. We construct garments from hand-loomed traditional Yoruba Asò-òkè fabric, organic indigo-dyed Adirẹ cottons, and sandwashed silk.
            </p>
            <p className="about-intro-desc">
              We believe luxury is not just defined by material cost, but by the preservation of artisanal craft and the intention of construction.
            </p>
          </div>

          <div className="about-visual-panel">
            <div className="about-image-file" style={{ backgroundImage: 'url(/images/ozel_brand_story.jpg)' }}></div>
          </div>
        </div>
      </section>

      {/* Team / Architects Section */}
      <section className="section-padding" style={{ backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border-light)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <span className="uppercase-label">Our Artisans</span>
            <h2 className="serif-title" style={{ fontSize: '2.5rem', marginTop: '10px' }}>Couture Architects</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', maxWidth: '500px', margin: '15px auto 0 auto' }}>
              The visionaries blending traditional African textiles with contemporary street energy, crafted by hand in our Lagos atelier.
            </p>
          </div>

          <div className="team-grid">
            {TEAM.map((member) => (
              <div key={member.name} className="team-card">
                <div className="team-portrait">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="team-portrait-image"
                    width="600"
                    height="600"
                  />
                </div>
                <h3 className="team-name">{member.name}</h3>
                <span className="team-role">{member.role}</span>
                <p className="team-bio">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Craft Details Text Block */}
      <section className="section-padding">
        <div className="container" style={{ textAlign: 'center', maxWidth: '800px' }}>
          <span className="uppercase-label">Textile Sourcing Details</span>
          <h2 className="serif-title" style={{ fontSize: '2.2rem', marginTop: '15px', marginBottom: '24px' }}>
            Preserving African Craft
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.8', marginBottom: '30px' }}>
            We work directly with weaving collectives in Iseyin and dye pits in Abeokuta. Each pattern tells a lineage story, and each hand-loom strip carries a unique texture. Our ready-made pieces and custom requests support local African heritage industries directly, keeping historical methods alive in contemporary streetwear.
          </p>
          <div style={{
            height: '1px',
            background: 'linear-gradient(to right, transparent, var(--accent-gold), transparent)',
            width: '60%',
            margin: '0 auto'
          }}></div>
        </div>
      </section>
    </div>
  );
}
