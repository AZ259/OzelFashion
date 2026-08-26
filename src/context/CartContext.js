'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [currency, setCurrency] = useState('NGN'); // 'NGN' (₦) or 'USD' ($)
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Load cart and currency from localStorage on mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('ozel_cart');
      const savedCurrency = localStorage.getItem('ozel_currency');
      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedCurrency) setCurrency(savedCurrency);
    } catch (e) {
      console.error('Failed to load cart state:', e);
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('ozel_cart', JSON.stringify(cart));
    } catch (e) {
      console.error('Failed to save cart state:', e);
    }
  }, [cart]);

  // Save currency to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('ozel_currency', currency);
    } catch (e) {
      console.error('Failed to save currency state:', e);
    }
  }, [currency]);

  // Currency Symbols
  const currencySymbol = currency === 'NGN' ? '₦' : '$';

  // Toggle Cart Drawer
  const toggleCart = () => setIsCartOpen(!isCartOpen);

  // Add Item to Cart
  const addToCart = (product, size) => {
    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex(
        (item) => item.id === product.id && item.size === size
      );

      if (existingItemIndex > -1) {
        // Increment quantity if product with same size exists
        const updatedCart = [...prevCart];
        updatedCart[existingItemIndex].quantity += 1;
        return updatedCart;
      } else {
        // Add new item
        return [
          ...prevCart,
          {
            id: product.id,
            title: product.title,
            priceUSD: product.priceUSD,
            priceNGN: product.priceNGN,
            image: product.image,
            size: size,
            quantity: 1,
          },
        ];
      }
    });
    // Open cart drawer for feedback
    setIsCartOpen(true);
  };

  // Remove Item from Cart
  const removeFromCart = (id, size) => {
    setCart((prevCart) =>
      prevCart.filter((item) => !(item.id === id && item.size === size))
    );
  };

  // Update Item Quantity
  const updateQuantity = (id, size, delta) => {
    setCart((prevCart) =>
      prevCart
        .map((item) => {
          if (item.id === id && item.size === size) {
            const newQty = item.quantity + delta;
            return { ...item, quantity: Math.max(1, newQty) };
          }
          return item;
        })
    );
  };

  // Clear Cart
  const clearCart = () => setCart([]);

  // Calculate totals
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const cartSubtotal = cart.reduce((acc, item) => {
    const price = currency === 'NGN' ? item.priceNGN : item.priceUSD;
    return acc + price * item.quantity;
  }, 0);

  // Helper to format prices beautifully
  const formatPrice = (value) => {
    if (currency === 'NGN') {
      return `₦${value.toLocaleString('en-US')}`;
    }
    return `$${value.toLocaleString('en-US')}`;
  };

  // Simulate Checkout
  const handleCheckout = () => {
    if (cart.length === 0) return false;
    
    // Simulate payment loading
    const totalString = formatPrice(cartSubtotal);
    alert(`Initializing secure payment window for ${totalString} via ${currency === 'NGN' ? 'Paystack' : 'Flutterwave/Stripe'}...`);
    
    setTimeout(() => {
      alert('Thank you for shopping at the House of OZÉL. Your payment is complete and your ready-made curation has been reserved.');
      clearCart();
      setIsCartOpen(false);
    }, 1500);

    return true;
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        currency,
        setCurrency,
        isCartOpen,
        setIsCartOpen,
        toggleCart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartSubtotal,
        currencySymbol,
        formatPrice,
        handleCheckout,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
