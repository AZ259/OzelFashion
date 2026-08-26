'use client';

import React, { useState } from 'react';

const FAQ_DATA = [
  {
    category: 'Sizing & Silhouette',
    items: [
      {
        q: 'How do I submit my custom measurements?',
        a: 'You can input your measurements directly on our Custom Silhouette registry page. Once submitted, our pattern makers in Lagos will record your profile. For returning clients, we automatically reference your saved silhouette.'
      },
      {
        q: 'What if I do not have a tape measure?',
        a: 'We accommodate virtual sessions. Simply book a private digital appointment on our Custom page, and one of our designers will guide you through capturing accurate sizing using standard clothing comparisons.'
      },
      {
        q: 'What is the sizing outline for ready-to-wear creations?',
        a: 'Our ready-made drops follow standard UK/US sizing guidelines: Small (chest 36–38"), Medium (chest 38–40"), Large (chest 40–42"), and Extra Large (chest 42–44"). Minor adjustments are available at our studio.'
      }
    ]
  },
  {
    category: 'Tailoring & Commissions',
    items: [
      {
        q: 'What traditional fabrics do you source?',
        a: 'We utilize hand-loomed Yoruba Asò-òkè panels from Iseyin weavers, organic indigo resist-dyed Adirẹ cottons from Abeokuta dye pits, and premium sandwashed silk. These fabrics carry deep cultural heritage and structural weight.'
      },
      {
        q: 'What are the payment terms for custom orders?',
        a: 'We require a 60% deposit to commence fabric cutting and construction. The remaining 40% balance is due upon garment completion and inspection, prior to dispatch.'
      },
      {
        q: 'Can I supply my own fabrics for custom designs?',
        a: 'Yes, House of OZÉL accepts client-supplied fabrics for bespoke commissions. The client is responsible for sending adequate yardage, and the material must be approved by our design directors for compatibility.'
      }
    ]
  },
  {
    category: 'Shipping & Logistics',
    items: [
      {
        q: 'Where do you ship and what are the timelines?',
        a: 'All pieces dispatch from our creative workshop in Lagos. Domestic shipping within Nigeria takes 2–3 business days. International shipping via DHL takes 5–7 business days.'
      },
      {
        q: 'Are custom duties and import taxes covered?',
        a: 'No, international shipments are subject to local import taxes and custom clearance charges at destination ports. These are the sole responsibility of the client.'
      }
    ]
  },
  {
    category: 'Returns & Exchanges',
    items: [
      {
        q: 'What is the House of OZÉL return policy?',
        a: 'Ready-to-wear items in original condition (unworn, unaltered, tags attached) are eligible for return or exchange within 14 days of receipt. Custom-made bespoke garments are final sale and non-refundable unless a verified atelier defect is present.'
      },
      {
        q: 'What happens if my custom garment does not fit perfectly?',
        a: 'We strive for perfection. If a custom-made piece has a fitting issue, OZÉL will carry out the necessary alterations free of charge, provided the issue is reported to us within 48 hours of delivery.'
      }
    ]
  }
];

export default function Faqs() {
  // Track open state of accordions using a string identifier "categoryIndex-itemIndex"
  const [openAccordion, setOpenAccordion] = useState('0-0');

  const toggleAccordion = (id) => {
    setOpenAccordion(openAccordion === id ? '' : id);
  };

  return (
    <div>
      {/* Page Header */}
      <section className="faqs-page-header">
        <div className="container">
          <span className="uppercase-label">Atelier Service</span>
          <h1 className="serif-title" style={{ fontSize: '3rem', marginTop: '8px' }}>Atelier FAQs</h1>
          <p style={{ color: 'var(--text-secondary)', marginTop: '10px', fontSize: '0.9rem', maxWidth: '600px' }}>
            Read about our custom measurement practices, traditional fabric sourcing, worldwide shipping, and terms of service.
          </p>
        </div>
      </section>

      {/* Accordion Layout */}
      <section className="container">
        <div className="faqs-layout-container">
          {FAQ_DATA.map((section, catIndex) => (
            <div key={section.category} className="faq-category-section">
              <h2 className="serif-title faq-category-header">{section.category}</h2>
              
              <div className="faq-accordion-group">
                {section.items.map((item, itemIndex) => {
                  const id = `${catIndex}-${itemIndex}`;
                  const isOpen = openAccordion === id;
                  
                  return (
                    <div 
                      key={item.q} 
                      className={`faq-accordion-item ${isOpen ? 'active' : ''}`}
                    >
                      <button 
                        className="faq-accordion-trigger"
                        onClick={() => toggleAccordion(id)}
                        aria-expanded={isOpen}
                      >
                        <span>{item.q}</span>
                        <span className="faq-accordion-icon">▼</span>
                      </button>
                      <div className="faq-accordion-content">
                        <p>{item.a}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
