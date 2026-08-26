'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from '@/context/CartContext';

export default function Navbar() {
  const pathname = usePathname();
  const {
    cart,
    currency,
    setCurrency,
    isCartOpen,
    setIsCartOpen,
    toggleCart,
    cartCount,
    cartSubtotal,
    currencySymbol,
    formatPrice,
    updateQuantity,
    removeFromCart,
    handleCheckout,
  } = useCart();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header className="navbar-header">
        <div className="container navbar-container">
          {/* Mobile Menu Icon */}
          <button 
            className="menu-toggle" 
            onClick={toggleMobileMenu} 
            aria-label="Toggle Navigation Menu"
          >
            <span className="menu-bar" style={{ transform: isMobileMenuOpen ? 'rotate(45deg) translate(5px, 6px)' : 'none' }}></span>
            <span className="menu-bar" style={{ opacity: isMobileMenuOpen ? '0' : '1' }}></span>
            <span className="menu-bar" style={{ transform: isMobileMenuOpen ? 'rotate(-45deg) translate(5px, -6px)' : 'none' }}></span>
          </button>

          {/* Logo */}
          <Link href="/" className="nav-logo" onClick={closeMobileMenu}>
            <svg viewBox="0 0 200 200" className="nav-logo-symbol" aria-hidden="true">
              <path d="M 85,178.6 A 80,80 0 1 1 115,178.6" fill="none" stroke="currentColor" strokeWidth="12.5" strokeLinecap="square" />
              <path d="M 60,72 V 60 H 138 L 60,138 H 88" fill="none" stroke="currentColor" strokeWidth="12.5" strokeLinecap="square" strokeLinejoin="miter" />
              <path d="M 100,98 V 180" fill="none" stroke="currentColor" strokeWidth="12.5" strokeLinecap="square" />
              <path d="M 112,138 H 132 A 10,10 0 0 0 142,128 V 110" fill="none" stroke="currentColor" strokeWidth="12.5" strokeLinecap="square" />
            </svg>
            <span className="nav-logo-text">OZÉL</span>
          </Link>

          {/* Nav Links */}
          <ul className={`nav-links ${isMobileMenuOpen ? 'open' : ''}`}>
            <li>
              <Link
                href="/"
                className={`nav-item-link ${pathname === '/' ? 'active' : ''}`}
                onClick={closeMobileMenu}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/store"
                className={`nav-item-link ${pathname === '/store' ? 'active' : ''}`}
                onClick={closeMobileMenu}
              >
                Store
              </Link>
            </li>
            <li>
              <Link
                href="/custom"
                className={`nav-item-link ${pathname === '/custom' ? 'active' : ''}`}
                onClick={closeMobileMenu}
              >
                Custom Order
              </Link>
            </li>
            <li>
              <Link
                href="/about"
                className={`nav-item-link ${pathname === '/about' ? 'active' : ''}`}
                onClick={closeMobileMenu}
              >
                About
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className={`nav-item-link ${pathname === '/contact' ? 'active' : ''}`}
                onClick={closeMobileMenu}
              >
                Contact
              </Link>
            </li>
            <li>
              <Link
                href="/faqs"
                className={`nav-item-link ${pathname === '/faqs' ? 'active' : ''}`}
                onClick={closeMobileMenu}
              >
                FAQs
              </Link>
            </li>
          </ul>

          {/* Actions */}
          <div className="nav-actions">
            {/* Currency Selector */}
            <div 
              className="currency-toggle"
              onClick={() => setCurrency(currency === 'NGN' ? 'USD' : 'NGN')}
              title="Switch currency"
            >
              <span className={`currency-option ${currency === 'NGN' ? 'active' : ''}`}>₦ NGN</span>
              <span className={`currency-option ${currency === 'USD' ? 'active' : ''}`}>$ USD</span>
            </div>

            {/* Cart Trigger */}
            <button className="nav-cart-btn" onClick={toggleCart} aria-label="Open Shopping Cart">
              Cart
              {cartCount > 0 && <span className="cart-count-badge">{cartCount}</span>}
            </button>
          </div>
        </div>
      </header>

      {/* Sliding Cart Drawer Overlay */}
      <div 
        className={`cart-drawer-overlay ${isCartOpen ? 'open' : ''}`} 
        onClick={toggleCart}
      >
        <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
          <div className="cart-drawer-header">
            <h2 className="serif-title" style={{ fontSize: '1.5rem' }}>Your Curation</h2>
            <button className="cart-drawer-close" onClick={toggleCart} aria-label="Close Cart">
              ✕
            </button>
          </div>

          <div className="cart-items-container">
            {cart.length === 0 ? (
              <div className="cart-empty-message">
                <p>Your cart is empty.</p>
                <p style={{ fontSize: '0.8rem', marginTop: '10px', color: 'var(--text-muted)' }}>
                  Browse our ready-made edit to curate your collection.
                </p>
                <Link href="/store" onClick={toggleCart} className="btn-primary" style={{ marginTop: '25px', padding: '10px 20px', fontSize: '0.75rem' }}>
                  Explore Collection
                </Link>
              </div>
            ) : (
              cart.map((item) => (
                <div key={`${item.id}-${item.size}`} className="cart-item-row">
                  {/* Image */}
                  <div 
                    className="cart-item-image" 
                    style={{ backgroundImage: `url(${item.image})` }}
                  />

                  {/* Details */}
                  <div className="cart-item-details">
                    <div>
                      <h4 className="cart-item-name">{item.title}</h4>
                      <p className="cart-item-size">Size: {item.size}</p>
                    </div>

                    <div className="cart-item-meta">
                      <div className="cart-qty-selector">
                        <button 
                          className="cart-qty-btn"
                          onClick={() => updateQuantity(item.id, item.size, -1)}
                        >
                          —
                        </button>
                        <span style={{ fontSize: '0.85rem' }}>{item.quantity}</span>
                        <button 
                          className="cart-qty-btn"
                          onClick={() => updateQuantity(item.id, item.size, 1)}
                        >
                          +
                        </button>
                      </div>

                      <span className="cart-item-price">
                        {formatPrice((currency === 'NGN' ? item.priceNGN : item.priceUSD) * item.quantity)}
                      </span>
                    </div>

                    <button 
                      className="cart-item-remove"
                      onClick={() => removeFromCart(item.id, item.size)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {cart.length > 0 && (
            <div className="cart-drawer-footer">
              <div className="cart-subtotal-row">
                <span>Subtotal</span>
                <span className="gold-text">{formatPrice(cartSubtotal)}</span>
              </div>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '20px', fontStyle: 'italic' }}>
                Shipping and taxes calculated at checkout. Curated pieces ship from Lagos.
              </p>
              <button className="btn-primary checkout-btn" onClick={handleCheckout}>
                Proceed to Checkout
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
