/**
 * Centralized Configuration for OZÉL Fashion E-Commerce Integration
 * 
 * This Next.js portal acts as the Luxury Atelier Brand Showcase, Bespoke Concierge,
 * and Curated Editorial Lookbook.
 * 
 * All transactional e-commerce, customer accounts, and order management
 * are securely handled via the dedicated shop domain: shop.ozelfashion.com
 */

export const SHOP_BASE_URL = process.env.NEXT_PUBLIC_SHOP_URL || 'https://www.shop.ozelfashion.com';

export const SHOP_CONFIG = {
  baseUrl: SHOP_BASE_URL,
  accountUrl: `${SHOP_BASE_URL}/my-account/`,
  loginUrl: `${SHOP_BASE_URL}/my-account/`,
  registerUrl: `${SHOP_BASE_URL}/account/register`,
  ordersUrl: `${SHOP_BASE_URL}/account/orders`,
  cartUrl: `${SHOP_BASE_URL}/cart/`,
  collectionsUrl: `${SHOP_BASE_URL}/collections`,
  
  // Helper to construct product URLs on shop.ozelfashion
  getProductUrl: (slugOrHandle) => {
    if (!slugOrHandle) return SHOP_BASE_URL;
    return `${SHOP_BASE_URL}/products/${slugOrHandle}`;
  },

  // Helper to construct collection URLs
  getCollectionUrl: (category) => {
    if (!category || category === 'All') return `${SHOP_BASE_URL}/collections/all`;
    const handle = category.toLowerCase().replace(/\s+/g, '-');
    return `${SHOP_BASE_URL}/collections/${handle}`;
  },
};
