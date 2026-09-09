import Link from 'next/link';
import { SHOP_CONFIG } from '@/config/shop';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-wrapper">
      <div className="container">
        <div className="footer-grid">
          {/* Brand Info */}
          <div>
            <h3 className="footer-logo">OZÉL</h3>
            <p className="footer-about-text">
              Contemporary African luxury. Merging streetwear energy with couture craftsmanship.
            </p>
            <p className="footer-about-text" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Designed in Lagos, built for the world.
            </p>
            <div className="footer-social-icons">
              <a href="https://instagram.com/ozel.co" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="footer-social-link">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41 1.27-.06 1.65-.07 4.85-.07zM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.9 5.9 0 0 0-2.13 1.39A5.9 5.9 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.72 1.45 1.39 2.13a5.9 5.9 0 0 0 2.13 1.39c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.9 5.9 0 0 0 2.13-1.39 5.9 5.9 0 0 0 1.39-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.9 5.9 0 0 0-1.39-2.13A5.9 5.9 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84A6.16 6.16 0 1 0 18.16 12 6.16 6.16 0 0 0 12 5.84zM12 16a4 4 0 1 1 4-4 4 4 0 0 1-4 4zm6.4-11.85a1.44 1.44 0 1 0 1.44 1.44 1.44 1.44 0 0 0-1.44-1.44z"/></svg>
              </a>
              <a href="https://www.threads.net/@house_of_ozel?invite=0" target="_blank" rel="noopener noreferrer" aria-label="Threads" className="footer-social-link">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M12.2 23.5c-2.6 0-4.7-.6-6.3-1.9-1.7-1.3-2.6-3.2-2.6-5.7 0-1.9.6-3.6 1.9-5-.8-1.3-1.2-2.8-1.2-4.5C4 3 6.2.5 9.7.5c1.6 0 2.9.5 4 1.4 1.1 1 1.7 2.3 1.9 4 .3 2.5.1 4.7-.5 6.7-.2.7-.5 1.4-.9 2.2 1.3-.8 2.5-1.9 3.5-3.3.7-1 1.2-2.2 1.4-3.4.4-2.5-.4-4.6-2.3-6.2C15.8.5 14.4 0 12.8 0 10.1 0 8 1.2 6.4 3.6c-1 1.5-1.4 3.2-1.4 5.1h2.6c0-1.5.3-2.8 1-3.8 1-1.5 2.5-2.2 4.5-2.2 1.8 0 3.2.6 4.2 1.7 1 1.2 1.5 2.7 1.3 4.6-.2 1.3-.7 2.5-1.5 3.7-1.4 2-3.2 3.5-5.4 4.5l-1.5-2.1c1-.4 1.9-1 2.7-1.6-1.1-.5-1.9-1.2-2.5-2.2-.4-.7-.7-1.5-.7-2.4h-2.6c0 1.8.6 3.4 1.8 4.7 1 1.2 2.5 1.9 4.4 2.2-.5.4-1 .8-1.6 1.1-1.1.6-2.3.9-3.6.9zm2-8.8c-.5.6-1.2 1.1-2 1.5.2-.2.4-.4.6-.6 1.4-1.7 2.4-3.7 3-6 1.5-5.8-1-9.3-6.3-9.3-3.1 0-5.2 1.6-6 4.8-.2.8-.3 1.7-.3 2.9h-2.6c0-1.5.2-2.7.5-3.8C2.5 4 4.9 2.3 8 2.3c2 0 3.6.5 4.8 1.6 1.4 1.3 2.2 3.1 2.2 5.4 0 1.5-.2 3-.6 4.5l-2.2-.1z"/></svg>
              </a>
              <a href="https://www.facebook.com/share/1FZgmQ87Gj/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="footer-social-link">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M24 12a12 12 0 1 0-13.88 11.85v-8.38H7.08V12h3.04V9.36c0-3 1.79-4.67 4.53-4.67 1.31 0 2.69.24 2.69.24v2.95h-1.51c-1.49 0-1.96.93-1.96 1.88V12h3.33l-.53 3.47h-2.8v8.38A12 12 0 0 0 24 12z"/></svg>
              </a>
              <a href="https://x.com/f_canddy?s=11" target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)" className="footer-social-link">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.41l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.24 6.93zm-1.29 19.5h2.04L6.49 3.24H4.3z"/></svg>
              </a>
              <a href="https://tiktok.com/@ozel.co" target="_blank" rel="noopener noreferrer" aria-label="TikTok" className="footer-social-link">
                <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>
              </a>
            </div>
          </div>

          {/* Shop Column */}
          <div>
            <h4 className="footer-col-title">Shop</h4>
            <ul className="footer-links-list">
              <li>
                <a 
                  href={SHOP_CONFIG.baseUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="footer-link"
                  style={{ display: 'flex', alignItems: 'center', gap: '4px' }}
                >
                  <span>Online Boutique</span>
                  <span style={{ fontSize: '0.7rem', color: 'var(--accent-gold)' }}>↗</span>
                </a>
              </li>
              <li>
                <a 
                  href={SHOP_CONFIG.accountUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="footer-link"
                  style={{ display: 'flex', alignItems: 'center', gap: '4px' }}
                >
                  <span>Account & Orders</span>
                  <span style={{ fontSize: '0.7rem', color: 'var(--accent-gold)' }}>↗</span>
                </a>
              </li>
              <li>
                <a
                  href={SHOP_CONFIG.baseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-link"
                  style={{ display: 'flex', alignItems: 'center', gap: '4px' }}
                >
                  <span>Atelier Lookbook</span>
                  <span style={{ fontSize: '0.7rem', color: 'var(--accent-gold)' }}>↗</span>
                </a>
              </li>
              <li>
                <Link href="/custom" className="footer-link">
                  Custom Silhouette
                </Link>
              </li>
              <li>
                <Link href="/about" className="footer-link">
                  Our Story
                </Link>
              </li>
            </ul>
          </div>

          {/* Support Column */}
          <div>
            <h4 className="footer-col-title">Support</h4>
            <ul className="footer-links-list">
              <li>
                <Link href="/contact" className="footer-link">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/faqs" className="footer-link">
                  Atelier FAQs
                </Link>
              </li>
              <li>
                <Link href="/faqs#shipping" className="footer-link">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link href="/faqs#returns" className="footer-link">
                  Returns & Exchanges
                </Link>
              </li>
            </ul>
          </div>

          {/* Integration & Details Column */}
          <div>
            <h4 className="footer-col-title">The Atelier</h4>
            <p className="footer-about-text" style={{ marginBottom: '12px' }}>
              21, Babs Adewale Adegbite Avenue,<br />
              Badore, Lekki-Ajah, Lagos, Nigeria
            </p>
            <p className="footer-about-text" style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '15px' }}>
              By Appointment Only
            </p>
            <h4 className="footer-col-title" style={{ fontSize: '0.65rem', marginBottom: '10px' }}>Secure Payments</h4>
            <div className="footer-payment-icons">
              <span className="payment-badge">PAYSTACK</span>
              <span className="payment-badge">FLUTTERWAVE</span>
              <span className="payment-badge">VISA</span>
              <span className="payment-badge">MC</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p>© {currentYear} House of OZÉL. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '20px' }}>
            <a href="#privacy" className="footer-link" style={{ fontSize: '0.8rem' }}>Privacy Policy</a>
            <a href="#terms" className="footer-link" style={{ fontSize: '0.8rem' }}>Terms & Conditions</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
