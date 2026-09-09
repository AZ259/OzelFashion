'use client';

import React, { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { SHOP_CONFIG } from '@/config/shop';

const PRODUCTS = [
  {
    id: 1,
    slug: 'asoke-trench',
    title: 'Asoke Trench',
    category: 'Outerwear',
    fabric: 'Asò-òkè',
    priceUSD: 650,
    priceNGN: 1040000,
    image: '/images/asoke_trench.png',
    desc: 'Our signature double-breasted trench coat, meticulously constructed from hand-loomed indigo-gold Yoruba Asò-òkè strip fabric. Features deep storm flaps, tactical belt loops, and customized horn buttons. Built for a structural silhouette.',
    badge: 'Atelier Signature'
  },
  {
    id: 2,
    slug: 'eko-cargo-set',
    title: 'Eko Cargo Set',
    category: 'Streetwear',
    fabric: 'Adirẹ Cotton',
    priceUSD: 380,
    priceNGN: 608000,
    image: '/images/eko_cargo.png',
    desc: 'A premium tactical streetwear two-piece matching set crafted from heavyweight organic indigo cassava-dyed Adirẹ cotton. Features utility oversized zip pockets, adjustable strap closures, and modular cuffs.',
    badge: 'Popular Drop'
  },
  {
    id: 3,
    slug: 'lekki-two-piece',
    title: 'Lekki Two-Piece',
    category: 'Tailoring',
    fabric: 'Silk Blends',
    priceUSD: 450,
    priceNGN: 720000,
    image: '/images/hero.png',
    desc: 'A contemporary structured tailoring set blending modern Western tailoring cuts with classical West African Agbada volume lines. Features asymmetric double lapels and hidden magnet waist enclosures.',
    badge: 'New Edit'
  },
  {
    id: 4,
    slug: 'agbada-kaftan',
    title: 'Agbada Kaftan',
    category: 'Tailoring',
    fabric: 'Silk Blends',
    priceUSD: 480,
    priceNGN: 768000,
    image: '/images/hero.png',
    desc: 'A relaxed drape kaftan shirt incorporating geometric hand embroidery motifs around the placket, crafted from high-thread-count sandwashed silk blend for absolute elegance.',
    badge: 'Limited Run'
  },
  {
    id: 5,
    slug: 'iya-wrap-coat',
    title: 'Iya Wrap Coat',
    category: 'Outerwear',
    fabric: 'Asò-òkè',
    priceUSD: 720,
    priceNGN: 1152000,
    image: '/images/asoke_trench.png',
    desc: 'A luxury oversized wrap coat with exaggerated kimono sleeve drapes, tailored from thick hand-woven Iseyin Asò-òkè strips in midnight black and deep silver threads.',
    badge: 'Atelier Signature'
  },
  {
    id: 6,
    slug: 'buba-silk-blouse',
    title: 'Buba Silk Blouse',
    category: 'Evening Wear',
    fabric: 'Silk Blends',
    priceUSD: 280,
    priceNGN: 448000,
    image: '/images/hero.png',
    desc: 'A modern crop cut-out shirt taking cues from traditional Yoruba Buba shirts, crafted in raw sandwashed gold silk with button cuffs and wide sleeves.',
    badge: ''
  },
  {
    id: 7,
    slug: 'lagos-street-hoodie',
    title: 'Lagos Street Hoodie',
    category: 'Streetwear',
    fabric: 'Adirẹ Cotton',
    priceUSD: 190,
    priceNGN: 304000,
    image: '/images/eko_cargo.png',
    desc: 'Heavyweight drop-shoulder hoodie in organic indigo dye featuring a minimal front embossed brand monogram and back hand-dyed pattern accents.',
    badge: 'Core Basic'
  },
  {
    id: 8,
    slug: 'indigo-denim-jacket',
    title: 'Indigo Denim Jacket',
    category: 'Outerwear',
    fabric: 'Adirẹ Cotton',
    priceUSD: 320,
    priceNGN: 512000,
    image: '/images/eko_cargo.png',
    desc: 'Raw-wash cotton denim jacket accented with hand-patterned Adirẹ textile patches along the collar and inner sleeves, finished with custom brass rivets.',
    badge: ''
  },
  {
    id: 9,
    slug: 'adire-slip-gown',
    title: 'Adire Slip Gown',
    category: 'Evening Wear',
    fabric: 'Adirẹ Cotton',
    priceUSD: 410,
    priceNGN: 656000,
    image: '/images/hero.png',
    desc: 'A sleek, floor-length backless slip dress tailored from fluid organic indigo dyed Adirẹ silk, creating an elegant wave pattern along the silhouette.',
    badge: 'Bespoke Curation'
  }
];

export default function Store() {
  const { currency, formatPrice, addToCart } = useCart();
  
  // Filter States
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedFabric, setSelectedFabric] = useState('All');
  
  // Modal States
  const [activeProduct, setActiveProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState('M');

  // Filter Logic
  const categories = ['All', 'Outerwear', 'Tailoring', 'Streetwear', 'Evening Wear'];
  const fabrics = ['All', 'Asò-òkè', 'Adirẹ Cotton', 'Silk Blends'];

  const filteredProducts = PRODUCTS.filter((product) => {
    const categoryMatch = selectedCategory === 'All' || product.category === selectedCategory;
    const fabricMatch = selectedFabric === 'All' || product.fabric === selectedFabric;
    return categoryMatch && fabricMatch;
  });

  const handleProductClick = (product) => {
    setActiveProduct(product);
    setSelectedSize('M'); // default size
  };

  const handleCloseModal = () => {
    setActiveProduct(null);
  };

  const handleAddToCartClick = () => {
    if (activeProduct) {
      addToCart(activeProduct, selectedSize);
      handleCloseModal();
    }
  };

  return (
    <div>
      {/* Page Header with shop.ozelfashion Boutique referral */}
      <section className="store-page-header">
        <div className="container">
          <div className="store-header-flex">
            <div>
              <span className="uppercase-label">Atelier Ready-Made & Lookbook</span>
              <h1 className="serif-title store-page-title">Curated Edit</h1>
              <p style={{ color: 'var(--text-secondary)', marginTop: '12px', fontSize: '0.9rem', maxWidth: '620px', lineHeight: 1.6 }}>
                Explore our rotation of structured outerwear, contemporary tailoring, and artisanal streetwear. 
                For instant checkout, live inventory, and personal order tracking, visit our official boutique at{' '}
                <a href={SHOP_CONFIG.baseUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--accent-gold)', textDecoration: 'underline' }}>
                  shop.ozelfashion.com
                </a>.
              </p>
            </div>

            {/* Referral Card */}
            <div className="store-boutique-cta-card">
              <span className="boutique-badge">Official Online Store</span>
              <h3 className="boutique-title">shop.ozelfashion.com</h3>
              <p className="boutique-desc">
                Live drops, international express shipping, customer account management, and instant card/crypto checkout.
              </p>
              <div className="boutique-btn-row">
                <a 
                  href={SHOP_CONFIG.baseUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn-primary"
                  style={{ fontSize: '0.75rem', padding: '10px 18px', textDecoration: 'none' }}
                >
                  Enter Boutique ↗
                </a>
                <a 
                  href={SHOP_CONFIG.accountUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn-secondary"
                  style={{ fontSize: '0.75rem', padding: '10px 18px', textDecoration: 'none' }}
                >
                  My Account ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Layout */}
      <section className="container">
        <div className="store-content-layout">
          
          {/* Sidebar Filters */}
          <aside className="store-filter-sidebar">
            {/* Categories */}
            <div>
              <h3 className="filter-group-title">Collection</h3>
              <ul className="filter-options-list">
                {categories.map((cat) => {
                  const count = cat === 'All' 
                    ? PRODUCTS.length 
                    : PRODUCTS.filter(p => p.category === cat).length;
                  return (
                    <li key={cat}>
                      <button
                        className={`filter-option-btn ${selectedCategory === cat ? 'active' : ''}`}
                        onClick={() => setSelectedCategory(cat)}
                      >
                        <span>{cat}</span>
                        <span className="filter-option-count">({count})</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Fabrics */}
            <div>
              <h3 className="filter-group-title">Artisanal Sourcing</h3>
              <ul className="filter-options-list">
                {fabrics.map((fab) => {
                  const count = fab === 'All'
                    ? PRODUCTS.length
                    : PRODUCTS.filter(p => p.fabric === fab).length;
                  return (
                    <li key={fab}>
                      <button
                        className={`filter-option-btn ${selectedFabric === fab ? 'active' : ''}`}
                        onClick={() => setSelectedFabric(fab)}
                      >
                        <span>{fab}</span>
                        <span className="filter-option-count">({count})</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Quick Link to shop.ozelfashion */}
            <div style={{ padding: '20px', background: 'var(--bg-secondary)', border: '1px solid var(--border-light)', borderRadius: '4px' }}>
              <span className="uppercase-label" style={{ fontSize: '0.65rem' }}>Account Concierge</span>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '8px', marginBottom: '14px' }}>
                Need to view previous orders or update delivery addresses?
              </p>
              <a 
                href={SHOP_CONFIG.accountUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="gold-text"
                style={{ fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em' }}
              >
                Sign In to Account ↗
              </a>
            </div>
          </aside>

          {/* Products Grid */}
          <main>
            {filteredProducts.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--text-secondary)' }}>
                <p style={{ fontStyle: 'italic' }}>No creations found matching the selected filters.</p>
                <button 
                  className="btn-secondary" 
                  style={{ marginTop: '20px', padding: '8px 20px', fontSize: '0.75rem' }}
                  onClick={() => { setSelectedCategory('All'); setSelectedFabric('All'); }}
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="store-products-grid">
                {filteredProducts.map((product) => {
                  const price = currency === 'NGN' ? product.priceNGN : product.priceUSD;
                  return (
                    <div 
                      key={product.id} 
                      className="product-card-item"
                      onClick={() => handleProductClick(product)}
                    >
                      {/* Visual */}
                      <div className="product-image-wrap">
                        <div 
                          className="product-image-file"
                          style={{ backgroundImage: `url(${product.image})` }}
                        />
                        {product.badge && <span className="product-badge-tag">{product.badge}</span>}
                      </div>

                      {/* Meta */}
                      <div className="product-card-meta">
                        <div>
                          <h3 className="product-card-title">{product.title}</h3>
                          <span className="product-card-category">{product.fabric} • {product.category}</span>
                        </div>
                        <span className="product-card-price">{formatPrice(price)}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </main>

        </div>
      </section>

      {/* Product Detail Modal */}
      <div 
        className={`modal-backdrop ${activeProduct ? 'open' : ''}`}
        onClick={handleCloseModal}
      >
        {activeProduct && (
          <div 
            className="product-detail-modal"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button className="modal-close-btn" onClick={handleCloseModal} aria-label="Close details">
              ✕
            </button>

            {/* Visual Panel */}
            <div className="modal-visuals-panel">
              <div 
                className="modal-image-display"
                style={{ backgroundImage: `url(${activeProduct.image})` }}
              />
            </div>

            {/* Info Panel */}
            <div className="modal-info-panel">
              <div>
                <span className="uppercase-label modal-product-tag">
                  {activeProduct.fabric} • {activeProduct.category}
                </span>
                <h2 className="serif-title modal-product-title">{activeProduct.title}</h2>
                <div className="modal-product-price">
                  {formatPrice(currency === 'NGN' ? activeProduct.priceNGN : activeProduct.priceUSD)}
                </div>
                <p className="modal-product-desc">{activeProduct.desc}</p>
              </div>

              {/* Size Selection */}
              <div className="modal-detail-row">
                <h4 className="detail-row-title">Select Size</h4>
                <div className="size-options-grid">
                  {['S', 'M', 'L', 'XL'].map((size) => (
                    <button
                      key={size}
                      className={`size-option-circle ${selectedSize === size ? 'active' : ''}`}
                      onClick={() => setSelectedSize(size)}
                    >
                      {size}
                    </button>
                  ))}
                </div>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '12px' }}>
                  Unsure of your fit? Explore our <span style={{ color: 'var(--accent-gold)', textDecoration: 'underline' }}>Sizing Accordion</span> under FAQs.
                </p>
              </div>

              {/* Atelier Details */}
              <div className="modal-detail-row" style={{ borderBottom: '1px solid var(--border-light)' }}>
                <h4 className="detail-row-title">Atelier Dispatch & Checkout</h4>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <li style={{ marginBottom: '6px' }}>📍 Built at our creative workshop in Lekki, Lagos.</li>
                  <li style={{ marginBottom: '6px' }}>✈️ Shipped worldwide in 5-7 business days.</li>
                  <li style={{ marginBottom: '6px' }}>🔒 Checkout and tracking powered by <strong>shop.ozelfashion.com</strong>.</li>
                  <li>🔄 Ready-made exchange eligible within 14 days of dispatch.</li>
                </ul>
              </div>

              {/* Action buttons */}
              <div className="modal-action-row" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <a
                  href={SHOP_CONFIG.getProductUrl(activeProduct.slug)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{ textAlign: 'center', textDecoration: 'none', display: 'block', width: '100%', padding: '14px 20px' }}
                >
                  Purchase on shop.ozelfashion ↗
                </a>
                <button 
                  className="btn-secondary" 
                  onClick={handleAddToCartClick}
                  style={{ width: '100%', padding: '12px 20px', fontSize: '0.75rem' }}
                >
                  Add to Lookbook Bag
                </button>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}
